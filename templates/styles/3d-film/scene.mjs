import * as T from 'three';
import {createHuman, humanFile, loadHuman} from './human.mjs';
import {leadActor} from './catalog.mjs';
import {sets} from './sets.mjs';
import {smooth} from './motion.mjs';
import {corridor, signalRoom} from './signal.mjs';
import {sharedSets} from './home-adapter.mjs';
import {propStage, stageProps} from './props.mjs';
import {detailedSets} from './room-dressing.mjs';
import {suitcaseSets} from './suitcase-sets.mjs';
import {conferenceRoom} from './conference-room.mjs';
import {auditorium} from './auditorium.mjs';
import {mysterySets} from './mystery-film-sets.mjs';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {BokehPass} from 'three/addons/postprocessing/BokehPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const looks = {
  day: {sky:0xa9bcc7,fog:0xb6c5c6,fill:0xdee9ff,ground:0x776453,key:0xffe1af,ambient:1.9,power:2.4,direction:[-3,6,5]},
  golden:{sky:0xd49367,fog:0xb8998d,fill:0xaca9f5,ground:0x8b5d4a,key:0xffbc75,ambient:1.45,power:2.7,direction:[-6,3,2]},
  night:{sky:0x152035,fog:0x263349,fill:0x7493cb,ground:0x473d62,key:0x9dbcf9,ambient:1.05,power:1.12,direction:[-5,4,-1]},
  overcast:{sky:0x8897a4,fog:0x929fa7,fill:0xc7d9e5,ground:0x73776d,key:0xd9e5ea,ambient:2.12,power:1.21,direction:[-2,7,3]},
  rain:{sky:0x4c596b,fog:0x596d76,fill:0xa1bfd3,ground:0x5b6f6c,key:0xd5e6ef,ambient:1.72,power:.99,direction:[-2,7,3]},
  signal:{sky:0x121825,fog:0x202936,fill:0x99b9e3,ground:0x5c4b3b,key:0xded1b2,ambient:.59,power:.35,direction:[-3,6,4]},
};
const availableSets={...sets,...sharedSets,...detailedSets,...suitcaseSets,...mysterySets,conferenceRoom,auditorium,corridor:{build:corridor,look:'signal'},signalRoom:{build:signalRoom,look:'signal'},propStage:{build:propStage,look:'day'}};

const cameras = {
  establish: {from:[3.9,2.1,5.1],to:[3.4,1.86,4.76], aim:[0,1,0],fov:38},
  track: {from:[2.20,1.15,3.45],to:[2.62,1.24,3.20], aim:[0,1.04,0],fov:37,follow:true},
  low: {from:[-2.2,.62,3.25],to:[-1.73,.76,3.28],aim:[0,1.00,0],fov:38,follow:true},
  reaction:{from:[.87,1.67,2.03],to:[.62,1.68,1.62], aim:[0,1.64,0],fov:35,follow:true},
  orbit:{from:[2.84,1.52,3.36],to:[-2.48,1.73,3.59], aim:[0,1.01,0],fov:41,follow:true},
  insert:{from:[.76,.72,1.49],to:[.45,.60,1.10], aim:[0,0,0],fov:35,prop:true},
  object:{from:[.31,.31,4.2],to:[-.37,.23,3.18], aim:[0,0,0],fov:43,prop:true},
  overhead:{from:[2.2,5,3.25],to:[1.98,4.41,2.92], aim:[0,.82,0],fov:40,follow:true},
  trailing:{from:[-.43,2.28,-2.48],to:[-.28,2.01,-1.93],aim:[0,1.02,.11],fov:49,follow:true},
  portrait:{from:[-.57,1.24,1.43],to:[-.37,1.31,1.18],aim:[0,1.48,0],fov:33,follow:true},
  macro:{from:[.34,.18,.81],to:[.24,.105,.63],aim:[0,0,0],fov:30,prop:true},
  asset:{from:[1.04,.63,1.8],to:[.75,.58,1.95],aim:[0,0,0],fov:34,prop:true},
};
const entry = (table,key,fallback) => Object.hasOwn(table,key) ? table[key] : table[fallback];

