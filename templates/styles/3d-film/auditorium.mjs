import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material,mesh} from './rig.mjs';
import {panel} from './room-dressing.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const bevel=new RoundedBoxGeometry(1,1,1,3,.13);
const soft=new RoundedBoxGeometry(1,1,1,4,.23);
const box=(g,m,x,y,z,w,h,d,geometry='box')=>mesh(g,geometry,m,x,y,z,w,h,d);
const rod=(g,m,x,y,z,r,h)=>mesh(g,'cylinder',m,x,y,z,r,h,r);

const velvet=texturedMaterial(0x572436,'fabric',{roughness:.94,bumpScale:.011});
const velvetEdge=texturedMaterial(0x371a28,'fabric',{roughness:.96,bumpScale:.006});
const powder=texturedMaterial(0x25252c,'metal',{metalness:.23,roughness:.77});
const rubber=texturedMaterial(0x202229,'rubber',{roughness:.96});
const trim=texturedMaterial(0x645445,'metal',{metalness:.48,roughness:.58});
const deep=material(0x13141c);
const aisleLight=new T.MeshBasicMaterial({color:0xb27e52,toneMapped:false});

export function auditoriumSeat(parent,x,y,z){
  const seat=new T.Group();
  parent.add(seat);
  seat.position.set(x,y,z);
  for(const side of [-1,1]){
    const armX=.326*side;
    box(seat,powder,armX,.293,-.008,.058,.57,.49,bevel);
    box(seat,rubber,armX,.629,.13,.101,.061,.446,bevel);
    box(seat,trim,armX,.025,-.015,.094,.046,.40,bevel);
    rod(seat,deep,armX,.661,.277,.039,.008);
    const lip=mesh(seat,new T.TorusGeometry(.040,.004,8,24),powder,armX,.663,.277,1,1,1);
    lip.rotation.x=Math.PI/2;
  }
  box(seat,velvetEdge,0,.409,.053,.573,.136,.581,soft);
  box(seat,velvet,0,.454,.080,.55,.098,.54,soft);
  const back=box(seat,velvetEdge,0,.846,-.259,.575,.78,.149,soft);
  back.rotation.x=-.16;
  const cushion=box(seat,velvet,0,.851,-.207,.552,.716,.119,soft);
  cushion.rotation.x=-.16;
  for(const x of [-.198,.198]){
    const seam=box(seat,velvetEdge,x,.847,-.142,.012,.561,.022,soft);
    seam.rotation.x=-.16;
  }
  return seat;
}

function popcornStripe(){
  const img=document.createElement('canvas');
  img.width=640;img.height=256;
  const p=img.getContext('2d');
  p.fillStyle='#e7ceb1';p.fillRect(0,0,640,256);
  for(let i=0;i<12;i++){
    p.fillStyle=i%2?'#8a2837':'#a33946';
    p.fillRect(i*640/12,0,29,256);
  }
  const fade=p.createLinearGradient(0,0,0,256);
  fade.addColorStop(0,'#fff1cc35');fade.addColorStop(.55,'#ffffff00');fade.addColorStop(1,'#5b302533');
  p.fillStyle=fade;p.fillRect(0,0,640,256);
  for(let i=0;i<880;i++){
    const x=i*59%640,y=i*73%256;
    p.fillStyle=i%2?'#f4ead131':'#643b3524';
    p.fillRect(x,y,1+i%3,1);
  }
  const map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=8;
  return map;
}

export function makePopcorn(parent){
  const group=new T.Group();
  parent.add(group);
  const paper=material(0xffffff,{map:popcornStripe(),roughness:.9});
  const rim=material(0xd2af87,{roughness:.87});
  const shell=new T.CylinderGeometry(.131,.094,.247,48,1,true);
  paper.side=T.DoubleSide;
  mesh(group,shell,paper,0,.126,0,1,1,1);
  const lip=mesh(group,new T.TorusGeometry(.128,.0046,8,32),rim,0,.25,0,1,1,1);
  lip.rotation.x=Math.PI/2;
  rod(group,rim,0,.015,0,.096,.023);
  const corn=[0xd6a467,0xe4b77e,0xf1d695,0xf3dcb2].map(color=>material(color,{roughness:.96}));
  const kernel=new T.IcosahedronGeometry(1,1);
  for(let i=0;i<60;i++){
    const a=i*2.39996;
    const r=.117*Math.sqrt((i+.7)/60);
    const x=Math.cos(a)*r,z=Math.sin(a)*r,y=.249+.032*(1-r/.12)+(i%5)*.0033;
    const nugget=mesh(group,kernel,corn[i%4],x,y,z,.014+i%3*.0025,.014+i%4*.0019,.013+i%6*.0013);
    nugget.rotation.set(i*.71,i*.61,i*.33);
    if(i%3===0) mesh(group,kernel,corn[(i+2)%4],x+.010,y+.007,z+.006,.011,.012,.010);
  }
  return group;
}

