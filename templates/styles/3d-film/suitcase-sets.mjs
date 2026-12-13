import * as T from 'three';
import {buildFixtures} from './home-adapter.mjs';
import {boardwalkLevel,buildBoardwalk} from './shared-vice/boardwalk.mjs';
import {luggageRobot} from './shared-vice/luggage.mjs';
import {modularDecoHotel} from './shared-vice/deco-hotel.mjs';
import {props} from './shared-vice/sets.mjs';
import {buildHotelElevator} from './elevator.mjs';
import {detailTravelCase} from './travel-case-finish.mjs';

const edge={outline:true};
const metal={outline:true,surface:'metal'};
const flat=()=>0;
export const carryOnScale=.58;
const roomWidthScale=1.30, roomDepthScale=1.37;
const hotelOptions={baseHeight:2.74,upperHeight:2.58,realRooms:true};

function travelCase(){
  const caseModel=detailTravelCase(luggageRobot(null,filmFixtures));
  caseModel.root.scale.setScalar(carryOnScale);
  return caseModel;
}

function humanHotel(){
  const hotel=modularDecoHotel(null,filmFixtures,hotelOptions);
  return {...hotel,update(config){
    hotel.update(config);
    hotel.root.scale.x=roomWidthScale;
    hotel.root.scale.z=roomDepthScale;
  }};
}

function travelLounger(parent){
  const root=new T.Group();
  parent.add(root);
  const g=filmFixtures(root);
  const trim=0x554653, cushion=0xc07865, upholstery={outline:true,surface:'vinyl'};
  g.box(0,.025,.05,.89,.086,.67,trim,metal);
  g.box(0,.103,.05,.79,.118,.64,cushion,upholstery);
  for(const x of [-.44,.44]) g.box(x,.227,.035,.065,.063,.59,trim,metal);
  const step=new T.Group();
  root.add(step);
  const footrest=filmFixtures(step);
  footrest.box(0,-.51,.60,.59,.053,.19,trim,metal);
  for(const x of [-.24,.24]) footrest.box(x,-.265,.49,.045,.49,.065,trim,metal).rotation.x=.30;
  const back=new T.Group();
  back.position.set(0,.094,-.25);
  root.add(back);
  const b=filmFixtures(back);
  b.box(0,.492,0,.78,.97,.074,trim,metal);
  b.box(0,.484,.046,.73,.93,.078,cushion,upholstery);
  b.box(0,.834,.098,.53,.23,.084,0xe9c5a4,upholstery);
  const rest=new T.Group();
  root.add(rest);
  const f=filmFixtures(rest);
  f.box(0,.034,.029,.78,.072,.52,trim,metal);
  f.box(0,.100,.029,.74,.077,.51,0xe6bfac,upholstery);
  const stabilizers=new T.Group();
  root.add(stabilizers);
  const feet=filmFixtures(stabilizers);
  for(const side of [-1,1]){
    feet.cylinder(side*.31,-.393,-.79,.034,.75,trim,metal).rotation.x=-.13;
    feet.box(side*.31,-.777,-.85,.16,.045,.19,trim,metal);
  }
  return {root,update(seat,bed){
    root.visible=seat>.003;
    root.scale.y=Math.max(.003,seat);
    back.rotation.x=-1.56*bed;
    step.visible=bed<.46;
    const extended=T.MathUtils.clamp((bed-.45)/.55,0,1);
    rest.visible=extended>.003;
    rest.position.z=.35+.23*extended;
    rest.scale.z=Math.max(.003,extended);
    const support=T.MathUtils.clamp((bed-.55)/.40,0,1);
    stabilizers.visible=support>.003;
    stabilizers.scale.set(1,Math.max(.003,support),Math.max(.003,support));
    stabilizers.position.y=-.051*support;
  }};
}

// The mechanisms share the same geometry and motion across the two styles.
// The Film fixtures add bevels, roughness and the environment's material maps.
function filmFixtures(group){
  const g=buildFixtures(group);
  return {
    ...g,
    box:(x,y,z,w,h,d,color,options)=>g.box(x,y,z,w,h,d,color,options
      ?? (Math.min(w,h,d)>=.06?{outline:true,surface:'metal'}:undefined)),
  };
}

