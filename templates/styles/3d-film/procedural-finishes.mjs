import * as T from 'three';
import {material} from './rig.mjs';

const finishes=new Map();
const presets={
  wood:[.78,.015],planks:[.82,.018],stucco:[.94,.021],concrete:[.89,.022],asphalt:[.94,.028],
  terrazzo:[.65,.009],fabric:[.94,.011],metal:[.46,.007],rubber:[.88,.007],
};
const fade=t=>t*t*(3-2*t);
function random(x,y){
  let n=Math.imul(x+71,374761393)^Math.imul(y+193,668265263);
  n=Math.imul(n^(n>>>13),1274126177);
  return ((n^(n>>>16))>>>0)/4294967295;
}
function noise(u,v,xCells,yCells){
  const x=u*xCells,y=v*yCells,i=Math.floor(x),j=Math.floor(y);
  const tx=fade(x-i),ty=fade(y-j);
  const a=i%xCells,b=j%yCells,c=(i+1)%xCells,d=(j+1)%yCells;
  return T.MathUtils.lerp(T.MathUtils.lerp(random(a,b),random(c,b),tx),T.MathUtils.lerp(random(a,d),random(c,d),tx),ty);
}
function finishTextures(key){
  const size=256;
  const color=new Uint8Array(size*size*4);
  const bump=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){
    const u=x/size,v=y/size;
    const low=noise(u,v,7,7), grain=random(x,y), aggregate=noise(u,v,54,58);
    let relief=.5*aggregate+.35*grain+.15*low;
    let shade=.80+.13*low+.055*(grain-.5);
    if(key==='wood'||key==='planks'){
      const grainLine=Math.sin(2*Math.PI*(17*v+1.6*noise(u,v,3,11)+.16*Math.sin(u*Math.PI*2)));
      relief=.51+.24*grainLine+.18*(noise(u,v,8,64)-.5);
      shade=.80+.11*grainLine+.17*low;
      if(key==='planks'){
        const tile=Math.floor(v*6);
        const row=v*6-tile;
        const joint=(u+tile*.37)%1;
        const seam=Math.min(row,1-row,joint*2,(1-joint)*2);
        const join=fade(T.MathUtils.clamp(seam/.036,0,1));
        shade*=.66+.34*join;
        relief*=.53+.47*join;
      }
    }else if(key==='fabric'){
      const weave=Math.sin(2*Math.PI*64*u)*Math.sin(2*Math.PI*64*v);
      relief=.52+.22*weave+.14*grain;
      shade=.87+.047*weave+.08*low;
    }else if(key==='terrazzo'||key==='asphalt'){
      const chip=T.MathUtils.smoothstep(aggregate,.58,.8);
      shade+=chip*(key==='asphalt'?.18:.16)*(grain>.4?1:-1);
    }else if(key==='metal'){
      relief=noise(u,v,11,96)*.65+.35*grain;
      shade=.88+.12*relief;
    }
    const offset=(y*size+x)*4;
    const diffuse=Math.round(T.MathUtils.clamp(shade,0,1)*255);
    const height=Math.round(T.MathUtils.clamp(relief,0,1)*255);
    color.set([diffuse,diffuse,diffuse,255],offset);
    bump.set([height,height,height,255],offset);
  }
  const textures=[color,bump].map((pixels,index)=>{
    const map=new T.DataTexture(pixels,size,size);
    map.colorSpace=index===0?T.SRGBColorSpace:T.NoColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.generateMipmaps=true;
    map.minFilter=T.LinearMipmapLinearFilter;
    map.magFilter=T.LinearFilter;
    map.anisotropy=8;
    map.needsUpdate=true;
    return map;
  });
  return textures;
}
export function proceduralFinish(key){
  if(!Object.hasOwn(presets,key)) return undefined;
  if(!finishes.has(key)){
    const [map,bumpMap]=finishTextures(key);
    const [roughness,bumpScale]=presets[key];
    finishes.set(key,{map,bumpMap,roughness,bumpScale});
  }
  return finishes.get(key);
}
export const texturedMaterial=(color,finish,options)=>material(color,{...proceduralFinish(finish),...options});
