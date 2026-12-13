import * as T from 'three';
import {V,group,matte,unlit,mesh,box,oval,tube,painted,contact,actor,rand,mix,clamp,ease} from './rig.mjs';
import {bar,lettering} from './world.mjs';
import {rocketActor,rocketManifest} from './rocketbox-ps2.mjs';
import {atmosphericSky,skylineBuilding} from './wide-look.mjs';
const C=(v)=>matte(v), G=(v)=>unlit(v), TAU=Math.PI*2;
const iron=C(0x343439), dark=C(0x24242c), gray=C(0x686771), brass=C(0xa9925b), pale=C(0xcab69a);
const lamp=G(0xffcc88), trim=C(0x796e60), cream=C(0xd3c4a8), claret=C(0x873f3b), white=C(0xd5d8dc);
const check=id=>Math.abs(id)%5;
const material=(base,type,seed)=>matte(0xffffff,painted(base,type,seed));
const brick=material('#785958','brick',12), wall=material('#b5a58e','stone',23), stone=material('#7b7485','stone',37), wood=material('#795943','wood',45), plaster=material('#a89983','cloth',77);
const roadM=material('#5f6068','road',29), snowM=material('#c3c0d0','road',8), marble=material('#a98270','stone',27), cloth=material('#595d61','cloth',8);
const litMat=[G(0xcba177),G(0xf1c982),C(0x4e596f),G(0x9e7768),C(0x425267)];
function weather(sky0,sky1,range,hemi,ground,key,intens,pos){
 const s=new T.Scene();const tex=document.createElement('canvas');tex.width=8;tex.height=224;
 const d=tex.getContext('2d'),g=d.createLinearGradient(0,0,0,224);
 for(const [a,v] of [[0,sky0],[.42,sky0],[.526,sky1],[.68,sky1],[1,sky1]])g.addColorStop(a,v);
 d.fillStyle=g;d.fillRect(0,0,8,224);
 const t=new T.CanvasTexture(tex);t.colorSpace=T.SRGBColorSpace;
 mesh(s,new T.SphereGeometry(143,24,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,depthWrite:false,fog:false}),0,0,0).renderOrder=-100;
 s.fog=new T.Fog(new T.Color(sky1),range[0],range[1]);s.add(new T.HemisphereLight(hemi,ground,1.62));const a=new T.DirectionalLight(key,intens);a.position.set(...pos);s.add(a);
 return s;
}
function floor(s,m,x,y,z,w,d,rx=4,ry=9){
 const a=m.clone();if(a.map){a.map=a.map.clone();a.map.repeat.set(rx,ry);a.map.needsUpdate=true}
 const p=mesh(s,new T.PlaneGeometry(w,d),a,x,y,z);p.rotation.x=-Math.PI/2;return p
}
function practical(p,c,x,y,z,power=5,end=10){
 const a=new T.PointLight(c,power,end,1.64);p.add(a);a.position.set(x,y,z);return a
}
let poolMap;
function glow(p,color,x,y,z,wx,hy,horizontal=false){
 if(!poolMap){
 const q=document.createElement('canvas');q.width=q.height=64;const d=q.getContext('2d');const a=d.createRadialGradient(32,32,0,32,32,32);
 a.addColorStop(0,'#ffffffa8');a.addColorStop(.21,'#ffffff76');a.addColorStop(.55,'#ffffff33');a.addColorStop(1,'#ffffff00');d.fillStyle=a;d.fillRect(0,0,64,64);poolMap=new T.CanvasTexture(q);
 }
 const a=mesh(p,new T.PlaneGeometry(wx,hy),new T.MeshBasicMaterial({map:poolMap,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),x,y,z);
 if(horizontal)a.rotation.x=-Math.PI/2;return a;
}
function post(p,x,y,z,kind=0,near=false){
 const g=group(p,x,y,z);
 tube(g,iron,0,.27,0,.087,.11,.54,9);tube(g,iron,0,1.48,0,.034,.052,2.7,9);
 tube(g,iron,0,2.77,0,.19,.106,.15,6);tube(g,lamp,0,2.97,0,.116,.164,.28,6);
 for(let k=0;k<6;k++){const a=k*TAU/6;bar(g,iron,V(Math.sin(a)*.160,2.83,Math.cos(a)*.160),V(Math.sin(a)*.123,3.12,Math.cos(a)*.123),.013)}
 tube(g,iron,0,3.14,0,.012,.196,.15,6);
 if(near){practical(g,0xffad62,0,2.74,0,5.0,4.5);glow(g,0xa57140,0,.018,0,2.05,3.5,true)}
 return g;
}
function windowBox(p,x,y,z,w,h,k,stoneBorder=true){
 const m=litMat[check(k)];
 if(stoneBorder)box(p,stone,x,y,z-.025,w+.115,h+.105,.113);
 box(p,iron,x,y,z,w,h,.063);box(p,m,x,y,z+.04,w*.84,h*.83,.026);
 box(p,trim,x,y-.07*h,z+.060,w*.90,.025,.026);box(p,iron,x,y,z+.06,.024,h*.91,.021);
 box(p,pale,x,y-h*.52,z+.017,w+.10,.056,.17)
}
function building(p,x,y,z,w,h,d,k,ornate=false){
 const o=group(p,x,y,z), m=ornate?wall:[brick,stone,wall,plaster][Math.abs(k)%4];
 box(o,m,0,h*.50,0,w,h,d);
 box(o,stone,0,.31,d*.50+.07,w,.62,.14);
 box(o,pale,0,h-.09,d*.5+.03,w+.14,.125,.16);
 box(o,iron,0,h+.16,.0,w+.08,.32,d+.10);
 for(const t of [-1,1]){
  box(o,pale,t*(w/2-.13),h*.5,d/2+.055,.20,h,.11);
  for(let j=0;j<4&&ornate;j++)box(o,stone,t*(w/2-.156),.52+j*.45,d/2+.105,.29,.25,.18);
 }
 const floors=Math.max(2,Math.floor(h/1.27)),cols=Math.max(2,Math.floor(w/.91));
 for(let i=0;i<floors;i++){
  const yy=.96+i*(h-1.14)/floors;
  box(o,pale,0,yy-.45,d*.5+.055,w-.19,.082,.136);
  for(let j=0;j<cols;j++)windowBox(o,w*((j+.5)/cols-.5),yy,d*.5+.05,.56,.70,k+j*11+i*13,ornate||i===0);
 }
 if(ornate){
  for(let i=0;i<7;i++){const xx=w*((i+.5)/7-.5);box(o,stone,xx,h+.36,d*.5+.13,.30,.41,.24);}
  box(o,wall,0,h+.55,-d*.15,w*.46,1.10,d*.46);
  tube(o,iron,0,h+1.13,-d*.15,.22,w*.28,.73,4).rotation.y=Math.PI/4;
 }
 return o;
}
function disc(p,x,y,z,r,m,face=0){
 const a=tube(p,m,x,y,z,r,r,.042,32);a.rotation.x=Math.PI*.5;a.rotation.z=face;return a
}
function clock(p,x,y,z,r){
 disc(p,x,y,z,r*1.11,iron);disc(p,x,y,z+.025,r,lamp);
 for(let i=0;i<12;i++){const a=i*TAU/12;const q=box(p,iron,x+Math.sin(a)*r*.83,y+Math.cos(a)*r*.83,z+.052,r*.10,r*.21,.021);q.rotation.z=-a;}
 bar(p,iron,V(x,y,z+.059),V(x+.36*r,y+.20*r,z+.059),r*.04);
 bar(p,iron,V(x,y,z+.059),V(x-.34*r,y+.63*r,z+.059),r*.032);
}
function snow(s){
 const n=470, positions=new Float32Array(n*3),g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(positions,3));
 const points=new T.Points(g,new T.PointsMaterial({color:0xe9dded,size:.042,transparent:true,opacity:.71,depthWrite:false}));
 points.frustumCulled=false;s.add(points);
 return t=>{
  for(let i=0;i<n;i++){const y=((rand(i*19)*13-t*(.68+rand(i*41)*.62))%13+13)%13;
   positions[i*3]=rand(i*27)*24-12+(y-4)*.18;positions[i*3+1]=y;positions[i*3+2]=rand(i*71)*45-33+.32*Math.sin(t*.5+i);
  }g.attributes.position.needsUpdate=true;
 }
}
function conifer(p,x,y,z,s=1,snowcap=false){
 const a=group(p,x,y,z);a.scale.setScalar(s);tube(a,wood,0,1.10,0,.040,.087,2.20,8);
 for(let i=0;i<5;i++){
  const n=1.05-i*.144;
  tube(a,[C(0x324c4b),C(0x405854),C(0x52635a)][i%3],0,.72+i*.40,0,.008,n,1.3-i*.114,9);
  if(snowcap)tube(a,white,0,1.01+i*.39,0,.008,n*.70,.92-i*.085,9);
 }
 return a;
}


