import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {V,group,tube,box,matte,contact,clamp,ease} from './rig.mjs';

export const rocketManifest={
 commute:'Male_Adult_17',lookout:'Male_Adult_01',winter:'Male_Adult_07',winterFriend:'Female_Adult_01',
 coast:'Male_Adult_02',coastFriend:'Male_Adult_11',
 crowd:['Business_Male_02','Business_Male_03','Male_Adult_09','Female_Adult_06','Sports_Male_04','Female_Adult_01'],
};
const fileMap=new Map(),palettes=new WeakMap(),motions={},sets={},releases=new Map();
const suffix={m:'male',f:'female'};
const known=[...new Set([...Object.values(rocketManifest).filter(x=>typeof x==='string'),...rocketManifest.crowd])];
const gz=(a,b,x)=>ease((x-a)/(b-a)),E=(x,y,z)=>V(x,y,z),norm=n=>n.replace(/[\s_]/g,'').toLowerCase();
function retro(tex){
 if(!tex?.image||!tex.image.width||tex.image.width<384)return tex;
 if(palettes.has(tex))return palettes.get(tex);
 const src=tex.image,ratio=384/Math.max(src.width,src.height),c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(src.width*ratio));c.height=Math.max(1,Math.round(src.height*ratio));
 c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 const t=new T.CanvasTexture(c);t.colorSpace=tex.colorSpace;t.flipY=tex.flipY;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
 t.wrapS=tex.wrapS;t.wrapT=tex.wrapT;
 palettes.set(tex,t);return t;
}
export async function preparePS2Cast(base){
 const folder=new URL(base,globalThis.location?.href??'http://127.0.0.1:7788/');
 if(!folder.pathname.endsWith('/'))folder.pathname+='/';
 if(releases.has(folder.href))return releases.get(folder.href);
 const ready=(async()=>{
  await MeshoptDecoder.ready;
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),load=x=>loader.loadAsync(new URL(x,folder).href);
  const [m,f,...items]=await Promise.all([load('rocketbox-anims-male.glb'),load('rocketbox-anims-female.glb'),...known.map(x=>load(x+'.low.glb'))]);
  for(const [tag,x] of [['m',m],['f',f]]){
   const pelvis=x.scene.getObjectByName('Bip01Pelvis')??x.scene.getObjectByName('Bip01_Pelvis');
   motions[tag]=new Map(x.animations.map(c=>[c.name,c]));
   sets[tag]=pelvis?.position.clone()??V(0,.895,0);
  }
  for(const [i,res] of items.entries()){
   const model=res.scene;
   const measured=new T.Box3().setFromObject(model),height=measured.max.y-measured.min.y;
   model.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const before=o.material;
    o.material=new T.MeshLambertMaterial({map:retro(before.map),color:before.color,side:before.side,
     alphaTest:before.transparent||before.alphaTest>.05?.24:0});
    o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;
   });
   fileMap.set(known[i],{model,height,ground:measured.min.y,tag:known[i].startsWith('Female')?'f':'m'});
  }
 })().catch(e=>{releases.delete(folder.href);throw e;});
 releases.set(folder.href,ready);return ready;
}
const rot=new T.Quaternion(), tmpQ=new T.Quaternion(), tA=new T.Matrix4(),tB=new T.Matrix4();
const wp=b=>b.getWorldPosition(V());
function aimBone(b,a,c){
 if(c.lengthSq()<1e-10||a.lengthSq()<1e-10)return;
 rot.setFromUnitVectors(a.normalize(),c.normalize());
 tmpQ.copy(b.parent.getWorldQuaternion(new T.Quaternion())).invert().multiply(rot).multiply(b.getWorldQuaternion(new T.Quaternion()));
 b.quaternion.copy(tmpQ);b.updateWorldMatrix(false,true);
}
function aimWrist(b,f,g,dir,up,factor=1){
 const b0=wp(b),v=wp(f).sub(b0).normalize(),w=wp(g).sub(b0);
 w.addScaledVector(v,-w.dot(v)).normalize();
 const d=dir.clone().normalize(),e=up.clone().addScaledVector(d,-up.dot(d)).normalize();
 if(w.lengthSq()<.01||e.lengthSq()<.01)return;
 tA.makeBasis(v,w,v.clone().cross(w).normalize());tB.makeBasis(d,e,d.clone().cross(e).normalize());
 rot.setFromRotationMatrix(tB.multiply(tA.invert()));
 const q=b.getWorldQuaternion(new T.Quaternion());
 const local=b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(rot.multiply(q));
 b.quaternion.slerp(local,factor);b.updateWorldMatrix(false,true);
}
function ik(limb,dest,pref){
 const {upper,fore,wrist}=limb,a=wp(upper),b=wp(fore),h=wp(wrist);
 const n=dest.clone().sub(a),L=a.distanceTo(b),R=b.distanceTo(h);
 if(n.lengthSq()<1e-7)return;
 const m=clamp(n.length(),.116,L+R-.002),d=n.normalize(),x=(L*L+m*m-R*R)/(2*m);
 const side=pref.clone().sub(a);
 side.addScaledVector(d,-side.dot(d)).normalize();
 const k=a.clone().addScaledVector(d,x).addScaledVector(side,Math.sqrt(Math.max(0,L*L-x*x)));
 aimBone(upper,b.sub(a),k.sub(a));const u=wp(fore);
 aimBone(fore,wp(wrist).sub(u),a.addScaledVector(d,m).sub(u));
}
function rotateWorld(b,axis,angle){
 if(!b||Math.abs(angle)<.0001)return;
 const p=b.parent.getWorldQuaternion(new T.Quaternion()),q=b.getWorldQuaternion(new T.Quaternion());
 b.quaternion.copy(p.invert().multiply(new T.Quaternion().setFromAxisAngle(axis,angle)).multiply(q));
 b.updateWorldMatrix(false,true);
}
export function rocketActor(parent,profile={}){
 const k=profile.asset??rocketManifest.crowd[0],data=fileMap.get(k);
 if(!data)throw Error('PS2 Rocketbox source not prepared: '+k);
 const root=group(parent),model=clone(data.model),shadow=contact(root,0,.012,0,.77,.68),joint=new Map(),faces=[];
 root.add(model);const size=(profile.size??1)*1.77/data.height;
 model.scale.setScalar(size);model.position.y=-data.ground*size;
 model.traverse(o=>{if(o.isBone)joint.set(norm(o.name),o);if(o.morphTargetDictionary)faces.push(o);});
 const bone=n=>joint.get('bip01'+norm(n));
 const head=bone('Head'),spine=bone('Spine1'),neck=bone('Neck'),pelvis=bone('Pelvis');
 const mk=s=>({upper:bone(s+'UpperArm'),fore:bone(s+'Forearm'),wrist:bone(s+'Hand'),middle:bone(s+'Finger2'),thumb:bone(s+'Finger0'),little:bone(s+'Finger4')});
 const right=mk('R'),left=mk('L');if(!head||!right.middle||!left.middle)throw Error('Incomplete Rocketbox cast rig: '+k);
 const poseBase=[...joint.values()].map(o=>[o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]);
 const restPelvis=pelvis.position.clone();
 const motionsFor=motions[data.tag],trackCache=new Map();
 const track=n=>{
  if(trackCache.has(n))return trackCache.get(n);
  const c=motionsFor.get(n);if(!c)throw Error('Unknown PS2 Rocketbox motion '+n);
  const ts=c.tracks.map(t=>{
   const k=t.name.lastIndexOf('.'),o=joint.get(norm(t.name.slice(0,k))),property=t.name.slice(k+1),g=t.createInterpolant();
   return {o,property,g};
  }).filter(x=>x.o);
  const val={c,ts};trackCache.set(n,val);return val;
 };
 const grip=group(right.wrist),cup=group(root);
 tube(cup,matte(0xa87a53),0,0,0,.046,.036,.108,16);
 tube(cup,matte(0xb8ad96),0,.055,0,.051,.048,.010,16);
 tube(cup,matte(0x211c1d),0,.061,0,.038,.038,.003,16);
 box(cup,matte(0xc1ac92),0,-.005,.044,.046,.030,.004);
 cup.visible=false;
 const shape=(name,weight)=>{
  const token=name.toLowerCase();
  for(const f of faces)for(const [p,i] of Object.entries(f.morphTargetDictionary))
   if(p.toLowerCase().includes(token))f.morphTargetInfluences[i]=weight;
 };
 const allShapes=(blink,look,cue,react,soft,speech,down)=>{
  for(const f of faces)f.morphTargetInfluences.fill(0);
  shape('EyeBlink',blink);
  shape(look>0?'EyeLookOutLeft':'EyeLookInLeft',Math.abs(look)*.15);
  shape(look>0?'EyeLookInRight':'EyeLookOutRight',Math.abs(look)*.15);
  if(down)shape(down>0?'EyeLookDown':'EyeLookUp',Math.abs(down)*.25);
  if(cue==='warm'||cue==='relieved'){shape('MouthSmile',.15+react*.25+soft*.09);shape('CheekSquint',.11+.13*soft);}
  if(cue==='focused'){shape('BrowDown',.19+react*.15);shape('EyeSquint',.09);}
  if(cue==='alert'){shape('BrowInnerUp',.20+.21*react);shape('EyeWide',.08+.21*react);}
  if(speech){
   const jaw=clamp(speech.jaw??0),close=clamp(speech.close??0),round=clamp(speech.round??0),wide=clamp(speech.wide??0);
   shape('JawOpen',jaw*(1-.82*close)*.61);
   shape('VI_10_aa',clamp(speech.open??0)*.52*(1-close));
   shape('VI_13_O',round*.58*(1-close));
   shape('VI_11_E',wide*.52*(1-close));
   shape('VI_01_PP',close*.76);
   shape('VI_02_FF',clamp(speech.teeth??0)*.49);
  }
 };
 const clipTime=(name,c,t,phase,travel,walk,sit,gesture)=>name==='wave'?Math.min(c.duration-.015,c.duration*.27+gesture*c.duration*.42):
   name==='stroll'||name==='walk'?((t*(.55+travel*.46)+phase)%c.duration+c.duration)%c.duration:
   ((t*(sit?.68:.71)+phase*.33)%c.duration+c.duration)%c.duration;
 const origin=()=>root.getWorldPosition(V());
 function pose(t,{x=0,y=0,z=0,yaw=0,walk=0,travel=0,phase=0,look=0,nod=0,hold=0,react=0,blink=1.7,lean=0,sit=0,
  reach=null,leftReach=null,gesture=0,soft=0,offset=0,faceCue='neutral',strideTime=null,stand='relaxed',
  motion=null,motionTime=null,motionProgress=null,speech=null,gaze=null,gazeDown=0,blinkAmount=null}={}){
  root.position.set(x+offset,y,z);root.rotation.y=yaw;
  const name=motion??(sit>.4?'sit_chair_idle':walk>.22?(travel>.72?'walk':'stroll'):gesture>.29?'wave':stand==='ready'?'idle_breathe':'idle');
  const {c,ts}=track(name);
  const tim=motionProgress!==null?clamp(motionProgress)*Math.max(0,c.duration-.001):motionTime!==null?clamp(motionTime,0,Math.max(0,c.duration-.001)):clipTime(name,c,strideTime??t,phase,travel,walk,sit,gesture);
  for(const [o,p,q,s] of poseBase){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);}
  for(const {o,property,g} of ts){
   if(property==='quaternion')o.quaternion.fromArray(g.evaluate(tim)).normalize();
   if(property==='position'&&o===pelvis){
    const p=g.evaluate(tim);const sy=p[1]+restPelvis.y-sets[data.tag].y;
    if(Number.isFinite(sy)){
     pelvis.position.y=sit>.4?clamp(sy,.42,.63):restPelvis.y+clamp(sy-restPelvis.y,-.032,.032);
     if(sit>.4)pelvis.position.z=restPelvis.z+clamp(p[2],-.12,.12);
    }
   }
  }
  root.updateMatrixWorld(true);
  const side=V(1,0,0).applyQuaternion(root.quaternion),axis=V(0,1,0),front=V(0,0,1).applyQuaternion(root.quaternion);
  rotateWorld(spine,side,lean*.96);
  rotateWorld(head,axis,look*.82);
  rotateWorld(head,side,nod*.80-.052*react);
  allShapes(blinkAmount??ease(1-Math.abs(t-blink)/.108),gaze??look,faceCue,react,soft,speech,gazeDown);
  cup.visible=hold>.055&&!reach;
  const world=(x,y,z)=>root.localToWorld(V(x,y,z)),base=origin();
  if(cup.visible){
   // Preserve the native finger curl from the drinking take. Drive elbow,
   // palm roll and attachment separately to match a vertical prop.
   const dr=track('drink');
   for(const ent of dr.ts)if(ent.property==='quaternion'&&/bip01rfinger/.test(norm(ent.o.name)))
    ent.o.quaternion.fromArray(ent.g.evaluate(dr.c.duration*.46)).normalize();
   const aim=world(-.135,1.015+(.240+.065*soft)*hold-(sit>.4?.29:0),.11+.265*hold);
   ik(right,aim,world(-.50,.94,.06));
   const towards=side.clone().multiplyScalar(.87).addScaledVector(front,.40);
   aimWrist(right.wrist,right.middle,right.thumb,towards,axis,.96);
   const h=wp(right.wrist),f=wp(right.middle).sub(h).normalize();
   const at=h.clone().addScaledVector(f,.094).addScaledVector(front,.021).add(V(0,.018,0));
   cup.position.copy(root.worldToLocal(at.clone()));
   if(hold>.47&&soft>.49){
    const lh=at.clone().addScaledVector(side,.085).addScaledVector(front,-.022).add(V(0,-.038,0));
    const blend=ease((soft-.49)/.37);
    ik(left,wp(left.wrist).lerp(lh,blend),world(.47,.96,.09));
    aimWrist(left.wrist,left.middle,left.thumb,side.clone().negate(),axis,.92*blend);
   }
  }
  if(reach){
   const p=V(...reach);ik(right,p,world(-.48,.89,-.05));aimWrist(right.wrist,right.middle,right.thumb,front,side,.82);
  }
  if(leftReach){
   const q=V(...leftReach);ik(left,q,world(.46,.88,.07));aimWrist(left.wrist,left.middle,left.thumb,front,side.clone().negate(),.78);
  }
  root.updateMatrixWorld(true);
  shadow.scale.set(1+.15*walk,1+.11*walk,1);
 }
 return {root,pose,head,cup,grip,bones:joint,setFaceShape:shape,support:()=>0};
}

