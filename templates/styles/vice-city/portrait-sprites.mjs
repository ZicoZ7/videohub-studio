import * as T from 'three';
import {characterSvg} from './cast.mjs';

const drawing={left:-6,top:-24,width:232,height:269,sole:234};
const density=2.48;
const imageWidth=Math.round(drawing.width*density);
const imageHeight=Math.round(drawing.height*density);
const viewBox=[drawing.left,drawing.top,drawing.width,drawing.height].join(' ');

export async function decodePortraitSprite(spec,options){
  const image=new Image();
  const viewport='width="'+imageWidth+'" height="'+imageHeight+'" viewBox="'+viewBox+'"';
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(characterSvg(spec.id,{
    ...options,parts:spec.parts,showProp:options.showProp??false,
  }).replace(/viewBox="[^"]+"/,viewport));
  await image.decode();
  return image;
}

export function makePortraitSprite(room,{height=1.67,tint=0xffffff,feetLift=.018,seatDrop=0}={}){
  const unit=height/(drawing.sole-12);
  const canvas=document.createElement('canvas');
  canvas.width=imageWidth;
  canvas.height=imageHeight;
  const pen=canvas.getContext('2d');
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  const geometry=new T.PlaneGeometry(drawing.width*unit,drawing.height*unit,1,24);
  geometry.translate((drawing.left+drawing.width/2-110)*unit,(drawing.sole-drawing.top-drawing.height/2)*unit,0);
  const vertices=geometry.attributes.position;
  const seatDelta=new Float32Array(vertices.count*3);
  for(let i=0;i<vertices.count;i++){
    const y=vertices.getY(i);
    seatDelta[i*3+1]=-seatDrop*(1-T.MathUtils.smoothstep(y,.04,.31));
    seatDelta[i*3+2]=.343*(1-T.MathUtils.smoothstep(y,.44,.70));
  }
  geometry.morphAttributes.position=[new T.BufferAttribute(seatDelta,3)];
  geometry.morphTargetsRelative=true;
  const surface=new T.MeshBasicMaterial({map,color:tint,alphaTest:.16,side:T.DoubleSide,toneMapped:false});
  const actor=new T.Mesh(geometry,surface);
  room.add(actor);

  const shade=document.createElement('canvas');
  shade.width=shade.height=64;
  const ctx=shade.getContext('2d');
  const gradient=ctx.createRadialGradient(32,32,3,32,32,30);
  gradient.addColorStop(0,'#28192c82');
  gradient.addColorStop(.58,'#28192c36');
  gradient.addColorStop(1,'#28192c00');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  const shadowMap=new T.CanvasTexture(shade);
  const shadow=new T.Mesh(new T.PlaneGeometry(.91,.60),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;
  room.add(shadow);
  let previous;
  const images=new Map();
  return {
    async load(spec,entries){
      await Promise.all([...entries].map(async ([key,options])=>{images.set(key,await decodePortraitSprite(spec,options));}));
    },
    show({key,mark,width=1,seatDepth=0},camera){
      actor.visible=shadow.visible=Boolean(key);
      if(!key) return;
      if(previous!==key){
        pen.clearRect(0,0,canvas.width,canvas.height);
        pen.drawImage(images.get(key),0,0,canvas.width,canvas.height);
        map.needsUpdate=true;
        previous=key;
      }
      const [x,y,z]=mark;
      actor.position.set(x,y+feetLift,z);
      actor.rotation.y=Math.atan2(camera.position.x-x,camera.position.z-z);
      actor.scale.x=width;
      actor.morphTargetInfluences[0]=seatDepth;
      shadow.position.set(x,y-seatDrop*seatDepth+.011,z+.08);
    },
    anchor(x,y,depth=0){
      return actor.localToWorld(new T.Vector3((x-110)*unit,(drawing.sole-y)*unit,depth));
    },
    dispose(){
      images.clear();
      for(const item of [geometry,surface,map,shadowMap,shadow.geometry,shadow.material]) item.dispose();
    },
  };
}
