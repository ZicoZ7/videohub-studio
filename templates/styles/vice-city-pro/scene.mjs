import * as THREE from 'three';
import {HUMAN_HEIGHT,fixtures,lightSet,lighting,locations,props} from '../vice-city/sets.mjs';
import {attachFinish,createProSurfaces,refineFixtures} from './materials.mjs';
import {bevelPropBoxes,deepenLocation,placeRemodeledProp,remodelProp,remodeledProps} from './architecture.mjs';
import {addRain} from '../vice-city/weather.mjs';
import {beatEffectsAt,cameraMotionAt} from '../vice-city/performance.mjs';
import {gaitRates} from '../wojak-pro/gait.mjs';
import {animals,cast} from './cast.mjs';
import {heightMultiplier,withWardrobe} from './studio.mjs';
import {createCharacterRenderer} from './volume.mjs';
import {dressProLocation,proProps} from './detail.mjs';
const allProps={...props,...proProps,...remodeledProps};

const tourDefault=['marina','photoLab','signShop','garage'];
const bodySizes={dog:48,cat:48,bird:34,pelican:79,iguana:22,flamingo:97};
const castUnit=HUMAN_HEIGHT/(170*heightMultiplier+79);
const nightTint={day:[1.05,1.00,.92],golden:[1.12,.95,.83],night:[.86,.84,1.06],
  overcast:[.95,1,1.08],rain:[.87,.95,1.13]};
