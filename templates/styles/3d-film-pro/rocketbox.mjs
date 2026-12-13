import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
export const rocketboxCast=Object.freeze(Object.fromEntries([
 ['Business_Male_02','Navy suit'],['Business_Male_03','Charcoal suit'],['Business_Male_06','Office shirt and tie'],
 ['Business_Female_01','Business attire 01'],['Business_Female_03','Business attire 03'],
 ['Male_Adult_01','Casual polo and shorts'],['Male_Adult_09','Casual T-shirt and jeans'],['Male_Adult_17','Casual jacket and jeans'],
 ['Female_Adult_07','Casual everyday outfit'],['Sports_Male_04','Sleeveless athletic outfit'],['Sports_Female_01','Athletic outfit'],
].map(([id,label])=>[id,{label,bank:id.includes('Female')?'female':'male'}])));
export const leadActor='Business_Male_02';
export const rocketboxActions=Object.freeze(['idle','idle_breathe','idle_look_around','yawn','walk','stroll','walk_start','walk_stop','turn_left_90','turn_right_90','sit_down_chair','sit_chair_idle','stand_up_chair','sit_down_table','sit_table_idle','stand_up_table','talk','listen','wave','phone_talk','phone_text','drink','newspaper','knock_door','work_table']);
const repeating=new Set(['idle','idle_breathe','walk','stroll','sit_chair_idle','sit_table_idle','talk','listen','phone_talk','phone_text','newspaper','work_table']);
const walking=new Set(['walk','stroll','walk_start','walk_stop']);
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const files=new Map();
const key=(v)=>String(v).toLowerCase().replace(/[^a-z0-9]/g,'');
export function humanFile(actor=leadActor){
 if(!Object.hasOwn(rocketboxCast,actor))throw Error('3D Film Pro requires a Rocketbox cast ID: '+actor);
 return actor;
}
function load(filename,base){
 const full=new URL(filename,base).href;
 if(!files.has(full))files.set(full,loader.loadAsync(full).catch(error=>{files.delete(full);throw error;}));
 return files.get(full);
}
export async function loadHuman(actor,base){
 const [model,motion]=await Promise.all([load(actor+'.mid.glb',base),load('rocketbox-anims-'+rocketboxCast[actor].bank+'.glb',base)]);
 return {model,motion};
}
const facial={
 calm:{},attentive:{BrowInnerUp:.19,EyeWideLeft:.12,EyeWideRight:.12},
 concerned:{BrowInnerUp:.34,BrowDownLeft:.21,BrowDownRight:.21,MouthFrownLeft:.16,MouthFrownRight:.16},
 surprised:{BrowInnerUp:.43,EyeWideLeft:.32,EyeWideRight:.32,JawOpen:.19},
 pleased:{MouthSmileLeft:.39,MouthSmileRight:.33,CheekSquintLeft:.11,CheekSquintRight:.11},
 skeptical:{BrowOuterUpLeft:.33,MouthSmileLeft:.19},
};
export function createHuman(world,actor,{model,motion},wardrobe,config={}){
 if(wardrobe!==0&&wardrobe!=='original'&&wardrobe!==undefined)throw Error('Rocketbox wardrobe is authored into each model; choose an outfit-bearing cast ID.');
 if(config.bodyType||config.height)throw Error('3D Film Pro keeps the native Rocketbox body proportions; choose an appropriate cast ID.');
 actor=actor??leadActor;
 const root=clone(model.scene),byName=new Map(),shapeMeshes=[],rest=[];
 root.traverse(o=>{
  if(o.isBone){byName.set(key(o.name),o);rest.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]);}
  if(o.isSkinnedMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;}
  if(o.morphTargetDictionary)shapeMeshes.push(o);
 });
 world.add(root);
 const span=new T.Box3().setFromObject(root),height=(span.max.y-span.min.y)/1.70,travel=new T.Vector3(),up=new T.Vector3(0,1,0);
 const actionMap=new Map(motion.animations.map(clip=>{
  const tracks=clip.tracks.map(track=>{
   const at=track.name.lastIndexOf('.');
   return [byName.get(key(track.name.slice(0,at))),track.name.slice(at+1),track.createInterpolant()];
  }).filter(([b,prop])=>b&&['position','quaternion'].includes(prop));
  const trans=tracks.find(([,prop])=>prop==='position')?.[2];
  const init=trans?Array.from(trans.evaluate(0)):[0,0,0],end=trans?Array.from(trans.evaluate(clip.duration-1e-5)):init;
  return [clip.name,{duration:clip.duration,tracks,init,delta:[end[0]-init[0],0,end[2]-init[2]]}];
 }));
 if(config.action&&!actionMap.has(config.action))throw Error('No Rocketbox action named '+config.action+' on '+actor);
 function pose(seconds,settings={}){
  const name=settings.action??settings.pose??'idle_breathe',clip=actionMap.get(name);
  if(!clip)throw Error('Unknown Rocketbox action '+name+' for '+actor);
  const t=Math.max(0,(seconds+(settings.phase??0))*(settings.rate??1)),loop=settings.loop??repeating.has(name);
  const lap=loop?Math.floor(t/clip.duration):0,local=loop?t%clip.duration:Math.min(t,clip.duration-1e-6);
  for(const [o,p,q,s] of rest){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);}
  travel.set(0,0,0);
  const authoredRoot=settings.rootMotion!==false;
  for(const [o,prop,it] of clip.tracks){
   const current=it.evaluate(local);
   if(prop==='quaternion'){o.quaternion.fromArray(current).normalize();continue;}
   if(authoredRoot){o.position.fromArray(current);travel.x=lap*clip.delta[0];travel.z=lap*clip.delta[2];}
   else o.position.set(clip.init[0],current[1],clip.init[2]);
  }
  const angle=settings.facing??0;root.rotation.set(0,angle,0);
  if(!authoredRoot&&walking.has(name)&&Number.isFinite(settings.speed))travel.z=t*settings.speed;
  root.position.fromArray(settings.position??[0,0,0]).add(travel.applyAxisAngle(up,angle));
  for(const o of shapeMeshes){
   const {morphTargetDictionary:d,morphTargetInfluences:weights}=o;
   weights.fill(0);
   const shape={...facial[settings.expression??settings.mood??'calm'],...settings.face};
   if(Number.isFinite(settings.blink)){shape.EyeBlinkLeft=settings.blink;shape.EyeBlinkRight=settings.blink;}
   if(Number.isFinite(settings.mouth))shape.JawOpen=settings.mouth;
   for(const [k,i] of Object.entries(d)){
    const w=shape[k]??shape[k.replace(/^AK_\d+_/,'')];
    if(Number.isFinite(w))weights[i]=T.MathUtils.clamp(w,0,1);
   }
  }
  root.updateMatrixWorld(true);
 }
 globalThis.rocketboxProAudit??={};
 globalThis.rocketboxProAudit[actor]={bones:byName.size,fingers:rest.filter(([o])=>/finger/i.test(o.name)).length,faceShapes:Object.keys(shapeMeshes[0]?.morphTargetDictionary??{}).length,nativeActions:actionMap.size,matchedTracks:Object.fromEntries([...actionMap].map(([name,q])=>[name,q.tracks.length]))};
 return {root,height,pose,dispose(){root.removeFromParent();}};
}

