import {Group,Mesh,MeshStandardMaterial,TorusGeometry,CylinderGeometry} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const shell=(parent,[x,y,z],[w,h,d],color,roughness=.62,metalness=.02)=>{
  const radius=Math.min(w,h,d)*.16;
  const mesh=new Mesh(new RoundedBoxGeometry(w,h,d,3,radius),
    new MeshStandardMaterial({color,roughness,metalness}));
  mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
  return mesh;
};
const pin=(parent,x,y,z,r,color)=>{
  const mesh=new Mesh(new CylinderGeometry(r,r,.014,12),new MeshStandardMaterial({color,roughness:.42,metalness:.28}));
  mesh.rotation.x=Math.PI/2;mesh.position.set(x,y,z);mesh.castShadow=true;parent.add(mesh);return mesh;
};
export const proProps={
  photoEnlarger(parent,x,y,z){
    shell(parent,[x,y+.032,z],[.67,.064,.48],0x64556b,.74);
    shell(parent,[x,y+.061,z+.09],[.45,.017,.27],0xf7dfba,.89);
    shell(parent,[x+.23,y+.41,z-.14],[.084,.75,.084],0x77818b,.42,.38);
    shell(parent,[x+.14,y+.66,z-.07],[.38,.22,.31],0x425660,.56);
    shell(parent,[x+.10,y+.522,z-.02],[.18,.072,.16],0x3b384c,.44,.2);
    shell(parent,[x+.10,y+.484,z-.02],[.12,.011,.11],0x588a99,.23,.28);
    for(let i=0;i<5;i++) shell(parent,[x+.12,y+.701+i*.018,z+.086],[.232,.007,.013],0x294054,.68);
    shell(parent,[x+.345,y+.551,z-.135],[.042,.10,.10],0xd5a67f,.48,.16);
    shell(parent,[x+.06,y+.464,z-.048],[.214,.043,.162],0x252d3b,.41);
    for(let i=0;i<6;i++)shell(parent,[x+.06,y+.430-i*.012,z-.048],[.204-i*.005,.007,.157-i*.006],0x3d4552,.77);
    shell(parent,[x+.06,y+.358,z-.048],[.196,.032,.149],0x2f3646,.45);
    pin(parent,x+.14,y+.655,z+.096,.031,0xd4a472);
    for(const dx of [-.04,.31])for(const dy of [.613,.735])pin(parent,x+dx,y+dy,z+.098,.010,0x92969d);
    for(const dz of [-.08,.20])shell(parent,[x,y+.068,z+dz],[.46,.013,.016],0x957a66,.62,.22);
  },
  marinaRadio(parent,x,y,z){
    shell(parent,[x,y+.144,z],[.41,.288,.24],0x6d9c95,.62,.12);
    shell(parent,[x,y+.155,z+.118],[.367,.239,.028],0x3e4359,.56,.12);
    shell(parent,[x+.084,y+.221,z+.139],[.13,.051,.012],0xb7ddce,.32,.08);
    for(let i=0;i<7;i++) shell(parent,[x-.102,y+.080+i*.016,z+.14],[.12,.007,.014],0x85989a,.64,.1);
    for(const offset of [.078,.139]){
      pin(parent,x+offset,y+.126,z+.152,.022,0xd9aa79);
      shell(parent,[x+offset,y+.130,z+.158],[.005,.021,.010],0x533349,.56);
    }
    for(let i=0;i<11;i++)shell(parent,[x+.030+i*.011,y+.217+(i%5===0?.008:0),z+.154],[.002,.010+(i%5===0?.009:0),.0009],0x56766d,.74);
    shell(parent,[x+.089,y+.221,z+.157],[.0037,.026,.003],0xdb8c7e,.46);
    for(const dx of [-.159,.159])for(const dy of [.059,.254])pin(parent,x+dx,y+dy,z+.139,.010,0x9da1a0);
    const aerial=shell(parent,[x-.155,y+.432,z-.052],[.015,.35,.015],0xbac1c2,.42,.6);
    aerial.rotation.z=.15;
  },
  paintKit(parent,x,y,z){
    shell(parent,[x,y+.05,z],[.61,.08,.38],0x596c74,.65,.1);
    shell(parent,[x,y+.1,z-.16],[.61,.12,.025],0xce946f,.8);
    for(const [i,paint] of [0x73afa0,0xd98189,0xf0be82,0xe9d5a8].entries()){
      const bx=x+(i-1.5)*.136;
      shell(parent,[bx,y+.10,z],[.102,.12,.158],0x5b5768,.57);
      shell(parent,[bx,y+.166,z],[.088,.026,.144],paint,.7);
    }
    const brush=shell(parent,[x+.022,y+.132,z+.14],[.36,.031,.036],0xc68f59,.79);
    brush.rotation.y=-.126;
    shell(parent,[x+.217,y+.133,z+.165],[.088,.039,.054],0x6a9b96,.58,.07);
    shell(parent,[x+.164,y+.134,z+.159],[.025,.044,.062],0xa49e98,.38,.25);
    for(let i=0;i<7;i++)shell(parent,[x+.237,y+.157,z+.141+i*.009],[.051-(i%3)*.006,.005,.003],i%3===0?0xe1a16e:0x4d827a,.72);
    for(const dx of [-.245,.245])shell(parent,[x+dx,y+.082,z+.199],[.058,.055,.021],0xa48e66,.55,.20);
  },
  roofPractical(parent,x,y,z){
    shell(parent,[x,y+.08,z],[.36,.16,.3],0x514c6a,.58,.12);
    shell(parent,[x,y+.49,z],[.26,.80,.22],0x60526f,.53,.12);
    shell(parent,[x,y+.72,z+.116],[.20,.29,.027],0x5d9098,.48,.1);
    const ring=new Mesh(new TorusGeometry(.076,.015,10,32),
      new MeshStandardMaterial({color:0xf098c4,roughness:.48,emissive:0xe782ad,emissiveIntensity:1.6}));
    ring.position.set(x,y+.743,z+.141);parent.add(ring);
    for(let i=0;i<4;i++) shell(parent,[x,y+.35-i*.032,z+.119],[.14,.011,.016],0x302b46,.73);
  }
};

export function dressProLocation(id,parent){
  const details=new Group();parent.add(details);
  switch(id){
    case 'marina':
      proProps.marinaRadio(details,2.5,.60,2.12);
      break;
    case 'photoLab':
      proProps.photoEnlarger(details,1.37,1.05,-1.48);
      break;
    case 'signShop':
      proProps.paintKit(details,-.66,1.14,-.42);
      break;
    case 'garage':
      proProps.roofPractical(details,2.64,0,-2.96);
      break;
  }
}

