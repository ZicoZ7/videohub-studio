import * as T from 'three';
import {V,group,matte,unlit,mesh,box,oval,tube,painted,contact,rand,mix} from './rig.mjs';
import {atmosphericSky,skylineBuilding} from './wide-look.mjs';
const stone=matte(0xffffff,painted('#6d6762','stone',9));
const brick=matte(0xffffff,painted('#82574b','brick',8));
const pale=matte(0xffffff,painted('#a18e76','stone',7));
const steel=matte(0x343d4a), frame=matte(0x252934), dark=matte(0x212937);
const red=matte(0x813844), gold=matte(0xe8ad57), milk=unlit(0xffcb84), cyan=unlit(0x68bed2);
const amber=[0xffb66e,0xffcd8c,0xbb937e,0x75a7bd,0x33364c].map(unlit);
const façade=[stone,brick,pale,matte(0x687378),matte(0x535974)];
const barGeo=new T.CylinderGeometry(1,1,1,6);
export function bar(p,m,a,b,r=.018){const d=b.clone().sub(a);const o=mesh(p,barGeo,m,0,0,0);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());o.scale.set(r,d.length(),r);return o}
export function lettering(p,label,x,y,z,w,h,bg='#332444',fg='#ffd28a',rim='#7a6a77'){
 const a=document.createElement('canvas');a.width=256;a.height=64;
 const b=a.getContext('2d');b.fillStyle=bg;b.fillRect(0,0,256,64);b.strokeStyle=rim;b.lineWidth=2;b.strokeRect(3,3,250,58);b.fillStyle=fg;b.font='bold 27px Arial';b.textAlign='center';b.textBaseline='middle';b.fillText(label,128,33,236);
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}),x,y,z);
}
function sky(p,top,bottom){
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color(top)},base:{value:new T.Color(bottom)}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform vec3 top,base;void main(){vec3 v=normalize(d);float y=pow(clamp((v.y+.07)*2.8,0.,1.),.58);gl_FragColor=vec4(mix(base,top,y),1.);\n #include <colorspace_fragment>\n}'});
 const globe=mesh(p,new T.SphereGeometry(145,20,16),mat,0,0,0);globe.renderOrder=-20;
}
export function view(kind){
 const s=new T.Scene();const table={street:[0x252747,0x686582,0x3b3e61,12,78,0xa4b3dc,0x5c443e,1.50,0xffbf93,1.71,-4,7,2],tram:[0x36425d,0x99817d,0x43536d,13,48,0xbdc9db,0x675345,1.67,0xffdbac,1.67,-5,5,3],hill:[0xb57985,0xeda574,0xa99a9f,13,122,0xe1c9c5,0x816b5b,1.38,0xffc884,3.16,-.41,.204,-.90]};
 const [top,low,fog,n,f,hemi,gr,amb,key,intensity,x,y,z]=table[kind];
 const flush=kind==='hill';
 const dir=V(x,y,z).normalize();
 if(flush)atmosphericSky(s,{zenith:top,horizon:low,under:0x8c7383,direction:dir,glow:1.06,disc:.79,cloud:.34,skyRise:.50});
 else sky(s,top,low);
 s.fog=new T.Fog(fog,n,f);s.add(new T.HemisphereLight(hemi,gr,amb));
 const a=new T.DirectionalLight(key,intensity);a.position.set(x,y,z);s.add(a);
 if(flush){
  a.position.copy(dir).multiplyScalar(25);a.castShadow=true;
  const bounce=new T.DirectionalLight(0xe7d7cc,.57);bounce.position.set(2,3,5);s.add(bounce);
  const sh=a.shadow,c=sh.camera;
  sh.mapSize.set(1024,1024);sh.intensity=.79;sh.bias=-.00018;sh.normalBias=.018;sh.radius=2.0;
  c.left=-8;c.right=8;c.top=8;c.bottom=-8;c.near=.5;c.far=47;c.updateProjectionMatrix();
 }
 return s;
}
function ground(p,color,kind,x,y,z,w,d,rx=5,ry=12){
 const map=painted(color,kind,24);map.repeat.set(rx,ry);
 const g=mesh(p,new T.PlaneGeometry(w,d),matte(0xffffff,map),x,y,z);g.rotation.x=-Math.PI/2;return g;
}
function halo(p,x,y,z,w,h,color){
 const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,2,32,32,31);
 g.addColorStop(0,color+'95');g.addColorStop(.24,color+'62');g.addColorStop(.7,color+'20');g.addColorStop(1,color+'00');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);
}
function block(p,x,z,w,h,d,style=0,facing=0,baseY=0){
 const g=group(p,x,baseY,z);g.rotation.y=facing;const m=façade[style%façade.length];
 box(g,m,0,h/2,0,w,h,d);
 box(g,pale,0,.22,d/2+.028,w,.44,.09);
 box(g,stone,0,h-.11,d/2+.10,w+.15,.21,.20);
 box(g,steel,w*.28,h+.21,-d*.12,w*.23,.42,d*.44);
 const floors=Math.max(2,Math.floor(h/1.31)),n=Math.max(2,Math.floor(w/1.05));
 for(let j=1;j<floors;j++){
  const y=j*h/floors+.44;
  box(g,pale,0,y-.47,d/2+.015,w,.055,.065);
  for(let k=0;k<n;k++){
   const xx=(k+.5-n/2)*w/n;
   box(g,frame,xx,y,d/2+.017,.65,.82,.045);
   box(g,amber[Math.floor(rand(j*59+k*13+Math.floor(200+x*13+z*71))*5)],xx,y+.012,d/2+.045,.54,.69,.012);
   box(g,steel,xx,y,d/2+.063,.028,.73,.026);
   box(g,pale,xx,y-.42,d/2+.073,.74,.08,.10);
  }
 }
 for(let j=0;j<Math.max(2,Math.round(w/1.5));j++){
  let xx=-w/2+(j+.5)*(w/Math.max(2,Math.round(w/1.5)));
  box(g,frame,xx,.90,d/2+.02,1.06,1.55,.08);
  box(g,j%2?amber[2]:amber[4],xx,.98,d/2+.07,.93,1.27,.021);
  box(g,steel,xx,.90,d/2+.092,.065,1.54,.018);
 }
 return g;
}
function setPieces(g,w,d,h,kind,seed){
 const z=d/2;
 const plaster=kind===1?matte(0x675551):kind===0?matte(0x85746e):matte(0x63656a);
 const line=matte(0x4b4545), zinc=matte(0x64616b), moss=matte(0x696253), brown=matte(0x745943);
 for(const s of [-1,1]){
  box(g,plaster,s*(w*.5-.086),h*.50,z+.064,.166,h,.14);
  box(g,line,s*(w*.5-.24),.56,z+.108,.09,1.12,.17);
  bar(g,zinc,V(s*(w*.5-.31),.20,z+.14),V(s*(w*.5-.31),h-.10,z+.14),.023);
 }
 if(kind!==2){
  for(let y=1.94;y<h;y+=1.17)box(g,plaster,0,y,z+.077,w,.048,.086);
  for(let bay=0;bay<4;bay++){
   const xx=(bay-1.5)*w/4;
   box(g,plaster,xx,1.07,z+.105,.075,1.8,.17);
  }
 }
 if(h>6.3){
  const x=(rand(seed)-.5)*w*.44;
  box(g,line,x,h+.35,-d*.20,w*.22,.68,d*.26);
  for(let i=0;i<5;i++)box(g,zinc,x,h+.48-i*.06,-d*.054,w*.17,.01,.013);
  bar(g,zinc,V(x,h+.3,-d*.1),V(x+.015,h+1.23,-d*.1),.018);
  bar(g,zinc,V(x-.33,h+.95,-d*.1),V(x+.33,h+.95,-d*.1),.013);
 }
 if(kind===0||kind===1){
  const sign=kind===0?(seed%2?'M. VALE RADIO':'TRADE & REPAIR'):(seed%2?'MORROW CAFE':'LATE GROCER');
  const bg=kind===0?'#383f4c':'#63394a';
  box(g,dark,0,1.98,z+.095,w-.34,.33,.18);
  lettering(g,sign,0,1.98,z+.194,w-.41,.31,bg,'#ddd0a7',kind===1?'#b07567':'#9e9b90');
  for(const k of [-1,1]){
   const xx=k*w*.24;
   box(g,zinc,xx,.96,z+.122,w*.37,1.37,.063);
   box(g,matte(kind===1?0x866039:0x446067),xx,.95,z+.160,w*.35,1.24,.018);
   for(let j=0;j<3;j++){
    box(g,brown,xx,.62+j*.27,z+.18,w*.32,.022,.035);
    for(let i=0;i<6;i++){
     const k=rand(seed+j*31+i*39),c=[0x8f6f60,0xbbb391,0x774f50,0x72775c,0x597179];
     box(g,matte(c[i%5]),xx+(i-2.5)*w*.049,.685+j*.27+k*.026,z+.174,w*.033,.07+k*.08,.025);
    }
   }
   for(const off of [-.176,0,.176])box(g,line,xx+off*w,.967,z+.206,.028,1.28,.025);
   box(g,line,xx,.54,z+.207,w*.35,.042,.024);
  }
  box(g,moss,0,.77,z+.22,.43,1.45,.076);
  box(g,line,0,.82,z+.267,.34,1.27,.021);
  box(g,zinc,.11,.80,z+.288,.045,.09,.028);
 }
}