function createRain(scene){
  const count=800;
  const positions=new Float32Array(count*6);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
  const rain=new T.LineSegments(geometry,new T.LineBasicMaterial({color:0xc2d8e6,transparent:true,opacity:.27,depthWrite:false}));
  rain.frustumCulled=false;
  scene.add(rain);
  const fraction=(x)=>x-Math.floor(x);
  function draw(time,visible){
    rain.visible=visible;
    if(!visible) return;
    for(let i=0;i<count;i++){
      const y=fraction(i*.359-time*(.85+i%7*.025))*6.3;
      const x=(fraction(i*.618)*2-1)*8-y*.11;
      const z=(fraction(i*.4327)*2-1)*9;
      positions.set([x,y,z,x-.022,y-.20,z],i*6);
    }
    geometry.attributes.position.needsUpdate=true;
  }
  return draw;
}
const defaultShot={set:'corridor',actor:leadActor,action:'walk',camera:'trailing',position:[0,0,-2]};

export function createFilmScene(canvas, settings) {
  const {width,height,fps,durationInFrames} = settings;
  const renderer = new T.WebGLRenderer({canvas, antialias:true, preserveDrawingBuffer:true});
  renderer.setSize(width,height,false);
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.1;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  const world = new T.Scene();
  world.background=new T.Color();
  world.fog=new T.Fog(0x000000,9,32);
  const camera=new T.PerspectiveCamera(38,width/height,.06,65);
  let composer, bokeh, output;
  const ambient=new T.HemisphereLight();
  world.add(ambient);
  const sun=new T.DirectionalLight();
  sun.castShadow=true;
  sun.shadow.mapSize.set(1536,1536);
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:26});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.022;
  sun.shadow.bias=-.00025;
  world.add(sun);
  const rim=new T.DirectionalLight(0xc8e4fb,.65);
  rim.position.set(2,4,-5);
  world.add(rim);
  const bounce=new T.DirectionalLight(0xffdbc1,.55);
  bounce.position.set(2,2,5);
  world.add(bounce);
  const rain = createRain(world);
  const input = settings.shots?.length ? settings.shots : [{...defaultShot,frames:durationInFrames}];
  const baseURL=settings.assetsBase.endsWith('/')?settings.assetsBase:settings.assetsBase+'/';
  let nextFrame=0;
  const stages=new Map();
  const actors=new Map();
  const models=new Map();
  const shots=input.map((shot,index)=>{
    if(!Number.isInteger(shot.frames) || shot.frames<1) throw new Error('3D Film shot '+(index+1)+' needs a positive integer frames value.');
    const name=Object.hasOwn(availableSets,shot.set) ? shot.set : 'corridor';
    const cast=shot.actors ?? [shot];
    const castRigs=cast.map((config,actorIndex)=>{
      const wardrobe=config.wardrobe ?? config.outfit ?? 0;
      const key=JSON.stringify([actorIndex,config.actor ?? leadActor,wardrobe,config.bodyType,config.height]);
      const file=humanFile(config.actor);
      if(!models.has(file)) models.set(file,loadHuman(file,baseURL));
      return {config,key,file,wardrobe};
    });
    const start=nextFrame;
    nextFrame+=shot.frames;
    return {start,end:nextFrame,shot,castRigs,name,index};
  });
  if(nextFrame!==durationInFrames) throw new Error('3D Film shot lengths must add up to durationInFrames.');
  const ready=Promise.all(models.values()).then(async ()=>{
    for(const {castRigs} of shots) for(const actor of castRigs){
      if(!actors.has(actor.key)) actors.set(actor.key,createHuman(world,actor.config.actor,await models.get(actor.file),actor.wardrobe,actor.config));
      actor.rig=actors.get(actor.key);
    }
  });
  const startPos=new T.Vector3(), endPos=new T.Vector3(), aim=new T.Vector3(), base=new T.Vector3(), shift=new T.Vector3(), propSize=new T.Vector3();
  let override;
  let lighting;
  let activeStage,activeProps;
  function getStage(name){
    if(!stages.has(name)){
      const group=new T.Group();
      world.add(group);
      const set=availableSets[name];
      const {target,animate}=set.build(group);
      stages.set(name,{group,target,animate,set});
    }
    return stages.get(name);
  }
  function useLook(key){
    if(key===lighting) return;
    lighting=key;
    const look=looks[key];
    world.background.setHex(look.sky);
    world.fog.color.setHex(look.fog);
    ambient.color.setHex(look.fill);
    ambient.groundColor.setHex(look.ground);
    ambient.intensity=look.ambient;
    sun.color.setHex(look.key);
    sun.position.fromArray(look.direction);
    sun.intensity=look.power;
    rim.intensity=key==='signal'?.24:key==='night'?.58:.61;
    bounce.intensity=key==='signal'?.17:key==='night'?.60:.39;
  }
  function drawFrame(frame){
    const item=shots.find(item=>frame<item.end) ?? shots.at(-1);
    const {start,end,castRigs,name,index}=item;
    const time=Math.max(0,frame-start)/fps;
    const progress=smooth((frame-start)/Math.max(1,end-start-1));
    const direction=settings.directShot?.({index,frame,time,progress}) ?? {};
    const shot={...item.shot,...direction};
    const stage=getStage(name);
    const props=item.props ??= stageProps(world,shot.props);
    if(activeStage!==stage){
      if(activeStage) activeStage.group.visible=false;
      stage.group.visible=true;
      activeStage=stage;
    }
    if(activeProps!==props){
      if(activeProps) activeProps.group.visible=false;
      props.group.visible=true;
      activeProps=props;
    }
    for(const actor of actors.values()) actor.root.visible=false;
    castRigs.forEach(({config,rig},index)=>{
      const blocking=direction.blocking?.[index];
      if(blocking===false) return;
      rig.root.visible=true;
      config={...config,...blocking};
      const position=config.position ?? [index*.95,name==='bridge'?.70:0,0];
      rig.pose(config.poseTime??time,{...config,position,fps});
    });
    const key=override || (Object.hasOwn(looks,shot.look) ? shot.look : stage.set.look);
    useLook(key);
    const [fogNear,fogFar]=shot.fogRange??(key==='rain'?[5,22]:[9,32]);
    world.fog.near=fogNear;
    world.fog.far=fogFar;
    rain(frame/fps,key==='rain' && stage.set.outdoor);
    stage.animate?.(time,shot);
    for(const animate of props.animations) animate(time);
    const angle=shot.camera ? entry(cameras,shot.camera,'establish') : stage.set.preview ?? cameras.establish;
    const subject=castRigs[0]?.rig;
    if(shot.camera==='asset' && props.bounds) props.bounds.getCenter(base);
    else if(shot.target || angle.prop) base.fromArray(shot.target ?? stage.target);
    else if(angle.follow && subject) base.copy(subject.root.position);
    else base.fromArray(shot.target ?? [0,name==='bridge'?.70:0,0]);
    const aspect=width/height;
    // Keep both the vertical headroom and a useful horizontal field in portrait.
    const assetScale=shot.camera==='asset' && props.bounds?props.bounds.getSize(propSize).length()*.91:1;
    const cropScale=Math.max(1,.68/aspect)*(shot.distance ?? 1)*assetScale;
    const azimuth=shot.azimuth ?? 0;
    shift.set(0,1,0);
    startPos.fromArray(shot.from ?? angle.from).multiplyScalar(cropScale);
    endPos.fromArray(shot.to ?? angle.to).multiplyScalar(cropScale);
    if(shot.camera==='orbit'){
      const startAngle=Math.atan2(startPos.x,startPos.z), endAngle=Math.atan2(endPos.x,endPos.z);
      const rotation=T.MathUtils.lerp(startAngle,endAngle,progress);
      const radius=T.MathUtils.lerp(Math.hypot(startPos.x,startPos.z),Math.hypot(endPos.x,endPos.z),progress);
      startPos.set(Math.sin(rotation)*radius,T.MathUtils.lerp(startPos.y,endPos.y,progress),Math.cos(rotation)*radius);
    } else startPos.lerp(endPos,progress);
    camera.position.copy(startPos.applyAxisAngle(shift,azimuth)).add(base);
    aim.fromArray(shot.aim ?? angle.aim);
    if(angle.follow && subject) aim.y*=subject.height;
    camera.lookAt(aim.add(base));
    camera.fov=shot.fov ?? angle.fov;
    camera.updateProjectionMatrix();
    if(shot.focus){
      if(!composer){
        composer=new EffectComposer(renderer);
        composer.addPass(new RenderPass(world,camera));
        bokeh=new BokehPass(world,camera,{aperture:.0025,maxblur:.009});
        composer.addPass(bokeh);
        output=new OutputPass();
        composer.addPass(output);
      }
      bokeh.uniforms.focus.value=camera.position.distanceTo(aim);
      composer.render(0);
    } else renderer.render(world,camera);
  }
  return {
    ready,drawFrame,
    setLook(key,frame){override=Object.hasOwn(looks,key) ? key : undefined; drawFrame(frame);},
    dispose(){
      // Shared materials and primitive geometries are cached at module level.
      world.traverse(item=>{if(item.isLineSegments){item.geometry.dispose();item.material.dispose();}});
      for(const actor of actors.values()) actor.dispose();
      bokeh?.dispose();
      output?.dispose();
      composer?.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
