// VideoHub Gym Explainer 3D Pro — uses the verified human-muscle-rig v1.1.1
// full anatomical GLB, its actual embedded skeletal motion, real metadata cells,
// and sex-specific official equipment. No procedural muscle patches or inverse
// reconstruction of the included clips. See NOTICE and CC-BY-4.0.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const gymProAttribution='human-muscle-rig © 2026 Robin Neubauer, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted from BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/).';
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const defaultBase={
  muscles:[210,211,211],
  bones:[239,239,236],
  connective:[222,224,226],
  shell:[218,219,218]
};
// All emphasis strengths are shades of the approved red. Never interpolate
// highlighted cells toward cream/white/yellow or tint unrelated tissue.
export const gymProRedPalette=Object.freeze({strong:[220,27,30],medium:[187,23,26],support:[145,18,24]});
export const gymProBodies=Object.freeze(['male','female']);
const list=[
 ['chin-up','Chin-up · Lats and biceps','chin_up',2.8],
 ['squat','Squat · Quads and glutes','squat',3.2],
 ['push-up','Push-up · Chest and triceps','push_up',3.3],
 ['crunch','Crunch · Abdominals','crunch',2.4],
];
export const gymProStudies=Object.freeze(Object.fromEntries(list.map(([study,label,clip,period])=>[study,Object.freeze({study,label,clip,period,duration:period*2,fps:30,durationInFrames:Math.round(period*60)})])));
const prefix=body=>body==='female'?'human-muscle-rig.female':'human-muscle-rig';
const url=(base,f)=>new URL(f,base).href;
const defaultURL=new URL('.',import.meta.url);
const isArray=v=>Array.isArray(v)||ArrayBuffer.isView(v);
const entries=v=>isArray(v)?Array.from(v,k=>[k,1]):Object.entries(v||{});
const v3=arr=>V(...arr);
const checkedSex=sex=>{if(!gymProBodies.includes(sex))throw Error('Unknown Gym Pro body: '+sex);return sex};
function loadGLTF(loader,path){return loader.loadAsync(path)}
function primaryRed(v){const q=clamp(Number(v));return q>.78?gymProRedPalette.strong:q>.42?gymProRedPalette.medium:gymProRedPalette.support;}
function assert(condition,message){if(!condition)throw new Error(message)}
function makeCellPalette(meta,baseColors){
  const {cells,cellPixels,rows,width,height,shadeMin}=meta.palette;
  assert(cells===512&&cellPixels===4&&rows===8&&width===2048&&height===8,'Unexpected anatomical palette layout.');
  const data=new Uint8Array(width*height*4),texture=new THREE.DataTexture(data,width,height,THREE.RGBAFormat);
  texture.colorSpace=THREE.SRGBColorSpace;texture.flipY=false;texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;texture.generateMipmaps=false;texture.wrapS=texture.wrapT=THREE.ClampToEdgeWrapping;
  const paint=(cell,rgb)=>{
    const c=Number(cell);if(!Number.isInteger(c)||c<0||c>=cells)return;
    for(let row=0;row<rows;row++){
      const f=shadeMin+(1-shadeMin)*row/(rows-1);
      for(let k=0;k<cellPixels;k++){
        const i=(row*width+c*cellPixels+k)*4;
        data[i]=Math.round(rgb[0]*f);data[i+1]=Math.round(rgb[1]*f);data[i+2]=Math.round(rgb[2]*f);data[i+3]=255;
      }
    }
  };
  const fresh=()=>{
    for(let c=0;c<cells;c++)paint(c,[210,211,211]);
    for(const {id,defaultColor,cells:[from,to]} of meta.layers){
      const rgb=baseColors[id]||defaultColor;for(let c=from;c<=to;c++)paint(c,rgb);
    }
  };
  fresh();texture.needsUpdate=true;
  return {texture,paint,fresh,colors:baseColors,data};
}
function cleanMesh(root,texture){
  const meshes=[],oldMaps=new Set();
  root.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    meshes.push(o);o.frustumCulled=false;o.castShadow=true;o.receiveShadow=false;
    const mats=isArray(o.material)?o.material:[o.material];
    for(const m of mats){
      if(m.map)oldMaps.add(m.map);
      m.map=texture;m.color.setHex(0xffffff);m.metalness=0;m.roughness=.86;m.needsUpdate=true;
    }
  });
  for(const m of oldMaps)if(m!==texture)m.dispose();
  assert(meshes.length===4,'Expected four actual skinned anatomical layers, found '+meshes.length);
  return meshes;
}
function resetBone(b,rest){b.position.copy(rest.p);b.quaternion.copy(rest.q);b.scale.copy(rest.s);}
function disposeTree(root,skip=null){
  const geo=new Set(),materials=new Set(),textures=new Set();
  root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)for(const m of isArray(o.material)?o.material:[o.material])materials.add(m);});
  for(const m of materials){
    for(const value of Object.values(m))if(value?.isTexture&&value!==skip)textures.add(value);
    m.dispose();
  }
  for(const g of geo)g.dispose();for(const t of textures)t.dispose();
}

