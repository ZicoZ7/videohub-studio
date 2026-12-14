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


const cableProfileGeometry=new WeakMap();
// Only cable attachment profile shots use this rest-shape variant.
// Keep the front camera figure, hands and wardrobe on the original geometry.
export function applyCableSideProfile(actor,amount=1){
 const mesh=actor.mesh,base=mesh.userData.gymBaseGeometry??=mesh.geometry;
 const level=Math.round(clamp(amount,0,1)*4);
 if(!level){mesh.geometry=base;return;}
 let variants=cableProfileGeometry.get(base);
 if(!variants){variants=new Map();cableProfileGeometry.set(base,variants);}
 let geometry=variants.get(level);
 if(!geometry){
  geometry=base.clone();
  geometry.userData={...geometry.userData,gymCableSide:true};
  const a=geometry.getAttribute('position'), step=T.MathUtils.smoothstep;
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i),ax=Math.abs(x);
   const front=step(z,.044,.086), center=1-step(ax,.157,.224);
   const band=step(y,1.085,1.164)*(1-step(y,1.477,1.531));
   // Gentle sternum curve, with no shelf or abrupt point above the ribs.
   const cage=.110+.022*Math.exp(-(((y-1.342)/.105)**2))-.036*step(y,1.407,1.528);
   const sweep=cage-.036*Math.pow(Math.min(1,ax/.22),2.4);
   a.setZ(i,lerp(z,sweep,(level/4)*band*front*center*.94));
  }
  // Smooth the shoulder-to-neck ridge without moving any of the bones.
  const region=new Map(), rest=base.attributes.position, triangles=geometry.index.array;
  for(let i=0;i<a.count;i++){
   const x=Math.abs(rest.getX(i)),y=rest.getY(i);
   const shoulder=step(y,1.365,1.442)*(1-step(y,1.554,1.594))*step(x,.047,.092)*(1-step(x,.208,.269));
   const sternum=step(y,1.144,1.24)*(1-step(y,1.488,1.535))*step(rest.getZ(i),.042,.087)*(1-step(x,.102,.182));
   const weight=Math.max(shoulder,sternum*.96);
   if(weight>.04)region.set(i,{weight,neighbors:new Set()});
  }
  for(let i=0;i<triangles.length;i+=3)for(let j=0;j<3;j++){
   const v=region.get(triangles[i+j]);
   if(v){v.neighbors.add(triangles[i+(j+1)%3]);v.neighbors.add(triangles[i+(j+2)%3]);}
  }
  for(let pass=0;pass<3;pass++){
   const p=a.array.slice();
   for(const [i,v] of region){
    if(!v.neighbors.size)continue;
    for(let k=0;k<3;k++){
     let sum=0;for(const j of v.neighbors)sum+=p[j*3+k];
     a.array[i*3+k]=lerp(p[i*3+k],sum/v.neighbors.size,v.weight*.46*(level/4));
    }
   }
  }
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  variants.set(level,geometry);
 }
 mesh.geometry=geometry;
}
