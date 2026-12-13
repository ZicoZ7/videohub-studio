import * as T from 'three';
import {actor,V,clamp,ease,mix,rand,group,box,matte,oval,mesh,tube} from './rig.mjs';
import {street,tram,hill} from './world.mjs';
import {rocketActor,rocketManifest} from './rocketbox-ps2.mjs';
const montage=[
 [0,'Rain at street level','street',43],
 [2.20,'Walk to the lit kiosk','street',49],
 [4.20,'Cup in hand','street',43],
 [6.10,'Night tram aisle','tram',43],
 [8.33,'Window-side profile','tram',44],
 [10.37,'The ridge terminus','hill',45],
 [12.57,'Recognize a familiar face','hill',49],
 [14.47,'Answer the look','hill',46],
 [16.53,'Two figures above the city','hill',45],
];
const dialogue=[
 [0,'Waiting by the shelter','hill',44],
 [2.53,'Over the waiting shoulder','hill',44],
 [4.87,'The other look','hill',42],
 [6.97,'Glance down at the cup','hill',44],
 [9.50,'Hold on the reaction','hill',42]
];
const study=(id,width,height,durationInFrames)=>({study:id,width,height,fps:30,durationInFrames,scenes:(id==='montage'?montage:dialogue).map(([t,name],i,rows)=>({name,t0:t,t1:rows[i+1]?.[0]??durationInFrames/30}))});
export const ps2Studies={montage:study('montage',540,960,558),dialogue:study('dialogue',640,480,360)};
function batches(root,exclude=[]){
 root.updateMatrixWorld(true);const buckets=new Map(), inv=root.matrixWorld.clone().invert();
 for(const child of root.children.slice()){
  if(exclude.includes(child))continue;
  child.traverse(o=>{
   if(!o.isMesh||o.geometry.type!=='BoxGeometry'||Array.isArray(o.material)||o.material.transparent)return;
   const key=o.material.uuid;
   if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(o);
  });
 }
 for(const ls of buckets.values())if(ls.length>2){
  const a=new T.InstancedMesh(ls[0].geometry,ls[0].material,ls.length);
  for(const [i,o] of ls.entries()){a.setMatrixAt(i,inv.clone().multiply(o.matrixWorld));o.removeFromParent();}
  a.instanceMatrix.needsUpdate=true;root.add(a);
 }
}
const lead={hero:0,coat:'#4d686b',pants:'#3c414d',trim:0xbab194,thread:0x504c49,skin:0xbe8b66,hair:0x3a302a};
const friend={hero:1,coat:'#adb0a6',tee:true,pants:'#49454a',trim:0xc4a494,thread:0x654448,skin:0xa6694c,hair:0x48382b,size:.978,swept:true};
const crowdColors=['#4c5366','#775645','#677154','#6b596a','#9c786b','#4d7070'];
export function createPS2Scene(canvas,options=ps2Studies.montage){
 const id=options.study??'montage',config=ps2Studies[id], timeline=id==='montage'?montage:dialogue;
 const out=canvas.getContext('2d',{alpha:false});const off=document.createElement('canvas');
 const H=id==='montage'?672:432,W=Math.round(H*(options.width??canvas.width)/(options.height??canvas.height));
 const gpu=new T.WebGLRenderer({canvas:off,antialias:false,preserveDrawingBuffer:true,alpha:false,powerPreference:'high-performance'});
 gpu.shadowMap.enabled=true;gpu.shadowMap.type=T.PCFShadowMap;
 gpu.setPixelRatio(1);gpu.setSize(W,H,false);gpu.outputColorSpace=T.SRGBColorSpace;gpu.toneMapping=T.ACESFilmicToneMapping;gpu.toneMappingExposure=1.12;
 const cam=new T.PerspectiveCamera(44,W/H,.05,160);
 const env={};let dead=false;
 function load(kind){
  if(env[kind])return env[kind];
  const o=kind==='street'?street():kind==='tram'?tram():hill();
  batches(o.scene,[o.outer,o.van,o.car,o.shelter,...(o.fixtures??[])].filter(Boolean));if(o.outer)batches(o.outer);
  o.a=rocketActor(o.scene,{asset:rocketManifest.commute});o.b=rocketActor(o.scene,{asset:rocketManifest.lookout,size:.98});
  o.extra=Array.from({length:kind==='street'?13:kind==='tram'?4:5},(_,i)=>rocketActor(o.scene,{asset:rocketManifest.crowd[(i+(kind==='street'?0:2))%rocketManifest.crowd.length],size:.89+rand(i*37)*.18}));
  if(kind==='street'){
   o.umbrellas=[0x543950,0x405470,0x5e4a4e].map(color=>{
    const u=group(o.scene);const m=matte(color);m.side=T.DoubleSide;
    mesh(u,new T.SphereGeometry(1,9,4,0,Math.PI*2,0,Math.PI/2),m,0,0,0).scale.set(.54,.21,.54);tube(u,matte(0x756964),0,-.36,0,.012,.013,.73,7);return u;});
  }
  if(kind==='hill'){
   for(const group of [o.car,o.shelter,...o.fixtures,o.a.root,o.b.root,...o.extra.map(x=>x.root)])
    group.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true});
   const cup=group(o.scene,3.26,.50,-1.95);cup.visible=false;
  }
  env[kind]=o;return o;
 }
 const aim=(x,y,z,tx,ty,tz,fov,roll=0)=>{cam.position.set(x,y,z);cam.up.set(0,1,0);cam.lookAt(tx,ty,tz);cam.rotateZ(roll);cam.fov=fov;cam.updateProjectionMatrix()};
 function picture(n,t,u){
  const [start,,kind,fov]=timeline[n],s=load(kind),dt=t-start;
  s.a.root.visible=true;s.b.root.visible=false;
  if(kind==='street'){
   s.weather(t);s.van.position.z=-14+1.32*t;s.van.rotation.y=0;s.van.userData.wheels.forEach(w=>w.rotation.x=1.32*t/.305);
   for(let i=0;i<s.extra.length;i++){
    const side=i%2?1:-1,z=i<5?2.8-i*.97:-2.0-i*1.25,dir=i%3===1?1:-1;
    const px=side*(5.82+rand(i*3)*1.52),pz=z+t*dir*.65; s.extra[i].pose(t,{x:px,y:.077,z:pz,yaw:dir===1?0:Math.PI,walk:1,travel:.65,phase:i*.317,hold:i<3?.72:0});
    if(i<3){s.extra[i].cup.visible=false;const grip=s.extra[i].grip;grip.updateWorldMatrix(true,false);const q=grip.getWorldPosition(V());s.umbrellas[i].position.set(q.x,q.y+.76,q.z);s.umbrellas[i].rotation.z=.028*Math.sin(t*5+i);}
   }
  }
  if(kind==='tram'){
   s.outer.position.z=dt*3.9+(n===4?8.55:0);
   s.extra.forEach((a,i)=>a.pose(t,{x:i===2?-.52:i%2?1.10:-1.01,z:[-.97,-1.13,-3.47,-3.04][i],yaw:i===2?.17:i%2?-1.48:1.48,hold:i===1?.46:0,sit:i===2?0:1,look:.12*Math.sin(t+i),blink:6.8+i*.7}));
  }
  if(kind==='hill'){
   s.extra.forEach((a,i)=>a.pose(t,{x:i<2?-5.7+i*.93:3.5+(i-2)*1.32,z:-3.65-i%2*.31+t*.055,yaw:i%2?Math.PI:1.3,walk:i%2?0:.5,travel:.16,phase:i*.33}));
   s.b.root.visible=true;
  }
  if(id==='montage'){
   if(n===0){
    s.a.pose(t,{x:-2.82,y:.012,z:2.20-t*.93,yaw:Math.PI-.25,walk:1,travel:.96,phase:.15});
    aim(2.70-.64*u,2.75-.16*u,6.25-.14*u,-2.29,1.19,-.40,fov+4,-.007);
   }else if(n===1){
    const z=.25-dt*.83;
    s.a.pose(t,{x:-2.82,y:.012,z,yaw:Math.PI-.36,walk:1,travel:.83,phase:.15,look:.16});
    aim(-2.08-.35*u,1.42+.025*Math.sin(dt*11),z+2.85,-3.30,1.08,z-.59,fov,-.011);
   }else if(n===2){
    const q=ease(dt/.50);
    s.a.pose(t,{x:-3.00,z:-1.30,yaw:.55,hold:.25+q*.75,look:-.26+.17*q,nod:.21-.21*q,blink:5.61});
    aim(-2.18+.22*u,1.44,-.03-.09*u,-2.98,1.33,-1.30,fov,.005);
   }else if(n===3){
    s.a.pose(t,{x:.20,z:.60,yaw:-.15,hold:.88,look:.29,lean:.028*Math.sin(t*2.4),blink:7.6});
    aim(-.37+.10*u,1.53,3.94-.17*u,-.04,1.26,-.23,fov+5,-.006);
   }else if(n===4){
    const r=ease((dt-.30)/.66);
    s.a.pose(t,{x:.33,z:.83,yaw:-.28,hold:.92,look:.12+r*.61,nod:-.025*r,lean:.023*Math.sin(t*2.4),blink:9.66});
    aim(-.76+.05*u,1.54,1.36-.05*u,.34,1.47,.82,fov+1,0);
   }else{
    const done=(n>=6),q=ease((t-12.7)/.71);
    const x=done?-.74:-1.73+.45*dt;
    s.a.pose(t,{x,z:done?.35:.61-dt*.12,yaw:done?1.28:1.43,hold:.85,walk:done?0:1,travel:.47,look:.19,blink:14.12,react:n===6?.5*q:0});
    s.b.pose(t,{x:.69,z:.14,yaw:-1.04,hold:0,look:done?-.11:-.24,react:n===7?.58*ease((dt-.12)/.32)*ease((2-dt)/.5):0,blink:15.73});
    if(n===5)aim(4.55-.70*u,2.66,7.8-.23*u,-1.06,1.02,-1.90,fov,-.004);
    if(n===6)aim(1.67,1.61,2.03-.14*u,-.73,1.49,.34,fov,.008);
    if(n===7)aim(-1.60+.06*u,1.51,1.50,.69,1.49,.17,fov,-.007);
    if(n===8)aim(.47+.26*u,1.18+.13*u,5.15,-.01,1.14,-.28,fov,0);
   }
  }else{
   const cue=n===1?ease((dt-.13)/.38):n===3?ease(dt/.4):0;
   const answer=n===2?.56*ease(dt/.38)*ease((2.10-dt)/.4):n===4?.38*ease((dt-.4)/.59):.0;
   s.a.pose(t,{x:-.70,z:.34,yaw:1.26,look:.18,nod:n===3?.16*cue:0,hold:.70+.27*cue,react:.32*cue,blink:4.11});
   s.b.pose(t,{x:.65,z:.12,yaw:-1.08,look:-.14,nod:n===4?.20*answer:0,react:answer,blink:10.7});
   if(n===0)aim(.42-.29*u,1.35,4.3,.04,1.14,-.48,fov);
   if(n===1)aim(1.03,1.61,1.53-.065*u,-.69,1.49,.34,fov,.002);
   if(n===2)aim(-1.13,1.56,1.63,.66,1.48,.13,fov,-.003);
   if(n===3)aim(.24,1.46,2.46,.01,1.18,.15,fov);
   if(n===4)aim(-.575,1.56,1.09-.08*u,.65,1.54,.125,fov);
  }
  gpu.render(s.scene,cam);
 }
 function drawFrame(frame){
  if(dead)return;
  const t=clamp(frame,0,config.durationInFrames-1)/30;
  const n=Math.max(0,timeline.findLastIndex(s=>s[0]<=t));
  const u=clamp((t-timeline[n][0])/((timeline[n+1]?.[0]??config.durationInFrames/30)-timeline[n][0]));
  picture(n,t,u);
  const w=canvas.width,h=canvas.height;
  out.fillStyle='#171b28';out.fillRect(0,0,w,h);out.imageSmoothingEnabled=true;out.imageSmoothingQuality='medium';out.drawImage(off,0,0,w,h);
 }
 function dispose(){
  dead=true;
  const seen=new Set();
  const free=a=>{if(a&&!seen.has(a)){seen.add(a);a.dispose?.()}};
  for(const {scene} of Object.values(env))scene.traverse(o=>{
   if(o.isInstancedMesh)free(o);free(o.geometry);const mats=Array.isArray(o.material)?o.material:[o.material];
   for(const m of mats){free(m?.map);free(m?.emissiveMap);free(m)}
  });
  gpu.dispose();gpu.forceContextLoss();
 }
 return {drawFrame,dispose};
}
