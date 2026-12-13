import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {locations, props} from './shared-vice/sets.mjs';
import {material, mesh} from './rig.mjs';
import {placeBuiltProp} from './procedural-props.mjs';
import {proceduralFinish} from './procedural-finishes.mjs';
import {tileGeometry} from './shared-vice/surfaces.mjs';
import {builtFixtures} from './fixtures.mjs';

const surfaces=new Map();
const sharedSetModels=['bench','planter','stool','crate','car','palm'];
const softlyRounded=new RoundedBoxGeometry(1,1,1,3,.12);
function finish(color,{surface,glow}={}){
  const key=color+'/'+surface+'/'+glow;
  if(!surfaces.has(key)){
    const shade=new T.Color(color);
    const texture=proceduralFinish(surface==='vinyl'?'fabric':surface);
    shade.lerp(new T.Color().setScalar(shade.r*.21+shade.g*.72+shade.b*.07),texture ? .42 : .55);
    const finish=material(shade,{
      ...(surface==='metal' && {metalness:.53,roughness:.40}),
      ...(surface==='glass' && {metalness:.18,roughness:.26}),
      ...(surface==='water' && {metalness:.28,roughness:.32}),
      ...(surface==='terrazzo' && {roughness:.53}),
      ...(glow && {emissive:shade,emissiveIntensity:glow*2.2}),
      ...texture,
    });
    if(texture && surface!=='wood'){
      const blend=surface==='stucco'?.14:.38;
      finish.bumpScale*=.72;
      finish.customProgramCacheKey=()=> 'shared-finish-'+blend;
      finish.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment
          .replace('diffuseColor *= sampledDiffuseColor;',`diffuseColor *= mix(vec4(.82,.82,.82,1.0),sampledDiffuseColor,${blend});`));
      };
    }else if(!texture&&!glow&&surface!=='glass'&&surface!=='water'&&surface!=='wood'){
      finish.customProgramCacheKey=()=> 'shared-material-grain';
      finish.onBeforeCompile=shader=>{
        shader.vertexShader='varying vec3 vFilmSurface;\n'+shader.vertexShader
          .replace('#include <begin_vertex>','#include <begin_vertex>\nvFilmSurface=(modelMatrix*vec4(position,1.0)).xyz;');
        shader.fragmentShader='varying vec3 vFilmSurface;\n'+shader.fragmentShader
          .replace('#include <color_fragment>',`#include <color_fragment>
            vec3 p=vFilmSurface*53.0;
            float grain=sin(p.x*5.8+p.z*8.2)*sin(p.y*6.3+p.z*5.2);
            float wear=sin(p.x*.19+p.y*.27)*sin(p.z*.33-p.x*.17);
            diffuseColor.rgb*=.96+.040*grain+.039*wear;
          `);
      };
    }
    surfaces.set(key,finish);
  }
  return surfaces.get(key);
}
export function buildFixtures(group,{upholsteredFurniture=false,interior=false}={}){
  function texturedBox(x,y,z,w,h,d,color,options){
    const geometry=new T.BoxGeometry(w,h,d);
    tileGeometry(geometry,options.surface);
    return mesh(group,geometry,finish(color,options),x,y,z,1,1,1);
  }
  const plaster={surface:'stucco'};
  const groutColors=new Map([[0xaa8790,0x817b73],[0xb38c70,0x675145],[0xb7a4a0,0x8f887e]]);
  return {
    furniture(id,x,z,width){
      if(Object.hasOwn(builtFixtures,id)){
        builtFixtures[id](group,x,z);
        return true;
      }
      if(!sharedSetModels.includes(id)&&!(id==='homeCouch'&&upholsteredFurniture)) return false;
      placeBuiltProp(group,id,[x,0,z],id==='car'?Math.PI/2:0,width);
      return true;
    },
    box(x,y,z,w,h,d,color,options){
      if(options?.surface==='wood'&&w>4&&d>4&&h<.3) options={...options,surface:'planks'};
      if(y<.012&&h<.008&&(w>4||d>4)) color=groutColors.get(color)??color;
      if(interior&&options?.surface==='stucco'&&w>=12&&h>=4.25&&d<.4){
        // Continue the original back wall into a room behind the existing camera path.
        for(const side of [-1,1]){
          const returnWall=texturedBox(x+side*(w*.5-.12),y,z+4,.25,h,8,color,plaster);
          returnWall.castShadow=false;
        }
        texturedBox(x,y+h*.5+.10,z+3.8,w,.19,7.8,0xd2c7b7,plaster).castShadow=false;
      }
      if(proceduralFinish(options?.surface)?.map&&!options.outline){
        return texturedBox(x,y,z,w,h,d,color,options);
      }
      const rounded=options?.surface==='vinyl' || options?.outline;
      return mesh(group,rounded?softlyRounded:'box',finish(color,options),x,y,z,w,h,d);
    },
    cylinder(x,y,z,r,h,color,options){return mesh(group,'cylinder',finish(color,options),x,y,z,r,h,r);},
    sphere(x,y,z,r,color,options){return mesh(group,'sphere',finish(color,options),x,y,z,r,r,r);},
  };
}

export const sharedSets=Object.fromEntries(Object.entries(locations).map(([key,room])=>[key,{
  label:room.name.replace('Seabreeze Home · ','Home · '),
  look:room.preset,
  outdoor:['road','yard'].includes(room.type),
  preview:room.type==='home'
    ? {from:[2.7,2.12,5.75],to:[1.94,2.05,5.40],aim:[0,1.22,-1.22],fov:44}
    : {from:room.camera,to:room.camera.map((value,index)=>value*(index===1?.97:.92)),aim:room.aim,fov:43},
  build(group){
    const interior=['counter','stage','workroom','lobby','store','shop'].includes(room.type);
    room.build(buildFixtures(group,{upholsteredFurniture:key==='homeLiving',interior}));
    if(!['road','yard'].includes(room.type)){
      const fill=new T.PointLight(0xffdfb6,room.preset==='night'?14:25,9,2);
      fill.position.set(-1.9,2.6,-.4);
      group.add(fill);
    }
    return {target:room.aim};
  },
}]));

const raised={lightBox:[0,.28,0],louvers:[0,.47,0],cassette:[0,.11,0],jazzBottle:[0,0,0],jazzCup:[0,0,0],jazzLamp:[0,0,0]};
export const sharedProps=Object.fromEntries(Object.entries(props).map(([key,build])=>[key,group=>{
  build(buildFixtures(group),...(raised[key]??[0,0]));
}]));
