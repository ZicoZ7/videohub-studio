import {
  CanvasTexture, Group, Mesh, MeshStandardMaterial, BoxGeometry, CylinderGeometry,
  SphereGeometry, TorusGeometry, SRGBColorSpace, RepeatWrapping, DoubleSide, PointLight,
} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const noise=i=>{
  let n=Math.imul(i+109,1597334677);
  n=Math.imul(n^(n>>>15),1597334677);
  return ((n^(n>>>16))>>>0)/4294967295;
};

function textureCanvas(width,height) {
  return Object.assign(document.createElement('canvas'),{width,height});
}

function texture(canvas,linear=false) {
  const map=new CanvasTexture(canvas);
  if(!linear) map.colorSpace=SRGBColorSpace;
  map.anisotropy=4;
  return map;
}

export function makeWorkshop() {
  const materials=new Set();
  const maps=new Set();
  function mat(color,options={}) {
    const surface=new MeshStandardMaterial({color,roughness:.86,...options});
    materials.add(surface);
    return surface;
  }
  function map(canvas,linear=false) {
    const result=texture(canvas,linear);
    maps.add(result);
    return result;
  }

  function grain() {
    const canvas=textureCanvas(512,256);
    const ctx=canvas.getContext('2d');
    const image=ctx.createImageData(canvas.width,canvas.height);
    for(let y=0;y<256;y++) for(let x=0;x<512;x++) {
      const u=x/512,v=y/256;
      const wav=Math.sin(u*6.28+v*8.1)*.16+Math.sin(u*13-v*5)*.12;
      const grain=Math.sin(v*201+wav*15.3+Math.cos(u*5.94)*1.15);
      const pores=noise(x+y*512)-.5;
      const streak=Math.sin(v*87+Math.cos(u*4.7)*2.47);
      const color=207+grain*11+streak*6+pores*8;
      const offset=(y*512+x)*4;
      image.data.set([color,color,color,255],offset);
    }
    ctx.putImageData(image,0,0);
    const albedo=map(canvas),bump=map(canvas,true);
    albedo.wrapS=albedo.wrapT=bump.wrapS=bump.wrapT=RepeatWrapping;
    return {map:albedo,bumpMap:bump,bumpScale:1.1};
  }

  const cloth=textureCanvas(128,128);
  const weave=cloth.getContext('2d');
  const threads=weave.createImageData(128,128);
  for(let y=0;y<128;y++) for(let x=0;x<128;x++) {
    const i=y*128+x;
    const warp=Math.cos(x*Math.PI/2), weft=Math.cos(y*Math.PI/2);
    const tone=221+(Math.floor(x/4+y/4)%2?warp:weft)*17+(noise(i)-.5)*13;
    threads.data.set([tone,tone,tone,255],i*4);
  }
  weave.putImageData(threads,0,0);
  const clothMap=map(cloth),clothBump=map(cloth,true);
  for(const layer of [clothMap,clothBump]) {
    layer.wrapS=layer.wrapT=RepeatWrapping;
    layer.repeat.set(3,4);
  }
  function fabric(color) {
    return mat(color,{map:clothMap,bumpMap:clothBump,bumpScale:.62,side:DoubleSide,roughness:1});
  }
  function light(group,x,y,z) {
    const source=new PointLight('#efc47f',15500,310,2);
    source.position.set(x,y,z);group.add(source);
    return source;
  }

  const plasterCanvas=textureCanvas(128,128);
  const plasterPaint=plasterCanvas.getContext('2d');
  const plasterPixels=plasterPaint.createImageData(128,128);
  for(let y=0;y<128;y++) for(let x=0;x<128;x++) {
    const index=y*128+x, shade=228+(noise(index)-.5)*15+(noise((x>>2)+(y>>2)*32)-.5)*10;
    plasterPixels.data.set([shade,shade,shade,255],index*4);
  }
  plasterPaint.putImageData(plasterPixels,0,0);
  const plasterColor=map(plasterCanvas),plasterDepth=map(plasterCanvas,true);
  for(const layer of [plasterColor,plasterDepth]) {
    layer.wrapS=layer.wrapT=RepeatWrapping;layer.repeat.set(5,5);
  }
  function plaster(color) {return mat(color,{map:plasterColor,bumpMap:plasterDepth,bumpScale:.48,roughness:.98});}

  const woodGrain=grain();
  const oak=mat('#bc8c5e',woodGrain), edge=mat('#926747',woodGrain), timber=mat('#aa7d52',woodGrain);
  const paint=mat('#dfd5b9'), shadow=mat('#b1a68e'), dark=mat('#343633'), graphite=mat('#515356');
  const ivory=mat('#f2e9d4'), pageEdge=mat('#d7caa9'), ink=mat('#6e6556'), brass=mat('#bb9256',{metalness:.26,roughness:.59});
  const sage=mat('#627566'), cool=mat('#9098a3'), ceramic=mat('#bd875d'), rubber=mat('#464744');

  function mesh(group,geometry,material,x=0,y=0,z=0) {
    const result=new Mesh(geometry,material);
    result.position.set(x,y,z);
    result.castShadow=true;
    result.receiveShadow=true;
    group.add(result);
    return result;
  }
  function box(group,material,x,y,z,w,h,d,r=.7) {
    return mesh(group,r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,h*.48,w*.48,d*.48)):new BoxGeometry(w,h,d),material,x,y,z);
  }
  function cylinder(group,material,x,y,z,r,h,count=24) {
    return mesh(group,new CylinderGeometry(r,r,h,count),material,x,y,z);
  }
  function ellipse(group,material,x,y,z,rx,ry,rz) {
    const shape=new SphereGeometry(1,20,12);
    shape.scale(rx,ry,rz);
    return mesh(group,shape,material,x,y,z);
  }
  function atlas(text,phone=false) {
    const canvas=textureCanvas(phone?172:320,phone?280:180);
    const p=canvas.getContext('2d');
    const g=p.createLinearGradient(0,0,canvas.width,canvas.height);
    g.addColorStop(0,phone?'#bfc8d6':'#e5e7db');g.addColorStop(1,phone?'#818d9c':'#b5c9bb');
    p.fillStyle=g;p.fillRect(0,0,canvas.width,canvas.height);
    p.fillStyle='rgba(244,242,220,.78)';
    p.beginPath();p.roundRect(canvas.width*.10,canvas.height*.29,canvas.width*.8,canvas.height*.42,12);p.fill();
    p.strokeStyle='#827c6c';p.lineWidth=1.25;
    p.strokeRect(canvas.width*.10,canvas.height*.29,canvas.width*.8,canvas.height*.42);
    if(text) {
      p.fillStyle='#3d403b'; p.font=phone?'18px sans-serif':'24px sans-serif';p.textAlign='center';
      p.fillText(text,canvas.width/2,canvas.height*.53,canvas.width*.72);
    } else {
      p.fillStyle='#879488';
      for(let row=0;row<3;row++) p.fillRect(canvas.width*.20,canvas.height*.43+row*canvas.height*.048,
        canvas.width*(.47-row*.08),Math.max(2,canvas.height*.018));
    }
    return mat('#ffffff',{map:map(canvas),emissive:'#b6c8c9',emissiveIntensity:.20,roughness:.64});
  }

  function prop(id,text) {
    const prop=new Group();
    prop.name=id;
    if(id==='phone') {
      box(prop,graphite,0,2,0,23,4,38,2.1);
      box(prop,cool,0,2.9,0,23.18,.48,38.12,.2);
      box(prop,dark,0,4.06,0,22,1,36,1);
      box(prop,rubber,0,.22,0,21.6,.64,36.8,.28);
      box(prop,graphite,-5.9,.03,-12,7.2,.7,8.8,.3);
      for(const z of [-13.7,-10.6]) {
        cylinder(prop,dark,-6.7,-.42,z,1.42,.52);
        cylinder(prop,cool,-6.7,-.73,z,.83,.18);
      }
      box(prop,atlas(text,true),0,4.66,0,19.1,.36,31,1);
      box(prop,cool,12.1,2.1,-8,.92,1.26,5,.35);
      box(prop,cool,12.1,2.1,1,.92,1.26,7,.35);
      box(prop,dark,0,4.92,-13,5.35,.25,1.15,.18);
      box(prop,dark,0,1.9,19.02,3.05,1,.28,.12);
      box(prop,cool,0,1.87,19.17,1.73,.32,.12,.05);
      for(const side of [-1,1]) for(let i=0;i<4;i++) {
        box(prop,dark,side*(3.45+i*.92),1.89,19.05,.44,.47,.27,.1);
      }
    } else if(id==='book'||id==='notepad') {
      const open=id==='book';
      const width=open?77:49, depth=open?49:56;
      box(prop,open?sage:edge,0,1,0,width,2,depth,1.2);
      if(open) {
        for(const side of [-1,1]) {
          const leaf=new Group();
          leaf.position.x=side*.75;leaf.rotation.z=side*.052;prop.add(leaf);
          box(leaf,pageEdge,side*18,3.2,0,37,4.3,47,1);
          box(leaf,ivory,side*18,5.36,0,37,.63,46,1);
          for(let line=0;line<7;line++) box(leaf,ink,side*(17+line%3),5.75,-16+line*4.45,24-line%3*2,.095,.36,.03);
          for(let line=0;line<3;line++) box(leaf,ivory,side*36.25,2+line*.8,0,.32,.18,40,.05);
        }
        box(prop,edge,0,4.7,0,1,.85,46,.3);
      } else {
        box(prop,pageEdge,0,3,0,47,4,54,1);
        box(prop,ivory,0,5.14,0,47,.42,54,.28);
        for(let line=0;line<10;line++) box(prop,ink,0,5.5,-17+line*3.5,38,.10,.38,.06);
        for(let i=0;i<8;i++) mesh(prop,new TorusGeometry(1.38,.32,6,11),dark,-19+i*5.25,5.8,-25).rotation.y=Math.PI/2;
      }
    } else if(id==='timer') {
      box(prop,sage,0,9,0,30,18,20,3.6);
      box(prop,dark,0,9,10.16,22,11,.85,1);
      box(prop,atlas(text??'08:00'),0,9,10.63,19,8,.25,.55);
      cylinder(prop,brass,-6,18.8,0,2.05,1.2);
      cylinder(prop,brass,4,18.85,0,2.3,1.3);
      for(const x of [-10,10]) for(const z of [-6,6]) box(prop,rubber,x,.5,z,4.5,1,4.3,.3);
    } else if(id==='laptop') {
      box(prop,graphite,0,2,0,81,4,55,2);
      const lid=new Group();lid.position.set(0,4,-24);lid.rotation.x=-.15;prop.add(lid);
      box(lid,dark,0,24,0,79,48,3,2.5);
      box(lid,atlas(text),0,24,1.6,74,42,.25,1);
      for(let y=0;y<5;y++) for(let x=0;x<12;x++) {
        box(prop,rubber,-32+x*5.7,4.34,-16+y*4.9,4.8,.70,3.9,.27);
      }
      box(prop,cool,0,4.12,18,24,.25,10,.5);
    } else if(id==='calendar') {
      box(prop,edge,0,1,0,52,2,29,1);
      box(prop,ivory,0,27,-5,51,52,3,1.3);
      box(prop,ceramic,0,46,-3.33,50,11,.42,.2);
      for(let col=0;col<7;col++) for(let row=0;row<4;row++) {
        box(prop,row*7+col<11?sage:pageEdge,-18+col*6,15+row*6.1,-3.26,4.7,4.76,.46,.25);
      }
      for(const x of [-17,17]) mesh(prop,new TorusGeometry(1.75,.4,7,13),brass,x,53,-5).rotation.y=Math.PI/2;
    } else if(id==='barbell') {
      const bar=cylinder(prop,cool,0,13,0,1.8,134,20);
      bar.rotation.z=Math.PI/2;
      for(const side of [-1,1]) {
        for(let ring=0;ring<14;ring++) {
          cylinder(prop,ring%2?graphite:cool,side*(15+ring*.68),13,0,1.94,.43,16).rotation.z=Math.PI/2;
        }
        for(let plate=0;plate<3;plate++) {
          cylinder(prop,plate===2?graphite:dark,side*(53+plate*4),13,0,12-plate*1.9,3.4).rotation.z=Math.PI/2;
        }
        mesh(prop,new TorusGeometry(6.9,.37,8,28),rubber,side*62.85,13,0).rotation.y=Math.PI/2;
        cylinder(prop,graphite,side*63.6,13,0,2.85,1.4,20).rotation.z=Math.PI/2;
      }
    }
    return prop;
  }

  function dispose(group) {
    group.traverse(item=>item.geometry?.dispose());
  }
  return {mat,map,plaster,fabric,light,mesh,box,cylinder,ellipse,prop,dispose,
    surfaces:{oak,edge,timber,paint,shadow,dark,graphite,ivory,pageEdge,ink,brass,sage,cool,ceramic,rubber},
    release(){for(const material of materials) material.dispose();for(const value of maps) value.dispose();},
  };
}
