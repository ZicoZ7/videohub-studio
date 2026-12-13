import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material,mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const steel=texturedMaterial(0x7f8a8d,'metal',{metalness:.59,roughness:.36});
const rubber=texturedMaterial(0x2e3435,'rubber',{roughness:.91});
const chrome=material(0xb5bab8,{metalness:.68,roughness:.30});
const enamel=material(0xc6c4b7,{roughness:.48});
const glass=material(0x2f4546,{metalness:.26,roughness:.18});
const felt=texturedMaterial(0x323a3b,'fabric',{roughness:.93});
const casing=(g,m,x,y,z,w,h,d,r=.032)=>
  mesh(g,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z,1,1,1);
const box=(g,m,x,y,z,w,h,d)=>mesh(g,'box',m,x,y,z,w,h,d);
function disk(g,m,x,y,z,r,depth){
  const item=mesh(g,'cylinder',m,x,y,z,r,depth,r);
  item.rotation.x=Math.PI/2;
  return item;
}
function ring(g,m,x,y,z,r,width){
  return mesh(g,new T.TorusGeometry(r,width,8,40),m,x,y,z,1,1,1);
}

const wood=texturedMaterial(0x9d7956,'wood');
const paint=texturedMaterial(0xa65345,'metal',{metalness:.28});
const fabric=texturedMaterial(0x6d9896,'fabric',{side:T.DoubleSide});
const screen=material(0x7d946c,{emissive:0x587252,emissiveIntensity:.25,roughness:.36});
const pinShape=new T.LatheGeometry([
  [.036,0],[.068,.027],[.076,.105],[.059,.18],[.034,.24],[.027,.31],
  [.037,.36],[.034,.398],[.016,.419],[0,.425],
].map(p=>new T.Vector2(...p)),30);
function bar(g,m,a,b,radius){
  const p=new T.Vector3(...a),q=new T.Vector3(...b);
  const axis=q.sub(p);
  const center=p.addScaledVector(axis,.5);
  const part=mesh(g,'cylinder',m,...center,radius,axis.length(),radius);
  part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
  return part;
}
function tubing(g,m,points,radius){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  return mesh(g,new T.TubeGeometry(path,32,radius,8,false),m,0,0,0,1,1,1);
}
const ironRoof=texturedMaterial(0x466f72,'metal',{metalness:.29});
const canopy=new T.LatheGeometry([
  new T.Vector2(.91,2.33),new T.Vector2(.64,2.46),new T.Vector2(.32,2.55),new T.Vector2(.015,2.61),
],48);

