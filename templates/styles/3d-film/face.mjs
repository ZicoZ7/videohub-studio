import * as T from 'three';
import {smooth} from './motion.mjs';

export const faceExpressions = {
  neutral:{},happy:{smile:.82},angry:{browPinch:.85,frown:.32},scared:{browRaise:.69,open:.45,frown:.32},
  smug:{smirk:.83},shocked:{open:.88,browRaise:.80,round:.32},sad:{frown:.70,browPinch:-.45},
  determined:{browPinch:.70,round:.14},skeptical:{smirk:.82,oneBrow:.86,squintLeft:.65,round:.14},
  tired:{blink:.34,frown:.25},confused:{browPinch:-.66,browRaise:.20,frown:.50,round:.48,open:.19},
  laugh:{smile:1.17,laughOpen:.82,cheeks:.86,blink:.45},concerned:{browPinch:-.56,frown:.37},
  surprised:{open:.52,browRaise:.70},
  relieved:{smile:.49,cheeks:.36,blink:.32,open:.16},
  disgusted:{frown:.38,smirk:-.43,squintLeft:.35,noseWrinkle:.83},
  wincing:{blink:.90,browPinch:.54,noseWrinkle:.48,frown:.53},
  focused:{browPinch:.31,blink:.10,lipPress:.63},
};
const channels=['smile','frown','smirk','open','round','browRaise','browPinch','oneBrow','blink','squintLeft','laughOpen','cheeks','noseWrinkle','lipPress'];
const width=(center,radius,point)=>smooth(1-Math.abs(point-center)/radius);
const allowed=/anatomical[_\s]+body|eyelashes|eyebrow/i;

export function buildFace(character){
  const parts=[];
  let eye,teeth,brow;
  character.traverse(mesh=>{
    if(!mesh.isMesh) return;
    if(allowed.test(mesh.name)) parts.push(mesh);
    mesh.geometry.computeBoundingBox();
    if(/eyelashes/i.test(mesh.name)) eye=mesh.geometry.boundingBox;
    if(/teeth_base/i.test(mesh.name)) teeth=mesh.geometry.boundingBox;
    if(/eyebrow/i.test(mesh.name)) brow=mesh.geometry.boundingBox;
  });
  if(!eye || !teeth || !brow) return {apply(){},dispose(){}};
  const eyeY=(eye.min.y+eye.max.y)*.5;
  const eyeZ=eye.min.z-.019;
  const browY=(brow.min.y+brow.max.y)*.5;
  const mouthY=teeth.max.y-.018;
  const mouthZ=teeth.max.z-.025;
  const meshList=[];
  for(const mesh of parts){
    const shape=mesh.geometry.clone();
    const source=shape.attributes.position;
    const brows=/eyebrow/i.test(mesh.name);
    const lashes=/eyelashes/i.test(mesh.name);
    const basis=channels.map(name=>{
      const delta=new Float32Array(source.count*3);
      for(let i=0;i<source.count;i++){
        const x=source.getX(i),y=source.getY(i),z=source.getZ(i),ax=Math.abs(x);
        const area=width(0,.078,x)*width(mouthY,.086,y)*smooth((z-mouthZ)/.029);
        const lips=width(mouthY,.027,y)*width(0,.052,x)*smooth((z-mouthZ)/.017);
        const corner=width(.028,.032,ax)*width(mouthY,.041,y)*smooth((z-mouthZ)/.025);
        const ridge=(brows?1:width(browY,.026,y)*smooth((z-eyeZ)/.02))*width(.032,.050,ax);
        const lid=(lashes?1:width(eyeY,.030,y)*smooth((z-eyeZ)/.018))*width(.032,.035,ax);
        let dx=0,dy=0,dz=0;
        switch(name){
          case 'smile': dx=Math.sign(x)*.013*corner;dy=.021*corner+.004*area;break;
          case 'frown': dy=-.016*corner;break;
          case 'smirk': dy=.016*corner*(x>=0?1:-.30);break;
          case 'open': if(!brows&&!lashes){dy=-.041*area*smooth((mouthY-y+.009)/.032);dz=.010*lips;}break;
          case 'round': dx=-x*.48*lips;dz=.014*lips;break;
          case 'browRaise':dy=.018*ridge;break;
          case 'browPinch':dy=-.015*ridge*(1-.60*smooth((ax-.013)/.042));dx=-Math.sign(x)*.006*ridge;break;
          case 'oneBrow':dy=(x>=0?.020:-.010)*ridge;break;
          case 'cheeks':dy=.012*width(.045,.032,ax)*width(mouthY+.040,.047,y)*smooth((z-mouthZ)/.035);break;
          case 'laughOpen':dy=-.022*area*smooth((mouthY-y+.006)/.027)+.009*lips*smooth((y-mouthY+.003)/.021);break;
          case 'noseWrinkle':dy=.013*width(0,.036,x)*width(mouthY+.035,.035,y)*smooth((z-mouthZ)/.019);break;
          case 'lipPress':dy=-(y-mouthY)*.54*lips;dz=-.005*lips;break;
          case 'blink':
          case 'squintLeft':
            if(name==='squintLeft'&&x<0) break;
            if(y>eyeY-.008 && !brows){dy=-.018*lid*smooth((y-eyeY+.009)/.024);dz=.0015*lid;}
            break;
        }
        if((brows||lashes)&&['smile','frown','smirk','open','round','cheeks','laughOpen','noseWrinkle','lipPress'].includes(name)) continue;
        delta.set([dx,dy,dz],i*3);
      }
      return new T.BufferAttribute(delta,3);
    });
    shape.morphAttributes.position=basis;
    shape.morphTargetsRelative=true;
    mesh.geometry=shape;
    mesh.updateMorphTargets();
    meshList.push(mesh);
  }
  const mouths={closed:{open:-.2},wide:{open:.92},ee:{open:.22,smile:.64},oo:{open:.63,round:.81}};
  return {
    apply(time,{expression='neutral',mouth,blink=false}){
      const weights={...faceExpressions[expression]};
      if(expression==='laugh'){
        const pulse=.79+.21*Math.cos(time*17);
        weights.laughOpen*=pulse;
        weights.blink*=.87+.13*pulse;
      }
      if(mouth==='talk') weights.open=Math.max(0,.12+.54*Math.abs(Math.sin(time*24)));
      else if(typeof mouth==='number') weights.open=mouth;
      else if(mouths[mouth]) Object.assign(weights,mouths[mouth]);
      if(blink) weights.blink=1;
      for(const mesh of meshList){
        channels.forEach((channel,index)=>{mesh.morphTargetInfluences[index]=weights[channel]??0;});
      }
    },
    dispose(){for(const mesh of meshList) mesh.geometry.dispose();},
  };
}
