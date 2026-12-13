import * as THREE from 'three';
import {districtLocations, districtProps} from './districts.mjs';
import {tileGeometry} from './surfaces.mjs';
import {dressLocation} from './dressing.mjs';
import {paintClouds, weatherLighting} from './weather.mjs';
import {homeLocations, homeProps} from './home.mjs';
import {jazzBottle, jazzCup, jazzDoor, jazzLamp, jazzLocations} from './jazz-age.mjs';
import {boardwalkLocation} from './boardwalk.mjs';
import {buildRiverBridge} from './river-bridge.mjs';
import {hiringSuite} from './hiring-suite.mjs';
import {mirageAuditorium} from './mirage-auditorium.mjs';

const ink = 0x372b45;
const mint = 0x71b6a7;
const rose = 0xd98185;
const wheat = 0xe5b478;
const ivory = 0xf4ddbb;
const glass = 0x456780;
const plum = 0x665575;
const charcoal = 0x4c485d;

export const HUMAN_HEIGHT = 1.65;
export const DOOR_HEIGHT = 3.2;
export const lighting = {
  day: {sky:'#64abe5', horizon:'#f5dedb', ground:'#c9aa96', skyLight:0xeaf3ff, fill:1.65, key:0xffe3bc, energy:2.8, sun:[-5,9,4], exposure:1.06},
  golden: {sky:'#89769f', horizon:'#f8ad78', ground:'#876881', skyLight:0xd3c7f9, fill:1.55, key:0xffb477, energy:3.3, sun:[-8,2.1,5], exposure:1.06},
  night: {sky:'#24274f', horizon:'#67597d', ground:'#684872', skyLight:0x9dafff, fill:1.65, key:0xc6d0ff, energy:0.75, sun:[-5,7,3], exposure:1.12},
  ...weatherLighting,
};

export function gradientSky(rig) {
  const canvas = document.createElement('canvas');
  canvas.width = rig.clouds ? 384 : 4;
  canvas.height = rig.clouds ? 216 : 128;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0,0,0,canvas.height);
  gradient.addColorStop(0,rig.sky);
  gradient.addColorStop(0.66,rig.horizon);
  gradient.addColorStop(1,rig.ground);
  context.fillStyle = gradient;
  context.fillRect(0,0,canvas.width,canvas.height);
  if(rig.clouds) paintClouds(context,canvas.width,canvas.height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export function lightSet(scene, preset, presets=lighting) {
  const rig = presets[preset];
  scene.background = gradientSky(rig);
  scene.add(new THREE.HemisphereLight(rig.skyLight, 0xb08486, rig.fill));
  const sun = new THREE.DirectionalLight(rig.key, rig.energy);
  sun.position.set(...rig.sun);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536,1536);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:27});
  if(rig.shadowRadius) sun.shadow.radius=rig.shadowRadius;
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  return rig;
}

export function fixtures(parent,{surfaces, wet=false, finish}={}) {
  const materialCache = new Map();
  const edgeMaterial = new THREE.LineBasicMaterial({color:ink, transparent:true, opacity:0.54});
  const material = (color, glow, surface) => {
    const key = color + ':' + glow + ':' + (surface??'');
    const map=surfaces&&surface?surfaces.get(surface):null;
    const hard=['concrete','asphalt','wood','terrazzo'].includes(surface);
    const roughness=wet&&hard ? .42 : {glass:.24,metal:.51,water:.54,vinyl:.63}[surface]??.86;
    if (!materialCache.has(key)) materialCache.set(key, new THREE.MeshStandardMaterial({
      color, map, roughness, metalness:surface==='metal' ? .12 : 0,
      emissive:glow ? color : 0, emissiveIntensity:glow || 0,
      userData:{sharedSurface:Boolean(map)},
    }));
    return materialCache.get(key);
  };
  function mesh(geometry,x,y,z,color,{outline=false,glow=0,surface}={}) {
    if(surface) tileGeometry(geometry,surface);
    if(finish) ({color,glow}=finish(color,glow,surface));
    const object = new THREE.Mesh(geometry,material(color,glow,surface));
    object.position.set(x,y,z);
    object.castShadow = !glow;
    object.receiveShadow = !glow;
    if (outline) object.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry,28),edgeMaterial));
    parent.add(object);
    return object;
  }
  return {
    box:(x,y,z,w,h,d,color,options) => mesh(new THREE.BoxGeometry(w,h,d),x,y,z,color,options),
    cylinder:(x,y,z,r,h,color,options) => mesh(new THREE.CylinderGeometry(r,r,h,12),x,y,z,color,options),
    sphere:(x,y,z,r,color,options) => mesh(new THREE.IcosahedronGeometry(r,1),x,y,z,color,options),
    disk:(x,y,z,r,color,options) => mesh(new THREE.CircleGeometry(r,24),x,y,z,color,options),
    group(build,position=[0,0,0],rotationY=0) {
      const group=new THREE.Group();
      group.position.set(...position); group.rotation.y=rotationY; parent.add(group);
      build(fixtures(group,{surfaces,wet,finish}));
      return group;
    },
  };
}

