import {paperCue,paperCard,paperEnter,paperLeader,paperPane,paperTicks} from './paper-motion.mjs';
import {drawGym} from './gym-edges.mjs';
import * as T from 'three';
import {makeAthlete,setAthletePose,bindBones,applyGymSideProfile} from './nordic-rig.mjs';
import {gymEquipment} from './equipment.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), W=720,H=1280,S=new T.Scene(), gym=gymEquipment(T);
const bg='#eee1c6',paper='#fff2d8',ink='#26323b',muted='#56636c',rust='#b74d2f',ochre='#d29a3b';
S.background=new T.Color(paper);
S.add(new T.HemisphereLight('#fff8eb','#9a8d84',2));
const key=new T.DirectionalLight('#fff7f0',2); key.position.set(3,6,4);key.castShadow=true;
key.shadow.camera.left=-2;key.shadow.camera.right=2;key.shadow.camera.top=3;key.shadow.camera.bottom=-3;
key.shadow.camera.far=15;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.015;S.add(key);
const plane=new T.Mesh(new T.PlaneGeometry(100,100),new T.ShadowMaterial({opacity:.21}));
plane.rotation.x=-Math.PI/2;plane.position.y=.008;plane.receiveShadow=true;S.add(plane);
const stage=new T.Mesh(new T.CircleGeometry(1,64),new T.MeshBasicMaterial({color:'#dbad76'}));stage.rotation.x=-Math.PI/2;
stage.scale.set(.57,.98,1);stage.position.set(0,.006,.27);S.add(stage);
const web=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});
web.setSize(W,H,false);web.shadowMap.enabled=true;web.shadowMap.type=T.PCFSoftShadowMap;
const out=document.querySelector('canvas'),ctx=out.getContext('2d'), cam=new T.OrthographicCamera();
const machine=gym.seatedCurl(), bench=gym.nordicBench(), curl=makeAthlete({gender:'male',outfit:'black'}), nord=makeAthlete({gender:'male',outfit:'black'});
const woman=makeAthlete({gender:'female',outfit:'black'});
 S.add(machine.group,bench.group,curl.mesh,nord.mesh,woman.mesh);
