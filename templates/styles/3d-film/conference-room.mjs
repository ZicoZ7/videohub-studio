import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material, mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const rounded = radius => new RoundedBoxGeometry(1, 1, 1, 3, radius);
const edging=rounded(.09);
const upholstery=rounded(.18);
const box = (group, mat, x, y, z, w, h, d, geometry='box') =>
  mesh(group,geometry,mat,x,y,z,w,h,d);
const rod = (group, mat, x, y, z, r, h) =>
  mesh(group,'cylinder',mat,x,y,z,r,h,r);

export function conferenceChair(group,x,z,facing){
  const chair=new T.Group();
  chair.position.set(x,0,z);
  chair.rotation.y=facing;
  group.add(chair);
  const fabric=texturedMaterial(0x4b5f5c,'fabric',{roughness:.94});
  const piping=texturedMaterial(0x293f3e,'fabric',{roughness:.96});
  const frame=material(0x272d2d,{metalness:.38,roughness:.33});
  box(chair,frame,0,.405,-.018,.515,.05,.49,edging);
  box(chair,piping,0,.434,0,.522,.048,.50,upholstery);
  box(chair,fabric,0,.455,.006,.511,.067,.494,upholstery);
  box(chair,frame,0,.61,-.232,.41,.38,.044,edging).rotation.x=-.10;
  box(chair,piping,0,.766,-.259,.541,.48,.080,upholstery).rotation.x=-.10;
  box(chair,fabric,0,.766,-.234,.522,.46,.085,upholstery).rotation.x=-.10;
  for(const side of [-1,1]){
    for(const z of [-.174,.183]){
      const leg=box(chair,frame,side*.217,.22,z,.025,.426,.026,edging);
      leg.rotation.z=side*.11;
      box(chair,piping,side*.238,.022,z,.036,.025,.039,edging);
    }
    box(chair,frame,side*.271,.535,-.127,.021,.22,.021,edging);
    box(chair,piping,side*.272,.627,.002,.035,.037,.305,edging);
  }
  return chair;
}

function windows(group){
  const frame=material(0x344a48,{metalness:.29,roughness:.38});
  const gasket=material(0x202c2c);
  const sky=new T.Color(0xb9d5db);
  const city=new T.Group();
  group.add(city);
  for(let row=0;row<3;row++){
    for(let column=0;column<11;column++){
      const seed=(column*17+row*53)%29;
      const x=(column-5)*(1.37+row*.32)+row*.45;
      const high=1.5+seed*.185+row*.20;
      const z=-6.1-row*3.2;
      const facade=new T.MeshBasicMaterial({color:new T.Color(0x677c80).lerp(sky,row*.21+seed*.011)});
      const sx=.82+(seed%4)*.17;
      box(city,facade,x,high*.5-2.05,z,sx,high,.70);
      if(row===0){
        for(let floor=0;floor<Math.floor(high/.29);floor++){
          box(city,new T.MeshBasicMaterial({color:floor%3===0?0xb3beb3:0x899d9c}),x,floor*.29-1.81,z+.36,sx*.83,.043,.006);
        }
      }
      if(seed%3===0) box(city,facade,x+.15,high-1.9,z,.18,.38,.23);
    }
  }
  const glazing=new T.MeshBasicMaterial({color:0x8cafb4,opacity:.12,transparent:true,depthWrite:false});
  const sheen=new T.MeshBasicMaterial({color:0xe1eeed,opacity:.10,transparent:true,depthWrite:false,side:T.DoubleSide});
  const sashZ=-3.27;
  box(group,gasket,0,.35,sashZ,8.4,.70,.17);
  for(let i=0;i<=6;i++){
    const x=(i-3)*1.36;
    box(group,frame,x,2.10,sashZ,.061,2.83,.104);
    if(i===6) continue;
    const pane=box(group,glazing,x+.68,2.08,sashZ,1.31,2.70,.009);
    pane.castShadow=false;
    const light=mesh(group,new T.PlaneGeometry(.23,2.70),sheen,x+.52,2.08,sashZ+.014,1,1,1);
    light.rotation.z=-.08;
    light.castShadow=false;
  }
  for(const y of [.748,2.89,3.47]) box(group,frame,0,y,sashZ,8.3,.075,.13);
}

