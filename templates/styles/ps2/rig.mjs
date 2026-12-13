import * as T from 'three';
import {portraits} from './portrait-parts.mjs';
import {handParts} from './hand-parts.mjs';
const TAU=Math.PI*2;
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
export const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
export const mix=(a,b,t)=>a+(b-a)*t;
export const rand=i=>{const n=Math.sin(i*94.473+13.7)*43758.5453;return n-Math.floor(n)};
export function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
export const matte=(color,map)=>new T.MeshLambertMaterial({color,map:map??null});
export const unlit=color=>new T.MeshBasicMaterial({color});
const cubes=new T.BoxGeometry();
export function mesh(p,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o}
export function box(p,m,x,y,z,w,h,d){const a=mesh(p,cubes,m,x,y,z);a.scale.set(w,h,d);return a}
export function oval(p,m,x,y,z,w,h,d,seg=12){const a=mesh(p,new T.SphereGeometry(1,seg,8),m,x,y,z);a.scale.set(w,h,d);return a}
export function tube(p,m,x,y,z,top,bottom,h,sides=10){return mesh(p,new T.CylinderGeometry(top,bottom,h,sides),m,x,y,z)}
export function rings(spec,n=12){const v=[],idx=[],u=[];for(let j=0;j<spec.length;j++){const [y,rx,rz,b=0]=spec[j];for(let i=0;i<=n;i++){const a=TAU*i/n;v.push(Math.sin(a)*rx,y,Math.cos(a)*rz+b);u.push(i/n,j/(spec.length-1));if(j&&i){const k=j*(n+1)+i;idx.push(k,k-1,k-n-2,k,k-n-2,k-n-1)}}}const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setAttribute('uv',new T.Float32BufferAttribute(u,2));b.setIndex(idx);b.computeVertexNormals();const a=b.attributes.normal;for(let j=0;j<spec.length;j++){const i=j*(n+1),k=i+n;const v=V(a.getX(i)+a.getX(k),a.getY(i)+a.getY(k),a.getZ(i)+a.getZ(k)).normalize();a.setXYZ(i,v.x,v.y,v.z);a.setXYZ(k,v.x,v.y,v.z);}return b}
export function painted(base,kind,seed=0,size=96){
 const can=document.createElement('canvas');can.width=can.height=size;const g=can.getContext('2d'), step=kind==='cloth'?1:2;
 g.fillStyle=base;g.fillRect(0,0,size,size);
 for(let y=0;y<size;y+=step)for(let x=0;x<size;x+=step){const r=rand(seed+x*11+y*131);g.fillStyle=r>.5?'rgba(247,223,183,'+((r-.5)*(kind==='cloth'?.11:.20))+')':'rgba(7,12,27,'+((.5-r)*(kind==='cloth'?.15:.28))+')';g.fillRect(x,y,step,step)}
 if(kind==='stone'||kind==='brick'){
  for(let j=0;j<6;j++){const y=j*size/6;g.fillStyle='#18171d35';g.fillRect(0,y,size,1);g.fillStyle='#fff1d330';g.fillRect(0,y+1,size,1);for(let k=-1;k<3;k++){let x=(k+(j%2)*.5)*size/2;g.fillStyle='#2b262631';g.fillRect(x,y,1,size/6)}}
 }else if(kind==='road'){for(let i=0;i<220;i++){const r=rand(i*31+seed);g.fillStyle=i%2?'#413d401d':'#d7d0c624';g.fillRect(rand(i+3)*size,rand(i+37)*size,1+r*5,1+r*2)}}
 else if(kind==='wood'){for(let i=0;i<39;i++){g.fillStyle=i%2?'#25151c35':'#f6c08425';g.fillRect(0,rand(i)*size,size,.5+rand(i+2))}}
 else if(kind==='cloth'){for(let x=2;x<size;x+=5){g.fillStyle='#ded4c30d';g.fillRect(x,0,.6,size)}}
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=1;return t;
}
function segment(parent,geo,mat){const a=mesh(parent,geo,mat,0,0,0);return (from,to,width=1)=>{const d=to.clone().sub(from);a.position.copy(from).lerp(to,.5);a.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());a.scale.set(width,d.length(),width);return a}}
function solve(a,b,l1,l2,pole){
 const d=b.clone().sub(a), len=clamp(d.length(),.02,l1+l2-.001), axis=d.normalize();
 let q=(l1*l1+len*len-l2*l2)/(2*len), off=Math.sqrt(Math.max(0,l1*l1-q*q));
 return a.clone().addScaledVector(axis,q).addScaledVector(pole.clone().addScaledVector(axis,-pole.dot(axis)).normalize(),off)
}
const thigh=rings([[-.57,.097,.092],[-.21,.090,.083],[.22,.075,.069],[.58,.065,.062]],11);
const shin=rings([[-.60,.065,.063],[-.27,.067,.064],[.17,.058,.054],[.57,.052,.050]],11);


