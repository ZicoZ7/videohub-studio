
import * as T from 'three';
const V=(...p)=>new T.Vector3(...p);
const data={};
const ink={black:'#202023',orange:'#d24b1d',blue:'#254f9d',red:'#a62432','dark-green':'#224635',pink:'#b74068'};
const elements=['male','female'];
await Promise.all(elements.map(async s=>{
 const r=await fetch(new URL('athlete-'+s+'.json',import.meta.url));if(!r.ok)throw Error('Athlete asset '+s+' returned '+r.status());data[s]=await r.json();
}));

function decode(Type,x){const u=Uint8Array.from(atob(x),c=>c.charCodeAt(0));return new Type(u.buffer);}
// The female waist uses one profile on the body and the fitted shell. This
// keeps the band's contact identical while leaving pelvis/hip width alone.
function femaleWaist(x,y,z){
 const q=(v,a,b)=>T.MathUtils.smoothstep(v,a,b);
 const cinch=q(y,.959,1.058)*(1-q(y,1.109,1.239));
 return [x*(1-.118*cinch),y,.023+(z-.023)*(1-.030*cinch)];
}
function gather(a,stylized=false,sex='male'){
 const pos=Float32Array.from(decode(Int16Array,a.p),x=>x/10000), ix=decode(Uint16Array,a.ix), si=decode(Uint8Array,a.i), sw=Float32Array.from(decode(Uint8Array,a.w),x=>x/255);

 if(stylized)for(let j=0;j<pos.length/3;j++){
   let x=pos[j*3],y=pos[j*3+1],z=pos[j*3+2];
   const ax=Math.abs(x), sm=T.MathUtils.smoothstep;
   if(sex==='male'&&ax<.221&&y>1.058&&y<1.509&&z>.026){
     // One uninterrupted ribcage surface; lower pec area has no separate left/right masses.
     const section=[
       [1.058,.126],[1.105,.132],[1.153,.143],[1.202,.145],[1.239,.137],[1.276,.134],
       [1.305,.139],[1.331,.144],[1.362,.148],[1.392,.148],[1.419,.143],[1.441,.134],
       [1.462,.118],[1.487,.088],[1.510,.070]
     ];
     let center=section[0][1];
     for(let i=1;i<section.length;i++)if(y<=section[i][0]){
       const [a,v]=section[i-1],[b,w]=section[i];
       const prev=section[Math.max(0,i-2)],next=section[Math.min(section.length-1,i+1)];
       const h=(y-a)/(b-a), h2=h*h,h3=h2*h;
       const m0=(w-prev[1])/(b-prev[0]),m1=(next[1]-v)/(next[0]-a);
       center=(2*h3-3*h2+1)*v+(h3-2*h2+h)*(b-a)*m0+(-2*h3+3*h2)*w+(h3-h2)*(b-a)*m1;break;
     }
     const fall=1-sm(ax,.149,.218),face=sm(z,.029,.073);
     const range=sm(y,1.058,1.112)*(1-sm(y,1.475,1.509));
     const under=Math.pow(Math.min(1,ax/.22),2.5);

     // The measured press reference uses a broad pectoral plane tapering toward each armpit.
     const a=T.MathUtils.clamp((ax-.012)/.176,0,1);
     const pecLow=1.304+.048*a*a, pecHigh=1.450+.013*a;
     const fan=sm(y,pecLow,pecLow+.031)*(1-sm(y,pecHigh-.033,pecHigh));
     const spread=sm(ax,.010,.047)*(1-sm(ax,.148,.210));
     const pec=.0185*fan*spread;
     const lowerTurn=.0030*Math.exp(-(((y-pecLow+.003)/.0095)**2))*spread;
     const clavicle=.0040*Math.exp(-(((y-(1.457-.025*a))/.012)**2))*spread;
     const stern=.0044*Math.exp(-((x/.019)**2))*sm(y,1.326,1.359)*(1-sm(y,1.417,1.462));
     const belly=sm(y,1.092,1.126)*(1-sm(y,1.262,1.293));
     const medial=Math.exp(-((x/.012)**2)),side=Math.exp(-(((ax-.046)/.044)**4));
     const level=y-.008*Math.pow(Math.min(1,ax/.107),1.5);
     const seams=[1.156,1.204,1.251].reduce((m,y0)=>Math.max(m,Math.exp(-(((level-y0)/.0083)**2))),0);
     const torso=center-.042*under+pec-lowerTurn+clavicle-stern+belly*(side*.0126-side*seams*.0082-medial*.0070);
     pos[j*3+2]=T.MathUtils.lerp(z,torso,Math.min(.995,fall*face*range));
     // Adjust only the outer pectoral slope; sternum and front-facing mass remain unchanged.
     const lateral=sm(ax,.111,.155)*(1-sm(ax,.176,.218));
     const rise=sm(y,1.309,1.352)*(1-sm(y,1.410,1.470));
     const sweep=sm(y,1.270,1.310)*(1-sm(y,1.332,1.380));
     pos[j*3+2]+=face*lateral*(.0102*rise-.0048*sweep);
   }else if(sex==='female'&&ax<.115&&y>1.093&&y<1.244&&z>.036){
     const flank=Math.exp(-(((ax-.048)/.044)**4));
     const fovea=Math.exp(-((x/.012)**2));
     const band=sm(y,1.094,1.134)*(1-sm(y,1.217,1.246));
     pos[j*3+2]+=band*(flank*.009-fovea*.0036);
   }
   if(sex==='female'&&y>.959&&y<1.239){const p=femaleWaist(pos[j*3],y,pos[j*3+2]);pos[j*3]=p[0];pos[j*3+2]=p[2];}
   if(sex==='male'&&y>.982&&y<1.197&&ax<.197){
      const waist=sm(y,.986,1.073)*(1-sm(y,1.093,1.202));
      const flank=sm(ax,.059,.152);
      const round=sm(ax,.090,.157)*sm(Math.abs(z-.035),.032,.087);
      pos[j*3]-=x*waist*(.044+.049*flank+.013*round);
      const z0=pos[j*3+2]-.035;
      const isFront=sm(z0,-.010,.048);
      pos[j*3+2]-=z0*waist*(.066*(1-isFront)+.024*round);
   }
   if(sex==='male'&&y>.601&&y<.972&&ax>.013&&ax<.245){
      const s=Math.sign(x), taper=sm(y,.601,.707)*(1-sm(y,.862,.972));
      const medial=1-sm(ax,.075,.127), lateral=sm(ax,.138,.206);
      pos[j*3]=x+s*taper*(medial*.0158-lateral*.0085);
      const rear=(1-sm(z,-.097,-.044))*sm(y,.763,.834)*(1-sm(y,.891,.972));
      pos[j*3+2]+=rear*.018;
   }
 }

 if(stylized){
   // Local, continuous shoulder blend. This changes vertex weights, not joint transforms or grip targets.
   const local=new Map();
   for(let j=0;j<pos.length/3;j++){
      const x=Math.abs(pos[j*3]),y=pos[j*3+1],z=pos[j*3+2];
      const mask=T.MathUtils.smoothstep(x,.102,.170)*(1-T.MathUtils.smoothstep(x,.224,.301))
       *T.MathUtils.smoothstep(y,1.365,1.481)*(1-T.MathUtils.smoothstep(y,1.555,1.668))
       *(1-T.MathUtils.smoothstep(Math.abs(z),.079,.136));
      if(mask>.021)local.set(j,{mask,edges:new Set()});
   }
   for(let i=0;i<ix.length;i+=3){
     for(let k=0;k<3;k++){const j=ix[i+k],region=local.get(j);if(region){region.edges.add(ix[i+(k+1)%3]);region.edges.add(ix[i+(k+2)%3]);}}
   }
   for(let pass=0;pass<4;pass++){
     const prevW=sw.slice(),prevI=si.slice(),prev=pos.slice();
     for(const [j,{mask,edges}] of local){
       if(!edges.size)continue;
       const m=new Map();
       const sum=(k,f)=>{for(let a=0;a<4;a++){const id=prevI[k*4+a];m.set(id,(m.get(id)||0)+prevW[k*4+a]*f);}};
       const amount=.55*mask;
       sum(j,1-amount);
       const ave=[0,0,0];for(const k of edges){sum(k,amount/edges.size);for(let a=0;a<3;a++)ave[a]+=prev[k*3+a]/edges.size;}
       const weights=[...m].sort((a,b)=>b[1]-a[1]).slice(0,4);while(weights.length<4)weights.push([0,0]);
       const total=weights.reduce((a,b)=>a+b[1],0)||1;
       for(let a=0;a<4;a++){si[j*4+a]=weights[a][0];sw[j*4+a]=weights[a][1]/total;}
       for(let a=0;a<3;a++)pos[j*3+a]=T.MathUtils.lerp(prev[j*3+a],ave[a],mask*.29);
     }
   }
 }
 const g=new T.BufferGeometry();g.setIndex(new T.BufferAttribute(ix,1));g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));g.computeVertexNormals();return g;
}
const base=Object.fromEntries(elements.map(s=>[s,gather(data[s].body,true,s)]));
const tailored=Object.fromEntries(elements.map(s=>{
 const g=gather(data[s].tights),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   if(y>=.702&&y<1.050){
     const frontal=T.MathUtils.smoothstep(z,.042,.088);
     const panel=T.MathUtils.smoothstep(y,.735,.804)*(1-T.MathUtils.smoothstep(y,.895,.956))*(1-T.MathUtils.smoothstep(Math.abs(x),.064,.156))*frontal;
     const nz=T.MathUtils.lerp(z,Math.max(.129,z),panel*.97);
     const eased=(1-T.MathUtils.smoothstep(y,.913,1.042))*.012;
     const close=T.MathUtils.smoothstep(y,.957,1.04),cx=(x*(1+eased*2.2)+Math.sign(x)*eased*.14);
     const backFit= z<-.052?Math.min(.019,(-.052-z)*.29)*T.MathUtils.smoothstep(y,.777,.849)*(1-T.MathUtils.smoothstep(y,.943,1.035)):0;
     const hips=s==='male'?T.MathUtils.smoothstep(y,.703,.779)*(1-T.MathUtils.smoothstep(y,.944,1.022)):0;
     const outside=T.MathUtils.smoothstep(Math.abs(x),.121,.193);
     const inside=1-T.MathUtils.smoothstep(Math.abs(x),.073,.122);
     const medial=s==='male'?T.MathUtils.smoothstep(y,.676,.724)*(1-T.MathUtils.smoothstep(y,.812,.887)):0;
     const rearTrim=(1-T.MathUtils.smoothstep(z,-.104,-.045))*.014*hips;
     const waistFit=s==='male'?T.MathUtils.smoothstep(y,.982,1.074):0;
     p.setXYZ(i,cx*(1-.019*close-.075*waistFit)+Math.sign(x)*(inside*.008*medial-outside*.018*hips),y,nz+(.012-z)*close*.047+backFit+rearTrim+(z<.035?.0025*waistFit:0));
   }
 }
 if(s==='female')for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>.959&&y<1.239)p.setXYZ(i,...femaleWaist(p.getX(i),y,p.getZ(i)));}
 p.needsUpdate=true;g.computeVertexNormals();return [s,g];
}));

