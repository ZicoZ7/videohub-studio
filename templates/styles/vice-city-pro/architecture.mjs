import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {attachFinish,tileSurface} from './materials.mjs';

const ivory=0xf0d9b2, cream=0xe8bfa0, mint=0x6ba59c, fadedMint=0x548d83, plum=0x513b59, ink=0x2e2e49;
const brass=0xd4a063, clay=0xc67768, seaGlass=0x407483, iron=0x67717b, wood=0xb58a68;
function kit(parent,surfaces){
  const materials=new Map(),geometries=new Map();
  function mat(color,kind,glow){
    const key=[color,kind,glow].join('|');
    if(!materials.has(key)){
      const m=new T.MeshStandardMaterial({color,
        emissive:glow?color:0,emissiveIntensity:glow||0});
      attachFinish(m,surfaces,kind);
      m.userData.proFinish=true;
      materials.set(key,m);
    }
    return materials.get(key);
  }
  function mesh(make,key,x,y,z,c,k,glow=0){
    const id=key+'|'+k;
    let geo=geometries.get(id);
    if(!geo){geo=make();tileSurface(geo,k);geometries.set(id,geo);}
    const m=new T.Mesh(geo,mat(c,k,glow));m.position.set(x,y,z);
    m.castShadow=!glow;m.receiveShadow=!glow;
    parent.add(m);return m;
  }
  function box(x,y,z,w,h,d,c,k='paint',r=.018,glow=0){
    return mesh(()=>r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w*.25,h*.25,d*.25)):new T.BoxGeometry(w,h,d),
      [w,h,d,r].join('|'),x,y,z,c,k,glow);
  }
  function tube(x,y,z,r,h,c,k='metal',r2=r,sides=28){
    return mesh(()=>new T.CylinderGeometry(r,r2,h,sides),['cyl',r,h,r2,sides].join('|'),x,y,z,c,k);
  }
  function ring(x,y,z,r,thick,c,k='metal',glow=0){
    return mesh(()=>new T.TorusGeometry(r,thick,8,40),['ring',r,thick].join('|'),x,y,z,c,k,glow);
  }
  function line(points,r,c,k='rubber'){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const object=new T.Mesh(new T.TubeGeometry(path,36,r,8,false),mat(c,k));parent.add(object);
    object.castShadow=object.receiveShadow=true;return object;
  }
  function point(x,y,z,c,power,range){
    const light=new T.PointLight(c,power,range,2);
    light.position.set(x,y,z);parent.add(light);
  }
  function leaf(x,y,z,angle,length,width,color){
    const g=new T.BufferGeometry(),positions=[],uv=[],indices=[];
    const along=[Math.cos(angle),Math.sin(angle)],perp=[-along[1],along[0]];
    for(let i=0;i<=16;i++){
      const t=i/16,w=Math.sin(t*Math.PI)**.72*width;
      for(let j=0;j<5;j++){
        const side=(j-2)/2, bend=(t*.34+t*t*.29)*length;
        positions.push(x+along[0]*bend+perp[0]*w*side,
          y+length*(.83*t-.43*t*t)-w*.34*Math.abs(side)+.009*Math.sin(13*t+3*side)*t,
          z+along[1]*bend+perp[1]*w*side);
        uv.push(j/4,t);
        if(i&&j){const p=i*5+j;indices.push(p-6,p-5,p,p-6,p,p-1);}
      }
    }
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    const m=mat(color,'vinyl',0).clone();m.side=T.DoubleSide;m.roughness=.66;
    const foliage=new T.Mesh(g,m);foliage.castShadow=foliage.receiveShadow=true;parent.add(foliage);
    line([[x,y+.001,z],[x+along[0]*length*.09,y+length*.183,z+along[1]*length*.09],
      [x+along[0]*length*.248,y+length*.352,z+along[1]*length*.248],
      [x+along[0]*length*.47,y+length*.399,z+along[1]*length*.47]],.0038,0x749771,'vinyl');
  }
  return {box,tube,ring,line,point,leaf,group(fn,x,y,z,yaw=0){
    const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=yaw;return fn(kit(g,surfaces));
  }};
}
export function bevelPropBoxes(root){
  root.traverse(object=>{
    if(!object.userData.bevelCandidate)return;
    const {width:w,height:h,depth:d}=object.geometry.parameters;
    const r=Math.min(.085,w*.088,h*.124,d*.15);
    if(r<.009)return;
    const kind=object.material.map?.name?.replace('Vice City Pro ','')??'paint';
    object.geometry.dispose();
    object.geometry=new RoundedBoxGeometry(w,h,d,2,r);
    tileSurface(object.geometry,kind);
    // Drop the old hard-corner wire; the new edge should read through light.
    for(const wire of [...object.children].filter(child=>child.isLineSegments)){
      wire.geometry.dispose();wire.removeFromParent();
      // The shared line material is left on other fixtures in this set.
    }
  });
}
function window(g,x,y,z,w,h,{color=mint,blind=false,light=false}={}){
  const sill=0.13, rim=.085;
  g.box(x,y,z,w+.19,h+.19,.165,plum,'metal');
  g.box(x,y,z+.09,w,h,.042,light?0xb96d55:seaGlass,'glass',.008,light?.22:0);
  for(const s of [-1,1]){
    g.box(x+s*w*.49,y,z+.15,rim,h+.055,.095,color,'enamel');
    g.box(x,y+s*h*.485,z+.15,w+.045,rim,.11,color,'enamel');
  }
  g.box(x,y-h*.51,z+.184,w+.26,sill,.35,ivory,'concrete');
  g.box(x,y,z+.154,.062,h,.075,color,'enamel');
  if(blind){
    for(let i=1;i<8;i++)g.box(x,y-h*.5+i*h/8,z+.122,w*.91,.036,.074,0xa8a7a0,'enamel',.004).rotation.x=-.241;
    g.box(x+w*.32,y,z+.167,.009,h*.82,.016,ivory,'fabric',.002);
  }else{
    g.box(x,y+h*.15,z+.157,w,.057,.079,color,'enamel');
    for(const dx of [-.12,.12])g.box(x+dx,y+.056,z+.205,.041,.137,.072,brass,'metal',.008);
  }
}
function stoop(g,x,z,w,c){
  g.box(x,.083,z,w,.166,.39,c,'concrete',.025);
  g.box(x,.043,z+.27,w+.16,.086,.21,cream,'concrete');
  for(const dx of [-.31,0,.31])g.box(x+dx*w,.168,z,.013,.005,.372,plum,'rubber',0);
}
function bolts(g,positions,z,r=.019){
  for(const [x,y] of positions){
    g.tube(x,y,z,r,.024,brass,'metal',r,8).rotation.x=Math.PI/2;
    g.box(x,y,z+.013,r*1.1,.005,.004,ink,'metal',0).rotation.z=x>.02?.35:-.65;
  }
}
function conduit(g,x,y,z,h){
  g.line([[x,y,z],[x,y+h*.6,z],[x,y+h*.91,z],[x+.095,y+h,z]],.021,iron,'metal');
  for(const loc of [.14,.52,.81])g.box(x,y+h*loc,z,.083,.038,.069,plum,'enamel',.006);
}
function pallet(g,x,y,z,width=.84){
  for(let i=0;i<5;i++)g.box(x+(i-2)*width*.21,y+.055,z,width*.188,.064,.57,wood,'wood');
  for(const side of [-1,1])g.box(x,y+.021,z+side*.23,width,.041,.126,0x8f6758,'wood');
}
function can(g,x,y,z,color){
  g.tube(x,y+.12,z,.078,.232,color,'enamel');
  g.tube(x,y+.071,z+.0001,.080,.089,ivory,'paper');
  for(const dy of [.014,.235])g.tube(x,y+dy,z,.085,.020,iron,'metal');
  g.ring(x,y+.118,z,.112,.009,iron).rotation.y=.6;
}
function lamp(g,x,y,z,color,emissive,power){
  g.box(x,y+.032,z,.273,.064,.235,ink,'metal');
  g.line([[x,y+.066,z],[x-.08,y+.44,z-.018],[x+.072,y+.73,z],[x+.19,y+.64,z+.16]],.027,ink,'enamel');
  const shade=g.tube(x+.188,y+.600,z+.162,.075,.15,color,'enamel',.136);
  shade.rotation.x=-.26;
  g.tube(x+.190,y+.517,z+.181,.104,.024,emissive,'glass');
  g.point(x+.19,y+.491,z+.19,emissive,power,2.4);
}
const caseProp=(g,c,label)=>{
  g.box(0,.135,0,.53,.267,.32,c,'fabric',.036);
  g.box(0,.234,0,.545,.028,.341,plum,'rubber');
  g.box(0,.282,0,.545,.077,.336,c,'vinyl',.028);
  for(const dx of [-.20,.20]){
    g.box(dx,.212,.179,.045,.083,.023,0xc4a179,'metal');
    g.box(dx,.101,.170,.040,.156,.025,0x5d5266,'vinyl',.006);
  }
  g.line([[-.10,.323,0],[-.058,.39,0],[.058,.39,0],[.10,.323,0]],.016,0x4c3a48,'rubber');
  g.box(-.081,.131,.166,.172,.064,.010,label,'paper');
  for(let i=0;i<3;i++)g.box(-.08,.144-i*.013,.172,.117-i*.023,.004,.002,0xc18d69,'paper',0);
  bolts(g,[[-.20,.215],[.20,.215]],.19,.012);
};
function letterBoard(g,x,y,z,text,c=plum,white=ivory,width=2.9){
  g.box(x,y,z,width,.44,.15,c,'enamel',.045);
  g.box(x,y,z+.081,width-.13,.335,.028,white,'enamel',.018);
  // Original set signage, not a screen caption. Fine ticks are physical lettering.
  const canvas=Object.assign(document.createElement('canvas'),{width:1024,height:192});
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,1024,192);
  ctx.fillStyle='#563d56';ctx.font='bold 89px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(text,512,98,922);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
  return texture;
}
function label(g,parent,x,y,z,text,c,width){
  const texture=letterBoard(g,x,y,z,text,c,ivory,width);
  const mat=new T.MeshStandardMaterial({map:texture,alphaTest:.18,transparent:false,roughness:.53});
  const plane=new T.Mesh(new T.PlaneGeometry(width-.20,.31),mat);
  plane.position.set(x,y,z+.1005);parent.add(plane);
}
export function deepenLocation(id,parent,surfaces,mode) {
  if(!['marina','photoLab','signShop','garage'].includes(id))return;
  const g=kit(parent,surfaces),night=mode==='night';
  if(id==='marina'){
    label(g,parent,2.9,3.48,-1.328,'WAVECREST',fadedMint,2.55);
    window(g,1.17,2.27,-1.477,1.12,.76,{color:fadedMint,blind:true,light:night});
    g.box(2.64,.115,-1.48,4.14,.22,.15,ivory,'concrete');
    for(const x of [1.0,4.53]){
      g.box(x,1.93,-1.56,.15,3.78,.22,fadedMint,'enamel');
      conduit(g,x+.12,.26,-1.44,2.25);
    }
    for(const y of [3.75,3.88,3.98])g.box(2.64,y,-1.46,4.56,.041,.14,ivory,'enamel');
    for(let i=0;i<17;i++)for(const x of [-3.34,3.35])g.tube(x,.007,4-i*.49,.022,.012,iron,'metal',.022,10);
    g.group(c=>{pallet(c,0,0,0);caseProp(c,0x647b87,ivory);},-2.01,.08,1.50,.23);
    g.group(c=>caseProp(c,0xa86e64,cream),-2.31,.13,-1.05,-.09);
    for(let i=0;i<5;i++)g.ring(-1.42,.018+i*.025,1.97,.28-i*.023,.021,0xb38964,'fabric').rotation.x=Math.PI/2;
    g.line([[-1.59,.03,2.15],[-1.83,.035,2.26],[-1.91,.034,2.09],[-1.71,.025,1.96]],.025,wood,'fabric');
    for(let i=0;i<4;i++){
      const bx=-8.4-i*1.07;g.tube(bx,.06,-2.6-i*1.63,.17,1.95,wood,'wood',.213);
      g.tube(bx,1.037,-2.6-i*1.63,.185,.075,0x967d6c,'enamel');
    }
    // Original deep mint seawall with alternating banding, behind the moored boat.
    for(let i=0;i<10;i++){
      const t=i%3;g.box(-15.7+i*2.6,.49,-13-(t*.13),2.48,1.54,.36,0x79a3a6,'concrete',.035);
    }
  }
  if(id==='photoLab'){
    label(g,parent,0,3.51,-3.228,'SOLANA PHOTO LAB',plum,4.32);
    window(g,1.86,2.19,-3.205,3.82,1.51,{color:0x9a6a71,light:true});
    for(const x of [.58,1.87,3.19])g.box(x,2.19,-2.972,.035,1.44,.042,plum,'enamel');
    for(let i=0;i<4;i++)g.box(.49+i*.91,1.834,-2.962,.58,.45,.012,[0xb78f77,0xc08b89,0x92a9a2,0x808aab][i],'paper',.003);
    for(const x of [-4.88,4.73]){
      g.box(x,1.62,-2.47,.21,3.24,2.31,x<0?0xac777a:0x9d6f78,'stucco',.035);
      for(const y of [.24,.42,2.91])g.box(x,y,-2.42,.254,.073,2.39,plum,'enamel');
    }
    g.box(-2.90,.075,-3.21,1.77,.146,.21,ivory,'concrete');
    g.box(-3.05,1.15,-2.01,1.15,.081,.47,wood,'wood');
    g.box(-3.05,.035,-2.01,1.12,.065,.39,wood,'wood');
    for(let i=0;i<5;i++)g.box(-3.49+i*.18,.88,-1.92,.124,.439,.29,[plum,ink,0x627d89,0xa97570,clay][i],'fabric');
    for(let i=0;i<3;i++)g.box(-3.49+i*.18,1.03,-1.768,.09,.042,.01,ivory,'paper',.002);
    g.box(.31,.952,-1.107,3.54,.071,.075,brass,'metal');
    for(const x of [-1.29,1.94])g.box(x,.509,-1.10,.092,.816,.072,plum,'enamel');
    g.box(-.39,1.072,-1.28,.51,.018,.31,0x935d62,'paper',.007);
    for(let i=0;i<4;i++)g.box(-.57+i*.11,1.087,-1.25,.061,.01,.176,ivory,'paper',0);
    lamp(g,-1.07,1.05,-1.54,0x9f646b,0xff987b,9);
    g.group(c=>caseProp(c,0x594d75,0xd3ac83),2.65,.05,1.18,.21);
    g.point(1.85,2.35,-2.36,0xff9d82,night?24:12,5.0);
  }
  if(id==='signShop'){
    label(g,parent,-1.33,3.65,-3.073,'MARIBEL SIGNS',fadedMint,4.42);
    window(g,-1.94,2.35,-2.98,3.91,.84,{color:fadedMint,blind:true});
    stoop(g,2.38,-3.02,1.74,ivory);
    for(const x of [-3.83,3.42]){
      g.box(x,1.94,-3.16,.135,3.86,.22,fadedMint,'enamel');
      conduit(g,x+.19,.24,-3.06,2.20);
    }
    // A striped, sloping canvas canopy frames the upper shot without entering the walk lane.
    for(let i=0;i<16;i++){
      const x=-3.22+i*.237,c=i%2?0xe5c29c:0xa95d73;
      const slope=g.box(x,3.02,-2.54,.241,.047,1.13,c,'fabric',.017);slope.rotation.x=.231;
      g.box(x,2.861,-1.987,.238,.129,.046,c,'fabric',.016);
    }
    g.box(-1.44,2.821,-1.96,3.75,.025,.039,plum,'enamel');
    for(const x of [-3.2,.3])g.line([[x,3.11,-3.06],[x,2.90,-2.08],[x,2.84,-1.99]],.028,iron,'metal');
    for(const x of [-2.8,-.46]) g.box(x,.62,-.22,.098,1.08,.097,wood,'wood');
    g.box(-1.62,1.128,-.237,2.84,.087,.081,wood,'wood');
    g.box(-1.62,.445,-.325,2.27,.09,.191,fadedMint,'enamel');
    for(const x of [-2.63,-2.40,-2.18])can(g,x,1.15,-.19,[mint,clay,brass][Math.floor((x+2.64)*4.5)%3]??mint);
    lamp(g,-2.62,1.15,-.92,mint,0xffdb9e,5.8);
    g.group(c=>{pallet(c,0,0,0,.72);caseProp(c,0x98657c,ivory);},-2.70,.043,1.07,-.27);
  }
  if(id==='garage'){
    // Deco parking parapet: real stone coping, paint seams and tire-rub strip.
    for(const y of [.22,.33,.87,1.096])
      g.box(-.27,y,-3.57,14.19,y>1?.082:.041,.26,y>1?ivory:y>.5?brass:ink,y>1?'concrete':'enamel');
    for(let i=-3;i<=3;i++){
      const x=i*1.73;g.box(x,.52,-3.51,.15,1.06,.29,plum,'stucco',.022);
      g.box(x,.98,-3.345,.195,.1,.19,ivory,'concrete');
    }
    const lineColor=night?0x65c9cb:0x619f9c;
    g.box(-1.65,1.15,-3.45,9.4,.024,.048,lineColor,'glass',.01,night?1.28:0);
    g.box(3.25,1.16,-3.45,1.20,.072,.073,clay,'enamel');
    g.box(3.98,.061,1.24,.47,.103,1.17,cream,'concrete',.04);
    for(const z of [.86,1.25,1.67]) g.box(3.98,.116,z,.455,.014,.078,0x8c6b79,'rubber',.008);
    g.tube(3.83,1.94,-7.28,.63,1.48,0x867489,'metal');
    g.tube(3.83,2.76,-7.28,.38,.20,plum,'enamel',.69);
    for(let i=0;i<7;i++)g.ring(3.83,1.30+i*.196,-7.28,.638,.019,iron).rotation.x=Math.PI/2;
    for(const dx of [-.42,.42])for(const dz of [-.43,.43])
      g.line([[3.83+dx*1.18,1.32,-7.28+dz*1.18],[3.83+dx,1.1,-7.28+dz],[3.83+dx*1.28,.09,-7.28+dz*1.15]],.054,plum,'metal');
    for(const [i,x] of [-7.9,-5.6,-2.95,.3,2.8,5.7,8.2].entries()){
      const h=2.6+(i*17%6)*.61,z=-15.8-(i%3)*1.4;
      g.box(x,h*.5,z,1.71,h,1.35,0x535671+i*0x020103,'stucco');
      g.box(x,h-.125,z+.69,1.76,.16,.094,0x826783,'enamel');
      for(let row=.72;row<h-.38;row+=.61)for(const dx of [-.44,0,.44]){
        const warm=Math.floor(row*10+i*3+dx*12)%4!==0;
        g.box(x+dx,row,z+.685,.137,.19,.029,warm?0xd9a27e:0x46516d,'glass',.003,night&&warm?.46:0);
      }
    }
    g.group(c=>caseProp(c,0x536f85,ivory),-1.21,.01,1.64,.44);
    if(night)g.point(2.5,1.9,-2.95,0xec91c1,17,6);
  }
}

