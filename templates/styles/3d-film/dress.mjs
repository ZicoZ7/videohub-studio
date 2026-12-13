import * as T from 'three';
import {material,mesh} from './rig.mjs';
import {smooth} from './motion.mjs';
import {fitLightClothing,lightClothingOptions} from './light-clothing.mjs';
import {fittedDetails} from './garment-details.mjs';
import {shapeTorso,torsoFrame} from './torso-fit.mjs';
import {sportShoeMaterial} from './sport-shoes.mjs';
import {proceduralFinish} from './procedural-finishes.mjs';

export const wardrobeOptions=[
  ['Original outfit','original'],
  ['Reflective field vest','vest'],
  ['Weather jacket','coat'],
  ['Utility apron','apron'],
  ['Patrol uniform','patrol'],
  ['Kitchen whites','kitchen'],
  ...lightClothingOptions,
  ['Slate work jacket','records'],
];

const uniforms={
  vest:{top:0xa65f27,pants:0x384049,trim:0xc5ceba,sleeves:0x4d5046,finish:.83,code:1},
  coat:{top:0x344e5a,pants:0x21282e,trim:0x657b83,sleeves:0x344e5a,finish:.78,code:2},
  records:{top:0x81929e,pants:0x525e66,trim:0x4b2a32,sleeves:0x81929e,finish:.86,code:12},
  apron:{top:0x715b53,pants:0x323839,trim:0x583234,sleeves:0x715b53,finish:.94,code:3},
  patrol:{top:0x263747,pants:0x253240,trim:0x90764c,sleeves:0x263747,finish:.82,code:4},
  kitchen:{top:0xe2ddd2,pants:0x303332,trim:0x252523,sleeves:0xe2ddd2,finish:.89,code:5},
  clinical:{top:0x4d817b,pants:0x416d70,trim:0xadc7c4,sleeves:0x4d817b,finish:.89,code:6},
  turnout:{top:0x9b7448,pants:0x8a6944,trim:0xd5d797,sleeves:0x9b7448,finish:.89,code:7},
  service:{top:0x415b73,pants:0x364041,trim:0xa8c1cd,sleeves:0x415b73,finish:.92,code:8},
  visitor:{top:0xa97354,pants:0x505c58,trim:0xc08f76,sleeves:0xa97354,finish:.90,code:9},
  jordanCasual:{top:0x28698e,pants:0x344458,trim:0x94b4c7,sleeves:0x28698e,finish:.89,code:11},
  clinic:{top:0xdedbd0,pants:0x4b7076,trim:0x4b807f,sleeves:0xdedbd0,finish:.88,code:10},
};
const clothWhite=material(0xe7dfd0,{roughness:.84});
const helmetShell=material(0xad3a28,{roughness:.61});
const clothing=/casualsuit|elegantsuit|tailored|^shoes/i;
const getComponent=['getX','getY','getZ','getW'];

