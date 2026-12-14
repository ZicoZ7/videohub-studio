import * as T from 'three';
import {makeBodyGeometry,bodyMaterial,dressBody,addClenchedHands} from './athlete.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp;
const bones=[];
function b(id,a,z){bones.push({id,a,z,d:z.clone().sub(a),r:a.distanceTo(z)});}
b('trunk',V(0,.87),V(0,1.53));b('head',V(0,1.52),V(0,1.82));
for(const s of [-1,1]){
 b('upper'+s,V(s*.205,1.48,0),V(s*.256,1.762,0));
 b('lower'+s,V(s*.256,1.762,0),V(s*.308,2.012,0));
 b('hand'+s,V(s*.308,2.012,0),V(s*.312,2.072,0));
 b('thigh'+s,V(s*.104,.947,0),V(s*.120,.513,.016));
 b('shin'+s,V(s*.120,.513,.016),V(s*.134,.104,.003));
 b('shoe'+s,V(s*.134,.104,.003),V(s*.138,.068,.145));
}
export const bindBones=bones;

export function makeAthlete({outfit='black',gender='male',deform='linear',hands='open'}={}){
 const mesh=new T.SkinnedMesh(makeBodyGeometry(gender,hands!=='open'),bodyMaterial);
 mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=false;
 const bb=bones.map(bo=>{const x=new T.Bone();x.position.copy(bo.a);mesh.add(x);return x;});
 mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bb));dressBody(mesh,{gender,outfit});
 if(hands==='grip')addClenchedHands(mesh);
 return {mesh,bones:bb};
}

function limbFrame(direction,front,alt){
 const y=direction.clone().normalize(),z=front.clone().addScaledVector(y,-front.dot(y));
 if(z.lengthSq()<.018)z.copy(alt).addScaledVector(y,-alt.dot(y));
 z.normalize();const x=y.clone().cross(z).normalize();
 return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
}

export function setAthletePose(actor,joints){
 for(const [i,bo] of bindBones.entries()){
   const v=joints[bo.id],a=v?new T.Vector3().copy(v[0]):bo.a,z=v?new T.Vector3().copy(v[1]):bo.z;
   const bone=actor.bones[i];bone.position.copy(a);
   const axis=z.clone().sub(a).normalize();
   if(bo.id.startsWith('upper')){
      const headOn=V(0,0,1),side=V(1,0,0),tr=actor.bones[0].quaternion;
      const rest=limbFrame(bo.d,headOn,side);
      const now=limbFrame(axis,headOn.clone().applyQuaternion(tr),side.clone().applyQuaternion(tr));
      bone.quaternion.copy(now).multiply(rest.invert());
   }else bone.quaternion.setFromUnitVectors(bo.d.clone().normalize(),axis);
 }
}
