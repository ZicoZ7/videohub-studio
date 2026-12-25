import {keptTimes} from './trim-model.js';
function join(text, word) {
  return text && !/^['’,.!?;:)]/.test(word) ? text + ' ' + word : text + word;
}

// Keep spoken phrases small enough to read at phone size.
export function captionCues(words, phrases = []) {
  if (!words.length) return phrases;
  const cues = [];
  let cue;
  let count = 0;
  const finish = () => {
    if (cue) cues.push(cue);
    cue = null;
    count = 0;
  };
  for (const [start, end, raw] of words) {
    const word = raw.trim();
    if (!word) continue;
    if (cue && (start - cue[1] > .28 || count === 3 || join(cue[2], word).length > 20)) finish();
    cue = cue ? [cue[0], end, join(cue[2], word)] : [start, end, word];
    count++;
    if (/[.!?…,:;][”"’)]*$/.test(word)) finish();
  }
  finish();
  return cues.map(([start, end, text], i) => [
    start, Math.min(Math.max(start + .34, end + .10), cues[i + 1]?.[0] ?? Infinity), text,
  ]);
}

export function captionAt(cues, time) {
  let lo = 0, hi = cues.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cues[mid][0] <= time) lo = mid + 1;
    else hi = mid;
  }
  const cue = cues[lo - 1];
  return cue && time < cue[1] ? cue[2] : '';
}

// Rebuild word-level caption phrases independently within each surviving source interval.
// This prevents a deleted word being carried into a neighbouring retained caption.
export function sourceTranscriptForCuts(edit,words=[],phrases=[]){
 if(!edit?.removed?.length)return {words,phrases,cues:captionCues(words,phrases)};
 const result={words:[],phrases:[],cues:[]};
 const clip=(rows,a,b)=>rows.flatMap(([s,e,t])=>{const x=Math.max(s,a),y=Math.min(e,b);return y>x?[[x,y,t]]:[]});
 for(const [a,b] of keptTimes(edit)){
   const w=clip(words,a,b),p=words.length?[]:clip(phrases,a,b);
   const cues=captionCues(w,p).map(([s,e,t])=>[Math.max(a,s),Math.min(b,e),t]).filter(([s,e])=>e>s);
   result.words.push(...w);result.phrases.push(...(words.length?cues:p));result.cues.push(...cues);
 }
 return result;
}
