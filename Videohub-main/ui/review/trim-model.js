// Timeline edits are source-frame intervals [start,end), not destructive changes to film files.
export function emptyEdit(fps,duration) {
  fps=Number(fps); duration=Number(duration);
  if(!Number.isFinite(fps)||fps<=0||fps>240||!Number.isFinite(duration)||duration<=0)throw Error('Source timing unavailable');
  return {v:1,fps,duration,frames:Math.max(1,Math.round(duration*fps)),splits:[],removed:[]};
}
export function normalizeEdit(raw, timing=raw) {
  const base=emptyEdit(timing.fps,timing.duration);
  if(!raw||typeof raw!=='object')return base;
  const n=base.frames, valid=(x)=>Number.isInteger(x)&&x>=0&&x<=n;
  if(!Array.isArray(raw.splits)||!Array.isArray(raw.removed)||raw.splits.length>500||raw.removed.length>500)throw Error('Invalid cut points');
  if(raw.splits.some(x=>!valid(x)||x===0||x===n)||raw.removed.some(r=>!Array.isArray(r)||r.length!==2||!valid(r[0])||!valid(r[1])||r[0]>=r[1]))throw Error('Cut is outside the source timeline');
  const removed=[];
  for(const r of raw.removed.map(x=>[...x]).sort((a,b)=>a[0]-b[0])){
    const prev=removed.at(-1); if(prev&&r[0]<=prev[1])prev[1]=Math.max(prev[1],r[1]);else removed.push(r);
  }
  if(removed.length===1&&removed[0][0]===0&&removed[0][1]===n)throw Error('Keep at least one frame');
  const splits=[...new Set([...raw.splits,...removed.flat().filter(x=>x>0&&x<n)])].sort((a,b)=>a-b);
  return {...base,splits,removed};
}
export function segments(edit){
  const points=[0,...edit.splits,edit.frames];
  return points.slice(0,-1).map((a,i)=>({a,b:points[i+1],removed:edit.removed.some(r=>a>=r[0]&&points[i+1]<=r[1])}));
}
export function keptFrames(edit){
  let at=0;const kept=[];
  for(const [a,b] of edit.removed){if(a>at)kept.push([at,a]);at=b}if(at<edit.frames)kept.push([at,edit.frames]);return kept;
}
export function boundaryTime(edit,n){return n===edit.frames?edit.duration:n/edit.fps}
export function keptTimes(edit){return keptFrames(edit).map(([a,b])=>[boundaryTime(edit,a),boundaryTime(edit,b)])}
export function removedTimes(edit){return edit.removed.map(([a,b])=>[boundaryTime(edit,a),boundaryTime(edit,b)])}
export function editDuration(edit){return keptTimes(edit).reduce((d,[a,b])=>d+b-a,0)}
export function splitAt(edit,n){if(!Number.isInteger(n)||n<=0||n>=edit.frames)return edit;return normalizeEdit({...edit,splits:[...edit.splits,n]})}
export function removeInterval(edit,a,b){return normalizeEdit({...edit,removed:[...edit.removed,[a,b]]})}
export function restoreInterval(edit,a,b){return normalizeEdit({...edit,removed:edit.removed.flatMap(([x,y])=>b<=x||a>=y?[[x,y]]:[...(x<a?[[x,a]]:[]),...(y>b?[[b,y]]:[])])})}
export function outputToSource(edit,t){let at=Math.max(0,t);for(const [a,b] of keptTimes(edit)){if(at<b-a)return a+at;at-=b-a}return keptTimes(edit).at(-1)[1]}
export function sourceToOutput(edit,t){let elapsed=0;for(const [a,b] of keptTimes(edit)){if(t<a)return elapsed;if(t<b)return elapsed+t-a;elapsed+=b-a}return elapsed}

export function remapTimedEntries(edit,entries){
 let out=[],offset=0;
 for(const [a,b] of keptTimes(edit)){
   for(const entry of entries||[]){const start=Math.max(a,entry[0]),end=Math.min(b,entry[1]);if(end>start)out.push([offset+start-a,offset+end-a,...entry.slice(2)])}
   offset+=b-a;
 }
 return out;
}
