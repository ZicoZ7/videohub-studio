
import * as T from 'three';
import { configureGymMaskSurface } from './athlete.mjs';

// Whole-body silhouette and thin, depth-tested side-view arm contours.
const regs=new WeakMap(), shadowOff=new T.Color(0,0,0);
const vec=()=>new T.Vector4();
function state(r){
 let s=regs.get(r);if(s)return s;
 const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false,magFilter:T.LinearFilter,minFilter:T.LinearFilter,samples:4});
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,toneMapped:false,uniforms:{
  coverage:{value:target.texture},size:{value:new T.Vector2(1,1)}
 },vertexShader:'void main(){gl_Position=vec4(position.xy,0.0,1.0);}',fragmentShader:`
  uniform sampler2D coverage;uniform vec2 size;
  vec3 at(vec2 p){return texture2D(coverage,p/size).rgb;}
  void main(){
   vec2 p=gl_FragCoord.xy;vec3 c=at(p);float center=c.r;
   float w=clamp(size.x/360.0,1.55,3.35);float d=w*.7071;
   float a=0.0;
   a=max(a,at(p+vec2(w,0.)).r);a=max(a,at(p-vec2(w,0.)).r);
   a=max(a,at(p+vec2(0.,w)).r);a=max(a,at(p-vec2(0.,w)).r);
   a=max(a,at(p+vec2(d,d)).r);a=max(a,at(p-vec2(d,d)).r);
   a=max(a,at(p+vec2(d,-d)).r);a=max(a,at(p+vec2(-d,d)).r);
   float alpha=max(0.,a-center)*.96;
   vec3 ux=at(p+vec2(1.2,0.)),vx=at(p-vec2(1.2,0.)),uy=at(p+vec2(0.,1.2)),vy=at(p-vec2(0.,1.2));
   float inside=smoothstep(.72,.96,min(center,min(min(ux.r,vx.r),min(uy.r,vy.r))));
   float change=max(abs(ux.g-vx.g),abs(uy.g-vy.g));
   float armContour=smoothstep(.052,.38,change)*c.b*inside;
   alpha=max(alpha,armContour*.78);
   if(alpha<.012)discard;
   gl_FragColor=vec4(.118,.105,.092,alpha);
  }`
 });
 const scene=new T.Scene();scene.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
 const camera=new T.Camera(),maskMats=new Map();
 s={target,scene,camera,mat,maskMats,dim:new T.Vector2(),vp:vec(),sc:vec()};regs.set(r,s);return s;
}
function maskMaterial(s,m,bright,contour=false){
 const side=m.side??T.FrontSide,k=(bright?'1':'0')+':'+side+':'+contour;
 if(s.maskMats.has(k))return s.maskMats.get(k);
 const out=new T.MeshBasicMaterial({color:bright?0xffffff:0x000000,side,toneMapped:false,depthTest:true,depthWrite:true});
 if(bright)configureGymMaskSurface(out);
 out.customProgramCacheKey=()=>contour?'gym-arm-edge':'gym-silhouette';
 if(bright){
  const base=out.onBeforeCompile;
  out.onBeforeCompile=shader=>{
   base(shader);
   shader.vertexShader='varying vec2 gymArmData;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    gymArmData=vec2(0.);
    ${contour?`
    #ifdef USE_SKINNING
      vec4 left=1.-step(vec4(.1),abs(skinIndex-vec4(2.)))+1.-step(vec4(.1),abs(skinIndex-vec4(3.)));
      vec4 right=1.-step(vec4(.1),abs(skinIndex-vec4(8.)))+1.-step(vec4(.1),abs(skinIndex-vec4(9.)));
      float weight=dot(skinWeight,left+right);
      float zone=smoothstep(1.425,1.51,position.y)*(1.-smoothstep(1.774,1.872,position.y));
      gymArmData=vec2(smoothstep(.32,.72,weight),zone);
    #endif`:''}
   `);
   shader.fragmentShader=('varying vec2 gymArmData;\n'+shader.fragmentShader).replace('#include <opaque_fragment>',`#include <opaque_fragment>
    gl_FragColor.gb=gymArmData;
   `);
  };
 }
 s.maskMats.set(k,out);return out;
}
function athlete(o){
 if(o.material?.userData?.gymSkin===true)return true;
 for(let p=o;p;p=p.parent)if(p.userData?.gymAthlete===true)return true;
 return false;
}
export function drawGym(r,scene,camera){
 r.render(scene,camera);
 if(r.getRenderTarget())return;
 const found=[];let haveActor=false;
 scene.traverseVisible(o=>{
   if(!o.material)return;
   const m=o.material,actor=athlete(o);
   if(actor)haveActor=true;
   found.push({o,m,actor,v:o.visible});
 });
 if(!haveActor)return;
 const s=state(r);r.getDrawingBufferSize(s.dim);
 if(s.target.width!==s.dim.x||s.target.height!==s.dim.y)s.target.setSize(s.dim.x,s.dim.y);
 r.getViewport(s.vp);r.getScissor(s.sc);
 const vp=s.vp.clone(),sc=s.sc.clone();
 const scissor=r.getScissorTest(), bg=scene.background, shadows=r.shadowMap.enabled, auto=r.autoClear;
 try{
  for(const e of found){
    const top=Array.isArray(e.m)?e.m[0]:e.m;
    if(!e.o.isMesh||top.isShadowMaterial||(!e.actor&&top.transparent)){e.o.visible=false;continue;}
    e.o.material=Array.isArray(e.m)?e.m.map(m=>maskMaterial(s,m,e.actor,e.o.geometry?.userData.gymCableSide===true)):maskMaterial(s,e.m,e.actor,e.o.geometry?.userData.gymCableSide===true);
  }
  scene.background=shadowOff;r.shadowMap.enabled=false;r.setRenderTarget(s.target);
  // Viewports are supplied in logical pixels; these previews have a fixed drawing buffer.
  r.setViewport(vp);r.setScissor(sc);r.setScissorTest(scissor);r.autoClear=true;
  r.render(scene,camera);
 }finally{
  for(const e of found){e.o.material=e.m;e.o.visible=e.v;}
  scene.background=bg;r.shadowMap.enabled=shadows;
  r.setRenderTarget(null);r.setViewport(vp);r.setScissor(sc);r.setScissorTest(scissor);r.autoClear=auto;
 }
 s.mat.uniforms.size.value.set(r.domElement.width,r.domElement.height);
 r.autoClear=false;
 try{r.render(s.scene,s.camera);}finally{r.autoClear=auto;}
}