export const remodeledProps={
  planter(g){
    const dirt=0x544139;
    g.tube(0,.263,0,.322,.495,clay,'terra',.264,38);
    g.tube(0,.493,0,.341,.085,0xd89b78,'terra',.331,38);
    g.tube(0,.535,0,.293,.024,dirt,'concrete',.293,38);
    for(let i=0;i<9;i++){
      const angle=i*2.39996,r=.073+(i%4)*.042,high=.72+(i%4)*.108;
      const x=Math.cos(angle)*r,z=Math.sin(angle)*r;
      g.line([[0,.54,0],[x*.37,high-.10,z*.37],[x,high,z]],.0098,0x546b50,'rubber');
      g.leaf(x,high,z,angle,.30+(i%4)*.053,.061+(i%3)*.023,
        [0x42735b,0x7aa069,0x59886c,0x317864][i%4]);
    }
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12;const flute=g.box(Math.cos(a)*.292,.256,Math.sin(a)*.292,.012,.46,.014,0xc18271,'terra',.004);
      flute.rotation.y=-a;flute.rotation.z=-Math.cos(a)*.12;flute.rotation.x=Math.sin(a)*.12;
    }
  },
  car(g){
    const body=0x659e95, dark=0x405b68, chrome=0xadaba2, glass=0x4d7181;
    g.box(0,.42,0,2.53,.38,1.146,body,'enamel',.10);
    g.box(.035,.60,0,2.49,.194,1.136,body,'enamel',.078);
    g.box(.72,.706,0,.96,.08,1.068,body,'enamel',.027);
    g.box(-.91,.697,0,.58,.077,1.058,body,'enamel',.023);
    g.box(-.219,.874,0,1.158,.344,.858,dark,'enamel',.048);
    g.box(-.239,1.071,0,1.084,.099,.886,body,'enamel',.044);
    for(const sign of [-1,1]){
      const z=sign*.44;
      for(const [x,w] of [[-.48,.387],[.025,.434]])g.box(x,.898,z,w,.228,.028,glass,'glass',.012).rotation.x=sign*.11;
      g.box(-.218,.889,z,.062,.285,.074,body,'enamel',.009);
      g.box(-.22,.604,sign*.575,.027,.164,.022,dark,'metal',.005);
      for(const x of [-.17,.29])g.box(x,.66,sign*.584,.104,.026,.044,chrome,'metal',.008);
      g.box(.26,.76,sign*.571,.141,.083,.162,body,'enamel',.030);
      g.box(.279,.76,sign*.638,.103,.051,.021,chrome,'glass');
      g.box(0,.494,sign*.563,2.434,.028,.05,chrome,'metal',.007);
      g.box(0,.382,sign*.569,2.44,.028,.046,dark,'rubber',.008);
    }
    for(const dx of [-.79,.78])for(const dz of [-.56,.56]){
      const sign=Math.sign(dz),tire=g.tube(dx,.265,dz,.261,.151,ink,'rubber',.261,36);tire.rotation.x=Math.PI/2;
      const hub=g.tube(dx,.265,dz+sign*.083,.155,.026,chrome,'metal');hub.rotation.x=Math.PI/2;
      g.ring(dx,.265,dz+sign*.099,.126,.013,0x605369,'metal');
      for(let i=0;i<7;i++){
        const ang=i*Math.PI*2/7;
        g.box(dx+Math.cos(ang)*.07,.265+Math.sin(ang)*.07,dz+sign*.11,.058,.013,.012,ink,'metal',.004).rotation.z=ang;
      }
      g.ring(dx,.265,dz+sign*.092,.20,.008,0xd8bf9c,'rubber');
    }
    for(const side of [-1,1]){
      const x=side*1.26;
      g.box(x,.382,0,.104,.087,1.13,chrome,'metal',.023);
      g.box(x+side*.012,.529,0,.058,.134,.808,ink,'enamel',.02);
      for(let i=0;i<8;i++)g.box(x+side*.047,.48+i*.013,0,.02,.005,.41,chrome,'metal',.001);
      for(const z of [-.39,.39])g.box(x+side*.033,.560,z,.06,.11,.163,side===1?ivory:clay,'glass',.014,.25);
      g.box(x+side*.048,.406,0,.021,.077,.195,cream,'enamel',.009);
    }
    g.box(.366,.887,0,.035,.228,.781,glass,'glass',.018).rotation.z=-.28;
    g.box(-.801,.889,0,.051,.222,.787,glass,'glass',.018).rotation.z=.39;
  },
  reel(g){
    for(const y of [.077,.53]){
      g.tube(0,y,0,.475,.108,wood,'wood');
      g.tube(0,y+.058,0,.468,.018,0xd2a885,'wood');
      g.ring(0,y+.068,0,.429,.013,0x80635d,'wood').rotation.x=Math.PI/2;
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;g.tube(Math.cos(a)*.368,y+.069,Math.sin(a)*.368,.022,.019,iron,'metal',.022,8);
      }
    }
    g.tube(0,.29,0,.272,.391,0x735d6c,'wood');
    for(let i=0;i<13;i++) g.ring(0,.147+i*.025,0,.291+(i%3)*.007,.014,0x584c6c,'rubber').rotation.x=Math.PI/2;
    g.tube(0,.594,0,.064,.016,iron,'metal');
    g.line([[.29,.26,.06],[.41,.156,.065],[.52,.07,.12],[.53,.024,.24],[.70,.026,.27]],.015,ink,'rubber');
    g.box(.704,.029,.268,.075,.045,.041,brass,'metal');
  },
  cassette(g){
    g.box(0,.021,0,.308,.042,.196,plum,'enamel',.01);
    g.box(0,.043,0,.275,.014,.14,cream,'paper',.005);
    for(const x of [-.06,.06]){
      g.ring(x,.052,0,.030,.008,iron,'metal').rotation.x=-Math.PI/2;
      g.tube(x,.051,0,.022,.005,ink,'rubber');
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;g.box(x+Math.cos(a)*.011,.054,Math.sin(a)*.011,.006,.004,.006,ivory,'enamel',.001);
      }
    }
    g.box(0,.052,.071,.128,.009,.034,ink,'enamel',.004);
    for(const x of [-.128,.128])for(const z of [-.072,.072])g.tube(x,.043,z,.0075,.008,brass,'metal',.0075,8);
  },
  stool(g){
    g.tube(0,.04,0,.252,.08,ink,'rubber');
    g.tube(0,.10,0,.229,.047,iron,'metal',.249);
    g.tube(0,.32,0,.055,.48,iron,'metal');
    g.ring(0,.281,0,.157,.021,iron,'metal').rotation.x=Math.PI/2;
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3;g.line([[0,.265,0],[Math.cos(a)*.065,.271,Math.sin(a)*.065],[Math.cos(a)*.151,.281,Math.sin(a)*.151]],.015,iron,'metal');
    }
    g.tube(0,.61,0,.255,.074,plum,'enamel',.225);
    g.tube(0,.657,0,.268,.079,clay,'vinyl');
    g.ring(0,.622,0,.268,.009,cream,'fabric').rotation.x=Math.PI/2;
    g.tube(0,.698,0,.256,.019,clay,'vinyl',.266);
  },
  equipmentCase(g){caseProp(g,0x638986,ivory);},
};
export function placeRemodeledProp(id,root,surfaces,x,z){
  if(!Object.hasOwn(remodeledProps,id))return false;
  kit(root,surfaces).group(remodeledProps[id],x,0,z);
  return true;
}
export function remodelProp(id,root,surfaces){
  if(!Object.hasOwn(remodeledProps,id))return false;
  remodeledProps[id](kit(root,surfaces));
  return true;
}

