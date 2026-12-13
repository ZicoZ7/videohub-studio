import * as T from 'three';
import {actions, cast, expressions, headLooks} from './catalog.mjs';
import {createHuman, humanFile, loadHuman} from './human.mjs';
import {handheld} from './handheld.mjs';
import {bodyBuilds,heights} from './physique.mjs';

const canvas=document.querySelector('canvas');
const stage=new T.Scene();
stage.background=new T.Color(0x3c4854);
stage.fog=new T.Fog(0x3c4854,5,12);
const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(640,480,false);
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFShadowMap;
const camera=new T.PerspectiveCamera(34,640/480,.05,24);
const light=new T.DirectionalLight(0xffe4cb,2.7);
light.position.set(-2.5,4,3);
light.castShadow=true;
light.shadow.normalBias=.015;
light.shadow.mapSize.set(1024,1024);
stage.add(light,new T.HemisphereLight(0xe3edff,0x7e7973,1.6));
const rim=new T.DirectionalLight(0xadccfe,1.2);
rim.position.set(2.5,2.5,-2);
stage.add(rim);
const floor=new T.Mesh(new T.PlaneGeometry(36,36),new T.MeshStandardMaterial({color:0x64717d,roughness:.9}));
floor.rotation.x=-Math.PI/2;
floor.receiveShadow=true;
stage.add(floor);

const base=new URL('./film3d/',document.baseURI).href;
const models=new Map();
const actors=new Map();
let actor, headwear=false;

async function select(name,wardrobe,size={}){
  const file=humanFile(name);
  if(!models.has(file)){
    models.set(file,loadHuman(file,base).catch(error=>{models.delete(file);throw error;}));
  }
  const model=await models.get(file);
  const signature=JSON.stringify(size);
  const existing=actors.get(name);
  if(existing?.signature!==signature){
    existing?.person.dispose();
    existing?.person.root.removeFromParent();
    actors.set(name,{signature,person:createHuman(stage,name,model,wardrobe,size)});
  }
  actor=actors.get(name).person;
  headwear=['kitchen','turnout'].includes(cast[name].outfits[wardrobe]?.[1]);
  for(const {person} of actors.values()) person.root.visible=person===actor;
  actor.setWardrobe(wardrobe);
}
function draw(time, pose, view){
  if(view==='face'){
    camera.fov=34;
    camera.position.set(0,1.63*actor.height,.87);
    camera.lookAt(0,1.62*actor.height,0);
  }else{
    camera.fov=(actor.height>1.08?38:34)+(headwear?2:0);
    const angle=Number(view)*Math.PI/180;
    camera.position.set(Math.sin(angle)*3.5,1.30,Math.cos(angle)*3.5);
    camera.lookAt(0,.92*actor.height,0);
  }
  camera.updateProjectionMatrix();
  actor.pose(time,{...pose,inPlace:true});
  renderer.render(stage,camera);
}
const thumb=document.createElement('canvas');
thumb.width=152;
thumb.height=114;
const paint=thumb.getContext('2d');
function snapshot(time, pose, view){
  draw(time,pose,view);
  paint.drawImage(canvas,0,0,thumb.width,thumb.height);
  return thumb.toDataURL('image/webp',.78);
}
window.VH_CAST={cast,actions,expressions,headLooks,bodyBuilds,heights,accessories:Object.fromEntries(Object.entries(handheld).map(([key,{name}])=>[key,name])),select,draw,snapshot,save:()=>canvas.toDataURL('image/png')};
