import {prepareArcAssets,createArcSurface,drawFloatingArc,drawArcMascot,drawArcBubble,loadNativeChart,interpolateArcData} from './assets.mjs';
import {ARC_FACES,ARC_CLIPS,ARC_COSTUME_LAYERS} from './app-art.mjs';
import {chartCatalog} from './chart-catalog.mjs';
import {gpsStudies,createGpsScene} from './gps-studies.mjs';
import {arenaStudies,createArenaScene} from './arena-studies.mjs';
import {homeFocusStudies,createHomeFocusScene} from './home-focus-studies.mjs';
const fps=30,duration=5.6;
const humanize=s=>s.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
export const arcGroups=[
 {label:'Spatial examples',options:[['overview','Health overview'],['energy','Today Energy'],['coach','Arc speaks'],['stack','Layered spatial UI']]},
 {label:'GPS and route sharing',options:Object.values(gpsStudies).map(s=>[s.study,s.label])},
 {label:'Home, Stamps and LockIn Time',options:Object.values(homeFocusStudies).map(s=>[s.study,s.label])},
 {label:'Huss Arena and workouts',options:Object.values(arenaStudies).map(s=>[s.study,s.label])},
 {label:'Health and Food charts',options:chartCatalog.filter(e=>!/-[37]0?d$/.test(e.id)).map(e=>['chart:'+e.id,e.label])},
 {label:'7-day reports',options:chartCatalog.filter(e=>e.id.endsWith('-7d')).map(e=>['chart:'+e.id,e.label])},
 {label:'30-day reports',options:chartCatalog.filter(e=>e.id.endsWith('-30d')).map(e=>['chart:'+e.id,e.label])},
 {label:'Arc accessories',options:[['costume:none','Default'],['costume:flower','Flower'],...Object.keys(ARC_COSTUME_LAYERS).map(s=>['costume:'+s,humanize(s)])]},
 {label:'Arc expressions',options:Object.keys(ARC_FACES).map(s=>['face:'+s,humanize(s)])},
 {label:'Arc movements',options:Object.keys(ARC_CLIPS).map(s=>['move:'+s,humanize(s)])},
];
export const arcStudies={...Object.fromEntries(arcGroups.flatMap(g=>g.options).map(([study,label])=>[study,{study,label,fps,duration:study==='stack'?8:duration,durationInFrames:Math.round(fps*(study==='stack'?8:duration))}])),...gpsStudies,...homeFocusStudies,...arenaStudies};
const E=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
function polygon(c,pts,fill){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill()}
function rect(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function line(c,x1,y1,x2,y2,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function backdrop(c,t,study){const g=c.createLinearGradient(0,0,720,1280);g.addColorStop(0,'#202b36');g.addColorStop(.53,'#0c151e');g.addColorStop(1,'#080a0d');c.fillStyle=g;c.fillRect(0,0,720,1280);
 const light=c.createRadialGradient(146,100,30,160,380,780);light.addColorStop(0,'rgba(151,188,217,.21)');light.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=light;c.fillRect(0,0,720,1280);
 c.save();c.translate((t-2)*-5,0);for(let i=0;i<5;i++){rect(c,40+i*75,80,66,455,2,'#18242c','#344550');line(c,46+i*75,80,46+i*75,535,'#526372',1)}
 polygon(c,[[0,795],[720,660],[720,1280],[0,1280]],'#23282c');polygon(c,[[0,778],[720,640],[720,677],[0,815]],'#52575a');for(let i=0;i<23;i++){const y=840+i*24;line(c,0,y,720,y-144,'rgba(255,255,255,.04)')}c.restore();
 rect(c,575,354,13,300,5,'#343f46');rect(c,528,645,106,15,7,'#343f46');polygon(c,[[508,315],[655,315],[620,375],[532,375]],'#6b747c')
}
function base(c,canvas,t,study){c.setTransform(canvas.width/720,0,0,canvas.height/1280,0,0);c.clearRect(0,0,720,1280);backdrop(c,t,study)}
function card(c,frame,t,{x=360,y=392,width=620,exitAt=4.85,yaw=4,roll=0,anchor={x:360,y:675}}={}){width=Math.min(width,630*frame.width/frame.height);drawFloatingArc(c,frame,{x,y,width,t,enter:1,exitAt,exit:.55,yaw,roll,anchor})}
function stackedScene(canvas,settings){const c=canvas.getContext('2d'),overview=createArcSurface('overview'),energy=createArcSurface('energy'),coach=createArcSurface('coach');
return {ready:prepareArcAssets(),drawFrame(i){
 const t=i/fps,cardMode=settings.cardMode;
 base(c,canvas,t,'stack');
 const a=overview.draw({...interpolateArcData({recovery:68,sleep:78,strain:44},{recovery:82,sleep:88,strain:54},E((t-1.3)/1.4)),cardMode});
 const b=energy.draw({score:Math.round(62+12*E((t-2.3)/1.6)),cardMode});
 card(c,b,t-.35,{x:438,y:485,width:455,exitAt:3.55,yaw:-12,roll:2});
 card(c,a,t,{x:308,y:278,width:535,exitAt:3.8,yaw:13,roll:-1});
 card(c,b,t-4.05,{x:360,y:285,width:560,exitAt:3.3,yaw:3});
 const bubble=coach.draw({speech:'A steady bedtime helps build a useful baseline.',face:'pleased',move:'nod',costume:'nightcap',t:Math.max(0,t-4.05)});
 drawFloatingArc(c,bubble,{x:360,y:510,width:580,t:t-4.05,enter:.22,exitAt:3.45,exit:.5,unfold:false,reveal:'none',anchor:{x:360,y:570}})
}}}
function mascotScene(canvas,settings){const c=canvas.getContext('2d'),[mode,key]=settings.study.split(':'),face=mode==='face'?key:mode==='move'&&key==='celebrate'?'pleased':'default',move=mode==='move'?key:mode==='face'?'nod':'leanIn',costume=mode==='costume'&&key!=='none'&&key!=='flower'?key:null,gender=key==='flower'?'female':null;
 return {ready:prepareArcAssets(),drawFrame(i){const t=i/fps;c.setTransform(canvas.width/720,0,0,canvas.height/1280,0,0);const g=c.createLinearGradient(0,0,720,1280);g.addColorStop(0,'#101820');g.addColorStop(1,'#05080b');c.fillStyle=g;c.fillRect(0,0,720,1280);const fade=E(t/.45)*(1-E((t-4.85)/.65));c.save();c.globalAlpha=fade;
  drawArcMascot(c,182,224,356,{face,move,costume,gender,t:Math.max(0,t-.4),tapAt:2.05});
  c.restore()
 }}
}
export function createArcAssetsScene(canvas,settings){
 const study=settings.study;
 if(gpsStudies[study])return createGpsScene(canvas,settings);
 if(homeFocusStudies[study])return createHomeFocusScene(canvas,settings);
 if(arenaStudies[study])return createArenaScene(canvas,settings);
 if(study==='stack')return stackedScene(canvas,settings);
 if(/^(face|costume|move):/.test(study))return mascotScene(canvas,settings);
 const c=canvas.getContext('2d');
 if(study.startsWith('chart:')){
  const entry=chartCatalog.find(e=>e.id===study.slice(6));let native;
  return {ready:Promise.all([prepareArcAssets(),loadNativeChart(entry).then(v=>native=v)]),drawFrame(i){const t=i/fps;base(c,canvas,t,study);const frame=native.draw(E((t-1.25)/2.45),{cardMode:settings.cardMode});card(c,frame,t,{y:395,yaw:5*Math.sin(t*.62)})}}
 }
 const surface=createArcSurface(study);
 return {ready:prepareArcAssets(),drawFrame(i){
 const t=i/fps;base(c,canvas,t,study);
 const data=study==='overview'?interpolateArcData({recovery:54,sleep:78,strain:70},{recovery:82,sleep:88,strain:54},E((t-1.4)/2.1)):study==='energy'?{score:Math.round(48+26*E((t-1.4)/2.1))}:{speech:'A good night gives you a stronger start.',face:'pleased',move:'nod',costume:'nightcap',t:Math.max(0,t-.4)};
 const frame=surface.draw({...data,cardMode:settings.cardMode});
 if(study==='coach')drawFloatingArc(c,frame,{x:360,y:430,width:620,t:t-.4,enter:.22,exitAt:4.45,exit:.65,unfold:false,reveal:'none',anchor:{x:360,y:520}});else card(c,frame,t,{yaw:Math.sin(t*.8)*4,roll:-1});
 }}
}
