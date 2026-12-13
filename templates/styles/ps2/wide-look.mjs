import * as T from 'three';
import {V,box,group,mesh,matte,rand,clamp} from './rig.mjs';

// Purpose-built mid/far architecture. Texture details survive raster size;
// the roof profile, setbacks and side faces remain separate 3D geometry.
const facades=new Map();
function panel(variant,type,side,night){
 const k=[variant,type,side,night].join('/');if(facades.has(k))return facades.get(k);
 const colors=night?['#766270','#826d73','#676a7e','#7f7275','#6b6473']:['#857879','#a38674','#897a78','#939093','#827986'];
 const c=document.createElement('canvas');c.width=64;c.height=128;
 const e=document.createElement('canvas');e.width=c.width;e.height=c.height;
 const b=c.getContext('2d'),glow=e.getContext('2d');
 b.fillStyle=colors[variant%colors.length];b.fillRect(0,0,64,128);
 glow.fillStyle='#000';glow.fillRect(0,0,64,128);
 for(let i=0;i<520;i++){
  const r=rand(i*47+variant*211), x=64*rand(i*81),y=128*rand(i*13+27);
  b.fillStyle=r>.47?'rgba(218,195,173,.11)':'rgba(40,32,49,.15)';b.fillRect(x,y,2+4*r,1+r);
 }
 const nx=side?3:type===1?3:4, floors=type===0?6:type===1?7:8, step=110/floors, bay=56/nx;
 for(let f=0;f<floors;f++){
  const y=9+step*f;
  b.fillStyle='rgba(40,32,42,.40)';b.fillRect(0,Math.round(y-2),64,2);
  b.fillStyle='rgba(225,203,176,.34)';b.fillRect(0,Math.round(y),64,1.5);
  for(let j=0;j<nx;j++){
   const x=4+bay*(j+.5),w=type===2?bay*.71:bay*.58, h=step*.55;
   b.fillStyle='#4a404a';b.fillRect(x-w*.5-1,y+3,w+2,h+2);
   const lit=rand(variant*199+type*41+side*87+f*157+j*13);
   b.fillStyle=lit>.77?(night?'#ba9570':'#9c8173'):lit>.33?'#676371':'#514e59';
   b.fillRect(x-w*.5,y+4,w,h);
   b.fillStyle='rgba(209,193,182,.25)';b.fillRect(x-w*.5,y+4,w,2);
   b.fillStyle='#554c53';b.fillRect(x-.6,y+3,1.2,h+.5);
   if(night&&lit>.78){glow.fillStyle=lit>.91?'#e9b67b':'#a38572';glow.fillRect(x-w*.5+1,y+5,w-2,h-1);glow.fillStyle='#130d14';glow.fillRect(x-.6,y+5,1.2,h-1);}
   if(type===0 && (f+j+variant)%4===0){
    b.fillStyle='#b3a095';b.fillRect(x-w*.73,y+h+5,w*1.46,1.8);
    b.fillStyle='#67545b';b.fillRect(x-w*.66,y+h+7,w*1.32,1.7);
   }
  }
 }
 b.fillStyle='rgba(48,37,55,.52)';b.fillRect(0,121,64,7);b.fillRect(0,0,64,4);
 b.fillStyle='rgba(203,176,151,.33)';b.fillRect(1,6,2,116);b.fillRect(61,6,2,116);
 if(type===1){b.fillStyle='rgba(190,176,176,.36)';b.fillRect(12,4,3,118);b.fillRect(49,4,3,118);}
 const tex=a=>{const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=2;return t};
 const m=new T.MeshLambertMaterial({map:tex(c),...(night?{emissive:0xd4ae92,emissiveIntensity:.51,emissiveMap:tex(e)}:{})});
 facades.set(k,m);return m;
}
const roof=[0x544b55,0x6e6064,0x635966].map(x=>matte(x));
const trim=[0x988277,0x9d8a83,0x827782].map(x=>matte(x));
export function skylineBuilding(parent,{x,y,z,w,h,d,seed=0,night=false,far=false,turn=0}){
 const g=group(parent,x,y,z);g.rotation.y=turn;
 const type=Math.floor(rand(seed*6+5)*3),v=Math.floor(rand(seed*19+11)*15);
 const body=panel(v,type,0,night),wing=panel(v,type,1,night), edge=trim[type], cap=roof[type];
 const block=[wing,wing,cap,cap,body,body];
 const hh=h*(type===1?.80:type===2?.91:1);
 box(g,block,0,hh*.5,0,w,hh,d);
 box(g,edge,0,hh-.12,0,w+.11,.20,d+.09);
 if(type===1){
  box(g,block,-w*.08,hh+(h-hh)*.50,-d*.075,w*.65,h-hh,d*.72);
  box(g,edge,-w*.08,h-.09,-d*.075,w*.69,.19,d*.76);
  box(g,cap,-w*.15,h+.18,-d*.16,w*.25,.37,d*.36);
 }else if(type===2){
  box(g,block,w*.15,hh+(h-hh)*.5,-d*.16,w*.66,h-hh,d*.62);
  box(g,cap,-w*.31,hh+.46,-d*.22,w*.13,.95,d*.17);
 }else{
  const pent=box(g,cap,-.11*w,h+.29,-d*.17,w*.42,.59,d*.47);pent.rotation.y=.025;
  box(g,edge,.21*w,h+.36,d*.13,w*.15,.72,d*.18);
 }
 if(!far){
  for(const s of [-1,1])box(g,edge,s*w*.47,hh*.5,d*.5+.03,.095,hh,.075);
  for(const f of [.27,.59,.83])box(g,edge,0,hh*f,d*.5+.04,w+.025,.052,.105);
  if(type===2){box(g,cap,-w*.26,hh+1.01,-d*.15,.041,1.60,.041);box(g,cap,-w*.26,hh+1.53,-d*.15,.57,.040,.044);}
 }
 return g;
}