// Blue-hour river crossing, visually based on the London bridges and snowy streets in refs 2 and 5.
// It is a fictional crossing: its shape and signage are original.
function winterBridge(){
 const p=weather('#292c58','#8b7b99',[18,118],0xb7b1db,0x706175,0xc0ccff,1.22,[-9,10,6]);
 floor(p,C(0x4a4a6f),0,-3.7,-14,172,165,1,1);
 // Land under the entire block, not just dark water stopping at a facade.
 floor(p,snowM,0,.012,-61.31,125,53.85,18,16);
 floor(p,stone,0,.010,-35.75,124,2.92,23,1.2);
 floor(p,snowM,0,.012,31.12,126,36.25,19,15);
 for(let i=0;i<29;i++){
  const x=(i-14)*4.41;
  box(p,stone,x,-1.99,-34.30,4.43,3.99,1.55);
  box(p,pale,x,-.15,-33.49,4.43,.33,.49);
  box(p,white,x,.036,-33.41,4.43,.043,.54);
  if(i%2===0)post(p,x,0,-35.39,0,false);
  if(i%3===0 && Math.abs(x)>6)conifer(p,x,.02,-37.64,.72+rand(i*4)*.31,true);
 }
 floor(p,snowM,0,.0,-11,7.88,49,7,15);
 floor(p,roadM,1.65,.016,-11,4.56,49,3,16);
 for(let i=0;i<18;i++){
  const z=11-i*2.64;
  box(p,C(0x94898b),-.58,.030,z,.065,.025,2.52);
  box(p,C(0xa191a1),3.91,.030,z,.071,.027,2.56);
  if(i%2===0)box(p,cream,1.50,.029,z,.061,.012,.85);
  for(const x of [-3.85,3.95]){
   box(p,stone,x,.14,z,.31,.28,2.72);
   box(p,wall,x,.835,z,.24,.093,2.69);
   box(p,white,x,.893,z,.28,.024,2.66);
   if(i%3===0)box(p,stone,x,.53,z+.145,.365,1.08,.40);
   for(let j=0;j<6;j++){
    const zz=z+(j-2.5)*.422;
    box(p,stone,x,.48,zz,.11,.56,.096);
    bar(p,stone,V(x,.42,zz-.174),V(x,.73,zz+.04),.038);
    bar(p,stone,V(x,.42,zz+.174),V(x,.73,zz-.042),.038);
   }
  }
  if(i%3===0)post(p,-3.50,0,z-.2,0,i<7);
 }
 for(let i=0;i<18;i++){
  const x=(i-9)*6.3,z=-42.2+Math.sin(i*.31)*1.8;
  const q=building(p,x,.019,z,5.4,6.6+rand(i*31)*4.9,3.1,i+30,i%3!==1);
  q.rotation.y=.10*Math.cos(i*.8);
 }
 const tower=building(p,4.55,.02,-43.0,3.9,14.95,3.4,25,true);
 clock(tower,0,13.08,1.83,.769);
 box(tower,wall,0,15.88,-.15,2.68,1.11,2.38);
 box(tower,stone,0,16.37,-.15,2.79,.25,2.47);
 tube(tower,iron,0,17.29,-.15,.16,1.90,1.8,4).rotation.y=Math.PI/4;
 tube(tower,brass,0,18.55,-.15,.015,.068,1.18,8);
 for(let i=0;i<29;i++){
  const rr=rand(i*14);
  const plane=glow(p,i%5?0xa47b61:0x9669aa,(i-15)*2.52,-3.656,-21+rand(i*43)*5,.18+rr*.55,2.1+rr*4.2,true);
  plane.material.opacity=.37;
 }
 const flag=group(p,-2.86,.024,-23.40);
 post(flag,0,0,0,0,true);lettering(flag,'RIVER GATE',.22,1.93,.28,.98,.25,'#363d46','#eee0c1');
 // The kiosk stops before the walk lane. Trees live on the quay, not in the cast paths.
 conifer(p,-3.49,.025,-26.10,.43,true);
 for(let i=0;i<6;i++)conifer(p,-5.2-i*2.16,.018,-39.14+i*.32,.42+rand(i+91)*.32,true);
 // Platform service hut; bench, era-correct iron signs, and snowbanks break the crossing silhouette.
 const kiosk=group(p,-1.82,0,-24);
 box(kiosk,brick,-.41,.64,0,1.9,1.27,1.39);box(kiosk,wood,-.41,1.29,0,2.06,.11,1.55);
 for(const x of [-1.33,.50])box(kiosk,iron,x,1.67,.58,.062,.92,.07);
 box(kiosk,iron,-.41,2.16,-.08,2.34,.16,1.87);box(kiosk,white,-.41,2.251,-.08,2.36,.032,1.84);
 for(let k=0;k<6;k++){
  const x=-1.10+k*.27;
  tube(kiosk,k%2?cream:claret,x,1.434,.64,.053,.045,.18,9);
  tube(kiosk,iron,x,1.526,.64,.058,.054,.020,12);
 }
 practical(kiosk,0xffa644,-.44,1.98,.96,4.6,4.7);
 return {scene:p,update:snow(p)};
}