const shortProps=['photoEnlarger','marinaRadio','paintKit','roofPractical','equipmentCase','reel','cassette','stool','planter','taxi','jazzDoor','jazzLamp','jazzBottle','jazzCup'];
const displayWords=value=>value.replace(/^jazz/,'Period ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
const closeAt={
  marina:{camera:[1.8,1.66,3.3],aim:[.35,1.16,.42],fov:37},
  photoLab:{camera:[2.05,1.52,3.1],aim:[.6,1.2,.48],fov:36},
  signShop:{camera:[1.58,1.52,3.7],aim:[.38,1.19,.75],fov:34},
  garage:{camera:[2.18,1.58,3.7],aim:[.72,1.18,.67],fov:36},
};
export const showcase=[
  {name:'Wavecrest Marina',location:'marina',frames:115,pose:'hold',mood:'determined',camera:[4.58,2.58,7.72],aim:[.40,1.72,-.9]},
  {name:'Solana Photo Lab',location:'photoLab',frames:105,pose:'present',mood:'happy',camera:[3.29,2.49,6.98],aim:[.225,1.63,-.91]},
  {name:'Maribel Sign Shop',location:'signShop',frames:110,pose:'hold',mood:'skeptical',camera:[3.0,2.42,6.73],aim:[-.29,1.67,-.62]},
  {name:'Indigo Garage',location:'garage',frames:105,pose:'point',mood:'neutral',camera:[4.21,2.32,7.54],aim:[.18,1.42,-1.1]},
  ...Object.entries(locations).filter(([id])=>!tourDefault.includes(id)).map(([location,spec])=>({name:spec.name,location,frames:75})),
  ...tourDefault.map(location=>({name:'Demo · '+locations[location].name+' portrait',location,frames:80,
    ...closeAt[location],actors:[{id:locations[location].actor,pose:'stand',mood:'happy',showProp:false}]})),
  {name:'Demo · Dev walking',location:'marina',frames:120,...closeAt.marina,
    camera:[2.2,1.15,4.7],aim:[.4,.94,.45],
    actors:[{id:'dev',pose:'walk',animate:true,travel:.22,yaw:.16,showProp:false}]},
  ...[...new Set([...shortProps.filter(id=>Object.hasOwn(allProps,id)),...Object.keys(allProps)])]
    .map(prop=>({name:'Prop · '+displayWords(prop),prop,frames:84})),
];

function groundContact(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(32,32,2,32,32,32);
  gradient.addColorStop(0,'rgba(36,25,52,.55)');gradient.addColorStop(.53,'rgba(36,25,52,.28)');
  gradient.addColorStop(1,'rgba(36,25,52,0)');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(canvas);
}

function finish(color,glow,surface){
  // Preserve base Vice City colors. Strengthen rather than replace the period finishes.
  const c=new THREE.Color(color);
  if(!glow&&surface) c.lerp(new THREE.Color(({plaster:0xe5bfa7,stucco:0xe5bfa7,concrete:0xb9a0a0,
    terrazzo:0xc7a7a7,metal:0x858092,wood:0xb78969,glass:0x69a4ab})[surface]??color),.092);
  return {color:c.getHex(),glow};
}
function disposeScene(scene){
  const resources=new Set();
  scene.traverse(object=>{
    if(object.geometry) resources.add(object.geometry);
    if(object.material) resources.add(object.material);
    if(object.material?.map&&!object.material.userData.sharedSurface) resources.add(object.material.map);
    if(object.shadow) resources.add(object.shadow);
  });
  if(scene.background?.isTexture) resources.add(scene.background);
  for(const resource of resources) resource.dispose();
}
function valueAt(cues,time,value){
  if(!cues?.length) return value;
  let prev={at:0,value:value??cues[0].value};
  for(const next of cues){
    if(time>=next.at){prev=next;continue;}
    const f=THREE.MathUtils.clamp((time-prev.at)/(next.at-prev.at),0,1);
    return THREE.MathUtils.lerp(prev.value,next.value,f*f*(3-2*f));
  }
  return prev.value;
}
function shotActors(shot,loc){
  if(shot.actors) return shot.actors;
  if(!loc?.actor) return [];
  const [x,y,z]=shot.mark??loc.mark;
  return [
    {id:loc.actor,mark:[x,y,z],pose:shot.pose,mood:shot.mood},
    ...(loc.animal?[{id:loc.animal,mark:[x+.96,y,z+.24],pose:'move',animate:true}]:[]),
    ...(shot.location==='breakwater'?[{id:'niko',pose:'lean',mark:[-2.4,0,-.18]},
      {id:'dix',pose:'think',mark:[-1.15,0,.37]},{id:'brick',pose:'brace',mark:[2.35,0,.12]}]:[]),
  ];
}
const propPalette={day:0xd6b6a0,golden:0xd1a397,night:0x645471,overcast:0xa1a4b2,rain:0x909aaa};
function buildStage(shot,mode,surfaces) {
  const loc=locations[shot.location];
  const scene=new THREE.Scene(),rig=lightSet(scene,mode,lighting);
  scene.fog=new THREE.FogExp2(new THREE.Color(rig.horizon),rig.fog??(mode==='night'?.018:.012));
  const inside=['workroom','counter','stage','home'].includes(loc?.type);
  const geometry=new THREE.Group();scene.add(geometry);
  const g=fixtures(geometry,{surfaces,wet:rig.rain&&!inside&&!shot.prop,finish});
  let move=null,rain=null,bounds=null;
  if(shot.prop){
    if(!remodelProp(shot.prop,geometry,surfaces)){
      if(Object.hasOwn(proProps,shot.prop)) proProps[shot.prop](geometry,0,0,0);else props[shot.prop](g,0,0);
      refineFixtures(geometry,surfaces,{props:true});bevelPropBoxes(geometry);
    }
    bounds=new THREE.Box3().setFromObject(geometry);
    const center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3()).length();
    const backdrop=Math.max(44,size*30);
    const ground=new THREE.PlaneGeometry(backdrop,backdrop);
    ground.attributes.uv.array.forEach((v,i,a)=>a[i]=v*backdrop*.9);
    const tabletop=new THREE.MeshStandardMaterial({color:propPalette[mode]??propPalette.day});
    attachFinish(tabletop,surfaces,'terrazzo');tabletop.roughness=.76;tabletop.bumpScale=.004;
    const floor=new THREE.Mesh(ground,tabletop);
    floor.rotation.x=-Math.PI/2;floor.position.set(center.x,bounds.min.y-.013,center.z);
    floor.receiveShadow=true;scene.add(floor);
    const rim=new THREE.DirectionalLight(mode==='night'?0xff9ca9:0xffd6ad,1.1);
    rim.position.set(2,4,-5);scene.add(rim);
    const fill=new THREE.DirectionalLight(0xe6ddf3,.77);fill.position.set(-5,1,3);scene.add(fill);
  }else{
    g.furniture=(id,x,z)=>placeRemodeledProp(id,geometry,surfaces,x,z);
    move=loc.build(g);
    dressProLocation(shot.location,geometry);
    refineFixtures(geometry,surfaces,{wet:rig.rain&&!inside});
    deepenLocation(shot.location,geometry,surfaces,mode);
    if(rig.rain&&loc.type!=='home') rain=addRain(scene,inside);
  }
  if(mode==='night'||rig.rain){
    const practical=new THREE.PointLight(0xffbb7b,mode==='night'?56:25,13,2);
    practical.position.set(-1.7,3.3,1.5);scene.add(practical);
  }
  const people=new THREE.Group();scene.add(people);
  const light={tint:nightTint[mode]??nightTint.day,strength:mode==='night'?.78:1,
    direction:new THREE.Vector3(...rig.sun).normalize()};
  return {scene,rig,move,rain,bounds,people,light};
}

