const by=id=>document.getElementById(id);
const study=by('study'),hair=by('hair'),frame=by('viewer'),play=by('play'),seek=by('seek'),msg=by('message');
const entries=new Set(['bench','cable','nordic','pull-up','dumbbell-study']), initial=new URLSearchParams(location.search);
if(entries.has(initial.get('study')))study.value=initial.get('study');
if(initial.get('hair')==='on')hair.value='on';
let film=null,dur=0,raf=0,t=0,start=0,clock=0,generation=0;
const label=n=>n.toFixed(2)+' s';
function pause(){if(raf)cancelAnimationFrame(raf);raf=0;play.textContent='Play';}
function draw(s){if(!film)return;t=Math.max(0,Math.min(dur,s));film.renderOut(Math.min(t,dur-1/30));seek.value=t;by('time').textContent=label(t);}
function step(now){draw(start+(now-clock)/1000);if(t>=dur){pause();return;}raf=requestAnimationFrame(step);}
async function load(){
 const epoch=++generation;pause();film=null;play.disabled=seek.disabled=true;msg.textContent='Loading the exercise study...';
 const selected=study.value;if(!entries.has(selected))return;
 const q=new URLSearchParams({hair:hair.value}),target=new URL('./'+selected+'.html?'+q,location.href);
 history.replaceState(null,'',location.pathname+'?'+new URLSearchParams({study:selected,hair:hair.value}));
 const started=performance.now();frame.src=target.href;
 while(epoch===generation&&performance.now()-started<16000){
  await new Promise(resolve=>setTimeout(resolve,60));
  const w=frame.contentWindow;if(epoch!==generation||!w||w.location.href!==target.href||!w.READY)continue;
  if(typeof w.renderOut!=='function'||!Array.isArray(w.VH_SCENES))break;
  film=w;dur=Number(w.VH_SCENES.at(-1)?.t1)||0;if(dur<=0)break;
  seek.max=dur;by('duration').textContent=label(dur);play.disabled=seek.disabled=false;draw(0);msg.textContent='';return;
 }
 if(epoch===generation)msg.textContent='The study did not load. Use a local HTTP server with WebGL enabled.';
}
study.addEventListener('change',load);hair.addEventListener('change',load);
seek.addEventListener('input',()=>{pause();draw(Number(seek.value));});
play.addEventListener('click',()=>{if(!film)return;if(raf){pause();return;}if(t>=dur)draw(0);start=t;clock=performance.now();play.textContent='Pause';raf=requestAnimationFrame(step);});
load();