function gymJointVolume(shader){
 shader.vertexShader=shader.vertexShader.replace('#include <skinning_pars_vertex>',`#include <skinning_pars_vertex>
#ifdef USE_SKINNING
vec4 gymQuat(mat4 m) {
 float unit=max(length(m[0].xyz),.00001);m[0].xyz/=unit;m[1].xyz/=unit;m[2].xyz/=unit;
 float tr=m[0][0]+m[1][1]+m[2][2];vec4 q;
 if(tr>0.){float s=2.*sqrt(tr+1.);q=vec4((m[1][2]-m[2][1])/s,(m[2][0]-m[0][2])/s,(m[0][1]-m[1][0])/s,.25*s);}
 else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){float s=2.*sqrt(max(.00001,1.+m[0][0]-m[1][1]-m[2][2]));q=vec4(.25*s,(m[1][0]+m[0][1])/s,(m[2][0]+m[0][2])/s,(m[1][2]-m[2][1])/s);}
 else if(m[1][1]>m[2][2]){float s=2.*sqrt(max(.00001,1.+m[1][1]-m[0][0]-m[2][2]));q=vec4((m[1][0]+m[0][1])/s,.25*s,(m[2][1]+m[1][2])/s,(m[2][0]-m[0][2])/s);}
 else {float s=2.*sqrt(max(.00001,1.+m[2][2]-m[0][0]-m[1][1]));q=vec4((m[2][0]+m[0][2])/s,(m[2][1]+m[1][2])/s,.25*s,(m[0][1]-m[1][0])/s);}
 return normalize(q);
}
vec4 gymMul(vec4 a, vec4 b){return vec4(a.w*b.xyz+b.w*a.xyz+cross(a.xyz,b.xyz),a.w*b.w-dot(a.xyz,b.xyz));}
vec3 gymRotate(vec4 r,vec3 p){return p+2.*cross(r.xyz,cross(r.xyz,p)+r.w*p);}
void gymBlend(out vec4 r,out vec4 d,out float scale0){
 mat4 a=getBoneMatrix(skinIndex.x),b=getBoneMatrix(skinIndex.y),c=getBoneMatrix(skinIndex.z),f=getBoneMatrix(skinIndex.w);
 scale0=length(a[0].xyz);
 vec4 qa=gymQuat(a),qb=gymQuat(b),qc=gymQuat(c),qf=gymQuat(f);
 vec4 refq=position.y<1.62?gymQuat(getBoneMatrix(0.0)):qa;
 qa*=dot(refq,qa)<0.?-1.:1.;qb*=dot(refq,qb)<0.?-1.:1.;qc*=dot(refq,qc)<0.?-1.:1.;qf*=dot(refq,qf)<0.?-1.:1.;
 r=qa*skinWeight.x+qb*skinWeight.y+qc*skinWeight.z+qf*skinWeight.w;
 d=.5*(gymMul(vec4(a[3].xyz,0.),qa)*skinWeight.x+gymMul(vec4(b[3].xyz,0.),qb)*skinWeight.y
  +gymMul(vec4(c[3].xyz,0.),qc)*skinWeight.z+gymMul(vec4(f[3].xyz,0.),qf)*skinWeight.w);
 float l=max(length(r),.00001);r/=l;d/=l;
}
float gymJointMask(vec3 p){
 float x=abs(p.x);
 float shoulder=smoothstep(.115,.169,x)*(1.-smoothstep(.245,.315,x))*smoothstep(1.365,1.485,p.y)*(1.-smoothstep(1.61,1.69,p.y));
 float elbow=smoothstep(.179,.23,x)*(1.-smoothstep(.31,.38,x))*smoothstep(1.626,1.707,p.y)*(1.-smoothstep(1.824,1.94,p.y));
 return max(shoulder*.88,elbow*.93);
}
#endif`);
 shader.vertexShader=shader.vertexShader.replace('#include <skinbase_vertex>',`#include <skinbase_vertex>
#ifdef USE_SKINNING
vec4 gymQ,gymD;float gymS;float gymWeight=gymJointMask(position);
if(gymWeight>.0001)gymBlend(gymQ,gymD,gymS);
#endif`);
 shader.vertexShader=shader.vertexShader.replace('#include <skinnormal_vertex>',`
#ifdef USE_SKINNING
vec3 gymOriginalNormal=objectNormal;
 float gymElbowN=smoothstep(1.642,1.727,position.y)*(1.-smoothstep(1.835,1.942,position.y))*smoothstep(.172,.231,abs(position.x));
 float gymAx=sign(position.x)*mix(.205,.308,clamp((position.y-1.48)/.532,0.,1.));
 vec3 gymRadial=normalize(vec3(position.x-gymAx,.0001,position.z));
 gymOriginalNormal=normalize(mix(gymOriginalNormal,gymRadial,gymElbowN*.32));
#endif
#include <skinnormal_vertex>
#ifdef USE_SKINNING
if(gymWeight>.0001){
 vec3 n2=(bindMatrixInverse*vec4(gymRotate(gymQ,(bindMatrix*vec4(gymOriginalNormal,0.)).xyz),0.)).xyz;
 objectNormal=normalize(mix(normalize(objectNormal),normalize(n2),gymWeight));
}
#endif`);
 shader.vertexShader=shader.vertexShader.replace('#include <skinning_vertex>',`
#ifdef USE_SKINNING
vec3 gymOriginalP=transformed;
#endif
#include <skinning_vertex>
#ifdef USE_SKINNING
if(gymWeight>.0001){
 vec3 offset=2.*gymMul(gymD,vec4(-gymQ.xyz,gymQ.w)).xyz;
 vec3 q2=(bindMatrixInverse*vec4(gymRotate(gymQ,(bindMatrix*vec4(gymOriginalP,1.)).xyz*gymS)+offset,1.)).xyz;
 transformed=mix(transformed,q2,gymWeight);
}
#endif`);
}
const jointDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
jointDepth.onBeforeCompile=gymJointVolume;


