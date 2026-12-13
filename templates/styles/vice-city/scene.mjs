import * as THREE from 'three';
import {BASIC_CHARACTER_FRAME, CHARACTER_FRAME, characterSvg} from './cast.mjs';
import {animals, animalSvg} from './animals.mjs';
import {beatEffectsAt, cameraMotionAt} from './performance.mjs';
import {HUMAN_HEIGHT, fixtures, lightSet, lighting, locations} from './sets.mjs';
import {createSurfaces} from './surfaces.mjs';
import {addRain} from './weather.mjs';
import {basicLights, basicLocations, basicMaterial} from './basic-world.mjs';

export const locationOrder = ['marina','photoLab','signShop','garage'];
export const basicCatalog = {...basicLocations,...locations};
const animalTops = {pelican:72, flamingo:65, dog:123, cat:116, bird:104, iguana:145};

const ANIMAL_FRAME = {left:0,top:0,width:220,height:280,sole:234};

function billboard(scene, x, z, height, design, measureTop, tint) {
  const unit=height/(design.sole-measureTop);
  const geometry=new THREE.PlaneGeometry(design.width*unit,design.height*unit);
  geometry.translate((design.left+design.width/2-110)*unit,0,0);
  const material=new THREE.MeshBasicMaterial({color:tint,transparent:true,alphaTest:0.05,depthWrite:false});
  const mesh=new THREE.Mesh(geometry,material);
  mesh.position.set(x,(design.sole-design.top-design.height/2)*unit,z);
  mesh.renderOrder=1;
  scene.add(mesh);
  return mesh;
}

async function svgTexture(svg, design) {
  const image=new Image();
  const attributes='width="'+Math.round(design.width*1.6)+'" height="'+Math.round(design.height*1.6)+'" viewBox=';
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('viewBox=',attributes));
  await image.decode();
  const texture=new THREE.Texture(image);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.needsUpdate=true;
  return texture;
}

function shadowMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width=64; canvas.height=64;
  const context=canvas.getContext('2d');
  const fade=context.createRadialGradient(32,32,3,32,32,32);
  fade.addColorStop(0,'rgba(41,27,51,.55)');
  fade.addColorStop(1,'rgba(41,27,51,0)');
  context.fillStyle=fade;
  context.fillRect(0,0,64,64);
  return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,depthWrite:false});
}

function contact(scene,x,z,r) {
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(r,r*0.60),shadowMaterial());
  plane.position.set(x,0.015,z);
  plane.rotation.x=-Math.PI/2;
  scene.add(plane);
  return plane;
}

