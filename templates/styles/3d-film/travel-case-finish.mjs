import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material,mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const bevel=new RoundedBoxGeometry(1,1,1,2,.045);
const zipper=texturedMaterial(0x252b31,'fabric',{roughness:.83,bumpScale:.009});
const lip=texturedMaterial(0x4b7474,'metal',{metalness:.25,roughness:.53,bumpScale:.004});
const rail=texturedMaterial(0x9ca9ad,'metal',{metalness:.54,roughness:.40,bumpScale:.002});
const plate=texturedMaterial(0x56656a,'metal',{metalness:.45,roughness:.48});
const rubber=texturedMaterial(0x292c31,'rubber',{roughness:.95});
const webbing=texturedMaterial(0x57534d,'fabric',{roughness:.92});
const marker=material(0xd3b98a,{roughness:.87});

const part=(group,finish,x,y,z,w,h,d)=>mesh(group,bevel,finish,x,y,z,w,h,d);

export function detailTravelCase(bag){
  const {chassis,front,shell,handle,wheels}=bag;
  shell.material=shell.material.clone();
  shell.material.roughness=.43;
  shell.material.metalness=.17;
  const seam=new T.Group();
  chassis.add(seam);
  for(const x of [-.412,.412]){
    part(seam,zipper,x,.593,.194,.018,.831,.066);
    part(seam,lip,x+(x<0?-.009:.009),.597,.215,.011,.79,.012);
    for(const y of [.29,.83]){
      part(seam,plate,x*1.023,y,-.099,.025,.104,.170);
      part(seam,rail,x*1.05,y,-.099,.021,.034,.129);
    }
  }
  for(const y of [.153,1.025]) part(seam,zipper,0,y,.194,.785,.018,.071);
  const slider=part(seam,rail,.397,.853,.229,.035,.112,.039);
  slider.rotation.z=-.13;
  part(seam,webbing,.398,.780,.245,.034,.072,.019).rotation.z=.13;

  for(const x of [-.099,.099]){
    part(handle,rail,x,1.236,.120,.036,.35,.037);
    part(handle,plate,x,1.075,.120,.061,.068,.069);
  }
  part(handle,rubber,0,1.44,.120,.261,.040,.091);
  for(let i=-6;i<=6;i++) part(handle,plate,i*.017,1.460,.119,.0026,.0035,.055);
  part(front,plate,.181,.897,.310,.138,.056,.009);
  part(front,marker,.181,.898,.317,.113,.031,.005);
  for(const x of [-.352,.352]) for(const y of [.218,.975]){
    mesh(front,'cylinder',rail,x,y,.328,.015,.009,.015).rotation.x=Math.PI/2;
    part(front,plate,x,y,.335,.019,.004,.003).rotation.z=.45;
  }
  for(const wheel of wheels){
    const side=Math.sign(wheel.position.x);
    const outer=new T.Mesh(new T.TorusGeometry(.054,.006,8,26),rail);
    outer.rotation.y=Math.PI/2;
    outer.position.x=.061*side;
    wheel.add(outer);
    for(let i=0;i<10;i++){
      const angle=i*Math.PI/5;
      part(wheel,rubber,0,.079*Math.cos(angle),.079*Math.sin(angle),.079,.012,.010).rotation.x=angle;
    }
  }
  return bag;
}