const shadowCan=()=>{const e=document.createElement('canvas');e.width=e.height=64;const g=e.getContext('2d');const z=g.createRadialGradient(32,32,4,32,32,31);z.addColorStop(0,'#100c14a0');z.addColorStop(.52,'#100c1468');z.addColorStop(1,'#100c1400');g.fillStyle=z;g.fillRect(0,0,64,64);return new T.CanvasTexture(e)};
let shadow;
export function contact(p,x,y,z,w,d){shadow??=shadowCan();const o=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),x,y,z);o.rotation.x=-Math.PI/2;return o}
// Head surfaces use continuous, anatomy-shaped profiles rather than stacked primitives.
const faces=[
 [-.116,.010,.017,-.017,0],[-.100,.047,.046,-.006,0],
 [-.080,.064,.058,-.003,.007],[-.063,.070,.059,0,.009],
 [-.049,.074,.062,0,.009],[-.036,.077,.063,0,.005],
 [-.023,.081,.062,-.001,.025],[-.014,.082,.063,-.002,.034],
 [-.004,.083,.063,-.003,.029],[.006,.083,.062,-.005,.021],
 [.019,.083,.063,-.005,.010],[.030,.081,.066,-.004,.005],
 [.047,.081,.071,-.005,0],[.068,.079,.073,-.005,0],
 [.086,.071,.071,-.009,0],[.105,.052,.055,-.013,0],[.117,.003,.004,-.014,0]
];
function profile(y){
 let i=faces.findIndex(r=>r[0]>=y);if(i<=0)return faces[i===0?0:faces.length-1];
 return faces[i-1].map((v,j)=>mix(v,faces[i][j],(y-faces[i-1][0])/(faces[i][0]-faces[i-1][0])));
}
const gauss=(x,s)=>Math.exp(-x*x/(s*s));
function faceAt(a,y,form=0){
 const [_,w,d,b,n]=profile(y), q=Math.atan2(Math.sin(a),Math.cos(a)), c=Math.cos(a);
 const xx=Math.sin(a)*w*(form===1?1.04:.985);
 const zz=(c>0?Math.pow(c,.52):c)*d+b
   +n*gauss(q,y<-.035?.47:.17)
   +.008*gauss(Math.abs(q)-.65,.33)*gauss(y+.010,.036)
   -.006*gauss(Math.abs(q)-.48,.22)*gauss(y-.013,.012)
   +.005*gauss(Math.abs(q)-.48,.33)*gauss(y-.033,.011);
 return [xx,y*(form===1?.97:1.02),zz];
}
function faceSkin(head,opt){
 const form=opt.swept?1:0, skinColor=new T.Color(opt.skin??0xb68158), n=48;
 const surface=(x,y,z=.001)=>{const w=profile(y)[1]*(form===1?1.04:.985);const p=faceAt(Math.asin(clamp(x/w,-.98,.98)),y,form);p[2]+=z;return p};
 const data=[],colors=[],id=[],uv=[]; 
 for(let j=0;j<faces.length;j++)for(let i=0;i<=n;i++){
   const a=(i/n)*TAU,p=faceAt(a,faces[j][0],form);data.push(...p);uv.push(i/n,j/(faces.length-1));
   const q=Math.abs(Math.atan2(Math.sin(a),Math.cos(a))), y=p[1], v=rand(i% n*5+j*19);
   const beard=opt.swept?.07:.14, tint=1-.14*gauss(q-.52,.26)*gauss(y-.012,.011)-beard*gauss(y+.077,.027)*gauss(q-.42,.84)+.10*gauss(q-.62,.25)*gauss(y+.014,.027);
   colors.push(skinColor.r*(tint+v*.055),skinColor.g*(tint+.03),skinColor.b*(tint+.03));
   if(j&&i){const k=j*(n+1)+i;id.push(k,k-1,k-n-2,k,k-n-2,k-n-1)}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(data,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(id);geo.computeVertexNormals();mesh(head,geo,new T.MeshLambertMaterial({vertexColors:true}),0,0,0);
 function plane(color,points,depth=.0015){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(([x,y])=>surface(x,y,depth)),3));
   const ix=[];for(let i=1;i<points.length-1;i++)ix.push(0,i,i+1);g.setIndex(ix);g.computeVertexNormals();
   return mesh(head,g,new T.MeshLambertMaterial({color,side:T.DoubleSide}),0,0,0);
 }
 const base=new T.Color(opt.hair??0x352b25), layers=[], hairColors=[], hi=[], hn=36;
 for(let j=0;j<7;j++)for(let i=0;i<=hn;i++){
   const a=i/hn*TAU, q=Math.atan2(Math.sin(a),Math.cos(a)), front=Math.max(0,Math.cos(q)), side=Math.abs(q);
   const line=-.069+.133*Math.pow(front,.91)+.011*Math.sin(a*4+.5)
      +.048*gauss(side-1.64,.325)-.009*gauss(q+(form?.4:-.43),.32);
   const f=j/6, yy=mix(line,.154,f), wv=.0039*Math.sin(a*(form?9:7)+f*13);
   const face=faceAt(a,Math.min(.117,yy-.012),form);
   const bulk=j===6?.0005:.016+wv+.007*gauss(q-(form?-.39:.33),.65)*Math.sin(Math.PI*f);
   layers.push(face[0]+Math.sin(a)*bulk,yy,face[2]+Math.cos(a)*bulk);
   const k=.79+ .38*rand(i%hn*71+j*13)+.19*Math.sin(a*5+f*6)**2;
   hairColors.push(base.r*k,base.g*k,base.b*k);
   if(j&&i){const h=j*(hn+1)+i;hi.push(h,h-1,h-hn-2,h,h-hn-2,h-hn-1)}
 }
 const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(layers,3));hg.setAttribute('color',new T.Float32BufferAttribute(hairColors,3));hg.setIndex(hi);hg.computeVertexNormals();mesh(head,hg,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),0,0,0);
 const eyes=[];
 for(const s of [-1,1]){
   const ec=.036*s;
   const ear=oval(head,matte(skinColor.clone().multiplyScalar(.90)),s*.079,-.019,-.011,.012,.027,.015,10);ear.rotation.z=s*-.14;
   const rim=oval(head,matte(skinColor.clone().multiplyScalar(.70)),s*.087,-.019,-.005,.006,.016,.007,8);rim.rotation.z=s*-.14;
   plane(base.clone().multiplyScalar(.77),[[ec-s*.015,.030],[ec-s*.006,.034],[ec+s*.009,.034],[ec+s*.016,.028],[ec+s*.008,.030],[ec-s*.014,.027]]);
   const lids=plane(skinColor.clone().multiplyScalar(.63),[[ec-s*.016,.012],[ec-s*.007,.018],[ec+s*.006,.018],[ec+s*.015,.012],[ec+s*.005,.007],[ec-s*.008,.007]]);
   const scl=plane(0xbdb1a0,[[ec-s*.015,.012],[ec-s*.007,.0158],[ec+s*.005,.0155],[ec+s*.013,.0118],[ec+s*.005,.0090],[ec-s*.007,.0092]],.0020);
   const ec3=surface(ec,.0121,.003), iris=oval(head,matte(opt.swept?0x363d3c:0x40352c),...ec3,.0046,.00425,.0015,10);iris.rotation.y=s*.26;
   const pupil=oval(head,matte(0x161518),ec3[0],ec3[1],ec3[2]+.0013,.0023,.00305,.0009,9);
   plane(skinColor.clone().multiplyScalar(.68),[[s*.008,-.023],[s*.017,-.022],[s*.015,-.027],[s*.009,-.027]],.0015);
   eyes.push({s,lids,scl,iris,pupil,x:ec,z:ec3[2]});
 }
 const lip=plane(skinColor.clone().multiplyScalar(.70),[[-.021,-.051],[-.008,-.047],[.002,-.049],[.009,-.047],[.021,-.050],[.014,-.053],[.002,-.054],[-.015,-.053]]);
 const mouth=plane(0x422d2a,[[-.019,-.0515],[0,-.0525],[.019,-.0515],[.012,-.0565],[-.013,-.0565]],.0025);
 plane(skinColor.clone().multiplyScalar(.88),[[-.013,-.057],[.013,-.057],[.008,-.060],[-.008,-.060]],.0022);
 return {act(b,look,react){
   for(const {s,scl,iris,pupil,x,z} of eyes){
    scl.visible=b<.62;iris.visible=pupil.visible=b<.59;
    const xx=x+.004*look, p=surface(xx,.0121,.003);
    iris.position.x=pupil.position.x=xx;iris.position.z=p[2];pupil.position.z=p[2]+.0013;
   }
   // Small jaw/mouth accents in silent acting, not fabricated lip sync.
   mouth.position.y=-.004*react;mouth.scale.y=1+.14*react;lip.position.y=.003*react;
 }};
}