function stage(id,preset,durationInFrames,fps,surfaces,castBody,style,shotDefs=[]) {
  const basic=style==='basic';
  const design=basic?BASIC_CHARACTER_FRAME:CHARACTER_FRAME;
  const location=(basic?basicCatalog:locations)[id];
  const mode=preset || location.preset;
  const scene=new THREE.Scene();
  const rig=lightSet(scene,mode,basic?basicLights:lighting);
  scene.fog=new THREE.FogExp2(new THREE.Color(rig.horizon),rig.fog??(mode==='night'?0.018:0.012));
  const interior=['workroom','counter','stage','home'].includes(location.type);
  let built=false;
  let moveRain;
  let moveLocation;
  function build(){
    if(built) return;
    moveLocation=location.build(fixtures(scene,{surfaces,wet:rig.rain&&!interior,finish:basic?basicMaterial:undefined}));
    if(rig.rain&&location.type!=='home') moveRain=addRain(scene,interior);
    built=true;
  }
  const night=mode==='night';
  const blueHour=rig.rain;
  const characterTint=night?0xccc2da:blueHour?0xc6d5e4:rig.clouds?0xe0e6e8:0xffe9d6;
  const petTint=night?0xd8c3dc:blueHour?0xcbd7e2:rig.clouds?0xe8e9e7:0xffeddb;
  if (night||blueHour) {
    const lamp=new THREE.PointLight(0xffbb7b,night?64:27,15,2);
    lamp.position.set(-1.7,3.4,1.5);
    scene.add(lamp);
  }
  const [x,,z]=location.mark;
  const actor=billboard(scene,x,z,HUMAN_HEIGHT,design,0,characterTint);
  const animalId=location.animal;
  const animalSpec=animalId ? animals[animalId] : null;
  const animalX=x+0.95;
  const animalZ=z+0.27;
  const animal=animalSpec ? billboard(scene,animalX,animalZ,animalSpec.size,ANIMAL_FRAME,animalTops[animalSpec.body],petTint) : null;
  const actorShadow=contact(scene,x,z,1.36);
  if(animal) contact(scene,animalX,animalZ,0.69);
  const crew = id === 'breakwater' ? [
    {id:'niko', pose:'lean', x:-2.4, z:-0.18},
    {id:'dix', pose:'think', x:-1.15, z:0.37},
    {id:'brick', pose:'brace', x:2.35, z:0.12},
  ].map((spec) => {
    contact(scene,spec.x,spec.z,1.36);
    return {...spec,mesh:billboard(scene,spec.x,spec.z,HUMAN_HEIGHT,design,0,characterTint)};
  }) : [];
  let pictures=[];
  const faceFrames=shotDefs.length
    ? [...new Map(shotDefs.flatMap(({pose='stand',mood='neutral'})=>[
      [`${pose}|${mood}`,{pose,mood}], [`${pose}|${mood}|blink`,{pose,mood,blink:true}],
    ]))].map(([,frame])=>frame)
    : [
      {pose:'stand', mood:'neutral'}, {pose:'stand', mood:'neutral', blink:true},
      {pose:'wave', mood:'happy'}, {pose:'wave', mood:'happy',stride:0.25},
      {pose:'wave', mood:'happy',stride:0.75}, {pose:'stand', mood:'happy'},
    ];
  const actorFrameMap=new Map();
  faceFrames.forEach((frame,index)=>{
    const key=`${frame.pose}|${frame.mood}`;
    if(!actorFrameMap.has(key)) actorFrameMap.set(key,[]);
    actorFrameMap.get(key)[frame.blink?1:0]=index;
  });
  const animalStart=faceFrames.length;
  const ready=Promise.all([
    ...faceFrames.map((options)=>svgTexture(characterSvg(location.actor,{...options,parts:castBody[location.actor],style}),design)),
    ...(animal ? [
      svgTexture(animalSvg(animalId,{phase:0,style}),ANIMAL_FRAME),
      svgTexture(animalSvg(animalId,{phase:0.25,blink:true,style}),ANIMAL_FRAME),
    ] : []),
    ...crew.map(({id,pose})=>svgTexture(characterSvg(id,{pose,parts:castBody[id],style}),design)),
  ]).then((textures)=>{
    pictures=textures;
    actor.material.map=pictures[0];
    if(animal) animal.material.map=pictures[animalStart];
    actor.material.needsUpdate=true;
    if(animal) animal.material.needsUpdate=true;
    crew.forEach(({mesh},i)=>{
      mesh.material.map=pictures[i+animalStart+(animal?2:0)];
      mesh.material.needsUpdate=true;
    });
  });

  const from=new THREE.Vector3(...location.camera);
  const look=new THREE.Vector3(...location.aim);
  return {scene,rig,ready,draw(camera,frame,aspect,shake,shot){
    build();
    moveRain?.(frame,fps);
    const {progress:beat,truck,push}=cameraMotionAt(frame,shot?.frames??durationInFrames);
    camera.position.fromArray(shot?.camera??location.camera);
    camera.position.x+=truck+shake;
    camera.position.z+=push;
    camera.fov=shot?.fov ?? (aspect < 1 ? 50 : 37);
    camera.lookAt(...(shot?.aim??location.aim));
    camera.updateProjectionMatrix();
    actor.quaternion.copy(camera.quaternion);
    if(animal) animal.quaternion.copy(camera.quaternion);
    for(const {mesh} of crew) mesh.quaternion.copy(camera.quaternion);
    actor.rotateX(-0.07);
    const mark=shot?.mark??location.mark;
    const unit=HUMAN_HEIGHT/(design.sole-design.top);
    actor.position.x=mark[0]; actor.position.y=(design.sole-design.top-design.height/2)*unit+(mark[1]??0); actor.position.z=mark[2];
    actorShadow.position.x=mark[0]; actorShadow.position.y=(mark[1]??0)+0.015; actorShadow.position.z=mark[2];
    if(animal){ animal.position.x=mark[0]+0.95; animal.position.z=mark[2]+0.27; }
    const localShot={...shot,progress:shot?.frames?Math.min(1,frame/Math.max(1,shot.frames-1)):beat};
    moveLocation?.(frame/fps,localShot);
    if (pictures.length) {
      const pair=shot&&actorFrameMap.get(`${shot.pose??'stand'}|${shot.mood??'neutral'}`);
      const blink=(Math.floor(frame/(fps*3.7))%2)===0;
      const choice=pair?(pair[blink?1:0]??pair[0]):beat < 0.23 ? (beat > 0.16 && beat < 0.21 ? 1 : 0)
        : beat < 0.76 ? 2+Math.floor(beat*21)%3 : 5;
      actor.material.map=pictures[choice];
      if(animal) animal.material.map=pictures[animalStart+(beat>0.37&&beat<0.43 ? 1 : 0)];
      actorShadow.scale.x=shot?.pose==='walk'?1.06:1;
    }
  },dispose(){
    for (const texture of [...pictures,scene.background]) texture?.dispose();
    const resources=new Set();
    scene.traverse((node)=>{
      if (node.geometry) resources.add(node.geometry);
      if (node.material) resources.add(node.material);
      if (node.material?.map && !node.material.userData.sharedSurface && !pictures.includes(node.material.map)) resources.add(node.material.map);
      node.shadow?.dispose();
    });
    for(const resource of resources) resource.dispose();
  }};
}

