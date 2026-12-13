import {createWojakScene,showcase as basicShowcase} from '../wojak/scene.mjs';
import {drawActor} from '../wojak/stage-cast.mjs';
import {heightMultiplier} from './studio.mjs';
import {createCharacterRenderer} from './volume.mjs';
import {cast,animals,personOptions} from '../wojak/cast.mjs';
import {gaitRates} from './gait.mjs';
import {createStage3d} from './stage-3d.mjs';
import {nativeSets} from './locations-3d.mjs';

export {defaultShot} from '../wojak/scene.mjs';
const studioProps=basicShowcase.map(shot=>shot.name.startsWith('Prop · ')?{
  ...shot,prop3d:true,framing:shot.props[0].id==='laptop'?{zoom:1.14,y:-65}:
    shot.props[0].id==='calendar'?{zoom:1.10,y:-65}:{zoom:1.22,y:-18},orbit:.27,elevation:.32,
  props:shot.props.map(item=>({...item,scale:({phone:6.2,timer:6.2,barbell:2.4})[item.id]??3.3,
    angle:item.id==='phone' ? -.32 : .15}))}:shot);
const studyGraphics=[{type:'ping',anchor:{x:74,y:25,z:41},from:15,to:100,size:16}];
export const showcase=[...studioProps,
  {name:'Demo · Moss, Staple and Pebble moving',set:'diagram',frames:105,actors:[
    {id:'moss',x:-173,y:95,scale:1.45,pose:'move',animate:true,travel:12},
    {id:'staple',x:8,y:86,scale:1.65,pose:'move',animate:true,facing:-1},
    {id:'pebble',x:167,y:95,scale:1.35,pose:'move',animate:true,travel:8},
  ]},
  {name:'Demo · Parcel, Static and Chalk in flight',set:'diagram',frames:120,actors:[
    {id:'parcel',x:-198,y:22,scale:1.45,pose:'flight',animate:true,travel:17},
    {id:'static',x:-16,y:-24,scale:1.5,pose:'flight',animate:true,travel:14},
    {id:'chalk',x:161,y:77,scale:1.65,pose:'flight',animate:true,facing:-1},
  ]},
  {name:'Demo · Wojak Pro walk from the side',set:'diagram',frames:86,actors:[
    {id:'micah',x:-182,y:137,scale:.78,pose:'walk',animate:true,travel:119,yaw:Math.PI/2},
  ]},
  {name:'Demo · Wojak Pro run from the side',set:'diagram',frames:42,actors:[
    {id:'rina',x:-176,y:138,scale:.78,pose:'run',animate:true,travel:298,yaw:Math.PI/2,parts:{outfit:'sports'}},
  ]},
  {name:'Demo · Anger and exertion close-up',set:'diagram',frames:120,framing:{zoom:1.58,y:-67},actors:[
    {id:'micah',x:-95,y:335,scale:1.45,yaw:.24,mood:'angry',
      emotionCues:[{at:0,value:0},{at:2.2,value:1}],exertion:.78},
    {id:'rina',x:95,y:335,scale:1.45,yaw:-.32,mood:'embarrassed',
      emotionCues:[{at:0,value:.10},{at:1.6,value:.88}],exertion:.05},
  ]},
  {name:'Demo · Run and recovery',set:'diagram',frames:144,actors:[
    {id:'rina',x:-92,y:135,pose:'run',yaw:.83,animate:true,parts:{outfit:'sports'},
      exertionCues:[{at:0,value:.10},{at:4.5,value:.88}]},
    {id:'micah',x:109,y:135,pose:'stand',yaw:-.35,mood:'tired',
      exertionCues:[{at:0,value:.93},{at:4.5,value:.20}]},
  ]},
  {name:'3D Study · Day',set:'study3d',frames:120,framing:{x:0,y:-18,zoom:1.05},
    lighting:'day',weather:'clear',graphics:studyGraphics},
  {name:'3D Study · Rain at night',set:'study3d',frames:120,framing:{x:17,y:-19,zoom:1.10},
    lighting:'night',weather:'rain',graphics:studyGraphics},
  {name:'Locker-room refill station',set:'refill',frames:88,actors:[],props:[],
    framing:{x:-15,y:-33,zoom:2.24},lighting:'day',orbit:.23,elevation:.28},
  {name:'Entryway review wall',set:'reviewWall',frames:110,actors:[],props:[],
    framing:{x:3,y:-51,zoom:2.11},lighting:'day',orbit:-.20,elevation:.24},
  {name:'Study window detail',set:'study3d',frames:90,actors:[],props:[],
    framing:{x:209,y:-115,zoom:2.34},orbit:.29,elevation:.08,lighting:'overcast',weather:'rain'},
  {name:'3D Study · Bold cream',set:'study3d',frames:120,framing:{x:0,y:-18,zoom:1.05},
    backgroundMode:'bold',lighting:'golden',graphics:[...studyGraphics,
      {type:'label',text:'Phone buzzing',anchor:{x:99,y:23,z:41},from:32,to:103}]},
];