function table(group){
  const table=new T.Group();
  group.add(table);
  const walnut=texturedMaterial(0x836447,'wood',{roughness:.72,bumpScale:.0022});
  for(const key of ['map','bumpMap']){
    const grain=walnut[key].clone();
    grain.center.set(.5,.5);
    grain.rotation=Math.PI/2;
    grain.needsUpdate=true;
    walnut[key]=grain;
  }
  const endGrain=texturedMaterial(0x5b3e2a,'wood',{roughness:.68,bumpScale:.009});
  const bronze=texturedMaterial(0x443525,'metal',{metalness:.46,roughness:.46});
  const porcelain=material(0xe2d7bd,{roughness:.24});
  const black=material(0x293234,{roughness:.29});
  const paper=material(0xcec6ae);
  const ink=material(0x777b72);
  box(table,endGrain,0,.735,0,1.28,.087,2.56,edging);
  box(table,walnut,0,.783,0,1.274,.019,2.551,edging);
  for(const z of [-.79,.79]){
    box(table,bronze,0,.365,z,.078,.711,.052,edging);
    box(table,bronze,0,.053,z,.87,.056,.065,edging);
    box(table,bronze,0,.693,z,1.01,.052,.086,edging);
  }
  for(const z of [-.69,.79]) {
    const x=z>0?.405:-.41;
    rod(table,black,x,.802,z,.077,.013);
    const mug=mesh(table,new T.CylinderGeometry(.045,.037,.091,32,1,true),porcelain,x,.847,z,1,1,1);
    mug.material.side=T.DoubleSide;
    rod(table,porcelain,x,.811,z,.037,.012);
    rod(table,material(0x4e2615,{roughness:.21}),x,.832,z,.041,.004);
    const lip=mesh(table,new T.TorusGeometry(.045,.0024,8,32),porcelain,x,.891,z,1,1,1);
    lip.rotation.x=Math.PI/2;
    mesh(table,new T.TorusGeometry(.025,.005,8,24,Math.PI*1.66),porcelain,x+.047,.846,z,1,1,1).rotation.z=-2.61;
  }
  const folder=new T.Group();
  folder.position.set(.334,.799,-.21);
  folder.rotation.y=-.19;
  table.add(folder);
  box(folder,black,0,0,0,.28,.012,.35,edging);
  box(folder,paper,0,.008,.008,.238,.009,.305);
  box(folder,bronze,0,.019,-.126,.106,.016,.026,edging);
  for(let i=0;i<8;i++){
    const width=i===0?.123:(i%3===2?.096:.155);
    box(folder,ink,-.076+width*.5,.014,-.075+i*.022,width,.001,.0015);
  }
  box(folder,black,.114,.020,.038,.010,.010,.144,edging).rotation.y=-.21;
  const coaster=material(0x303837,{roughness:.87});
  box(table,coaster,-.33,.796,.15,.205,.008,.225,edging).rotation.y=.11;
  const folio=new T.Group();
  folio.position.set(.06,.801,-.07);
  table.add(folio);
  const kraft=texturedMaterial(0x9d845c,'fabric',{roughness:.97,bumpScale:.0013});
  box(folio,kraft,0,0,0,.22,.009,.133,edging);
  box(folio,paper,-.03,.006,.006,.148,.003,.10,edging);
  box(folio,ink,-.02,.008,.008,.098,.001,.0017);
  box(folio,ink,-.038,.008,.028,.061,.001,.0015);
  return folio;
}

export function buildConferenceRoom(group){
  const carpet=texturedMaterial(0x5e6057,'fabric',{roughness:.98,bumpScale:.011});
  for(const key of ['map','bumpMap']){
    const surface=carpet[key].clone();
    surface.repeat.set(14,13);
    surface.needsUpdate=true;
    carpet[key]=surface;
  }
  const plaster=texturedMaterial(0x839187,'stucco',{roughness:.94,bumpScale:.004});
  const oak=texturedMaterial(0x8d7152,'wood',{roughness:.67,bumpScale:.012});
  const slatShadow=material(0x263430);
  const brass=texturedMaterial(0x7c6746,'metal',{roughness:.38,metalness:.53});
  const light=new T.MeshBasicMaterial({color:0xffdfad,toneMapped:false});
  box(group,carpet,0,-.068,.07,8.25,.128,7.30);
  box(group,plaster,-4.16,1.73,.21,.18,3.5,7.4);
  box(group,plaster,4.16,1.73,.21,.18,3.5,7.4);
  box(group,plaster,0,3.55,.05,8.4,.16,7.24);
  box(group,slatShadow,4.04,1.28,-1.1,.055,2.56,2.75);
  for(let i=0;i<31;i++) box(group,oak,3.996,1.32,-2.42+i*.087,.063,2.64,.041,edging);
  for(let row=0;row<18;row++) box(group,oak,-4.055,.4+row*.166,-.13,.059,.157,5.67);
  for(const z of [-.99,.98]){
    box(group,brass,0,2.84,z,1.59,.037,.075,edging);
    const diode=box(group,light,0,2.816,z,1.52,.012,.052,edging);
    diode.castShadow=false;
    for(const x of [-.56,.56]) rod(group,brass,x,3.167,z,.003,.623);
  }
  windows(group);
  const folio=table(group);
  const applicant=conferenceChair(group,-1.03,.31,Math.PI/2);
  conferenceChair(group,1.01,.25,-Math.PI/2);
  conferenceChair(group,1.01,-.72,-Math.PI/2);
  const planter=texturedMaterial(0x535851,'terrazzo',{roughness:.66});
  for(const [x,z,scale] of [[-2.95,-2.28,1],[2.95,-2.12,.83]]){
    const plant=new T.Group();
    plant.position.set(x,0,z);
    plant.scale.setScalar(scale);
    group.add(plant);
    mesh(plant,new T.CylinderGeometry(.25,.20,.44,32),planter,0,.22,0,1,1,1);
    rod(plant,slatShadow,0,.446,0,.235,.027);
    for(let i=0;i<13;i++){
      const angle=i*2.39996;
      const reach=.14+(i%4)*.068;
      const height=.66+i*.065;
      const stem=rod(plant,slatShadow,Math.sin(angle)*reach*.47,.48+height*.22,Math.cos(angle)*reach*.47,.005,height*.46);
      stem.rotation.set(Math.cos(angle)*.36,0,-Math.sin(angle)*.36);
      const leaf=mesh(plant,'sphere',material([0x445843,0x556c47,0x30493a][i%3],{roughness:.64}),
        Math.sin(angle)*reach,height,Math.cos(angle)*reach,.094,.024,.228);
      leaf.rotation.set(-.35,angle,-.22);
    }
  }
  return {applicant,folio};
}

export const conferenceRoom={
  label:'Walnut conference room',look:'day',
  preview:{from:[.7,2.12,5.55],to:[.33,1.92,4.95],aim:[0,1.15,0],fov:38},
  build:buildConferenceRoom,
};