const edged = {outline:true};
const luminous = {glow:0.84};

export const props = {
  ...districtProps,
  ...homeProps,
  jazzBottle, jazzCup, jazzDoor, jazzLamp,
  bollard(g,x,z) {
    g.cylinder(x,0.38,z,0.12,0.76,charcoal,edged);
    g.cylinder(x,0.77,z,0.15,0.08,wheat);
    g.cylinder(x,0.06,z,0.21,0.12,ivory);
  },
  reel(g,x,z) {
    for (const y of [0.10,0.55]) g.cylinder(x,y,z,0.48,0.1,0xb37f5f,edged);
    g.cylinder(x,0.32,z,0.31,0.4,plum);
    for (const y of [0.24,0.32,0.40]) g.cylinder(x,y,z,0.32,0.028,0x9581a0);
  },
  planter(g,x,z) {
    if(g.furniture?.('planter',x,z)) return;
    g.cylinder(x,0.26,z,0.33,0.52,rose,edged);
    g.cylinder(x,0.52,z,0.36,0.09,wheat);
    for (let i=0;i<5;i++) {
      const a = i*2.4;
      const leaf = g.sphere(x+Math.cos(a)*0.24,0.76+i%2*0.17,z+Math.sin(a)*0.15,0.25,i%2 ? 0x78a772 : 0x4c806f);
      leaf.scale.set(0.85,1.55,0.65);
    }
  },
  stool(g,x,z) {
    if(g.furniture?.('stool',x,z)) return;
    g.cylinder(x,0.33,z,0.055,0.66,plum);
    g.cylinder(x,0.05,z,0.26,0.07,charcoal);
    g.cylinder(x,0.68,z,0.29,0.13,rose,edged);
  },
  lightBox(g,x,y,z,w=2.3) {
    g.box(x,y,z,w,0.45,0.14,plum,edged);
    g.box(x,y,z+0.08,w-0.17,0.30,0.02,0xf7c889,luminous);
    for (let i=-1;i<=1;i++) g.box(x+i*w/4,y,z+0.10,w/9,0.055,0.018,rose);
  },
  louvers(g,x,y,z,w=1.1) {
    g.box(x,y,z,w,0.82,0.10,glass,edged);
    for (let i=-2;i<=2;i++) g.box(x,y+i*0.14,z+0.076,w-0.06,0.042,0.07,mint);
  },
  cassette(g,x,y,z) {
    g.box(x,y,z,0.31,0.19,0.06,plum,edged);
    g.box(x,y+0.024,z+0.033,0.25,0.071,0.014,ivory);
    for (const dx of [-0.07,0.07]) g.box(x+dx,y+0.024,z+0.044,0.046,0.041,0.008,charcoal);
  },
  palm(g,x,z,height=4.5) {
    if(g.furniture?.('palm',x,z,height)) return;
    g.cylinder(x,height/2,z,0.13,height,0x99785f);
    for (let i=0;i<7;i++) {
      const a = i*Math.PI*2/7;
      const leaf = g.sphere(x+Math.cos(a)*0.64,height-0.08,z+Math.sin(a)*0.64,0.8,i%2 ? 0x538f7a : 0x3b736f);
      leaf.scale.set(1.38,0.15,0.42);
      leaf.rotation.y = -a;
      leaf.rotation.z = -0.23;
    }
  },
};

