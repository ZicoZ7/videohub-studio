import {Group,BufferGeometry,Float32BufferAttribute,PlaneGeometry,DoubleSide,ConeGeometry} from 'three';

import {storySets,buildStoryLocation} from './story-locations.mjs';

export const floor=-146;
export const desktop=-30;

const study={
  actors:[{id:'micah',x:-45,y:146,z:-27,pose:'read',yaw:.08,expression:'determined',
    surfaceHands:[[-30,125,34],[32,125,32]]}],
  props:[
    {id:'book',x:-37,z:13,placement:'desk',angle:-.09},
    {id:'phone',x:74,z:41,placement:'desk',angle:-.24,cue:'buzz'},
    {id:'timer',x:113,z:-3,placement:'desk',scale:.77},
  ],
  supports:{desk:desktop},window:true,shell:true,orbit:.14,elevation:.205,target:{x:0,y:-18,zoom:1.05},
};

export const nativeSets={
  ...storySets,
  study,study3d:study,
  studyRear:{
    ...study,
    actors:[{id:'micah',x:-60,y:146,z:104,pose:'read',yaw:Math.PI,expression:'determined',
      surfaceHands:[[-27,126,31],[29,126,33]]}],
    orbit:-.62,elevation:.37,target:{x:48,y:-25,zoom:.94},
  },
  threshold:{
    actors:[{id:'micah',x:-25,y:146,z:14,pose:'stand',expression:'determined'},
      {id:'moss',x:88,y:146,z:27,pose:'idle'}],
    props:[{id:'phone',x:178,z:26,placement:'console',scale:.86,angle:-.89}],
    supports:{console:-63},window:true,shell:true,target:{x:5,y:-24,zoom:1.01},
  },
  bedroom:{
    actors:[{id:'micah',x:-137,y:60,z:36,scale:.72,rotation:1.50,pose:'rest',seated:false,blink:true}],
    props:[{id:'phone',x:192,z:23,placement:'nightstand',scale:.79,angle:-.25}],
    supports:{nightstand:-61},window:true,shell:true,target:{x:0,y:-24,zoom:1.0},
  },
  bench:{
    actors:[{id:'micah',x:-82,y:146,z:15,pose:'think',seated:true,expression:'worried',wardrobe:'gym'}],
    props:[{id:'barbell',x:119,y:146,z:74,scale:1.08,angle:-.21}],
    supports:{},shell:true,target:{x:-3,y:-12,zoom:1.06},
  },
  tabletop:{
    actors:[],props:[{id:'phone',x:71,z:27,placement:'desk',scale:1.54,angle:-.51,cue:'buzz'},
      {id:'book',x:-65,z:-10,placement:'desk',scale:1.45,angle:.17}],
    supports:{desk:0},orbit:.23,elevation:1.03,target:{x:10,y:-13,zoom:1.88},
  },
  diagram:{actors:[],props:[],supports:{}},
  chapter:{actors:[],props:[],supports:{}},
};

function clothSheet(rows,columns,point) {
  const vertices=[],uv=[],triangles=[];
  for(let row=0;row<=rows;row++) for(let c=0;c<=columns;c++) {
    vertices.push(...point(c/columns,row/rows));
    uv.push(c/columns,row/rows);
  }
  const width=columns+1;
  for(let row=0;row<rows;row++) for(let c=0;c<columns;c++) {
    const a=row*width+c,b=a+width;
    triangles.push(a,a+1,b,a+1,b+1,b);
  }
  const mesh=new BufferGeometry();
  mesh.setAttribute('position',new Float32BufferAttribute(vertices,3));
  mesh.setAttribute('uv',new Float32BufferAttribute(uv,2));
  mesh.setIndex(triangles);
  mesh.computeVertexNormals();
  return mesh;
}