const lengths=Object.fromEntries(bindBones.map(b=>[b.id,b.r]));
const sm=v=>{v=T.MathUtils.clamp(v,0,1);return v*v*(3-2*v)};
const interp=(t,keys)=>{if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){const [a,x]=keys[i-1], [b,y]=keys[i];return T.MathUtils.lerp(x,y,sm((t-a)/(b-a)));}return keys.at(-1)[1];};
const roll=(o,x,y,z)=>V(x,y,z).add(o);
function arms(j,side,sh,theta,curling){
 const elbow=roll(sh,side*.045,-.275,theta*.075-.014);
 const wrist=roll(elbow,-side*.013,curling?-.105:.035,curling?.23:.252);
 j['upper'+side]=[sh,elbow];j['lower'+side]=[elbow,wrist];j['hand'+side]=[wrist,roll(wrist,0,-.012,.055)];
}
function nordic(angle,actor=nord,rearNeutral=false){
 const j={}, up=V(0,Math.cos(angle),Math.sin(angle)), front=V(0,-Math.sin(angle),Math.cos(angle));
 bench.group.scale.z=.65;
 const k=V(0,.23,.066), hips=k.clone().addScaledVector(up,lengths['thigh1']);
 const torso=hips.clone().addScaledVector(up,-.077), neck=torso.clone().addScaledVector(up,.65);
 j.trunk=[torso,neck];
 // Keep the cervical spine long in rear teaching angles, rather than
 // letting the head silhouette tuck directly into the raised trapezius.
 const nape=rearNeutral?neck.clone().addScaledVector(up,.033):neck;
 j.head=[nape,nape.clone().addScaledVector(up,.30).addScaledVector(front,rearNeutral?.030:.043)];
 for(const s of [-1,1]){
  const knee=roll(k,s*.118,0,0), hip=roll(hips,s*.104,0,0);
  const ank=roll(knee,s*.014,-.039,-Math.sqrt(lengths['shin1']**2-.039**2-.014**2));
  j['thigh'+s]=[hip,knee];j['shin'+s]=[knee,ank];
  j['shoe'+s]=[ank,roll(ank,0,.047,-.138)];
  const sh=roll(torso.clone().addScaledVector(up,.592),s*.201,-.012,0);
  arms(j,s,sh,angle,false);
 }setAthletePose(actor,j); for(const s of [-1,1])actor.bones[bindBones.findIndex(b=>b.id==="shoe"+s)].rotation.set(0,Math.PI,0);
 return {k,cm:torso.clone().addScaledVector(up,.37)};
}
function seated(q){
 const j={}, hip=V(0,machine.seatY+.085,-.117);
 const trunk=roll(hip,0,-.077,0),neck=roll(trunk,0,.653,-.058);
 const knee=roll(hip,0,-.046,.431), alpha=T.MathUtils.lerp(.08,1.72,q);
 const d=V(0,-Math.sin(alpha),Math.cos(alpha));
 j.trunk=[trunk,neck];j.head=[neck,roll(neck,0,.30,.02)];
 for(const s of [-1,1]){
  const hp=roll(hip,s*.104,0,0), kn=roll(knee,s*.12,0,0), an=kn.clone().addScaledVector(d,lengths['shin1']);
  j['thigh'+s]=[hp,kn];j['shin'+s]=[kn,an];
  j['shoe'+s]=[an,roll(an,0,.105,.10)];
  arms(j,s,roll(trunk,s*.202,.594,-.030),0,true);
 }
 const roller=knee.clone().addScaledVector(d,.316).addScaledVector(V(0,-Math.cos(alpha),-Math.sin(alpha)),.084);
 machine.rollerAt(roller);
 setAthletePose(curl,j);
}
function segment(v1,v2,r,color){const m=new T.Mesh(new T.CylinderGeometry(r,r,1,12),new T.MeshBasicMaterial({color}));S.add(m);move(m,v1,v2);return m;}
function move(m,p,q){m.position.copy(p).lerp(q,.5);m.scale.y=p.distanceTo(q);m.quaternion.setFromUnitVectors(V(0,1,0),q.clone().sub(p).normalize());}
const lever=segment(V(0),V(0,1),.011,rust),drop=segment(V(0),V(0,1),.011,ochre),base=segment(V(0),V(0,1),.010,ink);
const pivot=new T.Mesh(new T.SphereGeometry(.029,18,14),new T.MeshBasicMaterial({color:rust}));S.add(pivot);
// A posed overlay bound to the same skin weights, not disconnected objects.

