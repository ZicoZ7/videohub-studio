import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material,mesh} from './rig.mjs';
import {panel} from './room-dressing.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const eased=new RoundedBoxGeometry(1,1,1,3,.11);
const box=(g,m,x,y,z,w,h,d,geom='box')=>mesh(g,geom,m,x,y,z,w,h,d);
const oak=texturedMaterial(0x906441,'wood',{roughness:.66,bumpScale:.008});
const edge=texturedMaterial(0x473229,'wood',{roughness:.74,bumpScale:.003});
const lacquer=texturedMaterial(0x5c4a40,'wood',{roughness:.61,bumpScale:.004});
const dullBrass=texturedMaterial(0x76634f,'metal',{roughness:.45,metalness:.57});

export function mysteryInterior(g){
  panel(g,'planks',0x534942,0,-.078,.80,7,.155,7.2);
  panel(g,'stucco',0x626e73,0,1.56,-1.08,7,3.13,.13);
  for(const x of [-3.46,3.46]) panel(g,'stucco',0x535f61,x,1.57,.63,.15,3.14,3.42);
  box(g,edge,0,.078,-.94,6.97,.148,.079,eased);
  box(g,material(0x867d67),0,2.68,-.99,6.96,.053,.061);
  for(const x of [-2.72,-.24,2.70]){
    box(g,edge,x,1.86,-.962,.022,1.32,.022);
  }
  const opening={x:-1.27,z:-.948};
  const dark=material(0x222837);
  box(g,dark,opening.x,1.103,opening.z,1.002,2.207,.052);
  for(const x of [-.54,.54]) box(g,edge,opening.x+x,1.127,opening.z+.085,.093,2.26,.132,eased);
  box(g,edge,opening.x,2.29,opening.z+.089,1.16,.101,.132,eased);
  const door=new T.Group();
  door.position.set(opening.x-.483,0,opening.z+.154);
  g.add(door);
  box(door,lacquer,.462,1.083,0,.918,2.144,.059,eased);
  for(const [y,h] of [[.525,.802],[1.541,.94]]){
    box(door,edge,.463,y,.035,.668,h,.018,eased);
    box(door,oak,.463,y,.045,.622,h-.045,.011,eased);
  }
  for(const y of [.317,1.81]) box(door,dullBrass,.012,y,-.031,.028,.099,.039,eased);
  box(door,dullBrass,.806,1.02,.039,.081,.165,.012,eased);
  mesh(door,'sphere',dullBrass,.808,1.035,.069,.032,.032,.033);
  const dresser=new T.Group();
  dresser.position.set(.66,0,-.32);
  g.add(dresser);
  box(dresser,edge,0,.471,-.046,1.01,.765,.49,eased);
  box(dresser,oak,0,.861,-.027,1.077,.065,.563,eased);
  for(const x of [-.434,.434]) for(const z of [-.20,.157]) box(dresser,edge,x,.074,z,.071,.143,.072,eased);
  for(const y of [.317,.506]) box(dresser,oak,0,y,.214,.866,.156,.045,eased);
  const drawer=new T.Group();
  drawer.position.set(0,.711,.214);
  dresser.add(drawer);
  box(drawer,oak,0,0,0,.874,.154,.037,eased);
  box(drawer,lacquer,0,-.061,-.220,.838,.027,.426,eased);
  box(drawer,lacquer,0,.012,-.428,.831,.111,.026,eased);
  for(const x of [-.402,.402]){
    box(drawer,lacquer,x,.011,-.216,.024,.121,.429,eased);
    box(drawer,dullBrass,x,.001,-.225,.033,.020,.385,eased);
  }
  box(drawer,dullBrass,0,0,.036,.115,.017,.024,eased);
  for(const x of [-.059,.059]) box(drawer,dullBrass,x,0,.024,.026,.033,.027,eased);
  const paper=material(0xa59c84);
  box(drawer,paper,.12,-.044,-.23,.285,.009,.171,eased).rotation.y=.16;
  box(drawer,material(0x537373),.04,-.034,-.249,.119,.008,.072,eased).rotation.y=-.09;
  const lamp=material(0xcaad77,{emissive:0xb8804a,emissiveIntensity:.48,roughness:.83});
  mesh(dresser,'cylinder',dullBrass,.353,.933,-.133,.081,.079,.081);
  mesh(dresser,'cylinder',dullBrass,.353,1.048,-.133,.012,.188,.012);
  mesh(dresser,new T.CylinderGeometry(.087,.146,.153,32,1,true),lamp,.353,1.154,-.133,1,1,1).material.side=T.DoubleSide;
  const practical=new T.PointLight(0xffb57c,7,3.5,2);
  practical.position.set(.99,1.117,-.457);
  g.add(practical);
  return {drawer,door};
}

