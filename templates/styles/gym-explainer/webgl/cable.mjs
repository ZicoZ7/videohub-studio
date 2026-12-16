import {paperCue,paperCard,paperEnter,paperLeader} from './paper-motion.mjs';
import {drawGym} from './cable-edges.mjs';
import * as T from 'three';
import * as CableRig from './cable-rig.mjs';
const {makeAthlete,setAthletePose,bindBones}=CableRig;
import {gymEquipment} from './equipment.mjs';
const W=720,H=1280,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const C={scene:'#eee1c6',card:'#fff2d8',ink:'#26323b',secondary:'#56636c',rust:'#b74d2f',ochre:'#d29a3b'};
const S=new T.Scene();S.background=new T.Color(C.scene);
S.add(new T.HemisphereLight('#fffdf8','#878173',2.15));
const key=new T.DirectionalLight('#fff5e8',1.3);key.position.set(-4,6,4);key.castShadow=true;Object.assign(key.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:.1,far:14});key.shadow.mapSize.set(1024,1024); key.shadow.normalBias=.018; S.add(key);
const floor=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.18}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});
gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.14;
const out=document.querySelector('canvas'),ctx=out.getContext('2d'),cam=new T.OrthographicCamera(-1,1,2,-2,.1,50);
const {cableStation}=gymEquipment(T);
function station(ratio){
 const m=cableStation(ratio);S.add(m.group);
 const link=new T.Mesh(new T.CylinderGeometry(.011,.011,ratio===2?.224:.045,12),new T.MeshStandardMaterial({color:'#4b4d4c'}));m.group.add(link);
 const a=makeAthlete({outfit:'black',hands:'grip'});S.add(a.mesh);a.mesh.position.set(.37,-.018,.470);a.mesh.rotation.y=Math.PI;
 // Fixed cable-tower inputs in metres; grips at the exposed handle ends.
 return {a,m,ratio,link};
}
const variants=[station(1),station(2)];
const length=id=>bindBones.find(x=>x.id===id).r;
function elbowAt(a,w,side,l1,l2,ropeProfile=false){
 const axis=w.clone().sub(a),d=axis.length();axis.multiplyScalar(1/d);
 const k=(l1*l1-l2*l2+d*d)/(2*d);
 const bend=ropeProfile?V(side*.43,-1,-.47):V(side*.12,-1,-.3);bend.addScaledVector(axis,-bend.dot(axis)).normalize();
 return a.clone().addScaledVector(axis,k).addScaledVector(bend,Math.sqrt(Math.max(0,l1*l1-k*k)));
}
const sm=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x);};
function cycle(t,d){
 const p=((t%d)+d)%d/d;
 return p<.18?0:p<.53?sm((p-.18)/.35):p<.62?1:1-sm((p-.62)/.38);
}
const top=V(.37,2.093,-.15),high=V(.37,1.36,.167);
function update(s,q,kind=null,sideProfile=false){
 if(s.sideProfile!==sideProfile){CableRig.applyCableSideProfile?.(s.a,sideProfile?1:0);s.sideProfile=sideProfile;}
 const ropeProfile=sideProfile&&kind===0;
 const handle=V(.37,1.36-.339*q,.167-.039*q);
 const travel=top.distanceTo(handle)-top.distanceTo(high);s.m.setHandle(handle,travel);showAttachment(s,kind,q,handle);s.link.position.set(-.225,(s.ratio===2?.943:.853)+travel/s.ratio,s.ratio===2?-.102:-.115);
 const joints={}; s.a.mesh.updateMatrixWorld(true);
 const hipShift=-.025*q, lean=.012+.026*q;
 joints.trunk=[V(0,.87+hipShift,0),V(0,1.51+hipShift,lean)];
 const neckReveal=sideProfile ? .020 : 0;
 joints.head=[V(0,1.52+hipShift+neckReveal,lean),V(0,1.82+hipShift+neckReveal,lean+.011)];
 for(const side of [-1,1]){
   const grip=s.a.mesh.worldToLocal(handle.clone().add(kind===null?V(-side*.103,0,0):endpoints(kind,q)[side===1?0:1]));
   const wrist=grip.clone().add(V(side*.025,.025,-.04));
   const sh=ropeProfile?V(side*.205,1.465+hipShift,lean*.92):V(side*.205,1.48+hipShift,lean*.92);
   const e=elbowAt(sh,wrist,side,length('upper'+side),length('lower'+side),ropeProfile);
   joints['upper'+side]=[sh,e];joints['lower'+side]=[e,wrist];joints['hand'+side]=[wrist,grip];
   const hp=V(side*.104,.947+hipShift,0),kn=V(side*.124,.515,.071+q*.015),ank=V(side*.134,.104,.002);
   joints['thigh'+side]=[hp,kn];joints['shin'+side]=[kn,ank];joints['shoe'+side]=[ank,V(side*.138,.069,.145)];
 }
 setAthletePose(s.a,joints);
}
const beats=[
 {t0:0,t1:6.17,name:'Paired stations',mode:'pair'},
 {t0:6.17,t1:8.08,name:'Stack selector insert',mode:'pin'},
 {t0:8.08,t1:10.10,name:'Fixed station demonstration',mode:'fixed'},
 {t0:10.10,t1:12.33,name:'Moving station demonstration',mode:'moving'},
 {t0:12.33,t1:19.43,name:'Follow the direct cable',mode:'fixed'},
 {t0:19.43,t1:27,name:'Trace two supporting strands',mode:'pulley'},
 {t0:27,t1:31.4,name:'Where the second strand anchors',mode:'anchor'},
 {t0:31.4,t1:36.6,name:'Matched handle travel, different stack rise',mode:'travel'},
 {t0:36.6,t1:42,name:'Compare the same machine across sessions',mode:'return'},
 {"t0":42,"t1":46,"name":"Cable Attachments: three grip options","mode":"attach-intro"},
 {"t0":46,"t1":52,"name":"Cable Attachments: rope grip close-up","mode":"attach-rope"},
 {"t0":52,"t1":58,"name":"Cable Attachments: straight-bar tower","mode":"attach-straight"},
 {"t0":58,"t1":64,"name":"Cable Attachments: angled V-bar grip","mode":"attach-v"},
 {"t0":64,"t1":69,"name":"Cable Attachments: matched travel comparison","mode":"attach-compare"},
];
function project(s,wide,x,y,z,tx,ty,tz,showAthlete=true){
 variants.forEach(o=>{o.m.group.visible=o===s;o.a.mesh.visible=o===s&&showAthlete;});
 cam.left=-wide*W/H/2;cam.right=-cam.left;cam.top=wide/2;cam.bottom=-cam.top;cam.updateProjectionMatrix();cam.position.set(x,y,z);cam.lookAt(tx,ty,tz);drawGym(gl,S,cam);
}
function rounded(x,y,w,h,r,fill){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();
}
let paperAge=0;
function pill(x,y,label,bg=C.ink,size=28){
 size=Math.max(26,size);ctx.font='850 '+size+'px Arial';ctx.textAlign='center';ctx.textBaseline='alphabetic';
 const w=Math.min(W-52,ctx.measureText(label).width+50),h=size+28,onRust=bg===C.rust;
 x=T.MathUtils.clamp(x,w/2+18,W-w/2-18);
 paperEnter(ctx,paperCue(paperAge,.07),()=>{
  paperCard(ctx,x-w/2,y-h/2,w,h,{fill:onRust?C.rust:C.card,edge:onRust?C.rust:C.ink,stitch:onRust?C.card:'#9e8462',r:11,unit:1.35});
  rounded(x-w/2+12,y-h/2+10,7,h-20,3,onRust?C.card:C.ochre);
  ctx.fillStyle=onRust?C.card:C.ink;ctx.fillText(label,x+4,y+size*.35,w-37);
 });
}
function comparisonDivider(y){rounded(356,y,8,490,4,'#cfbd97');}
function anchored(point,label,color=C.rust,dx=122,dy=-63){
 const p=point.clone().project(cam),px=(p.x+1)*W/2,py=(1-p.y)*H/2;
 const x=T.MathUtils.clamp(px+dx,150,570),y=T.MathUtils.clamp(py+dy,85,1060);
 const f=paperCue(paperAge,0,.29);
 paperLeader(ctx,[[px,py],[x,py],[x,y]],f,color,{width:5,backing:C.card});
 ctx.save();ctx.globalAlpha=f;ctx.fillStyle=color;ctx.beginPath();ctx.arc(px,py,8,0,Math.PI*2);ctx.fill();ctx.restore();
 pill(x,y,label,color,26);
}
const mechanics=new T.Group();S.add(mechanics);
const accentMat=new T.MeshStandardMaterial({color:C.rust,roughness:.7});
const ochreMat=new T.MeshStandardMaterial({color:C.ochre,roughness:.67});
const pins=[new T.Mesh(new T.CylinderGeometry(.014,.014,1,16),accentMat),new T.Mesh(new T.CylinderGeometry(.014,.014,1,16),ochreMat)];
const pinDot=new T.Mesh(new T.SphereGeometry(.035,16,12),ochreMat);
mechanics.add(...pins,pinDot);mechanics.visible=false;
function align(o,start,end){const d=end.clone().sub(start);o.position.copy(start).lerp(end,.5);o.scale.y=d.length();o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());}
function stackTravel(q){return top.distanceTo(V(.37,1.36-.339*q,.167-.039*q))-top.distanceTo(high);}
function continuation(shot,u){
 const q=u<.75?0:u<2.8?sm((u-.75)/2.05):u<3.55?1:1-sm((u-3.55)/1.6);
 const isDetail=shot.mode==='anchor',isData=shot.mode==='travel';
 if(isDetail){
  update(variants[1],q);variants[1].m.setTrace?.(false);
  const y=1.05+stackTravel(q)/2;
  const loop=V(-.225,y,-.098),left=V(-.225,2.093,-.147),right=V(.07,2.11,-.097);
  align(pins[0],left,loop);align(pins[1],loop,right);pins[0].visible=true;pins[1].visible=u>.55;pinDot.position.copy(right);pinDot.visible=u>.55;mechanics.visible=true;
  project(variants[1],1.87,-.72,1.59,5.1,-.16,1.53,-.20,false);ctx.drawImage(gl.domElement,0,0);mechanics.visible=false;
  if(u>.55)anchored(right,'FRAME ANCHOR',C.rust,181,92);return;
 }
 const close=isData?4.98:5.34,y=isData?1.24:1.14;
 for(let i=0;i<2;i++){
  update(variants[i],isData?q:cycle(u,2.9),null,true);variants[i].m.setTrace?.(false);
  ctx.save();ctx.beginPath();ctx.rect(i*360,0,360,H);ctx.clip();
  project(variants[i],close,i===0?5.6:-5.6,1.70,1.14,.03,y,0);
  ctx.drawImage(gl.domElement,i===0?-180:180,isData?69:0);ctx.restore();
 }
 comparisonDivider(isData?391:409);
 if(isData){
  const x=76,w=568,panelY=120+Math.round(21*(1-sm(u/.6)));
  rounded(x,panelY+7,w,234,18,'#c9b38c');
  rounded(x,panelY,w,234,18,C.card);
  rounded(x+22,panelY+58,w-44,7,3,'#dfc898');
  ctx.font='850 30px Arial';ctx.textAlign='center';ctx.fillStyle=C.ink;
  ctx.fillText('MATCHED HANDLE TRAVEL',360,panelY+45);
  ctx.textAlign='left';
  for(let i=0;i<2;i++){
   const cy=panelY+110+i*68,n=Math.round(328*q/(i+1)),channel=i?C.rust:C.ochre;
   ctx.font='850 32px Arial';ctx.fillStyle=C.ink;ctx.fillText(i?'2:1':'1:1',107,cy+12);
   rounded(194,cy-16,328,32,8,'#e4d2aa');
   if(n>0)rounded(194,cy-16,n,32,Math.min(8,n/2),channel);
   ctx.font='850 27px Arial';ctx.fillStyle=C.secondary;ctx.fillText(i?'½×':'1×',550,cy+10);
  }
 }else{
  pill(180,875,'1:1 FIXED',C.ochre,26);pill(540,875,'2:1 MOVING',C.rust,26);
 }
}

