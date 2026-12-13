import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material,mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';
import {placeBuiltProp} from './procedural-props.mjs';

const rounded=new RoundedBoxGeometry(1,1,1,3,.045);
const stainless=texturedMaterial(0x7d919b,'metal',{metalness:.61,roughness:.31,bumpScale:.004});
const darkSteel=texturedMaterial(0x2d414d,'metal',{metalness:.55,roughness:.42,bumpScale:.004});
const bronze=texturedMaterial(0xaf8357,'metal',{metalness:.56,roughness:.37,bumpScale:.003});
const stone=texturedMaterial(0x706f70,'terrazzo',{roughness:.72});
const plaster=texturedMaterial(0x788284,'stucco',{roughness:.92,bumpScale:.013});
const walnut=texturedMaterial(0x655047,'wood',{roughness:.64,bumpScale:.008});
const rubber=texturedMaterial(0x35343a,'rubber',{roughness:.91});
const grout=material(0x494951);
const deepRecess=material(0x181b23,{roughness:.89});
const glass=material(0x101d26,{metalness:.20,roughness:.23});
const screw=material(0x535c5e,{metalness:.57,roughness:.40});
const unlit=material(0x266f66,{emissive:0x4fc4a7,emissiveIntensity:.57});
const warning=material(0x8e2424,{emissive:0xf83c2e,emissiveIntensity:1.35});
const porcelain=material(0xdfc4a0,{emissive:0xffc681,emissiveIntensity:.72});

function box(g,m,x,y,z,w,h,d,beveled=false){
  return mesh(g,beveled?rounded:'box',m,x,y,z,w,h,d);
}
function insetScrew(g,x,y,z){
  mesh(g,'cylinder',screw,x,y,z,.009,.005,.009).rotation.x=Math.PI/2;
  box(g,deepRecess,x,y,z+.003,.010,.002,.002).rotation.z=-.4;
}