function athleteMask(m){
 m.stencilWrite=true;m.stencilRef=1;m.stencilFunc=T.AlwaysStencilFunc;
 m.stencilFail=T.KeepStencilOp;m.stencilZFail=T.KeepStencilOp;m.stencilZPass=T.ReplaceStencilOp;
 return m;
}

const inkViewport=new T.Vector2(720,1280), inkRect=new T.Vector4();
const inkDirections=[[1,0],[-1,0],[0,1],[0,-1]];
const inks=inkDirections.map(([x,y])=>{
 const material=new T.MeshBasicMaterial({color:'#302d2b',side:T.FrontSide,toneMapped:false,depthWrite:false,
   stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilFail:T.KeepStencilOp,
   stencilZFail:T.KeepStencilOp,stencilZPass:T.KeepStencilOp,stencilWriteMask:0});
 material.onBeforeCompile=shader=>{
   gymJointVolume(shader);
   shader.uniforms.gymInkViewport={value:inkViewport};
   shader.uniforms.gymInkOffset={value:new T.Vector2(x*1.45,y*1.45)};
   shader.vertexShader='uniform vec2 gymInkViewport;uniform vec2 gymInkOffset;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    gl_Position.xy+=2.*gymInkOffset/gymInkViewport*gl_Position.w;
   `);
 };
 return material;
});
function traceOutside(parent,g,skinnedBody){
 for(const ink of inks){
   const m=skinnedBody?new T.SkinnedMesh(g,ink):new T.Mesh(g,ink);
   m.renderOrder=820;m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;
   m.onBeforeRender=renderer=>{renderer.getCurrentViewport(inkRect);inkViewport.set(Math.max(1,inkRect.z),Math.max(1,inkRect.w));};
   parent.add(m);
   if(skinnedBody)m.bind(parent.skeleton,parent.bindMatrix);
 }
}
const skin=new T.MeshStandardMaterial({color:'#e3e0d8',emissive:'#c0bdb4',emissiveIntensity:.24,roughness:.97,metalness:0});
athleteMask(skin);skin.userData.gymSkin=true;
skin.onBeforeCompile=shader=>{
 gymJointVolume(shader);
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 gymEye=isOrthographic?vec3(0.0,0.0,1.0):normalize(vViewPosition);
   float gymFace=clamp(dot(normalize(normal),gymEye),0.,1.);
   float gymAA=max(fwidth(gymFace),.008);
   float gymEdge=(1.0-smoothstep(.030-gymAA*.22,.078+gymAA*.23,gymFace))*.13;
   outgoingLight=mix(outgoingLight,vec3(.124,.116,.103),gymEdge);
   #include <opaque_fragment>
 `);
};

const eyeMat=new T.MeshStandardMaterial({color:'#8e8b82',roughness:.73});
const texCache={};
function fabric(outfit,plain=false){
 const key=outfit+(plain?':plain':'');if(texCache[key])return texCache[key];
 const c=document.createElement('canvas');c.width=768;c.height=384;const g=c.getContext('2d'),color=ink[outfit]||ink.black;
 g.fillStyle=color;g.fillRect(0,0,768,384);
 let seed=22;const rng=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 for(let i=0;i<22000;i++){const shade=rng()>.48?255:0;g.fillStyle='rgba('+shade+','+shade+','+shade+','+rng()*.10+')';g.fillRect(rng()*768,rng()*384,1+rng()*5,.7+rng()*1.1);}
 g.fillStyle=outfit==='black'?'#111114':'rgba(0,0,0,.24)';g.fillRect(0,0,768,45);
 g.strokeStyle='rgba(255,255,255,.26)';g.lineWidth=1;g.setLineDash([3,3]);
 for(const x of [192,576])for(const shift of [0,5]){g.beginPath();g.moveTo(x+shift,41);g.bezierCurveTo(x+shift+15,160,x+shift-11,270,x+shift+5,375);g.stroke();}
 for(const y of [40,365,372]){g.beginPath();g.moveTo(0,y);g.lineTo(768,y);g.stroke();}
 g.setLineDash([]);g.fillStyle='#f7f4ed';g.font='800 22px Arial';
 
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=4;
 const cloth=new T.MeshStandardMaterial({map:t,roughness:.95,side:T.DoubleSide});cloth.onBeforeCompile=gymJointVolume;return texCache[key]=athleteMask(cloth);
}
const outlineMat=new T.MeshBasicMaterial({color:'#47443f',side:T.BackSide});
outlineMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 studioBindPos;\n'+s.vertexShader;
 s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstudioBindPos=position;transformed+=normal*.0034;');
 s.fragmentShader='varying vec3 studioBindPos;\n'+s.fragmentShader;
 s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(studioBindPos.y>1.405 && abs(studioBindPos.x)<.152)discard;');
};
const trim=athleteMask(new T.MeshStandardMaterial({color:'#2a2928',roughness:.9,side:T.DoubleSide}));
const geomCache={};
function clipShape(original,bottom,upper,isTop,kind='shell'){
 const pos=original.attributes.position,n=original.attributes.normal,si=original.attributes.skinIndex,sw=original.attributes.skinWeight, f=original.index.array;
 const op=[],on=[],oi=[],ow=[],uv=[],rp=[],rn=[],ri=[],rw=[],ru=[];
 function vertex(i){return{p:V().fromBufferAttribute(pos,i),n:V().fromBufferAttribute(n,i),w:[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)].map((j,a)=>[j,sw.array[i*4+a]])};}
 function interpolate(a,b,t){const w={};for(const [k,j] of a.w)w[k]=(w[k]||0)+j*(1-t);for(const [k,j] of b.w)w[k]=(w[k]||0)+j*t;const sorted=Object.entries(w).map(([k,v])=>[+k,v]).sort((a,b)=>b[1]-a[1]).slice(0,4);while(sorted.length<4)sorted.push([0,0]);return{p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize(),w:sorted};}
 function clip(poly,heights,limit,keep){
    const out=[];for(let j=0;j<poly.length;j++){
      const a=poly[j],b=poly[(j+1)%poly.length],ad=(heights(a)-limit)*keep,bd=(heights(b)-limit)*keep;
      if(ad>=0)out.push(a);if((ad<-1e-9&&bd>1e-9)||(ad>1e-9&&bd<-1e-9))out.push(interpolate(a,b,ad/(ad-bd)));
    }return out;
 }
 function push(v,inside=false,rim=false,uShift=0){
   const {p,n,w}=v;const angle=Math.atan2(p.x,p.z)*.5/Math.PI+.5;
   const bottomPin=Math.max(0,1-Math.abs(p.y-bottom)/.018),topPin=Math.max(0,1-Math.abs(p.y-upper)/.036);
   const wrinkle=Math.sin(p.y*77+Math.sin(angle*19)*1.1)*Math.cos(angle*19-p.y*23)*.0019;
   const waistNip=T.MathUtils.smoothstep(p.y,.948,1.029); const outer=isTop?.009:(kind==='band'?.0066:T.MathUtils.lerp(.018-bottomPin*.008+wrinkle,.0031,waistNip));
   const point=p.clone().addScaledVector(n,inside?(kind==='band'?.002:.009):outer);
   if(!isTop&&kind==='shell'){
     const leg=(1-T.MathUtils.smoothstep(p.y,bottom+.017,bottom+.107));
     const ix=1-T.MathUtils.smoothstep(Math.abs(p.x),.094,.157);
     point.x+=Math.sign(p.x)*leg*(ix*.019-(1-ix)*.0028);
   }
   if(!isTop&&kind!=='band'){
     const center=T.MathUtils.smoothstep(p.y,.742,.804)*(1-T.MathUtils.smoothstep(p.y,.915,.979))*(1-T.MathUtils.smoothstep(Math.abs(p.x),.065,.142));
     if(p.z>.070)point.z=T.MathUtils.lerp(point.z,Math.max(point.z,.146),center*.9);
   }
   const sums=w.reduce((s,k)=>s+k[1],0)||1;const bucket=rim?[rp,rn,ri,rw,ru]:[op,on,oi,ow,uv];
   bucket[0].push(...point.toArray());bucket[1].push(...n.toArray());bucket[2].push(...w.map(x=>x[0]));bucket[3].push(...w.map(x=>x[1]/sums));bucket[4].push(angle+uShift,(p.y-bottom)/(upper-bottom));
 }
 for(let k=0;k<f.length;k+=3){
   let a=[vertex(f[k]),vertex(f[k+1]),vertex(f[k+2])];
   if(a.every(x=>x.p.y<bottom)||a.every(x=>x.p.y>upper+.13))continue;
   a=clip(a,v=>v.p.y-(kind==='shell'&&!isTop?.037*(1-T.MathUtils.smoothstep(Math.abs(v.p.x),.023,.112)):0),bottom,1);
   a=clip(a,v=>isTop?v.p.y-.025*T.MathUtils.smoothstep(Math.abs(v.p.z),.043,.112):v.p.y,upper,-1);
   if(isTop)a=clip(a,v=>Math.abs(v.p.x)+.010*T.MathUtils.smoothstep(v.p.y,1.338,1.406),.170,-1);
   if(a.length<3)continue;
   const U=a.map(v=>Math.atan2(v.p.x,v.p.z)*.5/Math.PI+.5);const cross=Math.max(...U)-Math.min(...U)>.5;
   const emit=v=>push(v,false,false,cross&&Math.atan2(v.p.x,v.p.z)<0?1:0);
   for(let j=1;j<a.length-1;j++){emit(a[0]);emit(a[j]);emit(a[j+1]);}
   for(let j=0;j<a.length;j++){
     const h=a[j],l=a[(j+1)%a.length];if(![bottom,upper].some(y=>Math.abs(h.p.y-y)<.00001&&Math.abs(l.p.y-y)<.00001))continue;
     push(h,false,true);push(l,false,true);push(l,true,true);push(h,false,true);push(l,true,true);push(h,true,true);
   }
 }
 const build=(p,n,i,w,u)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(i,4));geo.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));return geo;};
 return [build(op,on,oi,ow,uv),build(rp,rn,ri,rw,ru)];
}
// Bridge the body neck hole on the same skinned mesh. Exact rim vertices are
// retained, so color/lighting and skin weights do not switch at the clavicle.
function weldPressNeck(g){
 const a=g.attributes.position,n=g.attributes.normal,i=g.attributes.skinIndex,w=g.attributes.skinWeight,f=g.index.array;
 const ok=j=>a.getY(j)>1.415&&a.getY(j)<1.70&&Math.abs(a.getX(j))<.15;
 const edges=new Map();
 for(let j=0;j<f.length;j+=3)for(let k=0;k<3;k++){
   const u=f[j+k],v=f[j+(k+1)%3];if(!ok(u)||!ok(v))continue;
   const key=Math.min(u,v)+':'+Math.max(u,v),old=edges.get(key);
   if(old)old[2]++;else edges.set(key,[u,v,1]);
 }
 const next=new Map([...edges.values()].filter(e=>e[2]===1).map(([u,v])=>[u,v]));
 const loop=[];let start=next.keys().next().value,q=start;
 do{
   if(q===undefined||loop.length>next.size)return g;
   loop.push(q);q=next.get(q);
 }while(q!==start);
 if(loop.length!==next.size||loop.length<20)return g;
 const xyz=Array.from(a.array),ids=Array.from(i.array),ws=Array.from(w.array),faces=Array.from(f),edited=new Set(loop);
 const nRings=7, rows=[loop];
 for(let k=1;k<=nRings;k++){
   const t=k/nRings, u=T.MathUtils.smoothstep(t,0,1), row=[];
   for(const p of loop){
     const x=a.getX(p),y=a.getY(p),z=a.getZ(p),angle=Math.atan2(x,z-.006),fa=Math.cos(angle);
     const brimX=.051*Math.sin(angle),brimZ=.009+.050*fa-.014*Math.max(0,fa)**2;
     const highY=1.563-.010*fa;
     const arch=.0044*Math.sin(t*Math.PI)*(1-.45*fa);
     const v=xyz.length/3;xyz.push(T.MathUtils.lerp(x,brimX,u)-arch*Math.sin(angle),
       T.MathUtils.lerp(y,highY,t),T.MathUtils.lerp(z,brimZ,u)-arch*fa);
     const blend=T.MathUtils.smoothstep(t,0,1)*.97+(k===nRings?.03:0);
     const aW=new Map([[1,blend]]);
     for(let s=0;s<4;s++){const id=i.array[p*4+s];aW.set(id,(aW.get(id)||0)+w.array[p*4+s]*(1-blend));}
     const out=[...aW].sort((a,b)=>b[1]-a[1]).slice(0,4);while(out.length<4)out.push([0,0]);
     const sum=out.reduce((s,a)=>s+a[1],0);
     for(const [id,v0] of out){ids.push(id);ws.push(v0/sum);}
     edited.add(v);row.push(v);
   }
   rows.push(row);
 }
 for(let k=0;k<nRings;k++){
   const low=rows[k],high=rows[k+1];
   for(let j=0;j<loop.length;j++){
     const r=(j+1)%loop.length;
     faces.push(low[r],low[j],high[j],low[r],high[j],high[r]);
   }
 }
 const out=new T.BufferGeometry();
 out.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 out.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));out.setAttribute('skinWeight',new T.Float32BufferAttribute(ws,4));
 out.setIndex(faces);out.computeVertexNormals();
 for(let j=0;j<a.count;j++)if(!edited.has(j))out.attributes.normal.setXYZ(j,n.getX(j),n.getY(j),n.getZ(j));
 out.userData.pressNeckWeld=true;
 return out;
}
// Sculpt the rear nape/trapezius transition only. The existing head base,
// front clavicle, and rig targets are unchanged. Material and outline share
// the same geometry, so this does not introduce a collar or an inner rim.
function rearNeckRelief(g){
 const p=g.attributes.position,n=g.attributes.normal,old=n.array.slice(),changed=new Set(),sm=T.MathUtils.smoothstep;
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j), ax=Math.abs(x);
  const rear=1-sm(z,-.060,-.026), low=sm(y,1.397,1.469), high=1-sm(y,1.521,1.557);
  const span=1-sm(ax,.101,.168), nape=rear*low*high*span;
  if(nape<.003)continue;
  const bySide=.52+.48*sm(ax,.025,.079);
  p.setXYZ(j,x*(1-.043*nape),y-.033*nape*bySide,z+.0065*nape);
  changed.add(j);
 }
 if(!changed.size)return g;
 const update=new Set(changed),ii=g.index.array;
 for(let j=0;j<ii.length;j+=3)if(changed.has(ii[j])||changed.has(ii[j+1])||changed.has(ii[j+2])){update.add(ii[j]);update.add(ii[j+1]);update.add(ii[j+2]);}
 p.needsUpdate=true;g.computeVertexNormals();
 for(let j=0;j<p.count;j++)if(!update.has(j))g.attributes.normal.setXYZ(j,old[j*3],old[j*3+1],old[j*3+2]);
 return g;
}
function trimBody(g,closed,sex){
 const a=g.attributes.position,f=g.index.array,ix=[];
 for(let j=0;j<f.length;j+=3){const l=[f[j],f[j+1],f[j+2]];const y=l.map(i=>a.getY(i));if(Math.min(...y)<.102)continue;if(l.every(k=>{const x=Math.abs(a.getX(k)),py=a.getY(k);const hem=(sex==='female'?.701:.682)+.037*(1-T.MathUtils.smoothstep(x,.023,.112));return py>hem+.017&&py<.998;}))continue;if(closed&&Math.max(...y)>2.033)continue;
  const i=g.attributes.skinIndex,w=g.attributes.skinWeight;
  const head=(j)=>[0,1,2,3].reduce((sum,k)=>sum+(i.array[j*4+k]===1?w.array[j*4+k]:0),0);
  if(l.some(j=>(a.getY(j)>1.447&&Math.abs(a.getX(j))<.080&&head(j)>.57)||(a.getY(j)>1.473&&Math.abs(a.getX(j))<.117&&head(j)>.51)||(a.getY(j)>1.421&&Math.abs(a.getX(j))<.121&&head(j)>.78)))continue;
  ix.push(...l);}
 const u=g.clone();u.setIndex(ix);return rearNeckRelief(weldPressNeck(u));
}
const cutBase=Object.fromEntries(elements.map(s=>[s,trimBody(base[s],false,s)]));
const closedBase=Object.fromEntries(elements.map(s=>[s,trimBody(base[s],true,s)]));
export function makeBodyGeometry(sex='male',closed=false){const d=closed?closedBase:cutBase;return d[sex]||d.male;}
export {skin as bodyMaterial};
export function configureGymMaskSurface(material){material.onBeforeCompile=gymJointVolume;return material;}
function skinned(parent,g,m){
 const layer=new T.SkinnedMesh(g,m);layer.frustumCulled=false;layer.castShadow=true;layer.receiveShadow=false;
 parent.add(layer);layer.bind(parent.skeleton,parent.bindMatrix);return layer;
}
const sole=athleteMask(new T.MeshStandardMaterial({color:'#ddd9ce',roughness:.89}));
const shoe=athleteMask(new T.MeshStandardMaterial({color:'#232428',roughness:.92}));
const lace=athleteMask(new T.MeshStandardMaterial({color:'#c8c5ba',roughness:.92}));
function footwear(b,i,s){
 const factory=(g,m,p)=>{const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.position.copy(p);b.add(mesh);return mesh;};
 const strips=[[ -.065,.040,.012,.104],[-.034,.049,.014,.114],[.018,.048,.017,.117],[.067,.055,.021,.079],[.124,.053,.021,.061],[.171,.044,.018,.044],[.189,.025,.019,.039]];
 function last(rows,mat){
    const xyz=[],id=[],n=20;
    for(const [z,x,low,hi] of rows)for(let a=0;a<n;a++){
       const t=a*Math.PI*2/n,ell=Math.sin(t),u=Math.cos(t);
       xyz.push(x*u+s*.016*Math.max(0,z/.20),low+(hi-low)*(.5+.5*ell)-.104,z);
    }
    for(let j=0;j<rows.length-1;j++)for(let a=0;a<n;a++){let e=j*n+a,f=j*n+(a+1)%n;id.push(e,f,e+n,f,f+n,e+n);}
    for(let j=1;j<n-1;j++){id.push(0,j+1,j);const k=(rows.length-1)*n;id.push(k,k+j,k+j+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(id);geo.computeVertexNormals();mat.side=T.DoubleSide;factory(geo,mat,V());
 }
 last(strips.map(([z,x,lo,hi])=>[z,x*1.045,.006,lo+.019]),sole);
 last(strips,shoe);
 for(let j=0;j<5;j++){const z=.034+j*.016;const h=.111-j*.008;const p=V(-.020+s*.002,h-.104,z),q=V(.024+s*.006,h-.107,z+.004*(j%2?1:-1)),d=q.clone().sub(p);
   const str=factory(new T.CylinderGeometry(.0023,.0023,d.length(),7),lace,p.clone().lerp(q,.5));str.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());}
}

// Optional exercise hair: a fitted scalp shell and a tied rear volume.
// Local rig space uses the existing neutral head transform; no face or neck
// vertices, weights, clothes, or animation targets are changed.
const gymHairQuery=globalThis.location?new URLSearchParams(globalThis.location.search).get('hair'):null;
const gymHairShapes=new Map();
function gymHairEnabled(choice){
 return choice===true||['1','true','on','crop','bun'].includes(String(choice??gymHairQuery??'').toLowerCase());
}
function athleticScalp(female){
 const N=72,M=29,p=[],colors=[],ix=[];
 const base=new T.Color(female?'#302721':'#282724'),glint=new T.Color(female?'#5d4940':'#48433e');
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
   const v=j/M,a=i/N*Math.PI*2;
   const f=Math.max(0,Math.cos(a)),rear=Math.max(0,-Math.cos(a));
   const forehead=(female?.935:.99)+(female?.105:.033)*Math.sin(a+.44)*f;
   const temple=female?0:.117*Math.exp(-(((f-.78)/.13)**2));
   const notch=female?0:(.012*Math.sin(a*9+.6)+.008*Math.cos(a*15))*Math.pow(f,1.5);
   const rim=1.44-(1.44-forehead)*Math.pow(f,1.38)+(female?.307:.265)*Math.pow(rear,1.28)-temple+notch;
   const phi=Math.max(.0005,v*rim), sine=Math.sin(phi),c=Math.cos(phi);
   const rx=.076*(.98+.085*c-.035*c*c),x0=Math.sin(a)*sine,z0=Math.cos(a)*sine;
   const comb=a+(female?1.10:.37)*v;
   const detail=(female?.00050:.00033)*Math.sin(comb*19+1.2*Math.sin(a))*(.45+.55*v);
   const drop=Math.pow(1-v,1.75);
   const add=(female?.0042:.0026)+drop*(female?.0080:.0047)+(1-drop)*detail;
   p.push((rx+add)*x0,(.106+add)*c+.072,(.086+add)*z0+.019);
   const light=(.33+.11*Math.cos(comb*15)+.067*Math.sin(comb*31))*(.39+.45*drop);
   const col=base.clone().lerp(glint,light);
   if(!female)col.lerp(new T.Color('#1b1b1b'),.20*Math.pow(v,4));
   colors.push(col.r,col.g,col.b);
 }
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){
   const a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,a+N,b,b+N,a+N);
 }
 const shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute(p,3));shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));shape.setIndex(ix);shape.computeVertexNormals();
 return shape;
}
function athleticBun(){
 const g=new T.SphereGeometry(1,42,30),a=g.attributes.position,c=[];
 const base=new T.Color('#342923'),light=new T.Color('#524038');
 for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i),a0=Math.atan2(x,y),fold=.0019*Math.sin(a0*12+z*8);
   a.setXYZ(i,(.038+fold)*x+.003,(.034+fold)*y+.102,(.035+fold)*z-.088);
   const col=base.clone().lerp(light,.30+.18*Math.sin(a0*13+z*8));c.push(col.r,col.g,col.b);
 }
 a.needsUpdate=true;g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;
}
function attachGymHair(head,sex,choice){
 if(!gymHairEnabled(choice))return;
 const female=sex==='female',key=female?'bun':'crop';
 if(!gymHairShapes.has(key))gymHairShapes.set(key,female?[athleticScalp(true),athleticBun()]:[athleticScalp(false)]);
 const matte=athleteMask(new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide,metalness:0}));
 const layer=new T.Group();layer.name='gym-hair-'+key;head.add(layer);
 for(const geom of gymHairShapes.get(key)){const m=new T.Mesh(geom,matte);m.castShadow=true;layer.add(m);}
 if(female){
  const tie=new T.Mesh(new T.TorusGeometry(.026,.0036,10,32),athleteMask(new T.MeshStandardMaterial({color:'#282526',roughness:.94})));
  tie.position.set(.002,.103,-.069);tie.scale.y=.93;layer.add(tie);
 }
}
function neutralHead(b){
 const g=new T.SphereGeometry(1,46,32),p=g.attributes.position;
 for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j);
   const narrow=.98+.085*y-.035*y*y;
   const nose=Math.exp(-((x/.16)**2)-(((y+.04)/.34)**2))*Math.max(0,z)*.0035;
   const chin=T.MathUtils.smoothstep(-y,.43,.94)*T.MathUtils.smoothstep(z,-.055,.40);
   p.setXYZ(j,x*.076*narrow,y*.106+.072-.007*chin,z*.086+.019+nose+.025*chin);
 }
 p.needsUpdate=true;g.computeVertexNormals();
 const m=new T.Mesh(g,skin);m.userData.gymHead=true;m.castShadow=true;m.receiveShadow=false;b.add(m);
 
}

