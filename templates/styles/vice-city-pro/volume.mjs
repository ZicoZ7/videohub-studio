// Vice City Pro art fork of the Wojak Pro volumetric rig. Existing style stays independent.
import {
  Box3, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, Float32BufferAttribute, Group,
  Matrix4, Mesh, OrthographicCamera, Scene, SphereGeometry,
  SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {drawPerson} from '../wojak/art.mjs';
import {pen} from '../wojak/ink.mjs';
import {characterMaterial} from '../wojak-pro/finish.mjs';
import {makeAnimal} from '../wojak-pro/animal-rig.mjs';
import {gaitRates,sampleGait,solveKnee} from '../wojak-pro/gait.mjs';
import {faceEffects} from '../wojak-pro/face-effects.mjs';
import {makeViceAnimal} from './animal.mjs';
import {bodyBuilds,heightScales} from '../vice-city/cast.mjs';

const ink='#242039';
const shade=(color,factor)=>new Color(color).multiplyScalar(factor).getStyle();
const sectionCount=96;

function canvas(width,height) {
  return Object.assign(document.createElement('canvas'),{width,height});
}

function add(group,geometry,color,x=0,y=0,z=0,drawing,finish) {
  const mesh=new Mesh(geometry,characterMaterial(color,drawing,finish));
  // Keep the facial marks and broad shading; soften only Vice City Pro skin grain.
  if(finish==='skin') mesh.material.uniforms.skinMicroDetail.value=.72;
  mesh.position.set(x,y,z);
  group.add(mesh);
  return mesh;
}

function oval(group,color,x,y,z,w,h,d,finish) {
  const geometry=new SphereGeometry(1,32,24);
  geometry.scale(w,h,d);
  return add(group,geometry,color,x,y,z,undefined,finish);
}

function roundedBox(group,color,x,y,z,w,h,d,radius,finish) {
  return add(group,new RoundedBoxGeometry(w,h,d,2,radius),color,x,y,z,undefined,finish);
}

function net(rows,sections,sample,closed=true) {
  const positions=[], uvs=[], indices=[];
  for(let row=0;row<rows;row++) for(let col=0;col<=sections;col++) {
    const {x,y,z,u,v}=sample(row,col/sections*2*Math.PI);
    positions.push(x,y,z);
    uvs.push(u??0,v??0);
  }
  const stride=sections+1;
  for(let row=0;row<rows-1;row++) for(let col=0;col<sections;col++) {
    const a=row*stride+col,b=a+stride;
    indices.push(a,a+1,b,b,a+1,b+1);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const normals=geometry.attributes.normal;
  for(let row=0;closed&&row<rows;row++) {
    const first=row*stride,last=first+sections;
    const normal=new Vector3().fromBufferAttribute(normals,first)
      .add(new Vector3().fromBufferAttribute(normals,last)).normalize();
    normals.setXYZ(first,normal.x,normal.y,normal.z);
    normals.setXYZ(last,normal.x,normal.y,normal.z);
  }
  return geometry;
}

function tube(group, points, radii, color, finish, rows=25, sections=24, start=0, end=1) {
  const curve=Array.isArray(points)?new CatmullRomCurve3(points,false,'centripetal'):points;
  const frame=curve.computeFrenetFrames(96,false);
  const geometry=net(rows,sections,(row,angle)=>{
    const alongRow=row/(rows-1);
    const t=start+(end-start)*alongRow;
    const center=curve.getPointAt(t);
    let radius;
    if(typeof radii==='function') radius=radii(alongRow);
    else {
      const along=alongRow*(radii.length-1);
      const i=Math.min(radii.length-2,Math.floor(along));
      radius=radii[i]+(radii[i+1]-radii[i])*(along-i);
    }
    const ring=Math.round(t*96);
    center.addScaledVector(frame.normals[ring],-Math.sin(angle)*radius);
    center.addScaledVector(frame.binormals[ring],Math.cos(angle)*radius*.91);
    return center;
  });
  return add(group,geometry,color,0,0,0,undefined,finish);
}

const fingerLengths=[8.8,10,9.3,7.2];

function buildHand(model,wrist,axis,side,shape,scale,skin) {
  const hand=new Group();
  hand.name=side<0?'left-hand':'right-hand';
  hand.position.copy(wrist);
  hand.scale.setScalar(scale);
  const palmNormal=new Vector3(0,0,1).addScaledVector(axis,-axis.z);
  if (palmNormal.lengthSq()<.04) palmNormal.set(0,1,0).addScaledVector(axis,-axis.y);
  palmNormal.normalize();
  const across=new Vector3().crossVectors(axis,palmNormal).normalize();
  hand.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(across,axis,palmNormal));
  model.add(hand);

  oval(hand,skin,0,3.7,0,4.75,5.4,2.4,'skin');
  oval(hand,shade(skin,.83),-side*1.8,3.8,1.35,2.6,3.35,1.18,'skin');
  const open=shape==='open', point=shape==='point', holding=['grip','fist','lap'].includes(shape);
  for(let finger=0;finger<4;finger++) {
    const offset=(finger-1.5)*2.25*side;
    const length=fingerLengths[finger];
    const extension=open||(point&&finger===0)?1:(holding||point ? .28 : .60);
    const curl=(1-extension)*length;
    const fan=open?(finger-1.5)*.69*side:0;
    const knuckle=[offset,6.6,-.18];
    const mid=[offset+fan*.54,6.6+length*(.28+extension*.28),curl*.45];
    const tip=[offset+fan,7.1+length*extension,curl*.80];
    const thickness=finger===3?1.02:1.19;
    tube(hand,[knuckle,mid,tip].map(([x,y,z])=>new Vector3(x,y,z)),[thickness,thickness*.89,.65],skin,'skin',13,12);
    oval(hand,skin,...tip,.77,1.08,.73,'skin');
    if (extension>.5) oval(hand,shade(skin,1.18),tip[0],tip[1]-.9,tip[2]-.57,.55,.83,.18,'skin');
  }
  const thumbMid=new Vector3(-side*(open?6.8:5.2),4.3,open?.8:2.45);
  const thumbTip=new Vector3(-side*(open?8.4:3.8),open?7.45:6.3,open?1.3:4.1);
  tube(hand,[new Vector3(-side*3.25,2.35,.55),thumbMid,thumbTip],[1.65,1.48,.98],skin,'skin',14,14);
  oval(hand,skin,thumbTip.x,thumbTip.y,thumbTip.z,1.08,1.43,.95,'skin');
  return hand;
}

function shoeLast(profiles,bottom) {
  const rows=smoothProfiles(profiles);
  return net(rows.length,48,(index,angle)=>{
    const [z,rise,wide,shift=0]=rows[index];
    const x=shift-Math.sin(angle)*wide;
    const y=bottom+rise*Math.max(0,.35+.65*Math.cos(angle));
    return {x,y,z};
  });
}

const skulls={
  long:[36,29,24], narrow:[32,28,22], broad:[42,34,31], square:[39,32,33],
  round:[43,33,30], pear:[36,34,34], angular:[40,31,28], oval:[39,33,28],
  chin:[38,30,25], soft:[41,32,27], heart:[39,31,23],
};

function smoothProfiles(profiles) {
  const rows=[];
  for(let i=0;i<profiles.length-1;i++) {
    const a=profiles[i], b=profiles[i+1];
    const previous=profiles[i-1]??a, next=profiles[i+2]??b;
    const segments=Math.ceil(Math.abs(b[0]-a[0])/2.8);
    for(let step=0;step<segments;step++) {
      const t=step/segments, t2=t*t, t3=t2*t;
      const row=[a[0]+(b[0]-a[0])*t];
      for(let k=1;k<=3;k++) {
        const first=a[k]??0, last=b[k]??0;
        const before=previous[k]??0, after=next[k]??0;
        const span=b[0]-a[0];
        const m0=(last-before)*span/(b[0]-previous[0]);
        const m1=(after-first)*span/(next[0]-a[0]);
        const value=(2*t3-3*t2+1)*first+(t3-2*t2+t)*m0+(-2*t3+3*t2)*last+(t3-t2)*m1;
        row.push(k===3?value:Math.max(0,value));
      }
      rows.push(row);
    }
  }
  rows.push(profiles.at(-1));
  return rows;
}

function profileAt(rows,y) {
  const index=rows.findIndex(row=>row[0]>=y);
  if(index<=0) return null;
  const a=rows[index-1],b=rows[index];
  const t=(y-a[0])/(b[0]-a[0]);
  const center=(a[3]??0)*(1-t)+(b[3]??0)*t;
  return {wide:a[1]+(b[1]-a[1])*t,depth:a[2]+(b[2]-a[2])*t,center};
}

function rings(profiles,detailBottom,detailHeight,form={}) {
  const rows=smoothProfiles(profiles);
  return net(rows.length,sectionCount,(index,angle)=>{
    const [y,rx,rz,center=0]=rows[index];
    const roundness=form.roundness??1;
    const sin=Math.sin(angle), cos=Math.cos(angle);
    const x=Math.sign(sin)*Math.abs(sin)**roundness*rx;
    const folds=(form.cloth??0)*Math.sin(angle*3+.095*y)*Math.sin((y-profiles[0][0])/(profiles.at(-1)[0]-profiles[0][0])*Math.PI)**2;
    let z=center+Math.sign(cos)*Math.abs(cos)**roundness*(rz+folds);
    if(form.face&&cos>.15) {
      const soft=(a,b)=>Math.exp(-a*a-b*b);
      const nose=5.2*soft(x/5.3,(y-202)/5.7)+2.4*soft(x/3.8,(y-212)/8.7);
      const cheeks=1.95*soft((Math.abs(x)-20)/9.4,(y-199)/10.8);
      z+=(nose+cheeks)*Math.min(1,(cos-.15)*2.8);
    }
    // Project only the ink and clothing details onto the front and rear.
    const surfaceX=Math.cos(angle)<0?-x:x;
    const u=.5+surfaceX/116+(Math.cos(angle)<0?.5:0);
    return {x,y,z,u,v:(y-detailBottom)/detailHeight};
  });
}

const hairCuts={
  bob:[237,201,178,2.2,1.25],
  waves:[229,209,180,4.55,4.7], fade:[244,228,203,1.9,.86],
  wrap:[231,213,186,3.75,1.28], puff:[236,217,191,4.1,2.6],
  fringe:[234,221,194,2.6,2.1], swept:[238,218,193,2.65,2.45],
  part:[243,223,197,1.7,1.25], crop:[242,224,198,1.1,.65],
  flat:[243,224,196,1.4,.18], curls:[236,220,191,3.25,2.1],
  braid:[242,218,187,1.75,.7], bun:[242,219,193,1.85,.6],
  pony:[241,217,190,1.85,.66], scarf:[233,203,180,2.9,1.25],
  beanie:[235,218,187,1.25,.38], shaved:[245,230,201,.52,.17],
  temples:[252,228,201,.83,.34],
};

function hairline(rows,kind) {
  const [front,side,back,body,waves]=hairCuts[kind]??hairCuts.crop;
  const beanie=kind==='beanie';
  const temples=kind==='temples';
  const rimAngle=beanie?1.1:temples?1.26:0;
  const skull=smoothProfiles(rows);
  const crown=beanie?238:259;
  return net(40,96,(index,turn)=>{
    const angle=rimAngle+turn*(1-rimAngle/Math.PI);
    const sin=Math.sin(angle), cos=Math.cos(angle);
    const part=['swept','part','fringe','bob'].includes(kind)?7.3*sin*Math.max(0,cos):0;
    const sweep=cos>=0?side+(front-side)*cos**1.17:side+(back-side)*(-cos)**.83;
    const low=Math.min(crown-12,sweep+part+waves*Math.sin(5*angle+.65));
    const t=index/39;
    const at=low+(crown-low)*t;
    const upper=skull.findIndex(row=>row[0]>=at);
    const a=skull[upper-1], b=skull[upper];
    const mix=(k)=>a[k]+(b[k]-a[k])*(at-a[0])/(b[0]-a[0]);
    const seam=rimAngle>0?Math.min(1,Math.min(turn,Math.PI*2-turn)*2):1;
    const lift=Math.min(1,t*13)*seam;
    const strands=waves*Math.sin(angle*11+.115*at)*Math.sin(t*Math.PI)**1.6*.32;
    const shell=(-.48+(body+.48)*lift+strands)*Math.sqrt(1-t);
    return {x:Math.sign(sin)*Math.abs(sin)**.79*Math.max(0,mix(1)+shell),
      y:at+(beanie?0:body)*t*t,
      z:mix(3)+Math.sign(cos)*Math.abs(cos)**.79*Math.max(0,mix(2)+shell)};
  },rimAngle===0);
}

const headSize={left:-58,top:-274,width:116,height:124};
const topSize={left:-58,top:-196,width:116,height:121};

function inkTexture(spec,options,heightMultiplier,kind) {
  const area=kind==='head'?headSize:topSize;
  const density=4;
  const drawing=canvas(area.width*2*density,area.height*density);
  const ctx=drawing.getContext('2d');
  const brush=pen(ctx);
  ctx.lineCap='round';
  ctx.lineJoin='round';
  for(const [view,index] of [['front',0],['back',1]]) {
    let active=false;
    ctx.save();
    ctx.beginPath();
    ctx.rect(index*area.width*density,0,area.width*density,drawing.height);
    ctx.clip();
    const recorder={
      save(){},restore(){},translate(){},rotate(){},scale(){},
      leg(){},shoe(){},arm(){},item(){},
      torso(){active=kind==='torso';},
      part(name){active=name==='head'&&kind==='head';},
      path(...args){if(active) brush.path(...args);},
      oval(...args){if(active) brush.oval(...args);},
    };
    ctx.setTransform(density,0,0,density,(index*area.width-area.left)*density,-area.top*density);
    if (kind==='head') {
      if(view==='front' && spec.detail==='beautyMark') brush.oval(22,-190,1.05,1.05,ink,null);
      if(view==='front' && spec.liner) {
        brush.path('M-25 -214 Q-21 -218 -17 -217 M15 -217 Q21 -218 25 -214',null,ink,1.15);
      }
    }
    drawPerson(recorder,spec,{...options,view},0,heightMultiplier);
    ctx.restore();
  }
  const map=new CanvasTexture(drawing);
  map.colorSpace=SRGBColorSpace;
  map.anisotropy=4;
  return map;
}

// Duplicate the atlas seam at the sides so the rear and front occupy separate UV islands.
function atlasRings(profiles,box,form) {
  const geometry=rings(profiles,-box.top-box.height,box.height,form);
  const position=geometry.attributes.position;
  const uv=geometry.attributes.uv;
  const array=geometry.index.array;
  const loose=geometry.toNonIndexed();
  geometry.dispose();
  const raw=loose.attributes.uv;
  for(let i=0;i<array.length;i+=3) {
    const column=(index)=>array[index]%(sectionCount+1);
    const center=(column(i)+column(i+1)+column(i+2))/3;
    const rear=center>sectionCount*.25&&center<sectionCount*.75;
    for(let k=0;k<3;k++) {
      const x=position.getX(array[i+k]);
      raw.setXY(i+k,(rear?.75:.25)+(rear?-x:x)/(2*box.width),uv.getY(array[i+k]));
    }
  }
  return loose;
}

function place(model,transform) {
  const group=new Group();
  const {a,b,c,d,e,f}=transform;
  group.matrixAutoUpdate=false;
  group.matrix=new Matrix4().set(a,-c,0,e,-b,d,0,-f,0,0,1,0,0,0,0,1);
  model.add(group);
  return group;
}

function point(transform,[x,y],z=0) {
  const p=transform.transformPoint({x,y});
  return new Vector3(p.x,-p.y,z);
}

function makePerson(spec,options,heightMultiplier,inkCache) {
  const skin=spec.skin;
  const model=new Group();
  model.userData.ink=[];
  model.userData.face=[];
  function painted(kind,appearance) {
    const key=JSON.stringify([kind,spec.name,appearance]);
    let image=inkCache.get(key);
    if(!image) {
      image={map:inkTexture(spec,options,heightMultiplier,kind),users:0};
      inkCache.set(key,image);
    }
    image.users++;
    model.userData.ink.push(key);
    return image.map;
  }
  const rigHeight=(heightScales[options.parts?.height??spec.height]??1)*heightMultiplier;
  const buildName=options.parts?.bodyType??spec.bodyType??'medium';
  const physique=bodyBuilds[buildName]??bodyBuilds.medium;
  const gait=gaitRates[options.pose]?sampleGait(options.pose,options.phase??0,rigHeight):null;
  const core=new Group();
  model.add(core);
  if(gait){
    const hipPivot=88*rigHeight;
    core.position.set(gait.sway,hipPivot+gait.bob,0);
    core.rotation.set(gait.run?.139:.047,gait.twist,gait.roll,'YXZ');
    const carry=new Group();
    carry.position.y=-hipPivot;
    core.add(carry);
    core.updateMatrixWorld(true);
  }
  const upper=gait?core.children[0]:core;
  const tracker=canvas(1,1).getContext('2d');
  tracker.path=()=>{};
  tracker.oval=()=>{};
  let limb=0, body, activeHand, phoneEar, saluteTemple;
  const arms=[];
  const moving=Boolean(gait)||options.pose==='dragLuggage';
  const seated=options.seated??['sit','interviewSit','interviewGesture','interviewReach','cinemaSit','cinemaPopcorn',
    'cinemaWhisper','read','write','phone','think','rest','tap'].includes(options.pose);
  const kneeling=options.pose==='kneel';
  const sports=(options.parts?.outfit??(options.wardrobe==='gym'?'sports':spec.outfit))==='sports';
  const sweep=options.pose==='dragLuggage'?Math.cos((options.phase??0)*2*Math.PI)*13:0;
  const gaitFeet=[];
  const transform=()=>tracker.getTransform();

  tracker.part=(kind,i)=>{
    if (kind==='leg') limb=i;
    if (kind!=='head') return;
    const head=place(upper,transform());
    head.name='head';
    if(gait) {
      head.matrix.multiply(new Matrix4().makeTranslation(0,170,0));
      head.matrix.multiply(new Matrix4().makeRotationX(gait.run?-.095:-.035));
      head.matrix.multiply(new Matrix4().makeTranslation(0,-170,0));
    }
    // Keep the jaw at neck level while relaxing the tall, domed silhouette.
    head.matrix.multiply(new Matrix4().makeTranslation(0,172,0));
    head.matrix.multiply(new Matrix4().makeScale(1.07,.87,1));
    head.matrix.multiply(new Matrix4().makeTranslation(0,-168,0));
    const [wide,depth,jaw]=skulls[spec.head]??skulls.oval;
    phoneEar=new Vector3(wide*.96,201,1).applyMatrix4(head.matrix);
    saluteTemple=new Vector3(wide*.82,228,depth+8).applyMatrix4(head.matrix);
    const shape=[[165,0,0,2],[169,jaw*.57,10,3],[175,jaw*.88,18,3],[185,jaw*1.06,24,1],
      [196,wide*.93,depth*.96,1],[208,wide,depth,1],[222,wide*.97,depth*.98,-.4],
      [236,wide*.91,depth*.93,-1.5],[248,wide*.77,depth*.83,-2.5],
      [255,wide*.51,depth*.59,-3],[258,wide*.22,depth*.31,-3],[259,0,0,-3]];
    const facialInk=painted('head',[options.expression,options.mouth,options.blink]);
    const face=add(head,atlasRings(shape,headSize,{roundness:.79,face:true}),skin,0,0,0,facialInk,'skin');
    face.material.uniforms.skinRegion.value=1;
    face.material.uniforms.faceSize.value.set(wide,depth);
    model.userData.face.push(face.material.uniforms);
    if (spec.hair!=='bald') {
      add(head,hairline(shape,spec.hair),spec.trim,0,0,0,undefined,['scarf','wrap'].includes(spec.hair)?'knit':'hair');
    }
    if(spec.hair==='wrap'){
      add(head,rings([[226,wide*.91,depth*1.01],[230,wide*.95,depth*1.025],[237,wide*.90,depth*.98],
        [242,wide*.83,depth*.86]],170,110,{roundness:.84}),spec.secondary,0,0,0,undefined,'cloth');
      oval(head,spec.secondary,wide*.57,243,depth*.72,7,4.8,4.1,'cloth');
      oval(head,shade(spec.secondary,1.1),wide*.68,245,depth*.72,5.6,2.4,3.4,'cloth').rotation.z=.46;
    }
    if(spec.hair==='puff'){
      for(const side of [-1,1]) oval(head,spec.trim,side*wide*.72,253,-depth*.63,14,15,13,'hair');
    }
    if(spec.hair==='waves'){
      for(let i=0;i<4;i++){
        const side=i%2?1:-1, back=-depth+3-i*2;
        tube(head,[new Vector3(side*wide*.72,232,back),new Vector3(side*wide*.95,211,back-5),
          new Vector3(side*wide*.80,190-i*2.8,back-7)],[4.8,5.5,1.15],spec.trim,'hair',18,16);
      }
    }
    for(const side of [-1,1]) {
      if(spec.detail==='earrings'){
        const gold='#df9a4d', x=side*wide*.965;
        const hoop=Array.from({length:13},(_,i)=>{const a=i/12*Math.PI*2;return new Vector3(x+Math.sin(a)*3.4,187+Math.cos(a)*6.2,.6);});
        tube(head,hoop,[1,.94,1],gold,'leather',22,12);
      }
      for(const ear of [oval(head,shade(skin,.90),side*wide*.92,200,-5,5.0,8.5,5.2,'skin'),
        oval(head,shade(skin,.69),side*wide*1.025,200,-4,1.08,3.9,2.0,'skin')]) {
        ear.material.uniforms.skinRegion.value=2;
        model.userData.face.push(ear.material.uniforms);
      }
    }
    if(spec.detail==='roundFrames'){
      const frames='#543553';
      for(const side of [-1,1]){
        const ring=Array.from({length:15},(_,i)=>{const a=i/14*Math.PI*2;return new Vector3(side*16+Math.sin(a)*9.5,218+Math.cos(a)*7.2,depth*.95+1);});
        tube(head,ring,[.85,.85,.85],frames,'leather',26,12);
      }
      tube(head,[new Vector3(-6.6,218,depth*.95+1),new Vector3(0,221,depth+1.3),new Vector3(6.6,218,depth*.95+1)],[.74,.74,.74],frames,'leather',12,10);
    }
    if (spec.hair==='beanie') {
      const cap=[[226,wide*1.09,depth*1.10],[230,wide*1.12,depth*1.12],[240,wide*1.09,depth*1.10],
        [251,wide*.95,depth],[260,wide*.69,depth*.76],[266,wide*.32,depth*.37],[268,0,0]];
      add(head,rings(cap,170,110,{roundness:.84}),spec.trim,0,0,0,undefined,'knit');
      const band=[[226,wide*1.09,depth*1.10],[229,wide*1.13,depth*1.14],
        [235,wide*1.12,depth*1.13],[238,wide*1.10,depth*1.11]];
      add(head,rings(band,170,110,{roundness:.84}),'#39393d',0,0,0,undefined,'knit');
      for(let stitch=0;stitch<30;stitch++) {
        const angle=stitch*Math.PI/15;
        const x=Math.sign(Math.sin(angle))*Math.abs(Math.sin(angle))**.84*wide*1.126;
        const z=Math.sign(Math.cos(angle))*Math.abs(Math.cos(angle))**.84*depth*1.137;
        oval(head,'#4c4a50',x,232.2,z,.62,4.2,.62,'knit');
      }
    } else if (['pony','bun','braid'].includes(spec.hair)) {
      const tied=spec.hair==='bun';
      const base=new Vector3(3,234,-depth+1);
      const curve=tied?[base,new Vector3(4,240,-depth-6),new Vector3(5,245,-depth-8)]:
        [base,new Vector3(8,224,-depth-10),new Vector3(11,spec.hair==='braid'?193:202,-depth-9)];
      tube(head,curve,tied?[4.4,9.8,.45]:[5.2,6.7,1.3],spec.trim,'hair',25,24);
      oval(head,'#4b4044',3,234,-depth-2,5.1,3.9,5.65,'knit');
    }
  };

  tracker.torso=(top,accent,outfit,bent)=>{
    const t=transform();
    const scaleX=1+.56*(physique.torso-1);
    const torsoMatrix=t.scale(scaleX/physique.torso,1);
    const torso=place(upper,torsoMatrix);
    const hem=outfit==='longcoat'?72:82;
    const bulky=['biker','windbreaker','coat','longcoat'].includes(outfit)?1.09:1;
    const rounded=buildName==='fuller'||buildName==='stocky';
    const fullness=buildName==='fuller'?1:buildName==='stocky'?.61:0;
    const dressed=outfit==='dress'||outfit==='evening';
    const outline=[[hem,0,0],[hem+3,28,15],[hem+8,35.5,20],[106,35.5,23],[119,37.5,24],
      [134,42,26],[147,40.5,24],[157,33.5,20],[164,20.5,16],[168,11.5,11],[171,0,0]]
      .map(([y,x,z])=>{
        const abdomen=fullness*Math.exp(-((y-111)**2)/465);
        const shoulder=fullness*Math.max(0,(y-139)/36);
        return [y,x*bulky*(1-.15*shoulder)+4.1*abdomen,z*bulky+7*abdomen,3.2*abdomen];
      });
    body={transform:torsoMatrix,inverse:torsoMatrix.inverse(),outline};
    const fabric=outfit==='biker'?'leather':outfit==='denim'?'denim':outfit==='cardigan'?'knit':'cloth';
    let shell;
    if(sports) {
      const rows=smoothProfiles(outline);
      function shirtPoint(y,angle,relief) {
        const {wide,depth,center}=profileAt(rows,y);
        const sin=Math.sin(angle),cos=Math.cos(angle);
        return {x:Math.sign(sin)*Math.abs(sin)**.83*(wide+relief),y,
          z:center+Math.sign(cos)*Math.abs(cos)**.83*(depth+relief)};
      }
      const opening=angle=>143+19*Math.abs(Math.sin(angle*2))**.84+7*Math.cos(angle)**2;
      shell=add(torso,net(35,80,(row,angle)=>{
        if(row===0) return {x:0,y:hem,z:0};
        const y=hem+1+(opening(angle)-hem-1)*row/34;
        return shirtPoint(y,angle,1.2);
      }),top,0,0,0,undefined,'cloth');
      add(torso,net(24,80,(row,angle)=>{
        if(row===23) return {x:0,y:171,z:0};
        const cut=opening(angle)-.75;
        return shirtPoint(cut+(171-cut)*row/23,angle,-.14);
      }),skin,0,0,0,undefined,'skin');
      add(torso,net(4,80,(row,angle)=>shirtPoint(opening(angle)+(row-3)*.72+.24,angle,1.48)),
        accent,0,0,0,undefined,'knit');
      const panel=(side)=>net(22,9,(row,turn)=>{
        const angle=side*Math.PI/2+turn/Math.PI*.27-.27;
        return shirtPoint(hem+3+(opening(angle)-hem-5)*row/21,angle,1.39);
      },false);
      for(const side of [-1,1]) add(torso,panel(side),new Color(top).multiplyScalar(.68),0,0,0,undefined,'knit');
    } else if(dressed) {
      const fitted=[[105,0,0],[107,28,19],[115,30,20],[125,36,23],[139,39,25],
        [150,36,22],[159,30,18],[166,19,14],[171,0,0]]
        .map(([y,x,z])=>[y,x+fullness*Math.max(0,4-(y-115)*.065),z+2.8*fullness]);
      fitted[0]=[105,0,0]; fitted[fitted.length-1]=[171,0,0];
      shell=add(torso,rings(fitted,105,66,{roundness:.89,cloth:1.2}),top,0,0,0,undefined,'cloth');
      const skirtBottom=seated?78:outfit==='evening'?55:62;
      const cut=outfit==='evening'?54:49;
      body.skirt={hem:skirtBottom,cut,fullness};
      function skirtPoint(row,angle) {
        const blend=row/32;
        const sway=gait?Math.sin(gait.phase*Math.PI*2)*4:0;
        const pleat=(Math.cos(angle*9+.34)+.34*Math.cos(angle*5-.18))*(1-blend)**1.42;
        const rx=29+fullness*3+(cut-29)*(1-blend)**.92+pleat*2.1;
        const rz=19+(seated?20:13)*(1-blend)+pleat*1.9+(gait?9*(1-blend):0);
        const y=skirtBottom+(113-skirtBottom)*blend+pleat*2;
        return {x:Math.sin(angle)*rx+sway*(1-blend)**2,y,
          z:Math.cos(angle)*rz+(seated?15:0)*(1-blend)**2};
      }
      const skirt=add(torso,net(33,96,skirtPoint),top,0,0,0,undefined,'cloth');
      skirt.material.side=2;
      const hemInk=new Color(top).multiplyScalar(.72);
      add(torso,net(4,96,(row,angle)=>{
        const edge=skirtPoint(row*.54,angle);
        return {...edge,x:edge.x+Math.sin(angle)*.35,z:edge.z+Math.cos(angle)*.35};
      }),hemInk,0,0,0,undefined,'cloth');
      add(torso,rings([[107,30+fullness*3,20.5],[109,31+fullness*3,21.65],
        [114,31+fullness*3,21.75],[116,30+fullness*3,20.7]],107,9,{roundness:.91}),
        accent,0,0,0,undefined,'cloth');
      const neckTrim=[new Vector3(-11.8,165,13.8),new Vector3(0,161.5,17.6),new Vector3(11.8,165,13.8)];
      tube(torso,neckTrim,[.55,.78,.56],accent,'knit',17,12);
    } else {
      const stitches=painted('torso',[outfit,Boolean(bent),top,accent]);
      shell=add(torso,atlasRings(outline,topSize,{roundness:rounded?.98:.86,cloth:rounded?1.9:1.65}),top,0,0,0,stitches,fabric);
    }
    shell.name='torso-shell';
    oval(torso,skin,0,169,-1,12.6,13,12.3,'skin');
    if (outfit==='windbreaker') {
      oval(torso,accent,0,158.5,-17,21,12.5,12,'cloth');
      oval(torso,top,0,163,-22,17,8.8,9,'cloth');
    }
    if (spec.signature==='micah'&&outfit===spec.outfit) {
      const rows=smoothProfiles(outline);
      const thread=new Color(top).multiplyScalar(.66).getStyle();
      const highThread=new Color(top).multiplyScalar(1.18).getStyle();
      function front(x,y,lift) {
        const {wide,depth,center}=profileAt(rows,y);
        const around=Math.asin(Math.min(1,Math.abs(x)/wide)**(1/.83))*Math.sign(x);
        const fold=1.65*Math.sin(around*3+.095*y)*Math.sin((y-hem)/(171-hem)*Math.PI)**2;
        return new Vector3(x,y,center+(depth+fold)*Math.cos(around)**.83+lift);
      }
      function stitch(points,color,radius,lift=.46) {
        const onCloth=points.map(([x,y])=>front(x,y,lift));
        tube(torso,onCloth,[radius,radius,radius],color,'knit',15,10);
      }
      const pouch=net(12,24,(row,angle)=>{
        const t=row/11,u=angle/Math.PI-1;
        const x=u*(25-7*t);
        return front(x,90+t*18,.65+2.0*(1-u*u)*Math.sin(t*Math.PI));
      },false);
      add(torso,pouch,new Color(top).multiplyScalar(.94),0,0,0,undefined,'cloth');
      stitch([[-24,91],[0,90.5],[24,91]],thread,.54,1);
      stitch([[-23.2,92],[0,91.5],[23.2,92]],highThread,.22,1.1);
      for(const side of [-1,1]) {
        stitch([[side*24,92],[side*22.2,100],[side*18.5,107]],thread,.63,1.15);
        stitch([[side*23.1,93],[side*21.1,101],[side*17.9,107]],highThread,.24,1.28);
        const cord=side>0?[[15,151],[16,140],[15.4,126]]:[[-16,151],[-15.7,138],[-14.6,124]];
        stitch(cord,'#242b2f',.7,1.16);
        const [x,y]=cord.at(-1);
        stitch([[x,y+2],[x,y+.4],[x-.13,y-1.2]],'#595153',.75,1.17);
      }
    }
  };

  tracker.leg=(hip,knee,ankle,build,color,grounded)=>{
    const t=transform();
    const side=limb?1:-1, z=side*sweep;
    const depths=seated?[-13,37,35]:kneeling?[0,limb?31:17,limb?24:-17]:[side*3,z*.62,z];
    const points=[hip,knee,ankle].map((joint,i)=>point(t,joint,depths[i]));
    if(gait) {
      const foot=gait.feet[limb];
      const lane=side*(20+10*(physique.hips-1));
      const pivot=foot.lift+Math.max(23.1*Math.sin(foot.pitch),-12.1*Math.sin(foot.pitch),0);
      const ankleHeight=9.8*(1+.24*(rigHeight-1));
      const hipPoint=new Vector3(side*19*physique.hips,89*rigHeight,0).applyMatrix4(upper.matrixWorld);
      const anklePoint=new Vector3(lane,pivot+ankleHeight*Math.cos(foot.pitch),foot.z+ankleHeight*Math.sin(foot.pitch));
      points[0]=hipPoint;
      points[1]=solveKnee(hipPoint,anklePoint,rigHeight);
      points[2]=anklePoint;
      gaitFeet[limb]={x:lane,y:pivot,z:foot.z,pitch:foot.pitch};
    }
    if(!gait&&options.pose==='stand') points[1].x=points[0].x*.49+points[2].x*.51+side*.72;
    if (grounded) points[1].y=Math.max(points[1].y,10.3*build.legs);
    let legPoints=points;
    if(gait) {
      const [hipJoint,kneeJoint,ankleJoint]=points;
      // Keep the pelvis inside the garment. The extra point gives fabric a smooth
      // hip join while retaining a definite change of direction at the knee.
      const root=hipJoint.clone().lerp(new Vector3(0,hipJoint.y,hipJoint.z),.19);
      root.y+=8.4*rigHeight;
      legPoints=[root,hipJoint,hipJoint.clone().lerp(kneeJoint,.79),kneeJoint,
        kneeJoint.clone().lerp(ankleJoint,.20),ankleJoint];
    }
    if(sports) {
      const leg=build.legs;
      const curve=new CatmullRomCurve3(legPoints,false,'centripetal');
      tube(model,curve,[10.7*leg,8.8*leg,6.3*leg],skin,'skin');
      tube(model,curve,[12.4*leg,12.1*leg,11.25*leg],color,'cloth',25,24,0,.46);
      tube(model,curve,[11.45*leg,11.48*leg,11.29*leg],new Color(color).multiplyScalar(.71),
        'knit',7,24,.42,.46);
    } else if(color==='#eeeae3') {
      tube(model,legPoints,[11.4*build.legs,8.45*build.legs,5.5*build.legs],skin,'skin');
    } else tube(model,legPoints,[11.5*build.legs,9.25*build.legs,6.6*build.legs],color,'denim');
  };
  tracker.shoe=(x,y,direction,style,palette)=>{
    const boot=gait?model:place(model,transform());
    const size=style==='boot'||style==='work'?1.35:1;
    const z=seated?35:kneeling?(limb?24:-17):(limb?1:-1)*sweep;
    const foot=new Group();
    if(gait&&gaitFeet[limb]) {
      const placement=gaitFeet[limb];
      foot.position.set(placement.x,placement.y,placement.z);
      foot.rotation.set(placement.pitch,(limb?1:-1)*.075,0,'YXZ');
      foot.scale.y=1+.24*(rigHeight-1);
    } else {
      foot.position.set(x,-y,z);
      foot.rotation.y=direction*(moving?.13:.28);
    }
    boot.add(foot);
    const upper=[[-12,0,0],[-10,8*size,7.8],[-5,15*size,9.5],[2,15.5*size,10],
      [8,12*size,10.6],[15,8.8*size,11.6],[20,6.2*size,9.4],[23,0,0]];
    add(foot,shoeLast(upper,0),options.parts?.outfit===spec.outfit||!options.parts?.outfit?spec.shoes:palette.fill,0,0,0,undefined,'leather');
    for(let i=0;i<4;i++) {
      const laceZ=5+i*2.35, laceY=(14-i*1.1)*size;
      tube(foot,[new Vector3(-4.4,laceY-.7,laceZ),new Vector3(0,laceY+.27,laceZ+.55),new Vector3(4.4,laceY-.7,laceZ+.5)],
        [.48,.52,.42],'#bfb9ad','knit',9,8);
      for(const side of [-1,1]) oval(foot,'#4b4651',side*4.35,laceY-.65,laceZ,.85,.45,.88,'rubber');
    }
  };
  tracker.arm=(joints,detail)=>arms.push({joints,detail,transform:transform()});

  // Keep the elbow, forearm and wrist on the outside of the clothed torso.
  // A cross-body or seated gesture stays in front instead of pushing the hand sideways.
  function spaceForArm(world,radius,side,forward) {
    if(!body) return world;
    const local=body.inverse.transformPoint({x:world.x,y:-world.y});
    const y=-local.y;
    let profile=profileAt(body.outline,y);
    const skirt=body.skirt;
    if(skirt&&y>=skirt.hem-2&&y<113) {
      const taper=Math.max(0,Math.min(1,(113-y)/(113-skirt.hem)));
      const wide=29+skirt.fullness*3+(skirt.cut-29)*taper**.92+3*taper;
      const depth=19+((seated?20:13)+(gait?9:0))*taper;
      profile={wide:Math.max(wide,profile?.wide??0),depth:Math.max(depth,profile?.depth??0),
        center:seated?15*taper*taper:0};
    }
    if(!profile) return world;
    const rx=profile.wide+radius;
    const rz=profile.depth+radius+1.5;
    const xRatio=Math.min(1,Math.abs(local.x)/rx);
    if(forward) {
      const front=rz*(1-xRatio**2.45)**(1/2.45);
      world.z=Math.max(profile.center+front,world.z);
    } else {
      const zRatio=Math.min(1,Math.abs(world.z-profile.center)/rz);
      const outer=rx*(1-zRatio**2.45)**(1/2.45);
      if(Math.abs(local.x)<outer) {
        const corrected=body.transform.transformPoint({x:side*outer,y:local.y});
        world.x=corrected.x;
        world.y=-corrected.y;
      }
    }
    return world;
  }

  function fitArm({joints,detail,transform:t}) {
    const {build,garment,top,accent,side,shape:authoredHand,handAngle,held,itemKind,drawItem}=detail;
    const shape=gait?.run?'fist':authoredHand;
    const [shoulder,elbow,wrist]=joints;
    const raised=wrist[1]<-114;
    const forward=raised||shape==='lap'||Math.abs(wrist[0])<29;
    const depth=seated&&(shape==='lap'||forward)?41:forward?27+Math.max(0,(-wrist[1]-162)*.21):side*-sweep*.7+3;
    const size=build.arms;
    let start=point(t,shoulder,-2.5);
    let shoulderCap=start.clone();
    if(body) {
      const local=body.inverse.transformPoint({x:start.x,y:-start.y});
      const y=-local.y+3.8;
      const profile=profileAt(body.outline,y);
      if(profile) {
        start=point(body.transform,[side*profile.wide*.77,-y-1.9],-2.0);
        shoulderCap=point(body.transform,[side*profile.wide*.94,-y+.65],-.4);
      }
    }
    const bend=spaceForArm(point(t,elbow,depth*.51),7.1*size,side,forward);
    const handTarget=point(t,wrist,depth);
    if(!options.hands&&shape==='rest'&&!forward) handTarget.lerp(bend,.15);
    const end=spaceForArm(handTarget,6.1*size,side,forward);
    const surfaceHand=options.surfaceHands?.[side<0?0:1];
    const saluting=options.pose==='salute'&&side===1&&saluteTemple&&!options.hands;
    if(saluting) {
      end.copy(saluteTemple).add(new Vector3(10,-2,2));
      bend.set(end.x+25,end.y-41,13);
    }
    if(gait&&!options.hands) {
      const opposite=gait.feet[side>0?0:1];
      const swing=opposite.z/(Math.max(...gait.feet.map(foot=>Math.abs(foot.z)),27));
      const restingX=start.x+side*(7+3*(physique.torso-1));
      const elbowDrop=(gait.run?35.5:40.5)*rigHeight;
      bend.set(restingX,start.y-elbowDrop,(gait.run?-13:-4)+swing*(gait.run?25:15));
      const leading=Math.max(0,swing);
      end.set(restingX-side*(gait.run?(4+leading*4):.7),
        bend.y-(gait.run?12.0-15.0*leading:34.5-4.0*leading)*rigHeight,
        bend.z+(gait.run?33+8*swing:4+14*swing));
      spaceForArm(bend,7.8*size,side,false);
      spaceForArm(end,6.1*size,side,gait.run&&end.z>22);
    }
    if(held==='phone'&&phoneEar&&!options.hands) {
      end.copy(phoneEar).add(new Vector3(10,-22,9));
      bend.set(end.x+14,Math.min(end.y-39,start.y-18),18);
    }
    if(surfaceHand) {
      end.set(...surfaceHand);
      bend.set(start.x+side*12,Math.max(end.y+13,start.y-58),end.z*.30);
    }
    const makeCurve=()=>{
      const forearm=spaceForArm(bend.clone().lerp(end,.58),6.3*size,side,forward);
      return new CatmullRomCurve3([start,shoulderCap,bend,forearm,end],false,'centripetal');
    };
    function palmAxis(curve) {
      if(surfaceHand) return new Vector3(side*.17,-.075,.98).normalize();
      if(saluting) return new Vector3(-.96,.26,.15).normalize();
      const axis=curve.getTangentAt(1).normalize();
      if(shape==='lap') return axis.set(side*.21,.045,1).normalize();
      if(handAngle!==undefined) {
        const direction=point(t,[wrist[0]-Math.sin(handAngle)*8,wrist[1]+Math.cos(handAngle)*8],end.z+2.0);
        const origin=point(t,wrist,end.z);
        axis.lerp(direction.sub(origin).normalize(),.30).normalize();
      }
      return axis;
    }
    const handScale=Math.min(1.24,Math.max(.85,size));
    let curve=makeCurve();
    for(let pass=0;pass<3;pass++) {
      const axis=palmAxis(curve);
      const correction=new Vector3();
      for(const length of [4,8,12,16]) {
        const along=end.clone().addScaledVector(axis,length*handScale);
        const safe=spaceForArm(along.clone(),(itemKind==='flowers'?9.1:6.3)*handScale,side,forward);
        const difference=safe.sub(along);
        if(difference.lengthSq()>correction.lengthSq()) correction.copy(difference);
      }
      if(surfaceHand||correction.lengthSq()<.01) break;
      end.add(correction);
      curve=makeCurve();
    }
    const coverage=garment?.sleeve??1;
    const wristWidth=5.25*size;
    if(coverage<.99) {
      tube(upper,curve,[1.1*size,8.3*size,6.4*size,4.5*size],skin,'skin');
    }
    if(coverage>0) {
      const sleeveEnd=coverage<.32?Math.max(.16,coverage):coverage;
      const cuffWidth=(7.9-2.65*sleeveEnd)*size;
      const sleeveRadius=t=>{
        const cap=Math.min(1,t/.16);
        const easing=cap*cap*(3-2*cap);
        return (1.5+(9.05*size-1.5)*easing)*(1-t)+cuffWidth*t;
      };
      tube(upper,curve,sleeveRadius,garment?.underSleeve??top,'cloth',34,28,0,sleeveEnd);
      const cuffStart=Math.max(.02,sleeveEnd-.051);
      const cuffColor=garment?.cuff||coverage<1?accent:top;
      tube(upper,curve,[cuffWidth+.36,cuffWidth+.25,cuffWidth-.24],cuffColor,'knit',8,24,cuffStart,sleeveEnd);
    }
    const axis=palmAxis(curve);
    const joint=end.clone().addScaledVector(axis,-1.1);
    oval(upper,skin,joint.x,joint.y,joint.z,wristWidth*.72,wristWidth*.79,wristWidth*.58,'skin');
    activeHand=buildHand(upper,end,axis,side,shape,handScale,skin);
    drawItem(wrist);
  }

  tracker.item=(kind)=>{
    const item=new Group();
    activeHand.add(item);
    item.position.set(kind==='phone'?1.8:0,kind==='phone'?10:9,kind==='phone'?3.3:4.1);
    if (kind==='phone') item.rotation.z=.18;
    const p=new Vector3();
    if (kind==='phone') {
      roundedBox(item,ink,p.x,p.y+4,p.z,11,24,4,1.8);
      roundedBox(item,'#b8afd0',p.x,p.y+4,p.z+2,8.5,19,.75,.36);
    } else if (kind==='pen') {
      tube(item,[p.clone().add(new Vector3(-5,-4,0)),p,p.clone().add(new Vector3(7,5,0))],[1,1,1],'#425879');
    } else if (kind==='ledger'||kind==='parcel') {
      const book=kind==='ledger';
      roundedBox(item,book?'#865b50':'#b68c5c',p.x,p.y,p.z,book?15:19,18,book?5:13,1.3);
      roundedBox(item,book?'#dbd2bc':'#d0ab72',p.x,p.y+1,p.z+(book?2.5:6.5),book?12:3,book?14:17,1,.4);
    } else if (kind==='recorder') {
      roundedBox(item,'#3b394b',0,0,0,9,19,5,1);
      roundedBox(item,'#ae999e',0,9,0,9,5,5,1.3);
      for(let i=0;i<4;i++) roundedBox(item,'#625b69',0,7+i*.85,2.65,7,.37,.27,.1);
      roundedBox(item,'#d68079',2,-4,2.65,2,3,.45,.2);
      roundedBox(item,'#d7b798',0,2,2.6,5.2,4,.6,.33);
    } else if(kind==='brush'){
      const curve=points=>points.map(([x,y,z])=>new Vector3(x,y,z));
      tube(item,curve([[0,-8,0],[0,1,0],[0,10,0]]),[1.4,1.8,1.25],'#c39560','matte',15,12);
      roundedBox(item,'#9ca3a7',0,10,0,6,5,2.7,.58);
      roundedBox(item,'#e6b180',0,14.8,0,5.75,6.6,2.4,.66);
      roundedBox(item,'#56a895',0,16.4,.1,5.62,2.4,2.58,.40);
    } else if(kind==='film'){
      roundedBox(item,'#384354',0,0,0,11,14,8,2.4);
      roundedBox(item,'#d6a65a',0,0,3.56,10.3,10.2,1.2,.53);
      roundedBox(item,'#f6dbac',0,-2,4.15,7,2.5,.4,.18);
      oval(item,'#d1d2c8',0,7.3,0,2.1,1.4,2.1,'leather');
    } else if (kind==='camera'||kind==='radio'||kind==='meter') {
      roundedBox(item,'#4e5156',p.x,p.y,p.z,kind==='camera'?17:11,kind==='camera'?10:17,6,1.2);
      if (kind==='camera') oval(item,'#303746',p.x,p.y,p.z+3.4,4,4,2);
      else roundedBox(item,'#969e84',p.x,p.y+3,p.z+3.1,7,5,.8,.36);
    } else if(kind==='flowers') {
      item.quaternion.copy(activeHand.quaternion).invert();
      item.rotation.z+=.14;
      const blooms=[[-5,12,1,'#8b4b52'],[3.7,16,-.7,'#a56563'],[7.4,10,2,'#a57561']];
      for(const [x,y,z,tone] of blooms) {
        tube(item,[new Vector3(0,-12,0),new Vector3(x*.55,1,z*.25),new Vector3(x,y,z)],
          [.46,.43,.30],'#566346','matte',12,8);
        for(let petal=0;petal<5;petal++) {
          const turn=petal*Math.PI*2/5;
          oval(item,tone,x+Math.sin(turn)*2.05,y+Math.cos(turn)*1.7,z+.58,1.57,1.54,.62,'matte');
        }
        oval(item,'#c8a06b',x,y,z+1.1,1.17,.97,.51,'matte');
      }
      for(const side of [-1,1]) {
        const leaf=oval(item,'#657655',side*2.6,-1.2,.41,1.75,3.23,.43,'matte');
        leaf.rotation.z=-side*.53;
      }
    } else {
      const color={keys:'#b49e70'}[kind]??'#766b59';
      oval(item,color,p.x,p.y,p.z,7,9,5);
    }
  };

  drawPerson(tracker,spec,options,0,heightMultiplier);
  for(const arm of arms) fitArm(arm);
  return model;
}

function release(model,inkCache) {
  model.traverse(mesh=>{
    if(!mesh.isMesh) return;
    mesh.geometry.dispose();
    mesh.material.dispose();
  });
  for(const key of model.userData.ink??[]) {
    const image=inkCache.get(key);
    if(--image.users===0) {
      image.map.dispose();
      inkCache.delete(key);
    }
  }
}

export function createCharacterRenderer(maxModels=48,{stageOnly=false}={}) {
  const output=stageOnly?null:canvas(1,1);
  const renderer=stageOnly?null:new WebGLRenderer({canvas:output,alpha:true,antialias:true,preserveDrawingBuffer:true});
  const scene=new Scene();
  const camera=new OrthographicCamera(-1,1,1,-1,1,1000);
  camera.position.z=400;
  const cache=new Map();
  const inkCache=new Map();
  let current;

  function shape(spec,actor,heightMultiplier) {
    const {pose,expression,mouth,blink,phase=0,parts,showProp,seated,wardrobe,hands,surfaceHands,view}=actor;
    const options={pose,expression,mouth,blink,phase,parts,showProp,seated,wardrobe,hands,surfaceHands,y:0};
    const key=JSON.stringify([spec.name,heightMultiplier,actor.renderSlot,options]);
    let model=cache.get(key);
    if(model) cache.delete(key);
    else model=spec.species?(spec.body==='flamingo'?makeViceAnimal:makeAnimal)(spec,options,{oval,tube,roundedBox}):makePerson(spec,options,heightMultiplier,inkCache);
    cache.set(key,model);
    if(cache.size>maxModels) {
      const first=cache.keys().next().value;
      release(cache.get(first),inkCache);
      cache.delete(first);
    }
    const yaw=actor.yaw??(spec.species?1.02:0);
    model.rotation.y=yaw+(view==='back'?Math.PI:view==='profile'?Math.PI/2:0)-(spec.species?Math.PI/2:0);
    model.updateMatrixWorld(true);
    const head=actor.closeUp&&actor.fit?model.getObjectByName('head'):undefined;
    const box=new Box3().setFromObject(head??model);
    const pad=head?11:3;
    const top=box.max.y+pad;
    const frameBottom=box.min.y-(head?36:3);
    return {model,left:box.min.x-pad,right:box.max.x+pad,
      bottom:head?frameBottom-(top-frameBottom)*.20:frameBottom,top,frameBottom};
  }

  function measure(spec,actor,heightMultiplier) {
    const {left,right,bottom,top}=shape(spec,actor,heightMultiplier);
    const {y=128,scale=1,rotation=0,facing=1}=actor;
    const cos=Math.cos(rotation),sin=Math.sin(rotation);
    const corners=[[left,-bottom],[left,-top],[right,-bottom],[right,-top]];
    const rows=corners.map(([u,v])=>y+scale*(u*facing*sin+v*cos));
    return {top:Math.min(...rows),bottom:Math.max(...rows)};
  }

  function setFace(model,actor) {
    if(model.userData.face) {
      const effects=faceEffects(actor,actor.effectTime??0);
      for(const shader of model.userData.face) {
        shader.affect.value.set(effects.anger,effects.blush,effects.fear,effects.tired);
        shader.exertion.value=effects.exertion;
        shader.wetTime.value=effects.time;
      }
    }
  }

  function placeOnStage(group,spec,actor,heightMultiplier,light) {
    const {model}=shape(spec,actor,heightMultiplier);
    setFace(model,actor);
    const root=new Group();
    root.position.set(actor.x??0,-(actor.y??128),actor.z??0);
    root.scale.set((actor.scale??1)*(actor.facing??1),actor.scale??1,actor.scale??1);
    root.rotation.z=-(actor.rotation??0);
    root.add(model);
    group.add(root);
    model.traverse(object=>{
      if(!object.isMesh) return;
      object.castShadow=true;
      const uniforms=object.material.uniforms;
      uniforms.lightTint.value.set(...light.tint);
      uniforms.lightStrength.value=light.strength;
      uniforms.keyVector.value=light.direction;
    });
  }

  function paint(ctx,spec,actor,heightMultiplier,pixelsPerUnit) {
    const {x=0,y=0,scale=1,rotation=0,facing=1,fit}=actor;
    const {model,left,right,bottom,top,frameBottom}=shape(spec,actor,heightMultiplier);
    setFace(model,actor);
    if(model!==current) {
      if(current) scene.remove(current);
      scene.add(model);
      current=model;
    }
    const width=right-left,height=top-bottom;
    const gaitPreview=fit&&!actor.closeUp&&gaitRates[actor.pose]&&!spec.species;
    const rigHeight=(heightScales[actor.parts?.height??spec.height]??1)*heightMultiplier;
    const previewWidth=gaitPreview?172:width;
    const previewTop=gaitPreview?170*rigHeight+110:top;
    const previewBottom=gaitPreview?-8:frameBottom;
    const framed=fit?Math.min(fit*.86/previewWidth,fit*.84/(previewTop-previewBottom)):pixelsPerUnit*scale;
    const density=Math.max(.65,Math.min(2800/Math.max(width,height),framed*1.15));
    const w=Math.ceil(width*density),h=Math.ceil(height*density);
    Object.assign(camera,{left,right,bottom,top});
    camera.updateProjectionMatrix();
    if(output.width!==w||output.height!==h) renderer.setSize(w,h,false);
    renderer.render(scene,camera);
    ctx.save();
    if(fit) {
      ctx.translate(fit/2,fit/2);
      ctx.scale(framed,framed);
      ctx.translate(gaitPreview?0:-(left+right)/2,(previewTop+previewBottom)/2);
    } else {
      ctx.translate(x,y);
      ctx.rotate(rotation);
      ctx.scale(scale*facing,scale);
    }
    ctx.drawImage(output,left,-top,width,height);
    ctx.restore();
  }

  return {paint,measure,placeOnStage,dispose(){
    for (const model of cache.values()) release(model,inkCache);
    cache.clear();
    renderer?.dispose();
    renderer?.forceContextLoss();
  }};
}
