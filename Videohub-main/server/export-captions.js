import fs from 'node:fs';
import path from 'node:path';
import { captionCues,sourceTranscriptForCuts } from '../ui/review/captions.js';
import { transcript } from './transcript.js';
export function exportCaptionCues(project, duration, edit=null) {
  const t = transcript(project);
  if (!t.ok) return [];
  const max = Number(duration) > 0 ? Number(duration) : Infinity;
  return (edit?sourceTranscriptForCuts(edit,t.words,t.phrases).cues:captionCues(t.words,t.phrases))
    .map(([a,b,w]) => [Math.max(0,a),Math.min(max,b),w])
    .filter(([a,b,w]) => Number.isFinite(a) && Number.isFinite(b) && b-a >= .01 && !!w);
}
function stamp(s) {
  const n=Math.round(s*100), p=x=>String(x).padStart(2,'0');
  return Math.floor(n/360000)+':'+p(Math.floor(n/6000)%60)+':'+p(Math.floor(n/100)%60)+'.'+p(n%100);
}
export function captionAss(cues,width,height) {
  const portrait=height>=width, size=Math.ceil(width*(portrait?.058:.034)), margin=Math.round(height*(portrait?.155:.12));
  const outline=Math.max(1,Math.round(width*(portrait?.0069:.004))), side=Math.round(width*.08);
  const header=['[Script Info]','ScriptType: v4.00+','PlayResX: '+width,'PlayResY: '+height,'WrapStyle: 0','ScaledBorderAndShadow: yes',
    '[V4+ Styles]','Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    'Style: Review,Arial Black,'+size+',&H00FFFFFF,&H00FFFFFF,&H00141012,&H55141012,-1,0,0,0,100,100,-1,0,1,'+outline+',2,2,'+side+','+side+','+margin+',1',
    '[Events]','Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text'];
  return [...header,...cues.map(([a,b,t])=>'Dialogue: 0,'+stamp(a)+','+stamp(b)+',Review,,0,0,0,,'+
    String(t).replace(/[\r\n]+/g,' ').replace(/[{}\\]/g,''))].join('\r\n')+'\r\n';
}

export function usesLegacyRemotionCaptions(project, script) {
  if (project.studio || !script || path.isAbsolute(script)) return false;
  try {
    const launcher = fs.readFileSync(path.join(project.path,script),'utf8');
    if (!launcher.includes("new URL('./remotion.mjs'")) return false;
    const runner = fs.readFileSync(path.join(project.path,'remotion.mjs'),'utf8');
    return runner.includes('if (transcript?.burnIn === true) {') && runner.includes('--props=') && !runner.includes('VIDEOHUB_MANAGED_CC');
  } catch { return false; }
}