function cup(g,x,y,z){
  const paper=texturedMaterial(0x66343b,'rubber',{roughness:.76});
  mesh(g,new T.CylinderGeometry(.040,.031,.132,28),paper,x,y+.067,z,1,1,1);
  rod(g,material(0xcbbab0),x,y+.137,z,.043,.010);
  rod(g,material(0xd4b8a1),x+.007,y+.174,z,.0038,.084).rotation.z=.135;
}

export function buildAuditorium(g){
  panel(g,'fabric',0x222933,0,-.075,2.4,10.8,.15,7.6);
  panel(g,'stucco',0x282536,0,2.58,-6.33,10.8,5.3,.18);
  for(const side of [-1,1]){
    panel(g,'stucco',0x232636,side*5.39,2.63,-.7,.19,5.7,12.1);
    for(let i=0;i<12;i++){
      const z=-5.9+i*.79;
      panel(g,'fabric',i%2?0x293046:0x303449,side*5.27,2.52,z,.18,3.72,.60);
      if(i%3===1){
        box(g,powder,side*5.151,2.36,z,.10,.37,.15,bevel);
        box(g,aisleLight,side*5.094,2.36,z,.024,.232,.065,bevel).castShadow=false;
      }
    }
  }
  for(let i=0;i<15;i++){
    panel(g,'fabric',0x282b40,-4.94+i*.708,2.89,-6.206,.48,4.0,.19);
  }
  box(g,powder,0,2.99,-6.065,1.29,2.18,.112,bevel);
  box(g,deep,0,3.0,-5.998,1.115,2.025,.055);
  box(g,aisleLight,.40,3.16,-5.962,.013,.054,.013).castShadow=false;
  for(let row=0;row<5;row++){
    const y=row*.23,z=-row*1.22;
    panel(g,'fabric',0x343342,0,y-.198,z-.038,10.44,.395,1.24);
    if(row) {
      box(g,rubber,0,y-.014,z+.593,10.30,.029,.053);
      for(const x of [1.19,2.27,-3.78]) box(g,aisleLight,x,y-.014,z+.623,.18,.012,.012).castShadow=false;
    }
    const offset=row%2===0?0:.23;
    for(const base of [-4.61,-3.83,-2.66,-1.89,-1.15,-.38,.38,2.65,3.42,4.19]){
      auditoriumSeat(g,base+offset,y,z);
    }
  }
  for(const x of [-.706,2.974]) cup(g,x,.66,.277);
  const border=material(0x1c1825,{roughness:.87});
  box(g,border,0,2.60,5.12,7.92,4.45,.24);
  const screen=new T.Mesh(new T.PlaneGeometry(7.60,4.275),new T.MeshBasicMaterial({color:0x859ca6,toneMapped:false,side:T.DoubleSide}));
  screen.position.set(0,2.615,4.987);
  screen.rotation.y=Math.PI;
  g.add(screen);
  for(const x of [-4.16,4.16]){
    const curtain=material(0x332031);
    for(let i=0;i<14;i++){
      const rib=rod(g,curtain,x-.40+i*.057,2.59,5.19-Math.sin(i*.78)*.057,.060,4.56);
      rib.scale.z=1.25;
    }
  }
  return {screen};
}

export const auditorium={
  label:'Raked cinema auditorium',look:'night',build:buildAuditorium,
  preview:{from:[.72,1.74,3.07],to:[.41,1.52,2.74],aim:[0,1.04,-.48],fov:43},
};
