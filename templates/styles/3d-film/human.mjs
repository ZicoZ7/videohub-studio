import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { smooth } from './motion.mjs';
import { cast,leadActor } from './catalog.mjs';
import {buildFace} from './face.mjs';
import {bodyControls, gaitFor} from './body.mjs';
import {buildWardrobe} from './dress.mjs';
import {poseMoods} from './shared-performance.mjs';
import {handheld} from './handheld.mjs';
import {bodyProfile,personHeight,reshapeBody} from './physique.mjs';
import {stagedActions} from './actions.mjs';
import {loadLightClothing} from './light-clothing.mjs';
import {sculptIdentity,straightenTaylor} from './identity.mjs';
const motions = {
  sit:['Sit_Stand',0],
};
const keys = (value,key,otherwise) => Object.hasOwn(value,key) ? value[key] : otherwise;
const axis = new T.Vector3(1,0,0);
const yawAxis = new T.Vector3(0,1,0);
const lookAngles = {left:[.30,0],right:[-.30,0],down:[0,.22],bowed:[0,.70],up:[0,-.16]};

export async function loadHuman(file, base){
  const identity=cast[file];
  const rig=identity?.file ?? file;
  const loader=new GLTFLoader();
  const rigged=['maya','sam','harper'].includes(rig);
  const [gltf,lightClothing,hairSource]=await Promise.all([
    loader.loadAsync(base+rig+'.glb'),
    rigged?loadLightClothing(base):null,
    identity?.hairModel?loader.loadAsync(base+file+'.glb'):null,
  ]);
  return {...gltf,lightClothing,hairSource:hairSource?.scene};
}
export function humanFile(name){
  const spec=keys(cast,name,cast[leadActor]);
  return spec.hairModel?name:spec.file;
}
export function createHuman(parent, name, gltf, wardrobe=0, size={}){
  const spec = keys(cast,name,cast[leadActor]);
  const root = new T.Group();
  const character = clone(gltf.scene);
  const height=personHeight(spec.tall,size.height);
  root.add(character);
  parent.add(root);
  character.traverse(object=>{
    if(!spec.posed && /^(Phone|Briefcase)$/i.test(object.name)) object.visible=false;
    if(!object.isMesh) return;
    object.castShadow=true;
    object.receiveShadow=true;
    object.frustumCulled=false;
  });
  if(spec.posed){
    const dispose=spec.faceForward?straightenTaylor(character):()=>{};
    const bounds=new T.Box3().setFromObject(character,true);
    const scale=height/(bounds.max.y-bounds.min.y);
    character.scale.setScalar(scale);
    character.position.y=-bounds.min.y*scale;
    return {root,height:height/1.81,setWardrobe(){},dispose,pose(_time,{facing=0,position=[0,0,0]}={}){
      root.position.fromArray(position);
      root.rotation.y=facing;
    }};
  }
  const mixer = new T.AnimationMixer(character);
  const actions=new Map(gltf.animations.map(clip=>[clip.name,mixer.clipAction(clip)]));
  let current=actions.get('Idle_Standing');
  current.play();
  mixer.setTime(0);
  character.updateMatrixWorld(true);
  const bounds = new T.Box3().setFromObject(character,true);
  const scale=height/(bounds.max.y-bounds.min.y);
  character.scale.setScalar(scale);
  character.position.y=-bounds.min.y*scale;
  const body=bodyControls(root,character);
  const profile=bodyProfile(size.bodyType ?? spec.bodyType);
  const shaped=reshapeBody(character,profile);
  const disposeIdentity=sculptIdentity(character,name,gltf.hairSource,spec.hairModel);
  const face=buildFace(character);
  const clothes=buildWardrobe(character,bounds.max.y-bounds.min.y,gltf.lightClothing,profile,
    spec.file,bounds.min.y,spec.outfits[0]?.[1],spec.sportShoes);
  const hand=character.getObjectByName('hand_r');
  const equipment=new Map();
  function setWardrobe(value){
    const first=spec.outfits[0]?.[1] ?? 'original';
    const key=typeof value==='string'?value:spec.outfits[value]?.[1];
    clothes.select(spec.outfits.some(([,id])=>id===key)?key:first);
  }
  setWardrobe(wardrobe);
  const head=character.getObjectByName('head');
  const spine=character.getObjectByName('spine_03');
  const clipHead=head.quaternion.clone();
  const clipSpine=spine.quaternion.clone();
  const adjustment=new T.Quaternion();
  const bodyFacing=new T.Quaternion(), sampledHead=new T.Quaternion(), parentFacing=new T.Quaternion();
  const neutralHead=head.getWorldQuaternion(new T.Quaternion());
  const desiredHead=new T.Quaternion();
  const headTurn=new T.Quaternion();
  function pose(time,{pose:sharedPose,action=sharedPose??'stand',mood,expression=mood??poseMoods[action]??'neutral',look='forward',headPitch,mouth,blink,blinkFrames=[],mouthCues=[],facing=0,recline=0,position=[0,0,0],speed,phase=0,inPlace=false,showProp=true,handProp,handTargets,footTargets,fps=30}={}){
    // The mixer can skip unchanged samples. Restore its previous sample before applying a new additive pose.
    head.quaternion.copy(clipHead);
    spine.quaternion.copy(clipSpine);
    body.restore();
    const [clip,metersPerSecond,rate=1]=keys(motions,action,['Idle_Standing',0]);
    const gait=gaitFor(action);
    const animation=actions.get(clip);
    if(animation!==current){
      current.stop();
      current=animation;
      current.reset().play();
    }
    mixer.setTime((phase+time*rate)%current.getClip().duration);
    body.record();
    clipHead.copy(head.quaternion);
    clipSpine.copy(spine.quaternion);
    const tilt=smooth((time-.30)/.65);
    const travelSpeed=speed ?? (gait?.speed ?? metersPerSecond)*scale*rate;
    const travel=inPlace?0:time*travelSpeed;
    root.position.set(position[0]+Math.sin(facing)*travel,position[1],position[2]+Math.cos(facing)*travel);
    const heading=facing+(action==='turn'?.79*tilt:0);
    root.rotation.set(0,heading,action==='fall'?.54*smooth(time/.66):action==='lean'?.12*smooth(time/.45):0);
    const stage=stagedActions[action];
    const propId=handProp ?? stage?.prop ?? 'fieldCase';
    const carry=action==='carry'||action==='hold'||action==='raise';
    const visibleProp=showProp&&Object.hasOwn(handheld,propId)&&(carry||stage?.prop);
    body.apply(time,{action,scale:height/1.70,facing:heading,speed:travelSpeed,gaitTime:time+phase,handProp:visibleProp?propId:undefined,handTargets,footTargets});
    const frame=Math.floor(time*fps+1e-6);
    face.apply(time,{expression,mouth:mouthCues.find(({from,to})=>from<=frame && frame<to)?.shape ?? mouth,blink:blink || blinkFrames.some(start=>start<=frame && frame<start+3)});
    const [yaw,lookPitch]=keys(lookAngles,look,[0,0]);
    let pitch=(headPitch??lookPitch)+(action==='inspect' || expression==='concerned'?.105*tilt:0);
    if(action==='react' || expression==='surprised'){
      const beat=smooth((time-.35)/.24)-.55*smooth((time-.9)/.68);
      spine.quaternion.multiply(adjustment.setFromAxisAngle(axis,-.035*beat));
      pitch-=.12*beat;
    }
    // Keep the gaze aligned to the actor's heading, with only a small amount of gait motion.
    root.getWorldQuaternion(bodyFacing);
    head.getWorldQuaternion(sampledHead).premultiply(parentFacing.copy(bodyFacing).invert());
    desiredHead.copy(neutralHead).slerp(sampledHead,travelSpeed>0?.15:0);
    desiredHead.premultiply(adjustment.setFromAxisAngle(axis,pitch));
    desiredHead.premultiply(adjustment.setFromAxisAngle(yawAxis,yaw));
    head.parent.getWorldQuaternion(parentFacing).invert();
    head.quaternion.copy(parentFacing.multiply(bodyFacing).multiply(desiredHead));
    const phone=action==='phoneCall'&&!handTargets?.[0]
      ? body.answerPhone(time,height/1.7,root.worldToLocal(head.getWorldPosition(new T.Vector3())),
        headTurn.copy(neutralHead).invert().premultiply(desiredHead))
      : null;
    for(const object of equipment.values()) object.visible=false;
    if(visibleProp){
      const equipmentSpec=handheld[propId];
      if(!equipment.has(propId)){
        const model=new T.Group();
        model.name=equipmentSpec.name;
        root.add(model);
        equipmentSpec.build(model);
        equipment.set(propId,model);
      }
      const model=equipment.get(propId);
      model.visible=true;
      if(phone&&propId==='phone'){
        model.position.copy(phone.position);
        model.quaternion.copy(phone.headTurn);
        model.scale.setScalar(height/1.7);
      }else if(carry&&(propId==='phone'||propId==='torch')){
        const grip=body.handheldGrip(propId);
        model.position.copy(grip.position);
        model.quaternion.copy(grip.rotation);
        model.scale.setScalar(height/1.7);
      }else{
        model.position.copy(root.worldToLocal(hand.localToWorld(new T.Vector3(...equipmentSpec.grip))));
        if(stage?.lift && time<stage.lift){model.position.y=.34;model.position.z=.45;}
        model.rotation.set(0,propId==='fieldCase'?.18:-.35,0);
        model.scale.setScalar(1);
      }
    }
    if(recline) root.rotateX(recline);
  }
  function dispose(){
    mixer.stopAllAction();
    mixer.uncacheRoot(character);
    face.dispose();
    shaped.forEach(geometry=>geometry.dispose());
    clothes.dispose();
    disposeIdentity();
  }
  return {root,height:height/1.81,pose,setWardrobe,dispose,
    gripPhone:(rotation)=>body.handheldGrip('phone',rotation)};
}
