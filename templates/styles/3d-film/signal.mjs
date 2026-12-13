import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { material, mesh } from './rig.mjs';
import {placeBuiltProp} from './procedural-props.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const rounded=new RoundedBoxGeometry(1,1,1,3,.11);
const mat=(color, options)=>material(color,options);
const emit=(color,intensity)=>mat(color,{emissive:color,emissiveIntensity:intensity});
const box=(g,m,x,y,z,w,h,d)=>mesh(g,'box',m,x,y,z,w,h,d);
const round=(g,m,x,y,z,w,h,d)=>mesh(g,rounded,m,x,y,z,w,h,d);
const detail = mat(0x231f1d,{roughness:.41,metalness:.30});
const aluminum = mat(0x6b7378,{metalness:.76,roughness:.34});
const warm = emit(0xffcd91,2.15);
const cool = emit(0xaecdea,1.2);
const bronze = mat(0x80634e,{roughness:.36,metalness:.47});
const ceiling = mat(0x94928a);
const mineral = mat(0x828982,{roughness:.91});
const wood=color=>texturedMaterial(color,'wood');
const doors=wood(0x946e58);

function practical(g, color, power, x,y,z, distance){
  const lamp=new T.PointLight(color,power,distance,2);
  lamp.position.set(x,y,z);
  g.add(lamp);
  return lamp;
}
function ceilingPanel(g,x,z,tint=warm){
  box(g,detail,x,2.78,z,.73,.06,.58);
  box(g,tint,x,2.744,z,.61,.022,.45);
  practical(g,tint===warm?0xffbe85:0x9fb6ed,tint===warm?7:5,x,2.62,z,4.6);
}
const walkway=wood(0xa88c75);
const oak=wood(0x886244);
const sill=wood(0x574739);

export function corridor(g){
  box(g,walkway,0,-.08,1,3.14,.16,23);
  box(g,ceiling,0,2.86,1,3.16,.18,23);
  box(g,mineral,-1.59,1.40,1,.16,2.80,23);
  box(g,mineral,1.59,1.40,1,.16,2.80,23);
  box(g,mineral,0,1.39,11.91,3.16,2.80,.18);
  const wainscot=mat(0x35434a,{roughness:.82});
  for(const side of [-1,1]){
    const x=side*1.51;
    box(g,wainscot,x,.35,1,.030,.70,23);
    box(g,detail,x,.045,1,.055,.09,23);
    box(g,aluminum,x,.73,1,.038,.025,23);
    for(let i=0;i<4;i++){
      const z=-2.8+i*3.3+(side===1?.7:0);
      box(g,sill,x-side*.038,1.08,z,.080,2.16,1.14);
      box(g,doors,x-side*.087,1.065,z,.073,2.06,1.025);
      box(g,sill,x-side*.127,1.75,z,.032,.035,.80);
      box(g,bronze,x-side*.135,1.045,z+.34,.055,.22,.075);
      round(g,aluminum,x-side*.166,1.085,z+.30,.084,.035,.16);
      box(g,detail,x-side*.123,1.70,z-.25,.032,.11,.21);
      box(g,bronze,x-side*.144,1.70,z-.25,.012,.014,.13);
    }
  }
  box(g,sill,0,1.18,11.74,1.32,2.37,.16);
  box(g,doors,0,1.15,11.63,1.12,2.24,.075);
  box(g,detail,0,1.66,11.575,.45,.32,.06);
  box(g,emit(0x376d82,.42),0,1.66,11.539,.36,.24,.01);
  round(g,aluminum,.39,1.06,11.537,.19,.040,.10);
  for(let i=0;i<6;i++) ceilingPanel(g,0,-5+i*2.6,i%3===0?cool:warm);
  return {target:[0,1.64,11.53]};
}

export function signalRoom(g){
  box(g,walkway,0,-.08,0,7,.16,9);
  box(g,mineral,-3.13,1.40,0,.16,2.80,9);
  box(g,mineral,3.13,1.40,0,.16,2.80,9);
  box(g,mineral,0,1.41,-3.47,6.3,2.82,.16);
  box(g,ceiling,0,2.82,-1.25,6.3,.15,4.6);
  box(g,detail,0,.12,-3.36,6.3,.23,.07);
  box(g,detail,-1.42,1.69,-3.29,1.85,1.38,.20);
  box(g,mat(0x436785,{metalness:.36, roughness:.19,emissive:0x31587e,emissiveIntensity:.38}),-1.42,1.69,-3.17,1.69,1.22,.05);
  for(let step=0;step<15;step++){
    const blind=box(g,mat(step%2?0x596368:0x686b61),-1.42,1.12+step*.081,-3.12,1.76,.055,.074);
    blind.rotation.x=-.25;
  }
  box(g,detail,-1.42,1.68,-3.07,.025,1.29,.02);
  box(g,sill,-1.42,.99,-3.04,1.98,.075,.42);
  const tableX=.59, tableZ=-.32;
  box(g,sill,tableX,.54,tableZ,1.38,1.06,.70);
  round(g,oak,tableX,1.083,tableZ,1.55,.084,.84);
  const tray=mat(0x5f5849,{metalness:.56, roughness:.58});
  for(let i=0;i<3;i++){
    round(g,oak,tableX,.34+i*.24,tableZ+.355,1.30,.21,.045);
    round(g,tray,tableX,.34+i*.24,tableZ+.386,.36,.026,.07);
  }
  const {animate}=placeBuiltProp(g,'radio',[.48,1.127,-.22],.13,.54);
  for(let i=0;i<6;i++){
    const sheet=box(g,mat(0xc6b8a2),.99,1.127+i*.0017,-.15+Math.sin(i)*.03,.22,.002,.30);
    sheet.rotation.y=.17+Math.sin(i)*.19;
  }
  const mug=mesh(g,'cylinder',mat(0x563a30),.99,1.19,-.49,.043,.12,.043);
  mug.receiveShadow=true;
  mesh(g,'cylinder',detail,.99,1.252,-.49,.034,.002,.034);
  mesh(g,'cylinder',bronze,1.18,1.145,-.60,.091,.033,.091);
  const stem=mesh(g,'cylinder',bronze,1.13,1.35,-.60,.013,.43,.013);
  stem.rotation.z=.26;
  mesh(g,new T.CylinderGeometry(.072,.144,.10,36,1,true),mat(0x536051,{side:T.DoubleSide,roughness:.49}),1.07,1.56,-.60,1,1,1);
  mesh(g,'sphere',warm,1.07,1.53,-.60,.057,.034,.055);
  practical(g,0xffbf7c,9.5,1.07,1.496,-.60,4.7);
  practical(g,0x6e9fe9,12,-1.35,1.94,-2.73,5.5);
  practical(g,0xd5d6ec,2.7,-1.34,1.84,.45,4);
  return {target:[.49,1.261,-.047],animate};
}