function heat(actor){
 const g=actor.mesh.geometry.clone(),pos=g.getAttribute('position'),normal=g.getAttribute('normal');
 for(let i=0;i<pos.count;i++)pos.setXYZ(i,pos.getX(i)+.0035*normal.getX(i),pos.getY(i)+.0035*normal.getY(i),pos.getZ(i)+.0035*normal.getZ(i));
 pos.needsUpdate=true;
 const material=new T.MeshBasicMaterial({color:rust,transparent:true,opacity:.85,depthWrite:false,side:T.FrontSide,polygonOffset:true,polygonOffsetFactor:-1});
 material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 heatBind;varying vec3 heatN;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nheatBind=position; heatN=normal;');
    shader.fragmentShader='varying vec3 heatBind;varying vec3 heatN;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float x=(abs(heatBind.x)-.119)/.057;
      float y=(heatBind.y-.711)/.156;
      float falloff=(1.-smoothstep(.62,1.13,x*x+y*y))*smoothstep(.12,.60,-heatN.z);
      diffuseColor.a*=falloff;
      if(diffuseColor.a<.012)discard;
    `);
 };
 const m=new T.SkinnedMesh(g,material);
 m.frustumCulled=false;actor.mesh.add(m);m.bind(actor.mesh.skeleton,actor.mesh.bindMatrix);m.renderOrder=3;return m;
}
const thighHeat=heat(nord),womanHeat=heat(woman);
const upright=segment(V(0),V(0,1),.029,muted), feet=segment(V(0),V(0,1),.026,ink);
const anchor=V(0,1.14,-1.08);
move(upright,V(0,.03,anchor.z),V(0,1.29,anchor.z));move(feet,V(-.26,.025,anchor.z),V(.26,.025,anchor.z));
// One continuous flat resistance strap: back anchor, flanks, chest, back anchor.
const bandGreen='#207766',bandRim='#16483e';
const bandSteps=32, lanes=[-.5,-.36,.36,.5], strip=new T.BufferGeometry();
const bandPos=new T.Float32BufferAttribute(new Float32Array((bandSteps+3)*lanes.length*3),3);
const bandColor=new T.Float32BufferAttribute(new Float32Array((bandSteps+3)*lanes.length*3),3);
const bandIndex=[];
for(let i=0;i<bandSteps+3;i++)for(let j=0;j<lanes.length;j++){
 const q=i*lanes.length+j,c=new T.Color(j===0||j===lanes.length-1?bandRim:bandGreen);
 bandColor.setXYZ(q,c.r,c.g,c.b);
 if(i&&j)bandIndex.push(q-lanes.length-1,q-lanes.length,q,q-lanes.length-1,q,q-1);
}
strip.setAttribute('position',bandPos);strip.setAttribute('color',bandColor);strip.setIndex(bandIndex);
const band=new T.Mesh(strip,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
band.frustumCulled=false;S.add(band);
const grommet=new T.Mesh(new T.TorusGeometry(.034,.007,12,28),new T.MeshBasicMaterial({color:bandRim}));
grommet.position.copy(anchor).add(V(0,0,.012));grommet.rotation.y=Math.PI*.5;S.add(grommet);
function wrapAssist(k,angle){
 const up=V(0,Math.cos(angle),Math.sin(angle)),front=V(0,-Math.sin(angle),Math.cos(angle));
 const chest=k.clone().addScaledVector(up,.882);
 const sizeX=.225, back=-.112, frontDepth=.183, sweep=Math.PI*1.34;
 const points=[anchor.clone().add(V(-.020,0,.020))];
 for(let i=0;i<=bandSteps;i++){
   const theta=(i/bandSteps-.5)*sweep, co=Math.cos(theta),si=Math.sin(theta);
   const z=co>=0?frontDepth*co:Math.abs(back)*co;
   points.push(chest.clone().add(V(sizeX*si,0,0)).addScaledVector(front,z).addScaledVector(up,.012*co));
 }
 points.push(anchor.clone().add(V(.020,0,.020)));
 const straight=points[0].distanceTo(points[1])+points.at(-1).distanceTo(points.at(-2));
 const width=T.MathUtils.clamp(.053-(straight-1.4)*.014,.041,.054);
 points.forEach((point,i)=>{
   const axis=i===0||i===points.length-1?V(0,1,0):up;
   lanes.forEach((f,j)=>{
     const v=point.clone().addScaledVector(axis,f*width);
     bandPos.setXYZ(i*lanes.length+j,v.x,v.y,v.z);
   });
 });
 bandPos.needsUpdate=true;
 const pin=points.at(-2).clone().lerp(points.at(-1),.48);
 return pin;
}
const splitAngle=[[0,.18],[2.5,.28],[4.2,.30],[6.7,1.02],[7.2,1.04],[7.6,.02],[9.23,.02]];
const detailAngle=[[9.23,.02],[10.25,.02],[11.50,.31],[13.75,.31],[17.7,.90],[17.99,.93],[18,.13],[20.25,.24],[23.15,.33],[27.72,.54]];
function shot({seat,t,span,target,view,rect,diagram,posterior,assist,pose,female=false,tag,callout}){
 let feature;
 machine.group.visible=curl.mesh.visible=seat;bench.group.visible=!seat;nord.mesh.visible=!seat&&!female;woman.mesh.visible=!seat&&female;stage.visible=!seat;
 lever.visible=drop.visible=base.visible=pivot.visible=!!diagram;thighHeat.visible=!!posterior&&!female;womanHeat.visible=!!posterior&&female;
 thighHeat.material.opacity=womanHeat.material.opacity=posterior ? .82+.08*Math.sin(t*2.9) : 0;
 upright.visible=feet.visible=!!assist;
 band.visible=grommet.visible=!!assist;
 if(seat)seated(interp(t%2.18,[[0,0],[.29,0],[.86,1],[1.08,1],[1.92,0],[2.18,0]]));
 else{
   const angle=pose??interp(t,t<9.23?splitAngle:detailAngle);
   const {k,cm}=nordic(angle,female?woman:nord,view.z<-.5);
   if(posterior)feature=k.clone().add(V(.105, Math.cos(angle)*.22+.035, Math.sin(angle)*.22-.105));
   if(diagram){k.x=.245;cm.x=.245;feature=k.clone();const bottom=V(.245,.092,cm.z);pivot.position.copy(k);move(lever,k,cm);move(drop,cm,bottom);move(base,bottom,V(.245,.092,k.z));}
   if(assist)feature=wrapAssist(k,angle);
 }
 if(!female) applyGymSideProfile(seat?curl:nord, Math.abs(view.x)>Math.abs(view.z)*1.15 ? 1 : 0);
 const [x,y,w,h]=rect;cam.left=-span/2;cam.right=span/2;cam.top=span*h/w/2;cam.bottom=-cam.top;cam.near=.1;cam.far=50;
 cam.position.copy(target).add(view);cam.lookAt(target);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 web.setViewport(0,0,w,h);web.setScissor(0,0,w,h);web.setScissorTest(true);drawGym(web,S,cam);
 const pad=10;
 paperPane(ctx,x+pad,y+7,w-pad*2,h-14,()=>ctx.drawImage(web.domElement,0,H-h,w,h,x,y,w,h),{
   fill:bg,edge:posterior?rust:'#b69b77',inset:6,r:17
 });
 if(tag)badge(tag,x+pad+15,y+20);
 if(callout&&feature){
   const q=feature.project(cam), ax=x+(q.x+1)*w*.5,ay=y+(1-q.y)*h*.5;
   if(posterior)leader(callout,ax,ay,x+w*.56,y+h*.20,rust);
   else if(assist)leader(callout,ax,ay,x+w*.46,y+h*.17,bandGreen);
   else leader(callout,ax,ay,x+w*.09,y+h*.77,rust);
 }
}
function round(x,y,w,h,r){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);
}
let paperAge=0;
function badge(text,x,y,{color=ink,active=false,delay=0}={}){
 ctx.font='750 23px "Segoe UI",Arial,sans-serif';const w=Math.ceil(ctx.measureText(text).width)+32;
 paperEnter(ctx,paperCue(paperAge,delay),()=>{
  paperCard(ctx,x,y,w,39,{fill:active?ink:paper,edge:color,stitch:active?'#e4cba2':'#9e8462',unit:1.28});
  ctx.fillStyle=active?paper:ink;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(text,x+16,y+19,w-27);
 },{x:8,y:10});return w;
}
function leader(text,ax,ay,x,y,color){
 ctx.font='750 23px "Segoe UI",Arial,sans-serif';const ex=x+(ctx.measureText(text).width+32)*.5;
 const f=paperCue(paperAge,0,.29);
 paperLeader(ctx,[[ax,ay],[ex,ay],[ex,y+20]],f,color,{backing:paper});
 ctx.save();ctx.globalAlpha=f;ctx.beginPath();ctx.arc(ax,ay,6,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.restore();
 badge(text,x,y,{color,delay:.08});
}
function split(t,second){
 const work=t-31.30, pose=second?interp(work%5.35,[[0,.06],[1,.12],[3.6,.75],[4.15,.75],[5.35,.06]]):undefined;
 shot({seat:true,t,span:3.08,target:V(.02,.78,.05),view:V(5,.36,.23),rect:[28,92,664,448],tag:'Seated leg curl'});
 shot({seat:false,t,pose,span:2.64,target:V(0,.78,.22),view:V(5,.38,0),rect:[28,562,664,495],diagram:second&&t>=40.47,tag:'Nordic curl',callout:second?'Knee pivot':undefined});
}
function frame(t){
 const beat=window.VH_SCENES.find(q=>t<q.t1);paperAge=t-(beat?.t0??0);
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 if(t<9.23){split(t,false);}
 else if(t<18){
   shot({seat:false,t,span:2.31,target:V(0,.68,.30),view:V(5,.48,0),rect:[28,250,664,730],diagram:t>=12.6,callout:'Knee pivot'});
 } else if(t<27.73){
   const z=sm((t-18)/8);
   shot({seat:false,t,span:2.10-.34*z,target:V(0,.70-.11*z,.18),view:V(2.64,1.55,-4.55),rect:[28,230,664,760],posterior:true,callout:'Hamstrings'});
 } else if(t<31.30) {
   const poses=[.03,.24,.52,.92], names=['Start','Lean','Lower','Finish'];
   const active=Math.min(3,Math.floor((t-27.73)*1.34));
   for(let i=0;i<4;i++){
     paperEnter(ctx,paperCue(t,27.73+i*.075,.24),()=>{
      shot({seat:false,t,pose:poses[i],span:2.35,target:V(0,.66,.27),view:V(5,.95,-1.4),rect:[24+i*168,450,168,236]});
      badge(names[i],42+i*168,649,{color:active===i?ink:muted,active:active===i,delay:i*.075});
     },{x:13,y:22});
   }
 } else if(t<46.77){split(t,true);}
 else if(t<56){
   const tt=t-46.77, pose=interp(tt,[[0,.05],[1.2,.05],[4.42,.71],[5.4,.71],[8.45,.14],[9.23,.14]]);
   shot({seat:false,t,pose,assist:true,span:2.72,target:V(0,.79,-.07),view:V(5,.49,.15),rect:[28,270,664,720],callout:'Assist band'});
 } else if(t<65) {
   const pose=interp(t-56,[[0,.035],[1.2,.035],[3,.32],[3.75,.32],[5.7,.78],[6.7,.78],[8.85,.035]]);
   shot({female:true,seat:false,t,pose,span:2.48,target:V(0,.69,.31),view:V(5,.52,0),rect:[28,222,664,800],diagram:t>=59&&t<63.7,callout:'Knee pivot'});
 } else {
   const pose=interp(t-65,[[0,.15],[.85,.15],[3.72,.57],[5.05,.57],[7.65,.17],[8.99,.17]]);
   shot({female:true,seat:false,t,pose,span:1.98,target:V(0,.67,.15),view:V(2.05,1.60,-4.60),rect:[28,225,664,760],posterior:t>=66.15,callout:'Hamstrings'});
 }
}
window.VH_SCENES=[
 {name:'Seated curl and Nordic comparison',t0:0,t1:9.23},
 {name:'Nordic side lever',t0:9.23,t1:18},
 {name:'Rear three-quarter and hamstrings',t0:18,t1:27.73},
 {name:'Nordic motion phases',t0:27.73,t1:31.30},
 {name:'Compare knee and hip motion',t0:31.30,t1:46.77},
 {name:'Band-assisted Nordic',t0:46.77,t1:56},
 {name:'Female Nordic curl — side profile',t0:56,t1:65},
 {name:'Female Nordic curl — rear three-quarter',t0:65,t1:74}
];
window.renderOut=t=>frame(T.MathUtils.clamp(t,0,73.999));
window.renderOut(0);window.READY=true;