export function buildHotelElevator(group){
  box(group,grout,0,-.102,.17,10.6,.20,10.2);
  for(let row=0;row<8;row++) for(let col=-4;col<=4;col++){
    const x=col*.78+(row%2?.39:0);
    box(group,stone,x,-.019,-2.32+row*.73,.766,.038,.716);
  }
  for(const side of [-1,1]){
    box(group,plaster,side*3.04,1.50,.08,.17,3,5.04);
    box(group,walnut,side*2.94,.53,.08,.046,1.06,5.04);
    box(group,bronze,side*2.91,1.09,.08,.033,.037,5.04);
  }
  box(group,plaster,0,3.055,.82,6.22,.15,5.94).castShadow=false;
  box(group,walnut,0,2.933,-1.63,6.08,.16,.19);
  box(group,porcelain,0,2.863,-1.523,5.71,.022,.018);
  const wallZ=-1.88;
  for(const side of [-1,1]){
    const x=side*1.99;
    box(group,plaster,x,1.52,wallZ,2.04,3.04,.27);
    box(group,walnut,x,.53,-1.716,2.04,1.06,.056);
    box(group,bronze,x,1.09,-1.675,2.05,.029,.037);
    box(group,darkSteel,x,.080,-1.683,2.05,.160,.045);
    for(const dx of [-.63,0,.63]) box(group,darkSteel,x+dx,.53,-1.684,.012,1.04,.021);
  }
  box(group,plaster,0,2.72,wallZ,2.06,.64,.27);
  box(group,deepRecess,0,1.18,-1.945,1.99,2.38,.22);

  // The front finish, inner jamb and door leaf sit in three distinct planes.
  for(const side of [-1,1]){
    box(group,bronze,side*.968,1.20,-1.649,.138,2.40,.157,true);
    box(group,darkSteel,side*.878,1.14,-1.727,.047,2.28,.199,true);
    box(group,stainless,side*.423,1.135,-1.824,.837,2.255,.041,true);
    box(group,darkSteel,side*.013,1.135,-1.795,.016,2.24,.022);
    box(group,stainless,side*.795,1.135,-1.796,.032,2.24,.015);
    box(group,darkSteel,side*.423,.151,-1.798,.833,.215,.017,true);
    for(let i=0;i<6;i++) box(group,stainless,side*.423,.089+i*.028,-1.786,.811,.002,.005);
  }
  box(group,bronze,0,2.363,-1.649,2.078,.133,.155,true);
  box(group,darkSteel,0,2.268,-1.740,1.777,.054,.182);
  box(group,stainless,0,.018,-1.650,1.850,.034,.283,true);
  for(let i=0;i<5;i++) box(group,darkSteel,0,.036,-1.75+i*.039,1.792,.003,.004);
  box(group,rubber,0,.008,-.972,1.89,.016,1.02,true);
  for(let i=0;i<13;i++) box(group,darkSteel,0,.017,-1.43+i*.074,1.82,.0035,.005);

  const display=2.574;
  box(group,bronze,0,display,-1.684,.50,.208,.078,true);
  box(group,glass,0,display,-1.637,.417,.147,.022,true);
  const normal=new T.Group(), broken=new T.Group();
  normal.position.set(0,display,-1.622);
  broken.position.copy(normal.position);
  group.add(normal,broken);
  for(const [x,y,w,h] of [[0,.039,.046,.007],[0,0,.046,.007],[0,-.039,.046,.007],
    [-.023,.020,.007,.030],[-.023,-.020,.007,.030],[.023,-.020,.007,.030]]){
    box(normal,unlit,x,y,0,w,h,.006);
  }
  for(const angle of [-.74,.74]) box(broken,warning,0,0,0,.011,.098,.009,true).rotation.z=angle;

  const callX=1.218, callZ=-1.616;
  box(group,darkSteel,callX,1.144,callZ,.154,.332,.045,true);
  box(group,stainless,callX,1.144,callZ+.027,.131,.302,.021,true);
  for(const y of [1.016,1.271]) insetScrew(group,callX,y,callZ+.040);
  const buttonCap=new T.Group();
  group.add(buttonCap);
  for(const y of [1.100,1.191]){
    mesh(group,'cylinder',bronze,callX,y,callZ+.047,.037,.018,.037).rotation.x=Math.PI/2;
    const surface=y>1.14?buttonCap:group;
    mesh(surface,'cylinder',glass,callX,y,callZ+.059,.029,.009,.029).rotation.x=Math.PI/2;
    const direction=y>1.14?1:-1;
    for(const side of [-1,1]){
      box(surface,y>1.14?porcelain:screw,callX+side*.010,y,callZ+.066,.006,.027,.006).rotation.z=side*direction*.70;
    }
  }
  const alarm=box(group,warning,callX,1.237,callZ+.045,.051,.011,.004,true);

  for(const x of [-1.53,1.75]){
    box(group,bronze,x,1.91,-1.624,.233,.425,.084,true);
    box(group,porcelain,x,1.91,-1.572,.129,.319,.028,true);
    for(const y of [1.75,2.07]) box(group,darkSteel,x,y,-1.55,.183,.028,.056,true);
    const light=new T.PointLight(0xffc382,8,4.5,2);
    light.position.set(x,1.96,-1.27);
    group.add(light);
  }
  placeBuiltProp(group,'planter',[-2.26,0,-1.18],-.23,.86);
  const key=new T.SpotLight(0xffdfbd,61,10,.95,.62,2);
  key.position.set(-1.0,3.00,2.70);
  key.target.position.set(.40,1.26,-1.74);
  const steelFill=new T.PointLight(0xb2d7ef,12,7,2);
  steelFill.position.set(1.84,2.74,.19);
  group.add(key,key.target,steelFill);
  return {target:[0,1.44,-1.6],animate(time,{mechanism={}}){
    const disabled=Boolean(mechanism.disabled);
    normal.visible=!disabled;
    broken.visible=disabled;
    alarm.visible=disabled&&Math.sin(time*5.2)>-.70;
    buttonCap.position.z=-.009*(mechanism.pressed??0);
  }};
}