/**
 * Reusable actual model loader. Use the returned object directly in another
 * Three scene, call applyClip at deterministic absolute seconds, and
 * setHighlights with metadata structure or group IDs. Native clips/poses
 * are the rig's authored motions; arbitrary new exercise motion requires
 * separately authored, validated skeletal data and is never silently invented.
 */
export async function createGymProRig({sex='male',base=defaultURL,baseColors=defaultBase}={}){
  checkedSex(sex);const stem=prefix(sex),loader=new GLTFLoader();
  const [meta,gltf]=await Promise.all([fetch(url(base,stem+'.json')).then(r=>{if(!r.ok)throw Error('Unable to load anatomical metadata: '+r.status);return r.json()}),loadGLTF(loader,url(base,stem+'.glb'))]);
  assert(meta.version==='1.1.1','Wrong pinned anatomy metadata version.');
  const object=gltf.scene,palette=makeCellPalette(meta,{...defaultBase,...baseColors}),meshes=cleanMesh(object,palette.texture);
  const bones=new Map(),rest=new Map();object.traverse(o=>{if(o.isBone){bones.set(o.name,o);rest.set(o.name,{p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()})}});
  for(const j of meta.joints)assert(bones.has(j.name),'Missing native joint '+j.name);
  const structures=new Map(meta.structures.map(s=>[s.id,s])),groups=new Map(meta.groups.map(g=>[g.id,g])),clips=new Map(meta.clips.map(c=>[c.name,c]));
  const motion=new Map(gltf.animations.map(clip=>{
    const tracks=clip.tracks.map(track=>{
      const key=track.name.lastIndexOf('.'),node=object.getObjectByName(track.name.slice(0,key)),prop=track.name.slice(key+1);
      assert(node&&(prop==='quaternion'||prop==='position'||prop==='scale'),'Unsupported native animation binding '+track.name);
      return {node,prop,interp:track.createInterpolant()};
    });
    return [clip.name,{clip,tracks}];
  }));
  assert(motion.size===meta.clips.length,'Missing native motion clip(s).');
  const nativeRoot=bones.get('root'),baseRoot=rest.get('root').p.clone();
  let selected=new Map(),highlightState={groups:[],structures:[]};
  const reset=()=>{for(const [name,b] of bones)resetBone(b,rest.get(name));};
  function update(){object.updateMatrixWorld(true);for(const mesh of meshes)mesh.skeleton.update();}
  function setHighlights({groups:muscleGroups=[],structures:structs=[],use=null,includeAssists=true,includeHolds=false}={}){
    selected=new Map();
    const choose=(id,weight)=>{
      const s=structures.get(id);assert(s,'Unknown native anatomical structure '+id);
      const w=Number(weight);if(!(w>0))return;selected.set(id,Math.max(selected.get(id)||0,clamp(w)));
      for(const visibleId of s.surface||[]){if(structures.has(visibleId))selected.set(visibleId,Math.max(selected.get(visibleId)||0,clamp(w)))}
    };
    for(const [id,w] of entries(muscleGroups)){const m=groups.get(id);assert(m,'Unknown training group '+id);for(const s of m.structures)choose(s,w)}
    for(const [id,w] of entries(structs))choose(id,w);
    if(use){
      for(const [id,w] of entries(use.drives))choose(id,w);
      if(includeAssists)for(const [id,w] of entries(use.assists))choose(id,w);
      if(includeHolds)for(const [id,w] of entries(use.holds))choose(id,w);
    }
    palette.fresh();
    for(const [id,w] of selected)palette.paint(structures.get(id).cell,primaryRed(w));
    palette.texture.needsUpdate=true;
    highlightState={groups:entries(muscleGroups).map(([g])=>g),structures:Array.from(selected.entries()).map(([id,weight])=>({id,weight,cell:structures.get(id).cell}))};
    return highlightState;
  }
  function applyClip(name,seconds,{loop=true}={}){
    const m=motion.get(name),metaClip=clips.get(name);assert(m&&metaClip,'Unknown native clip '+name);
    // Evaluate the GLTFLoader's own quaternion/linear interpolants independently
    // for every authored channel, directly at the requested absolute time.
    const t=loop&&metaClip.duration>0?((seconds%metaClip.duration)+metaClip.duration)%metaClip.duration:clamp(seconds,0,metaClip.duration);
    reset();for(const {node,prop,interp} of m.tracks)node[prop].fromArray(interp.evaluate(t));
    update();return t;
  }
  function applyPose(name){
    const pose=meta.poses[name];assert(pose,'Unknown native static pose '+name);reset();
    for(const [joint,q] of Object.entries(pose.rotations))bones.get(joint).quaternion.fromArray(q);
    nativeRoot.position.copy(baseRoot).add(v3(pose.rootTranslation));update();return pose;
  }
  function anchor(id){
    const a=meta.anchors[id];assert(a,'Unknown native contact anchor '+id);
    const b=bones.get(a.joint);return v3(a.offset).applyMatrix4(b.matrixWorld);
  }
  function contactProof(name,seconds){
    const m=clips.get(name);assert(m,'Unknown clip '+name);
    let chosen=null,holdTime=0;for(const h of m.holds||[])if(h.time<=seconds){chosen=h.hold;holdTime=h.time;}
    const pins=new Map();if(Object.values(chosen||{}).some(t=>t.kind==='pin')){applyClip(name,holdTime,{loop:false});for(const [id,t] of Object.entries(chosen))if(t.kind==='pin'&&meta.anchors[id]?.joint&&meta.anchors[id]?.offset)pins.set(id,anchor(id));}
    applyClip(name,seconds,{loop:false});
    const measured=[];
    for(const [id,target] of Object.entries(chosen||{})){
      if(target.kind==='pin'&&pins.has(id)){const p=anchor(id);measured.push({anchor:id,kind:'pin',position:p.toArray(),distance:p.distanceTo(pins.get(id))});continue;}
      if(id==='body'&&target.kind==='plane'&&target.prop==='floor'){const y=bounds().min.y;measured.push({anchor:id,kind:'surface-plane',prop:'floor',position:null,distance:Math.abs(y),signedSurfaceDistance:y});continue;}
      if(!meta.anchors[id]?.joint||!meta.anchors[id]?.offset||!target.point)continue;
      const p=anchor(id),q=p.clone().sub(v3(target.point));let distance=null;
      if(target.kind==='plane')distance=Math.abs(q.dot(v3(target.normal).normalize()));
      if(target.kind==='line')distance=q.cross(v3(target.axis).normalize()).length();
      if(target.kind==='point')distance=q.length();
      measured.push({anchor:id,kind:target.kind,prop:target.prop??null,position:p.toArray(),distance});
    }
    return measured;
  }
  function bounds(){update();const b=new THREE.Box3();for(const m of meshes){m.computeBoundingBox();b.union(m.boundingBox.clone().applyMatrix4(m.matrixWorld));}return b;}
  async function loadSetup(name){
    if(!name)return null;
    const spec=meta.setups[name];assert(spec?.files?.glb,'Unknown native equipment setup '+name);
    const r=await loadGLTF(loader,url(base,spec.files.glb));
    const old=new Set();
    r.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;if(o.material){const mats=isArray(o.material)?o.material:[o.material];for(const m of mats)old.add(m);}o.material=new THREE.MeshStandardMaterial({color:0x41474d,metalness:.38,roughness:.58});});
    for(const m of old)m.dispose();
    return r.scene;
  }
  function dispose(){disposeTree(object,palette.texture);palette.texture.dispose();for(const sk of new Set(meshes.map(mesh=>mesh.skeleton)))sk.dispose();}
  applyPose(meta.poses.stand?'stand':Object.keys(meta.poses)[0]);setHighlights();
  return {sex,object,metadata:meta,meshes,bones,clips,groups,structures,applyClip,applyPose,setHighlights,loadSetup,anchor,contactProof,bounds,dispose,get highlightState(){return highlightState},palette:palette.texture};
}
const CAMERA={
 'chin-up':[
  {target:[0,1.20,0],dir:[2.3,.55,7.1],h:2.70,w:1.55},
  {target:[0,1.20,0],dir:[-1.75,.60,-7.5],h:2.70,w:1.55}],
 'squat':[
  {target:[0,.88,0],dir:[2.2,.75,7],h:2.02,w:1.10},
  {target:[0,.86,.05],dir:[-6.8,.55,2.9],h:2.05,w:1.10}],
 'push-up':[
  {target:[0,.37,.80],dir:[6.5,3.0,3.8],h:1.32,w:1.85},
  {target:[0,.34,.80],dir:[-4,4.5,5.6],h:1.38,w:1.72}],
 'crunch':[
  {target:[0,.28,-.90],dir:[6.5,2.4,4.1],h:1.24,w:1.65},
  {target:[0,.29,-.90],dir:[4.9,5.2,-4],h:1.40,w:1.55}]
};
function fitCamera(camera,canvas,preset,scale=1){
  const aspect=Math.max(.2,canvas.width/Math.max(1,canvas.height));const height=Math.max(preset.h*scale,preset.w*scale/aspect),width=height*aspect;
  camera.left=-width/2;camera.right=width/2;camera.top=height/2;camera.bottom=-height/2;camera.updateProjectionMatrix();
  const target=v3(preset.target).multiplyScalar(scale);camera.position.copy(target).add(v3(preset.dir).normalize().multiplyScalar(8));camera.lookAt(target);camera.updateMatrixWorld();
}
function addFloor(scene,blueprint){
  const color=blueprint?0x263d50:0xeee1c6;scene.background=new THREE.Color(color);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshBasicMaterial({color}));floor.rotation.x=-Math.PI/2;scene.add(floor);
  const shadows=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.ShadowMaterial({opacity:.21,color:blueprint?0x142733:0x514238}));shadows.rotation.x=-Math.PI/2;shadows.position.y=.001;shadows.receiveShadow=true;scene.add(shadows);
  if(blueprint){const grid=new THREE.GridHelper(24,96,0x8baabb,0x647d90);grid.material.transparent=true;grid.material.opacity=.30;grid.position.y=.003;scene.add(grid)}
}

