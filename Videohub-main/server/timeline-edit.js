import fs from 'node:fs';
import path from 'node:path';
import {vhDir} from './notes.js';
import {writeTweaks,readTweaksStrict} from './tweaks.js';
import {emptyEdit, normalizeEdit, editDuration, keptTimes} from '../ui/review/trim-model.js';
const editFile=p=>path.join(vhDir(p),'timeline-edit.json');
const bad=(message,code=400)=>Object.assign(new Error(message),{code});
export function readTimelineEdit(p,timing=null){
  const raw=readTweaksStrict(editFile(p));
  if(!raw.v)return timing?emptyEdit(timing.fps,timing.dur??timing.duration):null;
  try {
    const edit=normalizeEdit(raw);
    if(timing&&(Math.abs(edit.fps-timing.fps)>1e-5||Math.abs(edit.duration-(timing.dur??timing.duration))>Math.max(.01,1/edit.fps))&&(edit.splits.length||edit.removed.length))
      throw bad('The source timing changed. Reset the timeline cuts before making new edits.',409);
    return timing&&!edit.splits.length&&!edit.removed.length?emptyEdit(timing.fps,timing.dur??timing.duration):edit;
  }catch(e){throw bad(e.message,e.code||409)}
}
export function saveTimelineEdit(p,body,timing){
  try {
    const base=emptyEdit(timing.fps,timing.dur??timing.duration);
    if(!body?.reset&&(body?.fps!==base.fps||Math.abs(Number(body?.duration)-base.duration)>Math.max(.01,1/base.fps)))throw bad('Source timing changed. Refresh first.',409);
    const next=body?.reset?base:normalizeEdit(body,base);
    fs.mkdirSync(vhDir(p),{recursive:true});writeTweaks(editFile(p),next);return next;
  }catch(e){throw bad(e.message,e.code||400)}
}
export function editFacts(edit){return edit?{active:edit.removed.length>0,duration:editDuration(edit),sourceDuration:edit.duration,removed:edit.removed.length}:null}
// Convert source-frame boundaries into actual render frame indices using its measured FPS, then trim audio
// at the same frame times. At equal FPS this preserves exactly the selected source frames. Half-open ranges.
export function buildTrimGraph(edit,renderFps,picture='[0:v:0]',hasAudio=true,audio='[0:a:0]'){
  if(!(renderFps>0))throw Error('Cannot determine render frame rate');
  const n=t=>Math.max(0,Math.round(t*renderFps));
  const spans=keptTimes(edit).map(([a,b])=>[n(a),n(b)]).filter(([a,b])=>b>a);
  if(!spans.length)throw Error('Cut leaves no frames at the selected render FPS');
  const f=[],vparts=[],aparts=[],len=spans.length;
  // Explicit split/asplit allows multiple filter consumers, including an already-captioned video node.
  if(len>1){f.push(picture+'split='+len+spans.map((_,i)=>'[tv'+i+']').join(''));if(hasAudio)f.push(audio+'asplit='+len+spans.map((_,i)=>'[ta'+i+']').join(''))}
  spans.forEach(([a,b],i)=>{
    const v='[cutv'+i+']',aout='[cuta'+i+']';
    f.push((len>1?'[tv'+i+']':picture)+'trim=start_frame='+a+':end_frame='+b+',setpts=PTS-STARTPTS'+v);vparts.push(v);
    if(hasAudio){const start=a/renderFps,end=b/renderFps,dur=(b-a)/renderFps;
      f.push((len>1?'[ta'+i+']':audio)+'atrim=start='+start.toFixed(9)+':end='+end.toFixed(9)+',asetpts=PTS-STARTPTS,apad,atrim=duration='+dur.toFixed(9)+aout);aparts.push(aout)}
  });
  let finalVideo=vparts[0],finalAudio=hasAudio?aparts[0]:null;
  if(len>1){f.push(vparts.map((v,i)=>v+(hasAudio?aparts[i]:'')).join('')+'concat=n='+len+':v=1:a='+(hasAudio?1:0)+'[trimmed]'+(hasAudio?'[trimmedAudio]':''));finalVideo='[trimmed]';finalAudio=hasAudio?'[trimmedAudio]':null}
  return {filters:f,picture:finalVideo,audio:finalAudio,frames:spans.reduce((n,[a,b])=>n+b-a,0)};
}