const attachmentGray=new T.MeshStandardMaterial({color:'#717475',metalness:.44,roughness:.48});
const attachmentDark=new T.MeshStandardMaterial({color:'#18191a',roughness:.83});
const attachmentLabels=['ROPE','STRAIGHT BAR','V-BAR'];
function endpoints(kind,q){
 if(kind===0)return [V(-.074-.059*q,-.15+.023*q,0),V(.074+.059*q,-.15+.023*q,0)];
 if(kind===1)return [V(-.129,-.06,0),V(.129,-.06,0)];
 return [V(-.087,-.104,.024),V(.087,-.104,.024)];
}
function stick(g,r,mat){const o=new T.Mesh(new T.CylinderGeometry(r,r,1,16),mat);o.castShadow=true;g.add(o);return o;}
function buildAttachments(s){
 const g=new T.Group();s.m.group.add(g);g.visible=false;
 const pieces=Array.from({length:9},(_,i)=>stick(g,i===0?.013:i===5||i===6?.026:i>=7?.017:.018,i===0||i===1?attachmentGray:attachmentDark));
 const clasp=new T.Mesh(new T.TorusGeometry(.021,.007,10,24),attachmentGray);g.add(clasp);clasp.position.y=-.029;
 return {g,pieces};
}
function showAttachment(s,kind,q,h){
 const {g,pieces:p}=s.attachments;
 g.visible=kind!==null;s.factoryHandle.visible=kind===null;
 if(kind===null)return;
 g.position.copy(h);p.forEach(o=>o.visible=false);
 const set=(i,a,b)=>{p[i].visible=true;align(p[i],a,b);};
 set(0,V(0,0,0),V(0,-.059,0));
 const [l,r]=endpoints(kind,q);
 if(kind===1){
  set(1,V(-.19,-.06,0),V(.19,-.06,0));set(5,V(-.168,-.06,0),V(-.09,-.06,0));set(6,V(.09,-.06,0),V(.168,-.06,0));
 }else{
  set(2,V(0,-.048,0),l);set(3,V(0,-.048,0),r);
  if(kind===0){const lm=l.clone().lerp(V(0,-.048,0),.49).add(V(.02,-.008,0)),rm=r.clone().lerp(V(0,-.048,0),.49).add(V(-.02,-.008,0));set(2,V(0,-.048,0),lm);set(3,V(0,-.048,0),rm);set(7,lm,l);set(8,rm,r);set(5,l.clone().add(V(0,.008,0)),l.clone().add(V(0,-.027,0)));set(6,r.clone().add(V(0,.008,0)),r.clone().add(V(0,-.027,0)));}
  else{set(5,l.clone().multiplyScalar(.72),l.clone().multiplyScalar(1.21));set(6,r.clone().multiplyScalar(.72),r.clone().multiplyScalar(1.21));}
 }
}
for(const s of variants){
 s.factoryHandle=s.m.group.children.find(o=>o.geometry?.type==='CylinderGeometry'&&o.geometry.parameters.radiusTop===.014);
 if(!s.factoryHandle)throw Error('Cable handle mount missing');
 s.attachments=buildAttachments(s);
}
function attachmentBeat(mode,u){
 const s=variants[0],q=cycle(u,2.85)*.76;
 if(mode==='attach-intro'||mode==='attach-compare'){
  const anim=mode==='attach-intro'?cycle(u,3.7)*.29:q;
  for(let i=0;i<3;i++){
   update(s,anim,i);const y=355+i*201,active=i===Math.min(2,Math.floor(u/(mode==='attach-intro'?1.34:1.67)));
   rounded(56,y+5,608,183,14,'#c9b38c');
   rounded(56,y,608,183,14,active?C.rust:'#d9c7a2');
   rounded(63,y+7,594,169,9,C.card);
   project(s,1.58,.88,1.49,5,.37,1.24-.339*anim,.17,false);
   ctx.save();ctx.beginPath();ctx.roundRect(272,y+7,385,169,9);ctx.clip();
   ctx.drawImage(gl.domElement,108,510,504,370,272,y+7,385,169);ctx.restore();
   rounded(78,y+27,11,129,5,active?C.rust:C.ochre);
   ctx.fillStyle=C.ink;ctx.font='850 29px Arial';ctx.textAlign='left';ctx.fillText(attachmentLabels[i],108,y+90,157);
  }
  return;
 }
 const i=mode==='attach-rope'?0:mode==='attach-straight'?1:2;
 update(s,q,i,true);
 if(i===1)project(s,3.13,5.4,1.77,1.71,.07,1.16,.055);
 else if(i===0)project(s,1.27,5.1,1.55,.77,.37,1.20,.235);
 else project(s,1.88,-4.2,1.51,2.5,.33,1.21,.15);
 ctx.drawImage(gl.domElement,0,0);
 const attachPoint=V(.37,1.36-.339*q,.167-.039*q).add(endpoints(i,q)[0]);
 anchored(attachPoint,attachmentLabels[i],i===0?C.rust:C.ochre,i===0?-143:155,92);
}