export function buildLocation(key,w,exterior) {
  if(Object.hasOwn(storySets,key)) return buildStoryLocation(key,w);
  const {box,cylinder,ellipse,mesh,mat,fabric,surfaces:s}=w;
  const room=new Group(),furniture=new Group();
  const {window:hasWindow}=nativeSets[key];
  const study=['study','study3d','studyRear'].includes(key);
  const plaster=w.plaster(key==='threshold'?'#d4c5ae':key==='bench'?'#b6b4a6':'#d8cdb7');
  const recess=mat('#9a8871');
  const baseboard=mat('#746b56');
  const patterned=fabric(key==='bedroom'?'#8490a0':'#948c68');
  const windowX=study?171:key==='bedroom'?159:238;
  const windowY=study?103:key==='bedroom'?106:112;
  const windowWidth=study?152:key==='bedroom'?147:123;
  const windowHeight=study?104:key==='bedroom'?112:103;
  const back=-166;
  const props=z=>box(room,baseboard,0,floor+9,z,1040,16,6,1);

  function wall(x0,x1,y0,y1,material=plaster) {
    if(x1>x0&&y1>y0) box(room,material,(x0+x1)/2,(y0+y1)/2,back,x1-x0,y1-y0,22,0);
  }
  if(['study','study3d','studyRear','threshold','bedroom','bench'].includes(key)) {
    const left=-490,right=490,ceiling=405;
    const holes=[];
    if(hasWindow) holes.push([windowX-windowWidth/2-5,windowX+windowWidth/2+5,
      windowY-windowHeight/2-5,windowY+windowHeight/2+5]);
    if(key==='threshold') holes.unshift([-255,-132,floor,101]);
    let from=left;
    for(const [x0,x1,y0,y1] of holes) {
      wall(from,x0,floor,ceiling);
      wall(x0,x1,floor,y0);
      wall(x0,x1,y1,ceiling);
      from=x1;
    }
    wall(from,right,floor,ceiling);
    box(room,key==='bench'?s.rubber:s.oak,0,floor-4,43,1040,8,495,1);
    if(key==='threshold') {
      for(const [x0,x1] of [[-490,-258],[-130,490]]) box(room,baseboard,(x0+x1)/2,floor+8,back+13,x1-x0,14,5,1);
    } else props(back+13);
    for(let row=0;row<13;row++) for(let column=-5;column<=5;column++) {
      const tiled=key==='bench';
      box(room,tiled?(row+column)%3===0?s.graphite:s.rubber:(row+column)%4===0?s.timber:s.oak,
        column*105+(row%2?49:0),floor-.72,row*36-165,104,.98,35.24,tiled?.43:.28);
    }
    for(const x of [-458,458]) box(room,recess,x,105,6,14,505,379,0);
  }

  if(hasWindow) {
    const window=new Group();window.position.set(windowX,windowY,back+1);room.add(window);
    const w0=windowWidth,h0=windowHeight;
    const sealing=mat('#6b5749');
    const weatherGlass=mat('#c1d3d8',{transparent:true,opacity:.13,roughness:.24,metalness:.04,
      depthWrite:false,side:DoubleSide});
    const reflective=mat('#e6e9df',{transparent:true,opacity:.20,roughness:.54,depthWrite:false,side:DoubleSide});
    for(const side of [-1,1]) {
      box(window,recess,side*(w0/2+3.6),0,0,6.3,h0+10,25,1);
      box(window,s.edge,side*(w0/2+10),0,12,9.4,h0+20,7.5,1.45);
      box(window,s.oak,side*(w0/2+8),0,16,2.1,h0+16,1.5,.55);
      box(window,s.timber,0,side*(h0/2+4.8),4,w0+9,7.1,18,1.2);
      box(window,s.edge,0,side*(h0/2+10),12,w0+28,8,6.6,1.0);
      box(window,sealing,side*(w0/2-1.4),0,9,2.45,h0,5.5,.45);
    }
    // The sky sits behind the masonry. Buildings and their rooflines have real parallax.
    mesh(window,new PlaneGeometry(410,241),exterior.sky,1,30,-116).castShadow=false;
    const houses=[[-64,-33,33,32,8],[-28,-44,29,34,0],[5,-52,40,45,5],[43,-59,36,37,-5],[80,-69,47,45,2],[-95,-82,48,42,-5]];
    const walls=[w.plaster('#aaa38d'),w.plaster('#a39080'),w.plaster('#7f8e83')];
    const tiles=[mat('#676f65'),mat('#805f50'),mat('#596262')];
    box(window,mat('#7b8370'),0,-64,-67,299,18,143,.7);
    const lit=mat('#dec497',{emissive:'#c39452',emissiveIntensity:.19});
    for(const [i,[x,z,w1,h1,shift]] of houses.entries()) {
      const y=-57+shift;
      box(window,walls[i%3],x,y+h1/2,z,w1,h1,22,.58);
      const roof=mesh(window,new ConeGeometry(w1*.69,16,4),tiles[i%3],x,y+h1+7.8,z);
      roof.rotation.y=Math.PI/4;
      roof.scale.z=.79;
      box(window,tiles[i%3],x,y+h1+.3,z,w1+3,1.5,24,.25);
      box(window,tiles[(i+1)%3],x+w1*.23,y+h1+11,z-3,5.2,13,5.2,.42);
      for(const c of [-1,1]) {
        box(window,s.edge,x+c*w1*.22,y+h1*.61,z+11.25,6.1,9.5,.65,.25);
        box(window,lit,x+c*w1*.22,y+h1*.61,z+11.65,4.7,8,.28,.17);
        box(window,s.timber,x+c*w1*.22,y+h1*.61,z+11.86,.6,7.6,.3,.1);
        box(window,s.timber,x+c*w1*.22,y+h1*.61-4.8,z+11.92,6.7,.8,1.8,.17);
      }
    }
    const weather=mesh(window,new PlaneGeometry(w0,h0),exterior.precipitation,0,0,9.65);
    weather.castShadow=false;weather.renderOrder=4;
    for(const [row,y] of [-1,1].map((side,i)=>[i,side*h0*.25])) {
      const sashDepth=row?10.3:13.1;
      for(const side of [-1,1]) {
        box(window,s.timber,side*(w0/2-3.3),y,sashDepth,4.4,h0*.5+2,5.2,.85);
        box(window,s.oak,0,y+side*(h0*.25-1.4),sashDepth+1,w0-5,4.4,5.3,.84);
      }
      const glass=box(window,weatherGlass,0,y,sashDepth-1.7,w0-10,h0*.5-6,.37,.15);
      glass.castShadow=false;glass.renderOrder=3;
      const glare=mesh(window,new PlaneGeometry(w0*.33,1.35),reflective,-w0*.23,y+4,sashDepth-.8);
      glare.rotation.z=.43;glare.castShadow=false;glare.renderOrder=5;
      box(window,s.oak,0,y,sashDepth+1.6,3.2,h0*.5-5,4.5,.65);
      for(const side of [-1,1]) box(window,s.brass,side*(w0/2-5.1),y+4,sashDepth+3.1,2.9,5.5,1.3,.39);
    }
    // Two layers of sash meet at a brass catch with working clearances and screw heads.
    box(window,s.brass,5.5,-.8,17.2,12.6,3.6,1.7,.6);
    const catchArm=box(window,s.brass,5.1,1.9,18.7,8.1,1.9,2.5,.84);catchArm.rotation.z=.27;
    for(const x of [.7,10.5]) cylinder(window,s.dark,x,-.8,18.12,.58,.36,12).rotation.x=Math.PI/2;
    box(window,s.oak,0,-h0/2-13,17,w0+31,5.5,31,2.2);
    box(window,s.timber,0,-h0/2-16,21,w0+20,3.2,16,1.1);
    cylinder(window,s.dark,0,h0/2+21,23,1.8,w0+50).rotation.z=Math.PI/2;
    for(const side of [-1,1]) {
      ellipse(window,s.brass,side*(w0/2+26),h0/2+21,23,3.7,2.85,2.84);
      const dx=side*(w0/2+8);
      const curtain=mesh(window,clothSheet(29,36,(u,v)=>{
        const bend=4*Math.sin(Math.PI*v);
        const x=dx+(u-.5)*(23+13*v)+side*bend;
        const y=h0/2+19-v*(h0+32)+3*Math.cos(u*Math.PI*6)*v**7;
        const z=25+3.1*Math.cos(u*Math.PI*8+v*.56)*(1+.17*v);
        return [x,y,z];
      }),patterned);
      curtain.castShadow=false;
      for(let ring=0;ring<5;ring++) {
        const clasp=cylinder(window,s.brass,dx-9+ring*4.7,h0/2+20.2,24,.9,2.1,10);
        clasp.rotation.z=Math.PI/2;
      }
    }
  }

  let lampLight=null;
  if(study) {
    const desk=new Group();furniture.add(desk);
    box(desk,s.oak,0,desktop-4,25,327,8,134,2.6);
    box(desk,s.edge,0,desktop-13,89,315,10,4,1.1);
    for(const x of [-147,147]) for(const z of [-27,79]) {
      box(desk,s.edge,x,(floor+desktop-9)/2,z,12,desktop-9-floor,12,1.1);
      box(desk,s.dark,x,floor+2.4,z,12.9,4.8,12.9,.66);
    }
    box(desk,s.timber,0,floor+34,-27,293,7,6,1.1);
    box(desk,s.edge,109,desktop-24,54,80,24,70,1.55);
    box(desk,s.timber,109,desktop-23,90,77,19,3.7,1.14);
    for(const x of [99,119]) box(desk,s.brass,x,desktop-23,92.2,3,2.9,2.7,.5);
    box(desk,s.brass,109,desktop-22,94,18,1.7,2.4,.75);

    const chair=new Group();chair.position.set(-45,0,key==='studyRear'?122:-29);furniture.add(chair);
    if(key==='studyRear') chair.rotation.y=Math.PI;
    box(chair,s.edge,0,floor+75,0,57,7,49,3);
    box(chair,patterned,0,floor+80,1,51,5.5,44,3);
    for(const x of [-23,23]) for(const z of [-19,19]) box(chair,s.edge,x,floor+35,z,5.7,71,6,.72);
    for(const x of [-23,23]) box(chair,s.edge,x,floor+107,-19,5.4,65,5.7,.81);
    box(chair,s.timber,0,floor+131,-19,50,18,6,1.9);

    const lamp=new Group();lamp.position.set(-130,desktop,-21);furniture.add(lamp);
    cylinder(lamp,s.dark,0,1.9,0,11,3.8);
    cylinder(lamp,s.brass,0,22,0,1.4,41);
    for(const [x,y] of [[0,43],[18,41]]) cylinder(lamp,s.dark,x,y,0,2.8,3.6,16).rotation.x=Math.PI/2;
    box(lamp,s.dark,9,44,0,20,2.3,2.1,.9);
    ellipse(lamp,s.sage,19,41,0,12,6.1,10.4);
    ellipse(lamp,s.ivory,19,39,.1,8.5,2.4,7.3);
    lampLight=w.light(lamp,20,32,3);

    const shelf=new Group();shelf.position.set(-233,20,back+15);room.add(shelf);
    for(const y of [-28,2,33]) box(shelf,s.oak,0,y,11,114,4,38,1.35);
    for(const x of [-54,54]) box(shelf,s.edge,x,3,12,4.7,63,36,1.1);
    const bookColors=[s.sage,s.ceramic,s.cool,s.edge,s.rubber];
    for(let i=0;i<9;i++) {
      const tall=17+i%3*4;
      box(shelf,bookColors[i%5],-45+i*10,-26+tall/2,12,8.1,tall,21,.8).rotation.z=i===7?-.15:0;
      box(shelf,s.pageEdge,-45+i*10,-25+tall/2,22.7,6.5,tall-2,.5,.17);
      box(shelf,s.brass,-45+i*10,-17+tall/2,23.1,3.6,.30,.31,.07);
    }
    for(let i=0;i<4;i++) box(shelf,bookColors[(i+2)%5],-12+3*i,5+2.37*i,12,49-4*i,2.35,22-i,.54);
  } else if(key==='threshold') {
    const arch=new Group();arch.position.set(-193,0,back+12);furniture.add(arch);
    box(room,mat('#8c887a'),-192,-10,-276,230,336,8,0);
    box(room,s.edge,-190,floor-2,-215,137,5,132,1);
    for(const side of [-1,1]) {
      box(arch,s.edge,side*62,-23,-3,8,251,22,1.4);
      box(arch,s.timber,side*66,-21,9,7,253,9,1.15);
      box(arch,s.oak,side*69,-20,14,2.2,252,2,.5);
    }
    box(arch,s.timber,0,105,8,142,10,10,1.35);
    box(arch,s.edge,0,floor+2,7,129,4,28,1.25);
    const door=new Group();door.position.set(-54,0,-1);door.rotation.y=.55;arch.add(door);
    box(door,s.timber,52,-26,0,104,234,6,1.45);
    for(const x of [6,98]) box(door,s.oak,x,-25,3.8,8,232,1.7,.54);
    for(const [y,h] of [[44,67],[-27,54],[-98,49]]) {
      box(door,s.edge,52,y,3.35,78,h,.75,.32);
      box(door,s.oak,52,y,4.13,75,h-3,1.26,.68);
      box(door,s.timber,52,y,5.02,65,h-12,.65,.34);
    }
    box(door,s.brass,95,-23,6.15,8.1,25,1.55,1.2);
    cylinder(door,s.brass,94,-21,8.1,3.06,3,18).rotation.x=Math.PI/2;
    box(door,s.brass,88,-21,10.15,14,2.95,2.65,1.15);
    for(const y of [-33,-13]) cylinder(door,s.dark,95,y,7.21,.62,.37,12).rotation.x=Math.PI/2;
    for(const y of [-100,50]) cylinder(arch,s.brass,-55,y,10,1.62,11,18);

    box(furniture,s.oak,175,-66,16,101,6,51,1.65);
    for(const x of [133,217]) for(const z of [-3,34]) {
      box(furniture,s.edge,x,-109,z,7,73,7,1);
      box(furniture,s.dark,x,-144.5,z,7.5,2.8,7.5,.51);
    }
    box(furniture,s.edge,175,-78,37,86,17,6,1.2);
    box(furniture,s.brass,175,-80,41.3,17,2,2,1);
    box(furniture,s.timber,175,-121,15,83,5,37,.9);
    box(room,patterned,-5,floor+.38,-19,184,1.6,75,1.6);
    for(const z of [-50,11]) box(room,s.pageEdge,-5,floor+1.23,z,169,.22,1.2,.10);
  } else if(key==='bedroom') {
    box(furniture,s.edge,-49,-109,34,276,38,108,2.7);
    for(const x of [-173,78]) for(const z of [-8,77]) {
      box(furniture,s.timber,x,-126,z,11,40,11,1.3);
      box(furniture,s.dark,x,-145,z,11.5,2,11.5,.48);
    }
    box(furniture,s.timber,87,-57,34,9,136,116,2.6);
    for(const z of [-18,85]) box(furniture,s.edge,87,-66,z,13,153,9,1.6);
    box(furniture,s.ivory,-50,-82,35,269,28,103,6.1);
    const blanket=mesh(furniture,clothSheet(25,45,(u,v)=>{
      const x=-190+224*u;
      const z=-20+107*v;
      const fall=Math.max(0,(v-.78)/.22);
      return [x,-63.2+1.5*Math.sin(u*12+v*6)-19*fall**2,z];
    }),patterned);
    blanket.castShadow=true;
    box(furniture,fabric('#ddd8c7'),50,-66,35,56,9,71,3.9);
    box(furniture,s.edge,193,-100,17,58,74,48,1.53);
    box(furniture,s.oak,193,-63.5,17,62,5,51,2);
    for(const y of [-82,-103,-124]) {
      box(furniture,s.timber,193,y,41.4,51,17,3.8,1.05);
      box(furniture,s.brass,193,y+1,44.1,12,1.95,1.7,.77);
    }
    for(const x of [169,216]) for(const z of [1,34]) box(furniture,s.dark,x,-139,z,6,14,6,.78);
  } else if(key==='bench') {
    const pad=fabric('#586368');
    for(const x of [-170,-25]) {
      box(furniture,s.graphite,x,-109,25,14,71,11,1.55);
      box(furniture,s.dark,x,-142,25,33,6,69,2);
      cylinder(furniture,s.cool,x,-105,32,2.4,1.7,12).rotation.x=Math.PI/2;
    }
    box(furniture,s.graphite,-99,-92,11,163,11,17,1.35);
    box(furniture,pad,-85,-80,10,139,10,43,4);
    box(furniture,s.ink,-85,-83.2,31,131,1.3,1.2,.4);
    const backrest=box(furniture,pad,-175,-63,10,49,10,43,4);
    backrest.rotation.z=-.51;
    box(room,s.graphite,185,-54,back+31,105,13,24,1.8);
    for(const x of [136,232]) box(room,s.dark,x,-96,back+33,6,89,22,1.0);
    for(let i=0;i<4;i++) {
      const x=149+i*24;
      const handle=cylinder(room,s.cool,x,-43,back+30,1.7,22,12);handle.rotation.z=Math.PI/2;
      for(const side of [-1,1]) cylinder(room,s.rubber,x+side*9,-43,back+30,7,5.5,7).rotation.z=Math.PI/2;
    }
  } else if(key==='tabletop') {
    box(furniture,s.oak,0,-7,6,610,14,390,3.2);
    box(furniture,s.edge,0,-14,201,602,3,4,1);
  }
  room.traverse(object=>{if(object.isMesh) object.castShadow=false;});
  return {room,furniture,lampLight};
}
