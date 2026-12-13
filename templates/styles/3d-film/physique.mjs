import {smooth} from './motion.mjs';

export const bodyBuilds={
  lean:{label:'Lean',width:.89,depth:.90,shoulders:.95},
  medium:{label:'Medium',width:1,depth:1,shoulders:1},
  stocky:{label:'Stocky',width:1.15,depth:1.09,shoulders:1.11},
  muscular:{label:'Muscular',width:1.10,depth:1.055,shoulders:1.21},
  fuller:{label:'Fuller',width:1.22,depth:1.23,shoulders:1.08},
};
export const heights={short:.90,average:1,tall:1.10};

export function personHeight(base,height){
  if(Number.isFinite(height)) return Math.max(1.32,Math.min(2.12,height));
  return base*(Object.hasOwn(heights,height)?heights[height]:1);
}
export function bodyProfile(name){
  return Object.hasOwn(bodyBuilds,name)?bodyBuilds[name]:bodyBuilds.medium;
}
export function reshapeBody(character,profile){
  const geometry=[];
  if(profile===bodyBuilds.medium) return geometry;
  character.traverse(mesh=>{
    if(!mesh.isSkinnedMesh||!(/anatomical|casualsuit|elegantsuit/i.test(mesh.name))) return;
    let shape=mesh.geometry.clone();
    const vertices=shape.attributes.position;
    let changed=false;
    for(let i=0;i<vertices.count;i++){
      const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i);
      const body=smooth((y-.70)/.21)*(1-smooth((y-1.37)/.15))*(1-smooth((Math.abs(x)-.20)/.13));
      if(!body) continue;
      const shoulders=smooth((y-1.11)/.28);
      const width=profile.width*(1-shoulders)+profile.shoulders*shoulders;
      vertices.setXYZ(i,x*(1+(width-1)*body),y,.045+(z-.045)*(1+(profile.depth-1)*body));
      changed=true;
    }
    if(!changed){shape.dispose();return;}
    vertices.needsUpdate=true;
    shape.computeVertexNormals();
    shape.computeBoundingBox();
    shape.computeBoundingSphere();
    mesh.geometry=shape;
    geometry.push(shape);
  });
  return geometry;
}