export function createWojakProScene(canvas, settings) {
  const characterRenderer=createCharacterRenderer();
  const shotLimits=new WeakMap();
  function timed(actor,frame,fps) {
    const rate=cast[actor.id]&&gaitRates[actor.pose];
    return rate&&actor.animate?
      {...actor,stride:actor.stride??((actor.phase??0)+(frame/fps+(actor.timeOffset??0))*rate),
        x:(actor.x??0)+(actor.travel??0)*frame/fps*(actor.facing??1)}:actor;
  }
  const stage=createStage3d(settings,(group,actors,frame,fps,lighting)=>{
    const place=(ctx,spec,options)=>characterRenderer.placeOnStage(group,spec,options,heightMultiplier,lighting);
    for(const [index,actor] of actors.entries()) {
      drawActor(null,{...timed(actor,frame,fps),renderSlot:index,effectTime:frame/fps},frame,fps,
        settings.castBody?.[actor.id],heightMultiplier,place,place);
    }
  });
  try {
    const scene=createWojakScene(canvas,settings,{
      heightMultiplier,headroom:62,
      drawStage:stage.draw,
      resolveSet(shot) {
        const key=shot.set??'study';
        if(!Object.hasOwn(nativeSets,key)) throw new Error('Unknown Wojak Pro location: '+key);
        return nativeSets[key];
      },
      fitCamera(camera,shot,actors) {
        const target=nativeSets[shot.set??'study'].target;
        if(target&&(!shot.actors||!shot.camera||shot.set==='tabletop')) {
          Object.assign(camera,target);
          return;
        }
        if(shot.framing?.y!==undefined||shot.framing?.zoom!==undefined||!actors.length) return;
        if(!shotLimits.has(shot)) {
          const limits=actors.map(actor=>characterRenderer.measure(cast[actor.id]??animals[actor.id],
            personOptions({...actor,parts:{...settings.castBody?.[actor.id],
              ...(actor.outfit&&{outfit:actor.outfit}),...actor.parts}}),heightMultiplier));
          shotLimits.set(shot,{top:Math.min(...limits.map(limit=>limit.top))-12,
            bottom:Math.max(...limits.map(limit=>limit.bottom))+10});
        }
        const {top,bottom}=shotLimits.get(shot);
        const halfFrame=settings.height/(settings.width/720)/2;
        const push=Math.max(0,shot.push??0);
        const wide=!shot.camera||shot.camera==='wide';
        if(wide) camera.zoom=Math.min(camera.zoom,Math.max(.2,2*halfFrame/(bottom-top)-push));
        const half=halfFrame/(camera.zoom+push);
        if(wide) camera.y=Math.max(camera.y,bottom-half);
        camera.y=Math.min(camera.y,top+half);
      },
    });
    return {...scene,
      setLook(lighting,frame){stage.setEnvironment({lighting:lighting||undefined});scene.drawFrame(frame);},
      setEnvironment(options,frame){stage.setEnvironment(options);scene.drawFrame(frame);},
      dispose(){stage.dispose();characterRenderer.dispose();scene.dispose();},
    };
  } catch (error) {
    stage.dispose();
    characterRenderer.dispose();
    throw error;
  }
}