const castParts=[];
const decode=(s,Type)=>new Type(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
function portrait(head,id){
 let defs=castParts[id];
 if(!defs){
  defs=portraits[id].map(([role,v,n,u,index,pixels,size,alphaTest])=>{
   const a=decode(v,Float32Array),normal=decode(n,Float32Array),g=new T.BufferGeometry(),neck=[];
   if(role==='anatomical body'){
    for(let i=0;i<a.length;i+=3){
     const [x,y,z]=[a[i],a[i+1],a[i+2]];
     const back=1-ease((z-.037)/.045);
     const t=back*ease((-.079-y)/.049);
     const dn=z+.013,clip=Math.min(1,1/Math.hypot(x/.038,dn/.032));
     // Keep the original head and upper neck. Tuck the source shoulder flare
     // into an oval actually inside the garment instead of rotating a chest slice.
     a[i]=mix(x,x*clip,t);
     a[i+2]=mix(z,-.013+dn*clip,t);
     const pin=back*ease((-.078-y)/.055);
     if(pin>.002)neck.push([i,pin]);
     if(t>.17){
      const seam=V(a[i]/.038,0,(a[i+2]+.013)/.032).normalize();
      const norm=V(normal[i],normal[i+1],normal[i+2]).lerp(seam,t*.86).normalize();
      normal.set(norm.toArray(),i);
     }
    }
   }
   g.setAttribute('position',new T.BufferAttribute(a,3));
   g.setAttribute('normal',new T.BufferAttribute(normal,3));
   g.setAttribute('uv',new T.BufferAttribute(decode(u,Float32Array),2));
   g.setIndex(new T.BufferAttribute(decode(index,Uint16Array),1));
   const map=new T.DataTexture(decode(pixels,Uint8Array),size,size);
   map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;
   const m=new T.MeshLambertMaterial({map,color:0xffffff,alphaTest,side:alphaTest?T.DoubleSide:T.FrontSide});
   if(['anatomical body','eyebrow','eyelash'].includes(role)){
    const shapes=Array.from({length:5},()=>new Float32Array(a.length));
    for(let i=0;i<a.length;i+=3){
     const [x,y,z]=[a[i],a[i+1],a[i+2]], ax=Math.abs(x);
     const forward=clamp((z-.047)/.063);
     const eyeY=id===0?.019:.023;
     const cheek=gauss(ax-.040,.021)*gauss(y+.023,.043)*forward;
     const mouth=gauss(y+(id===0?.061:.054),.021)*gauss(ax-.019,.027)*forward;
     const jaw=clamp((-y-.031)/.047)*forward*gauss(x,.060)*clamp((y+.120)/.037);
     const eye=gauss(ax-.037,.025)*gauss(y-eyeY,.015)*forward;
     const brow=gauss(ax-.039,.035)*gauss(y-eyeY-.015,.023)*forward;
     if(role==='anatomical body'){
      shapes[0][i+1]=-.0105*jaw;shapes[0][i+2]=-.0042*jaw;
      shapes[1][i]=Math.sign(x)*.0068*mouth;
      shapes[1][i+1]=.0125*mouth*clamp(ax/.019)+.0032*cheek;
      shapes[1][i+2]=.0045*cheek-.002*mouth;
     }
     if(role==='anatomical body'||role==='eyebrow'){
      shapes[2][i]=-.0058*Math.sign(x)*brow;
      shapes[2][i+1]=-.0068*brow*(.95-ax*4.0);
      shapes[4][i+1]=.0094*brow;
     }
     if(role==='anatomical body'||role==='eyelash'){
      shapes[3][i+1]=-.014*eye*clamp((y-eyeY+.003)/.006)+.0025*eye*clamp((eyeY-y)/.004);
      shapes[3][i+2]=.004*eye;
     }
    }
    g.morphAttributes.position=shapes.map(x=>new T.BufferAttribute(x,3));g.morphTargetsRelative=true;
   }
   return {role,g,m,neck};
  });
  castParts[id]=defs;
 }
 // Counter-rotate the lower neck progressively so it stays fitted to
 // the torso as the head turns. Keep the source facial UVs and morphs intact.
 let seam=null;
 const movable=defs.map(({g,m,neck})=>{
  if(!neck.length)return mesh(head,g,m,0,0,0);
  const local=new T.BufferGeometry().copy(g);
  local.setAttribute('position',g.attributes.position.clone().setUsage(T.DynamicDrawUsage));
  seam={at:local.attributes.position,rest:g.attributes.position.array,neck};
  return mesh(head,local,m,0,0,0);
 }).filter(o=>o.morphTargetInfluences);
 head.scale.set(id===0?1.01:1.025,.983,1);
 const counter=new T.Quaternion(),tmp=V(0,0,0);
 return {anchorNeck(){
  counter.copy(head.quaternion).invert();
  const {at,rest,neck}=seam;
  for(const [i,w] of neck){
   const x=rest[i],y=rest[i+1],z=rest[i+2];
   tmp.set(x,y,z).multiply(head.scale).applyQuaternion(counter).divide(head.scale);
   at.setXYZ(i/3,mix(x,tmp.x,w),mix(y,tmp.y,w),mix(z,tmp.z,w));
  }
  at.needsUpdate=true;
 },act(blink,look,react,cue,soft){
   const expression=cue==='warm'?[.24,.41,.10,.33]:cue==='relieved'?[.19,.52,.02,.14]:
     cue==='alert'?[.39,.04,.08,.76]:cue==='focused'?[.03,.00,.51,.00]:[.17,.03,.08,.04];
   const [a,b,f,c]=expression;
   const vals=[clamp(a*react),clamp(b*(.68+.32*react)+soft*.18),clamp(f+.13*Math.abs(look)),clamp(blink),clamp(c*react)];
   for(const obj of movable)for(const [i,v] of vals.entries())obj.morphTargetInfluences[i]=v;
 }};
}
function continuousSleeve(parent,material,radii=null){
 const sides=10, levels=8, values=new Float32Array(sides*levels*3), v=new T.BufferAttribute(values,3), g=new T.BufferGeometry();
 v.setUsage(T.DynamicDrawUsage);g.setAttribute('position',v);const uv=[],ix=[];
 for(let j=0;j<levels;j++)for(let i=0;i<sides;i++){
  uv.push(i/sides,j/(levels-1));
  if(j){const k=j*sides+i,h=j*sides+(i+1)%sides;ix.push(k,h-sides,h,k,k-sides,h-sides);}
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const o=mesh(parent,g,material,0,0,0);o.frustumCulled=false;
 return (a,k,b)=>{
  const n=k.clone().sub(a).normalize(), w=b.clone().sub(k).normalize(), blend=n.clone().add(w).normalize();
  const p=[a.clone().addScaledVector(n,-.030),a.clone().lerp(k,.08),a.clone().lerp(k,.31),k.clone().addScaledVector(n,-.051),k,k.clone().addScaledVector(w,.051),k.clone().lerp(b,.56),b];
  const rr=radii??[.032,.067,.060,.049,.050,.045,.040,.033], ax=[n,n,n,n,blend,w,w,w];
  p.forEach((q,j)=>{
   const side=(Math.abs(ax[j].z)>.94?V(0,1,0):V(0,0,1)).cross(ax[j]).normalize(), up=side.clone().cross(ax[j]);
   for(let i=0;i<sides;i++){
    const t=i/sides*TAU, v0=q.clone().addScaledVector(side,rr[j]*Math.sin(t)).addScaledVector(up,rr[j]*.91*Math.cos(t));
    v.setXYZ(j*sides+i,v0.x,v0.y,v0.z);
   }
  });
  v.needsUpdate=true;g.computeVertexNormals();
 };
}

const hands=[];
function bareHand(parent,hero,s,base){
 if(hero===undefined){
  oval(parent,base,0,-.032,0,.020,.045,.031,11);
  for(let i=0;i<4;i++){
   const finger=oval(parent,base,-s*.008,-.064-(i===1?.009:0),(1.5-i)*.013,.0082,.027,.0087,9);
   finger.rotation.z=-s*.18;
  }
  oval(parent,base,-s*.010,-.029,.029,.011,.030,.012,9).rotation.x=-.39;
  return base;
 }
 const idx=s>0?1:0,key=hero*2+idx;let a=hands[key];
 if(!a){
  const [v,n,id,col,tone]=handParts[hero][idx];
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(decode(v,Float32Array),3));
  geo.setAttribute('normal',new T.BufferAttribute(decode(n,Int8Array),3,true));
  const raw=decode(col,Uint8Array),linear=Float32Array.from(raw,x=>T.ColorManagement.enabled?(x<10.313?.000303526984*x:Math.pow((x/255+.055)/1.055,2.4)):x/255);
  geo.setAttribute('color',new T.BufferAttribute(linear,3));geo.setIndex(new T.BufferAttribute(decode(id,Uint16Array),1));
  a={geo,mat:new T.MeshLambertMaterial({vertexColors:true}),grip:matte(tone)};
  hands[key]=a;
 }
 mesh(parent,a.geo,a.mat,0,0,0);return a.grip;
}
const gripCenter=V(-.045,-.028,.067);
function fingerCurve(parent,m,points,r){
 const curve=new T.CatmullRomCurve3(points);
 return mesh(parent,new T.TubeGeometry(curve,13,r,7,false),m,0,0,0)
}
function gripHand(parent,m){
 const palm=oval(parent,m,.007,-.020,.025,.025,.042,.028,10);palm.rotation.x=-.46;
 for(let j=0;j<4;j++){
  const y=-.005-j*.015,r=.053-j*.0011;
  const path=Array.from({length:6},(_,i)=>{
   const a=-.91+.33*i;
   return V(gripCenter.x+Math.cos(a)*r,y-.0025*i,gripCenter.z+Math.sin(a)*r);
  });
  fingerCurve(parent,m,path,.0085-j*.00047);
  const e=path.at(-1);oval(parent,m,e.x,e.y,e.z,.008,.008,.009,8);
 }
 const th=[V(-.013,.005,.015),V(-.032,.014,.021),V(-.059,.012,.022),V(-.075,.008,.039)];
 fingerCurve(parent,m,th,.010);const a=th.at(-1);oval(parent,m,a.x,a.y,a.z,.010,.008,.010,8);
}

export function actor(p,opt={}){
 const root=group(p), body=group(root), head=group(body,0,1.596,0), floor=contact(root,0,.008,0,.82,.73);
 const skin=matte(opt.skin??0xb68158), skinDark=matte(opt.shade??0x815039), hair=matte(opt.hair??0x292225);
 const coat=matte(0xffffff,painted(opt.coat??'#354453','cloth',17));
 const pants=matte(0xffffff,painted(opt.pants??'#33333d','cloth',37));
 const dark=matte(0x25252d), trim=matte(opt.trim??0xaaa89d), sole=matte(0xbeb2a2), clothShade=matte(opt.thread??0x555858);
 const torso=mesh(body,rings([[.91,.135,.085],[1.02,.165,.102],[1.22,.169,.107],[1.36,.185,.107],[1.42,.207,.090],[1.465,.172,.075],[opt.tee?1.505:1.515,.066,.051]],16),coat,0,0,0);
 mesh(body,rings([[.771,.102,.068],[.818,.145,.087],[.879,.153,.100],[.940,.149,.089],[.972,.133,.080]],18),pants,0,0,0);
 if(opt.hero===undefined)oval(body,skin,0,1.535,0,.051,.083,.054);
 for(const s of [-1,1]){
  if(!opt.tee){const lapel=box(body,trim,s*.026,1.485,.064,.023,.048,.007);lapel.rotation.set(-.49,0,s*-.39);}
  if(!opt.tee)box(body,clothShade,s*.098,1.237,.102,.085,.004,.005);

 }
 if(!opt.tee)box(body,clothShade,0,1.228,.106,.004,.35,.004);
 if(!opt.tee)for(let i=0;i<4;i++)oval(body,trim,.002,1.131+i*.073,.111,.003,.003,.002,8);
 if(opt.tee){
  const dobby=matte(0x8f968f);
  const rib=matte(new T.Color(opt.coat??'#354453').multiplyScalar(.84));
  mesh(body,rings([[1.490,.080,.063],[1.500,.070,.055],[1.507,.065,.052],[1.511,.061,.050],[1.509,.052,.044]],24),rib,0,0,-.009);
  mesh(body,rings([[.91,.135,.085],[.931,.142,.092],[.944,.145,.092]],16),dobby,0,0,0);
  const patch=box(body,dobby,-.082,1.295,.097,.048,.060,.004);patch.rotation.y=-.34;patch.rotation.z=.025;
 }
 const face=opt.hero===undefined?faceSkin(head,opt):portrait(head,opt.hero);
 const legs=[-1,1].map(s=>{
  const shoe=group(root);const a=oval(shoe,dark,0,.042,.048,.073,.049,.125,10);oval(shoe,sole,0,.016,.055,.076,.015,.133,10);
  box(shoe,trim,0,.064,.072,.067,.007,.035);
  return {s,shoe,leg:continuousSleeve(root,pants,[.057,.092,.086,.063,.061,.061,.055,.048])};
 });
 const arms=[-1,1].map(s=>{
  const palm=group(body),open=group(palm),closed=group(palm);
  const skinTone=bareHand(open,opt.hero,s,skin);if(s<0)closed.scale.x=-1;gripHand(closed,skinTone);
  return {s,palm,open,closed,sleeve:continuousSleeve(body,coat)};
 });
 const cup=group(arms[1].palm,...gripCenter);
 tube(cup,matte(0xa87a53),0,0,0,.049,.037,.118,16);
 tube(cup,trim,0,.059,0,.054,.050,.012,16);
 tube(cup,dark,0,.065,0,.041,.041,.003,16);
 box(cup,trim,0,-.007,.047,.049,.032,.005);
 root.scale.setScalar(opt.size??1);
 const qBody=new T.Quaternion(),qWorld=new T.Quaternion(),wristBasis=new T.Matrix4();
 function pose(time,{x=0,y=0,z=0,yaw=0,walk=0,travel=0,phase=0,look=0,nod=0,hold=0,react=0,blink=1.7,lean=0,sit=0,
   reach=null,leftReach=null,gesture=0,soft=0,offset=0,faceCue='neutral',strideTime=null,stand='relaxed'}={}){
  root.position.set(x,y,z);root.rotation.y=yaw;
  const w=clamp(walk),speed=Math.max(0,travel)/(opt.size??1),hz=.69+.37*Math.min(2,speed),p=(strideTime??time)*hz+phase, angle=TAU*p;
  const steady=(1-w)*(stand==='ready'?.33:stand==='idle'?.17:.85);
  const frac=(p%1+1)%1;
  const hipY=.868+w*(.002+.022*Math.pow(Math.sin(angle),2))-.410*sit;
  const drift=offset+.035*steady*Math.sin(.98*time+phase)+.018*w*Math.cos(angle);
  body.position.set(drift,hipY-.875,0);
  body.rotation.set(.046*w+lean+.116*sit+.014*steady*Math.sin(time*1.15),-.045*w*Math.sin(angle)+.093*gesture,.020*w*Math.cos(angle)+.024*steady*Math.sin(time*.75+phase)-.027*hold+.017*react);
  head.rotation.set(nod+.014*Math.sin(2.0*time+phase)-.071*react,look+.035*react,.051*react-.032*gesture);
  face.anchorNeck?.();
  const b=ease(1-Math.abs(time-blink)/.105);
  face.act(b,look,react,faceCue,soft);
  for(const {s,shoe,leg} of legs){
   const u=((p+(s>0?.5:0))%1+1)%1, contact=.63, swing=clamp((u-contact)/(1-contact));
   const stride=speed/hz, f=u<contact?(contact*.5-u)*stride:(-contact*.5+contact*ease(swing))*stride;
   const lift=u<contact?0:.111*w*Math.pow(Math.sin(Math.PI*swing),1.37);
   const stillZ=steady*(s>0?.076:-.071);
   const foot=V(s*(.102+.018*steady),.002+lift,f*w+stillZ+.371*sit), ank=foot.clone().add(V(0,.071,0));
   const hip=V(drift+s*.082,hipY,0);
   const knee=sit?V(s*.108+drift,.329,.361):solve(hip,ank,.409,.415,V(.040*s,0,1));
   leg(hip,knee,ank);shoe.position.copy(foot);
   shoe.rotation.set(u<contact?0:.089*Math.sin(TAU*swing)*w,s*(.074+.131*steady),0);
  }
  for(const {s,palm,open,closed,sleeve} of [arms[1],arms[0]]){
   const a=V(s*.159,1.432,-.008);
   const swing=w*Math.sin(angle+(s>0?0:Math.PI)), grip=s>0&&hold>.055 && !reach;
   let h=V(s*(.219-.099*hold*(s>0)-.082*sit-.061*gesture*(s<0)),
     1.000+(.166+.103*soft)*hold*(s>0)+.13*react*(s<0)+.180*gesture*(s<0)-.093*sit,
     .020+swing*(.089+.045*speed)+.297*hold*(s>0)+.140*react*(s<0)+.185*gesture*(s<0)+.194*sit);
   const target=s>0?reach:leftReach;
   if(target){root.updateMatrixWorld(true);h=body.worldToLocal(V(...target));}

   const both=s<0&&hold>.47&&soft>.31&&!target;
   const warm=both?ease((soft-.31)/.53):0;
   if(both){const gp=arms[1].palm;h.lerp(gp.position.clone().add(V(gripCenter.x*2,0,0).applyQuaternion(gp.quaternion)),warm);}
   const nearGrip=both&&warm>.89;
   const max=.461,delta=h.clone().sub(a);
   if(delta.length()>max)h=a.clone().addScaledVector(delta.normalize(),max);
   const k=solve(a,h,.226,.244,V(s*.42,-.78,-.52));
   sleeve(a,k,h);palm.position.copy(h);
   if(grip||nearGrip){
    // Upright world cup shares the wrist transform with all four gripping fingers.
    body.getWorldQuaternion(qBody);root.getWorldQuaternion(qWorld);
    palm.quaternion.copy(qBody).invert().multiply(qWorld);
   }else{
    const fore=h.clone().sub(k).normalize(),fingers=fore.clone().lerp(V(-s*.17,-1,.23),.35).normalize();
    // The forearm sets pitch; the actor's lateral axis sets wrist roll.
    // Both palms stay inward at rest and the thumbs lead the swing.
    const up=fingers.negate();
    const side=V(1,0,0).addScaledVector(up,-up.x);
    if(side.lengthSq()<.01)side.copy(V(0,0,1)).addScaledVector(up,-up.z);
    side.normalize();
    const thumb=side.clone().cross(up).normalize();
    palm.quaternion.setFromRotationMatrix(wristBasis.makeBasis(side,up,thumb));
    const openGesture=s<0?Math.max(gesture,react*.45):0;
    palm.rotateY(-s*.48*openGesture);
   }
   open.visible=!(grip||nearGrip);closed.visible=grip||nearGrip;
  }
  cup.visible=hold>.055&&!reach;

  floor.scale.set(1+w*.13,1+w*.08,1);
 }
 return {root,pose,head,cup,grip:arms[1].palm,support:y=>Math.min(...legs.map(o=>o.shoe.position.y))+root.position.y-y};
}