export function createViceScene(canvas, settings) {
  return createLibraryScene(canvas,settings,'vice-city');
}

export function createBasicScene(canvas, settings) {
  return createLibraryScene(canvas,settings,'basic');
}

function createLibraryScene(canvas, {width,height,durationInFrames,fps=30,location,tour,preset,effects=[],castBody={},shots=[]},style){
  const basic=style==='basic';
  const catalog=basic?basicCatalog:locations;
  const presets=basic?basicLights:lighting;
  const explicitShots=Array.isArray(shots)&&shots.length>0;
  const keys=explicitShots ? [...new Set(shots.map(shot=>shot.location??location).filter(Boolean))] : location ? [location] : tour ?? (basic?['stoneBridge']:locationOrder);
  if (!Array.isArray(keys) || !keys.length) throw new Error('A tour must include at least one set');
  if (preset && !Object.hasOwn(presets,preset)) throw new Error('Unknown lighting preset: '+preset);
  for(const key of keys) if (!Object.hasOwn(catalog,key)) throw new Error('Unknown '+style+' set: '+key);
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(width,height,false);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  const aspect=width/height;
  const camera=new THREE.PerspectiveCamera(37,aspect,0.1,90);
  const framesPerSet=Math.ceil(durationInFrames/keys.length);
  const surfaces=createSurfaces();
  const shotStarts=[];
  let shotTotal=0;
  if(explicitShots) for(const shot of shots){
    if(!Number.isSafeInteger(shot.frames)||shot.frames<1) throw new Error('Each Vice City shot needs a positive frame count.');
    const key=shot.location??location;
    if(!Object.hasOwn(catalog,key)) throw new Error('Unknown '+style+' set: '+key);
    shotStarts.push({start:shotTotal,end:shotTotal+shot.frames,shot,key});
    shotTotal+=shot.frames;
  }
  if(explicitShots&&shotTotal!==durationInFrames) throw new Error('Vice City shot lengths must add up to durationInFrames.');
  const stages=keys.map((key)=>stage(key,preset,durationInFrames,fps,surfaces,castBody,style,explicitShots?shots.filter(shot=>(shot.location??location)===key):[]));
  const stageByKey=new Map(keys.map((key,index)=>[key,stages[index]]));
  const indexFor=(frame)=>explicitShots?0:Math.min(stages.length-1,Math.floor(Math.max(0,frame)/framesPerSet));
  let override=null;
  let request=0;
  return {
    ready:Promise.all(stages.map((item)=>item.ready)),
    async setLook(mode,frame){
      const index=indexFor(frame);
      const revision=++request;
      if(override?.index===index&&override.mode===mode) return;
      if(!mode){
        override?.item.dispose();override=null;
        return;
      }
      if(!Object.hasOwn(presets,mode)) throw new Error('Unknown lighting preset: '+mode);
      const item=stage(keys[index],mode,framesPerSet,fps,surfaces,castBody,style);
      try{
        await item.ready;
        if(revision!==request){item.dispose();return;}
      }catch(error){item.dispose();throw error;}
      override?.item.dispose();
      override={index,mode,item};
    },
    drawFrame(frame){
      const index=indexFor(frame);
      const scheduled=explicitShots?(shotStarts.find(item=>frame<item.end)??shotStarts.at(-1)):null;
      const shot=scheduled?.shot;
      const current=override?.index===index?override.item:(scheduled?stageByKey.get(scheduled.key):stages[index]);
      const {shake,flash}=beatEffectsAt(frame,effects);
      renderer.toneMappingExposure=current.rig.exposure+flash;
      current.draw(camera,scheduled?frame-scheduled.start:frame%framesPerSet,aspect,shake,shot);
      renderer.render(current.scene,camera);
    },
    dispose(){
      request++;
      override?.item.dispose();
      for (const item of stages) item.dispose();
      surfaces.dispose();
      renderer.dispose();
    },
  };
}
