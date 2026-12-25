import {ARC_BODY,ARC_FACES,ARC_FLOWER,ARC_COSTUME_LAYERS,ARC_CLIPS,ARC_TAP_CLIPS,ARC_FACE_CUES,ARC_FACE_REPEAT_MS,ARC_FACE_IDLE_DURATION_MS,sampleArcPose,splitArcFace,arcFaceReaction,Colors,OVERVIEW_GAUGE,HEALTH_DOMAIN_COLORS,healthEnergyColor,cornerRadius,buildEnergyParticles,energyStatus} from './app-art.mjs';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const sans='Arial,sans-serif',mono='monospace';let fontPromise;
export function prepareArcAssets(){return fontPromise??=(async()=>{const font=new FontFace('ArcPixel','url('+new URL('VT323-Regular.ttf',import.meta.url).href+')');await font.load();document.fonts.add(font)})()}
function text(c,v,x,y,s,fill=Colors.text,weight=700,font=sans,align='left'){c.fillStyle=fill;c.font=weight+' '+s+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(v,x,y)}
function shape(c,x,y,w,h,r,fill,edge){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke()}}
function path(c,d,fill){c.fillStyle=fill;c.fill(new Path2D(d),'evenodd')}
// A soft, transient light travels with the reveal mask; no tint after the reveal.
function revealLight(c,x1,y1,x2,y2,p,strength=1,softness=8){
 if(!(p>0&&p<1))return;
 const glow=Math.pow(Math.sin(Math.PI*p),.8)*strength;
 c.save();c.lineCap='round';c.shadowColor=`rgba(151,213,255,${.45*glow})`;c.shadowBlur=softness;
 c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=`rgba(142,207,248,${.11*glow})`;c.lineWidth=softness*1.5;c.stroke();
 c.shadowBlur=0;c.strokeStyle=`rgba(184,230,255,${.33*glow})`;c.lineWidth=2;c.stroke();
 c.strokeStyle=`rgba(245,252,255,${.67*glow})`;c.lineWidth=.85;c.stroke();c.restore()
}
const faces=Object.fromEntries(Object.entries(ARC_FACES).map(([key,d])=>[key,splitArcFace(d,ARC_FACE_CUES[key])]));
const SIDE_EYE={default:'M350 488Q365 420 414 425Q433 455 406 485Q379 509 350 488Z',smirk:'M350 502Q375 455 419 469Q416 505 390 514Q368 520 350 502Z',sly:'M349 505Q380 489 420 500Q408 533 383 530Q361 528 349 505Z',pleased:'M351 493Q373 467 416 482Q414 502 391 507Q368 510 351 493Z',unimpressed:'M350 518Q384 496 422 505Q411 547 387 548Q363 547 350 518Z'};
const SIDE_MOUTH={default:'M342 624L378 615',smirk:'M338 630Q348 649 371 631Q382 622 391 627',sly:'M339 655Q365 677 391 651',pleased:'M335 580Q365 621 410 580',unimpressed:'M337 690Q352 663 375 689'};
function profileArt(c,face,p,cue,amount,gender){
 path(c,'M503 143Q530 137 553 163L656 278Q683 307 683 353V666Q683 711 652 745L550 861Q521 894 491 870L353 736Q326 711 326 665V364Q326 321 350 291L478 160Q490 148 503 143Z','#fdfdfd');
 path(c,'M508 147Q538 144 553 163L656 278Q683 307 683 353V666Q683 711 652 745L550 861Q527 886 506 877Q582 815 603 719Q622 607 612 404Q605 246 508 147Z','#e7e7e7');
 const stroke=d=>{c.strokeStyle='#090909';c.lineWidth=13;c.lineCap='round';c.stroke(new Path2D(d))},moving=cue.feature;
 const withMotion=(isMoving,fn)=>{c.save();if(isMoving){c.translate(cue.x*amount,cue.anchorY+cue.y*amount);c.scale(1,1-cue.squashY*amount);c.translate(0,-cue.anchorY)}fn();c.restore()};
 if(SIDE_EYE[face]){
  withMotion(moving==='eyes',()=>path(c,SIDE_EYE[face],'#090909'));
  if(['smirk','sly','unimpressed'].includes(face))withMotion(moving==='brow',()=>stroke('M348 401Q392 343 419 387'));
  withMotion(moving==='mouth',()=>stroke(SIDE_MOUTH[face]));
 }else{c.save();c.translate(218,0);c.scale(.46,1);path(c,p.fixed,'#090909');withMotion(true,()=>path(c,p.moving,'#090909'));c.restore()}
 if(gender==='female'){c.save();c.translate(120,42);c.scale(.69,.82);for(const item of ARC_FLOWER)path(c,item.d,item.color);c.restore()}
}
/** Sample the native entrance, briefly hold its expressive peak, then ease to the front-facing neutral body. */
export function sampleArcReactionPose(move='idle',t=0){
 const clip=ARC_CLIPS[move]||ARC_CLIPS.idle,time=Math.max(0,t)*1000,progress=clamp(time/clip.duration);
 const pose=sampleArcPose(clip.frames,progress);
 if(time<=clip.duration)return pose;
 const neutral=sampleArcPose(clip.frames,0);
 // Native app clips can end in a stateful lean/turn/lie; film dialogue is a one-shot reaction, not a state.
 const settle=ease((time-clip.duration-70)/320);
 return Object.fromEntries(Object.keys(neutral).map(key=>[key,pose[key]+(neutral[key]-pose[key])*settle]));
}
/** Exact native motion, including tap clips, feature-only idle cues and crossfading side profiles, with automatic neutral return. */
export function drawArcMascot(c,x,y,size,{face='default',move='idle',costume=null,gender=null,t=0,tapAt=Infinity}={}){
 const clip=ARC_CLIPS[move]||ARC_CLIPS.idle,cue=ARC_FACE_CUES[face]||ARC_FACE_CUES.default,progress=clamp(t*1000/clip.duration),pose=sampleArcReactionPose(move,t);
 const tapClip=ARC_TAP_CLIPS[face]||ARC_TAP_CLIPS.default,tapP=t<tapAt?1:clamp((t-tapAt)*1000/tapClip.duration),tap=sampleArcPose(tapClip.frames,tapP);
 const ms=t*1000%ARC_FACE_REPEAT_MS,idle=t*1000>=ARC_FACE_REPEAT_MS&&ms<=ARC_FACE_IDLE_DURATION_MS?ms/ARC_FACE_IDLE_DURATION_MS:1,amount=arcFaceReaction(cue,progress,tapP,idle);
 const vb=costume?1024:884,offset=costume?0:70,p=faces[face]||faces.default,turn=Math.abs(pose.yaw),side=(move==='turnLeft'||move==='turnRight')?clamp((turn-.62)/.3):0;
 c.save();c.translate(x+size/2+(pose.x+tap.x)*size,y+size/2+(pose.y+tap.y)*size);c.rotate((pose.roll+tap.roll)*Math.PI/180);c.scale(pose.scale*tap.scale,pose.scale*tap.scale);
 const inherited=c.globalAlpha;c.save();c.globalAlpha=inherited*(1-side);c.scale(1-turn*.49,1);c.translate(-size/2,-size/2);c.scale(size/vb,size/vb);c.translate(-offset,-offset);path(c,ARC_BODY,'#fdfdfd');
 c.save();c.translate(pose.yaw*vb*.13,0);path(c,p.fixed,'#090909');c.save();c.translate(cue.x*amount,cue.anchorY+cue.y*amount);c.scale(1,1-cue.squashY*amount);c.translate(0,-cue.anchorY);path(c,p.moving,'#090909');c.restore();c.restore();
 c.save();c.translate(pose.yaw*vb*.075,turn*vb*.018);
 if(costume&&ARC_COSTUME_LAYERS[costume]){for(const layer of ARC_COSTUME_LAYERS[costume]){const p=new Path2D(layer.d);c.fillStyle=layer.fill;c.fill(p,'evenodd');if(layer.stroke){c.strokeStyle=layer.stroke;c.lineWidth=layer.strokeWidth||1;c.lineJoin='round';c.lineCap='round';c.stroke(p)}}}else if(gender==='female')for(const item of ARC_FLOWER)path(c,item.d,item.color);c.restore();c.restore();
 if(side>0){c.save();c.globalAlpha=inherited*side;c.scale((pose.yaw>0?-1:1)*(.87+turn*.13),1);c.translate(-size/2,-size/2);c.scale(size/884,size/884);c.translate(-70,-70);profileArt(c,face,p,cue,amount,!costume?gender:null);c.restore()}
 c.restore()
}