function sewnTankStraps(source){
 const pos=source.attributes.position,index=source.index.array,candidates=[],normal=source.attributes.normal,ids=source.attributes.skinIndex.array,ws=source.attributes.skinWeight.array;
 for(let j=0;j<index.length;j+=3){
    const a=V().fromBufferAttribute(pos,index[j]),b=V().fromBufferAttribute(pos,index[j+1]),c=V().fromBufferAttribute(pos,index[j+2]);
    const p=a.clone().add(b).add(c).multiplyScalar(1/3);
    if(p.y>1.315&&p.y<1.53&&Math.abs(p.x)>.081&&Math.abs(p.x)<.195)candidates.push({tri:new T.Triangle(a,b,c),verts:[index[j],index[j+1],index[j+2]]});
 }
 const out=[],idx=[],skinIds=[],weights=[],uv=[];
 for(const side of [-1,1]){
   const path=new T.CatmullRomCurve3([
    V(side*.119,1.342,.139),V(side*.120,1.401,.125),V(side*.121,1.448,.086),
    V(side*.122,1.486,.038),V(side*.123,1.497,-.014),V(side*.124,1.476,-.066),
    V(side*.123,1.425,-.103),V(side*.121,1.364,-.116)
   ]);
   const o=out.length/3,steps=28, across=9;
   for(let j=0;j<=steps;j++){
    const t=j/steps,mid=path.getPoint(t),dir=path.getTangent(t);
    const n=V(0,dir.z*-1,dir.y).normalize();
    const taper=.94+.06*Math.sin(Math.PI*t),half=.027*taper;
    for(let k=0;k<=across;k++){
      const u=k/across,p=mid.clone();p.x+=(u-.5)*2*half;
      const near=V(),best=V();let dist=Infinity,hit=null;
      for(const entry of candidates){
        const tri=entry.tri;if(Math.sign(tri.a.x)!==side)continue;tri.closestPointToPoint(p,near);
        const d=near.distanceToSquared(p);if(d<dist){dist=d;best.copy(near);hit=entry;}
      }
      if(hit){
        const bary=hit.tri.getBarycoord(best,V()).toArray();const N=V(),outWeights={};
        for(const [j,k] of hit.verts.entries()){
          N.addScaledVector(V().fromBufferAttribute(normal,k),bary[j]);
          for(let a=0;a<4;a++){const b=ids[k*4+a];outWeights[b]=(outWeights[b]||0)+ws[k*4+a]*bary[j];}
        }
        N.normalize();if(N.dot(n)<0) N.negate();
        p.copy(best).addScaledVector(N,.005+.0013*Math.sin(u*Math.PI));
        const use=Object.entries(outWeights).map(([j,w])=>[Number(j),Math.max(0,w)]).sort((a,b)=>b[1]-a[1]).slice(0,4);
        while(use.length<4)use.push([0,0]);const sum=use.reduce((a,b)=>a+b[1],0)||1;
        skinIds.push(...use.map(x=>x[0]));weights.push(...use.map(x=>x[1]/sum));
      }else{skinIds.push(0,0,0,0);weights.push(1,0,0,0);}
      out.push(p.x,p.y,p.z);uv.push(u,t);
    }
   }
   for(let j=0;j<steps;j++)for(let k=0;k<across;k++){
     const a=o+j*(across+1)+k,b=a+across+1;idx.push(a,a+1,b,b,a+1,b+1);
   }
 }
 const g=new T.BufferGeometry();g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(out,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(skinIds,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));g.computeVertexNormals();return g;
}

