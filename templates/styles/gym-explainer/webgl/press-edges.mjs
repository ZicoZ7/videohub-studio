
import * as T from 'three';
import { configureGymMaskSurface } from './press-athlete.mjs';

// Trace only pixels bordering the visible athlete, never internal folded faces.
const regs=new WeakMap(), shadowOff=new T.Color(0,0,0);
const vec=()=>new T.Vector4();
function state(r){
 let s=regs.get(r);if(s)return s;
 const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false,magFilter:T.LinearFilter,minFilter:T.LinearFilter,samples:4});
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,toneMapped:false,uniforms:{
  coverage:{value:target.texture},size:{value:new T.Vector2(1,1)}
 },vertexShader:'void main(){gl_Position=vec4(position.xy,0.0,1.0);}',fragmentShader:`
  uniform sampler2D coverage;uniform vec2 size;
  vec2 at(vec2 p){return texture2D(coverage,p/size).rg;}
  void main(){
   vec2 p=gl_FragCoord.xy;vec2 center=at(p);
   float w=clamp(size.x/465.0,1.25,2.6);float d=w*.7071;
   vec2 a=vec2(0.0);
   a=max(a,at(p+vec2(w,0.)));a=max(a,at(p-vec2(w,0.)));
   a=max(a,at(p+vec2(0.,w)));a=max(a,at(p-vec2(0.,w)));
   a=max(a,at(p+vec2(d,d)));a=max(a,at(p-vec2(d,d)));
   a=max(a,at(p+vec2(d,-d)));a=max(a,at(p+vec2(-d,d)));
   float outline=max(0.,a.r-center.r)*.96;
   // Only stroke the visible jaw edge where the head overlaps visible skin.
   // Outside the figure the existing body stroke owns that same edge.
   float jaw=max(0.,a.g-center.g)*center.r*.93;
   float alpha=max(outline,jaw);
   if(alpha<.012)discard;
   gl_FragColor=vec4(.118,.105,.092,alpha);
  }`
 });
 const scene=new T.Scene();scene.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
 const camera=new T.Camera(),maskMats=new Map();
 s={target,scene,camera,mat,maskMats,dim:new T.Vector2(),vp:vec(),sc:vec()};regs.set(r,s);return s;
}
function maskMaterial(s,m,bright,head){
 const side=m.side??T.FrontSide,k=(head?'h':bright?'1':'0')+':'+side+':'+(m.userData.gymLinear===true?'linear':'smooth');
 if(s.maskMats.has(k))return s.maskMats.get(k);
 const out=new T.MeshBasicMaterial({color:head?0xffff00:bright?0xff0000:0x000000,side,toneMapped:false,depthTest:true,depthWrite:true});
 // Match the deformations used by the surface that painted the visible pixels.
 const linear=m.userData.gymLinear===true;
 if(bright&&!linear)configureGymMaskSurface(out);
 out.customProgramCacheKey=()=>linear?'press-linear-mask':'press-smooth-mask';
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
    e.o.material=Array.isArray(e.m)?e.m.map(m=>maskMaterial(s,m,e.actor,e.o.userData.gymHead===true)):maskMaterial(s,e.m,e.actor,e.o.userData.gymHead===true);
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