function draw(t){
 t=T.MathUtils.clamp(t,0,68.999);
 const shot=beats.find(b=>t<b.t1)||beats.at(-1),u=t-shot.t0;paperAge=u;
 ctx.clearRect(0,0,W,H);ctx.fillStyle=C.scene;ctx.fillRect(0,0,W,H);
 if(t>=42){variants[0].m.setTrace?.(false);attachmentBeat(shot.mode,u);return;}
 const q1=cycle(u,2.70),q2=cycle(u+.1,2.03);
 const sideShot=['pair','fixed','moving'].includes(shot.mode);
 update(variants[0],shot.mode==='pin'?0:q1,null,sideShot);update(variants[1],q2,null,sideShot);variants[0].m.setTrace(t>=15.4&&t<19.43);variants[1].m.setTrace(t>=21.5);
 if(t>=27){continuation(shot,u);return;}
 if(shot.mode==='pair'){
   ctx.save();ctx.beginPath();ctx.rect(0,0,360,H);ctx.clip();
   project(variants[0],5.30,5.8,1.70,1.15,.03,1.13,0);
   ctx.drawImage(gl.domElement,-180,0);ctx.restore();
   ctx.save();ctx.beginPath();ctx.rect(360,0,360,H);ctx.clip();
   project(variants[1],5.30,-5.8,1.68,1.15,.03,1.13,0);
   ctx.drawImage(gl.domElement,180,0);ctx.restore();
   comparisonDivider(409);
   pill(180,865,'1:1 FIXED',C.ochre,26);pill(540,865,'2:1 MOVING',C.rust,26);
 }else{
   const moving=shot.mode==='moving'||shot.mode==='pulley',n=moving?1:0;
   const close=shot.mode==='pin'||shot.mode==='pulley';
   if(close) project(variants[n],shot.mode==='pin'?1.42:2.38,moving?-2.0:1.6,1.45,5,-.24,shot.mode==='pin'?.64:1.13,-.16);
   else project(variants[n],3.35,moving?-5.7:5.7,1.70,.86,.065,1.15,.04);
   ctx.drawImage(gl.domElement,0,0);
   if(shot.mode==='pin')anchored(V(-.274,.716,-.084),'SELECTOR PIN',C.ochre,158,-81);
   else if(shot.mode==='pulley')anchored(V(-.225,1.05+stackTravel(q2)/2,-.10),'MOVING PULLEY',C.rust,170,-95);
   else anchored(top,moving?'2:1':'1:1',moving?C.rust:C.ochre,moving?-154:154,89);
 }
}
window.VH_SCENES=beats.map(({name,t0,t1})=>({name,t0,t1}));window.renderOut=draw;draw(Number(new URLSearchParams(location.search).get("t"))||0);window.READY=true;