export function mysteryBungalow(g){
  panel(g,'concrete',0x383e46,0,-.076,1,17,.15,18);
  const lawn=material(0x3b4b43,{roughness:.85});
  for(const x of [-3.8,3.8]) box(g,lawn,x,.003,.51,5.8,.024,5.43);
  const wet=texturedMaterial(0x6a7179,'concrete',{roughness:.38,metalness:.15});
  for(let i=0;i<9;i++) box(g,wet,0,.027,3.84-i*.54,1.14,.055,.514,eased);
  const siding=texturedMaterial(0x5a6d73,'planks',{roughness:.84});
  box(g,siding,0,1.38,-1.36,5.72,2.75,2.39,eased);
  for(let i=0;i<17;i++) box(g,material(i%2?0x465a62:0x4f5d61),0,.14+i*.146,-.154,5.64,.015,.027);
  const shingles=texturedMaterial(0x313f4c,'rubber',{roughness:.94});
  for(const side of [-1,1]){
    const roof=box(g,shingles,side*1.5,3.1,-1.36,3.36,.139,2.83,eased);
    roof.rotation.z=-side*.315;
    const fascia=box(g,oak,side*1.50,3.1,.070,3.38,.092,.061);
    fascia.rotation.z=-side*.315;
  }
  const gable=new T.Shape();
  gable.moveTo(-2.9,2.68);gable.lineTo(2.9,2.68);gable.lineTo(0,3.60);gable.closePath();
  mesh(g,new T.ShapeGeometry(gable),siding,0,0,-.157,1,1,1);
  for(const x of [-1.83,1.83]){
    box(g,edge,x,1.52,-.104,1.160,1.054,.110,eased);
    box(g,material(0xd99b64,{emissive:0xc9844a,emissiveIntensity:1.28}),x,1.52,-.038,1.019,.917,.014);
    box(g,edge,x,1.52,-.017,.037,.919,.023);
    box(g,edge,x,1.52,-.017,1.018,.032,.023);
    box(g,dullBrass,x,.993,-.039,1.214,.026,.228,eased);
  }
  box(g,edge,0,1.07,-.069,1.05,2.148,.098,eased);
  box(g,material(0x314858),0,1.072,-.006,.913,2.068,.037,eased);
  mesh(g,'sphere',dullBrass,.332,1.026,.029,.029,.029,.029);
  box(g,wet,0,.10,.31,1.60,.192,.53,eased);
  const shrub=material(0x314741);
  for(let i=0;i<18;i++){
    const side=i%2?1:-1;
    mesh(g,'sphere',shrub,side*(2.31+(i%9)*.22),.23+((i*7)%4)*.052,.49+(i%3)*.095,.32,.265,.291);
  }
  const sconce=new T.PointLight(0xffad71,11,4,2);
  sconce.position.set(.754,1.75,.04);
  g.add(sconce);
}

export const mysterySets={
  mysteryRoom:{label:'Mystery film hallway',look:'night',build:mysteryInterior,preview:{from:[.45,1.89,3.17],to:[.31,1.76,2.78],aim:[-.22,1.06,-.38],fov:46}},
  mysteryHouse:{label:'Mystery film bungalow',look:'night',build:mysteryBungalow,preview:{from:[1.55,1.64,7.23],to:[1.09,1.68,6.86],aim:[0,1.38,-.30],fov:46}},
};