function replacementMaterial(original,style,section,bodyHeight){
  const replacement=new T.MeshStandardMaterial({
    color:0xffffff, roughness:style.finish, metalness:.025,
    map:original.map, normalMap:original.normalMap, normalScale:original.normalScale?.clone(),
    aoMap:original.aoMap, roughnessMap:original.roughnessMap,
    side:original.side,
  });
  if(section!=='shoes'){
    replacement.bumpMap=proceduralFinish('fabric').bumpMap;
    replacement.bumpScale=.009;
  }
  replacement.name='Fitted outfit · '+section;
  replacement.customProgramCacheKey=()=> 'fitted-fabric-v2';
  replacement.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      fabricTop:{value:new T.Color(style.top)},fabricPants:{value:new T.Color(style.pants)},
      fabricTrim:{value:new T.Color(style.trim)},fabricMode:{value:style.code},
      fabricZone:{value:section==='top'?1:section==='bottom'?0:2},fabricSize:{value:bodyHeight/1.7},
    });
    shader.vertexShader='varying vec3 vFittedFabric;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvFittedFabric=position;');
    shader.fragmentShader=`varying vec3 vFittedFabric;
      uniform vec3 fabricTop, fabricPants, fabricTrim;
      uniform float fabricMode, fabricZone, fabricSize;
      float stripe(float x,float lo,float hi){return smoothstep(lo,lo+.003,x)*(1.0-smoothstep(hi-.003,hi,x));}
      `+shader.fragmentShader.replace('#include <map_fragment>',`
      vec3 p=vFittedFabric/fabricSize;
      float torso=1.0-smoothstep(.18,.25,abs(p.x));
      float front=smoothstep(.048,.125,p.z)*torso;
      float top=fabricZone<1.5?fabricZone:smoothstep(.84,.99,p.y);
      vec3 cloth=mix(fabricPants,fabricTop,top);
      float detail=0.0;
      if(fabricMode==1.0){
        cloth=mix(cloth,cloth*.51,(1.0-torso)*top);
        detail=(stripe(p.y,.993,1.022)+stripe(p.y,1.073,1.102))*torso*top;
      }else if(fabricMode==2.0){
        float placket=(1.0-smoothstep(.012,.021,abs(p.x)))*front*top;
        cloth*=1.0-.20*placket;
        cloth*=1.0-.21*stripe(p.y,.94,.967)*top;
      }else if(fabricMode==3.0){
        float bibStraps=stripe(abs(p.x),.054,.081)*stripe(p.y,1.27,1.43);
        detail=front*bibStraps;
      }else if(fabricMode==4.0){
        cloth*=1.0-.64*stripe(p.y,.922,.953)*top;
      }else if(fabricMode==6.0||fabricMode==8.0){
        detail=front*stripe(p.x,.056,.115)*stripe(p.y,1.235,1.253);
        cloth*=1.0-.24*front*stripe(p.x,.053,.126)*stripe(p.y,1.16,1.237);
      }else if(fabricMode==7.0){
        detail=stripe(p.y,1.09,1.127)+stripe(p.y,.272,.326);
        cloth*=1.0-.27*front*(1.0-smoothstep(.004,.013,abs(p.x)))*top;
      }else if(fabricMode==9.0){
        float knit=.95+.036*sin(p.x*730.0)*sin(p.y*31.0);
        cloth*=mix(1.0,knit,top);
        detail=.35*stripe(p.y,.943,.969)*top;
      }else if(fabricMode==10.0){
        float opening=1.0-smoothstep(.030,.052,abs(p.x));
        float collar=stripe(p.y,1.25,1.48)*(1.0-smoothstep(.023,.085,abs(p.x)));
        detail=front*top*max(opening,collar);
      }else if(fabricMode==11.0){
        cloth*=1.0-.16*stripe(p.y,.939,.964)*top;
        detail=.48*front*stripe(p.y,1.416,1.433)*(1.0-smoothstep(.049,.075,abs(p.x)));
      }else if(fabricMode==12.0){
        float opening=.018+.088*smoothstep(1.14,1.48,p.y);
        float lapel=abs(p.x)-opening;
        float inset=front*top*smoothstep(1.13,1.19,p.y);
        detail=(1.0-smoothstep(-.004,.004,lapel))*inset;
        cloth*=1.0-.20*inset*stripe(lapel,.006,.031);
        float pocket=front*top*stripe(abs(p.x),.083,.165)*stripe(p.y,1.023,1.036);
        float button=1.0-smoothstep(.007,.012, min(length(vec2(p.x,p.y-1.108)),length(vec2(p.x,p.y-1.013))));
        cloth*=1.0-.26*pocket-.48*button*front*top;
      }
      // Keep the original garment's baked folds and stitching in the new dye.
      float fabricRelief=1.0;
      #ifdef USE_MAP
        vec3 originalDye=texture2D(map,vMapUv).rgb;
        float value=dot(originalDye,vec3(.2126,.7152,.0722));
        fabricRelief=mix(.73,1.18,smoothstep(.018,.48,value));
      #endif
      float weave=sin(p.x*870.0+p.y*970.0)*sin(p.y*960.0-p.z*875.0);
      diffuseColor.rgb *= mix(cloth,fabricTrim,clamp(detail,0.0,1.0))*fabricRelief*(1.0+weave*.023);
      `);
  };
  return replacement;
}

