import * as T from 'three';
import {buildFace} from './face.mjs';
import {straightenTaylor} from './identity.mjs';

// Taylor ships as one posed CC0 figure. This seated variant deforms that
// figure's own meshes, retaining its face, bob, clothes, shoes and materials.
const thighAngle=-1.44;
const hipY=.804;
const kneeY=.424;
const hipZ=.016;
const seatY=.430;
const seatZ=-.037;
const hipDrop=seatY-hipY;
const forward=seatZ+(hipY-kneeY)*-Math.sin(thighAngle)+hipZ;
const thighX=new T.Vector3(1,0,0);
const smooth=T.MathUtils.smoothstep;

function sitPoint(p,foot,trousers,arm){
  if(foot){
    p.z+=forward;
    return;
  }
  if(trousers){
    const sourceY=p.y;
    const shin=p.clone();
    shin.z+=forward;
    shin.y-=.045*smooth(p.y,.085,kneeY);
    const thigh=p.clone().sub(new T.Vector3(0,hipY,hipZ)).applyAxisAngle(thighX,thighAngle)
      .add(new T.Vector3(0,seatY,seatZ));
    const pelvis=p.clone().add(new T.Vector3(0,hipDrop,seatZ-hipZ));
    p.copy(shin).lerp(thigh,smooth(sourceY,.36,.49)).lerp(pelvis,smooth(sourceY,.724,.870));
    return;
  }
  const forearm=arm ? (1-smooth(p.y,.785,1.147))*smooth(Math.abs(p.x),.176,.244):0;
  p.y+=hipDrop+.171*forearm;
  p.z+=seatZ-hipZ+.302*forearm;
  p.x*=1-.19*forearm;
}

export function createSeatedTaylor(parent,source){
  const root=new T.Group();
  const character=source.clone(true);
  root.add(character);
  parent.add(root);
  const disposeAligned=straightenTaylor(character);
  const geometry=new Set();
  character.traverse(object=>{
    if(!object.isMesh) return;
    const model=object.geometry.clone();
    const name=object.name+' '+object.parent.name;
    const clothes=/casualsuit/i.test(name);
    model.computeBoundingBox();
    const trousers=clothes&&model.boundingBox.min.y<.2;
    const foot=/shoes05/i.test(name);
    const arm=clothes||/anatomical/i.test(name);
    const position=model.attributes.position;
    const vertex=new T.Vector3();
    for(let i=0;i<position.count;i++){
      vertex.fromBufferAttribute(position,i);
      sitPoint(vertex,foot,trousers,arm);
      position.setXYZ(i,vertex.x,vertex.y,vertex.z);
    }
    if(trousers||arm) model.computeVertexNormals();
    model.computeBoundingBox();
    model.computeBoundingSphere();
    object.geometry=model;
    object.castShadow=true;
    object.receiveShadow=true;
    geometry.add(model);
  });
  root.updateMatrixWorld(true);
  // Align the original soles to the support without deriving seat height
  // from the overall posed bounds.
  const baseline=new T.Box3().setFromObject(root,true).min.y;
  character.position.y-=baseline;
  const face=buildFace(character);
  return {
    root,height:1.69/1.81,
    pose(time,{facing=0,position=[0,0,0],expression,mouth,blink}={}){
      root.position.fromArray(position);
      root.rotation.y=facing;
      face.apply(time,{expression,mouth,blink});
    },
    dispose(){
      face.dispose();
      for(const item of geometry) item.dispose();
      disposeAligned();
    },
  };
}