function vaultShell(p,center,width,y,rise,z0,z1,m){
 const pts=[],idx=[],uv=[],N=22;
 for(let i=0;i<=N;i++){
  const a=i*Math.PI/N,x=center+Math.cos(a)*width/2,yy=y+Math.sin(a)*rise;
  pts.push(x,yy,z0,x,yy,z1);uv.push(i/N*4,0,i/N*4,5);
  if(i){const j=i*2;idx.push(j-2,j-1,j+1,j-2,j+1,j)}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 mesh(p,geo,m,0,0,0);
}
function archBand(p,center,w,y,r,z,m,t=.10,depth=.21){
 const sh=new T.Shape();
 for(let i=0;i<=20;i++){const a=i*Math.PI/20,x=center+Math.cos(a)*w/2,yy=y+Math.sin(a)*r;if(i)sh.lineTo(x,yy);else sh.moveTo(x,yy)}
 for(let i=20;i>=0;i--){const a=i*Math.PI/20;sh.lineTo(center+Math.cos(a)*(w/2-t),y+Math.sin(a)*(r-t))}
 sh.closePath();
 return mesh(p,new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),m,0,0,z-depth/2);
}
function tiledStation(){
 const p=weather('#171f34','#352c33',[18,78],0xd7c9b7,0x65574b,0xffddba,1.3,[2,5,4]);
 floor(p,marble,0,.012,-11,8.3,50,8,18);
 for(let i=0;i<16;i++){
  const zz=9-i*2.64;
  for(const xx of [-3.11,1.65])box(p,pale,xx,.025,zz,.068,.013,2.40);
  if(i%2===0)for(let k=0;k<4;k++)box(p,white,2.37+k*.29,.031,zz,.16,.015,.04);
  box(p,cream,2.83,.032,zz,.18,.017,2.65);
 }
 const skin=wall.clone();skin.side=T.DoubleSide;
 vaultShell(p,.35,10.8,2.80,2.44,-44,14,skin);
 box(p,wall,-5.04,1.48,-14,.30,2.96,57);
 box(p,brick,-4.88,.36,-14,.32,.72,57);
 box(p,stone,5.71,1.43,-14,.31,2.86,57);
 for(let i=0;i<12;i++){
  const z=9-i*4.55;
  archBand(p,.35,10.84,2.80,2.49,z,wall,.24,.28);archBand(p,.35,10.5,2.80,2.25,z,pale,.075,.11);
  for(const x of [-4.80,5.37]){
   box(p,wall,x,1.45,z,.395,2.90,.43);box(p,trim,x,.195,z,.61,.39,.68);box(p,pale,x,2.72,z,.55,.265,.60);
   box(p,stone,x,2.57,z,.48,.067,.52);
  }
  const ch=group(p,.28,3.51,z-.14);
  tube(ch,brass,0,.66,0,.040,.038,1.30,9);
  tube(ch,brass,0,.02,0,.47,.40,.090,12);
  tube(ch,iron,0,-.059,0,.28,.25,.082,12);
  for(let j=0;j<8;j++){
   const a=TAU*j/8,x=Math.sin(a)*.48,z=Math.cos(a)*.48;
   bar(ch,brass,V(x*.62,.021,z*.62),V(x,.145,z),.018);
   tube(ch,lamp,x,.225,z,.048,.061,.174,8);
  }
  if(i<5)practical(ch,0xffdb8e,0,-.26,0,14,8.8);
  if(i%2===0){
   const board=group(p,-4.70,1.52,z-1.01);board.rotation.y=Math.PI*.5;
   box(board,iron,0,0,0,1.32,.88,.072);
   lettering(board,'RIVER GATE',0,.267,.039,1.23,.25,'#6a5149','#f4dcac');
   for(let j=0;j<6;j++){box(board,j%3===0?claret:cream,0,.080-j*.064,.041,1.10,.017,.012);}
   const bench=group(p,-3.97,0,z-.45);
   for(let j=0;j<5;j++)box(bench,wood,-.17+j*.083,.465,0,.079,.075,1.40);
   for(const zz of [-.56,.56])box(bench,iron,0,.213,zz,.31,.42,.084);
  }
 }
 const train=group(p,4.25,0,-13.2);
 const blue=material('#38576e','cloth',28), line=C(0x7c9b9c);
 for(let i=0;i<6;i++){
  const z=14-i*5.64;
  box(train,blue,0,.83,z,1.89,1.76,5.55);box(train,blue,0,2.17,z,1.89,.86,5.55);
  box(train,iron,0,2.64,z,1.69,.12,5.56);
  box(train,line,-.943,1.177,z,.026,.088,5.56);
  for(const zz of [-1.71,-.60,.64,1.73]){
   box(train,iron,-.955,1.78,z+zz,.076,.699,.91);
   box(train,lamp,-.999,1.806,z+zz,.019,.546,.758);
   box(train,trim,-1.013,1.796,z+zz,.024,.546,.023);
   box(train,blue,-1.021,1.64,z+zz,.016,.111,.736);
   if(zz<0)box(train,iron,-.990,.88,z+zz,.038,.042,.681);
  }
  for(const w of [-1,1])box(train,line,-.965,1.197,z+w*.019,.035,2.31,.016);
  box(train,iron,-.966,1.184,z,.038,2.20,.031);
 }
 const track=group(p,4.25,-.255,-14);
 for(const x of [-.64,.64])box(track,iron,x,.09,0,.08,.114,47);
 return {scene:p,train,update(t){train.position.z=-16.4+Math.min(t,1.6)*.04+Math.max(0,t-5.8)**1.30*.27}};
}