/** Native VideoHub Studio adapter. Render to an independent WebGL canvas, then
 * compose into the owner's existing 2D canvas. All state is frame-derived. */
export function createGymProScene(canvas,settings={}){
  const study=settings.study||'chin-up',spec=gymProStudies[study];assert(spec,'Unknown Gym Pro study '+study);
  const sex=checkedSex(settings.sex||'male'),blueprint=settings.background==='blueprint',ctx=canvas.getContext('2d');
  assert(ctx,'Gym Pro expects the existing 2D output canvas.');
  const gl=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false});gl.outputColorSpace=THREE.SRGBColorSpace;gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,2,-2,.1,40);addFloor(scene,blueprint);
  scene.add(new THREE.HemisphereLight('#ffffff','#c4c9d1',1.04));
  const key=new THREE.DirectionalLight('#ffffff',2.02);key.position.set(-3.4,5.4,4.0);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:16});key.shadow.normalBias=.008;key.shadow.bias=-.0002;scene.add(key);
  const rim=new THREE.DirectionalLight('#f0f6ff',.66);rim.position.set(3.2,3.6,-4.0);scene.add(rim);
  let rig=null,setup=null,disposed=false,sized=[0,0];
  const ready=createGymProRig({sex}).then(async r=>{
    rig=r;if(disposed){r.dispose();return}
    scene.add(r.object);
    const info=r.clips.get(spec.clip);
    setup=await r.loadSetup(info.setup);if(disposed){if(setup)disposeTree(setup);return}
    if(setup)scene.add(setup);
    r.setHighlights({use:info.use,includeAssists:true,includeHolds:false});
    r.applyClip(spec.clip,0,{loop:false});
  }).catch(e=>{if(!disposed)throw e});
  function drawFrame(frame){
    if(disposed||!rig)return;
    const index=Math.max(0,Math.min(spec.durationInFrames-1,Math.floor(frame))),t=index/spec.fps,shot=Math.min(1,Math.floor(t/spec.period));
    if(canvas.width!==sized[0]||canvas.height!==sized[1]){
      sized=[canvas.width,canvas.height];gl.setSize(canvas.width,canvas.height,false);
    }
    rig.applyClip(spec.clip,t,{loop:true});
    const preset=CAMERA[study][settings.angle==='front'?0:settings.angle==='rear'?1:shot];
    fitCamera(camera,canvas,preset,sex==='female'?.925:1);
    gl.render(scene,camera);ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(gl.domElement,0,0,canvas.width,canvas.height);
  }
  function inspect(t=0){
    if(!rig)return null;
    const contacts=rig.contactProof(spec.clip,t),b=rig.bounds();return {sex,study,clip:spec.clip,contacts,bounds:{min:b.min.toArray(),max:b.max.toArray()},structures:rig.highlightState.structures,animationCount:rig.metadata.clips.length,layerCount:rig.meshes.length};
  }
  function dispose(){
    if(disposed)return;disposed=true;
    if(rig){scene.remove(rig.object);rig.dispose();}
    if(setup){scene.remove(setup);disposeTree(setup)}
    disposeTree(scene);gl.dispose();gl.forceContextLoss();
  }
  return {ready,drawFrame,dispose,inspect,get rig(){return rig},duration:spec.duration,durationInFrames:spec.durationInFrames};
}
