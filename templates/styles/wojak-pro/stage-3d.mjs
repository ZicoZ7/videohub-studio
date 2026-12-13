import {
  DirectionalLight, Group, HemisphereLight, MeshBasicMaterial, OrthographicCamera,
  PCFShadowMap, Scene, Vector3, WebGLRenderer,
} from 'three';
import {paper} from '../wojak/sets.mjs';
import {makeWorkshop} from './props-3d.mjs';
import {nativeSets,buildLocation} from './locations-3d.mjs';

const looks={
  day:{key:'#ffe8c6',fill:'#e0e9e7',strength:2.7,ambient:1.25,sky:['#8eafba','#e5d7af'],tint:[1.07,1.02,.91],actor:.97},
  golden:{key:'#ffbc75',fill:'#ccd0df',strength:3.3,ambient:1.07,sky:['#c88686','#f6c387'],tint:[1.16,.94,.77],actor:.93},
  overcast:{key:'#d5e6ed',fill:'#c8d6df',strength:1.78,ambient:1.42,sky:['#8699ab','#bbc4c3'],tint:[.91,.99,1.09],actor:.89},
  night:{key:'#efb976',fill:'#8998c4',strength:1.65,ambient:.77,sky:['#202944','#4c5974'],tint:[.95,.93,1.14],actor:.71},
  rain:{key:'#baccde',fill:'#9bb0be',strength:1.55,ambient:1.18,sky:['#71859c','#a3aeba'],tint:[.88,.98,1.13],actor:.88},
  snow:{key:'#d6e6f0',fill:'#c3d8e9',strength:1.77,ambient:1.31,sky:['#889caa','#d9e7e5'],tint:[.94,1.01,1.10],actor:.95},
};
const lookAliases={daylight:'day',dusk:'golden',sunset:'golden',clear:'day'};
const modes=['bold','room','illustrated'];
const daylight=(frame,seed)=>((frame+seed)%1+1)%1;

function exterior(workshop) {
  const source=Object.assign(document.createElement('canvas'),{width:640,height:400});
  const ctx=source.getContext('2d');
  const map=workshop.map(source);
  const sky=new MeshBasicMaterial({map});
  const drops=Object.assign(document.createElement('canvas'),{width:640,height:400});
  const precipitationContext=drops.getContext('2d');
  const dropsMap=workshop.map(drops);
  const precipitation=new MeshBasicMaterial({map:dropsMap,transparent:true,depthWrite:false});
  let lastSky;
  function weather(look,kind,time) {
    const {width:w,height:h}=source;
    if(lastSky!==look.sky[0]+kind) {
      lastSky=look.sky[0]+kind;
      const sky=ctx.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,look.sky[0]);sky.addColorStop(1,look.sky[1]);
      ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
      if(kind==='clear') {
        ctx.fillStyle=look===looks.night?'#e1dfca':'#f4dfaa';
        ctx.beginPath();ctx.arc(451,83,look===looks.night?29:33,0,Math.PI*2);ctx.fill();
      }
      map.needsUpdate=true;
    }
    precipitationContext.clearRect(0,0,w,h);
    if(kind==='rain'||kind==='snow') for(let i=0;i<(kind==='rain'?110:77);i++) {
      const seed=(i*53%139)/139;
      const timeShift=time*(kind==='rain'?.97+seed*.34:.13+seed*.16);
      const q=daylight(timeShift,i*.371);
      const x=daylight(i*.618+q*(kind==='rain'?-.12:.03)+Math.sin(time*.9+i)*.014,1)*w;
      const y=q*h;
      if(kind==='rain') {
        precipitationContext.strokeStyle=i%6===0?'#e1eef1a8':'#d7e9ef62';precipitationContext.lineWidth=i%6===0?2:1;
        precipitationContext.beginPath();precipitationContext.moveTo(x,y);precipitationContext.lineTo(x-7-seed*7,y+19+seed*25);precipitationContext.stroke();
      } else {
        precipitationContext.fillStyle=i%4===0?'#f6f8efc9':'#f6f8ef7d';
        precipitationContext.beginPath();precipitationContext.arc(x,y,1.1+seed*2.8,0,6.29);precipitationContext.fill();
      }
    }
    dropsMap.needsUpdate=true;
  }
  return {sky,precipitation,weather};
}

function screenPoint(camera,width,height,{x=0,y=0,z=0}) {
  const projection=new Vector3(x,-y,z).project(camera);
  return [(projection.x*.5+.5)*width,(.5-projection.y*.5)*height];
}

function graphics(ctx,list,camera,width,height,frame,fps) {
  for(const item of list??[]) {
    if(frame<(item.from??0)||frame>=(item.to??Infinity)) continue;
    const [x,y]=screenPoint(camera,width,height,item.anchor??{});
    const scale=width/720, progress=Math.min(1,(frame-(item.from??0))/(fps*.20));
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.globalAlpha=progress;
    ctx.lineWidth=1.65;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=item.color??'#433d36';
    if(item.type==='ping') {
      const pulse=(frame/fps*2.3)%1;
      for(const direction of [-1,1]) {
        for(let i=0;i<2;i++) {
          const dist=(item.size??12)+i*4+pulse*2;
          ctx.beginPath();ctx.arc(0,0,dist,direction<0?2.53:-.62,direction<0?3.74:.62);ctx.stroke();
        }
      }
    } else if(item.type==='label'&&item.text) {
      ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      const w=ctx.measureText(item.text).width+19;
      ctx.beginPath();ctx.roundRect(-w/2,-24,w,22,5);ctx.fillStyle='#f8efcf';ctx.fill();ctx.stroke();
      ctx.fillStyle=item.color??'#433d36';ctx.fillText(item.text,0,-13);
    } else if(item.type==='arrow') {
      ctx.beginPath();ctx.moveTo(0,-25);ctx.lineTo(0,-5);ctx.lineTo(-4,-10);
      ctx.moveTo(0,-5);ctx.lineTo(4,-10);ctx.stroke();
    }
    ctx.restore();
  }
}

