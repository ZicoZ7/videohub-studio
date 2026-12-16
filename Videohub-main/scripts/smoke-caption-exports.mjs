import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';

export async function verifyCaptionExports(origin, workspace) {
 const post=(body)=>({method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)});
 const call=async (endpoint, init)=>{const r=await fetch(origin+endpoint,{signal:AbortSignal.timeout(20000),...init}); if(!r.ok) throw Error(endpoint+' '+r.status+': '+(await r.text()).slice(0,400)); return r;};
 const cmd=(exe,args)=>{const r=spawnSync(exe,args,{timeout:20000,windowsHide:true,maxBuffer:10000000});if(r.status!==0)throw Error(exe+': '+(r.stderr?.toString()??r.error));return r.stdout;};
 for(const [orientation,w,h] of [['portrait',180,320],['landscape',320,180]]){
  const dir=path.join(workspace,'films','qa-cc-'+orientation);
  fs.mkdirSync(path.join(dir,'.videohub'),{recursive:true});fs.mkdirSync(path.join(dir,'audio'),{recursive:true});
  fs.copyFileSync(new URL('../templates/new-film/render.js',import.meta.url),path.join(dir,'render.js'));
  fs.writeFileSync(path.join(dir,'index.html'),'<!doctype html><meta charset="utf-8"><style>body{margin:0}canvas{display:block}</style><canvas width="'+w+'" height="'+h+'"></canvas><script>const c=document.querySelector("canvas"),g=c.getContext("2d");window.renderOut=t=>{g.fillStyle="#102045";g.fillRect(0,0,c.width,c.height);if(t>=1){g.fillStyle="#db952e";g.fillRect(c.width*.2,c.height*.27,c.width*.6,c.height*.21);}};window.renderOut(0);window.READY=true;</script>');
  fs.writeFileSync(path.join(dir,'words.json'),JSON.stringify([[.10,.30,'Visible'],[.30,.54,'caption.']]));
  fs.writeFileSync(path.join(dir,'.videohub','project.json'),JSON.stringify({title:'QA export '+orientation,live:{page:'index.html',fps:30,dur:2,w,h},render:{workers:1,env:{DUR:'2'}},transcript:{file:'words.json'}}));
  cmd('ffmpeg',['-nostdin','-v','error','-y','-f','lavfi','-i','sine=frequency=440:duration=2','-c:a','pcm_s16le',path.join(dir,'audio','mix.wav')]);
  const {projects}=await (await call('/api/projects?refresh=1')).json(),p=projects.find(p=>p.title==='QA export '+orientation);assert.ok(p);
  const trRoute='/api/project/'+p.id+'/transcript',tr=await (await call(trRoute)).json();assert.equal(tr.exportCaptions,true);
  const render=async cc=>{
   await call(trRoute,post({burnIn:cc}));
   const queued=await (await call('/api/jobs',post({project:p.id,mode:'full',workers:1,burnCaptions:cc,env:{VIDEOHUB_ENCODER:'x264'}}))).json();
   let j;
   for(let i=0;i<23;i++){j=await (await call('/api/jobs/'+queued.id+'?wait=5')).json();if(['done','failed','cancelled'].includes(j.state))break;await delay(100);}
   assert.equal(j?.state,'done',JSON.stringify({error:j?.error,state:j?.state}));assert.equal(j.burnedCaptions===true,cc);
   const out=fs.realpathSync(j.outputPath);assert.ok(out.startsWith(fs.realpathSync(dir)+path.sep));
   const m=JSON.parse(cmd('ffprobe',['-v','error','-show_streams','-of','json',out]));const v=m.streams.find(x=>x.codec_type==='video');assert.equal(v.width,w);assert.equal(v.height,h);
   assert.ok(m.streams.some(x=>x.codec_type==='audio'));
   const frame=(t)=>cmd('ffmpeg',['-nostdin','-v','error','-ss',String(t),'-i',out,'-frames:v','1','-pix_fmt','rgb24','-f','rawvideo','-']);
   const bright=(b)=>{let n=0;for(let y=Math.floor(h*.69);y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*3;if(Math.min(b[k],b[k+1],b[k+2])>170)n++;}return n;};
   assert.ok(cc ? bright(frame(.35))>8 : bright(frame(.35))===0,'Speech pixels must follow CC');
   assert.equal(bright(frame(1.35)),0,'No captions may appear during the closing banner');
   const detail=await (await call('/api/project/'+p.id)).json();assert.equal(detail.latest,j.output);
   const bytes=Buffer.from(await (await call('/media?p='+encodeURIComponent(out))).arrayBuffer());assert.deepEqual(bytes,fs.readFileSync(out),'Served file must be the newest render');
  };
  if(orientation==='portrait'){await render(true);await render(false);}else await render(true);
 }
 console.log('PASS: installed render queue; portrait CC on/off, landscape sizing, clear closing banner, and exact newest MP4 bytes.');
}
if (process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
 const origin=process.argv[2];assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/);
 const r=await fetch(origin+'/api/config');assert.ok(r.ok);
 await verifyCaptionExports(origin,(await r.json()).workspace);
}