export function atmosphericSky(scene,{zenith,horizon,under,direction,glow=0,disc=0,cloud=.20,skyRise=.61}){
 const mat=new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new T.Color(zenith)},base:{value:new T.Color(horizon)},under:{value:new T.Color(under)},sun:{value:direction.clone().normalize()},air:{value:glow},disc:{value:disc},cloud:{value:cloud},rise:{value:skyRise}},
  vertexShader:[
   'varying vec3 dir;',
   'void main(){dir=position; vec4 view=viewMatrix*vec4(position,0.); gl_Position=projectionMatrix*vec4(view.xyz,1.);}'
  ].join('\n'),
  fragmentShader:[
   'varying vec3 dir; uniform vec3 top,base,under,sun; uniform float air,disc,cloud,rise;',
   'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
   'float noise(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);}',
   'void main(){vec3 q=normalize(dir); float h=q.y;',
   '  vec3 c=mix(base,top,smoothstep(-.045,rise,h)); c=mix(c,under,smoothstep(-.005,.51,-h));',
   '  float a=max(dot(q,sun),0.); float width=1.-a;',
   '  float airlight=(exp(-width*20.)*.088+exp(-width*272.)*.25+exp(-width*1450.)*.28)*air;',
   '  c+=vec3(1.,.50,.22)*airlight*smoothstep(-.21,.03,h);',
   '  vec2 p=vec2(atan(q.x,-q.z)*4.3,h*43.);',
   '  float layers=noise(p+vec2(12.,21.))*.66+noise(p*2.19+9.)*.23+noise(p*4.3+7.)*.11;',
   '  float band=smoothstep(-.04,.078,h)*(1.-smoothstep(.35,.59,h));',
   '  float density=smoothstep(.43,.72,layers)*band*cloud;',
   '  vec3 tint=mix(top*.63,vec3(.75,.31,.21),pow(a,24.)*.54);',
   '  c=mix(c,tint,density*.65); c+=vec3(.95,.45,.19)*density*exp(-width*65.)*.25*air;',
   '  float mutedCore=exp(-width*4600.)*.32+(1.-smoothstep(.000022,.000080,width))*.38;',
   '  c+=vec3(1.,.74,.44)*disc*mutedCore*(1.-density*.38);',
   '  gl_FragColor=vec4(c,1.);',
   '  #include <tonemapping_fragment>',
   '  #include <colorspace_fragment>',
   '}'
  ].join('\n')
 });
 const o=mesh(scene,new T.SphereGeometry(142,24,16),mat,0,0,0);
 o.renderOrder=-100;o.frustumCulled=false;
 return o;
}