function tiled(g,w,d,color) {
  g.box(0,-0.12,1,w,0.24,d,color,{surface:color===0x65677c?'asphalt':'terrazzo'});
  for (let x=-Math.floor(w/2);x<=w/2;x++) g.box(x,0.002,1,0.022,0.004,d,0xaa8790);
  for (let z=1-d/2;z<1+d/2;z++) g.box(0,0.002,z,w,0.004,0.022,0xaa8790);
}

function doorway(g,x,z,frame=plum) {
  g.box(x,DOOR_HEIGHT/2,z,1.72,DOOR_HEIGHT,0.18,frame,{outline:true,surface:'metal'});
  g.box(x,DOOR_HEIGHT/2-0.06,z+0.102,1.46,DOOR_HEIGHT-0.24,0.037,glass,{surface:'glass'});
  for(const dx of [-.69,.69]) g.box(x+dx,DOOR_HEIGHT/2,z+.14,.043,DOOR_HEIGHT-.16,.043,frame,{surface:'metal'});
  g.box(x,.035,z+.21,1.72,.07,.25,ivory,{surface:'concrete'});
  g.box(x,.43,z+.132,1.37,.64,.032,frame,{surface:'metal'});
  g.box(x,2.68,z+.135,1.40,.029,.029,frame,{surface:'metal'});
  g.box(x,1.25,z+0.13,1.42,0.085,0.025,frame);
  g.box(x+0.52,0.99,z+0.15,0.07,0.20,0.04,wheat);
}

function facade(g,z,base,accent) {
  g.box(0,2.23,z,14,4.46,0.26,base,{surface:'stucco'});
  g.box(0,.48,z+.15,14,.08,.11,base,{surface:'concrete'});
  g.box(0,4.40,z+0.21,14.5,0.22,0.32,accent,edged);
  g.box(0,4.73,z+0.18,10.5,0.18,0.26,ivory);
  g.box(0,0.23,z+0.22,14.5,0.46,0.20,accent);
}