function timeline(settings){
  const {durationInFrames,location,tour,shots}=settings;
  const authored=Boolean(shots?.length);
  const keys=location?[location]:tour??tourDefault;
  if(!authored&&!keys.length) throw Error('Choose at least one Vice City Pro location.');
  const raw=authored?shots:keys.slice(0,durationInFrames).map((key,i,array)=>({location:key,
    frames:Math.floor((i+1)*durationInFrames/array.length)-Math.floor(i*durationInFrames/array.length)}));
  let cursor=0;
  const result=raw.map(item=>{
    const shot={...item,location:item.location??location};
    if(shot.prop?!Object.hasOwn(allProps,shot.prop):!Object.hasOwn(locations,shot.location))
      throw Error('Unknown Vice City Pro location or prop: '+(shot.prop??shot.location));
    if(!Number.isSafeInteger(shot.frames)||shot.frames<1) throw Error('Each shot needs a positive frame count.');
    shot.start=cursor;cursor+=shot.frames;shot.end=cursor;
    return shot;
  });
  if(cursor!==durationInFrames) throw Error('Vice City Pro shot lengths must add up to durationInFrames.');
  return result;
}

export function createViceProScene(canvas,settings){
  const {width,height,fps=30,castBody={},preset,effects=[]}=settings;
  const shots=timeline(settings);
  const find=frame=>shots.find(s=>frame<s.end)??shots.at(-1);
  const surfaces=createProSurfaces(),contact=groundContact();
  const rig=createCharacterRenderer(38,{stageOnly:true});
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(width,height,false);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  const aspect=width/height;
  const camera=new THREE.PerspectiveCamera(39,aspect,.075,100);
  let active,activeKey;
  const overrides=new Map();
  const variantFor=shot=>overrides.get(shot)??shot.preset??shot.lighting??preset??locations[shot.location]?.preset??'golden';
  const spotMat=new THREE.MeshBasicMaterial({map:contact,transparent:true,depthWrite:false,userData:{sharedSurface:true}});
  const spotGeo=new THREE.PlaneGeometry(1,1);
  const shadows=[];
  function shadow(index,x,y,z,size){
    let plane=shadows[index];
    if(!plane){
      plane=shadows[index]=new THREE.Mesh(spotGeo,spotMat);
      plane.rotation.x=-Math.PI/2;
    }
    active.scene.add(plane);
    plane.position.set(x,y+.013,z);plane.scale.set(size,size*.66,1);
  }
  function reset(){
    if(!active) return;
    for(const plane of shadows) plane.removeFromParent();
    // Rig owns actor geometries and textures; stages own only their environment.
    active.people.clear();
    disposeScene(active.scene);active=null;
  }
  return {
    ready:Promise.resolve(),
    async setLook(mode,frame){
      if(mode&&!Object.hasOwn(lighting,mode)) throw Error('Unknown lighting preset: '+mode);
      if(mode) overrides.set(find(frame),mode);else overrides.delete(find(frame));
    },
    drawFrame(frame) {
      const shot=find(frame),mode=variantFor(shot),key=(shot.prop?'prop:'+shot.prop:shot.location)+'|'+mode;
      if(!Object.hasOwn(lighting,mode)) throw Error('Unknown lighting preset: '+mode);
      if(key!==activeKey){reset();active=buildStage(shot,mode,surfaces);activeKey=key;}
      const local=frame-shot.start,time=local/fps,loc=locations[shot.location];
      const cam=cameraMotionAt(local,shot.frames),{shake,flash}=beatEffectsAt(frame,effects);
      active.people.clear();
      for(const plane of shadows) plane.removeFromParent();
      if(shot.prop){
        const center=active.bounds.getCenter(new THREE.Vector3());
        const size=active.bounds.getSize(new THREE.Vector3());
        const extent=Math.max(size.length(),.18);
        const turn=.65+cam.progress*.82;
        const radius=extent*(aspect<1?2.95:1.63);
        camera.position.set(center.x+Math.sin(turn)*radius,center.y+extent*.65,center.z+Math.cos(turn)*radius);
        camera.fov=35;
        camera.lookAt(center);
      }else{
        const [tx,ty,tz]=shot.aim??loc.aim;
        camera.position.fromArray(shot.camera??loc.camera);
        camera.position.x+=cam.truck+shake;
        camera.position.z+=cam.push;
        camera.fov=shot.fov??(aspect<1?53:39);
        camera.lookAt(tx,ty,tz);
        if(typeof active.move==='function') active.move(time,{...shot,progress:cam.progress});
        active.rain?.(local,fps);
        for(const [i,actor] of shotActors(shot,loc).entries()){
          const spec=cast[actor.id]??animals[actor.id];
          if(!spec) throw Error('Unknown Vice City Pro cast id: '+actor.id);
          const pose=actor.pose??(spec.species?'idle':'stand');
          const rate=gaitRates[pose]??1.35;
          const animate=actor.animate??(pose==='walk'||pose==='run');
          const phase=actor.phase??(animate?Math.floor(time*18+1e-6)/18*rate%1:0);
          const angle=actor.yaw??(spec.species ? .81 : .16);
          const mark=actor.mark??shot.mark??loc.mark;
          const x=mark[0]+(actor.travel??0)*time*Math.sin(angle);
          const y=mark[1]??0,z=mark[2]+(actor.travel??0)*time*Math.cos(angle);
          const scale=(actor.scale??1)*(spec.species?spec.size/bodySizes[spec.body]:castUnit);
          const blink=actor.blink??(actor.blinkFrames?.includes(local)??false);
          const cue=actor.mouthCues?.find(c=>local>=(c.from??c.frame)&&local<=(c.to??c.frame));
          const options=withWardrobe(spec,{...actor,x,y:-y,z,scale,pose,phase,yaw:angle,blink,
            mouth:cue?.mouth??cue?.shape??actor.mouth,showProp:actor.showProp??!gaitRates[pose],renderSlot:i,
            parts:{...castBody[actor.id],...actor.parts},effectTime:time,
            emotionIntensity:valueAt(actor.emotionCues,time,actor.emotionIntensity),
            exertion:valueAt(actor.exertionCues,time,actor.exertion??(pose==='run'?Math.min(.8,time*.15):undefined))});
          rig.placeOnStage(active.people,spec,options,heightMultiplier,active.light);
          shadow(i,x,y,z,spec.species?Math.max(.28,spec.size):.93);
        }
      }
      camera.updateProjectionMatrix();
      renderer.toneMappingExposure=active.rig.exposure+flash;
      renderer.render(active.scene,camera);
    },
    dispose(){
      reset();spotGeo.dispose();spotMat.dispose();contact.dispose();surfaces.dispose();rig.dispose();renderer.dispose();renderer.forceContextLoss();
    },
  };
}

