import * as T from 'three';
import {material,mesh} from './rig.mjs';
import {placeBuiltProp} from './procedural-props.mjs';
import {proceduralFinish} from './procedural-finishes.mjs';

const modifier=new T.Color();
export function panel(group,finish,color,x,y,z,w,h,d){
  const geometry=new T.BoxGeometry(w,h,d);
  const uv=geometry.attributes.uv;
  for(const [face,[a,b]] of [[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]].entries()){
    for(let i=face*4;i<face*4+4;i++) uv.setXY(i,uv.getX(i)*a*.75,uv.getY(i)*b*.75);
  }
  const surface=material(modifier.setHex(color),{...proceduralFinish(finish)});
  if(finish==='stucco'){
    surface.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment.replace('diffuseColor *= sampledDiffuseColor;','diffuseColor *= mix(vec4(0.78,0.78,0.78,1.0),sampledDiffuseColor,0.43);'));
    };
  }
  return mesh(group,geometry,surface,x,y,z,1,1,1);
}
function spotlight(group,color,intensity,position,target){
  const light=new T.SpotLight(color,intensity,14,.85,.68,2);
  light.position.fromArray(position);
  light.target.position.fromArray(target);
  group.add(light,light.target);
}
const plain=(g,color,x,y,z,w,h,d)=>mesh(g,'box',material(color),x,y,z,w,h,d);
function room(g,{front,wall=0xc0bbb1,floor='concrete'}){
  panel(g,floor,0xafaba0,0,-.09,.6,8.8,.18,10.6);
  panel(g,'stucco',wall,0,1.57,-3.86,8.8,3.14,.16);
  for(const side of [-1,1]){
    panel(g,'stucco',wall,side*4.38,1.57,.52,.17,3.14,8.6);
    plain(g,0x3a3e3c,side*4.28,.073,.48,.074,.14,8.5);
  }
  plain(g,0x34372f,0,.073,-3.73,8.56,.14,.077);
  if(front) panel(g,'stucco',0xb9b6ac,0,3.09,1.1,8.7,.12,9.4).castShadow=false;
}
function window(g,x,z){
  plain(g,0x323837,x,2.04,z,2.25,1.45,.12);
  plain(g,0x66818d,x,2.04,z+.07,2.10,1.30,.045);
  for(const dx of [-.72,0,.72]) plain(g,0x434744,x+dx,2.04,z+.104,.041,1.31,.030);
  plain(g,0x474944,x,1.43,z+.17,2.37,.083,.31);
  spotlight(g,0xa9caec,125,[x,2.70,z+.8],[0,.50,-.7]);
}
export const detailedSets={
  operationsOffice:{
    label:'Operations office',look:'signal',
    preview:{from:[2.04,1.69,4.26],to:[1.56,1.61,3.82],aim:[-.24,1.22,-1.35],fov:40},
    build(g){
      room(g,{front:true,wall:0x899095});
      window(g,-1.95,-3.69);
      panel(g,'stucco',0x5c6364,2.72,1.21,-3.68,1.72,2.42,.17);
      plain(g,0x41484c,2.74,1.21,-3.56,1.28,2.30,.082);
      plain(g,0xa4a89c,3.18,1.02,-3.51,.096,.041,.058);
      panel(g,'wood',0x987d5e,-.58,.87,-1.47,2.42,.11,.96);
      for(const x of [-1.54,.39]) plain(g,0x4c504d,x,.068,-1.47,.154,.05,.84);
      plain(g,0x424943,-.58,.66,-1.88,2.22,.225,.05);
      for(let i=0;i<5;i++){
        const x=2.43+(i-2)*.088;
        panel(g,'fabric',[0x74675b,0x536663,0x496173][i%3],x,1.20,-1.40,.060,.221,.235);
        plain(g,0xaaa599,x,1.21,-1.282,.032,.057,.004);
      }
      placeBuiltProp(g,'crate',[2.53,.207,-1.47],-.08,.49);
      placeBuiltProp(g,'planter',[-3.21,0,-2.62],.16,.82);
      panel(g,'fabric',0x51605a,-.59,.006,-1.34,2.72,.012,2.12);
      for(const x of [-1.65,.48]) plain(g,0x333a3d,x,.41,-1.47,.086,.79,.78);
      placeBuiltProp(g,'woodenChair',[-1.63,0,-1.91],2.48);
      placeBuiltProp(g,'shelf',[2.55,0,-1.48],-.34);
      placeBuiltProp(g,'radio',[-.89,.925,-1.46],.23,.54);
      placeBuiltProp(g,'workLamp',[.20,.925,-1.58],.32);
      placeBuiltProp(g,'clipboard',[-.53,.929,-1.10],-.24);
      placeBuiltProp(g,'fireExtinguisher',[3.55,.04,-3.25],.36);
      const bounce=new T.HemisphereLight(0xc4d5e7,0x554237,.65);
      g.add(bounce);
      spotlight(g,0xffd8ae,52,[.30,2.39,-.38],[-.51,1.03,-1.49]);
      return {target:[-.90,1.10,-1.25]};
    },
  },
  serviceBay:{
    label:'Maintenance bay',look:'overcast',
    preview:{from:[2.66,1.91,4.43],to:[2.20,1.83,4.06],aim:[-.44,1.22,-1.78],fov:42},
    build(g){
      room(g,{front:true,wall:0xa2a49d});
      panel(g,'stucco',0x7c827e,-.97,1.53,-3.70,3.51,3.02,.16);
      for(let i=0;i<22;i++){
        plain(g,0x717879,-.97,.14+i*.127,-3.581,3.42,.019,.042);
      }
      placeBuiltProp(g,'workCart',[-1.34,0,-1.92],.25);
      placeBuiltProp(g,'fireExtinguisher',[1.09,.10,-3.28],-.10);
      placeBuiltProp(g,'shelf',[2.58,0,-2.56],-.28);
      placeBuiltProp(g,'woodenChair',[-2.64,0,-.88],.34);
      panel(g,'wood',0x8a6a4f,.64,.892,-2.52,1.57,.095,.64);
      for(const x of [-.03,1.31]) for(const z of [-2.78,-2.26])
        plain(g,0x465453,x,.431,z,.060,.862,.058);
      plain(g,0x424b4b,.64,.31,-2.52,1.50,.050,.54);
      placeBuiltProp(g,'workLamp',[.96,.942,-2.67],.25,.48);
      placeBuiltProp(g,'crate',[.47,.341,-2.48],-.08,.50);
      placeBuiltProp(g,'crate',[2.53,.213,-2.54],-.32,.48);
      for(const z of [-1.16,1.61]) plain(g,0x747971,-.1,.002,z,5,.005,.017);
      for(let i=0;i<4;i++) plain(g,0xab8a51,2.51,.004,-.88+i*.48,.048,.008,.182);
      for(const x of [-2.00,1.53]){
        plain(g,0x363f41,x,2.98,-.86,1.14,.13,.23);
        plain(g,0xd6d9cb,x,2.902,-.86,1.06,.026,.155);
        spotlight(g,0xe1edee,87,[x,2.85,-.86],[x*.9,.20,-1.45]);
      }
      return {target:[-1.34,.86,-1.92]};
    },
  },
};