function curbGround(p,x,z,y=.076){
 const segment=group(p,x,y,z);
 box(segment,steel,0,.19,0,.39,.35,.40);box(segment,matte(0x62666a),0,.52,0,.31,.53,.33);
 box(segment,frame,0,.79,0,.43,.09,.43);
 for(let i=0;i<6;i++)box(segment,frame,0,.34+i*.058,.170,.278,.022,.02);
 return segment;
}
function shellMark(p,text,x,z,rot=0){
 const o=lettering(p,text,x,.014,z,1.08,.33,'#534d4f','#b9ad98','#534d4f');o.rotation.set(-Math.PI/2,0,rot);
}

function neon(g,k,wall){
 const lit=[unlit(0xbf458e),unlit(0x64a2bc),unlit(0xfa9f61)];
 const j=Math.abs(k)%3,x=((k%4)-1.5)*.51,m=lit[j];
 box(g,frame,x,3.23,wall+.23,.278,1.34,.165);
 box(g,m,x,3.23,wall+.32,.039,1.17,.025);
 box(g,m,x+.13,2.71,wall+.32,.254,.031,.025);
 halo(g,x,3.20,wall+.345,.67,1.95,['#b44981','#735daf','#b98855'][j]);
}
function streetLamp(p,x,y,z,lean=1){
 tube(p,steel,x,y+1.75,z,.031,.051,3.5,8);
 bar(p,steel,V(x,y+3.21,z),V(x+lean*.55,y+3.49,z),.028);
 box(p,dark,x+lean*.58,y+3.47,z,.28,.12,.16);
 box(p,milk,x+lean*.58,y+3.4,z,.23,.022,.13);
 halo(p,x+lean*.58,y+3.40,z-.03,1.05,.57,'#ffbe65');
}
// Original period compact sedan. Separate fenders/sills, glazing, lamps and running gear.
export function truck(p,x,y,z,streetCar=false,openSide=false){
 const g=group(p,x,y,z);
 const paint=matte(streetCar?0x465849:0xa5a39a), lower=matte(streetCar?0x354238:0x82847e), bumper=matte(0x30363b),
 metal=matte(0xaaaaa1), rubber=matte(0x25272a), tread=matte(0x353638), glass=matte(0x455056),
 glow=unlit(0xead2a7), redlight=unlit(0xa64835), amber=unlit(0xc68750), paleGray=matte(0xd2c6a8);
 const pane=(pts,mat)=>{
  const geo=new T.BufferGeometry(),indices=[];
  geo.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));
  for(let i=1;i+1<pts.length;i++)indices.push(0,i,i+1);
  geo.setIndex(indices);geo.computeVertexNormals();
  if(mat.side!==T.DoubleSide)mat.side=T.DoubleSide;
  return mesh(g,geo,mat,0,0,0)
 };
 const top=[[-2.06,.692,.69],[-1.94,.785,.78],[-1.60,.811,.818],[-.71,.853,.840],[.80,.837,.833],[1.38,.782,.815],[1.91,.655,.774],[2.03,.580,.699]];
 const width=z=>{const i=top.findIndex(a=>a[0]>=z);if(i<=0)return top[i===0?0:top.length-1].slice(1);const a=top[i-1],b=top[i],u=(z-a[0])/(b[0]-a[0]);return [mix(a[1],b[1],u),mix(a[2],b[2],u)];};
 const axles=[-1.22,1.24], aR=.361, wheelY=.305, archY=.316;
 const zz=[...top.map(k=>k[0]),...(openSide?[-.26,.865]:[]),...axles.flatMap(a=>Array.from({length:11},(_,i)=>a+aR*Math.cos(Math.PI*i/10)))].sort((a,b)=>a-b);
 const base=z=>{
  const dx=Math.min(...axles.map(a=>Math.abs(z-a)));
  if(dx>aR+.0001)return .247;
  return archY+Math.sqrt(Math.max(0,aR*aR-dx*dx));
 };
 for(let i=1;i<zz.length;i++){
  const a=zz[i-1],b=zz[i],[ha,wa]=width(a),[hb,wb]=width(b),ya=base(a),yb=base(b);
  const sa=Math.max(ha-.15,ya+.02),sb=Math.max(hb-.15,yb+.02);
  for(const k of [-1,1]){
   if(openSide&&k===1&&a>=-.261&&b<=.866)continue;
   // The fender face flows into the shoulder and the sill, with an actual opening below it.
   pane([[wa*k,ha-.055,a],[wb*k,hb-.055,b],[(wb+.012)*k,sb,b],[(wa+.012)*k,sa,a]],paint);
   pane([[(wa+.012)*k,sa,a],[(wb+.012)*k,sb,b],[(wb-.027)*k,yb,b],[(wa-.027)*k,ya,a]],lower);
   pane([[(wa-.027)*k,ya,a],[(wb-.027)*k,yb,b],[(wb-.086)*k,yb-.021,b],[(wa-.086)*k,ya-.021,a]],bumper);
   pane([[wa*k,ha-.055,a],[wb*k,hb-.055,b],[(wb-.095)*k,hb,b],[(wa-.095)*k,ha,a]],paint);
  }
  pane([[-wa+.095,ha,a],[openSide&&a>=-.261&&b<=.866?.20:wa-.095,ha,a],[openSide&&a>=-.261&&b<=.866?.20:wb-.095,hb,b],[-wb+.095,hb,b]],paint);
 }
 for(const q of [-1,1]){
   const front=q>0,z=front?2.03:-2.06,[h,w]=width(z);
   pane([[-w+.094,h,z],[w-.094,h,z],[w,h-.055,z],[-w,h-.055,z]],paint);
   box(g,bumper,0,.334,z,2*w,.148,.16);box(g,lower,0,.452,z,2*w-.08,.140,.125);
   const lampY=front?.477:.551;
   for(const side of [-1,1]){
     box(g,bumper,side*.51,lampY,z+q*.06,.335,.115,.06);
     box(g,front?glow:redlight,side*.49,lampY,z+q*.095,.243,.087,.008);
     box(g,amber,side*.642,lampY,z+q*.095,.048,.087,.008);
   }
   box(g,front?rubber:metal,0,lampY,z+q*.069,.55,.083,.035);
   if(front)for(let j=0;j<4;j++)box(g,tread,0,lampY-.030+j*.019,z+q*.092,.48,.006,.008);
   box(g,paleGray,0,.333,z+q*.085,.259,.073,.013);
   for(let i=0;i<6;i++)box(g,rubber,(i-2.5)*.031,.333,z+q*.094,.013,.031,.005);
 }
 const fa=[[-.707,.811,.92],[.707,.811,.92],[.630,1.191,.416],[-.630,1.191,.416]];
 const ba=[[-.719,.827,-1.083],[.719,.827,-1.083],[.629,1.193,-.638],[-.629,1.193,-.638]];
 const recess=(corners,color,border=.064)=>{
  const center=corners.reduce((a,p)=>a.add(V(...p)),V(0,0,0)).multiplyScalar(.25);
  const edge=corners.map(a=>V(...a).lerp(center,border).toArray());
  pane(edge,color);
  for(let i=0;i<4;i++){const j=(i+1)%4;pane([corners[i],corners[j],edge[j],edge[i]],bumper);}
 };
 recess(fa,glass,.075);recess(ba,glass,.082);
 pane([[-.644,1.188,.429],[.644,1.188,.429],[.643,1.188,-.653],[-.643,1.188,-.653]],paint);
 pane([[-.643,1.189,-.651],[.643,1.189,-.651],[.572,1.221,-.559],[-.572,1.221,-.559]],paint);
 pane([[-.643,1.188,.426],[.643,1.188,.426],[.572,1.221,.355],[-.572,1.221,.355]],paint);
 pane([[-.572,1.221,.355],[.572,1.221,.355],[.572,1.221,-.559],[-.572,1.221,-.559]],paint);
 for(const s of [-1,1]){
   recess([[s*.787,.842,.940],[s*.785,.848,-.118],[s*.647,1.183,-.126],[s*.642,1.183,.412]],glass,.086);
   recess([[s*.785,.848,-.148],[s*.766,.826,-1.087],[s*.638,1.183,-.635],[s*.647,1.183,-.151]],glass,.118);
   pane([[s*.707,.811,.92],[s*.630,1.191,.416],[s*.645,1.193,.416],[s*.787,.842,.94]],paint);
   pane([[s*.766,.826,-1.087],[s*.638,1.183,-.635],[s*.628,1.193,-.638],[s*.719,.827,-1.083]],paint);
   pane([[s*.643,1.188,-.653],[s*.643,1.188,.429],[s*.573,1.221,.355],[s*.573,1.221,-.559]],paint);
   if(!(openSide&&s===1))bar(g,bumper,V(s*.828,.789,-.83),V(s*.850,.797,.87),.010);
   bar(g,bumper,V(s*.851,.789,-.127),V(s*.835,.319,-.15),.008);
   bar(g,bumper,V(s*.852,.788,.779),V(s*.839,.327,.857),.007);
   box(g,bumper,s*.853,.744,-.32,.025,.028,.129);box(g,metal,s*.869,.746,-.32,.011,.012,.083);
   box(g,bumper,s*.853,.745,-.83,.023,.022,.103);box(g,metal,s*.869,.745,-.83,.010,.010,.073);
   const mirror=box(g,bumper,s*.867,.842,.689,.169,.080,.118);mirror.rotation.y=-s*.20;
   box(g,glass,s*.879,.843,.633,.129,.054,.008);
   for(const az of axles){
    const rot=group(g,s*.736,wheelY,az);
    const tyre=tube(rot,rubber,0,0,0,.305,.305,.234,22);tyre.rotation.z=Math.PI/2;
    for(const v of [-1,1]){const wall=tube(rot,tread,v*.112,0,0,.291,.305,.034,22);wall.rotation.z=-v*Math.PI/2}
    const wheel=tube(rot,bumper,s*.132,0,0,.201,.201,.016,20);wheel.rotation.z=Math.PI/2;
    const ring=new T.TorusGeometry(.187,.014,5,20);const rr=mesh(rot,ring,metal,s*.145,0,0);rr.rotation.y=Math.PI/2;
    const hub=tube(rot,metal,s*.143,0,0,.074,.074,.021,14);hub.rotation.z=Math.PI/2;
    for(let k=0;k<5;k++){
     const a=k*Math.PI*2/5+.22;
     const spoke=box(rot,metal,s*.15,.119*Math.sin(a),.119*Math.cos(a),.020,.035,.137);spoke.rotation.x=-a;
     const bolt=tube(rot,bumper,s*.157,.045*Math.sin(a),.045*Math.cos(a),.009,.009,.006,7);bolt.rotation.z=Math.PI/2;
    }
    g.userData.wheels??=[];g.userData.wheels.push(rot);
   }
 }
 contact(g,0,.015,0,2.31,4.37);return g;
}

