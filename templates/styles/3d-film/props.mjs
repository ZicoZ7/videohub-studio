import * as T from 'three';
import {sharedProps} from './home-adapter.mjs';
import {instrument} from './sets.mjs';
import {material, mesh} from './rig.mjs';
import {handheld} from './handheld.mjs';
import {builtProps,placeBuiltProp} from './procedural-props.mjs';
import {stageOrca} from './marine.mjs';
import {travelProps} from './suitcase-sets.mjs';

export const props = {
  instrument:{name:'Control pedestal',build:g=>{instrument(g,[0,0,0]);}},
  ...handheld,
  ...travelProps,
  ...Object.fromEntries(Object.entries(sharedProps).map(([key,build])=>[key,{
    name:({homeCouch:'Couch',homeBed:'Bed',homeTable:'Coffee table',homeLamp:'Floor lamp',homeTub:'Bath tub',cabinet:'Arcade cabinet',cart:'Shop cart',board:'Surfboard',jazzLamp:'Pendant lamp'})[key]
      ?? key.replace(/^jazz/,'').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,letter=>letter.toUpperCase()),
    build,
  }])),
  ...Object.fromEntries(Object.entries(builtProps).map(([key,{name}])=>[key,{name,build(group){return placeBuiltProp(group,key).animate;}}])),
  orca:{name:'Orca',build:group=>stageOrca(group,{position:[0,.38,0],yaw:Math.PI})},
};
const floor=material(0x596672);
export function propStage(group){
  mesh(group,'box',floor,0,-.08,0,120,.16,120);
  return {target:[0,.8,0]};
}
export function stageProps(world,items){
  const group=new T.Group();
  world.add(group);
  const animations=[];
  for(const {id,position=[0,0,0],yaw=0} of items ?? []){
    if(!Object.hasOwn(props,id)) throw new Error('Unknown 3D Film prop: '+id);
    const model=new T.Group();
    model.position.fromArray(position);
    model.rotation.y=yaw;
    group.add(model);
    const animate=props[id].build(model);
    if(animate) animations.push(animate);
  }
  return {group,animations,bounds:group.children.length?new T.Box3().setFromObject(group):null};
}
