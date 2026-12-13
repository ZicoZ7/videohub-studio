import * as THREE from 'three';

export const weatherLighting = {
  overcast:{sky:'#626f8c',horizon:'#c4c9cf',ground:'#868894',skyLight:0xcbd9ef,fill:1.66,key:0xd1dfed,energy:1.48,
    sun:[-3,8,5],exposure:1.02,fog:0.022,clouds:true,shadowRadius:4},
  rain:{sky:'#303e59',horizon:'#899cae',ground:'#626677',skyLight:0xa9bcd7,fill:1.46,key:0xadbed9,energy:0.94,
    sun:[-3,7,4],exposure:1.10,fog:0.037,clouds:true,rain:true,shadowRadius:4},
};
const wrap=(value,size)=>((value%size)+size)%size;

export function paintClouds(context,width,height){
  for(let i=0;i<20;i++){
    const x=((i*79)%223)/223*width;
    const y=(.06+(i%7)*.059)*height;
    const rx=width*(.16+i%4*.051), ry=height*(.049+i%3*.015);
    context.save();context.translate(x,y);context.scale(rx,ry);
    const edge=context.createRadialGradient(0,0,0,0,0,1);
    edge.addColorStop(0,i%3?'rgba(53,63,80,.20)':'rgba(239,235,232,.23)');
    edge.addColorStop(1,'rgba(70,76,83,0)');
    context.fillStyle=edge;context.fillRect(-1,-1,2,2);context.restore();
  }
}

export function addRain(scene, interior){
  const count=interior?145:300;
  const positions=new Float32Array(count*6);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));
  const lines=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:0xcde2f3,transparent:true,opacity:interior ? .22 : .31,depthWrite:false}));
  lines.frustumCulled=false;
  scene.add(lines);
  const rings=[];
  if(!interior){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=64;
    const g=canvas.getContext('2d');
    const fill=g.createRadialGradient(32,32,1,32,32,32);
    fill.addColorStop(0,'rgba(153,184,207,.41)');fill.addColorStop(.76,'rgba(154,182,207,.22)');fill.addColorStop(1,'rgba(154,182,207,0)');
    g.fillStyle=fill;g.fillRect(0,0,64,64);
    const map=new THREE.CanvasTexture(canvas);
    const puddle=new THREE.MeshBasicMaterial({map,transparent:true,opacity:.76,depthWrite:false});
    const puddleGeometry=new THREE.PlaneGeometry(1,1);
    const ringGeometry=new THREE.RingGeometry(.86,1,20);
    for(let i=0;i<12;i++){
      const x=((i*2.127)%11)-5.5,z=((i*1.717)%7)-2;
      const wet=new THREE.Mesh(puddleGeometry,puddle);
      wet.position.set(x,.018,z);wet.rotation.x=-Math.PI/2;
      wet.scale.set(.68+i%4*.36,.33+i%3*.23,1);
      scene.add(wet);
      const rip=new THREE.Mesh(ringGeometry,new THREE.MeshBasicMaterial({color:0xcae0ed,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
      rip.position.set(x,.022,z);rip.rotation.x=-Math.PI/2;scene.add(rip);rings.push(rip);
    }
  }
  return (frame,fps)=>{
    const t=frame/fps;
    for(let i=0;i<count;i++){
      const k=i*6;
      const x=wrap(i*7.816-t*(1.4+i%5*.17),16)-8;
      const y=wrap(i*3.275-t*(6+i%8*.39),8);
      const z=interior?-3.08-i%6*.24:wrap(i*5.397,13)-5.3;
      const speed=.24+i%6*.035;
      positions.set([x,y,z,x+.073,y+speed,z+.014],k);
    }
    geometry.attributes.position.needsUpdate=true;
    rings.forEach((rip,i)=>{
      const progress=wrap(t*1.35+i*.381,1);
      rip.scale.setScalar(.03+.18*progress);
      rip.material.opacity=(1-progress)*.26;
    });
  };
}