export function street(){
 const p=view('street');
 ground(p,'#3b383e','road',0,0,-24,16,94,7,31);
 ground(p,'#68636a','stone',-8,.075,-24,5,94,3,32);
 ground(p,'#69616b','stone',8,.075,-24,5,94,3,32);
 for(const side of [-1,1]){
  box(p,stone,5.52*side,.055,-26,.15,.12,88);
  for(let j=0;j<11;j++){const z=-j*6.2-2;const g=block(p,side*(9.5+rand(j)*.4),z,6.0,5.1+rand(j*7+side)*10,4.4,(j+(side>0?2:0))%5,-side*Math.PI/2);
   if(j<8&&j%2===0)neon(g,j*17+side,2.27);
   if(j<5)setPieces(g,6.0,4.4,5.1+rand(j*7+side)*10,(j+(side>0?2:0))%3,17+j*3+side);
   if(j<5)streetLamp(p,side*5.83,.08,z+2.1,-side);
   if(j===0||j===2){const aw=box(g,j===0?red:steel,0,2.04,2.53,3.4,.19,1.05);aw.rotation.x=.20;lettering(g,j===0?(side>0?'NIGHT CAFE':'BAY 07'):'REPAIRS',0,2.28,2.44,2.82,.40,j===0?'#55233e':'#283446');}
  }
 }
 for(let j=0;j<26;j++){
  box(p,pale,0,.009,-j*2.7+4,.10,.012,1.02);
  box(p,steel,-1.37,.013,-j*3+4,.052,.014,3.02);
  box(p,steel,1.37,.013,-j*3+4,.052,.014,3.02);
  if(j<13){const z=-j*5+4;bar(p,steel,V(-7,4.78,z),V(7,4.85,z),.011);bar(p,steel,V(-.52,4.78,z),V(-.52,4.78,z-5),.012)}
 }
 const shop=group(p,-4.4,.08,-1.42);shop.rotation.y=.14;
 const plank=matte(0xffffff,painted('#7d5645','wood',52));
 box(shop,stone,0,.52,0,2.38,1.04,1.03);box(shop,plank,0,1.07,0,2.55,.14,1.21);
 for(const s of [-1,1])for(const z of [-.54,.51])box(shop,steel,s*1.16,1.21,z,.08,2.42,.08);
 for(let i=0;i<10;i++){const a=box(shop,i%2?red:pale,-1.14+i*.253,2.33,.125,.245,.075,1.77);a.rotation.x=.069}
 box(shop,steel,0,2.37,.26,2.67,.10,1.64);box(shop,milk,.10,2.265,.28,1.29,.037,.092);
 lettering(shop,'LAST STOP',0,2.55,.52,1.50,.35,'#28333b');
 for(let i=0;i<5;i++){tube(shop,i%2?creamish():gold,-.77+i*.18,1.23,.18,.065,.056,.16,10);tube(shop,pale,-.77+i*.18,1.315,.18,.068,.068,.012,10)}
 const kioskBlue=matte(0x3b5052), kioskBrass=matte(0x9b8564), kioskGlass=matte(0x696056);
 box(shop,kioskBlue,0,.51,-.514,2.40,1.02,.08);box(shop,kioskBlue,0,1.60,-.516,2.40,1.01,.09);
 box(shop,kioskBrass,0,.126,.535,2.27,.081,.046);
 for(let j=0;j<8;j++)box(shop,kioskBlue,-1.09+j*.31,.615,.549,.26,.82,.016);
 for(const s of [-1,1]){
  box(shop,kioskBlue,s*1.15,1.47,-.236,.078,.81,.60);
  box(shop,plank,s*1.13,1.07,.049,.072,.082,.72);
 }
 // The counter serves the shot: stacked cups, a steel kettle, menu and warm back shelf.
 for(let j=0;j<3;j++){
  box(shop,plank,0,1.29+j*.29,-.368,2.14,.042,.26);
  for(let i=0;i<8;i++){
   const h=.076+rand(i*29+j)*.087;
   const m=[kioskBrass,red,creamish(),kioskGlass][(i+j)%4];
   tube(shop,m,-.94+i*.253,1.313+j*.29+h*.5,-.370,.041,.033,h,8);
  }
 }
 const kettle=group(shop,.689,1.22,.285);
 oval(kettle,kioskBrass,0,0,0,.128,.11,.097);
 tube(kettle,steel,0,.092,0,.069,.069,.026,10);
 bar(kettle,steel,V(.08,.008,.01),V(.18,.07,.02),.022);
 lettering(shop,'TEA  /  COFFEE',-.81,1.61,.600,.593,.212,'#3a3e39','#d1b37f','#887862');
 box(shop,brick,.73,1.147,.42,.251,.029,.204);box(shop,pale,.73,1.164,.42,.191,.008,.149);
 const radio=group(shop,-.71,1.196,.15);
 box(radio,kioskBlue,0,0,0,.35,.17,.148);
 for(let i=0;i<6;i++)box(radio,dark,-.11+i*.028,.015,.079,.009,.069,.012);
 oval(radio,kioskBrass,.105,.026,.08,.035,.035,.008,9);
 for(const s of [-1,1]){
  for(let j=0;j<8;j++){
   const z=2.1-j*3.1+rand(j*7)*.35;
   box(p,pale,s*5.493,.114,z,.19,.033,.063);
   if(j%3===0)curbGround(p,s*6.11,z-.23);
  }
 }
 const wetLines=[['#d3954f',-3.66,-1.1,1.44],['#953b67',-5.19,-4.6,.65],['#7871ae',4.38,-9.2,2.5],['#a06e54',4.09,-15.8,2.0]];
 wetLines.forEach(([color,x,z,w],k)=>{
   for(let i=0;i<8;i++){
     const wv=.16+rand(i*19+k*2)*.19;
     const b=halo(p,x+(i-4)*w*.130,.023,z+.24*(i%3),w*wv,3.3+i*.26,color);
     b.rotation.x=-Math.PI/2;b.material.opacity=.38+(i%3)*.14;
   }
 });
 for(let i=0;i<10;i++)box(p,pale,(i-4.5)*.7,.015,-17.2,.36,.013,1.91);
 for(const side of [-1,1])for(let i=0;i<5;i++)box(p,steel,side*(4.66+(.13*i)),.018,-.5-i*.36,.18,.015,.035);
 const van=truck(p,2.16,0,-13.1,true);van.rotation.y=Math.PI;
 const rainGeo=new T.BufferGeometry();const drops=240;const pos=new Float32Array(drops*6);rainGeo.setAttribute('position',new T.BufferAttribute(pos,3));
 const r=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xa2bbda,transparent:true,opacity:.30,depthWrite:false}));r.frustumCulled=false;p.add(r);
 const flare=[halo(p,-3.5,.018,-.68,2.0,7.2,'#e78c56'),halo(p,3,.019,-3.5,2.8,8.8,'#b94495'),halo(p,-4.9,.021,-7.1,1.9,6.5,'#61a1c7')];flare.forEach(a=>a.rotation.x=-Math.PI/2);
 const droplets=new T.Group();p.add(droplets);for(let j=0;j<40;j++){const dx=rand(j*197)*8-4,dz=rand(j*113)*29-20;
 const sp=box(droplets,unlit(j%2?0x755d56:0x515575),dx,.026,dz,.06+rand(j)*.36,.006,.016+rand(j+2)*.09);sp.rotation.y=j*1.44;}
 return {scene:p,shop,van,weather(t){
  for(let j=0;j<drops;j++){const yy=((rand(j*19)*7-t*(4+rand(j*23)*1.0))%7+7)%7;const x=rand(j*12)*17-8.5+(yy-3)*.12;const z=rand(j*51)*29-20;
   pos.set([x,yy,z,x+.028,yy+.16+rand(j*7)*.17,z-.02],j*6);
  }rainGeo.attributes.position.needsUpdate=true;
 }};
}
function creamish(){return matte(0xa98a62)}
export function tram(){
 const p=view('tram'), cab=group(p);
 ground(cab,'#64656a','road',0,0,0,3.0,15,3,12);
 box(cab,matte(0x89847e),0,2.49,0,3.03,.14,15);
 box(cab,steel,0,2.55,-7.45,3.0,5.1,.16);
 const plastic=matte(0xa9a18e), fabric=matte(0xffffff,painted('#5e5268','cloth',48));
 for(const s of [-1,1]){
  box(cab,plastic,s*1.5,.43,0,.11,.88,15);
  box(cab,plastic,s*1.5,2.33,0,.12,.35,15);
  for(let i=0;i<7;i++){
   const z=6-i*2;
   box(cab,frame,s*1.48,1.63,z,.14,1.41,.08);
   bar(cab,steel,V(s*.96,0,z+.21),V(s*.96,2.43,z+.21),.021);

  }
 }
 for(let j=0;j<7;j++){
  const z=5.8-j*2;
  box(cab,steel,0,2.40,z,.51,.073,1.05);box(cab,milk,0,2.35,z,.40,.024,.92);
  bar(cab,steel,V(-.82,2.25,z),V(.82,2.25,z),.025);
  for(const s of [-1,1]){const x=s*.68;for(const[a,b]of[[[x-.1,2.07,z],[x+.10,2.07,z]],[[x-.10,2.07,z],[x,2.24,z]],[[x+.10,2.07,z],[x,2.24,z]]])bar(cab,pale,V(...a),V(...b),.014);}
 }
 const gasket=matte(0x373335), creamRoof=matte(0xb3a896), chrome=matte(0x928a76);
 const glassTint=new T.MeshBasicMaterial({color:0x61728b,opacity:.095,transparent:true,side:T.DoubleSide,depthWrite:false});
 for(const s of [-1,1]){
  box(cab,chrome,s*1.437,.944,0,.064,.086,14.86);
  box(cab,gasket,s*1.421,1.020,0,.074,.126,14.86);
  box(cab,gasket,s*1.421,2.020,0,.086,.119,14.86);
  box(cab,dark,s*1.32,.093,0,.094,.12,14.85);
  box(cab,creamRoof,s*1.147,2.367,0,.45,.068,14.85);
  box(cab,gasket,s*.66,.017,0,.026,.019,14.80);
  bar(cab,chrome,V(s*.88,2.228,7.3),V(s*.88,2.228,-7.33),.026);
  for(let j=0;j<7;j++){
   const z=5.0-j*2;
   const glass=mesh(cab,new T.PlaneGeometry(1.88,.955),glassTint,s*1.45,1.53,z);glass.rotation.y=s*Math.PI/2;
   box(cab,gasket,s*1.424,1.545,z-1,.084,1.16,.110);
   for(const z0 of [z-.8,z+.75])box(cab,chrome,s*1.445,1.53,z0,.051,1.054,.068);
   const pass=Math.abs(j-3)%3!==2;
   if(pass){
    const q=group(cab,s*1.158,0,z+.04);
    box(q,chrome,0,.179,0,.35,.34,1.17);
    box(q,fabric,0,.445,0,.57,.195,1.26);
    const back=box(q,fabric,s*.214,.708,0,.151,.50,1.26);back.rotation.z=s*-.15;
    for(const w of [-1,1]){
      box(q,chrome,-s*.228,.590,w*.59,.074,.34,.048);
      box(q,gasket,-s*.133,.728,w*.59,.267,.051,.082);
    }
   }else{
    box(cab,creamRoof,s*1.411,.524,z,.086,.84,1.79);
    box(cab,gasket,s*1.364,.530,z,.020,.74,.038);
    box(cab,chrome,s*1.349,1.11,z+.137,.065,.097,.056);
    box(cab,red,s*1.310,1.119,z+.137,.039,.044,.040);
    if(j===2||j===5){
     const a=lettering(cab,'EXIT',s*1.347,2.101,z,.261,.108,'#39332f','#d2bb81');a.rotation.y=-s*Math.PI/2;
    }
   }
   box(cab,gasket,s*.277,2.407,z,.274,.028,1.82);
   for(let k=0;k<9;k++)box(cab,chrome,s*.277,2.389,z-.63+k*.158,.240,.014,.017);
  }
 }
 for(let i=0;i<10;i++)box(cab,gasket,0,.012,6.4-i*1.38,2.56,.010,.014);
 box(cab,chrome,0,1.11,-7.345,1.62,2.17,.085);box(cab,gasket,0,1.131,-7.28,1.43,2.034,.065);
 box(cab,glassTint,0,1.572,-7.235,.83,.654,.057);
 const endRack=group(cab,0,0,-7.245);
 for(let k=0;k<8;k++)box(endRack,chrome,-.486+k*.139,.265,0,.063,.025,.02);
 for(let j=0;j<6;j++){const light=new T.PointLight(j%2?0xffe3b6:0xffd391,1.95,5.4,1.45);light.position.set(0,2.20,6.02-j*2.42);cab.add(light);}

 lettering(cab,'NIGHT SERVICE',0,2.05,-7.34,1.06,.25,'#282830','#ffbf73');
 const outer=group(p);
 for(const s of [-1,1]){
  for(let j=-4;j<11;j++){const h=5+rand(j*38+s)*9;const g=block(outer,7.4*s,j*7,6.9,h,4.2,(j+13)%5,-s*Math.PI/2);if(j>=-3 && j<=4){setPieces(g,6.9,4.2,h,((j+8)%2),j+51); neon(g,j*31+s,2.12);}}
  ground(p,'#45424d','road',5*s,-.03,0,7,65,4,25);
 }
 return {scene:p,outer};
}
function tree(p,x,y,z,s){
 const g=group(p,x,y,z);g.scale.setScalar(s);const bark=matte(0x5d4c3e), leaf=[0x49605a,0x50665a,0x66715b].map(c=>new T.MeshLambertMaterial({color:c,flatShading:true}));
 tube(g,bark,0,.92,0,.058,.125,1.85,7);
 for(let i=0;i<6;i++){const a=i*Math.PI*2/6;const q=V(Math.sin(a)*.64,1.4+rand(i*33)*.57,Math.cos(a)*.45);
 bar(g,bark,V(0,1,0),q,.053);
 const o=mesh(g,new T.IcosahedronGeometry(1,1),leaf[i%3],q.x,q.y+.28,q.z);o.scale.set(.57,.64,.53);}
}
export function hill(){
 const p=view('hill');
 ground(p,'#88766a','stone',0,0,1,28,34,12,12).receiveShadow=true;
 const parapet=group(p,0,0,-5);
 box(parapet,stone,0,.38,0,20,.76,.31);box(parapet,pale,0,.78,0,20,.105,.46);
 for(let i=0;i<9;i++){
  const x=-8.4+i*2.1;box(parapet,stone,x,.88,0,.14,.22,.15);
  if(i<8)bar(parapet,steel,V(x,1.03,0),V(x+2.1,1.03,0),.026);
 }
 for(let j=0;j<2;j++)for(let i=0;i<13;i++){const x=i*3.6-23,z=-13-j*8.3;block(p,x,z,2.55+rand(i+j*95)*1.3,2.5+rand(i*38+j*91)*5.1,4.0,(i+j)%5,.09*Math.sin(i),-6.5-j*.34);}
 for(const i of [0,1,6,7])tree(p,-11+i*2.9,0,-4.28,.68+rand(i*9)*.25);
 const shelter=group(p,3.1,0,-1.65);for(const x of [-1.23,1.23])for(const z of [-.62,.38])box(shelter,steel,x,1.21,z,.068,2.42,.068);
 box(shelter,steel,0,2.46,-.14,2.74,.125,1.25);
 box(shelter,milk,.08,2.372,-.12,1.5,.027,.084);
 box(shelter,brick,0,.43,-.39,2.17,.089,.46);for(const x of [-.76,.76])box(shelter,steel,x,.22,-.39,.08,.45,.33);
 lettering(shelter,'RIDGE TERMINAL',0,2.15,-.69,2.15,.36,'#3a4146','#fee3a2');
 // Parking bay, stepped overlook and inhabited stop. Foreground, drop, city and ridge stay distinct.
 ground(p,'#646166','road',-3.4,.021,1.1,7.8,6.6,6,8).receiveShadow=true;
 box(p,pale,-3.36,.052,-2.22,7.94,.102,.172);
 box(p,pale,.50,.052,1.17,.164,.102,6.82);
 for(let j=0;j<4;j++)box(p,steel,-.38,.064,.019+j*.41,.27,.019,.175);
 shellMark(p,'P  04',-4.31,1.60);
 shellMark(p,'P  05',-2.20,1.60);
 const fixtures=[];
 for(const x of [-6.11,-.14,5.4]){
  const y=.01,z=-4.51;
  const pole=group(p,x,y,z);fixtures.push(pole);
  tube(pole,steel,0,1.89,0,.042,.068,3.78,10);
  tube(pole,steel,0,.27,0,.090,.101,.55,10);
  for(const s of [-1,1]){
   bar(pole,steel,V(0,3.63,0),V(s*.49,3.69,0),.023);
   box(pole,steel,s*.52,3.69,0,.310,.099,.196);
   box(pole,milk,s*.52,3.631,0,.253,.021,.149);
  }
  contact(p,x,.024,z,1.44,1.11);
 }
 const glassShelter=new T.MeshBasicMaterial({color:0x79818a,opacity:.18,transparent:true,depthWrite:false,side:T.DoubleSide});
 for(const x of [-.811,0,.811]){
  box(shelter,steel,x,1.29,-.570,.049,1.89,.050);
  const pn=mesh(shelter,new T.PlaneGeometry(.76,1.71),glassShelter,x,1.28,-.579);pn.renderOrder=3;
 }
 const timeTable=lettering(shelter,'6   /   9   /   N2',.83,1.538,-.540,.49,.17,'#4b493d','#e7ca97');timeTable.scale.set(1,1.6,1);
 box(shelter,frame,-.823,.56,-.39,.057,.17,.434);
 box(shelter,frame,.823,.56,-.39,.057,.17,.434);
 box(shelter,pale,0,.712,-.536,2.13,.126,.064);
 for(const x of [-.91,-.74,.74,.91])bolted(x);
 function bolted(x){box(shelter,steel,x,.084,-.39,.098,.028,.135)}
 curbGround(p,4.70,-1.22,0);curbGround(p,5.28,-1.20,0);
 const ticket=group(p,1.376,0,-2.13);
 box(ticket,steel,0,.129,0,.49,.25,.43);
 box(ticket,matte(0x576e72),0,.81,0,.44,1.35,.319);
 box(ticket,frame,0,1.125,.163,.375,.47,.049);
 box(ticket,unlit(0x91a4a1),-.025,1.239,.193,.215,.133,.013);
 box(ticket,stone,.117,1.055,.195,.062,.093,.013);
 box(ticket,frame,0,.695,.166,.31,.121,.026);
 for(let i=0;i<3;i++)box(ticket,red,-.056+i*.053,1.056,.197,.032,.035,.018);
 lettering(ticket,'TICKETS',0,1.462,.17,.355,.12,'#393d3e','#dcb580');
 // Follow the grade: roof blocks sit on terraced land separated by streets.
 const slopes=[-6.55,-7.10,-7.68,-8.21], depths=[-26,-39,-55,-74];
 const base=matte(0x74656e), verge=matte(0x928484);
 for(let row=0;row<4;row++){
  const y=slopes[row],zz=depths[row];
  box(p,base,0,y-.51,zz,112,1.0,row>1?15:12);
  box(p,verge,0,y-.030,zz+3.19,112,.05,1.56);
  for(let j=0;j<21;j++){
   if((j+row*2)%9===3)continue;
   const seed=row*83+j*15;
   const x=j*5.32-52+(row%2)*1.65,z=zz+(rand(seed)-.5)*4.4;
   const h=4.7+rand(seed+8)*(row>1?15.9:8.2),w=2.7+rand(seed+42)*2.1;
   skylineBuilding(p,{x,y,z,w,h,d:3.4+rand(seed+71)*1.48,seed,far:row>1,turn:.08*Math.sin(j*.49+row)});
  }
 }
 for(let i=0;i<3;i++){
  const x=-10+i*8,z=-23-i*7,h=3.78+rand(i*8)*3.7;
  bar(p,steel,V(x,-1,z),V(x,h,z),.030);
  bar(p,steel,V(x-.34,h-.48,z),V(x+.34,h-.48,z),.021);
 }

 const car=truck(p,-3.1,0,-.9);car.rotation.y=-1.10;
 for(let i=0;i<5;i++)box(p,pale,-4.8-i*.85,.01,1.7,.032,.012,2.10);
 return {scene:p,shelter,car,fixtures};
}
