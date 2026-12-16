import {paperCue,paperCard,paperEnter,paperLeader,paperPane,paperTicks} from './paper-motion.mjs';
import {drawGym} from './gym-edges.mjs';

import * as T from 'three';
import {bodyMaterial} from './athlete.mjs';
import {makeAthlete,setAthletePose,bindBones} from './rig.mjs';
import {gymEquipment} from './equipment.mjs';
const W=720,H=1280,v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const S=new T.Scene();S.background=new T.Color('#eee1c6');
S.add(new T.HemisphereLight('#fffdf8','#77716b',1.26));
const key=new T.DirectionalLight('#fff9ef',2.22); key.position.set(-3,5,4);key.castShadow=true;
Object.assign(key.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:.1,far:15});
key.shadow.mapSize.set(1536,1536);key.shadow.normalBias=.009;S.add(key);
const rim=new T.DirectionalLight('#ede9df',.45);rim.position.set(2,3,-4);S.add(rim);
const floor=new T.Mesh(new T.PlaneGeometry(22,24),new T.ShadowMaterial({opacity:.24}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=.98;
const mat=(color,r=.74,metalness=0)=>new T.MeshStandardMaterial({color,roughness:r,metalness});
const graphite=mat('#29343d',.55,.19), alloy=mat('#aeb5b7',.52,.27), handMat=bodyMaterial;
const railmat=mat('#b74d2f',.64);
function model(parent,g,m,p){const o=new T.Mesh(g,m);if(p)o.position.copy(p);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function box(parent,x,y,z,w,h,d,m){return model(parent,new T.BoxGeometry(w,h,d),m,v(x,y,z));}
function hands(parent,p,s){
 const g=new T.Group();g.position.copy(p);parent.add(g);
 for(let i=0;i<4;i++){
   const x=(i-1.5)*.015,tw=.0075-(i===3?.0008:0);
   const curve=new T.CatmullRomCurve3([v(x,-.020,.030),v(x,.011,.031),v(x,.028,.014),v(x,.022,-.018),v(x,.003,-.030)]);
   model(g,new T.TubeGeometry(curve,10,tw,8,false),handMat);
 }
 const palm=model(g,new T.SphereGeometry(1,18,13),handMat,v(0,-.017,.030));palm.scale.set(.035,.038,.017);
 const thumb=new T.CatmullRomCurve3([v(.030*-s,-.038,.032),v(.040*-s,-.020,.021),v(.031*-s,-.027,-.003),v(.019*-s,-.016,-.020)]);
 model(g,new T.TubeGeometry(thumb,10,.009,8,false),handMat);
 return g;
}
const subjects=[{arm:.94, height:.935},{arm:1.15,height:1.075}].map(({arm,height})=>{
 const g=new T.Group();S.add(g);const r=gymEquipment(T).pullUp();g.add(r.group);
 for(const s of [-1,1]){
  box(g,s*.62,2.329,.002,.122,.042,.117,graphite);
  const plate=box(g,s*.553,2.21,.005,.059,.27,.067,graphite);plate.rotation.z=-s*.55;
  const gusset=box(g,s*.620,.151,-.051,.068,.25,.045,graphite);gusset.rotation.x=.45;
  for(const y of [.13,2.20,2.28]) for(const z of [.039,-.041]){
   const screw=model(g,new T.CylinderGeometry(.013,.013,.007,6),alloy,v(s*.620,y,Math.sign(z)*.049));screw.rotation.x=Math.PI/2;
  }
  box(g,s*.62,.028,.35,.117,.045,.072,graphite);
  box(g,s*.62,.028,-.35,.117,.045,.072,graphite);
 }
 const railBadge=box(g,0,.111,-.214,.258,.065,.008,graphite);

 for(const axis of [-1,1]){
   const p=box(g,axis*.619,2.025,.042,.070,.271,.008,graphite);
   for(const y of [.31,.45,1.80,1.88]){
     const weld=box(g,axis*.619,y,.039,.052,.005,.010,alloy);
     weld.rotation.z=axis*.04;
   }
 }
 const a=makeAthlete({outfit:'black',hands:'external'});a.mesh.scale.setScalar(height);a.mesh.receiveShadow=false;g.add(a.mesh);
 const palms=r.grips.map((p,i)=>hands(g,p,i===0?-1:1));
 const marker=new T.Group();g.add(marker);
 const top=model(marker,new T.SphereGeometry(.027,18,12),railmat),bottom=top.clone();marker.add(bottom);
 const shaft=model(marker,new T.CylinderGeometry(.014,.014,1,16),railmat);
 return {g,r,a,arm,height,palms,marker,top,bottom,shaft,travel:arm>.99?.455:.395};
});
const shots=[
 {name:'Compare both setups',t0:0,t1:5.53,kind:'pair',mode:'grip'},
 {name:'Shorter reach insert',t0:5.53,t1:7.10,kind:'short',mode:'grip'},
 {name:'Longer reach insert',t0:7.10,t1:8.43,kind:'long',mode:'grip'},
 {name:'Side-by-side comparison',t0:8.43,t1:15.77,kind:'pair',mode:'grip'},
 {name:'Measure shorter bar travel',t0:15.77,t1:23.67,kind:'short',mode:'travel'},
 {name:'Measure longer bar travel',t0:23.67,t1:32.85,kind:'long',mode:'travel'},
 {name:'Count complete repetitions',t0:32.85,t1:40.0,kind:'pair',mode:'rep'},
 {name:'Compare cumulative travel',t0:40.0,t1:45.97,kind:'pair',mode:'distance'},
 {name:'Compare elbow leverage in close-up',t0:45.97,t1:51.2,kind:'detail',mode:'lever'},
 {name:'Both grip and lever positions',t0:51.2,t1:55,kind:'pair',mode:'lever'},
];
const clamp=(x)=>T.MathUtils.clamp(x,0,1),sm=x=>{x=clamp(x);return x*x*(3-2*x);};
const rep=t=>{const p=((t%3.85)+3.85)%3.85;if(p<.30)return 0;if(p<1.44)return sm((p-.30)/1.14);if(p<1.92)return 1;return 1-sm((p-1.92)/1.93);};
function bend(a,b,pole,l1,l2){
 const axis=b.clone().sub(a),L=Math.max(axis.length(),.001);axis.divideScalar(L);
 const dist=T.MathUtils.clamp(L,Math.abs(l1-l2)+.0005,l1+l2-.0005);
 const along=(l1*l1-l2*l2+dist*dist)/(2*dist),side=Math.sqrt(Math.max(0,l1*l1-along*along));
 const offset=pole.clone().addScaledVector(axis,-pole.dot(axis)).normalize();
 return a.clone().addScaledVector(axis,along).addScaledVector(offset,side);
}
function pose(s,q){
 const {height,arm,a,r}=s;
 const wristY=(2.30-.046)/height, shY=1.495, shoulderX=.202, wristX=.36/height;
 const l1=.285*arm,l2=.254*arm;
 const reach=Math.sqrt((l1+l2-.015)**2-(wristX-shoulderX)**2-.155**2);
 const low=(wristY-shY-reach)*height;
 const rise=(arm>.99?.455:.395)*q;
 a.mesh.position.set(0,low+rise,-.127-.034*q);
 const joints={},points=[];
 joints.head=[v(0,1.52,0),v(0,1.817,.026*q)];
 for(const side of [-1,1]){
   const grip=r.grips[side<0?0:1].clone().sub(a.mesh.position).divideScalar(height);
   const shoulder=v(side*(shoulderX-.006*q),shY+.014*(1-q),.006);
   const wrist=grip.clone().add(v(0,-.046/height,.025/height));
   const elbow=bend(shoulder,wrist,v(side*.61,-.60,.68),l1,l2);
   joints['upper'+side]=[shoulder,elbow];joints['lower'+side]=[elbow,wrist];joints['hand'+side]=[wrist,grip.clone().add(v(0,.009,.027/height))];points.push({shoulder,elbow,wrist});
   const hip=v(side*.104,.947,0),knee=v(side*(.115+.013*q),.513,.025+.018*q), ankle=v(side*.129,.105,-.018-.084*q);
   joints['thigh'+side]=[hip,knee];joints['shin'+side]=[knee,ankle];joints['shoe'+side]=[ankle,ankle.clone().add(v(side*.012,-.060,.129))];
 }
 setAthletePose(a,joints);
 const y=low+1.643*height,travel=arm>.99?.455:.395;
 s.marker.position.set(.48,0,.12);s.bottom.position.y=y;s.top.position.y=y+rise;
 s.shaft.position.y=y+rise/2;s.shaft.scale.y=Math.max(.006,Math.min(rise,travel));
 return points.map(p=>Object.fromEntries(Object.entries(p).map(([k,f])=>[k,f.clone().multiplyScalar(height).add(a.mesh.position).add(s.g.position)])));
}
const eye=new T.OrthographicCamera(-1,1,1,-1,.1,50);
const ctx=document.querySelector('canvas').getContext('2d');
function frame(span,x,y,z,aimX,aimY){eye.left=-span*9/32;eye.right=-eye.left;eye.top=span/2;eye.bottom=-eye.top;eye.position.set(x,y,z);eye.lookAt(aimX,aimY,0);eye.updateProjectionMatrix();}
function xy(p){const q=p.clone().project(eye);return [(q.x+1)*W/2,(1-q.y)*H/2];}
function shape(points,color,width){ctx.beginPath();for(let i=0;i<points.length;i++){const p=xy(points[i]);i?ctx.lineTo(...p):ctx.moveTo(...p);}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
function ring(point,rad,color){const p=xy(point);ctx.beginPath();ctx.arc(...p,rad,0,Math.PI*2);ctx.lineWidth=6.1;ctx.strokeStyle=color;ctx.stroke();}
let paperAge=0;
function draw(t){
 t=T.MathUtils.clamp(t,0,54.999);
 const shot=shots.find(s=>t>=s.t0&&t<s.t1),d=t-shot.t0,pair=shot.kind==='pair',long=shot.kind==='long'||shot.kind==='detail';paperAge=d;
 const selected=long?1:0;
 subjects.forEach((s,i)=>{s.g.visible=pair||i===selected;s.g.position.x=pair?(i-.5)*1.43:0;s.marker.visible=shot.mode==='travel'&&d>.65;});
 const measures=['rep','distance'].includes(shot.mode);
 const elapsed=Math.max(0,t-32.85);
 const cycles=subjects.map((s,i)=>measures?elapsed*.97+i*.25:shot.mode==='travel'?d-.24:pair?t+i*1.18:d+.85);
 const points=subjects.map((s,i)=>pose(s,rep(cycles[i])));
 if(pair) frame(measures?5.25:5.43,0,2.60,8,0,1.24);
 else if(shot.kind==='detail'){const f=paperCue(d,0,.55);frame(2.48-.46*f,-1.83-.57*f,2.59,7,.02,1.89+.15*f);}
 else frame(3.08,(long?1.36:1.10),2.23,7,0,1.28);
 drawGym(gl,S,eye);ctx.clearRect(0,0,W,H);ctx.drawImage(gl.domElement,0,0);
 for(let i=0;i<2;i++){
   const s=subjects[i]; if(!s.g.visible)continue;
   if(shot.mode==='grip'||shot.mode==='lever'){
     const color=i===0?'#b74d2f':'#ad711b';
     for(const [j,w] of points[i].entries()){
       const p=s.r.grips[j].clone().add(s.g.position);
       if(shot.mode==='lever'){
         paperLeader(ctx,[w.wrist,w.elbow,w.shoulder].map(xy),paperCue(d,.08,.29),color,{width:5.5,dash:[7,4]});
         ring(w.elbow,11,color);
       }
       ring(p,shot.mode==='grip'?11:14,color);
     }
   }
 }
 if(measures){
   for(let i=0;i<2;i++){
     const s=subjects[i],anchor=xy(v(s.g.position.x,2.47,0)),n=Math.max(0,Math.floor((cycles[i]+1.93)/3.85)),travel=n*s.travel;
     const fill=i?'#ad711b':'#b74d2f';
     overlay(anchor[0],Math.max(74,anchor[1]-62),shot.mode==='rep'?('REP '+n):(travel.toFixed(2)+' m'),fill,32);
     if(shot.mode==='rep'){
       const age=n===0?0:(cycles[i]+1.93)-(n-1)*3.85, yy=Math.max(112,anchor[1]-26);
       paperTicks(ctx,anchor[0]-Math.min(52,Math.max(1,n)*14/2),yy,n,age,{ink:fill});
     }
     if(shot.mode==='distance'){
       const y=Math.max(125,anchor[1]+3),x=anchor[0]-75;
       paperCard(ctx,x-5,y-3,160,20,{fill:'#e3d4b8',edge:'#26323b',unit:.85,r:4});
       const f=paperCue(d,.08,.26);ctx.fillStyle=fill;ctx.fillRect(x,y+2,150*clamp(travel/1.82)*f,10);
     }
   }
 }

}
function overlay(x,y,value,bg,size){
 ctx.font='800 '+size+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
 const w=Math.min(W-36,ctx.measureText(value).width+55);
 paperEnter(ctx,paperCue(paperAge,.06),()=>{
   paperCard(ctx,x-w/2,y-26,w,52,{fill:'#fff2d8',edge:'#26323b',unit:1.4});
   ctx.fillStyle=bg;ctx.beginPath();ctx.arc(x-w/2+16,y,5,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#26323b';ctx.fillText(value,x+7,y+1,w-35);
 },{x:8,y:10});
}
window.renderOut=draw;window.VH_SCENES=shots.map(({name,t0,t1})=>({name,t0,t1}));window.READY=true;draw(0);