export const builtFixtures={
  telephone(g,x,z){
    casing(g,steel,x,.059,z,.26,.118,.236,.025);
    mesh(g,'cylinder',steel,x,.79,z,.047,1.48,.047);
    casing(g,paint,x,1.54,z,.419,.59,.259,.033);
    casing(g,chrome,x,1.548,z+.128,.333,.48,.039,.016);
    casing(g,glass,x+.038,1.676,z+.154,.184,.084,.012,.007);
    for(let i=0;i<12;i++) box(g,rubber,x+.039+(i%3-1)*.047,1.585-Math.floor(i/3)*.044,z+.157,.028,.025,.010);
    casing(g,rubber,x-.101,1.56,z+.181,.045,.287,.046,.018);
    for(const dy of [-.127,.127]) casing(g,rubber,x-.102,1.56+dy,z+.194,.070,.069,.049,.013);
    tubing(g,rubber,[[x-.10,1.416,z+.195],[x-.11,1.18,z+.17],[x-.195,1.26,z+.125]],.0075);
  },
  gasPump(g,x,z){
    casing(g,steel,x,.070,z,.515,.140,.425,.021);
    casing(g,paint,x,.77,z,.46,1.36,.367,.030);
    casing(g,enamel,x,1.47,z,.475,.17,.375,.030);
    casing(g,chrome,x,1.175,z+.180,.355,.305,.043,.011);
    casing(g,rubber,x,1.175,z+.205,.312,.255,.012,.010);
    casing(g,screen,x,1.212,z+.214,.258,.072,.010,.006);
    for(const dx of [-.079,0,.079]) casing(g,enamel,x+dx,1.11,z+.216,.052,.044,.013,.005);
    casing(g,chrome,x,.395,z+.186,.32,.43,.024,.009);
    for(let i=0;i<6;i++) box(g,rubber,x,.48-i*.031,z+.200,.265,.009,.006);
    const side=x+.248;
    tubing(g,rubber,[[side,1.237,z],[side+.08,.71,z-.035],[side+.03,.216,z+.02],[side+.105,.43,z+.079],[side+.032,1.013,z+.075]],.017);
    casing(g,rubber,side,1.027,z+.061,.049,.168,.051,.011);
    bar(g,chrome,[side,1.097,z+.071],[side-.025,1.168,z+.048],.014);
  },
  pinRack(g,x,z){
    casing(g,steel,x,.178,z,1.34,.165,.511,.021);
    casing(g,wood,x,.276,z,1.37,.054,.502,.012);
    for(let i=0;i<5;i++){
      const px=x+(i-2)*.235;
      mesh(g,pinShape,enamel,px,.303,z,1,1,1);
      for(const y of [.58,.615]) mesh(g,'cylinder',paint,px,y,z,.031,.013,.031);
    }
  },
  busStop(g,x,z){
    for(const dx of [-1.12,1.12]){
      for(const dz of [-.25,.42]){
        casing(g,steel,x+dx,1.33,z+dz,.076,2.65,.077,.008);
        casing(g,steel,x+dx,.042,z+dz,.158,.084,.153,.012);
      }
    }
    casing(g,steel,x,2.62,z+.102,2.54,.086,.92,.022);
    casing(g,ironRoof,x,2.70,z+.102,2.45,.11,.88,.04);
    const pane=material(0x9ebfbb,{transparent:true,opacity:.22,roughness:.25,depthWrite:false});
    pane.side=T.DoubleSide;
    box(g,pane,x,1.51,z-.247,2.16,1.95,.022).castShadow=false;
    for(const y of [.56,2.48]) casing(g,steel,x,y,z-.254,2.22,.047,.041,.010);
    for(const dz of [-.106,.04,.186]) casing(g,wood,x,.50,z+dz,1.95,.056,.133,.013);
    for(const dx of [-.76,.76]) casing(g,steel,x+dx,.26,z+.047,.066,.49,.066,.010);
    casing(g,enamel,x-.84,1.722,z-.216,.36,.567,.033,.010);
    for(let i=0;i<5;i++) box(g,steel,x-.84,1.85-i*.056,z-.196,.258-i%2*.066,.012,.004);
  },
  basket(g,x,z){
    casing(g,steel,x,.12,z,.26,.24,.284,.025);
    casing(g,steel,x,1.53,z,.112,3.06,.121,.018);
    for(const dx of [-.32,.32]) bar(g,steel,[x,2.60,z],[x+dx,3.12,z+.30],.030);
    casing(g,enamel,x,3.145,z+.30,1.19,.686,.075,.024);
    const boardZ=z+.343;
    for(const dx of [-.23,.23]) box(g,steel,x+dx,3.04,boardZ,.020,.287,.009);
    for(const y of [2.907,3.177]) box(g,steel,x,y,boardZ,.474,.020,.009);
    bar(g,paint,[x,2.965,boardZ],[x,2.965,z+.54],.023);
    ring(g,paint,x,2.965,z+.67,.211,.015).rotation.x=Math.PI/2;
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      const b=a+Math.PI/12;
      bar(g,enamel,[x+Math.cos(a)*.202,2.95,z+.67+Math.sin(a)*.202],
        [x+Math.cos(b)*.135,2.75,z+.67+Math.sin(b)*.135],.0031);
    }
    ring(g,enamel,x,2.75,z+.67,.135,.004).rotation.x=Math.PI/2;
  },
  umbrella(g,x,z){
    mesh(g,'cylinder',steel,x,.070,z,.235,.14,.235);
    mesh(g,'cylinder',steel,x,1.285,z,.037,2.48,.037);
    mesh(g,canopy,fabric,x,0,z,1,1,1);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      bar(g,steel,[x,2.554,z],[x+Math.cos(a)*.90,2.328,z+Math.sin(a)*.90],.009);
    }
    ring(g,fabric,x,2.33,z,.907,.009).rotation.x=Math.PI/2;
    mesh(g,'sphere',chrome,x,2.617,z,.033,.031,.033);
  },
  washer(g,x,z){
    casing(g,enamel,x,.552,z,.71,1.040,.68,.028);
    casing(g,steel,x,.096,z+.012,.676,.110,.642,.017);
    for(const side of [-1,1]) for(const back of [-1,1]) disk(g,rubber,x+side*.25,.044,z+back*.238,.036,.038);
    casing(g,enamel,x,.929,z+.338,.655,.175,.074,.017);
    casing(g,rubber,x-.135,.942,z+.380,.219,.052,.013,.005);
    box(g,steel,x-.135,.918,z+.389,.158,.009,.009);
    disk(g,steel,x+.181,.934,z+.389,.053,.026);
    disk(g,chrome,x+.181,.934,z+.406,.033,.014);
    disk(g,rubber,x,.514,z+.356,.230,.041);
    ring(g,chrome,x,.514,z+.386,.203,.024);
    disk(g,glass,x,.514,z+.377,.182,.025);
    mesh(g,'sphere',glass,x,.514,z+.382,.168,.168,.035);
    casing(g,chrome,x+.180,.545,z+.410,.033,.075,.026,.010);
    for(let i=0;i<5;i++) box(g,rubber,x-.018+i*.031,.910,z+.379,.009,.004,.003);
  },
  speaker(g,x,z){
    casing(g,felt,x,.585,z,.57,1.10,.43,.023);
    casing(g,rubber,x,.635,z+.217,.489,.874,.039,.013);
    for(const [y,r] of [[.458,.172],[.892,.085]]){
      ring(g,steel,x,y,z+.251,r,.011);
      disk(g,felt,x,y,z+.243,r-.013,.018);
      mesh(g,'sphere',rubber,x,y,z+.250,r*.40,r*.40,.024);
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2+Math.PI/4;
        disk(g,steel,x+Math.cos(a)*(r+.021),y+Math.sin(a)*(r+.021),z+.247,.005,.004);
      }
    }
    box(g,steel,x,.166,z+.237,.078,.031,.005);
    for(const dx of [-.204,.204]) casing(g,rubber,x+dx,.038,z,.097,.076,.269,.014);
  },
  cart(g,x,z){
    const painted=material(0x7b5850,{roughness:.56,metalness:.21});
    casing(g,painted,x,.694,z,1.20,.57,.699,.036);
    casing(g,enamel,x,1.008,z,1.25,.082,.751,.025);
    box(g,rubber,x,.962,z,1.241,.013,.737);
    for(const dx of [-.453,.453]){
      for(const dz of [-.30,.30]){
        const wheelZ=z+dz*1.28;
        disk(g,rubber,x+dx,.198,wheelZ,.198,.096);
        disk(g,steel,x+dx,.198,wheelZ+Math.sign(dz)*.054,.103,.025);
        disk(g,chrome,x+dx,.198,wheelZ+Math.sign(dz)*.069,.031,.015);
      }
      box(g,steel,x+dx,.368,z,.056,.078,.61);
    }
    for(const dz of [-.216,.216]) box(g,steel,x+.663,.746,z+dz,.18,.032,.034);
    box(g,rubber,x+.762,.746,z,.041,.043,.47);
    casing(g,chrome,x+.24,.865,z+.354,.085,.038,.016,.008);
  },
};
