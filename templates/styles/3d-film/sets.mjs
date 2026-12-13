import * as T from 'three';
import {material, mesh} from './rig.mjs';
import {panel} from './room-dressing.mjs';
import {placeBuiltProp} from './procedural-props.mjs';
import {stageOrca} from './marine.mjs';
import {addTimberBridgeDetails} from './timber-bridge-details.mjs';

const mat = (color, props) => material(color,props);
const box = (g,m,x,y,z,w,h,d) => mesh(g,'box',m,x,y,z,w,h,d);
const bulb = (color) => mat(color,{emissive:color,emissiveIntensity:.76});
function lamp(group,x,y,z,color,power){
  const light=new T.PointLight(color,power,6,2);
  light.position.set(x,y,z);
  group.add(light);
}
const metal = mat(0x313e45,{roughness:.43,metalness:.45});
const wood = [mat(0x805437),mat(0x916745),mat(0x9a704d),mat(0x875a43)];
const rubber = mat(0x202930);
const sand = mat(0x978972);
const paint = mat(0xdbc486);
const ivory = mat(0xebdfc1);
const glass = mat(0x19384a,{roughness:.23,metalness:.11});
const red = mat(0xa54631);
const litAmber = bulb(0xffcc80);
const litBlue = bulb(0x6fcded);
const sample = (array,n) => array[(n*17+Math.floor(n*n/11))%array.length];
function relief(grain){
  const size=64;
  const pixels=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){
    const n=Math.sin(12.9898*x+78.233*y)*43758.5453;
    const noise=n-Math.floor(n);
    const ripple=Math.sin(y*.78+Math.sin(x*.12)*2)*.5+.5;
    const value=85+noise*78+ripple*75*grain;
    pixels.set([value,value,value,255],(y*size+x)*4);
  }
  const texture=new T.DataTexture(pixels,size,size);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.generateMipmaps=true;
  texture.minFilter=T.LinearMipmapLinearFilter;
  texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}
const stoneRelief=relief(.05);
const woodRelief=relief(1);
for(const surface of wood) Object.assign(surface,{bumpMap:woodRelief,bumpScale:.026});