// Use the anatomical mesh's existing skin weights to carry cloth past a
// sleeveless armhole. Clips follow the elbow and wrist on every body size.
function sleeveMask(mesh){
  const {position,skinIndex,skinWeight}=mesh.geometry.attributes;
  const bones=mesh.skeleton.bones;
  const sleeve=new Float32Array(position.count);
  for(let i=0;i<position.count;i++){
    for(const get of getComponent){
      const name=bones[skinIndex[get](i)].name;
      if(/^(upperarm|lowerarm)(_|twist)/.test(name)) sleeve[i]+=skinWeight[get](i);
    }
    const x=Math.abs(position.getX(i)),y=position.getY(i);
    // Close the shoulder cap through the clavicle and back of the armhole.
    const shoulder=smooth((x-.069)/.035)*smooth((y-1.135)/.081)*(1-smooth((y-1.395)/.023));
    sleeve[i]=Math.max(sleeve[i],shoulder);
  }
  return new T.Float32BufferAttribute(sleeve,1);
}

function sleeveMaterial(original,color){
  const surface=original.clone();
  surface.customProgramCacheKey=()=> 'skinned-sleeve-'+original.customProgramCacheKey();
  surface.onBeforeCompile=shader=>{
    original.onBeforeCompile(shader);
    shader.uniforms.sleeveColor={value:new T.Color(color)};
    shader.vertexShader='attribute float sleeveMask; varying float vSleeve;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvSleeve=sleeveMask;\ntransformed+=normal*(.003*smoothstep(.36,.54,vSleeve));');
    shader.fragmentShader='uniform vec3 sleeveColor; varying float vSleeve;\n'+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,sleeveColor,smoothstep(.36,.54,vSleeve));')
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.82,smoothstep(.36,.54,vSleeve));');
  };
  return surface;
}

