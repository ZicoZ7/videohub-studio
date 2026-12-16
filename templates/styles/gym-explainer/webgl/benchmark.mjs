import {paperCue,paperCard,paperEnter,paperLeader,paperPane,paperTicks} from './paper-motion.mjs';
import {drawGym} from './press-edges.mjs';
import * as T from 'three';
import {makeBodyGeometry,bodyMaterial,dressBody} from './press-athlete.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), clamp=T.MathUtils.clamp, lerp=T.MathUtils.lerp;
const P={cream:'#eee1c6',paper:'#fff2d8',ink:'#26323b',muted:'#56636c',rust:'#b74d2f',ochre:'#d29a3b',depth:'#a49578',sand:'#e5cda5'};
const W=720,H=1280,D=4.23; export const DURATION=51;
const scene=new T.Scene(); scene.background=new T.Color(P.cream);
const camera=new T.OrthographicCamera(-D*9/32,D*9/32,D/2,-D/2,.01,55); camera.position.set(0,2.50,7);camera.lookAt(0,1.03,0);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});gl.setSize(W,H,false);gl.setClearColor(P.cream);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.04;document.body.appendChild(gl.domElement);
scene.add(new T.HemisphereLight('#ffffff','#787574',1.42));
const key=new T.DirectionalLight('#fffdf9',2.1);key.position.set(-2.5,4.9,3.4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:.1,far:11});key.shadow.bias=-.0003;key.shadow.normalBias=.012;scene.add(key);
const st=(c,r=.89)=>new T.MeshStandardMaterial({color:c,roughness:r});
const floor=new T.Mesh(new T.PlaneGeometry(35,20.2),new T.MeshPhongMaterial({color:'#45464b',shininess:0,emissive:'#222226'}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;floor.position.z=2.94;scene.add(floor);
const matRack=st('#6f7071',.6),matPad=st('#25262a'),matBlack=st('#161619',.66),matInset=st('#2b2b2e',.78),matBright=st('#535358',.52);
const box=(w,h,d,x,y,z,mat,parent=scene)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};

function paddedBox(g,w,h,d,x,y,z,m,round=.012){
  const a=w/2-round,b=h/2-round,s=new T.Shape();
  s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();
  const geo=new T.ExtrudeGeometry(s,{depth:d-2*round,steps:1,bevelEnabled:true,bevelSize:round,bevelThickness:round,bevelSegments:3});
  geo.translate(0,0,-d/2+round);const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);return mesh;
}
function tube(g,a,b,r,m,n=16){
  const d=b.clone().sub(a);
  const o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),n),m);
  o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());o.castShadow=true;o.receiveShadow=true;
  g.add(o);return o;
}
function gymBench(x){
  const g=new T.Group();g.position.x=x;scene.add(g);
  for(const z of [-.30,.17]){
    paddedBox(g,.43,.067,.105,0,.038,z,matRack,.007);
    for(const s of [-1,1])paddedBox(g,.086,.050,.112,s*.183,.030,z,matBlack,.006);
  }
  paddedBox(g,.078,.088,.56,0,.12,-.065,matRack,.010);
  tube(g,V(0,.11,-.28),V(0,.413,.018),.033,matRack,16);
  tube(g,V(0,.103,.16),V(0,.412,.052),.034,matRack,16);
  for(const s of [-1,1]){
    tube(g,V(s*.02,.265,-.24),V(s*.02,.52,-.12),.021,matBright,14);
    for(const y of [.055,.123,.399])tube(g,V(s*.034,y,.024),V(s*.052,y,.024),.013,matBright,8);
  }
  paddedBox(g,.396,.074,.381,0,.465,.038,matPad,.020);
  const frame=paddedBox(g,.080,.66,.055,0,.80,-.19,matRack,.008);frame.rotation.x=-.13;
  const pad=paddedBox(g,.344,.60,.083,0,.829,-.135,matPad,.020);pad.rotation.x=-.13;
  g.userData.pad=pad;g.userData.frame=frame;return g;
}
function axial(radius,length,mat,parent){return tube(parent,V(-length/2,0,0),V(length/2,0,0),radius,mat,28);}
function dumbbell(){
  const g=new T.Group(); axial(.017,.232,matBright,g);
  for(const side of [-1,1]){
    const s=new T.Shape(),r=.078;
    for(let i=0;i<6;i++){const t=Math.PI/6+i*Math.PI/3; s[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r);}s.closePath();
    const geo=new T.ExtrudeGeometry(s,{depth:.077,bevelEnabled:true,bevelThickness:.005,bevelSize:.004,bevelSegments:2,steps:1});
    geo.translate(0,0,-.0385);geo.rotateY(Math.PI/2);
    const h=new T.Mesh(geo,matBlack);h.position.x=side*.125;h.castShadow=true;h.receiveShadow=true;g.add(h);
    const end=axial(.046,.007,matInset,g);end.position.x=side*.169;
    const ring=axial(.019,.008,matBright,g);ring.position.x=side*.174;
    const collar=axial(.026,.018,matBright,g);collar.position.x=side*.076;
  }
  scene.add(g);return g;
}
function shoe(){
 const shape=new T.Shape();shape.moveTo(-.055,.013);shape.quadraticCurveTo(-.066,.065,-.027,.082);shape.quadraticCurveTo(.016,.081,.04,.056);shape.quadraticCurveTo(.132,.039,.142,.027);shape.quadraticCurveTo(.149,.016,.135,.012);shape.lineTo(-.055,.013);
 const base=new T.ExtrudeGeometry(shape,{depth:.073,bevelEnabled:true,bevelThickness:.010,bevelSize:.010,bevelSegments:3,curveSegments:7,steps:1});
 base.translate(0,0,-.0365);base.rotateY(-Math.PI/2);
 const g=new T.Group(), m=new T.Mesh(base,matBlack);m.castShadow=true;g.add(m);
 const sole=new T.Mesh(base,st('#f1eee8'));sole.scale.set(1.02,.31,1.01);sole.position.y=-.001;g.add(sole);
 for(let i=0;i<4;i++){const lace=box(.043,.004,.0045,0,.068-i*.006,.026+i*.013,st('#cbc8c0'),g);lace.rotation.z=(i&1)?.07:-.07;}
 scene.add(g);return g;
}
// A cylindrical power grip, modeled around this existing 0.017-radius shaft.
// Joint closure follows the diameter relationship measured in the CT study
// (PMID 30723529); the thumb opposes the four arches (PMID 27184310).
const gripGeometries=new Map();
function sculptGrip(side){
 const e=(x,y,z,a,b,c,rx,ry,rz)=>(Math.hypot((x-a)/rx,(y-b)/ry,(z-c)/rz)-1)*Math.min(rx,ry,rz);
 const smooth=(a,b,k)=>Math.min(a,b)-Math.max(k-Math.abs(a-b),0)**2/(4*k);
 const paths=[];
 const add=(knots,radii)=>{
   const curve=new T.CatmullRomCurve3(knots.map(([x,y,z])=>V(side*x,y,z)));
   for(let i=0;i<16;i++){
     const t=i/16,u=(i+1)/16,a=curve.getPoint(t),b=curve.getPoint(u),d=b.clone().sub(a);
     const radius=q=>{const j=Math.min(radii.length-2,Math.floor(q*(radii.length-1)));return lerp(radii[j],radii[j+1],q*(radii.length-1)-j);};
     paths.push({a,d,l:d.lengthSq(),r0:radius(t),r1:radius(u)});
   }
 };
 // Index to pinky: slightly staggered length, close contact at the PIP/DIP,
 // and separated tips instead of a single flat cap across the shaft.
 for(const [i,x] of [.023,.008,-.007,-.021].entries()){
   const short=i===3?.004:i===0?.001:0;
   add([[x,-.026,-.011],[x+.001,-.011,-.026],[x+.001,.012,-.024],[x,.024-short,-.007],
     [x-.001,.023-short,.012],[x-.002,.011-short,.024],[x-.003,-.002-short,.024]],
     [.009,.0086,.0082,.0079,.0063]);
 }
 // Thumb sweeps from its thenar pad across the OTHER side of the shaft.
 add([[.022,-.044,.004],[.035,-.031,.014],[.035,-.018,.025],[.025,-.012,.033],[.013,-.006,.032]],
   [.011,.0105,.0092,.0077,.0068]);
 function field(x,y,z){
   let p=e(x,y,z,0,-.032,.005,.032,.022,.023);
   p=smooth(p,e(x,y,z,0,-.053,0,.024,.022,.023),.010);
   p=smooth(p,e(x,y,z,side*.018,-.027,.018,.018,.017,.015),.007);
   p=smooth(p,e(x,y,z,-side*.018,-.021,-.013,.014,.017,.014),.006);
   let d=Infinity;
   for(const {a,d:v,l,r0,r1} of paths){
      const t=clamp(((x-a.x)*v.x+(y-a.y)*v.y+(z-a.z)*v.z)/l,0,1);
      const q=Math.hypot(x-a.x-v.x*t,y-a.y-v.y*t,z-a.z-v.z*t)-lerp(r0,r1,t);
      d=Math.min(d,q);
   }
   // Subtract the steel core. A tiny compression boundary keeps the palm
   // and fingers in contact without showing skin through the metal shaft.
   return Math.max(smooth(p,d,.0045),.01725-Math.hypot(y,z));
 }
 const step=.0024,nx=41,ny=49,nz=37,x0=-.048,y0=-.078,z0=-.045;
 const id=(x,y,z)=>(y*nz+z)*nx+x,grid=new Float32Array(nx*ny*nz);
 for(let y=0;y<ny;y++)for(let z=0;z<nz;z++)for(let x=0;x<nx;x++)grid[id(x,y,z)]=field(x0+x*step,y0+y*step,z0+z*step);
 const corners=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],tets=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];
 const positions=[],normals=[],idx=[],cache=new Map();
 function cut(a,b,p,q,va,vb){
   const key=a<b?a+':'+b:b+':'+a,j=cache.get(key);if(j!==undefined)return j;
   const k=positions.length/3;cache.set(key,k);
   const {x,y,z}=p.clone().lerp(q,va/(va-vb)),h=.0006;
   const n=V(field(x+h,y,z)-field(x-h,y,z),field(x,y+h,z)-field(x,y-h,z),field(x,y,z+h)-field(x,y,z-h)).normalize();
   positions.push(x,y,z);normals.push(n.x,n.y,n.z);return k;
 }
 function tri(a,b,c){
   const p=V().fromArray(positions,a*3),d=V().fromArray(positions,b*3).sub(p),q=V().fromArray(positions,c*3).sub(p);
   if(d.cross(q).dot(V().fromArray(normals,a*3))<0)idx.push(a,c,b);else idx.push(a,b,c);
 }
 for(let y=0;y<ny-1;y++)for(let z=0;z<nz-1;z++)for(let x=0;x<nx-1;x++){
   const k=corners.map(c=>id(x+c[0],y+c[1],z+c[2])),w=k.map(i=>grid[i]);
   if(w.every(a=>a>0)||w.every(a=>a<=0))continue;
   const pts=corners.map(c=>V(x0+(x+c[0])*step,y0+(y+c[1])*step,z0+(z+c[2])*step));
   const edge=(a,b)=>cut(k[a],k[b],pts[a],pts[b],w[a],w[b]);
   for(const tet of tets){
    const A=tet.filter(j=>w[j]<=0),B=tet.filter(j=>w[j]>0);if(!A.length||!B.length)continue;
    if(A.length===1)tri(...B.map(b=>edge(A[0],b)));
    else if(B.length===1)tri(...A.map(a=>edge(a,B[0])));
    else {const a=edge(A[0],B[0]),b=edge(A[0],B[1]),c=edge(A[1],B[0]),d=edge(A[1],B[1]);tri(a,b,c);tri(b,d,c);}
   }
 }
 const shape=new T.BufferGeometry();shape.setIndex(idx);
 shape.setAttribute('position',new T.Float32BufferAttribute(positions,3));shape.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 return shape;
}
function addGrip(g,side){
 if(!gripGeometries.has(side))gripGeometries.set(side,sculptGrip(side));
 const hand=new T.Mesh(gripGeometries.get(side),bodyMaterial);hand.castShadow=true;g.add(hand);
}
function label(title,accent){
 return illustrationCard(.53,.145,(c,w,h)=>{
  cardFill(c,w,h,P.paper,34,16);
  c.save();c.beginPath();c.roundRect(12,12,w-24,h-24,28);c.clip();c.fillStyle=accent;c.fillRect(12,12,32,h-24);c.restore();
  c.font='900 141px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle=P.ink;
  const width=c.measureText(title).width; if(width>w-100)c.font='900 '+Math.floor(141*(w-100)/width)+'px Arial';
  c.fillText(title,(w+22)/2,h/2+4);c.textAlign='left';c.textBaseline='alphabetic';
 });
}
const bones=[];
function b(id,a,z){bones.push({id,a,z,d:z.clone().sub(a),r:a.distanceTo(z)});}
b('trunk',V(0,.87),V(0,1.53));b('head',V(0,1.52),V(0,1.82));
for(const s of [-1,1]){
 b('upper'+s,V(s*.205,1.48,0),V(s*.256,1.762,0));
 b('lower'+s,V(s*.256,1.762,0),V(s*.308,2.012,0));
 b('hand'+s,V(s*.308,2.012,0),V(s*.312,2.072,0));
 b('thigh'+s,V(s*.104,.947,0),V(s*.120,.513,.016));
 b('shin'+s,V(s*.120,.513,.016),V(s*.134,.104,.003));
 b('shoe'+s,V(s*.134,.104,.003),V(s*.138,.068,.145));
}
const pressView=new URLSearchParams(location.search).get('view');
const femalePress=['female-front','female-side','female-back'].includes(pressView);
const geom=makeBodyGeometry(femalePress?'female':'male',true),skin=bodyMaterial;
function highlightSkin(){
 const material=bodyMaterial.clone(), zone={value:V()};
 material.onBeforeCompile=s=>{
  s.uniforms.gymZone=zone;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 gymRest;').replace('#include <begin_vertex>','#include <begin_vertex>\ngymRest=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 gymRest; uniform vec3 gymZone;')
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 r=gymRest; float x=abs(r.x);
      float mid=smoothstep(.96,1.045,r.y)*(1.-smoothstep(1.24,1.37,r.y))*(1.-smoothstep(.12,.21,x));
      float legs=smoothstep(.46,.55,r.y)*(1.-smoothstep(.71,.80,r.y));
      float shoulder=smoothstep(.13,.19,x)*(1.-smoothstep(.245,.32,x))*smoothstep(1.38,1.45,r.y)*(1.-smoothstep(1.52,1.64,r.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.075,.024),min(.66,max(max(mid*gymZone.x,legs*gymZone.y),shoulder*gymZone.z)));`);
 };
 material.customProgramCacheKey=()=>'gym-local-exercise-zones-1';
 return {material,zone};
}
function person(offset,seated){
 const {material,zone}=highlightSkin();const mesh=new T.SkinnedMesh(geom,material);mesh.castShadow=true;mesh.receiveShadow=false;mesh.frustumCulled=false;
 const bb=bones.map(bo=>{const x=new T.Bone();x.position.copy(bo.a);mesh.add(x);return x;});mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bb));dressBody(mesh,{gender:femalePress?'female':'male',outfit:femalePress||seated?'black':'orange'});mesh.position.x=offset;scene.add(mesh);
 const dbs=[dumbbell(),dumbbell()];for(const h of dbs)h.scale.x=.91;const shoes=[shoe(),shoe()]; shoes.forEach(m=>scene.remove(m)); addGrip(dbs[0],1);addGrip(dbs[1],-1);const tag=label(seated?"SEATED":"STANDING",seated?P.ochre:P.rust);tag.position.set(offset+.090,seated?.088:.075,seated?1.18:.75);
 return {mesh,bb,dbs,offset,seated,shoes,tag,zone};
}
const persons=[person(-.36,true),person(.722,false)];const bench=gymBench(-.36);
function bend(A,B,l1,l2,dir){
 const U=B.clone().sub(A),d=U.length();U.normalize();const dx=(l1*l1-l2*l2+d*d)/(2*d);
 const perp=dir.clone().addScaledVector(U,-dir.dot(U)).normalize();return A.clone().addScaledVector(U,dx).addScaledVector(perp,Math.sqrt(Math.max(.00003,l1*l1-dx*dx)));
}
const down=V(0,-1,0);

const seatedKeys=[[0,.42],[.48,.99],[1.03,.99],[1.47,.03],[1.95,.03],[2.48,.96],[3.02,1],[3.53,.56],[4.02,.04],[4.54,.47],[4.96,1],[5.46,1],[5.99,.04],[6.47,.43],[6.99,1],[10.04,1],[10.53,.26],[11.05,.025],[11.48,.04],[12.48,.04],[13.09,.37],[13.86,.96],[14.76,1],[15.95,.84],[23.12,.22],[24.10,.8],[25.02,1],[25.64,.35],[26.30,.9],[26.94,1],[27.4,.24],[27.99,.42],[28.53,.98],[29.12,.99],[29.53,.1],[30.05,.03],[30.68,.83],[31.14,1],[31.78,.02],[32.35,.04],[32.99,.9],[33.61,.98],[34.16,.05],[34.64,.03],[35.26,.97],[35.86,1],[36.40,.04],[37,.03],[37.6,.98],[38.04,1],[38.64,.05],[39.12,.03],[39.78,.96],[40.2,1],[40.76,.02],[41.32,.1],[41.9,.99],[42.54,.96],[43.08,.02],[43.63,.06],[44.27,.99],[44.78,.96],[45.32,.07],[46,.025],[51,.025]];
function timed(keys,t){
 const i=keys.findIndex(k=>t<k[0]);if(i<=0)return keys[i<0?keys.length-1:0][1];
 const [t0,a]=keys[i-1],[t1,b]=keys[i],p=T.MathUtils.smoothstep(t,t0,t1);return T.MathUtils.lerp(a,b,p);
}
function phaseFor(p,t){
 if(femalePress){const phase=t%3.35;return timed([[0,0],[.44,0],[1.36,1],[1.77,1],[2.90,0],[3.35,0]],phase);}
 if(p.seated)return timed(seatedKeys,t);
 if(t>=34){return timed([[34,.04],[34.72,.24],[35.34,.36],[35.92,.08],[36.56,.04],[37.22,.34],[37.89,.51],[38.52,.12],[39,.05],[39.64,.33],[40.22,.55],[40.9,.07],[41.52,.04],[42.09,.3],[42.75,.47],[43.42,.07],[44.07,.035],[44.7,.42],[45.22,.52],[46,.04],[51,.04]],t);}
 const tension=t<4.2?.025:t<11.45?.052:.031;
 return .046+tension*(.5+.5*Math.sin(t*23))+.011*Math.sin(t*9);
}
function pose(p,t){
 const {bb,dbs,offset,seated,shoes}=p, trunk=seated?V(0,-.378,.22):V();
 const A=new Map(), Z=new Map();
 const set=(id,a,z)=>{A.set(id,a);Z.set(id,z);};
 set('trunk',bones[0].a.clone().add(trunk),bones[0].z.clone().add(trunk));set('head',bones[1].a.clone().add(trunk),bones[1].z.clone().add(trunk));
 const phase=phaseFor(p,t);
 for(const [i,s] of [-1,1].entries()){
   const arm=bones.find(b=>b.id==='upper'+s),lo=bones.find(b=>b.id==='lower'+s);
   const sh=arm.a.clone().add(trunk);
   const grip=V(s*lerp(seated?.276:.244,.227,phase),lerp(1.681,2.115,phase)+trunk.y,lerp(.130,.015,phase)+trunk.z);
   const el=bend(sh,grip,arm.r,lo.r,V(s*.68,-.97,.16));
   set('upper'+s,sh,el);const wrist=grip.clone().add(V(0,-.020,.016));set('lower'+s,el,wrist);set('hand'+s,wrist,grip.clone().add(V(0,.045,.015)));
   dbs[i].position.copy(grip).add(V(offset,.018,.017));dbs[i].rotation.set(0,s*(.18-.1*phase),s*(-.10+.08*phase));
   const th=bones.find(b=>b.id==='thigh'+s),ca=bones.find(b=>b.id==='shin'+s),fo=bones.find(b=>b.id==='shoe'+s);
   const hi=th.a.clone().add(trunk), kn=seated?V(s<0?-.143:.263,.433,s<0?.523:.567):th.z.clone(), an=seated?V(s<0?-.146:.293,.106,s<0?.625:.767):ca.z.clone();
   set('thigh'+s,hi,kn);set('shin'+s,kn,an);set('shoe'+s,an,an.clone().add(fo.d));shoes[i].position.set(an.x+offset,.003,an.z+.013);shoes[i].rotation.y=s*(seated?.19:.15);
 }
 for(const [i,bo] of bones.entries()){
   const a=A.get(bo.id),z=Z.get(bo.id),v=z.clone().sub(a);
   bb[i].position.copy(a);bb[i].quaternion.setFromUnitVectors(bo.d.clone().normalize(),v.clone().normalize());
 }
}
function draw(t){for(const p of persons)pose(p,t);drawGym(gl,scene,camera);}
const accentFloor=new T.Mesh(new T.CircleGeometry(.49,64),new T.MeshBasicMaterial({color:'#a74e32',transparent:true,opacity:.72,depthWrite:false}));accentFloor.rotation.x=-Math.PI/2;accentFloor.scale.set(1.10,.65,1);accentFloor.position.set(-.36,.005,.53);scene.add(accentFloor);
const studyShots=[
 {t0:0,t1:11.47,name:'Seated reps vs standing effort'},
 {t0:11.47,t1:15.82,name:'Seated three-quarter'},
 {t0:15.82,t1:18.90,name:'Standing without support'},
 {t0:18.90,t1:23.2,name:'Standing side: brace through the body'},
 {t0:23.2,t1:27.5,name:'Return to the comparison'},
 {t0:27.5,t1:34,name:'Trace both presses'},
 {t0:34,t1:45.7,name:'Track the setups separately'},
 {t0:45.7,t1:51,name:'Two entries, two baselines'}
];
function inkMat(c){return new T.MeshBasicMaterial({color:c,toneMapped:false});}
const callouts=[];
const lineGeo=new T.CylinderGeometry(1,1,1,16);
const lineRing=new T.RingGeometry(.011,.022,32);
const guidePaper=inkMat(P.paper),guideInk=inkMat(P.ink);
function lineBit(g,color,r){
 const body=new T.Mesh(lineGeo,inkMat(color)),edge=new T.Mesh(lineGeo,guideInk);
 g.add(edge,body);return {body,edge,r};
}
function stretch(bit,a,b){
 const d=b.clone().sub(a),l=d.length();
 for(const [mesh,r] of [[bit.edge,bit.r+.004],[bit.body,bit.r]]){
  mesh.visible=l>.0003;if(!mesh.visible)continue;
  mesh.position.copy(a).lerp(b,.5);if(mesh===bit.body)mesh.position.add(V(0,0,.014).applyQuaternion(camera.quaternion));mesh.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());mesh.scale.set(r,l+.008,r);
 }
}
function pin(g,color){
 const group=new T.Group();g.add(group);
 group.add(new T.Mesh(new T.CircleGeometry(.027,28),guideInk));
 const ring=new T.Mesh(new T.CircleGeometry(.021,28),guidePaper);ring.position.z=.002;group.add(ring);
 const core=new T.Mesh(new T.CircleGeometry(.014,24),inkMat(color));core.position.z=.004;group.add(core);
 return group;
}
function guide(title,width,color=P.rust){
 const tag=label(title,color);tag.scale.x=width;
 const line=new T.Group();scene.add(line);
 const dot=pin(scene,color);
 const bits=[lineBit(line,color,.0085),lineBit(line,color,.0085)];
 callouts.push({tag,line,dot,bits});return callouts.at(-1);
}
const bracing={backrest:guide('BACKREST',1.03,P.ochre),midsection:guide('BRACE',.86),legs:guide('LEGS',.77)};
for(const item of callouts)for(const obj of [item.tag,item.line,item.dot])obj.visible=false;
function expose(p,value){for(const m of [p.mesh,p.tag,...p.dbs,...p.shoes])m.visible=value;}
function view(cx,cy,cz,yaw,span,rise,distance){
 const center=V(cx,cy,cz),forward=V(Math.sin(yaw),0,Math.cos(yaw));
 camera.position.copy(center).addScaledVector(forward,distance).add(V(0,rise,0));camera.lookAt(center);
 camera.left=-span*9/32;camera.right=span*9/32;camera.top=span/2;camera.bottom=-span/2;
 camera.updateProjectionMatrix();
 floor.position.copy(V(cx,0,cz).addScaledVector(forward,2.94));floor.quaternion.setFromAxisAngle(V(0,1,0),yaw);
 floor.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2));
}
function showGuide(item,target,labelPos){
 item.tag.visible=item.line.visible=item.dot.visible=true;
 item.tag.position.copy(labelPos);item.tag.quaternion.copy(camera.quaternion);
 item.dot.position.copy(target).add(V(0,0,.030).applyQuaternion(camera.quaternion));item.dot.quaternion.copy(camera.quaternion);
 const right=V(1).applyQuaternion(camera.quaternion),toward=V(0,0,.026).applyQuaternion(camera.quaternion);
 const side=right.dot(labelPos.clone().sub(target))>=0 ? -1 : 1;
 const end=labelPos.clone().addScaledVector(right,side*.22*item.tag.scale.x).add(toward);
 const mid=end.clone().lerp(target,.38);mid.y=end.y;
 const start=target.clone().add(toward);stretch(item.bits[0],start,mid);stretch(item.bits[1],mid,end);
}
function illustrationCard(w,h,paint){
 const c=document.createElement('canvas');c.width=960;c.height=Math.round(c.width*h/w);paint(c.getContext('2d'),c.width,c.height);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}));scene.add(m);return m;
}
function rounded(c,x,y,w,h,r,bg,stroke=null,width=7){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=bg;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke();}
}
function cardFill(c,w,h,bg=P.paper,r=32,line=9){paperCard(c,11,9,w-30,h-36,{fill:bg,edge:P.ink,r,unit:line*.65});}
function text(c,t,x,y,size,color=P.ink,heavy=850){
 c.font=heavy+' '+size+'px Arial';c.fillStyle=color;c.fillText(t,x,y);
}
function fit(c,t,x,y,s,max,color=P.ink){c.font='850 '+s+'px Arial';const a=c.measureText(t).width;text(c,t,x,y,Math.min(s,Math.floor(s*max/a)),color);}
function multi(c,rows,x,y,size,step,color=P.ink,max=Infinity){rows.forEach((r,i)=>fit(c,r,x,y+i*step,size,max,color));}
const comparisonCard=illustrationCard(1.90,.69,(c,w,h)=>{
 cardFill(c,w,h);
 fit(c,'SUPPORT CHANGES THE SETUP',40,73,51,868);
 c.fillStyle=P.ink;c.fillRect(36,94,w-78,9);
 for(const [i,[title,rows,col]] of [
  ['ON THE BENCH',['Backrest supports','the torso'],P.ochre],
  ['ON YOUR FEET',['Legs and trunk','steady the body'],P.rust]
 ].entries()){
  const x=39+i*447;
  rounded(c,x,123,415,65,17,col,P.ink,7);
  text(c,title,x+17,168,43,i===0?P.ink:P.paper);
  multi(c,rows,x+3,250,45,51,P.ink,406);
 }
});
const logCards=[
 ['SEATED PRESS','seated',P.ochre],
 ['STANDING PRESS','standing',P.rust]
].map(([title,setup,col],i)=>illustrationCard(.93,.68,(c,w,h)=>{
 cardFill(c,w,h,P.paper,44,13);
 rounded(c,39,44,w-88,123,28,col,P.ink,10);fit(c,title,70,131,88,w-157,i?P.paper:P.ink);
 multi(c,['Record load and','completed reps'],54,276,87,99,P.ink,w-108);
 c.fillStyle=P.ink;c.fillRect(51,411,w-106,15);
 multi(c,['Compare with your','next '+setup,'session'],54,510,80,73,P.muted,w-108);
}));
function fieldCard(m,x,y,z,age=1){const f=paperCue(age);m.visible=f>0;m.position.set(x-.052*(1-f),y-.055*(1-f),z);m.material.opacity=f;m.quaternion.copy(camera.quaternion);}
const phone=new T.Group();scene.add(phone);
paddedBox(phone,.62,1.11,.051,0,0,0,matBlack,.018);
paddedBox(phone,.010,.080,.016,-.313,.20,-.009,matRack,.003);
paddedBox(phone,.010,.102,.016,.313,.19,-.009,matRack,.003);
const phoneScreen=illustrationCard(.567,1.048,(c,w,h)=>{
 rounded(c,4,4,w-8,h-8,63,P.cream);rounded(c,308,37,344,63,31,P.ink);
 fit(c,'DUMBBELL PRESS',62,230,89,w-124);
 text(c,'WORKOUT LOG',68,326,64,P.muted);
 c.fillStyle=P.ink;c.fillRect(66,355,828,10);
 for(const [i,[name,sub,col]] of [['Seated','With back support',P.ochre],['Standing','Both feet planted',P.rust]].entries()){
   const y=423+i*430;
   rounded(c,68,y,818,362,43,P.depth);rounded(c,62,y-10,818,362,43,P.paper,P.ink,11);rounded(c,88,y+10,766,89,22,col,P.ink,9);
   text(c,name,126,y+77,70,i?P.paper:P.ink);
   text(c,sub,130,y+179,62,P.muted);
   text(c,'Load',132,y+285,68);text(c,'Reps',564,y+285,68);
   c.fillStyle=P.ink;c.fillRect(133,y+311,300,9);c.fillRect(564,y+311,251,9);
 }
 multi(c,['Compare each setup','with itself.'],74,1435,72,80,P.ink);
});
phone.add(phoneScreen);phoneScreen.position.z=.028;
const traces=[];
function createTrace(color){
 const mv=new T.Group();scene.add(mv);
 const rings=[pin(mv,color),pin(mv,color)],bits=Array.from({length:10},()=>lineBit(mv,color,.0074));
 const marker=pin(mv,color);marker.scale.setScalar(.89);
 const arrow=new T.Mesh(new T.ConeGeometry(.022,.06,18),inkMat(color));mv.add(arrow);
 const x={mv,bits,rings,marker,arrow};traces.push(x);return x;
}
const paths=[createTrace(P.ochre),createTrace(P.rust)];
function placeTrace(out,p){
 const arm=p.dbs[0],j=p.seated?.378:0;
 const a=V(p.offset-.276,1.699-j,.15+(p.seated?.22:0));
 const b=V(p.offset-.227,2.133-j,.03+(p.seated?.22:0));
 const right=V(1).applyQuaternion(camera.quaternion),offset=V(0,0,.22).applyQuaternion(camera.quaternion).addScaledVector(right,-.123);
 a.add(offset);b.add(offset);out.mv.visible=true;
 for(const [i,bit] of out.bits.entries())stretch(bit,a.clone().lerp(b,.09+i*.082),a.clone().lerp(b,.137+i*.082));
 for(const [i,r] of out.rings.entries()){r.position.copy(i?b:a);r.quaternion.copy(camera.quaternion);}
 out.arrow.position.copy(b).lerp(a,.14);out.arrow.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());
 out.marker.position.copy(arm.position).add(offset.clone().multiplyScalar(.78));out.marker.quaternion.copy(camera.quaternion);
}
function drawFemale(t){
 t=clamp(t||0,0,8.999);
 for(const o of [comparisonCard,...logCards,...traces.map(x=>x.mv),phone])o.visible=false;
 const [seated,standing]=persons;expose(seated,false);expose(standing,true);standing.tag.visible=false;bench.visible=false;accentFloor.visible=false;
 for(const item of callouts)for(const obj of [item.tag,item.line,item.dot])obj.visible=false;
 const yaw=pressView==='female-side'?Math.PI*.49:pressView==='female-back'?Math.PI:0;
 view(standing.offset,1.11,.02,yaw,2.81,.72,7);
 pose(standing,t);
 drawGym(gl,scene,camera);
}
function drawStudy(t){
 t=clamp(t||0,0,DURATION-.001);
 for(const p of persons)p.zone.value.set(0,0,0);
 for(const o of [comparisonCard,...logCards,...traces.map(x=>x.mv),phone])o.visible=false;
 for(const item of callouts)for(const obj of [item.tag,item.line,item.dot])obj.visible=false;
 for(const p of persons)expose(p,true);bench.visible=true;bench.userData.pad.position.z=-.135;bench.userData.frame.position.z=-.19;
 const [seated,standing]=persons;accentFloor.visible=t<11.47&&((t<4.15)||(t>=4.23&&t<8.28));accentFloor.position.x=t<4.15?-.36:.722;

 if(t>=45.7){
   for(const p of persons)expose(p,false);bench.visible=false;
   view(0,.94,0,-.19,1.78,.29,6.3);
   phone.visible=true;phone.position.set(0,.98,.04);phone.rotation.set(.025,lerp(-.25,.005,T.MathUtils.smoothstep(t,45.7,48.3)),.018);
 }else if(t<11.47 || t>=23.2){
   const f=paperCue(t,27.05,.52)*(1-paperCue(t,33.5,.5));view(.047,.997+.07*f,.06,-.031,4.00,1.22,7-.28*f);
   pose(seated,t);pose(standing,t);
   if(t>=27.5&&t<34){fieldCard(comparisonCard,.045,2.57,.20,t-27.5);if(t>=27.63)placeTrace(paths[0],seated,t);if(t>=27.82)placeTrace(paths[1],standing,t);const f=paperCue(t,27.82,.34);standing.zone.value.set(.63*f,.46*f,.14*f);}
   if(t>=34){fieldCard(logCards[0],-.435,2.57,.24,t-34);fieldCard(logCards[1],.544,2.57,.24,t-34.15);if(t<38.3)placeTrace(paths[0],seated,t);else if(t<42.5)placeTrace(paths[1],standing,t);}
 }else if(t<15.82){
   expose(standing,false);bench.userData.pad.position.z=.097;bench.userData.frame.position.z=.02;
   view(-.36,.952,.22,-.86,3.23,1.16,6.7);
   pose(seated,t);
   seated.tag.visible=false;
   if(t>=12.1&&t<15.4){seated.zone.value.z=.59;}
   if(t>=12.1&&t<15.4)showGuide(bracing.backrest,V(-.555,.97,.102),V(-.93,1.23,-.056));
 }else{
   expose(seated,false);bench.visible=false;standing.tag.visible=false;
   const profile=t>=18.90;
   view(.722,1.027,.05,profile?-1.43:-.36,3.36,1.19,6.7);
   // Only the arms cycle initially; profile isolates the stationary trunk/feet under a held load.
   pose(standing,t);
   if(t>=19.1&&t<22.9){
     const p=T.MathUtils.smoothstep(t,19.1,19.75);standing.zone.value.set(.92*p,.73*p,.18);
     showGuide(bracing.midsection,V(.52,1.16,.089),V(.39,1.33,.43));
     showGuide(bracing.legs,V(.49,.55,.02),V(.40,.55,-.35));
   }
 }
 for(const p of persons)p.tag.quaternion.copy(camera.quaternion);
 drawGym(gl,scene,camera);
}
window.gymStudy=femalePress?{draw:drawFemale,scenes:[{t0:0,t1:9,name:'Female upright press · '+pressView.slice(7)}],duration:9}:{draw:drawStudy,scenes:studyShots,duration:DURATION};window.gymDraw=draw;window.gymBenchmark={vertices:geom.attributes.position.count,triangles:geom.index.count/3,renderer:gl.getContext().constructor.name};
const fixed=new URLSearchParams(location.search).get('t');
if(window.gymFullStudy){/* wrapper owns the clock */}else if(fixed!==null)draw(Number(fixed));else{const start=performance.now();function loop(now){draw((now-start)/1000);requestAnimationFrame(loop);}requestAnimationFrame(loop);}