function poster(g,x,y,z){
  box(g,metal,x,y,z,1.02,.64,.039);
  box(g,ivory,x,y,z+.026,.93,.55,.018);
  for(let i=0;i<5;i++) box(g,i===0?red:metal,x-.09,y+.15-i*.063,z+.038,i===0?.60:.40-(i%2)*.07,.016,.005);
}
function unitNumber(g,x,y,z,value){
  const canvas=document.createElement('canvas');
  canvas.width=128; canvas.height=64;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#e3d2ac';
  ctx.font='bold 42px system-ui';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(value,64,31);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const number=new T.Mesh(new T.PlaneGeometry(.22,.11),mat(0xffffff,{map,alphaTest:.3}));
  number.position.set(x,y,z);
  g.add(number);
}
export function instrument(g,position=[.82,0,1.20]){
  const mount = new T.Group();
  mount.position.fromArray(position);
  g.add(mount);
  box(mount,metal,0,.43,0,.69,.86,.55);
  box(mount,wood[2],0,.83,0,.83,.10,.67);
  box(mount,glass,0,.97,-.03,.62,.20,.44);
  box(mount,litBlue,0,.991,.202,.45,.085,.01);
  mesh(mount,'cylinder',red,.13,1.112,.055,.098,.092,.098);
  mesh(mount,'cylinder',paint,-.12,1.095,.065,.047,.055,.047);
  return [position[0]+.13,position[1]+1.13,position[2]+.055];
}
function workshop(g){
  panel(g,'concrete',0xc3c6c5,0,-.09,-1,13,.18,16);
  panel(g,'stucco',0x939da0,0,2.4,-4.6,12,4.8,.26);
  panel(g,'stucco',0x939da0,-5.9,2.4,-.3,.22,4.8,8.5);
  panel(g,'stucco',0xadb0ac,0,4.58,-1.6,12,.19,6.1).castShadow=false;
  box(g,metal,0,.15,-4.43,12,.28,.14);
  for(let i=0;i<6;i++){
    const x=-5+i*2;
    box(g,metal,x,3.19,-4.43,1.76,1.38,.16);
    box(g,i%3===1?mat(0x385969,{roughness:.19,emissive:0x446e83,emissiveIntensity:.39}):glass,x,3.19,-4.32,1.60,1.22,.12);
    box(g,metal,x,3.19,-4.24,.04,1.22,.04);
    box(g,litBlue,x,3.71,-4.22,1.58,.027,.022);
  }
  for(const x of [-2.75,2.74]){
    box(g,rubber,x,.49,-3.15,1.54,.98,.75);
    box(g,wood[2],x,1,-3.15,1.69,.085,.86);
    for(let i=0;i<4;i++){
      box(g,metal,x,.84-i*.19,-2.758,1.42,.14,.03);
      box(g,ivory,x,.84-i*.19,-2.73,.25,.035,.035);
    }
  }
  const perforated=mat(0x525350,{roughness:.81});
  box(g,perforated,-2.72,1.80,-4.36,2.65,1.02,.07);
  for(let row=0;row<8;row++) for(let col=0;col<22;col++){
    const r=.018;
    mesh(g,'cylinder',rubber,-3.93+col*.116,1.38+row*.12,-4.319,r,.005,r).rotation.x=Math.PI/2;
  }
  for(const [x,y,long] of [[-3.62,1.91,.42],[-3.22,1.96,.28],[-2.78,1.93,.35],[-1.92,1.96,.27]]){
    const tool=mesh(g,'cylinder',metal,x,y,-4.27,.024,long,.024);
    tool.rotation.z=.23;
    mesh(g,'sphere',metal,x-.05,y+long/2,-4.265,.057,.043,.024);
  }
  box(g,metal,2.15,1.10,-3.0,.27,.15,.20);
  box(g,red,2.15,1.19,-3.015,.32,.10,.124);
  box(g,metal,2.15,1.20,-2.926,.38,.019,.028);
  placeBuiltProp(g,'workLamp',[-2.17,1.045,-3.1],.3);
  placeBuiltProp(g,'workCart',[1.70,0,-1.88],-.43);
  placeBuiltProp(g,'fireExtinguisher',[-4.73,.03,-3.75],.16);
  placeBuiltProp(g,'shelf',[4.56,0,-3.78],0);
  poster(g,-1.01,1.83,-4.39);
  for(let i=0;i<13;i++){
    box(g,paint,-2.05,.001,-3+i*.5,.027,.002,.24);
  }
  box(g,metal,0,4.28,-4.30,12,.09,.09);
  for (const x of [-3.6,0,3.6]) {
    box(g,metal,x,4.01,-2.95,.065,.55,.065);
    box(g,metal,x,3.75,-2.95,1.01,.09,.26);
    box(g,litAmber,x,3.692,-2.95,.93,.027,.21);
  }
  lamp(g,-3.5,2.8,-3.2,0xb5d8e5,17);
  return {target:[0,1.02,-3.15]};
}
function motel(g){
  panel(g,'asphalt',0x555657,0,-.19,4.9,21,.18,16);
  panel(g,'concrete',0xa7a29c,0,-.075,-1.72,13,.15,3.41);
  for(let i=0;i<7;i++) box(g,metal,-6+i*2,.001,-1.72,.010,.002,3.39);
  const rose=mat(0x553834),trim=mat(0x7a7870);
  panel(g,'stucco',0xc6aa95,0,1.9,-3.4,13,3.8,.3);
  panel(g,'stucco',0xc6aa95,-6.44,1.92,-5.2,.20,3.84,3.6);
  panel(g,'stucco',0x947879,0,.49,-3.21,13,.98,.10);
  box(g,rose,0,1.01,-3.15,13,.05,.074);
  box(g,metal,0,3.56,-2,13,.22,3.02);
  box(g,trim,0,3.47,-.474,13.1,.045,.066);
  for(let i=0;i<4;i++){
    const x=-4.8+i*3.2;
    box(g,metal,x,1.22,-3.20,.98,2.44,.17);
    box(g,mat(0x29403d,{roughness:.66}),x,1.13,-3.09,.84,2.23,.08);
    box(g,trim,x+.27,1.01,-3.043,.066,.23,.021);
    mesh(g,'sphere',trim,x+.27,1.01,-3.006,.036,.031,.032);
    box(g,rubber,x,2.20,-3.035,.25,.112,.031);
    unitNumber(g,x,2.20,-3.014,String(104+i));
    box(g,metal,x,2.67,-3.045,.29,.15,.102);
    box(g,litAmber,x,2.64,-2.980,.23,.089,.084);
    lamp(g,x,2.59,-2.86,0xffc17f,7.5);
    box(g,metal,x+.92,1.52,-3.08,.70,.98,.16);
    const closed=i===1;
    box(g,closed?glass:mat(0x9d896c,{emissive:0xc2975a,emissiveIntensity:.29}),x+.92,1.52,-2.98,.59,.85,.047);
    for(let j=0;j<10;j++) box(g,trim,x+.92,1.91-j*.085,-2.949,.57,.024,.019);
    box(g,trim,x+.92,1.04,-3.0,.75,.045,.21);
    box(g,metal,x+1.32,1.72,-.78,.095,3.44,.095);
    box(g,trim,x+1.32,.08,-.78,.14,.16,.14);
  }
  placeBuiltProp(g,'woodenChair',[-2.72,0,-2.17],.37);
  placeBuiltProp(g,'fireExtinguisher',[2.72,.05,-2.94],-.15,.44);
  for(let i=0;i<6;i++) box(g,paint,-6+i*2.7,-.094,2.44,.052,.003,2.56);
  return {target:[-2.3,.60,-2.02]};
}
function bridge(g){
  const clay=mat(0x5c554a,{bumpMap:stoneRelief,bumpScale:.064});
  const grass=mat(0x556558,{bumpMap:stoneRelief,bumpScale:.092});
  const leaf=[mat(0x4b5f4c),mat(0x667448),mat(0x45594f),mat(0x4e6342)];
  const leafCluster=new T.IcosahedronGeometry(1,2);
  const timber=mat(0x7b624c,{roughness:.56,bumpMap:woodRelief,bumpScale:.05});
  const water=mat(0x397984,{roughness:.28,metalness:.35});
  const highlight=[mat(0x438493),mat(0x5893a0)];
  box(g,water,0,-.18,0,38,.10,24);
  for(const z of [-8.3,8.3]){
    box(g,clay,0,.045,z,38,.36,8.8);
    box(g,grass,0,.237,z,38,.036,8.8);
  }
  for(let i=0;i<30;i++){
    const x=(i%15-7)*1.48, z=i<15?-5.75-(i%3)*1.63:6.2+(i%3)*1.55;
    const h=1.8+(i%5)*.25;
    mesh(g,'cylinder',wood[0],x,h/2+.24,z,.13,h,.13);
    for(let branch=0;branch<6;branch++){
      const theta=i*.94+branch*2.4;
      const spread=.32+branch*.068;
      const crown=mesh(g,leafCluster,sample(leaf,i+branch),x+Math.cos(theta)*spread,h+.13+Math.sin(theta*2)*.35,z+Math.sin(theta)*spread,.56+branch*.038,.64,.59);
      crown.rotation.set(theta*.31,theta,theta*.13);
    }
  }
  for(let i=0;i<31;i++) box(g,sample(wood,i),0,.62,-4.5+i*.30,1.72,.16,.293);
  for(const x of [-.86,.86]){
    box(g,wood[0],x,.49,0,.16,.20,9.26);
    for(const z of [-3.8,-1.9,0,1.9,3.8]){
      box(g,wood[0],x,.53,z,.14,1.19,.14);
    }
    box(g,timber,x,1.08,0,.11,.09,8);
    for(let i=0;i<15;i++){
      const z=-3.86+i*.55;
      box(g,timber,x,.92,z,.067,.34,.064);
      const pin=mesh(g,'cylinder',metal,x+Math.sign(x)*.06,1.076,z,.018,.021,.018);
      pin.rotation.z=Math.PI/2;
    }
  }
  for(let i=0;i<27;i++) box(g,highlight[i%2],Math.sin(i*4.5)*11,-.125,(i%9-4)*.91,.25+(i%5)*.19,.004,.02);
  for(let i=0;i<10;i++) mesh(g,'sphere',sand,Math.sin(i*4)*6,.23,(i%2?-1:1)*(4.1+i%4*.11),.23,.14,.15);
  const detail=addTimberBridgeDetails(T,g,{mesh,box,metal,timber:wood[0],darkWood:wood[0],water,deckTop:.70,logSides:false,joints:false});
  return {target:[0,.70,0],animate(time){detail.current.position.x=((time*.52)%2)-1;}};
}
function tank(g){
  panel(g,'concrete',0x647c85,0,-.085,-.90,14,.17,14);
  panel(g,'stucco',0x5d6d77,0,3.62,-3.8,12,.94,.34);
  panel(g,'stucco',0x6c818a,-5.05,1.90,-.96,.21,3.8,5.50);
  panel(g,'stucco',0x607480,0,3.96,-1.46,12,.16,6.3).castShadow=false;
  const water=mat(0x064958,{roughness:.92,emissive:0x094d61,emissiveIntensity:.50});
  box(g,water,0,2,-7.02,10.8,3.10,.14);
  box(g,water,0,.65,-5.16,10.65,.12,3.71);
  const divider=mat(0x3e5559,{roughness:.48,metalness:.28});
  box(g,divider,0,.37,-3.52,10.68,.74,.36);
  box(g,divider,0,3.28,-3.52,10.68,.12,.31);
  for(const x of [-5.16,5.16]){
    box(g,divider,x,1.86,-3.52,.32,3.04,.34);
  }
  const pane=new T.Mesh(new T.PlaneGeometry(10,2.48),new T.MeshStandardMaterial({
    color:0x5495a3,transparent:true,opacity:.087,depthWrite:false,roughness:.19,metalness:.42,
  }));
  pane.position.set(0,2.01,-3.34);
  pane.renderOrder=3;
  g.add(pane);
  for(const x of [-3.33,-1.1,1.1,3.33]) box(g,divider,x,2.02,-3.38,.022,2.48,.022);
  const rockShape=new T.IcosahedronGeometry(1,2);
  const rocks=[mat(0x2b6264,{roughness:.93}),mat(0x426e69,{roughness:.92}),mat(0x24484d,{roughness:.94})];
  for(let i=0;i<34;i++){
    const x=(i%17-8)*.56+Math.sin(i*8.2)*.17;
    const z=-5.2-Math.floor(i/17)*1.05+Math.cos(i*5.4)*.25;
    const h=.14+(1+Math.sin(i*4.7))*.29;
    const rock=mesh(g,rockShape,rocks[i%3],x,.72+h*.39,z,.28+(i%4)*.11,h,.33);
    rock.rotation.set(i*.14,i*1.23,i*.039);
  }
  const kelp=mat(0x426052,{side:T.DoubleSide,roughness:.91});
  for(const x of [-4.41,-3.9,-2.6,2.64,3.37,4.31,4.66]){
    for(let n=0;n<5;n++){
      const height=.55+n*.17;
      const shape=new T.Shape();
      shape.moveTo(-.035,0);
      shape.quadraticCurveTo(.11,height*.45,-.17+n*.08,height);
      shape.quadraticCurveTo(.19,height*.58,.042,0);
      const blade=mesh(g,new T.ShapeGeometry(shape,10),kelp,x+n*.08,.72,-5.13-n*.13,1,1,1);
      blade.rotation.y=n*.63;
    }
  }
  const bubbles=[];
  const fleck=mat(0x92bbc6,{roughness:.24,emissive:0x2c6c79,emissiveIntensity:.29});
  for(let i=0;i<32;i++){
    const x=Math.sin(i*8.1)*4.22, y=.79+i%13*.172;
    bubbles.push(mesh(g,'sphere',fleck,x,y,-5.8-i%3*.19,.012+i%3*.005,.012+i%3*.007,.012));
  }
  const swim=stageOrca(g,{position:[-.25,.96,-4.85],yaw:Math.PI,length:4.95});
  for(const x of [-3.8,-1.25,1.25,3.8]){
    box(g,divider,x,3.68,-2.58,.55,.125,.24);
    box(g,litBlue,x,3.605,-2.58,.41,.019,.17);
    lamp(g,x,3.08,-4.71,0x5accdc,14);
  }
  box(g,divider,0,.86,-2.46,10.28,.054,.054);
  for(const x of [-4.71,4.71]) box(g,divider,x,.42,-2.46,.047,.84,.047);
  lamp(g,-1,2.4,-2,0x47d8ff,17);
  return {target:[-.29,2.12,-3.16],animate(time){
    swim(time);
    bubbles.forEach((bubble,index)=>{bubble.position.y=.76+((index*.172+time*.16)%2.42);});
  }};
}

export const sets = {
  workshop:{build:workshop,look:'day',outdoor:false},
  motel:{build:motel,look:'night',outdoor:true},
  bridge:{build:bridge,look:'overcast',outdoor:true},
  tank:{build:tank,look:'night',outdoor:false},
};
