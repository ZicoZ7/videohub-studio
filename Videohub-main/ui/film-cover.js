// Decode a saved output locally when there is no cached cover or when FFmpeg is not installed.
const coverQueue=[];
const remembered=new Map();
let readers=0;
function pump(){
  while(readers<2&&coverQueue.length){
    const {src,resolve}=coverQueue.shift();
    readers++;
    capture(src).then(resolve,()=>resolve(null)).finally(()=>{readers--;pump();});
  }
}
export function outputFrameCover(src,key=src){
  if(remembered.has(key))return remembered.get(key);
  const pending=new Promise(resolve=>{coverQueue.push({src,resolve});pump();});
  remembered.set(key,pending);
  pending.then(cover=>{if(!cover&&remembered.get(key)===pending)remembered.delete(key);});
  if(remembered.size>80)remembered.delete(remembered.keys().next().value);
  return pending;
}
function capture(src){
  return new Promise(resolve=>{
    const video=document.createElement('video');
    video.muted=true;video.playsInline=true;video.preload='metadata';
    let done=false,requested=false;
    const timer=setTimeout(()=>finish(null),9000);
    function finish(cover){
      if(done)return;
      done=true;clearTimeout(timer);
      video.onloadedmetadata=video.onloadeddata=video.onseeked=video.onerror=null;
      video.removeAttribute('src');video.load();
      resolve(cover);
    }
    function complete(){
      if(done||!requested||video.seeking||!video.videoWidth||video.readyState<2)return;
      try{
        const scale=Math.min(1,480/Math.max(video.videoWidth,video.videoHeight));
        const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(video.videoWidth*scale));
        canvas.height=Math.max(1,Math.round(video.videoHeight*scale));
        canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
        finish(canvas.toDataURL('image/jpeg',.8));
      }catch{finish(null);}
    }
    video.onloadedmetadata=()=>{
      requested=true;
      const duration=video.duration;
      const at=Number.isFinite(duration)?Math.max(0,Math.min(duration*.3,duration-.15)):0;
      video.preload='auto';
      if(at>.01)video.currentTime=at;
      else complete();
    };
    video.onloadeddata=video.onseeked=complete;
    video.onerror=()=>finish(null);
    video.src=src;
  });
}
