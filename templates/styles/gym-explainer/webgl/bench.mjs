import {drawGym} from './gym-edges.mjs';
import * as T from 'three';
import {makeAthlete,setAthletePose} from './rig.mjs';
import {gymEquipment} from './equipment.mjs';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),W=720,H=1280,card=640,clamp=T.MathUtils.clamp;
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});gl.setSize(W,card);gl.outputColorSpace=T.SRGBColorSpace;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const camera=new T.OrthographicCamera(-1.32,1.32,1.173,-1.173,.1,35);
const palette={back:'#eee1c6',ground:'#eee1c6'};
function scene(gender,outfit) {
 const scene=new T.Scene();scene.background=new T.Color(palette.back);
 const ground=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshBasicMaterial({color:palette.ground}));
 ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;const groundShadow=new T.Mesh(ground.geometry,new T.ShadowMaterial({color:'#4b3c28',opacity:.21}));groundShadow.rotation.x=-Math.PI/2;groundShadow.position.y=.002;groundShadow.receiveShadow=true;scene.add(ground,groundShadow,new T.HemisphereLight('#fff9eb','#88898f',2.1));
 const key=new T.DirectionalLight('#fff7e7',2.65);key.position.set(3,7,2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
 key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=3;key.shadow.camera.bottom=-3;key.shadow.normalBias=.022;scene.add(key);
 const kit=gymEquipment(T).benchPress();scene.add(kit.group);
 kit.group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 const a=makeAthlete({gender,outfit,hands:'grip'});a.mesh.rotation.x=-Math.PI/2;a.mesh.position.set(0,.63,1.315);a.mesh.castShadow=true;a.mesh.receiveShadow=false;scene.add(a.mesh);scene.updateMatrixWorld(true);
 return {scene,kit,a};
}
const subjects=[scene('male','blue'),scene('female','pink')];
function triangle(start,end,bias,L,l) {
 const d=end.clone().sub(start),length=clamp(d.length(),Math.abs(L-l)+.0001,L+l-.0001),axis=d.normalize(),proj=(L*L-l*l+length*length)/(2*length);
 const off=bias.clone().addScaledVector(axis,-bias.dot(axis)).normalize().multiplyScalar(Math.sqrt(Math.max(0,L*L-proj*proj)));
 return start.clone().addScaledVector(axis,proj).add(off);
}
function rep(t){const p=((t%2.36)+2.36)%2.36;const f=p<.57?p/.57:p<1.26?1:p<2.03?(2.03-p)/.77:0;return f*f*(3-2*f);}
function pose(s,q) {
 const {a,kit}=s;const local=p=>a.mesh.worldToLocal(p.clone());
 const bar=v(0,.835+q*.341,-.106-.213*q);kit.setBar(bar);
 const joints={};
 for(const side of [-1,1]){
  const grip=v(side*.326,bar.y,bar.z);
  const wrist=grip.clone().add(v(-side*.004,-.049,.033));
  const shoulder=v(side*.205,.643,-.165);
  const elbow=triangle(shoulder,wrist,v(side*.85,-.45,.49),.2866,.2554);
  const hip=v(side*.104,.63,.368),ankle=v(side*.223,.076,.775);
  const knee=triangle(hip,ankle,v(side*.065,1,1),.4346,.4094);
  joints['upper'+side]=[local(shoulder),local(elbow)];joints['lower'+side]=[local(elbow),local(wrist)];joints['hand'+side]=[local(wrist),local(grip)];
  joints['thigh'+side]=[local(hip),local(knee)];joints['shin'+side]=[local(knee),local(ankle)];
  joints['shoe'+side]=[local(ankle),local(ankle.clone().add(v(side*.018,-.034,.142)))];
 }
 setAthletePose(a,joints);
}
const smooth=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const ink='#26323b',secondary='#56636c',hot='#b74d2f',ochre='#d29a3b',ivory='#fff2d8';
function round(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);}
function project3(p,slot){p=p.clone().project(camera);return [(p.x+1)*W/2,(1-p.y)*card/2+slot*card];}
function textBox(g,s,x,y,w,channel,highlight){
 g.font='800 27px Arial';
 round(g,x+4,y+5,w,52,6);g.fillStyle='#a38a6b';g.fill();
 round(g,x,y,w,52,6);g.fillStyle=ivory;g.fill();g.strokeStyle=ink;g.lineWidth=4;g.stroke();
 g.fillStyle=channel;g.fillRect(x+8,y+8,8,36);
 g.fillStyle=ink;g.textAlign='left';g.textBaseline='middle';g.fillText(s,x+26,y+27,w-36);
}
function callout(s,i,t,q){
 const side=i===0?-1:1,bar=s.kit.bar.position, target=project3(v(-.745,bar.y,bar.z),i);
 const highlight=(i===0&&t>=20&&t<26)||(i===1&&t>=26&&t<33);
 const late=t>=48.8&&t<59.7,change=t>=19.3&&t<37.8;
 if(!change&&!late)return;
 const intro=late?48.8:19.3,show=smooth(intro,intro+.36,t),channel=highlight?hot:i?ochre:ink;
 const w=late?214:224,y=i*card+Math.round(100+(1-q)*36),label=late?(t<55?'EARLIER SET':'THIS SET'):(highlight?'LOAD CHANGE':'BAR PATH');
 const x=side<0?30:W-30-w,from=x+(side<0?w:0),elbowX=target[0]+(side<0?-44:44);
 ctx.save();ctx.globalAlpha=show;ctx.lineJoin='round';ctx.lineCap='round';
 function lead(){ctx.beginPath();ctx.moveTo(from,y+26);ctx.lineTo(elbowX,y+26);ctx.lineTo(target[0],target[1]);ctx.stroke();}
 ctx.strokeStyle=ivory;ctx.lineWidth=12;lead();ctx.strokeStyle=channel;ctx.lineWidth=6;lead();
 ctx.beginPath();ctx.arc(target[0],target[1],12,0,Math.PI*2);ctx.fillStyle=ivory;ctx.fill();ctx.strokeStyle=channel;ctx.lineWidth=6;ctx.stroke();
 if(highlight){const wave=((t-intro)%1.2)/1.2;ctx.globalAlpha*=.64*(1-wave);ctx.beginPath();ctx.arc(target[0],target[1],16+wave*17,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=show;}
 textBox(ctx,label,x,y,w,channel,highlight);ctx.restore();
}
function analysisCard(t,mode){
 const start=mode===0?14.73:37.8,stop=mode===0?19.3:48.8;
 const fade=smooth(start,start+.34,t)*(1-smooth(stop-.4,stop,t));
 const y=card-143+(1-fade)*21;
 ctx.save();ctx.globalAlpha=fade;
 round(ctx,38,y+8,W-72,286,7);ctx.fillStyle='#ad9775';ctx.fill();
 round(ctx,34,y,W-68,286,7);ctx.fillStyle=ivory;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke();
 ctx.fillStyle=hot;ctx.fillRect(58,y+24,10,39);
 ctx.fillStyle=ink;ctx.font='900 34px Arial';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(mode===0?'LOAD VS. REPS':'COMPARE YOUR OWN SETS',80,y+44);
 ctx.strokeStyle='#bda983';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(61,y+80);ctx.lineTo(659,y+80);ctx.stroke();
 const entries=mode===0?[['Bar load',.77],['Completed reps',.52]]:[['Previous set',.57],['Current set',.74]];
 for(const [n,[label,len]] of entries.entries()){
 const Y=y+117+n*59,stage=smooth(start+.32+n*.25,start+1.8+n*.25,t);
 ctx.fillStyle=ink;ctx.font='800 27px Arial';ctx.fillText(label,62,Y);
 ctx.fillStyle='#e1d0ad';round(ctx,303,Y-14,336,28,3);ctx.fill();
 ctx.fillStyle=n?ochre:hot;
 if(stage>.003){round(ctx,303,Y-14,Math.max(1,336*len*stage),28,3);ctx.fill();ctx.fillStyle=ink;ctx.fillRect(300+336*len*stage,Y-17,5,34);}
 }
 ctx.fillStyle=secondary;ctx.font='700 26px Arial';ctx.fillText('Illustration only. No performance data.',62,y+246);ctx.restore();
}

const product=new T.Scene();product.background=new T.Color('#eee1c6');product.add(new T.HemisphereLight('#fff8e6','#a9a6a0',2.7));
const lamp=new T.DirectionalLight('#fff4e2',2.4);lamp.position.set(-3,3,6);product.add(lamp);
const productCamera=new T.PerspectiveCamera(35,W/H,.03,24);
const productRender=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});productRender.setSize(W,H);productRender.outputColorSpace=T.SRGBColorSpace;
const box=(g,w,h,d,x,y,z,c)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.58}));o.position.set(x,y,z);g.add(o);return o;};
const reader=new T.Group();product.add(reader);
box(reader,.50,1.20,.23,0,-.10,0,'#46525a');box(reader,.53,.065,.248,0,.53,0,'#26323b');
box(reader,.54,.17,.26,0,-.63,0,'#354249');box(reader,.85,.105,.16,.14,-.71,-.075,'#56636c');
function textured(g,c,w,h,x,y,z){const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));p.position.set(x,y,z);g.add(p);return tex;}
const readerLabel=document.createElement('canvas');readerLabel.width=600;readerLabel.height=370;const badge=readerLabel.getContext('2d');
const readerTex=textured(reader,readerLabel,.37,.228,0,.25,.118);
badge.fillStyle=ink;badge.fillRect(0,0,600,370);
badge.fillStyle=ivory;badge.font='bold 56px Arial';badge.fillText('TRAINING READER',48,151);
badge.fillStyle='#e9ce91';badge.font='bold 37px Arial';badge.fillText('DEMONSTRATION UNIT',48,254);readerTex.needsUpdate=true;
for(const [x,y] of [[-.196,-.44],[.196,-.44],[-.196,.44],[.196,.44]]){
 const screw=new T.Mesh(new T.CylinderGeometry(.011,.011,.008,14),new T.MeshStandardMaterial({color:'#777974',metalness:.48,roughness:.39}));screw.rotateX(Math.PI/2);screw.position.set(x,y,.122);reader.add(screw);
}
box(reader,.475,.026,.010,0,-.36,.116,'#26323b');
const dial=new T.Mesh(new T.CylinderGeometry(.037,.037,.018,24),new T.MeshStandardMaterial({color:'#282a2a'}));dial.rotateX(Math.PI/2);dial.position.set(-.095,-.13,.119);reader.add(dial);
const lampDot=new T.Mesh(new T.CircleGeometry(.019,18),new T.MeshBasicMaterial({color:'#424640'}));lampDot.position.set(.085,-.13,.125);reader.add(lampDot);
const phone=new T.Group();product.add(phone);
box(phone,.48,.94,.058,0,0,0,'#171818');box(phone,.448,.907,.010,0,0,.032,'#d8d7d2');
const phoneFace=document.createElement('canvas');phoneFace.width=480;phoneFace.height=1000;const pg=phoneFace.getContext('2d'),phoneTex=textured(phone,phoneFace,.429,.884,0,0,.040);
function drawLog(t){
 const enter=smooth(61.9,62.88,t),added=smooth(67.4,68.4,t);
 const w=480,h=1000;pg.fillStyle=ivory;pg.fillRect(0,0,w,h);
 pg.fillStyle=ink;round(pg,187,16,106,25,13);pg.fill();
 pg.textAlign='left';pg.font='800 40px Arial';pg.fillText('Workout log',34,94);pg.font='bold 56px Arial';pg.fillText('Bench press',34,193);
 pg.fillStyle=secondary;pg.font='700 35px Arial';pg.fillText('Demo workout log',36,242);
 const labels=['Set 1','Set 2','Set 3'];for(let i=0;i<3;i++){
 const y=295+i*112;round(pg,34,y,412,89,14);pg.fillStyle=i===2&&added>.5?'#e5c482':'#ecddbb';pg.fill();pg.strokeStyle=ink;pg.lineWidth=4;pg.stroke();pg.fillStyle=i===2&&added>.5?hot:ochre;pg.fillRect(42,y+12,9,65);
 pg.fillStyle=ink;pg.font='800 41px Arial';pg.fillText(labels[i],58,y+54);
 pg.textAlign='right';pg.fillText(i===2?(added>.5?'Saved':'—'):'Done',420,y+54);pg.textAlign='left';
 }
 pg.fillStyle=enter>.1?hot:ink;round(pg,34,765,412,70,16);pg.fill();
 pg.fillStyle='#fff';pg.font='800 42px Arial';pg.textAlign='center';pg.fillText(added>.5?'Set recorded':'Add set',240,811);
 if(t>=61.9&&t<=63.15){pg.globalAlpha=1-enter;pg.strokeStyle='#f7f4ed';pg.lineWidth=4;round(pg,43-enter*12,774-enter*12,394+24*enter,52+24*enter,12);pg.stroke();pg.globalAlpha=1;}
 phoneTex.needsUpdate=true;
}
function productShot(t){
 const readerShot=t>=64.4&&t<68.0,move=smooth(65.18,66.78,t),tap=smooth(66.30,66.85,t)*(1-smooth(67.20,67.70,t));
 drawLog(t);reader.visible=readerShot;phone.visible=!readerShot||t>=65.18;
 reader.position.set(.09,0,0);reader.rotation.y=-.22;
 phone.position.set(readerShot?-.73+.42*move:0,readerShot?-.24+.12*move:.14,readerShot?.45-.215*move:.08);
 phone.rotation.z=readerShot?.26*(1-move):.04*(1-smooth(59.7,60.45,t));phone.rotation.y=readerShot?.20:0;
 lampDot.material.color.set(tap>.35?'#95bc70':'#424640');
 productCamera.position.set(readerShot?.55:0,readerShot?.27:.21,readerShot?3.25:2.74);
 productCamera.lookAt(0,readerShot?-.10:.04,0);
 productRender.render(product,productCamera);ctx.drawImage(productRender.domElement,0,0);
 if(readerShot&&tap>.05){const p=v(.17,-.13,.126).project(productCamera),x=(p.x+1)*W/2,y=(1-p.y)*H/2;ctx.strokeStyle=hot;ctx.globalAlpha=tap*.65;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,12+22*(1-tap),0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;}
}
const portrait=new T.OrthographicCamera(-1.24,1.24,1.24*H/W,-1.24*H/W,.1,30);
function individualBench(t){
 const s=subjects[1],rear=t>=79.87,elapsed=t-(rear?79.87:71.87);
 pose(s,rep(elapsed+.1));s.kit.setLoadMark(false);
 if(rear){portrait.position.set(-1.32,2.07,-5.35);portrait.lookAt(0,.62,.00);}
 else{portrait.position.set(-5.45,1.92,.42);portrait.lookAt(0,.64,.10);}
 portrait.updateMatrixWorld();
 productRender.render(s.scene,portrait);
 ctx.drawImage(productRender.domElement,0,0);
}
function doRender(t){
 t=clamp(Number(t)||0,0,87.87);
 if(t>=71.87){individualBench(t);return;}
 if(t>=59.7){productShot(t);return;}
 const mode=t>=14.73&&t<19.3?0:t>=37.8&&t<48.8?1:-1;
 const colors=['#eee1c6','#eee1c6'];
 ctx.fillStyle=palette.back;ctx.fillRect(0,0,W,H);
 subjects.forEach((s,i)=>{
 const fade=t<2.25?(i===0?1:.18):t<3.80?(i===0?.22:1):t<14.73?1:mode!==-1?.31:t<37.8?(i===(t<26?0:1)?1:.31):1;
 const reveal=i===1&&t>=2.25&&t<2.58?.18+.82*smooth(2.25,2.58,t):fade;
 const timing=t<5?(t-.80-i*.44):t-5.31-i*.41,q=rep(timing);
 pose(s,q);s.kit.setLoadMark((i===0&&t>=20.15&&t<23.35)||(i===1&&t>=26&&t<30.5));
 const width=2.85;
 camera.left=-width/2;camera.right=width/2;camera.top=width*card/(2*W);camera.bottom=-camera.top;camera.updateProjectionMatrix();
 camera.position.set(-4.7,2.02,1.92);camera.lookAt(0,.74,.10);
 drawGym(gl,s.scene,camera);
 ctx.fillStyle=colors[i];ctx.fillRect(0,i*card,W,card);
 ctx.globalAlpha=clamp(reveal,.11,1);ctx.drawImage(gl.domElement,0,i*card);ctx.globalAlpha=1;
 if(mode<0)callout(s,i,t,q);
 });
 ctx.fillStyle='#747775';ctx.fillRect(0,card-2,W,4);
 if(mode!==-1)analysisCard(t,mode);
}
window.renderOut=doRender;
window.VH_SCENES=[{"name":"Introduce each lifter","t0":0,"t1":3.8},{"name":"Matched split-screen reps","t0":3.8,"t1":14.73},{"name":"Load versus reps","t0":14.73,"t1":19.3},{"name":"Upper load comparison","t0":19.3,"t1":26},{"name":"Lower load comparison","t0":26,"t1":37.8},{"name":"Compare your own sets","t0":37.8,"t1":48.8},{"name":"Return to the matched bench sets","t0":48.8,"t1":59.7},{"name":"Workout log insert","t0":59.7,"t1":64.4},{"name":"Physical reader and tap motion","t0":64.4,"t1":68},{"name":"Saved set","t0":68,"t1":71.87},{"name":"Female bench press - side","t0":71.87,"t1":79.87},{"name":"Female bench press - rear","t0":79.87,"t1":87.87}];
window.READY=false;doRender(0);window.READY=true;
