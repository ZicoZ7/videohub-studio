import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const arcScreenFiles = {
  workout:'workout.jpg',
  health:'health score.jpg',
  stress:'stress score.jpg',
};

const screenHeight=.156;
const screenWidth=screenHeight*576/1280;

export function createArcPhone(renderer, displayTextures){
  const group=new T.Group();
  const aluminum=new T.MeshStandardMaterial({color:0x4d5352,metalness:.48,roughness:.28});
  const ceramic=new T.MeshStandardMaterial({color:0x141817,roughness:.28});
  const glass=new T.MeshBasicMaterial({color:0x080909,toneMapped:false});
  const display=new Map();
  function part(geometry,material,x,y,z){
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x,y,z);
    group.add(mesh);
    return mesh;
  }
  part(new RoundedBoxGeometry(.080,.170,.009,4,.004),aluminum,0,0,0);
  part(new RoundedBoxGeometry(.078,.168,.006,4,.0029),ceramic,0,0,-.003);
  part(new RoundedBoxGeometry(.076,.166,.0024,4,.0012),glass,0,0,.0049);
  for(const [key,texture] of Object.entries(displayTextures)){
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    const material=new T.MeshBasicMaterial({map:texture,toneMapped:false});
    const aspect=texture.image.width/texture.image.height;
    const width=Math.min(screenWidth,screenHeight*aspect);
    const height=Math.min(screenHeight,screenWidth/aspect);
    display.set(key,part(new T.PlaneGeometry(width,height),material,0,-.0004,.0062));
  }
  part(new RoundedBoxGeometry(.013,.002,.001,3,.00048),ceramic,0,.0811,.0062);
  for(const y of [.041,.022]){
    part(new RoundedBoxGeometry(.0018,.011,.003,3,.0008),aluminum,-.0404,y,0);
  }
  part(new RoundedBoxGeometry(.022,.027,.004,3,.0019),aluminum,-.021,.064,-.007);
  const blackLens=new T.MeshStandardMaterial({color:0x121b20,roughness:.17,metalness:.30});
  for(const y of [.059,.069]){
    const lens=part(new T.CylinderGeometry(.0038,.0038,.002,20),blackLens,-.024,y,-.010);
    lens.rotation.x=Math.PI/2;
  }
  const show=(key)=>{
    for(const [name,mesh] of display) mesh.visible=name===key;
  };
  show('workout');
  return {group,show};
}