export const locations = {
  hiringSuite,
  mirageAuditorium,
  sunsetBoardwalk: boardwalkLocation(props),
  ...districtLocations({tiled,facade,doorway,props}),
  ...homeLocations,
  ...jazzLocations,
  marina: {type:'yard',name:'Wavecrest Marina', preset:'day', actor:'dev', animal:'skiff', mark:[0.35,0,0.42], camera:[5.4,2.9,8.2], aim:[0.2,1.7,-1.2],
    build(g) {
      g.box(0,-0.42,1,70,0.12,52,0x539aa9,{surface:'water'});
      for(let i=0;i<18;i++) g.box(0,-0.08,4-i*0.49,7.8,0.16,0.45,i%4===0 ? 0xc19372 : 0xd3a281,{outline:true,surface:'wood'});
      g.box(2.65,1.89,-3.16,4.3,3.78,3.0,mint,{outline:true,surface:'stucco'});
      g.box(2.65,3.84,-3.12,4.6,0.18,3.25,ivory,edged);
      g.box(2.6,4.07,-3.1,3.56,0.15,2.62,rose);
      doorway(g,2.9,-1.63);
      props.lightBox(g,2.9,3.48,-1.45,2.4);
      for(const z of [-3.3,-1.1,1.1,3.3]) props.bollard(g,-3.57,z);
      for(const z of [-2.2,0,2.2]) g.box(-3.63,0.91,z,0.07,0.072,2.1,plum);
      props.reel(g,2.5,2.12); props.planter(g,4.25,-0.9);
      g.box(-9,0.3,-8,7,0.5,2.1,ivory,edged);
      g.box(-8,0.85,-8,2.6,0.6,1.5,rose);
      g.cylinder(-8,2.8,-8,0.044,4.2,ivory);
      for(let i=0;i<9;i++) g.box(-7+i*1.55,-0.33,-1.8-i*0.92,0.86,0.013,0.045,0x95c5ba);
      props.palm(g,6,-4.5,4.8);
      dressLocation(g,'marina','yard',mint);
    }},
  riverBridge: {type:'yard',name:'Bayfront River Crossing',preset:'day',actor:'eli',mark:[0,.78,4.2],camera:[6.3,2.0,8.5],aim:[0,.95,2.2],build:buildRiverBridge},
  photoLab: {type:'workroom',name:'Solana Photo Lab', preset:'golden', actor:'eli', animal:'moka', mark:[0.6,0,0.48], camera:[3.6,2.8,7.9], aim:[0.15,1.72,-0.7],
    build(g) {
      tiled(g,15,15,0xe0bc9f); facade(g,-3.65,0xd8a0a2,plum);
      doorway(g,-2.92,-3.44);
      g.box(1.86,2.19,-3.42,4.25,1.85,0.16,plum,edged);
      g.box(1.86,2.19,-3.30,3.98,1.56,0.08,0xc48b76,{glow:0.35});
      for(const x of [0.55,1.87,3.19]) g.box(x,2.19,-3.23,0.035,1.57,0.045,plum);
      props.lightBox(g,0,3.50,-3.36,4.3);
      g.box(0.3,0.48,-1.57,3.48,0.96,0.84,mint,edged);
      g.box(0.3,1.005,-1.57,3.63,0.09,0.95,ivory,edged);
      for(let i=0;i<7;i++) props.cassette(g,-0.95+i*0.34,1.15,-1.64);
      g.box(-4.38,1.06,-2.0,0.94,2.12,0.78,charcoal,edged);
      for(let y=0.35;y<1.95;y+=0.32) g.box(-4.38,y,-1.59,0.82,0.09,0.054,mint);
      props.stool(g,2.59,-0.48); props.planter(g,3.66,0.1);
      dressLocation(g,'photoLab','workroom',mint);
    }},
  signShop: {type:'workroom',name:'Maribel Sign Shop', preset:'day', actor:'luz', animal:'pip', mark:[0.38,0,0.75], camera:[4.0,2.75,7.7], aim:[0,1.7,-0.85],
    build(g) {
      tiled(g,15,15,0xd9b79a); facade(g,-3.45,0xecbf85,mint);
      doorway(g,2.36,-3.22);
      props.lightBox(g,-1.33,3.65,-3.20,4.34);
      for(const x of [-3.35,-1.87,-0.39]) props.louvers(g,x,2.3,-3.17,1.32);
      g.box(-1.6,1.07,-0.72,2.8,0.14,0.97,plum,edged);
      for(const x of [-2.79,-0.42]) g.box(x,0.50,-0.72,0.13,0.99,0.71,mint,edged);
      const sign = g.box(-1.7,1.52,-0.89,2.12,0.76,0.06,rose,edged);
      sign.rotation.z=0.055;
      for(const x of [-2.38,-1.85,-1.32]) g.box(x,1.52,-0.85,0.34,0.056,0.018,ivory);
      for(let i=0;i<5;i++) g.cylinder(-2.7+i*0.36,1.25,-0.40,0.10,0.24,[rose,mint,plum,wheat,ivory][i],edged);
      props.planter(g,3.57,-0.8); props.stool(g,-3.45,0.53);
      dressLocation(g,'signShop','workroom',mint);
    }},
  garage: {type:'yard',name:'Indigo Garage', preset:'night', actor:'ines', animal:'spritz', mark:[0.72,0,0.67], camera:[4.9,2.75,8.5], aim:[0,1.7,-1.3],
    build(g) {
      tiled(g,17,16,0x68627b);
      g.box(0,0.53,-3.8,15,1.06,0.35,plum,edged);
      g.box(0,1.05,-3.62,15,0.07,0.28,rose,{glow:0.5});
      for(let x=-7;x<=7;x+=2.1) {
        const h=2.7+Math.abs(Math.sin(x*7))*3;
        g.box(x,h/2,-10,1.56,h,1,0x444566);
        for(let n=0.55;n<h-0.2;n+=0.49) {
          for(const dx of [-0.39,0.22]) g.box(x+dx,n,-9.48,0.26,0.17,0.02,0xf6b778,luminous);
        }
      }
      for(const x of [-3.6,3.9]) {
        g.box(x,2.15,-2.95,0.22,4.3,0.23,charcoal,edged);
        g.box(x,4.25,-2.69,0.64,0.2,0.65,wheat,luminous);
      }
      for(const x of [-3.1,-1.82,1.66,3.12]) g.box(x,0.008,-0.75,0.045,0.013,2.94,0xf0bc86);
      props.car(g,-2.5,-1.53,mint);
      props.planter(g,3.85,-2.09);
      dressLocation(g,'garage','yard',plum);
    }},
};

