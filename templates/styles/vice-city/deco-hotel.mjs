import * as THREE from 'three';
import {fixtures as cartoonFixtures,props} from './sets.mjs';

const cream=0xffddb4, pink=0xe78d85, mint=0x71c6b6, brass=0xe9aa58;
const ink=0x352945, plum=0x67516f, amber=0xfac481, glass=0x487e90;
const edge={outline:true}, neon={glow:.84};

export function modularDecoHotel(surfaces, fixtures=cartoonFixtures, {baseHeight=2.10,upperHeight=1.29,realRooms=false}={}) {
  const root=new THREE.Group();
  const floors=[];
  const width=3.16, depth=2.18;
  const fronts=[];
  function module(i) {
    const h=i===0?baseHeight:upperHeight;
    const floor=new THREE.Group();
    root.add(floor);
    const g=fixtures(floor,{surfaces});
    const hue=[mint,pink,0xc295bf,mint,pink,0x849fc2][i];
    g.box(0,.055,0,width+.17,.11,depth+.14,ink,edge);
    g.box(0,.143,0,width,.16,depth,cream,{...edge,surface:'terrazzo'});
    g.box(0,h/2,-1.035,width,h,.12,hue,{...edge,surface:'stucco'});
    g.box(-1.54,h/2,0,.14,h,depth,plum,{...edge,surface:'stucco'});
    g.box(1.52,h/2,0,.15,h,depth,hue,{...edge,surface:'stucco'});
    g.box(0,h-.04,0,width+.21,.12,depth+.2,cream,edge);
    g.box(0,h-.077,1.185,width+.15,.035,.025,i%2?0xff87ae:0x78e5ce,neon);
    for(const x of [-1.48,1.48]){
      g.box(x,h*.52,1.12,.14,h-.12,.13,ink,edge);
      g.box(x,h*.52,1.195,.036,h-.21,.027,brass);
    }
    const front=g.box(0,h*.59,.96,width-.34,h*.55,.039,glass,{surface:'glass'});
    front.material=front.material.clone();
    front.material.transparent=true;
    front.material.opacity=.27;
    front.material.depthWrite=false;
    front.renderOrder=3;
    const frontParts=[front];
    for(const x of i===0?[-.94,.93]:[-.47,.47]) frontParts.push(g.box(x,h*.61,.998,.032,h*.58,.045,brass));
    frontParts.push(g.box(0,h*.35,1.015,width-.36,.024,.06,brass));
    if(realRooms){
      for(const y of [h*.19,h*.90]){
        frontParts.push(g.box(0,y,1.02,width-.33,h*(y<h*.3?.35:.15),.093,hue,{...edge,surface:'stucco'}));
      }
      if(i===0){
        frontParts.push(g.box(0,1.02,1.085,.79,1.81,.04,glass,{surface:'glass'}));
        frontParts.push(g.box(.29,1.04,1.116,.026,.20,.036,brass));
      }
    }
    fronts.push(frontParts);
    const window=g.box(.37,h*.66,-.959,1.16,h*.42,.028,0xffaa7f,{glow:.46});
    window.renderOrder=0;
    g.box(.37,h*.66,-.933,.034,h*.42,.03,ink);
    g.box(.37,h*.66,-.931,1.16,.027,.034,ink);
    if(i>0){
      const bedLength=realRooms?1.49:1.20;
      g.box(-.54,.326,.09,bedLength,.15,.66,plum,edge);
      g.box(-.54,.427,.09,bedLength,.09,.66,cream,edge);
      g.box(realRooms?-1.06:-.96,.497,.09,.3,.065,.51,0xffebce,edge);
      g.box(-.37,.492,.09,realRooms?.94:.73,.052,.65,hue);
      const wardrobeHeight=realRooms?1.74:.77;
      g.box(.97,.22+wardrobeHeight*.5,-.26,.48,wardrobeHeight,.41,plum,edge);
      for(const x of [.91,1.02]) g.box(x,.22+wardrobeHeight*.58,-.04,.035,.105,.05,brass);
      g.box(.58,.48,.55,.35,.51,.32,ink,edge);
      g.cylinder(.58,.78,.55,.13,.11,amber,neon);
    }
    return floor;
  }
  for(let i=0;i<6;i++) floors.push(module(i));
  const room=new THREE.Group();
  const reception=new THREE.Group();
  floors[0].add(room,reception);
  const bed=fixtures(room,{surfaces});
  const bedZ=realRooms?-.31:-.06;
  bed.box(-.47,.37,bedZ,1.54,.27,.82,pink,{...edge,surface:'vinyl'});
  bed.box(-.47,.54,bedZ,1.54,.16,.82,cream,edge);
  bed.box(-.99,.654,bedZ,.37,.09,.64,0xffecd0,edge);
  bed.box(-.195,.638,bedZ,1.02,.05,.81,mint,edge);
  const privacy=new THREE.Group();
  if(realRooms){
    bed.box(-1.24,.65,bedZ,.07,.85,.86,0x715e54,{...edge,surface:'wood'});
    bed.box(-1.218,.806,bedZ,.037,.279,.72,0xa7927f,{...edge,surface:'vinyl'});
    bed.box(-.612,.663,bedZ,.039,.023,.79,cream,{surface:'fabric'});
    bed.box(-.82,.229,bedZ+.55,1.09,.022,.52,0x8d8071,{surface:'fabric'});
    bed.box(-1.25,.52,bedZ-.52,.38,.59,.30,0x7d6153,{...edge,surface:'wood'});
    bed.box(-1.25,.824,bedZ-.52,.42,.058,.34,cream,{...edge,surface:'terrazzo'});
    bed.cylinder(-1.25,.921,bedZ-.53,.017,.158,brass);
    bed.cylinder(-1.25,1.025,bedZ-.53,.095,.11,cream,{surface:'fabric',glow:.23});
    room.add(privacy);
    const screen=fixtures(privacy,{surfaces});
    screen.box(0,1.12,.61,.72,1.76,.056,0xa98a75,{...edge,surface:'wood'});
    for(let i=-3;i<=3;i++) screen.box(i*.092,1.12,.645,.026,1.65,.024,brass);
  }
  const bath=new THREE.Group();
  room.add(bath);
  const wash=fixtures(bath,{surfaces});
  if(realRooms){
    wash.box(.61,1.13,-.54,.09,1.82,.84,cream,{...edge,surface:'terrazzo'});
    wash.box(1.08,.26,-.49,.76,.085,.96,cream,edge);
    wash.box(1.08,.31,-.53,.66,.025,.81,glass,edge);
    wash.box(1.11,1.81,-.943,.037,1.03,.052,brass);
    wash.box(1.11,2.19,-.84,.11,.04,.24,brass,edge);
    wash.box(1.11,2.17,-.73,.18,.026,.16,brass,edge);
    wash.box(1.13,.55,-.02,.53,.65,.40,mint,edge);
    wash.box(1.13,.899,-.02,.58,.055,.44,cream,edge);
    wash.box(1.13,.929,-.01,.31,.015,.22,glass,edge);
    wash.box(1.13,1.004,-.18,.04,.16,.047,brass,edge);
    wash.box(1.13,1.068,-.132,.034,.031,.115,brass,edge);
    for(const y of [.48,.66]){
      wash.box(1.13,y,.184,.47,.013,.015,ink,{surface:'metal'});
      wash.box(1.13,y+.066,.198,.106,.023,.037,brass,edge);
    }
    wash.box(1.12,1.64,-.963,.56,.66,.038,brass,edge);
    wash.box(1.12,1.64,-.939,.51,.60,.013,0x9da8a5,{surface:'glass'});
    for(let row=0;row<4;row++) for(let col=0;col<4;col++){
      wash.box(.74+col*.193,.464+row*.194,-.962,.185,.187,.023,
        [0x66868a,0x73928f,0x809894][(row+2*col)%3],{surface:'terrazzo'});
    }
    wash.box(1.41,.388,-.37,.012,.19,.33,cream,{surface:'terrazzo'});
    wash.box(1.41,.465,-.37,.018,.022,.33,0xc5b2a3,edge);
  }else{
    wash.box(.54,.78,-.02,.09,1.23,1.71,cream,{...edge,surface:'terrazzo'});
    wash.box(1.13,.38,.06,.60,.34,.79,cream,edge);
    wash.box(1.13,.563,.02,.45,.03,.60,glass,edge);
    wash.box(1.13,.643,-.26,.07,.165,.05,brass);
    wash.box(.99,.91,-.79,.62,.09,.27,cream,edge);
  }
  const wardrobe=new THREE.Group();
  room.add(wardrobe);
  const closet=fixtures(wardrobe,{surfaces});
  closet.box(-1.15,.79,-.62,.55,1.18,.56,plum,{...edge,surface:'wood'});
  for(const x of [-1.28,-1.02]) {
    closet.box(x,.81,-.322,.24,1.07,.045,mint,edge);
    closet.box(x+(x<-1.1?.065:-.065),.80,-.291,.027,.095,.023,brass);
  }
  const desk=fixtures(reception,{surfaces});
  const deskShift=realRooms?.42:0;
  const boardZ=realRooms?.13:-.97;
  desk.box(0,.56,.26+deskShift,1.68,.69,.58,pink,{...edge,surface:'wood'});
  desk.box(0,.947,.26+deskShift,1.82,.085,.69,cream,{...edge,surface:'terrazzo'});
  for(let i=-7;i<=7;i++) desk.box(i*.101,.57,.562+deskShift,.032,.59,.025,cream);
  if(realRooms){
    desk.box(0,1.38,.08,2.93,2.39,.09,0x718f8c,{...edge,surface:'stucco'});
    for(const x of [-1.325,1.325]) desk.box(x,1.42,.144,.098,2.24,.030,0x806a57,{surface:'wood'});
    desk.box(0,.266,.581+deskShift,1.69,.114,.045,0x64574f,{...edge,surface:'wood'});
    desk.box(0,.844,.577+deskShift,1.71,.028,.029,brass,{surface:'metal'});
    desk.box(-.55,1.017,.44+deskShift,.241,.055,.116,0x5b635f,{...edge,surface:'metal'});
    desk.box(-.55,1.15,.40+deskShift,.227,.228,.032,ink,{...edge,surface:'metal'}).rotation.x=-.10;
    desk.box(-.58,1.04,.70+deskShift,.175,.030,.132,0xe0c5a3,{...edge,surface:'wood'});
    desk.box(-.58,1.056,.70+deskShift,.143,.008,.113,0xf1dec0);
  }
  desk.box(0,1.29,boardZ,1.23,.66,.071,ink,edge);
  for(let i=0;i<8;i++) desk.box((i%4-1.5)*.23,1.16+Math.floor(i/4)*.23,boardZ+.056,.047,.094,.026,brass);
  desk.cylinder(.53,1.01,.44+deskShift,.082,.05,brass,edge);
  const roof=new THREE.Group();
  root.add(roof);
  const crown=fixtures(roof,{surfaces});
  crown.box(0,.105,0,3.51,.21,2.45,cream,edge);
  crown.box(0,.24,0,2.98,.12,2.16,mint,edge);
  crown.box(0,.47,-.24,1.50,.35,1.24,ink,edge);
  crown.box(0,.707,-.24,1.13,.17,1.01,pink,edge);
  crown.box(0,.872,-.24,.68,.16,.78,cream,edge);
  crown.box(0,1.01,-.24,.33,.14,.59,mint,edge);
  for(const x of [-.47,0,.47]) crown.box(x,.47,.395,.08,.24,.025,0x85fbd9,neon);
  const marquee=fixtures(reception);
  const marqueeY=realRooms?2.27:1.91;
  marquee.box(0,marqueeY,1.18,2.69,.18,.65,ink,edge);
  for(let i=-6;i<=6;i++) marquee.box(i*.189,marqueeY,1.51,.075,.068,.019,amber,neon);
  return {root,floors,update({appear=1,levels=1,bathroom=0,closetReveal=0,lobby=0,facade=true,privacySlide=0}){
    root.visible=appear>.004;
    root.scale.set(1,Math.max(.004,appear),1);
    for(const [i,floor] of floors.entries()){
      const shown=Math.min(1,Math.max(0,levels-i));
      floor.visible=shown>.003;
      floor.position.y=i===0?0:baseHeight+(i-1)*upperHeight;
      floor.scale.y=Math.max(.004,shown);
    }
    roof.position.y=baseHeight+Math.max(0,levels-1)*upperHeight;
    for(const parts of fronts) for(const part of parts) part.visible=facade;
    room.visible=realRooms||lobby<.6;
    privacy.visible=privacySlide>.005;
    privacy.position.x=-1.84+.72*privacySlide;
    bath.visible=bathroom>.005;
    bath.scale.y=Math.max(.005,bathroom);
    wardrobe.visible=closetReveal>.005;
    wardrobe.scale.y=Math.max(.005,closetReveal);
    reception.visible=lobby>.004;
    reception.scale.y=Math.max(.004,lobby);
  }};
}