export function dressBody(mesh,{gender='male',outfit='black',builtInShoes=true,hair=undefined}={}){
 mesh.userData.gymAthlete=true;mesh.customDepthMaterial=jointDepth;const s=data[gender]?gender:'male';
 if(!geomCache[s])geomCache[s]={
   shorts:clipShape(tailored[s],s==='female'?.701:.682,1.034,false),band:clipShape(tailored[s],1.006,1.034,false,'band')[0],
   top:s==='female'?clipShape(base[s],1.224,1.366,true):null,
   straps:s==='female'?sewnTankStraps(base[s]):null
 };
 const [g,r]=geomCache[s].shorts;skinned(mesh,g,fabric(outfit,true));skinned(mesh,r,trim);skinned(mesh,geomCache[s].band,waistband());
 if(geomCache[s].top){const [a,b]=geomCache[s].top;skinned(mesh,a,fabric(outfit,true));skinned(mesh,b,trim);skinned(mesh,geomCache[s].straps,fabric(outfit,true));}
 if(!mesh.geometry.userData.pressNeckWeld)knitCollar(mesh);neutralHead(mesh.skeleton.bones[1]);attachGymHair(mesh.skeleton.bones[1],s,hair);
 if(builtInShoes)for(const side of [-1,1])footwear(mesh.skeleton.bones[side<0?7:13],0,side);
}