function ocean(p,x,y,z,w,d,tint='#337e88'){
 const c=document.createElement('canvas');c.width=256;c.height=128;
 const g=c.getContext('2d');g.fillStyle=tint;g.fillRect(0,0,256,128);
 for(let i=0;i<970;i++){g.fillStyle=['#bbc8b523','#162f5c34','#285a7838','#68b4ad45'][i%4];g.fillRect(rand(i*87)*256,rand(i*43)*128,4+rand(i*22)*21,1+rand(i*93)*2)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/5,d/5);
 const q=mesh(p,new T.PlaneGeometry(w,d),new T.MeshLambertMaterial({map:t,color:0xffffff}),x,y,z);q.rotation.x=-Math.PI/2;
 return t;
}
export const coastX=z=>3.0*Math.sin(.044*z)+1.5*Math.sin(.084*z+.17);
export const coastY=z=>.016*(-z)+.33*Math.sin(z*.044);
function roadRibbon(p,edges,fn,m,from,to,step=1.45){
 const v=[],uv=[],idx=[];let j=0;
 for(let z=from;z<to+step*.25;z+=step,j++){
  const p=fn(z,edges);v.push(...p[0],...p[1]);uv.push(0,j*.245,1,j*.245);
  if(j)idx.push(j*2-2,j*2,j*2+1,j*2-2,j*2+1,j*2-1);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const m2=m.clone();m2.side=T.DoubleSide;mesh(p,geo,m2,0,0,0);
}
export function coastRoad(){
 const p=weather('#3685bd','#aec7cc',[29,139],0xc3e4f1,0x86786e,0xffd6a7,2.33,[8,12,8]);
 const sea=ocean(p,-69,-8.13,-42,180,204),sand=C(0xb7a08a),ground=material('#747153','road',71);
 const strata=['#a98c74','#8a7668','#a08571','#a89076','#a88870'].map((c,i)=>material(c,'stone',i+27));
 const profile=(z,x,delta=0)=>[coastX(z)+x,coastY(z)+delta,z];
 roadRibbon(p,[-3.55,3.55],(z,x)=>x.map(a=>profile(z,a)),roadM,-115,23);
  const bankHeight=z=>2.70+1.30*Math.cos(z*.16);
 const sideHill=(z,a)=>a<17?bankHeight(z)*(a-3.55)/13.45:bankHeight(z)+Math.min(6,(a-17)*.13)*(1+.22*Math.sin(z*.16));
 for(const bounds of [[3.55,8],[8,17],[17,23],[23,30],[30,55]])roadRibbon(p,bounds,(z,x)=>x.map(a=>profile(z,a,sideHill(z,a))),ground,-115,23);
 roadRibbon(p,[-6.10,-3.55],(z,x)=>x.map(a=>profile(z,a,a<-4?-.32:.06)),ground,-115,23);
 const cliff=(z,i)=>{
  const q=i/7, height=mix(coastY(z)-.31,-8.00,q);
  return [coastX(z)-6.10-3.04*q+Math.sin(z*.29+q*1.9)*(.23+.34*q)*Math.sin(q*Math.PI/2),height,z]
 };
 for(let i=0;i<7;i++)roadRibbon(p,[i,i+1],(z,edges)=>edges.map(q=>cliff(z,q)),strata[i===0?0:(i%3)+2],-115,23,1.45);
 roadRibbon(p,[7,9.55],(z,a)=>a.map(q=>q===7?cliff(z,7):[cliff(z,7)[0]-1.9-.32*Math.sin(z*.39),-8.10,z]),sand,-115,23,1.45);
 const waves=[];
 for(let i=0;i<129;i++){
  const z=20-i*1.04, xx=coastX(z)-11.5+rand(i*13)*.87;
  const h=glow(p,i%3?0x9fd7d0:0x62b6b8,xx,-8.068,z,1.1+rand(i*14)*.86,1.52+rand(i*22)*1.12,true);
  waves.push([h,xx]);
 }
 for(let i=0;i<63;i++){
  const z=18-i*2.05,x=coastX(z),y=coastY(z);
  const q=group(p,x,y,z);q.rotation.y=Math.atan2(coastX(z+1)-x,1);
  tube(q,iron,-3.94,.31,0,.032,.039,.66,8);
  const zz=z-2.08;
  bar(p,trim,V(x-3.94,y+.53,z),V(coastX(zz)-3.94,coastY(zz)+.53,zz),.042);
  box(q,cream,0,.020,0,.087,.021,1.02);
  for(const xx of [-3.39,3.37])box(q,C(0xadab9a),xx,.015,0,.064,.015,2.1);
  if(i%3===0){
   const pos=5.28+rand(i*81)*3.9, yy=y+sideHill(z,pos);
   for(let k=0;k<3;k++)conifer(p,x+pos+k*.83,yy,z+rand(i*7+k*81)*2,.63+rand(i*17+k)*1.44,false);
   box(q,stone,3.83,.268,0,.57,.52,1.65);
  }
  if(i%8===0){
   const xx=coastX(z)-5.35;
   for(let k=0;k<7;k++){const a=k*TAU/7;bar(p,C(0x587354),V(xx,y-.24,z),V(xx+Math.sin(a)*.62,y-.18+rand(i+k)*.58,z+Math.cos(a)*.41),.028)}
  }
 }
 // More coastline beyond the road: one land-backed headland, not unsupported houses.
 const headland=new T.Shape();
 [[-56,-130],[-34,-116],[-31,-99],[-37,-88],[-34,-79],[-24,-74],[-14,-78],[-9,-86],[8,-99],[5,-130]].forEach(([x,z],i)=>{if(i)headland.lineTo(x,z);else headland.moveTo(x,z);});
 headland.closePath();
 const land=mesh(p,new T.ExtrudeGeometry(headland,{depth:2.16,bevelEnabled:false}),strata[0],0,-5.92,0);
 land.rotation.x=Math.PI/2;
 const landTop=mesh(p,new T.ShapeGeometry(headland),ground.clone(),0,-5.915,0);landTop.material.side=T.DoubleSide;landTop.rotation.x=Math.PI/2;
 for(let row=0;row<3;row++)for(let i=0;i<9;i++){
  const x=-29.4+i*2.16+(row%2)*.70,z=-86.5-row*3.1+Math.cos(i*.35)*1.45,y=-5.915;
  skylineBuilding(p,{x,y,z,w:1.6+rand(i*23+row)*.35,h:1.67+rand(i*43+row*67)*2.61,d:1.55+row*.18,
   seed:50+i*37+row*201,far:true,turn:.13*Math.sin(i+row)});
 }
 for(let i=0;i<8;i++){
  const x=-23-rand(i*27)*22,z=-18-i*8.5;
  const h=group(p,x,-8.04,z);
  const hull=oval(h,white,0,.035,0,.31,.115,1.16,12);tube(h,iron,0,.66,0,.018,.018,1.25,7);
  const triangle=new T.BufferGeometry();triangle.setAttribute('position',new T.Float32BufferAttribute([0,.27,-.66,0,.27,.48,0,1.26,.0],3));triangle.computeVertexNormals();
  const m=white.clone();m.side=T.DoubleSide;mesh(h,triangle,m,0,0,0);h.rotation.y=rand(i*11)*.6;
 }
 return {scene:p,update(t){sea.offset.set(t*.037,t*.024);waves.forEach(([o,x],i)=>{o.position.x=x+.49*Math.sin(t*1.2+i*.34);o.material.opacity=.32+.21*Math.sin(t*2.1+i*.39)})}};
}

function chair(p,x,z,angle,m=wood){
 const a=group(p,x,0,z);a.rotation.y=angle;
 box(a,m,0,.443,0,.45,.089,.44);
 for(const s of [-1,1]){
  for(const z of [-.182,.182])box(a,m,s*.183,.218,z,.051,.435,.054);
  box(a,m,s*.181,.706,-.189,.055,.65,.052);
 }
 for(let i=0;i<3;i++)box(a,m,0,.934-i*.10,-.189,.39,.060,.056);
 return a;
}
const falseSpec=id=>[0xeee3bf,0xdbba52,0x546e98,0xa54944,0x805682,0x4c805c,0xa57a50,0x26252c][id];
function bottle(p,x,y,z,shade=0x5b6651){
 const a=group(p,x,y,z),m=C(shade);
 tube(a,m,0,.10,0,.047,.049,.194,10);tube(a,m,0,.213,0,.022,.047,.042,10);
 tube(a,m,0,.267,0,.021,.023,.075,10);
 tube(a,cream,0,.113,0,.049,.049,.055,11);tube(a,brass,0,.310,0,.024,.024,.029,10);return a;
}
function pint(p,x,y,z){
 const a=group(p,x,y,z);tube(a,C(0x9d6b36),0,.084,0,.052,.041,.168,12);
 tube(a,cream,0,.177,0,.054,.052,.022,12);tube(a,white,0,.018,0,.041,.041,.015,12);
 return a
}
function fan(p,x,y,z){
 const a=group(p,x,y,z);tube(a,iron,0,.15,0,.041,.043,.30,9);
 const rotor=group(a,0,-.01,0);tube(rotor,brass,0,0,0,.102,.10,.062,10);
 for(let i=0;i<4;i++){
  const n=group(rotor);n.rotation.y=i*TAU/4;
  const q=box(n,wood,.333,0,.028,.49,.025,.136);q.rotation.y=.095;
 }
 return rotor;
}
export function poolHall(){
 const p=weather('#33363d','#52444c',[21,67],0xc4b7b3,0x675946,0xffc792,1.25,[-7,10,3]);
 const mat=material('#547257','cloth',18), rail=material('#72503c','wood',41), carpet=material('#685247','brick',47);
 floor(p,carpet,0,0,-3,10.9,16,7,10);
 box(p,plaster,0,3.12,-3,11,.195,16);box(p,wood,0,.74,-10.98,10.98,1.49,.18);
 box(p,brick,0,2.18,-10.98,10.98,1.50,.19);
 for(const x of [-5.4,5.4]){
  box(p,wood,x,.53,-2.95,.19,1.08,15.94);box(p,plaster,x,2.84,-2.95,.19,.44,15.94);
  for(let i=0;i<5;i++){
   const z=4.45-i*3.51;
   box(p,brick,x,1.91,z,.36,1.72,.40);
   if(x>0)box(p,brick,x,1.91,z-1.71,.17,1.73,3.15);
   if(x<0){
    box(p,C(0x4e737e),x-.052,1.80,z-1.72,.055,1.47,3.05);
    box(p,iron,x+.027,1.78,z-1.71,.061,.023,3.07);
    for(let j=0;j<4;j++)box(p,wood,x+.054,1.81,z-1.71+(j-1.5)*.745,.063,1.49,.0285);
   }
  }
 }
 for(let i=0;i<5;i++){const z=4.1-3.39*i;box(p,wood,0,2.97,z,10.9,.173,.135);}
 const fans=[fan(p,-2.69,2.77,1),fan(p,2.62,2.77,-5.21)];
 for(const z of [1.01,-2.32,-5.54]){
  const g=group(p,-.43,2.37,z);
  box(g,C(0x425548),0,0,0,1.22,.19,.304);box(g,lamp,0,-.104,0,1.07,.03,.258);
  for(const x of [-.53,.53])bar(g,iron,V(x,.081,0),V(x,.64,0),.012);
  practical(g,0xffdc93,0,-.23,0,7.0,6.5);
 }
 for(const x of [-4.08,3.91])for(const z of [-.65,-3.46,-6.62]){
  const table=group(p,x,0,z);
  tube(table,wood,0,.731,0,.58,.58,.093,14);tube(table,iron,0,.37,0,.045,.059,.71,9);
  tube(table,iron,0,.062,0,.23,.24,.071,13);pint(table,-.18,.777,.18);pint(table,.17,.777,-.19);
  box(table,cream,.11,.785,.21,.139,.010,.119);
  chair(p,x+.39,z+.69,Math.PI*.42);chair(p,x-.39,z-.70,Math.PI*1.46);
 }
 const back=group(p,0,0,-8.76);
 box(back,wood,0,.60,0,6.91,1.19,.89);box(back,rail,0,1.22,.012,7.09,.126,1.09);
 box(back,iron,0,.205,.578,6.92,.064,.064);
 for(let i=0;i<9;i++)box(back,rail,(i-4)*.73,.669,.465,.615,.768,.041);
 for(let j=0;j<3;j++) {
  box(back,rail,0,1.37+j*.46,-1.61,6.74,.046,.36);
  for(let i=0;i<21;i++){
   const k=(i+5*j)%4;bottle(back,-3.04+i*.304,1.39+j*.46,-1.62,[0x647043,0x82523a,0x736d57,0x636b55][k]);
  }
 }
 for(let i=0;i<6;i++){
  const pos=(i-2.5)*.91;
  tube(back,iron,pos,.353,1.08,.045,.055,.703,8);tube(back,claret,pos,.752,1.08,.26,.25,.103,13);
 }
 for(const x of [-3.27,2.69])lettering(back,x<0?'HARBOUR ROOM':'BILLIARDS',x,2.62,-1.55,1.34,.25,'#554638','#e1c89e','#947e63');
 const table=group(p,-.40,0,-2.25);
 box(table,rail,0,.751,0,1.65,.19,2.77);box(table,mat,0,.857,0,1.44,.033,2.51);
 for(const x of [-.748,.748])box(table,rail,x,.896,0,.139,.097,2.73);
 for(const z of [-1.253,1.253])box(table,rail,0,.896,z,1.48,.10,.137);
 for(const x of [-.57,.57])for(const z of [-.96,.96]){
  tube(table,wood,x,.349,z,.113,.086,.68,10);
  tube(table,iron,x,.084,z,.106,.11,.11,10);
 }
 for(const x of [-.682,.682])for(const z of [-1.21,0,1.21])tube(table,iron,x,.906,z,.084,.070,.045,12);
 const balls=Array.from({length:8},(_,i)=>oval(table,C(falseSpec(i)),0,.919,0,.049,.049,.049,12));
 const rack=[[-.25,-.32],[.35,-.69],[.12,.04],[-.23,.43],[.39,.34],[-.58,-.54],[.05,-.96]];
 const cueA=V(.16,.943,.91),cueB=V(.16,.96,1.90);
 const cue=group(table);bar(cue,cream,cueA,cueB,.015);bar(cue,wood,V(.16,.959,1.58),V(.16,.962,2.06),.022);
 return {scene:p,table,balls,cue,moving:fans,update(t){
  fans.forEach((f,i)=>f.rotation.y=t*(1.05+i*.34));
  const a=ease((t-3.86)/.42),coll=ease((t-4.17)/.66),release=ease((t-4.86)/1.5),stroke=ease((t-3.71)/.18);
  balls[0].position.set(.154-.049*coll,.919,.697-.620*a-.092*coll);
  for(let i=1;i<balls.length;i++){const [x,z]=rack[i-1];balls[i].position.set(x+(i===3?.295*coll-.042*release:0),.919,z-(i===3?.72*coll-.028*release:0))}
  cue.position.set(0,0,.082*Math.sin(t*4)*gateRange(t,2.31,3.68)-.19*stroke+.23*ease((t-4.26)/.52));cue.visible=t>.8&&t<6.2;
 }};
}
const gateRange=(t,a,b)=>t>=a&&t<=b?1:0;


function harborTerrace(){
 const dir=V(-.48,.073,-.87).normalize(),p=new T.Scene();
 atmosphericSky(p,{zenith:0x263c62,horizon:0xb58989,under:0x555872,direction:dir,glow:.31,disc:0,cloud:.33,skyRise:.27});
 p.fog=new T.Fog(0x9690a1,14,114);
 p.add(new T.HemisphereLight(0xa3accd,0x867168,1.37));
 const daykey=new T.DirectionalLight(0xffc093,1.69);daykey.position.copy(dir).multiplyScalar(20);p.add(daykey);
 practical(p,0xffc087,-1.2,2.65,-3.91,3.8,7.3);
 const sea=ocean(p,-12,-6.01,-38,148,146,'#5b6379');
 floor(p,stone,-3,-5.58,-56,107,64,15,12);
 floor(p,material('#9a7768','stone',77),0,.012,.4,12.1,10.2,8,9);
 const redCan=material('#6c4555','cloth',27);
 // The occupied front deck frames a navigable middle harbor and a far waterfront skyline.
 box(p,brick,4.7,1.41,1.45,2.36,2.81,7.01);
 box(p,wood,4.1,2.93,1.25,3.00,.17,7.52);
 box(p,iron,4.03,1.38,-2.11,1.21,2.11,.124);
 windowBox(p,3.91,1.65,-2.184,.77,1.26,1);
 for(let i=0;i<10;i++){
  const x=-5.48+i*1.15;
  box(p,stone,x,.263,-4.35,1.19,.51,.277);
  box(p,pale,x,.553,-4.35,1.19,.092,.37);
  tube(p,iron,x,.692,-4.35,.033,.035,.248,8);
  if(i<9)bar(p,iron,V(x,.831,-4.35),V(x+1.18,.831,-4.35),.028);
 }
 for(let i=0;i<6;i++){
  const x=-5.01+i*1.95,z=-3.22+rand(i*21)*.44;
  if(i%2===0){
   const planter=group(p,x,0,z);
   box(planter,stone,0,.247,0,.62,.498,.50);
   box(planter,wood,0,.502,0,.56,.030,.43);
   for(let j=0;j<24;j++){
    const a=rand(j*13+i*3)*TAU,r=.16+rand(j*17)*.19,y=.51+rand(j*6)*.37;
    const q=V(Math.cos(a)*r,y,Math.sin(a)*r);
    bar(planter,C(0x637146),V(0,.52,0),q,.018);
    oval(planter,j%3?C(0xa05a6a):C(0xc36876),q.x,y+.051,q.z,.075,.051,.058,7);
   }
  }
 }
 for(const x of [-3.41,2.19])for(const z of [.97,-1.88]){
  const ta=group(p,x,0,z);
  tube(ta,wood,0,.736,0,.62,.62,.09,14);tube(ta,iron,0,.36,0,.056,.068,.72,9);
  for(let i=0;i<3;i++)bar(ta,iron,V(0,.061,0),V(.30*Math.cos(i*TAU/3),.055,.30*Math.sin(i*TAU/3)),.025);
  const ring=tube(ta,redCan,0,.779,0,.615,.615,.026,15);
  const paper=box(ta,cream,.16,.796,.141,.258,.013,.366);paper.rotation.y=.18;
  pint(ta,-.227,.799,-.14);bottle(ta,.119,.798,-.22,0x586548);
  chair(p,x-.75,z+.14,Math.PI*.49,wood);chair(p,x+.67,z-.21,-Math.PI*.44,wood);
  const umbrella=group(ta,0,0,0);
  if(x>0){tube(umbrella,iron,0,1.36,0,.021,.021,2.72,8);tube(umbrella,redCan,0,2.56,0,.027,1.36,.49,9);}
 }
 for(let i=0;i<11;i++){
  const xx=i-5, yy=2.67+.13*(Math.cos(xx*.54)-1);
  const f=oval(p,lamp,xx*.94,yy,-4.13,.042,.064,.040,7);
  if(i<10)bar(p,iron,V(xx*.94,yy+.066,-4.13),V((xx+1)*.94,2.735+.13*(Math.cos((xx+1)*.54)-1),-4.13),.009);
 }
 post(p,-5.75,0,-4.12,0,true);post(p,5.79,0,-4.12,0,true);
 practical(p,0xffac67,3.8,2.2,-1.1,6.2,7);
 for(let row=0;row<4;row++)for(let i=0;i<18;i++){
  const h=2.5+rand(i*81+row*93)*(row<2?6.8:17.1),x=i*4.5-42+row*.47,z=-20-row*9+Math.sin(i*.33)*3;
  if(row<2){
   const a=building(p,x,-5.49,z,3.8,h,2.7,i+row*17,false);a.rotation.y=.18*Math.cos(i*.49);
   if(row===0){
    box(p,wall,x,-5.811,z+.62,4.56,.64,3.82);
    box(p,stone,x,-5.49,z+2.38,4.56,.11,.36);
    for(const d of [-1.53,1.54]){
     tube(p,iron,x+d,-5.32,z+2.27,.039,.046,.31,9);
     if(i%2===0)post(p,x+d,-5.43,z+1.79,0,false);
    }
    if(i%3===0)for(let d=0;d<5;d++)box(p,stone,x,-5.53-d*.093,z+2.45+d*.20,1.33,.14,.31);
   }
  }
  else{
   const seed=i*73+row*193;
   if((i+row)%9===0)continue;
   skylineBuilding(p,{x:x+(rand(seed+8)-.5)*.73,y:-5.58,z,w:3.0+rand(seed)*1.24,h,d:3.25+rand(seed+12)*1.15,
    seed,night:true,far:row>2,turn:.095*Math.sin(i*.43+row)});
  }
 }
 const skiff=group(p,-8,-5.89,-14.5);
 oval(skiff,wood,0,0,0,.73,.23,2.16,13);
 box(skiff,wood,0,.17,-.16,1.09,.084,2.61);box(skiff,cream,0,.97,-.501,1.33,.10,1.91);
 for(const x of [-.55,.55])for(const z of [-1.21,.31])bar(skiff,wood,V(x,.19,z),V(x,.94,z),.026);
 let trail=[];
 for(let i=0;i<14;i++){trail.push(glow(p,0xa9a2b0,-8,-5.976,-14.5+i*.23,.72+i*.11,1.30+i*.15,true));}
 return {scene:p,moving:[skiff],update(t){
  sea.offset.set(t*.018,t*.011);skiff.position.x=-12+t*.25;skiff.position.z=-12.0-t*.28;skiff.rotation.y=-.46;
  trail.forEach((g,i)=>{g.position.x=skiff.position.x-i*.119;g.position.z=skiff.position.z+1.9+i*.37;g.material.opacity=.19+(1-i/15)*(.24+.09*Math.cos(t*2+i))});
 }};
}


import {truck as makeSedan} from './world.mjs';
const cold=[
 [0,'Clock above the snowy river','bridge'],[2.80,'Follow the crossing footpath','bridge'],
 [5.63,'Past the railing and winter lantern','bridge'],[8.20,'Kiosk light at the end of the bridge','bridge'],
 [10.80,'Down on the vaulted platform','station'],[13.37,'Follow under the chandeliers','station'],
 [16.00,'Passengers wait along the carriage','station'],[18.70,'Recognize someone across the platform','station'],
 [21.23,'Return the look','station'],[23.87,'Train clears the platform','station'],
 [26.70,'Back in the cold by the kiosk','bridge'],[29.20,'Hands warm around a cup','bridge'],
 [31.67,'The river turns quiet','bridge']
];
const coast=[
 [0,'High above the coastline','road'],[2.77,'Follow the sedan into the bend','road'],
 [5.43,'Roadside pass with guardrail parallax','road'],[8.13,'The occupied billiards room','pool'],
 [10.73,'Sight down the table','pool'],[12.97,'Cue contact and the ball crosses the felt','pool'],
 [15.37,'The other player looks up','pool'],[17.70,'Leave the warm room behind','pool'],
 [20.33,'Harbor terrace at dusk','terrace'],[22.97,'Track the skiff across the harbor','terrace'],
 [25.43,'Meet at the railing','terrace'],[28.37,'Glance toward the far lights','terrace'],
 [31.23,'Hold on the lit waterfront','terrace']
];
function settings(study,beats,end){
 return {study,width:540,height:960,fps:30,durationInFrames:Math.round(end*30),scenes:beats.map(([t,name],i)=>({name,t0:t,t1:beats[i+1]?.[0]??end}))}
}
export const locationStudies={winter:settings('winter',cold,34.40),coast:settings('coast',coast,34.10)};
const winterLead={hero:0,coat:'#444b62',pants:'#343138',trim:0xb49c78,thread:0x68758c};
const winterFriend={hero:1,coat:'#71504a',pants:'#3b3e49',trim:0xd2c6a1,thread:0xb19473,swept:true};
const coastLead={hero:1,coat:'#81735f',tee:true,pants:'#424c56',skin:0xbb835b};
const coastFriend={hero:0,coat:'#47625c',tee:true,pants:'#65544c',skin:0xc6916b};
const wardrobe=['#68534c','#53546a','#687b73','#696659','#545761','#7f5454','#7a775d','#464858','#997c61'];
// Consolidate repeated material/box/fixture geometry before the characters or moving objects are added.
function batches(s,leave=[]){
 s.updateMatrixWorld(true);const buckets=new Map();
 for(const o of s.children.slice()){
  if(leave.includes(o))continue;
  o.traverse(a=>{
   if(!a.isMesh||Array.isArray(a.material)||a.material.transparent||a.isInstancedMesh||!['BoxGeometry','CylinderGeometry'].includes(a.geometry.type))return;
   // Helpers share unit box geometry; non-unit cylinders retain their particular proportions.
   for(let q=a;q && q!==s;q=q.parent)if(leave.includes(q))return;
   const key=a.material.uuid+'|'+a.geometry.uuid;
   if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(a);
  });
 }
 for(const ls of buckets.values())if(ls.length>3){
  const inst=new T.InstancedMesh(ls[0].geometry,ls[0].material,ls.length);
  for(let i=0;i<ls.length;i++){inst.setMatrixAt(i,ls[i].matrixWorld);ls[i].removeFromParent()}inst.instanceMatrix.needsUpdate=true;s.add(inst);
 }
}
export function createLocationStudy(canvas,opt){
 const id=opt.study, config=locationStudies[id], table=id==='winter'?cold:coast;
 const out=canvas.getContext('2d',{alpha:false}),off=document.createElement('canvas');
 const hh=704,ww=Math.round(hh*(opt.width??canvas.width)/(opt.height??canvas.height));
 const gpu=new T.WebGLRenderer({canvas:off,antialias:false,preserveDrawingBuffer:true,alpha:false,powerPreference:'high-performance'});
 gpu.setSize(ww,hh,false);gpu.outputColorSpace=T.SRGBColorSpace;gpu.toneMapping=T.ACESFilmicToneMapping;gpu.toneMappingExposure=1.07;
 const cam=new T.PerspectiveCamera(45,ww/hh,.045,153);
 const cache={};
 function world(kind){
  if(cache[kind])return cache[kind];
  const stage=kind==='bridge'?winterBridge():kind==='station'?tiledStation():kind==='road'?coastRoad():kind==='pool'?poolHall():harborTerrace();
  batches(stage.scene,[stage.train,stage.table,...(stage.moving??[])].filter(Boolean));
  if(kind==='road'){
   stage.car=makeSedan(stage.scene,0,0,0);stage.car.scale.setScalar(1.02);
   stage.oncoming=makeSedan(stage.scene,0,0,0,true);
  }else{
   stage.a=rocketActor(stage.scene,{asset:id==='winter'?rocketManifest.winter:rocketManifest.coast});
   stage.b=rocketActor(stage.scene,{asset:id==='winter'?rocketManifest.winterFriend:rocketManifest.coastFriend,size:.99});
   const extras=id==='winter'?['Male_Adult_07','Male_Adult_17','Female_Adult_01','Business_Male_02','Male_Adult_02','Business_Male_03']:rocketManifest.crowd;
   stage.people=Array.from({length:kind==='bridge'?12:kind==='station'?16:kind==='pool'?9:7},(_,i)=>rocketActor(stage.scene,{
    asset:extras[(i+(kind==='station'?2:0))%extras.length],size:.90+rand(i*81)*.15
   }));
  }
  return cache[kind]=stage;
 }
 const aim=(x,y,z,tx,ty,tz,f,roll=0)=>{
  cam.position.set(x,y,z);cam.up.set(0,1,0);cam.lookAt(tx,ty,tz);cam.rotateZ(roll);cam.fov=f;cam.updateProjectionMatrix();
 };
 function drive(g,z,x,sign,t){
  g.position.set(coastX(z)+x,coastY(z)+.012,z);
  const ds=sign*.12,dx=coastX(z+ds)-coastX(z);
  g.rotation.set(0,Math.atan2(dx,ds),.017*Math.sin(z*.22));
  g.userData.wheels.forEach((w)=>w.rotation.x=t);
 }
 function winter(n,t,d,u,stage,kind){
  stage.a.root.visible=true;stage.b.root.visible=n>5;
  if(kind==='bridge'){
   stage.update(t);
   const atKiosk=n===3||n>9;
   const walkOut=3.08-t*.73;
   const arrive=clamp(d/1.43),settle=ease(arrive);
   let ax=atKiosk?-2.88:-2.59, az=atKiosk?-21.21:walkOut;
   if(n===3){ax+=.08*settle;az-=.98*settle;}
   if(n===10){az-=.90*settle;ax+=.084*settle;}
   if(n>=11){az=-22.11;ax=-2.796;}
   for(const [i,f] of stage.people.entries()){
    const direction=i%3?1:-1,z0=(atKiosk?-17.3:8.7)-i*2.44+t*.34*direction;
    const pastKiosk=ease(1-Math.abs(z0+23.6)/2.1);
    const crossing=i%6===3;
    const px=crossing?3.51:(direction>0?-1.66:-2.61)+(i%2?.12:.08)*(rand(i*19)-.5)+pastKiosk*.75;
    if((atKiosk&&Math.abs(z0+22)<2.65&&px<-.84)||(!atKiosk&&direction<0&&Math.abs(z0-az)<1.58)){f.root.visible=false;continue;}
    f.root.visible=true;
    f.pose(t,{x:px,z:z0,walk:1,travel:.34,yaw:direction===1?.02:Math.PI+.04,phase:i*.391,look:.15*Math.sin(i),stand:'idle'});
   }
   const turn=n===3?ease((d-.42)/.59):n===10?ease((d-.86)/.60):1;
   const warmth=n===11?ease((d-.12)/.53)*ease((2.64-d)/.49):0;
   stage.a.pose(t,{x:ax,z:az,yaw:atKiosk?mix(Math.PI-.21,n===11?.24:n===12?.66:2.22,turn):Math.PI+.04,
     walk:n<=2?1:n===3||n===10?1-ease((d-.42)/.91):0,travel:.73,phase:.15,hold:n>=10?.76:0,soft:n===11?.11+.92*warmth:0,
     look:n===11?-.22+.19*warmth:n===3?.31*turn:.09,nod:n===11?.05+.255*warmth:.026,blink:n===11?30.68:1.43,
     faceCue:n===11?'relieved':'focused',react:n===11?.34*warmth:0,stand:'ready'});
   if(n>=10)stage.b.pose(t,{x:-1.02,z:-22.72,yaw:-.88,hold:n===10?.44:0,look:-.12,gesture:n===10?.48*ease((d-.69)/.53):0,react:.33,
      faceCue:'warm',blink:29.67,offset:.039,stand:'relaxed'});
   if(n===0)aim(-5.95+.69*u,4.63-.25*u,10.50-1.25*u,1.06,5.80,-31.2,49,.005);
   if(n===1)aim(-2.15+.11*u,1.41+.021*Math.sin(d*10),az+3.56,-2.41,1.82,az-5.72,46,-.007);
   if(n===2)aim(-1.05-u*.26,1.78,1.32-d*.83,-3.17,1.35,-3.63-d*.83,49,.008);
   if(n===3)aim(-.43-u*.27,1.63,-18.36-u*.59,-2.59,1.35,-22.67,43,-.01);
   if(n===10)aim(-1.70-u*.18,1.77,-18.20-.46*u,-1.95,1.32,-22.62,44);
   if(n===11)aim(-2.35+.13*u,1.48,-20.01-.15*u,-2.76,1.35,az,39,.008);
   if(n===12)aim(-5.81-.39*u,2.70+.34*u,-18.40+.15*u,.51,1.16,-33.1,49);
  }else{
   const local=t-10.80;stage.update(local);
   for(const [i,f] of stage.people.entries()){
    const walk=i%3!==0, x=-3.47+rand(i*7+2)*5.67, z=-.39-i*2.41+(walk?local*(i%2?.42:-.40):0);
    f.pose(local,{x:n===6 && Math.abs(z-.60)<1.80?Math.min(x,.17):x,z,yaw:walk?(i%2?0:Math.PI):1.49,walk:+walk,travel:.42,phase:i*.48,look:-.14+.2*rand(i)});
   }
   const aPos= n<=5?[-.61,-.64-d*.63]:[-.27,-3.12], bPos=[1.27,-3.99];
   stage.a.pose(t,{x:aPos[0],z:aPos[1],yaw:n<=5?Math.PI:1.19,walk:n===5?1:.0,travel:.63,look:n>=7?.14:-.15,hold:0,blink:20.70,react:n===7?.54*ease((d-.12)/.53):0,faceCue:n>=7?'alert':'focused',gesture:n===7?.44*ease((d-.68)/.53)*ease((2.64-d)/.38):0});
   stage.b.pose(t,{x:bPos[0],z:bPos[1],yaw:-1.03,look:n===8?-.14:-.25,hold:0,blink:22.94,react:n===8?.70*ease(d/.64)*ease((2.51-d)/.6):.17,faceCue:'warm',gesture:n===8?.48*ease((d-.35)/.72)*ease((2.40-d)/.46):0});
   if(n===4)aim(-2.67+.48*u,1.63,6.83-1.51*u,0,2.68,-22.47,45);
   if(n===5)aim(-.64+.11*u,1.60+.025*Math.sin(d*10),aPos[1]+3.27,-.30,1.72,aPos[1]-6.1,47,-.006);
   if(n===6)aim(2.16-.14*u,1.69,.78-.28*u,2.77,1.19,-6.00,47);
   if(n===7)aim(1.55-.13*u,1.65,-1.55-.17*u,-.35,1.49,-3.19,45,.006);
   if(n===8)aim(-.47+.14*u,1.57,-2.21-.19*u,1.27,1.54,-3.97,45,-.006);
   if(n===9)aim(.63+.32*u,1.37,-.44-.78*u,3.60,1.72,-11.30,43);
  }
 }
 function warm(n,t,d,u,stage,kind){
  if(kind==='road'){
   stage.update(t);
   const z=5.1-4.35*t,cx=coastX(z),cy=coastY(z);
   drive(stage.car,z,-1.0,-1,t*4.35/.305);
   drive(stage.oncoming,-51+t*4.81,1.69,1,t*4.81/.305);
   if(n===0)aim(cx-12.5+u*1.91,cy+12.2-u*1.88,z+8.2,coastX(z-21)-4.4,cy-4.05,z-24,52,.008);
   if(n===1)aim(cx-1.47-.21*u,cy+2.39+.09*Math.sin(d*3),z+5.6,cx-.90,cy+.54,z-2.17,52,-.012);
   if(n===2)aim(cx-5.82+u*.25,cy+1.86+.24*u,z-2.54+.51*u,cx-.47,cy+.55,z-.34,47,0);
   return;
  }
  stage.a.root.visible=true;stage.b.root.visible=true;
  if(kind==='pool'){
   stage.update(t-9.17);
   const stools=[[-3.69,.04,1.32], [3.52,-1.35,-1.70],[-3.69,-2.77,1.32],[4.30,-5.93,-1.43],[-4.47,-7.32,1.80],[3.52,-.35,-1.24]];
   for(const [i,f] of stage.people.entries()){
    const [x,z,yaw]=stools[i]??[2.53+(i%2)*.43,-7.49+(i-6)*.69,.40+(i%2)*.77];
    f.pose(t,{x,z,yaw,sit:i<6?1:0,look:.12*Math.sin(t+i),gesture:i===3?.21*ease((t-15.0)/.64):0,blink:14+i*.57,hold:0});
   }
   const playing=n===4||n===5;const prep=playing?ease((t-10.63)/.74)*ease((15.45-t)/.65):0;const bend=.535*prep;
      const zz=.062-.10*prep;
   const cueZ=-.345+stage.cue.position.z;
   const right=prep>.81?[-.204,.948,cueZ]:null,left=prep>.81?[-.474,.868,-1.013]:null;
   stage.a.pose(t,{x:-.37,z:zz,yaw:Math.PI-.08,lean:bend,hold:0,look:.104,nod:.34*bend,reach:right,leftReach:left,
    faceCue:'focused',stand:'ready',offset:.035*prep,blink:16.29,react:n===5?.19:0});
   stage.b.pose(t,{x:.92,z:-3.53,yaw:-.52,look:-.21,nod:.19-.13*ease((t-15.47)/.54),lean:.09,blink:16.50,faceCue:n===6?'warm':'focused',gesture:n===6?.34*ease((d-.61)/.53):0,react:n===6?.54*ease(d/.74):0});
   if(n===3)aim(-2.46+.20*u,1.70,3.72-.46*u,-.16,1.12,-3.76,46);
   if(n===4)aim(-.93+.035*u,1.31-.055*u,-.39-.04*u,-.260,.93,-1.59,48,-.004);
   if(n===5)aim(.57-.14*u,1.24-.05*u,-.735-.22*u,-.263,.921,-2.23-.33*u,45,.008);
   if(n===6)aim(-.14+.16*u,1.56,-1.74-.15*u,.92,1.53,-3.56,44,.007);
   if(n===7)aim(-2.12-u*.36,1.75,1.96+.24*u,-.21,1.06,-3.97,49,-.01);
   return;
  }
  stage.update(t-20.33);
  const guests=[[-4.16,1.11,1.55], [2.86,.76,-1.39],[-2.74,-2.09,-1.17],[1.44,-1.74,1.63],[-3.91,-3.62,-2.31],[-2.22,-3.57,2.09],[3.46,-2.91,-1.64]];
  for(const [i,f] of stage.people.entries()){
   const [x,z,yaw]=guests[i];
   f.pose(t,{x,z,yaw,sit:i<4?1:0,look:.13*Math.sin(t*.8+i),hold:i===3?.44:0,gesture:i===6?.16:0,blink:23.57+i*.78,stand:'idle'});
  }
  stage.a.pose(t,{x:n===8?-.91+.42*d:.19,z:n===8?1.67-.61*d:-3.17,yaw:n===8?2.63:3.02,walk:n===8?1:0,travel:.74,hold:.57,look:-.19,faceCue:'relieved',soft:n>=10?.41:0,blink:28.31});
  stage.b.pose(t,{x:1.30,z:-3.24,yaw:2.37,look:n===11?.36:0,nod:-.052,react:n===11?.54*ease(d/.58)*ease((2.8-d)/.73):.15,faceCue:'warm',gesture:n===11?.31*ease((d-.35)/.71):0,blink:29.62});
  if(n===8)aim(-2.05-.42*u,2.29,5.67-.74*u,.93,1.49,-7.24,49,-.005);
  if(n===9)aim(-3.56-.38*u,1.87+.10*u,-4.43,-10.80+.59*u,-5.51,-13.74,48,.008);
  if(n===10)aim(-3.77+.18*u,1.64,.185-.28*u,.93,1.29,-3.81,41,.006);
  if(n===11)aim(.25+.10*u,1.55,-4.03+u*.06,1.25,1.54,-3.20,43,-.006);
  if(n===12)aim(-1.74-.42*u,2.22+.12*u,-.41+.37*u,.15,1.30,-12.08,48,0);
 }
 return {
  drawFrame(frame){
   const t=clamp(frame,0,config.durationInFrames-1)/30;
   const n=Math.max(0,table.findLastIndex(s=>s[0]<=t)),[start,,kind]=table[n];
   const s=world(kind),dt=t-start,u=dt/((table[n+1]?.[0]??config.durationInFrames/30)-start);
   (id==='winter'?winter:warm)(n,t,dt,u,s,kind);gpu.render(s.scene,cam);
   out.imageSmoothingEnabled=true;out.imageSmoothingQuality='medium';out.drawImage(off,0,0,canvas.width,canvas.height);
  },
  dispose(){
   const seen=new Set(),dispose=o=>{if(o&&!seen.has(o)){seen.add(o);o.dispose?.();}};
   for(const s of Object.values(cache))s.scene.traverse(o=>{if(o.isInstancedMesh)dispose(o);dispose(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){dispose(m?.map);dispose(m?.emissiveMap);dispose(m)}});
   gpu.dispose();gpu.forceContextLoss();
  }
 };
}