export const travelProps={
  travelCase:{name:'Rolling travel case',build(group){
    const bag=travelCase();
    group.add(bag.root);
    bag.update({time:0});
  }},
  travelRobot:{name:'Travel case robot with wardrobe',build(group){
    const bag=travelCase();
    group.add(bag.root);
    bag.update({time:0,motor:true,eye:true,legSpan:1,lift:.36,open:1,spread:1});
  }},
  travelHotel:{name:'Modular travel hotel',build(group){
    const hotel=humanHotel();
    group.add(hotel.root);
    hotel.update({levels:6,lobby:1});
  }},
};

function plaza(group,stairs){
  const g=buildFixtures(group);
  buildBoardwalk(g,props,{stairs,detail:true});
  const level=stairs?boardwalkLevel:flat;
  const bag=travelCase();
  group.add(bag.root);
  const hotel=stairs?null:humanHotel();
  const chair=stairs?null:travelLounger(group);
  if(hotel){
    hotel.root.position.z=-.52;
    group.add(hotel.root);
  }
  // Tall bands and street furniture give the longer shots scale and parallax.
  for(const x of [-4.3,4.5]){
    const y=stairs?boardwalkLevel(-4.57):0;
    g.box(x,y+.14,-4.57,1.10,.28,.91,0xbb9c89,{surface:'concrete'});
    g.box(x,y+.32,-4.57,1.19,.085,1.03,0xc39376,edge);
  }
  let bottle,key;
  if(!stairs){
    bottle=new T.Group();
    key=new T.Group();
    key.scale.setScalar(.43);
    group.add(bottle,key);
    const b=filmFixtures(bottle);
    b.cylinder(0,.109,0,.075,.21,0xb86f5f,metal);
    b.cylinder(0,.234,0,.051,.047,0xe1b98a,metal);
    b.box(0,.121,.067,.089,.080,.015,0xe3c09a,edge);
    const k=filmFixtures(key);
    k.cylinder(0,0,0,.075,.022,0xd6a04c,metal).rotation.x=Math.PI/2;
    k.cylinder(0,0,.013,.023,.009,0x443b2d,metal).rotation.x=Math.PI/2;
    k.box(.113,0,0,.164,.037,.024,0xe0ac51,metal);
    k.box(.178,-.028,0,.037,.051,.019,0xe0ac51,metal);
  }
  const demo=stairs
    ?{luggage:{x:0,z:-.57,yaw:-.22}}
    :{building:{levels:6,lobby:1}};
  return {target:[0,.78,0],animate(time,{mechanism=demo}){
    const {luggage,building,looseBottle,roomKey}=mechanism;
    bag.root.visible=Boolean(luggage);
    if(chair) chair.root.visible=false;
    if(luggage){
      const {x=0,z=0,y=level(z),yaw=0,seat=0,bed=0,...state}=luggage;
      bag.root.position.set(x,y,z);
      bag.root.rotation.y=yaw;
      bag.update({time,levelAt:level,baseY:y,...state});
      if(chair){
        chair.root.position.set(x,y+(1.086+(state.lift??0))*carryOnScale,z);
        chair.root.rotation.y=yaw;
        chair.update(seat,bed);
      }
    }
    if(hotel){
      hotel.root.visible=Boolean(building);
      if(building) hotel.update(building);
      bottle.visible=Boolean(looseBottle);
      if(looseBottle){
        bottle.position.fromArray(looseBottle.position);
        bottle.rotation.z=looseBottle.roll;
      }
      key.visible=Boolean(roomKey);
      if(roomKey){
        key.position.fromArray(roomKey.position);
        key.rotation.set(-Math.PI/2,0,roomKey.roll);
      }
    }
  }};
}

export const suitcaseSets={
  suitcaseSteps:{label:'Coastal steps and crosswalk',look:'golden',outdoor:true,
    preview:{from:[1.1,1.11,3.18],to:[.91,.98,2.96],aim:[0,.55,-.55],fov:43},build:g=>plaza(g,true)},
  suitcasePlaza:{label:'Coastal terrace and travel hotel',look:'day',outdoor:true,
    preview:{from:[8.5,7.8,25.4],to:[7.7,7.62,24.9],aim:[0,8,-.49],fov:43},build:g=>plaza(g,false)},
  suitcaseLift:{label:'Travel hotel elevator',look:'night',build:buildHotelElevator,
    preview:{from:[1.45,1.87,4.15],to:[1.10,1.75,3.80],aim:[0,1.42,-1.56],fov:42}},
};
