import * as THREE from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
const url = f => new URL('./'+f,import.meta.url).href
const media = {ecorche:'ecorche-male.glb',open:{male:'anatomy-male.glb',female:'anatomy-female.glb'}}
export const anatomySources = Object.freeze({
 ecorche:{label:'Écorché',sexes:['male'],license:'CC BY-SA 4.0',commit:'320805e06aee51e2e6f6b22533eb2a59d43f2d4d'},
 open:{label:'Open Anatomy 3D',sexes:['male','female'],license:'CC BY 4.0',commit:'c050aa7b1bc56ceed668199b01ea017341928d7b'}
})
export const MUSCLE_RED = '#dc3038'
const sourceCache = new Map()
let catalogPromise
const catalog = () => catalogPromise ??= fetch(url('anatomy-catalog.json')).then(r=>{if(!r.ok) throw Error('Anatomy catalog unavailable');return r.json()}).then(rows=>new Map(rows.map(r=>[r.key,r])))
function getFile(source,sex) {
 if(!anatomySources[source]) throw Error('Unknown anatomy source: '+source)
 if(!anatomySources[source].sexes.includes(sex)) throw Error(source+' does not provide '+sex+' geometry')
 return source==='ecorche'?media.ecorche:media.open[sex]
}
async function loadAsset(file) {
 if(!sourceCache.has(file)) {
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  sourceCache.set(file,loader.loadAsync(url(file)).catch(err=>{sourceCache.delete(file);throw err}))
 }
 return sourceCache.get(file)
}
function cloneMaterial(m) {return Array.isArray(m)?m.map(v=>v.clone()):m.clone()}
function materials(m){return Array.isArray(m)?m:[m]}
export async function createAnatomyAsset({source='open',sex='male',systems,ids,highlight=[],highlightColor=MUSCLE_RED,neutral=false}={}) {
 const raw=await loadAsset(getFile(source,sex)), labels=source==='open'?await catalog():null
 const group=new THREE.Group(), model=raw.scene.clone(true);group.add(model)
 const byId=new Map(), nodes=[]
 model.traverse(mesh=>{
  if(!mesh.isMesh) return
  const original=mesh.userData.name || mesh.name
  const data=labels?.get(original)
  const layer=source==='ecorche'?mesh.userData.layer:mesh.parent.name
  const system=source==='ecorche'?(layer==='skeleton'?'skeleton':'muscles'):(data?.system||layer)
  const id=original
  if(byId.has(id)) throw Error('Duplicate structure id: '+id)
  mesh.material=cloneMaterial(mesh.material)
  // Open Anatomy GLBs intentionally have no materials. Apply the actual source catalog's part colors to the instance, preserving the original mesh files.
  if(source==='open'&&data?.color)for(const m of materials(mesh.material)){
   m.color?.set(data.color);if('metalness' in m)m.metalness=0;if('roughness' in m)m.roughness=original.startsWith('eye_')?.52:.78
   m.needsUpdate=true
  }
  const baseline=materials(mesh.material).map(m=>({color:m.color?.clone(),opacity:m.opacity,transparent:m.transparent,depthWrite:m.depthWrite}))
  const meta={id,label:data?.label||original,system,layer,side:mesh.userData.side||null,fma:mesh.userData.fma||null,source,sex}
  byId.set(id,{mesh,meta,baseline});nodes.push(meta)
 })
 group.updateMatrixWorld(true)
 let disposed=false
 function requireNode(id) {let row=byId.get(id);if(!row) throw Error('Unknown '+source+' anatomy structure: '+id);return row}
 function setSelection({systems,ids,hide=[],highlight=[],highlightColor=MUSCLE_RED,neutral=false}={}) {
  const visible=ids?new Set(ids):null, hidden=new Set(hide), active=new Set(highlight), sys=systems?new Set(systems):null
  for(const id of [...(ids||[]),...hide,...highlight])requireNode(id)
  for(const [id,{mesh,meta,baseline}] of byId){
   mesh.visible=(!visible||visible.has(id))&&(!sys||sys.has(meta.system)||sys.has(meta.layer))&&!hidden.has(id)
   if(!active.has(id)&&!neutral) {materials(mesh.material).forEach((m,i)=>{if(baseline[i].color)m.color?.copy(baseline[i].color);m.opacity=baseline[i].opacity;m.transparent=baseline[i].transparent;m.depthWrite=baseline[i].depthWrite;m.needsUpdate=true});continue}
   materials(mesh.material).forEach((m,i)=>{if(m.color){m.color.set(active.has(id)?highlightColor:meta.system==='skeleton'?'#e8e0d4':'#b9bec4')}m.opacity=baseline[i].opacity;m.transparent=baseline[i].transparent;m.depthWrite=baseline[i].depthWrite;m.needsUpdate=true})
  }
 }
 function bounds(ids){ group.updateMatrixWorld(true);const b=new THREE.Box3(); for(const row of ids?ids.map(requireNode):byId.values()){if(ids||row.mesh.visible){row.mesh.geometry.computeBoundingBox();b.union(row.mesh.geometry.boundingBox.clone().applyMatrix4(row.mesh.matrixWorld))}}return b}
 function project(id,camera,width,height){const b=bounds([id]),v=b.getCenter(new THREE.Vector3()).project(camera),inside=v.z>=-1&&v.z<=1&&Math.abs(v.x)<=1&&Math.abs(v.y)<=1;return {x:(v.x+1)*width/2,y:(1-v.y)*height/2,z:v.z,inside}}
 function dispose(){if(disposed)return;disposed=true;for(const {mesh} of byId.values())for(const m of materials(mesh.material))m.dispose();group.removeFromParent()}
 setSelection({systems,ids,highlight,highlightColor,neutral})
 return {group,model,nodes,source,sex,sourceLicense:anatomySources[source],getNode:id=>requireNode(id).mesh,setSelection,bounds,project,dispose}
}
const kneeIds=['Left femur','Left patella','Left tibia','Left fibula','Left rectus femoris','Left vastus medialis','Left vastus lateralis','Left vastus intermedius']
const eyeIds=['eye_l','eye_r','brain','brainstem']
const base={duration:6,fps:30,durationInFrames:180}
export const anatomyStudies={
 'eye-brain':{...base,study:'eye-brain',label:'Eye and brain | anatomy cutaway',source:'open',sexes:['male','female'],ids:eyeIds,highlights:[],focus:['eye_l','eye_r','brain','brainstem'],caption:'EYES + BRAIN',detail:'Isolated source anatomy • oblique rotation'},
 'quadriceps-knee':{...base,study:'quadriceps-knee',label:'Quadriceps + knee | muscle isolation',source:'ecorche',sexes:['male'],ids:kneeIds,highlights:kneeIds.slice(4),focus:kneeIds,caption:'QUADRICEPS + KNEE',detail:'Individual vasti and rectus femoris'}
}
export function createAnatomyRenderer(canvas,{transparent=true}={}) {
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setClearColor(0,0);renderer.setPixelRatio(1)
 const scene=new THREE.Scene(); if(!transparent)scene.background=new THREE.Color('#151c24')
 const camera=new THREE.PerspectiveCamera(34,1,.001,100)
 const fill=new THREE.HemisphereLight('#f0f4ff','#656669',2.2);scene.add(fill)
 const key=new THREE.DirectionalLight('#ffffff',3.2);key.position.set(3,4,6);scene.add(key)
 const rim=new THREE.DirectionalLight('#b8d4f4',1.2);rim.position.set(-4,3,-3);scene.add(rim)
 function draw(asset,{viewAngle=0,focus,zoom=1,padding=1.25,width=canvas.width,height=canvas.height}={}) {
  if(asset.group.parent!==scene)scene.add(asset.group)
  // Non-metal anatomical palette needs softer illumination than the old monochrome mesh.
  const colored=asset.source==='open';fill.intensity=colored?1.25:2.2;key.intensity=colored?1.6:3.2;rim.intensity=colored?.55:1.2
  renderer.setSize(width,height,false);camera.aspect=width/height
  const b=asset.bounds(focus), center=b.getCenter(new THREE.Vector3()), size=b.getSize(new THREE.Vector3())
  let radius=Math.max(size.length()/2,.01)
  const halfV=THREE.MathUtils.degToRad(camera.fov*.5),halfH=Math.atan(Math.tan(halfV)*camera.aspect),distance=(Math.max(size.y/(2*Math.tan(halfV)),Math.max(size.x, size.z)/(2*Math.tan(halfH)))+Math.max(size.x,size.z)*.46)*padding/zoom
  camera.position.copy(center).add(new THREE.Vector3(Math.sin(viewAngle)*distance,distance*.12,Math.cos(viewAngle)*distance))
  camera.near=Math.max(.0001,distance-radius*2);camera.far=distance+radius*4;camera.lookAt(center);camera.updateProjectionMatrix();renderer.render(scene,camera)
  return {camera,project:id=>asset.project(id,camera,width,height)}
 }
 function drawToCanvas(ctx,asset,options={},rect={x:0,y:0,width:canvas.width,height:canvas.height}) {const projection=draw(asset,{...options,width:rect.width,height:rect.height});ctx.drawImage(canvas,rect.x,rect.y,rect.width,rect.height);return projection}
 return {renderer,scene,camera,draw,drawToCanvas,dispose:()=>renderer.dispose()}
}
export function createAnatomyScene(canvas,settings={}) {
 const study=anatomyStudies[settings.study]||anatomyStudies['eye-brain'], sex=settings.sex||study.sexes[0]
 let asset, dead=false, output=canvas.getContext('2d'), offscreen=document.createElement('canvas'), engine=null, error=null
 const ready=createAnatomyAsset({source:study.source,sex,ids:study.ids,highlight:study.highlights,neutral:study.source==='ecorche'}).then(a=>{if(dead){a.dispose();return} asset=a;engine=createAnatomyRenderer(offscreen);drawFrame(0)}).catch(e=>{error=e;throw e})
 function drawFrame(frame=0) {
  const w=canvas.width,h=canvas.height, diagram=settings.presentation==='diagram', t=Math.max(0,Math.min(1,frame/(study.durationInFrames-1)))
  if(!output||!asset||!engine)return
  const bg=output.createLinearGradient(0,0,w,h);bg.addColorStop(0,diagram?'#f9f7f0':'#273642');bg.addColorStop(1,diagram?'#e8e5db':'#101b23')
  output.fillStyle=bg;output.fillRect(0,0,w,h)
  const y=Math.round(h*.14),hh=Math.round(h*.49),caption=study.caption,scale=Math.min(w/720,h/720),ink=diagram?'#2b3033':'#f3f4f4'
  output.fillStyle=ink;output.textAlign='center';output.font='700 '+Math.round(28*scale)+'px Arial';output.fillText(caption,w/2,h*.075)
  const p=engine.drawToCanvas(output,asset,{viewAngle:(study.source==='ecorche'?-.20:-.55)+t*1.0,focus:study.focus,padding:1.04},{x:0,y,width:w,height:hh})
  output.font='600 '+Math.round(17*scale)+'px Arial';output.strokeStyle=ink;output.fillStyle=ink;output.lineWidth=1.2*scale
  const annotations=study.source==='ecorche'?[['Left rectus femoris','Rectus femoris',.045,-1],['Left patella','Patella',.955,1]]:[['brain','Brain',.045,-1],['eye_l','Left eye',.955,1],['brainstem','Brainstem',.045,-1]]
  for(const [id,label,xRatio,side] of annotations) {
   const pt=p.project(id);if(!pt.inside)continue
   const xx=w*xRatio,yy=Math.max(y+20,Math.min(y+hh-20,pt.y+y+(id==='brain'?-35*scale:id==='brainstem'?40*scale:0)))
   output.beginPath();output.moveTo(pt.x,pt.y+y);output.lineTo(xx-side*8*scale, yy);output.stroke()
   output.beginPath();output.arc(pt.x,pt.y+y,3*scale,0,Math.PI*2);output.fill()
   output.textAlign=side===1?'right':'left';output.fillText(label,xx,yy-7*scale)
  }
  output.textAlign='center';output.font='500 '+Math.round(15*scale)+'px Arial';output.fillStyle=ink;output.fillText(study.detail,w/2,h*.64)
  output.font='400 '+Math.round(12*scale)+'px Arial';output.globalAlpha=.7;output.fillText(anatomySources[study.source].label+' · '+anatomySources[study.source].license+' · Educational visualization',w/2,h*.67);output.globalAlpha=1
  return p
 }
 return {ready,drawFrame,dispose(){dead=true;asset?.dispose();engine?.dispose()},get asset(){return asset},get error(){return error}}
}