export function decoElevatorLobby(scene,surfaces,fixtures=cartoonFixtures) {
  const g=fixtures(scene,{surfaces});
  g.box(0,-.121,0,13,.24,12,0xb68491,{surface:'terrazzo'});
  g.box(0,1.85,-2.1,11,3.7,.22,plum,{surface:'stucco'});
  g.box(0,.305,-1.95,11,.61,.16,mint,{surface:'terrazzo'});
  g.box(0,3.57,-1.92,11,.15,.22,cream,edge);
  for(let x=-5.3;x<6;x+=.33) g.box(x,1.94,-1.955,.052,2.5,.063,0x825a80);
  for(let i=0;i<4;i++) g.box(0,.004,-.8+i*.75,6,.008,.035,cream);
  for(const x of [-2.9,2.9]){
    g.box(x,1.28,-1.78,.14,2.55,.15,ink);
    g.box(x,2.18,-1.66,.24,.44,.05,amber,neon);
    props.planter(g,x,-.9);
  }
  g.box(0,1.38,-1.80,1.97,2.83,.21,cream,edge);
  g.box(0,1.31,-1.65,1.67,2.61,.16,ink,edge);
  for(const x of [-.405,.405]){
    g.box(x,1.28,-1.547,.786,2.5,.042,mint,{...edge,surface:'metal'});
    for(const j of [-.215,0,.215]) g.box(x+j,1.24,-1.516,.023,2.17,.023,brass);
  }
  g.box(.247,.91,-1.486,.24,.77,.035,cream,edge).rotation.z=-.18;
  g.box(.247,.95,-1.46,.16,.062,.021,pink).rotation.z=-.18;
  g.box(0,2.99,-1.74,.72,.28,.18,ink,edge);
  const disabled=new THREE.Group();
  disabled.position.set(0,2.99,-1.634);
  scene.add(disabled);
  const signal=fixtures(disabled);
  for(const angle of [-.76,.76]) signal.box(0,0,0,.035,.178,.026,0xff4f66,{glow:1.35}).rotation.z=angle;
  return disabled;
}