export function createStage3d(settings,paintActors) {
  let renderer,workshop,roomModel,windowArt;
  let preview={};
  const shotProps=new Map(),locations=new Map();
  const width=settings.width,height=settings.height;
  const scene=new Scene();
  const camera=new OrthographicCamera(-360,360,200,-200,1,1600);
  const actorLayer=new Group(),propLayer=new Group();
  const key=new DirectionalLight('#ffe8c6',2.7);
  key.position.set(212,285,166);key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-400,right:400,bottom:-360,top:360,near:1,far:900});
  key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.27;key.shadow.bias=-.00013;key.shadow.radius=4.1;
  const fill=new HemisphereLight('#d6e8e9','#8c7760',1.2);
  scene.add(actorLayer,propLayer,key,fill);

  function prepare() {
    if(renderer) return;
    renderer=new WebGLRenderer({alpha:true,antialias:true});
    renderer.setSize(width,height,false);
    renderer.setClearColor('#000000',0);
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=PCFShadowMap;
    workshop=makeWorkshop();
    windowArt=exterior(workshop);
  }

  function draw(ctx,{shot,actors,props,camera:view,frame,fps}) {
    const locationKey=shot.set??'study';
    const location=nativeSets[locationKey];
    if(!location) throw new Error('Unknown Wojak Pro location: '+locationKey);
    const selectedMode=preview.backgroundMode??shot.backgroundMode??settings.backgroundMode;
    if(selectedMode&&!modes.includes(selectedMode)) throw new Error('Unknown Wojak Pro background mode: '+selectedMode);
    const bold=['bold','illustrated'].includes(selectedMode)||!location.shell||shot.prop3d;
    prepare();
    if(roomModel) {
      roomModel.room.visible=false;
      roomModel.furniture.visible=false;
    }
    const modelKey=locationKey==='study3d'?'study':locationKey;
    if(!locations.has(modelKey)) {
      const built=buildLocation(modelKey,workshop,windowArt);
      locations.set(modelKey,built);
      scene.add(built.room,built.furniture);
    }
    roomModel=locations.get(modelKey);
    roomModel.room.visible=!bold;
    roomModel.furniture.visible=!shot.prop3d;
    const opt=preview.lighting??shot.lighting??settings.lighting??(shot.weather==='rain'?'rain':'day');
    const keyName=lookAliases[opt]??opt;
    const look=looks[keyName];
    if(!look) throw new Error('Unknown Wojak Pro lighting: '+opt);
    const weather=preview.weather??shot.weather??settings.weather??(['rain','snow','overcast'].includes(keyName)?keyName:'clear');
    if(!['clear','overcast','rain','snow'].includes(weather)) throw new Error('Unknown Wojak Pro weather: '+weather);
    if(roomModel.lampLight) roomModel.lampLight.intensity=look===looks.night?19800:look===looks.golden?5800:1600;
    key.color.set(look.key);key.intensity=look.strength;
    fill.color.set(look.fill);fill.intensity=look.ambient;
    if(roomModel.room.visible&&location.window) windowArt.weather(look,weather,frame/fps);
    if(bold) {
      ctx.fillStyle=preview.background??shot.background??settings.background??paper;
      ctx.fillRect(0,0,width,height);
    }

    const size=360/view.zoom;
    const targetX=view.x,targetY=-view.y;
    const orbit=shot.orbit??location.orbit??.08;
    const heightAngle=shot.elevation??location.elevation??.13;
    camera.position.set(targetX+Math.sin(orbit)*610,targetY+heightAngle*610,Math.cos(orbit)*610);
    camera.lookAt(targetX,targetY,0);
    Object.assign(camera,{left:-size,right:size,top:size*height/width,bottom:-size*height/width});
    camera.updateProjectionMatrix();camera.updateMatrixWorld();

    if(!shotProps.has(shot)) {
      const placed=props.map(data=>{
        const model=workshop.prop(data.id,data.text);
        const z=data.z??0;
        const y=location.supports[data.placement]??-(data.y??0);
        model.position.set(data.x??0,y,z);
        model.rotation.y=data.angle??0;
        model.scale.setScalar(data.scale??1);
        return {data,model};
      });
      shotProps.set(shot,placed);
    }
    propLayer.clear();
    for(const {data,model} of shotProps.get(shot)){
      model.position.x=(data.x??0)+(data.cue==='buzz'?Math.sin(frame*2.82)*.87:0);
      propLayer.add(model);
    }
    actorLayer.clear();
    paintActors(actorLayer,actors,frame,fps,{
      tint:look.tint,strength:look.actor,direction:[.48,.68,.59],
    });
    renderer.render(scene,camera);
    ctx.drawImage(renderer.domElement,0,0,width,height);
    graphics(ctx,shot.graphics,camera,width,height,frame,fps);
    return true;
  }

  return {
    draw,setEnvironment(value){preview=value;},
    dispose() {
      if(!renderer) return;
      for(const {room,furniture} of locations.values()) {workshop.dispose(room);workshop.dispose(furniture);}
      for(const placed of shotProps.values()) for(const {model} of placed) workshop.dispose(model);
      windowArt.sky.dispose();windowArt.precipitation.dispose();
      workshop.release();
      key.shadow.map?.dispose();
      renderer.dispose();renderer.forceContextLoss();
    },
  };
}