function cottonGeometry({female=false,waistOnly=false}={}){
 const verts=[],faces=[],uv=[],w=[],idx=[],N=56;
 const width=female?.178:.165, hips=female?.211:.200, waistY=1.006, branch=.855, bottom=female?.734:.710;
 const q=(v,a,b)=>T.MathUtils.smoothstep(v,a,b);
 const add=(x,y,z,u,v,side,mix=0,center=false)=>{
   verts.push(x,y,z);uv.push(u,v);
   if(center){idx.push(0,5,11,0);w.push(1-mix,.5*mix,.5*mix,0);}
   else {idx.push(0,side<0?5:11,0,0);w.push(1-mix,mix,0,0);}
 };
 const slab=(rows,n=N)=>{
  const o=(verts.length/3)-rows*(n+1);
  for(let j=0;j<rows-1;j++)for(let k=0;k<n;k++){
    const a=o+j*(n+1)+k,b=a+n+1;faces.push(a,b,a+1,a+1,b,b+1);
  }
 };
 const shell=[[branch,hips,.128,.130],[.881,hips+.003,.129,.139],[.915,hips,.123,.131],[.953,width+.022,.114,.117],[.986,width+.007,.107,.114],[waistY,width,.105,.110]];
 if(waistOnly){
  for(const [y,x,zf,zb] of [[.989,width+.010,.109,.116],[.995,width+.013,.111,.118],[1.016,width+.010,.109,.117],[1.026,width+.005,.106,.114],[1.031,width+.002,.103,.112]]){
    for(let k=0;k<=N;k++){
      const a=k/N*Math.PI*2-Math.PI,cf=Math.cos(a);add(x*Math.sin(a),y,(cf>=0?zf:zb)*cf+.011,k/N,(y-.989)/.042,0);
    }
  }
  slab(5);
 }else{
  for(const [y,x,zf,zb] of shell)for(let k=0;k<=N;k++){
    const a=k/N*Math.PI*2-Math.PI,cf=Math.cos(a),s=Math.sin(a);
    const warp=Math.sin(a*3+y*23)*.0019*q(y,branch,.942);
    const mix=(1-q(y,branch,.972)) * .39 * q(Math.abs(s),0,.79);
    add(x*s,y,(cf>=0?zf:zb)*cf+.011+warp,k/N,(y-bottom)/(waistY-bottom),Math.sign(s),mix);
  }
  slab(shell.length);
  for(const side of [-1,1]){
    const rows=[bottom-.002,bottom+.002,bottom+.008,bottom+.020,.770,.809,.829,.844,branch];
    for(const y of rows){
     const t=q(y,.814,branch),leg=q(y,bottom,.814),lift=q(y,bottom,.798);
     for(let k=0;k<=N;k++){
       const a=k/N*Math.PI*2,si=Math.sin(a),co=Math.cos(a);
       const legCx=(female?.119:.116)-leg*.007;
       const legRx=(female?.100:.101)+.005*leg;
       const zRad=(co>=0?.112:.106)+.009*leg;
       const x=T.MathUtils.lerp(legCx+legRx*si,Math.max(0,si)*hips,t);
       const bZ=(co>=0?.128:.130)*co+.011;
       const z=T.MathUtils.lerp(.022+zRad*co,bZ,t);
       const drag=.0028*Math.sin(a*4+y*90)*Math.sin(a*2-y*32)*(1-t);
       const mix=T.MathUtils.lerp(.99,.39*q(Math.max(0,si),0,.79),lift*.55+t*.45);
       add(side*(x+drag),y,z+drag*co,k/N,(y-bottom)/(waistY-bottom),side,mix,t>.997&&si<=0);
     }
    }
    slab(rows.length);
  }
 }
 const g=new T.BufferGeometry();
 g.setIndex(faces);g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(idx,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));g.computeVertexNormals();
 return g;
}
let bandMaterial;
function waistband(){
 if(bandMaterial)return bandMaterial;
 const c=document.createElement('canvas');c.width=1024;c.height=96;const g=c.getContext('2d');
 g.fillStyle='#191a1d';g.fillRect(0,0,1024,96);g.fillStyle='#474647';
 for(const y of [8,83,91])g.fillRect(0,y,1024,2);
 
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 bandMaterial=new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.91,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 return athleteMask(bandMaterial);
}
function knitCollar(mesh){
 const rings=[[1.365,.077,.059,0],[1.410,.069,.057,.05],[1.439,.064,.055,.20],[1.472,.055,.051,.53],[1.505,.055,.053,.78],[1.543,.054,.051,1],[1.561,.047,.048,1]];
 const p=[],w=[],ids=[],ix=[],N=40;
 for(const [y,x,z,m] of rings)for(let i=0;i<N;i++){
  const a=i/N*Math.PI*2;p.push(x*Math.sin(a),y,z*Math.cos(a)+.009);w.push(1-m,m,0,0);ids.push(0,1,0,0);
 }
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){
  const a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,a+N,b,b+N,a+N);
 }
 const g=new T.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));g.computeVertexNormals();
 skinned(mesh,g,skin).castShadow=false;
}

function gripCap(b,side){
 const mesh=(g,p,scale)=>{const m=new T.Mesh(g,skin);m.position.copy(p);if(scale)m.scale.copy(scale);m.castShadow=true;b.add(m);return m;};
 mesh(new T.SphereGeometry(1,20,14),V(0,.043,.018),V(.033,.045,.024));
 for(let i=0;i<4;i++){
   const x=(i-1.5)*.014;
   const c=new T.CatmullRomCurve3([V(x,.061,.025),V(x,.074,.016),V(x,.077,-.007),V(x,.062,-.025),V(x,.043,-.025)]);
   mesh(new T.TubeGeometry(c,9,.0074,7),V());
 }
 const x=side*.031;
 const c=new T.CatmullRomCurve3([V(x,.028,.023),V(x*1.16,.045,.023),V(x*.95,.059,.008),V(x*.73,.060,-.016)]);
 mesh(new T.TubeGeometry(c,9,.009,8),V());
}
export function addClenchedHands(mesh){
 gripCap(mesh.skeleton.bones[4],-1);gripCap(mesh.skeleton.bones[10],1);
}