export function buildWardrobe(character,height,lightBody,profile,file,ground,defaultOutfit,sportShoes){
  const source=[];
  const ankleLining=[];
  let anatomy;
  let lightClothing;
  let crown=-Infinity;
  const point=new T.Vector3();
  character.traverse(mesh=>{
    if(!mesh.isSkinnedMesh) return;
    if(/skinned_ankle_lining/i.test(mesh.name)) ankleLining.push(mesh);
    if(/anatomical/i.test(mesh.name)) anatomy=mesh;
    if(/anatomical|hairline|short01|ponytail/i.test(mesh.name)){
      const positions=mesh.geometry.attributes.position;
      for(let i=0;i<positions.count;i++){
        if(positions.getY(i)<height*.86) continue;
        mesh.getVertexPosition(i,point);
        crown=Math.max(crown,character.worldToLocal(mesh.localToWorld(point)).y);
      }
    }
    if(!clothing.test(mesh.name)) return;
    mesh.geometry.computeBoundingBox();
    const {min,max}=mesh.geometry.boundingBox;
    const section=/^shoes/i.test(mesh.name)?'shoes':max.y<1.08?'bottom':min.y>.64?'top':'both';
    const originalFabric=sportShoes&&section==='top'?mesh.material.clone():null;
    if(originalFabric){
      originalFabric.bumpMap=proceduralFinish('fabric').bumpMap;
      originalFabric.bumpScale=.006;
      originalFabric.roughness=.86;
      mesh.material=originalFabric;
    }
    source.push({mesh,visible:mesh.visible,section,bind:mesh.geometry,material:mesh.material,originalFabric,
      sport: sportShoes&&section==='shoes'?sportShoeMaterial(mesh.material):null});
  });
  const layers=new Map();
  const head=character.getObjectByName('head');
  const neck=character.getObjectByName('neck_01');
  const shirt=source.find(({section})=>section==='top'||section==='both')?.mesh;
  const neckHeight=neck?character.worldToLocal(neck.getWorldPosition(new T.Vector3())).y:height*.84;
  const sleeveless=source.some(({mesh,section})=>section==='top'&&/^female_casualsuit/i.test(mesh.name));
  const bareSkin=anatomy?.material;
  const originalFit=source.filter(({section})=>section!=='shoes');
  if(anatomy&&originalFit.length){
    for(const item of originalFit) item.original=item.bind.clone();
    shapeTorso(originalFit.map(({original})=>original.attributes.position),
      torsoFrame(anatomy.skeleton,file,profile),'original');
    for(const {original} of originalFit){
      original.computeVertexNormals();
      original.computeBoundingBox();
      original.computeBoundingSphere();
    }
  }
  const skinByOutfit=new Map();
  const skinGeometry=sleeveless&&anatomy?anatomy.geometry.clone():null;
  if(skinGeometry){
    skinGeometry.setAttribute('sleeveMask',sleeveMask(anatomy));
    anatomy.geometry=skinGeometry;
  }
  function create(name){
    const style=uniforms[name];
    const pieces=source.map(({mesh:original,section,material})=>{
      const replacement=original.clone(false);
      replacement.material=section==='shoes'
        ? (name==='jordanCasual'?sportShoeMaterial(material):new T.MeshStandardMaterial({
            color:0x5b5956,roughness:.78,map:material.map,normalMap:material.normalMap,aoMap:material.aoMap,
          }))
        : replacementMaterial(material,style,section,height);
      replacement.name='fitted-'+name+'-'+original.name;
      original.parent.add(replacement);
      return replacement;
    });
    pieces.push(...fittedDetails(shirt,name,neckHeight));
    if((name==='kitchen'||name==='turnout')&&head){
      const cap=new T.Group();
      const factor=height/1.70;
      const pivot=character.worldToLocal(head.getWorldPosition(new T.Vector3()));
      if(name==='kitchen'){
        mesh(cap,'cylinder',clothWhite,pivot.x,crown+.009*factor,pivot.z,.091*factor,.060*factor,.096*factor);
        mesh(cap,'sphere',clothWhite,pivot.x,crown+.044*factor,pivot.z,.102*factor,.046*factor,.106*factor);
      }else{
        mesh(cap,'sphere',helmetShell,pivot.x,crown-.031*factor,pivot.z-.014*factor,.106*factor,.071*factor,.130*factor);
        mesh(cap,'cylinder',helmetShell,pivot.x,crown-.054*factor,pivot.z-.025*factor,.124*factor,.020*factor,.154*factor);
      }
      character.add(cap);
      character.updateMatrixWorld(true);
      head.attach(cap);
      pieces.push(cap);
    }
    return pieces;
  }
  function select(name){
    const changed=Object.hasOwn(uniforms,name)&&source.length>0;
    const light=lightBody&&anatomy&&lightClothingOptions.some(([,id])=>id===name);
    const roleLining=name===defaultOutfit&&['kitchen','visitor'].includes(name);
    const lining=file==='maya'&&sleeveless&&lightBody
      ? name==='original'?0x633650:roleLining?uniforms[name].top:null : null;
    if((light||lining)&&!lightClothing) lightClothing=fitLightClothing(anatomy,lightBody,profile,bareSkin,file,ground);
    for(const {mesh,visible,original,bind,material,sport} of source){
      mesh.visible=!changed&&!light&&visible;
      mesh.geometry=mesh.visible&&original?original:bind;
      if(sport) mesh.material=name==='original'?sport:material;
    }
    for(const mesh of ankleLining) mesh.visible=!light;
    if(changed&&!layers.has(name)) layers.set(name,create(name));
    for(const [id,parts] of layers) for(const part of parts) part.visible=changed&&id===name;
    lightClothing?.select(name,lining);
    if(skinGeometry&&!light){
      if(changed&&!skinByOutfit.has(name)){
        skinByOutfit.set(name,sleeveMaterial(bareSkin,uniforms[name].sleeves));
      }
      anatomy.material=changed?skinByOutfit.get(name):bareSkin;
    }
  }
  if(source.length) layers.set('kitchen',create('kitchen'));
  return {select,dispose(){
    lightClothing?.dispose();
    for(const parts of layers.values()) for(const part of parts){
      if(part.isSkinnedMesh) part.material.dispose();
      if(part.name==='Skinned garment detail') part.geometry.dispose();
      part.removeFromParent();
    }
    skinGeometry?.dispose();
    for(const {sport,originalFabric} of source){
      sport?.dispose();
      originalFabric?.dispose();
    }
    for(const {original} of originalFit) original?.dispose();
    for(const skin of skinByOutfit.values()) skin.dispose();
  }};
}