/** Native stepped pixel bubble; horizontal reveal from Arc toward the text. */
export function drawArcBubble(c,x,y,w,speech,{t=0,face='default',move='idle',costume=null,gender=null,revealDuration=1}={}){
 const mascot=64,bx=x+mascot+9,bw=Math.min(238,w-mascot-9); c.save();c.font='400 18px ArcPixel,monospace';
 const lines=[];let line='';for(const word of String(speech).split(/\s+/)){if(line&&c.measureText(line+' '+word).width>bw-26){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);
 if(lines.length>4)throw Error("Arc speech is too long for this surface; split it into meaningful beats."); const bh=Math.max(52,18+lines.length*19),by=y+20;
 drawArcMascot(c,x,by+(bh-mascot)/2,mascot,{face,move,costume,gender,t});
 // Keep Arc visible; only the bubble and its label open horizontally, from the tail.
 const opening=ease(revealDuration>0?t/revealDuration:1);
 c.save();c.beginPath();c.rect(bx-7,y-3,(bw+7)*opening,bh+26);c.clip();
 text(c,'arc LockIn app',bx,y+7,11,Colors.text,800);
 c.fillStyle='#6b768c';c.fillRect(bx+4,by,bw-8,bh);c.fillRect(bx,by+4,bw,bh-8);
 c.fillStyle='#171b24';c.fillRect(bx+6,by+2,bw-12,bh-4);c.fillRect(bx+2,by+6,bw-4,bh-12);
 c.save();c.translate(bx-7,by+14);path(c,'M10 0H4V4H0V10H4V14H10Z','#6b768c');path(c,'M10 2H6V6H2V8H6V12H10Z','#171b24');c.restore();
 let remaining=Math.max(0,Math.floor(((t-revealDuration)*1000-180)/46)+1);
 for(let i=0;i<lines.length;i++){text(c,lines[i].slice(0,remaining),bx+13,by+18+i*19,18,Colors.text,400,'ArcPixel,monospace');remaining=Math.max(0,remaining-lines[i].length-1)}
 // Sweep across the bubble's leading edge while the mask is opening.
 if(opening>0&&opening<1){const edge=bx-7+(bw+7)*opening,band=Math.min(20,edge-(bx-7)),g=c.createLinearGradient(edge-band,0,edge,0);g.addColorStop(0,'rgba(185,225,255,0)');g.addColorStop(1,`rgba(185,225,255,${.16*Math.sin(Math.PI*opening)})`);c.fillStyle=g;c.fillRect(edge-band,by+4,band,bh-8);revealLight(c,edge-.7,by+4,edge-.7,by+bh-4,opening,.65,4)}
 c.restore();c.restore();return bh+20
}
const glassOpacityDefault=.36;
function panel(c,h,cardMode='glass',backgroundOpacity=glassOpacityDefault){shape(c,.5,.5,359,h-1,cornerRadius,cardMode==='glass'?`rgba(0,0,0,${clamp(backgroundOpacity)})`:Colors.background,Colors.border)}
/** Match actual native gauge ordering Recovery, Sleep, Strain, 56 segmented ticks, exact palette. */
export function drawOverviewCard(c,{recovery=null,sleep=null,strain=null,illustrative=false,cardMode='glass',backgroundOpacity=glassOpacityDefault}={}){
 panel(c,164,cardMode,backgroundOpacity);const g=OVERVIEW_GAUGE;
 for(const [i,domain] of ['recovery','sleep','strain'].entries()){const v={recovery,sleep,strain}[domain],cx=68+i*112,cy=70;
 for(let j=0;j<g.ticks;j++){const a=j/g.ticks*Math.PI*2-Math.PI/2,active=v!==null&&j<Math.round(clamp(v/100)*g.ticks);c.beginPath();c.moveTo(cx+Math.cos(a)*g.innerRadius,cy+Math.sin(a)*g.innerRadius);c.lineTo(cx+Math.cos(a)*g.outerRadius,cy+Math.sin(a)*g.outerRadius);c.strokeStyle=active?HEALTH_DOMAIN_COLORS[domain]:'rgba(255,255,255,.1152)';c.lineWidth=active?3.6:2.8;c.lineCap='round';c.stroke()}
 text(c,v===null?'--':Math.round(v),cx,cy-5,24,Colors.text,900,sans,'center');text(c,'%',cx,cy+15,9,Colors.textGray,900,sans,'center');text(c,domain[0].toUpperCase()+domain.slice(1),cx,133,10,Colors.textSecondary,900,sans,'center')}
}
/** Today's Energy uses the native app's exact seeded 42x6 particle geometry. */
export function drawEnergyCard(c,{score=null,illustrative=false,cardMode='glass',backgroundOpacity=glassOpacityDefault}={}){
 panel(c,160,cardMode,backgroundOpacity);const color=healthEnergyColor(score);c.save();c.translate(16,19);c.strokeStyle=color;c.lineWidth=1.5;c.lineJoin='round';c.beginPath();c.moveTo(7,-5);c.lineTo(2,3);c.lineTo(7,3);c.lineTo(4,10);c.lineTo(12,0);c.lineTo(7,0);c.closePath();c.stroke();c.restore();
 text(c,'TODAY ENERGY',35,20,11,Colors.text,900,mono);text(c,energyStatus(score),16,38,8,Colors.textGray,700,mono);text(c,String(score===null?'--':Math.round(score)),328,25,27,color,900,mono,'right');text(c,'%',341,30,12,color,900,mono,'right');
 c.save();c.translate(0,52);c.beginPath();c.rect(0,0,360,96);c.clip();for(const p of buildEnergyParticles(score)){const m=score===null?0:1.4+p.dissolution*6.2,x=p.x+p.sinOffset*m,y=p.y+p.cosVerticalOffset*m*.82,s=score===null?2.3:p.size;c.globalAlpha=score===null?.32:Math.round(p.opacity*15)/15;c.fillStyle=color;if(p.round){c.beginPath();c.arc(x,y,s/2,0,Math.PI*2);c.fill()}else c.fillRect(x-s/2,y-s/2,s,s)}c.restore();

}
export function createArcSurface(kind,data={}){const canvas=Object.assign(document.createElement('canvas'),{width:720,height:(kind==='energy'?160:kind==='coach'?136:164)*2}),c=canvas.getContext('2d');c.scale(2,2);return {canvas,draw(next=data){c.clearRect(0,0,360,canvas.height/2);if(kind==='overview')drawOverviewCard(c,next);else if(kind==='energy')drawEnergyCard(c,next);else if(kind==='coach')drawArcBubble(c,8,12,344,next.speech??'',next);else throw Error('Unknown Arc asset '+kind);return canvas}}}
let projectionCanvas;
/** Reveal a fixed-size card from its horizontal centerline, opening up and down in place. */
export function drawFloatingArc(c,surface,{x,y,width,t=0,enter=1,exitAt=Infinity,exit=.55,yaw=0,roll=0,depth=0,opacity=1,unfold=true,reveal='vertical',revealGlow=true}={}){
 const p=ease(enter>0?t/enter:1),alpha=ease(enter>0?t/Math.min(.22,enter):1)*(1-ease((t-exitAt)/exit))*opacity;if(alpha<=0)return;
 const visible=reveal==='vertical'?p:1;if(visible<=0)return;
 // Crop in source coordinates, never stretch the card or shift its center.
 const sourceTop=surface.height*(1-visible)/2,sourceHeight=surface.height*visible;
 const w=width*(1-depth*.035),h=w*surface.height/surface.width;
 const angle=clamp(yaw+(unfold?(yaw<0?-18:18)*(1-p):0),-38,38)*Math.PI/180;
 // Center stays fixed at x/y for every frame. Anchor points belong to the film's spatial tracking, not entrance travel.
 c.save();c.translate(x,y);c.rotate(roll*Math.PI/180);c.globalAlpha*=alpha*.90;
 const light=(a,b)=>{if(revealGlow&&reveal==='vertical'&&visible<1){const ay=a.h*visible/2,by=b.h*visible/2;for(const sign of [-1,1])revealLight(c,a.x,sign*ay,b.x,sign*by,p,1,7)}};
 if(Math.abs(angle)<.002){c.drawImage(surface,0,sourceTop,surface.width,sourceHeight,-w/2,-h*visible/2,w,h*visible);light({x:-w/2,h},{x:w/2,h});c.restore();return}
 projectionCanvas??=document.createElement('canvas');
 const focal=Math.max(900,w*1.8),project=u=>{const z=u*w*Math.sin(angle),scale=focal/(focal+z);return {x:u*w*Math.cos(angle)*scale,h:h*scale}};
 const a=project(-.5),b=project(.5),left=Math.floor(Math.min(a.x,b.x))-3,right=Math.ceil(Math.max(a.x,b.x))+3,cw=right-left,ch=Math.ceil(Math.max(a.h,b.h))+6;
 if(projectionCanvas.width<cw)projectionCanvas.width=cw;if(projectionCanvas.height<ch)projectionCanvas.height=ch;
 const pc=projectionCanvas.getContext('2d');pc.clearRect(0,0,cw,ch);
 const strips=80;
 for(let i=0;i<strips;i++){const l=project(i/strips-.5),r=project((i+1)/strips-.5),height=(l.h+r.h)/2;
 const stripLeft=Math.round(l.x-left),stripRight=Math.round(r.x-left);if(stripRight>stripLeft)pc.drawImage(surface,i*surface.width/strips,sourceTop,surface.width/strips,sourceHeight,stripLeft,(ch-height*visible)/2,stripRight-stripLeft,height*visible)}
 c.drawImage(projectionCanvas,0,0,cw,ch,left,-ch/2,cw,ch);light(a,b);c.restore()
}

export function interpolateArcData(from,to,t){
 const p=clamp(t);
 if(typeof from==='number'&&typeof to==='number')return from+(to-from)*p;
 if(Array.isArray(from)&&Array.isArray(to)&&from.length===to.length)return from.map((v,i)=>interpolateArcData(v,to[i],p));
 if(from&&to&&typeof from==='object'&&typeof to==='object'&&!Array.isArray(from)&&!Array.isArray(to))return Object.fromEntries([...new Set([...Object.keys(from),...Object.keys(to)])].map(k=>[k,interpolateArcData(from[k],to[k],p)]));
 return p<1?(from??to):to
}
// Native chart textures have a true black panel backing. Reduce alpha only on large connected black regions,
// leaving colored data, typography, thin dark icon details and deliberate graphite subpanels untouched.
function nativeGlassFrame(img,width,height,opacity){
 const canvas=Object.assign(document.createElement('canvas'),{width,height}),c=canvas.getContext('2d',{willReadFrequently:true});
 c.drawImage(img,0,0);const pixels=c.getImageData(0,0,width,height),d=pixels.data,n=width*height,seen=new Uint8Array(n),queue=new Int32Array(n),minArea=Math.max(300,Math.round(n*.0015));
 const black=i=>d[4*i+3]>0&&Math.max(d[4*i],d[4*i+1],d[4*i+2])<=5;
 for(let i=0;i<n;i++){
  if(seen[i]||!black(i))continue;let end=1;queue[0]=i;seen[i]=1;
  const visit=j=>{if(!seen[j]&&black(j)){seen[j]=1;queue[end++]=j}};
  for(let start=0;start<end;start++){const j=queue[start],x=j%width;if(x>0)visit(j-1);if(x<width-1)visit(j+1);if(j>=width)visit(j-width);if(j<n-width)visit(j+width)}
  if(end>=minArea)for(let k=0;k<end;k++){const a=queue[k]*4+3;d[a]=Math.round(d[a]*opacity)}
 }
 c.putImageData(pixels,0,0);return canvas;
}
export async function loadNativeChart(entry,base=new URL('.',import.meta.url)){
 const images=await Promise.all(entry.files.map(file=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('Missing Arc chart '+file));img.src=new URL(file,base).href;})));
 const canvas=Object.assign(document.createElement('canvas'),{width:Math.max(...images.map(i=>i.naturalWidth)),height:Math.max(...images.map(i=>i.naturalHeight))}),ctx=canvas.getContext('2d');
 const glassCache=new Map();
 return {canvas,draw(progress=0,{cardMode='glass',backgroundOpacity=glassOpacityDefault}={}){const i=Math.round(clamp(progress)*(images.length-1));let img=images[i];
 if(cardMode==='glass'){const opacity=clamp(backgroundOpacity),key=i+':'+opacity;if(!glassCache.has(key)){glassCache.set(key,nativeGlassFrame(img,canvas.width,canvas.height,opacity));if(glassCache.size>4)glassCache.delete(glassCache.keys().next().value)}img=glassCache.get(key)}
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0);return canvas}};
}
