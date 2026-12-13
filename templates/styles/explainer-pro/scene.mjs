import {explainerProStudies,explainerProDemo} from './timing.mjs';
export {explainerProDemo,explainerProStudies};
const W=720,H=1280, tau=Math.PI*2;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const ease=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*q*(10+q*(-15+6*q));};
const lerp=(a,b,t)=>a+(b-a)*t;
const fract=x=>x-Math.floor(x);
const hash=(n)=>fract(Math.sin(n*127.1+311.7)*43758.5453123);
const font='Arial, sans-serif';

export function createExplainerProScene(canvas,options={}){
 const {width=canvas.width,height=canvas.height,fps=30}=options;
 const study=Object.hasOwn(explainerProStudies,options.study)?options.study:'flask';
 const variant=explainerProStudies[study];
 const captions=options.demoText??options.study!==undefined;
 let currentBeatSeconds=3;
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
 const local=canvas.ownerDocument;
 const pat=local.createElement('canvas');pat.width=pat.height=384;
 const tile=pat.getContext('2d');const noise=tile.createImageData(384,384);
 for(let i=0;i<384*384;i++){
   const k=hash(i*1.01); noise.data[i*4]=noise.data[i*4+1]=noise.data[i*4+2]=k>.48?240:6;noise.data[4*i+3]=Math.floor(hash(i*2.13)*28);
 }
 tile.putImageData(noise,0,0);const grain=ctx.createPattern(pat,'repeat');
 const timber=local.createElement('canvas');timber.width=1024;timber.height=320;
 const wood=timber.getContext('2d');wood.fillStyle='#4b301e';wood.fillRect(0,0,1024,320);
 for(let i=0;i<1000;i++){
   const y=hash(i)*320; const a=hash(i+600)*.14; const st=hash(i+19)*1024;
   wood.strokeStyle=hash(i+501)>.5?'rgba(235,172,106,'+a+')':'rgba(8,4,2,'+(a*1.5)+')';
   wood.lineWidth=.35+hash(i+400)*1.45;wood.beginPath();wood.moveTo(st-140,y);
   wood.bezierCurveTo(st+50,y+Math.sin(i)*6,st+140,y-5,st+400+hash(i+20)*500,y+Math.cos(i)*6);wood.stroke();
 }
 for(const y of [75,173,259]){wood.fillStyle='#25160e';wood.fillRect(0,y,1024,2);wood.fillStyle='#8a5335';wood.fillRect(0,y+2,1024,1);}
 const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);};
 const rect=(x,y,w,h,r,color)=>{rr(x,y,w,h,r);ctx.fillStyle=color;ctx.fill();};
 const line=(x,y,X,Y,c='#fff',w=1)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke();};
 const ellipse=(x,y,rx,ry,c,stroke=null,w=1)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);if(c){ctx.fillStyle=c;ctx.fill();}if(stroke){ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke();}};
 const gradient=(x,y,X,Y,stops)=>{const g=ctx.createLinearGradient(x,y,X,Y);for(const [p,c] of stops)g.addColorStop(p,c);return g;};
 const radial=(x,y,r,a,b='transparent')=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
 const label=(s,x,y,{size=18,color='#f0e7db',weight=600,align='left'}={})=>{
   ctx.font=weight+' '+size+'px '+font;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(s,x,y);
 };
 const shadow=(x,y,rx,ry,opacity=.75)=>{
   ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);ellipse(0,0,rx,rx,radial(0,0,rx,'rgba(0,0,0,'+opacity+')'));ctx.restore();
 };
 function head(first,second,u,light=false,marked=true){
   if(!captions)return;
   ctx.save();
   const y=193, subdued='#b4b7b5', bright='#fff9f0', elapsed=u*currentBeatSeconds;
   function run(text,size,Y,delay,weight,focus){
     const words=text.split(' ');
     ctx.font=weight+' '+size+'px '+font;
     const gap=ctx.measureText(' ').width;
     const widths=words.map(word=>ctx.measureText(word).width);
     let X=(W-widths.reduce((sum,w)=>sum+w,0)-gap*(words.length-1))/2;
     const spacing=focus ? .142 : .126;
     const wanted={'different result':'result','inside the wall':'wall','carry heat':'heat','of the air':'air','reflects it':'reflects','cooling faster':'faster','It slows the loss.':'loss.','The room still feels cold.':'cold.','Watch the ribbon now.':'ribbon','Why two sounds?':'two','It pulls farther from you.':'farther','A longer lever.':'lever.','The leverage drops.':'leverage'}[text];
     words.forEach((word,i)=>{
       const start=delay+i*spacing;
       const fade=ease(start,start+.118,elapsed);
       if(fade>.002){
         ctx.globalAlpha=fade;
         const dy=(1-fade)*4,selected=focus&&(wanted?word===wanted:i===words.length-1);
         if(selected&&marked){
           const bx=X-6,by=Y-25+dy,bw=widths[i]+12,bh=49;
           rect(bx,by,bw,bh,3,light?'rgba(55,105,159,.12)':'rgba(34,81,132,.34)');
           rr(bx,by,bw,bh,3);ctx.strokeStyle=light?'#6a8eb9':'#6b9bcc';ctx.lineWidth=1.3;ctx.stroke();
           ellipse(bx,by,3,3,'#bdd7f3');ellipse(bx+bw,by+bh,3,3,'#bdd7f3');
         }
         label(word,X,Y+dy,{size,color:focus?bright:subdued,weight});
       }
       X+=widths[i]+gap;
     });
   }
   run(first,34,y,.02,500,false);
   run(second,39,y+53,.32,700,true);
   ctx.restore();
 }
 function annotation(text,x,y,X,Y,{light=false,align='left'}={}){
   const ink='#c5c4b9';line(x,y,X,Y,ink,.95);
   ellipse(x,y,2.8,2.8,ink);label(text,X+(align==='left'?10:-10),Y,{align,size:15,color:'#f4ede4',weight:700});
 }
 function backdrop(kind,t){
   if(kind==='paper'){
     ctx.fillStyle=gradient(0,0,W,H,[[0,'#090c10'],[.56,'#191f23'],[1,'#0a0e12']]);ctx.fillRect(0,0,W,H);
     ctx.fillStyle=radial(270,555,575,'rgba(93,111,112,.12)');ctx.fillRect(0,0,W,H);
   }else{
     ctx.fillStyle=gradient(0,0,0,H,[[0,'#0d1218'],[.45,kind==='warm'?'#251e1a':'#16222b'],[1,'#0b1016']]);ctx.fillRect(0,0,W,H);
     ctx.fillStyle=radial(250,638,482,kind==='warm'?'rgba(148,83,39,.32)':'rgba(79,122,147,.19)');ctx.fillRect(0,0,W,H);
   }
 }
 function edgeTone(kind){
   ctx.fillStyle=gradient(0,0,0,H,[[0,'#080a0e'],[.30,'rgba(8,10,14,0)'],[.71,'rgba(8,10,14,0)'],[1,'#090d13']]);ctx.fillRect(0,0,W,H);
 }
 function worktop(y,x=0){
   ctx.save();ctx.beginPath();ctx.moveTo(-400,y-100);ctx.lineTo(1080,y-100);ctx.lineTo(1360,y+430);ctx.lineTo(-550,y+430);ctx.clip();
   ctx.drawImage(timber,-250+x,y-100,1300,530);
   ctx.fillStyle=gradient(0,y-100,20,y+410,[[0,'rgba(10,8,5,.85)'],[.31,'rgba(71,32,10,.23)'],[.55,'rgba(226,157,91,.14)'],[1,'rgba(6,9,12,.84)']]);ctx.fillRect(-600,y-100,1950,540);
   ctx.restore();
 }
 function windowSet(x=0,y=0,t=0){
   ctx.save();ctx.translate(x,y);
   rect(40,245,620,492,2,'#151c24');rect(50,258,600,452,1,gradient(20,260,630,660,[[0,'#172730'],[.67,'#304851'],[1,'#79584b']]));
   ctx.save();rr(50,258,600,452,2);ctx.clip();
   for(let k=0;k<34;k++){
     const X=hash(k+34)*680,Y=260+hash(k+11)*440;const r=1+hash(k+23)*8;
     ellipse(X,Y,r,r,radial(X,Y,r,'rgba(253,198,136,.48)'));
   }
   for(let i=0;i<58;i++){
     const X=50+hash(i+738)*600,Y=258+hash(i+239)*447+6*Math.sin(t*.22+i);
     line(X,Y,X-3,Y+10+(i%3),'rgba(166,183,201,.11)',.7+i%2*.3);
   }
   ctx.fillStyle=radial(537,556,255,'rgba(232,97,49,.22)');ctx.fillRect(50,258,600,452);ctx.restore();
   rect(328,245,18,487,1,'#181714');rect(40,447,620,13,0,'#22201e');
   line(350,260,350,730,'rgba(235,195,138,.19)',1.1);
   rect(20,715,670,30,3,gradient(0,715,0,747,[[0,'#564038'],[.45,'#2f241c'],[1,'#130f0d']]));
   ctx.restore();
 }
 function flaskBody(x,y,sc,{cap=1,open=0,rotation=0,trim='#b4865b',stride=0,hot=0}={}){
   ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.scale(sc,sc);
   const body=gradient(-103,0,103,0,[[0,'#0e171d'],[.08,'#2e4551'],[.24,'#58717b'],[.43,'#3b5360'],[.73,'#233644'],[.91,'#101a23'],[.98,'#364f58'],[1,'#17262e']]);
   ctx.beginPath();ctx.moveTo(-72,-315);ctx.bezierCurveTo(-74,-280,-105,-276,-105,-233);ctx.lineTo(-105,-9);ctx.quadraticCurveTo(-104,10,-78,12);ctx.lineTo(78,12);ctx.quadraticCurveTo(103,11,105,-9);ctx.lineTo(105,-233);ctx.bezierCurveTo(105,-269,72,-280,72,-315);ctx.closePath();
   ctx.fillStyle=body;ctx.fill();ctx.strokeStyle='rgba(166,199,213,.49)';ctx.lineWidth=1.05;ctx.stroke();
   ctx.save();ctx.clip();
   ctx.globalAlpha=.25;ctx.fillStyle=grain;ctx.fillRect(-105,-330,210,348);
   for(let j=0;j<132;j++){
     const sy=-276+hash(j+50)*276,sx=-104+hash(j+5)*160;
     line(sx,sy,sx+10+hash(j+17)*34,sy+hash(j+22)*.6, j%3?'rgba(157,178,185,.095)':'rgba(5,11,15,.26)',.45);
   }
   ctx.restore();
   const foot=gradient(-103,0,103,0,[[0,'#111823'],[.20,'#425561'],[.5,'#293e49'],[.83,'#192530'],[1,'#304c59']]);
   rect(-104,-20,208,31,7,foot);
   line(-100,-20,100,-20,trim,2);
   rect(-69,-324,138,35,7,gradient(-69,0,69,0,[[0,'#272927'],[.22,'#c2b19d'],[.49,'#757773'],[.86,'#303e43'],[1,'#7b8782']]));
   ellipse(0,-325,67,16,'#171818','#ebe6d9',2.2);
   ellipse(0,-323,60,11,hot?'#3b2014':'#10202b','#8c857c',1.5);
   if(open){
     for(let i=0;i<5;i++)ellipse(0,-316+i*6,67,9,null,'rgba(231,220,200,.37)',1.1);
   }
   if(cap){
     ctx.save();ctx.translate(stride,7-open);const shell=gradient(-81,0,81,0,[[0,'#141719'],[.17,'#455056'],[.51,'#2f383d'],[.84,'#151c21'],[1,'#556272']]);
     rect(-80,-388,160,67,10,shell);ellipse(0,-386,79,18,gradient(-80,-391,80,-373,[[0,'#12191e'],[.46,'#48565a'],[1,'#1a232b']]),'#5e6d71',1.2);
     for(let i=0;i<31;i++){
       const a=-1.52+i*3.04/30+rotation*.33;const X=77*Math.sin(a);
       line(X,-371+4*Math.abs(Math.sin(a)),X,-327, i%3===0?'rgba(141,163,173,.38)':'rgba(10,13,16,.72)',1.45);
     }
     line(-74,-323,74,-323,'#bc9d79',2.15);ctx.restore();
   }
   label('VACUUM',0,-122,{align:'center',size:12,color:'#bcc6c7'});line(-31,-109,31,-109,'rgba(203,213,215,.45)',1);
   ctx.restore();
 }
 function mug(x,y,s,{glass=true,fill=1,tilt=0,steamLevel=0,time=0}={}){
   ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);
   if(!glass){
     ctx.beginPath();ctx.ellipse(73,-86,38,47,0,-1.8,1.6);
     ctx.lineWidth=18;ctx.strokeStyle='#a78973';ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle='#ddcbb3';ctx.stroke();
   }
   ctx.beginPath();ctx.moveTo(-78,-140);ctx.lineTo(-63,-12);ctx.quadraticCurveTo(0,13,63,-12);ctx.lineTo(78,-140);ctx.closePath();
   ctx.save();ctx.clip();
   ctx.fillStyle=glass?gradient(-78,0,78,0,[[0,'#42515e'],[.09,'#96aab5'],[.16,'#394751'],[.46,'#182127'],[.87,'#344b5b'],[.95,'#8babb9'],[1,'#38505e']]):gradient(-78,0,78,0,[[0,'#544236'],[.16,'#bda99a'],[.42,'#ddd0bd'],[.73,'#a99480'],[1,'#635447']]);ctx.fillRect(-80,-155,160,170);
   if(glass){
     const h=lerp(-13,-120,fill);
     ctx.fillStyle=gradient(-80,h,70,0,[[0,'#a9632a'],[.27,'#95501c'],[.68,'#683014'],[1,'#2c1a16']]);ctx.fillRect(-80,h,160,160);
     ellipse(0,h,lerp(62,76,fill),18,'#925127','#d8a574',1);
     line(-65,-132,-54,-21,'rgba(227,246,255,.51)',3.3);line(66,-135,53,-28,'rgba(211,239,255,.21)',2.4);
   }
   ctx.globalAlpha=.20;ctx.fillStyle=grain;ctx.fillRect(-80,-160,160,185);
   ctx.restore();
   ellipse(0,-140,78,23,glass?'rgba(101,120,131,.09)':'#876852',glass?'#b3c7cf':'#e2d3b9',2.7);
   if(!glass)ellipse(0,-136,68,17,'#683919','#a9764d',1.2);
   if(steamLevel)steam(0,-155,s===0?0:steamLevel,time);
   ctx.restore();
 }
 function steam(x,y,strength,t){
   ctx.save();ctx.globalCompositeOperation='screen';
   for(let j=0;j<15;j++){
     const a=fract(t*.46+j/15), b=Math.sin(t*1.12+j),X=x+Math.sin(a*5+j*.8)*(12+37*a)+b*10, Y=y-a*145;
     const r=14+a*32; ellipse(X,Y,r,r,radial(X,Y,r,'rgba(225,226,229,'+(.16*strength*Math.sin(Math.PI*a))+')'));
   }
   ctx.restore();
 }
 function metalGradient(x,X,light=false){
   return gradient(x,0,X,0,[[0,light?'#60666a':'#252f36'],[.21,'#a3a7a3'],[.32,'#f7e9d6'],[.47,'#696a6b'],[.70,'#3a464d'],[.88,'#a8afb4'],[1,'#474d51']]);
 }
 function vesselSection(x,y,s,{spread=0,heat=1,cap=0,light=false}={}){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   const sides=[-1,1];
   function shell(f,offset){
     ctx.beginPath();ctx.moveTo(f*70+offset,-341);ctx.lineTo(f*79+offset,-315);ctx.quadraticCurveTo(f*111+offset,-282,f*111+offset,-250);
     ctx.lineTo(f*111+offset,-19);ctx.quadraticCurveTo(f*111+offset,3,offset,5);
     ctx.lineTo(offset,-16);ctx.quadraticCurveTo(f*91+offset,-18,f*91+offset,-34);ctx.lineTo(f*91+offset,-248);
     ctx.quadraticCurveTo(f*90+offset,-271,f*63+offset,-309);ctx.lineTo(f*55+offset,-329);ctx.closePath();
     ctx.fillStyle=metalGradient(f<0?-130+offset:offset,f<0?offset:130+offset,light);ctx.fill();ctx.lineWidth=1.3;ctx.strokeStyle=light?'#535b5f':'#b4c4cb';ctx.stroke();
     ctx.save();ctx.clip();ctx.globalAlpha=.26;ctx.fillStyle=grain;ctx.fillRect(-120+offset,-342,242,360);ctx.restore();
     for(let i=0;i<8;i++){
       const dx=offset+f*91+f*i*2.15;line(dx,-239,dx,-29,i%2?'rgba(247,241,224,.16)':'rgba(16,22,27,.31)',.75);
     }
   }
   for(const f of sides)shell(f,f*spread);
   ctx.beginPath();ctx.moveTo(-61,-320);ctx.quadraticCurveTo(-79,-289,-79,-251);ctx.lineTo(-79,-43);
   ctx.quadraticCurveTo(-78,-29,0,-29);ctx.quadraticCurveTo(78,-29,79,-43);ctx.lineTo(79,-251);
   ctx.quadraticCurveTo(79,-289,61,-320);ctx.closePath();
   ctx.fillStyle=gradient(-80,0,80,0,[[0,'#978974'],[.18,'#e2d7c1'],[.26,'#332d2b'],[.8,'#17191b'],[1,'#c8bda9']]);ctx.fill();ctx.strokeStyle='#f4e8d8';ctx.lineWidth=2;ctx.stroke();
   ctx.save();rr(-73,-249,146,213,18);ctx.clip();
   ctx.fillStyle=gradient(-50,-239,40,-40,[[0,'#ebaa57'],[.19,'#a35023'],[.58,'#5f2a14'],[1,'#2c1f1a']]);ctx.fillRect(-75,-235,150,205);
   ellipse(0,-233,73,11,'#995929','#ffc49a',1.4);
   for(let i=0;i<85;i++){
     const a=hash(i+271),X=-70+hash(i+925)*140,Y=-224+hash(i+12)*182;
     ellipse(X,Y,.6+a*1.1,.4+a*.9,'rgba(245,175,91,'+(.07+a*.15)+')');
   }
   ctx.restore();
   ctx.fillStyle=radial(-10,-195,91,'rgba(255,131,48,'+(heat*.21)+')');ctx.fillRect(-74,-275,149,200);
   for(const f of sides){
     if(spread<3){
       ctx.beginPath();ctx.moveTo(f*72,-340);ctx.lineTo(f*58,-320);ctx.lineTo(f*68,-312);ctx.lineTo(f*82,-321);ctx.closePath();
       ctx.fillStyle=metalGradient(-96,92,light);ctx.fill();ctx.strokeStyle='#bbad97';ctx.lineWidth=1.15;ctx.stroke();
     }else{
       line(f*(70+spread),-340,f*(50+spread),-340,light?'#746960':'#b49f86',3.0);
     }
   }
   if(cap>0){
     const Y=-378-cap*22;rect(-79,Y,158,56,8,metalGradient(-78,79,light));
     rect(-69,Y+46,138,9,2,'#2d2320');line(-66,Y+43,66,Y+43,'#e0a66d',2);
     for(let i=0;i<26;i++)line(-70+i*5.6,Y+8,-70+i*5.6,Y+37,'rgba(26,29,31,.51)',1);
   }
   ctx.restore();
 }
 function metalWall(x,y,w,h,cold=false){
   const g=gradient(x,0,x+w,0,[[0,'#4c5558'],[.15,'#b9c1c2'],[.23,'#e5edec'],[.31,'#6b7779'],[.75,'#3d484e'],[.98,cold?'#a7c5d2':'#dbc2a3'],[1,'#272f34']]);
   rect(x,y,w,h,2,g);ctx.save();rr(x,y,w,h,2);ctx.clip();
   for(let i=0;i<185;i++){const sy=y+hash(i+81)*h,sx=x+hash(i+62)*w;line(sx,sy,sx+11+hash(i+44)*w*.35,sy,i%2?'rgba(222,228,226,.16)':'rgba(20,25,25,.34)',.6);}
   ctx.globalAlpha=.54;ctx.fillStyle=grain;ctx.fillRect(x,y,w,h);ctx.restore();
 }
 function gapStage({mode,t,light=false}){
   const x=180,X=540,y=451,h=325;
   shadow(360,y+h+28,250,29,.59);metalWall(x-45,y,82,h);metalWall(X-35,y,82,h,true);
   ctx.fillStyle=gradient(x+36,0,X-36,0,[[0,'rgba(242,114,50,.23)'],[1,'rgba(70,143,166,.09)']]);ctx.fillRect(x+36,y,X-x-72,h);
   const air=mode==='air', vacuum=mode==='vacuum';
   if(air||vacuum){
     const n=air?46:4,play=ease(.08,.52,t);
     for(let i=0;i<n;i++){
       const p=fract(hash(i+78)+t*(.28+hash(i+9)*.48)),q=hash(i+56);
       const sx=lerp(x+53,X-52,p),sy=y+30+q*(h-54)+Math.sin(p*tau+i)*9;
       const hot=1-p;const rgb=hot>.47?'246,156,89':'143,205,225';
       const alpha=play*(air?1:.64);
       ellipse(sx,sy,14,14,radial(sx,sy,14,'rgba('+rgb+','+(.35*alpha)+')'));
       ellipse(sx,sy,1.4+hash(i+23)*2.7,1.4+hash(i+23)*2.7,'rgba('+rgb+','+(.92*alpha)+')');
       if(air&&i%4===0)line(sx-18,sy+5,sx-4,sy+1,'rgba('+rgb+','+(.35*alpha)+')',.9);
     }
   }else{
     const bounce=mode==='mirror';
     for(let k=0;k<4;k++){
       const base=y+64+k*62, phase=fract(t*1.65+k*.13);
       const sx=x+39,ex=X-36,len=ex-sx;
       if(bounce){
         line(ex-1,base-25,ex-1,base+31,'rgba(210,228,239,.75)',1.1);
       }
       let tip=null;ctx.save();ctx.beginPath();
       for(let j=0;j<=160;j++){
         const g=j/160, px=sx+len*g;
         const tt=g-(bounce?1-phase:phase);
         const py=base+Math.sin(g*22-phase*tau*2)*8*(1-((g-.5)*(g-.5)));
         if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
         if(Math.abs(tt)<.005) tip=[px,py];
       }
       ctx.lineWidth=2;ctx.strokeStyle=light?'#a1462a':'rgba(255,167,91,.75)';ctx.stroke();if(tip)ellipse(...tip,16,16,radial(...tip,16,'rgba(255,167,79,.58)'));ctx.restore();
     }
   }
   if(mode!=='mirror')annotation('INNER WALL',x+28,466,105,418,{light,align:'left'});
   annotation('OUTER WALL',X-15,469,624,418,{light,align:'right'});
   label(air?'AIR IN GAP':vacuum?'MOST OF THE AIR REMOVED':bounceName(mode),360,853,{size:16,align:'center',color:light?'#484c4e':'#c5c8c6'});
 }
 function bounceName(mode){return mode==='mirror'?'REFLECTIVE SURFACE':'THERMAL RADIATION';}
 function thermometer(x,y,val,color){
   rect(x-17,y,34,231,15,gradient(x-18,0,x+18,0,[[0,'#25383f'],[.34,'#728a92'],[.65,'#344750'],[1,'#1a303a']]));rect(x-5,y+14,10,207,5,'#1a2024');
   rect(x-4,y+209-val*187,8,13+val*187,4,color);
   ellipse(x,y+216,19,19,'#42535b','#82929b',1.2);ellipse(x,y+216,12,12,color);
   for(let i=0;i<7;i++)line(x+15,y+33+i*27,x+29+(i%3===0?7:0),y+33+i*27,'#a5aab1',1);
 }
 function analogClock(x,y,s,t){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   shadow(0,147,126,26,.59);ellipse(0,0,139,139,radial(20,-73,240,'#a18a6b','#201b1b'),'#151618',4);
   ellipse(0,0,122,122,'#e3dcca','#6e6255',3);
   ellipse(0,0,115,115,radial(-24,-34,132,'#f4e9d5','#ae9e89'));
   for(let i=0;i<60;i++){const a=(i/60)*tau, len=i%5?4:12;line(Math.sin(a)*(106-len),-Math.cos(a)*(106-len),Math.sin(a)*106,-Math.cos(a)*106,'#3d3630',i%5?1.2:3);}
   for(let i=1;i<=12;i++){const a=i*tau/12;label(String(i),Math.sin(a)*80,-Math.cos(a)*80,{size:16,color:'#2b2523',align:'center'});}
   const minute=(.08+ease(.17,.94,t)*.80)*tau,hour=(.55+ease(.17,.94,t)*.07)*tau;
   line(0,0,Math.sin(hour)*54,-Math.cos(hour)*54,'#2b2b2e',8);line(0,0,Math.sin(minute)*83,-Math.cos(minute)*83,'#1e262c',4);
   line(0,0,Math.sin(t*17)*94,-Math.cos(t*17)*94,'#973f2e',1.65);
   ellipse(0,0,7,7,'#654d38');ctx.restore();
 }
 function stream(x,y,ex,ey,t,strength){
   if(strength<=.002)return;
   ctx.save();ctx.globalAlpha=strength;
   const g=gradient(x,y,ex,ey,[[0,'rgba(252,183,100,.75)'],[.29,'rgba(174,85,27,.83)'],[.82,'rgba(237,136,48,.82)'],[1,'rgba(127,66,27,.72)']]);
   ctx.beginPath();ctx.moveTo(x-7,y);ctx.bezierCurveTo(x-20,lerp(y,ey,.40),ex-21,lerp(y,ey,.62),ex-5,ey);
   ctx.lineTo(ex+9,ey);ctx.bezierCurveTo(ex-5,lerp(y,ey,.62),x-1,lerp(y,ey,.39),x+4,y);ctx.closePath();ctx.fillStyle=g;ctx.fill();
   for(let i=0;i<22;i++){
     const u=fract(t*3.7+i/22),k=Math.sin(i+u*tau)*4;const X=lerp(x,ex,u)-19*Math.sin(Math.PI*u)+k,Y=lerp(y,ey,u);
     ellipse(X,Y,1.3+hash(i+17),.8+hash(i+19),'rgba(255,207,142,.54)');
   }
   const impact=fract(t*3.2);ellipse(ex,ey,10+impact*22,2+impact*5,null,'rgba(255,190,121,'+((1-impact)*.55)+')',1.4);
   ctx.restore();
 }
 function grip(tx,ty,angle,front){
   const z=.98;
   const localX=-131,localY=-99;
   const gx=tx+z*(localX*Math.cos(angle)-localY*Math.sin(angle));
   const gy=ty+z*(localX*Math.sin(angle)+localY*Math.cos(angle));
   if(!front){
     // A cropped working sleeve physically joins the same grip point at every frame.
     ctx.beginPath();ctx.moveTo(-60,gy+157);ctx.bezierCurveTo(gx*.36,gy+123,gx-77,gy+48,gx-30,gy-2);
     ctx.lineTo(gx-5,gy+21);ctx.bezierCurveTo(gx-19,gy+81,gx*.39,gy+155,-60,gy+233);ctx.closePath();
     ctx.fillStyle=gradient(0,gy+17,30,gy+154,[[0,'#808379'],[.35,'#5a6059'],[.72,'#343b39'],[1,'#202929']]);ctx.fill();
     ctx.strokeStyle='rgba(210,209,186,.18)';ctx.lineWidth=1.2;ctx.stroke();
     for(let i=0;i<34;i++){const x=-52+i*3.9;line(x,gy+164-(i*1.44),x+12,gy+149-i*1.84,'rgba(200,203,184,.13)',.65);}
     ctx.save();ctx.translate(gx-20,gy+22);ctx.rotate(-.68);rect(-23,-5,35,55,4,gradient(-23,0,12,0,[[0,'#292e2b'],[.42,'#62675c'],[1,'#3b423c']]));line(-21,36,10,36,'#777c70',1.0);ctx.restore();
     return;
   }
   ctx.save();ctx.translate(tx,ty);ctx.rotate(angle);ctx.scale(z,z);
   const skin=gradient(-127,-153,-42,-86,[[0,'#55362d'],[.22,'#a36c51'],[.48,'#c09575'],[.73,'#986347'],[1,'#663e30']]);
   ctx.beginPath();ctx.moveTo(-132,-95);ctx.quadraticCurveTo(-135,-117,-117,-134);
   ctx.quadraticCurveTo(-105,-150,-94,-153);ctx.quadraticCurveTo(-80,-154,-75,-144);
   ctx.quadraticCurveTo(-71,-131,-84,-126);ctx.lineTo(-99,-120);ctx.quadraticCurveTo(-96,-110,-92,-99);
   ctx.quadraticCurveTo(-100,-82,-117,-77);ctx.quadraticCurveTo(-128,-81,-132,-95);ctx.closePath();
   ctx.fillStyle=skin;ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#7a5947';ctx.stroke();
   ctx.beginPath();ctx.ellipse(-86,-141,6,8,-.7,0,tau);ctx.fillStyle='#cfad92';ctx.fill();
   line(-105,-110,-113,-101,'rgba(70,44,40,.36)',1.15);
   for(let i=0;i<3;i++){
     const y=-128+i*14;rect(-108,y,17-i*1.4,10,5,gradient(-108,y,-91,y+9,[[0,'#90614b'],[.48,'#b48667'],[1,'#78523d']]));
     line(-101,y+3,-99,y+5,'rgba(237,204,173,.45)',.9);
   }
   ctx.restore();
 }
 function pitcher(x,y,s,rot){
   ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
   ctx.beginPath();ctx.moveTo(5,-39);ctx.bezierCurveTo(41,-42,66,-115,128,-145);ctx.lineTo(164,-94);
   ctx.bezierCurveTo(101,-46,91,6,17,1);ctx.closePath();
   ctx.fillStyle=metalGradient(12,162);ctx.fill();ctx.strokeStyle='#a9b1b3';ctx.lineWidth=1.5;ctx.stroke();
   ellipse(10,-19,8,19,'#1a1918','#987c65',2.8);ctx.restore();
 }
 function paperChart(p){
   const X=110,Y=495,w=500,h=348;
   ctx.fillStyle=radial(360,645,295,'rgba(42,90,106,.22)');ctx.fillRect(X-35,Y-48,w+70,h+100);
   ctx.save();rr(X,Y,w,h,4);ctx.clip();ctx.globalAlpha=.52;ctx.fillStyle=grain;ctx.fillRect(X,Y,w,h);ctx.restore();
   const x=177,y=553,xx=567,yy=780;
   for(let i=0;i<=5;i++){const row=lerp(y,yy,i/5);line(x,row,xx,row,'#53616a',.8);}
   line(x,y,x,yy,'#9aa8a5',1.8);line(x,yy,xx,yy,'#9aa8a5',1.8);
   label('HEAT REMAINING',x,y-17,{size:13,color:'#b2bcb6'});label('TIME',xx,yy+24,{size:13,color:'#b2bcb6',align:'right'});
   for(const [a,color,k] of [[.86,'#e7a482',3.0],[.48,'#7ebdcb',1.23]]){
     const u=ease(.04,.82,p);ctx.beginPath();
     for(let i=0;i<=110;i++){const f=u*i/110,dx=x+f*(xx-x),dy=y+30+(yy-y-36)*a*(1-Math.exp(-k*f));i?ctx.lineTo(dx,dy):ctx.moveTo(dx,dy);}
     ctx.strokeStyle=color;ctx.lineWidth=3.5;ctx.stroke();
   }
   if(p>.56){
     label('VACUUM FLASK',443,629,{size:13,color:'#9bd0d6'});
     label('OPEN CUP',444,719,{size:13,color:'#e2a47d'});
   }
   label('Illustrative curves, not test data',111,876,{size:15,color:'#a9b1b0',weight:500});
 }
 function camera(s,x,y,fn){ctx.save();ctx.translate(360+x,640+y);ctx.scale(s,s);ctx.translate(-360,-640);fn();ctx.restore();}

 function clothBackground(kind){
   if(kind==='paper'){backdrop('paper',0);return;}
   ctx.fillStyle=gradient(0,0,500,H,[[0,'#10181a'],[.49,'#26352b'],[1,'#111816']]);ctx.fillRect(0,0,W,H);
   ctx.fillStyle=radial(210,570,530,'rgba(198,147,72,.19)');ctx.fillRect(0,0,W,H);
 }
 function clothPanel(side,sliderY,variant=-1){
   const x=side<0?0:720;
   const seam=y=>360+side*(30+103*(1-ease(sliderY-300,sliderY+19,y)));
   let points=[];
   for(let y=309;y<=1070;y+=6)points.push([seam(y),y]);
   ctx.beginPath();ctx.moveTo(x,330);ctx.lineTo(side<0?118:602,385);ctx.lineTo(side<0?273:447,301);
   for(const a of points)ctx.lineTo(...a);
   ctx.lineTo(x,1097);ctx.closePath();
   const g=gradient(x,533,360,670,[[0,'#182525'],[.26,'#2a4746'],[.46,'#556f63'],[.69,'#354c43'],[1,'#617564']]);
   ctx.fillStyle=variant===1?'#526052':g;ctx.fill();ctx.save();ctx.clip();
   ctx.globalAlpha=.60;ctx.fillStyle=grain;ctx.fillRect(0,310,720,800);ctx.globalAlpha=1;
   for(let i=0;i<230;i++){
     const X=side<0?i*1.76:720-i*1.76;
     line(X,321,X-85*side,1070,i%4===0?'rgba(204,219,187,.10)':'rgba(10,22,17,.16)',.58);
   }
   for(const p of [1,2,3]){
     const start=side<0?30+p*51:690-p*51;
     ctx.beginPath();ctx.moveTo(start,407);ctx.bezierCurveTo(start+53*side,570,start-28*side,866,start+68*side,1027);
     ctx.strokeStyle=p===2?'rgba(8,23,18,.34)':'rgba(224,226,172,.10)';ctx.lineWidth=p===2?5:2.4;ctx.stroke();
   }
   for(let y=359;y<1052;y+=9){
     const a=seam(y)+side*22,b=seam(y+6)+side*22;line(a,y,b,y+6,'#ac9e74',1.2);
     line(seam(y)+side*26,y,seam(y+6)+side*26,y+6,'rgba(12,30,22,.7)',.8);
   }
   ctx.restore();
 }
 function brass(x,X){
   return gradient(x,0,X,0,[[0,'#5c3e23'],[.12,'#96704a'],[.31,'#f2d498'],[.45,'#b38c58'],[.71,'#8a6040'],[.93,'#e1bb76'],[1,'#6b4d33']]);
 }
 function tooth(x,y,side,{s=1,selected=false,brushed=true}={}){
   ctx.save();ctx.translate(x,y);ctx.scale(s*side,s);
   ctx.beginPath();ctx.moveTo(-16,-6);ctx.lineTo(-5,-8);ctx.lineTo(2,-6);ctx.lineTo(7,-4);ctx.lineTo(13,-4);ctx.quadraticCurveTo(17,0,13,4);
   ctx.lineTo(7,4);ctx.lineTo(3,7);ctx.lineTo(-5,8);ctx.lineTo(-16,6);ctx.closePath();
   ctx.fillStyle=selected?'#efbd76':brass(-17,16);ctx.fill();ctx.lineWidth=.76;ctx.strokeStyle='#f8dca0';ctx.stroke();
   ctx.beginPath();ctx.moveTo(-16,6);ctx.lineTo(-5,8);ctx.lineTo(3,7);ctx.lineTo(10,5);ctx.lineTo(10,8);ctx.lineTo(2,10);ctx.lineTo(-16,9);ctx.closePath();ctx.fillStyle='#67472f';ctx.fill();
   if(brushed)for(let i=0;i<4;i++)line(-11,-4+i*2.3,3,-5+i*2.3,'rgba(251,220,160,.27)',.45);
   ctx.restore();
 }
 function railX(y,sy,side,spacing=1){
   const opened=1-ease(sy-240,sy+22,y);
   return 360+side*(11+opened*73*spacing);
 }
 function zipRails(sy,{fabric=false,spacing=1}={}){
   if(fabric){clothPanel(-1,sy);clothPanel(1,sy);}
   for(const side of [-1,1]){
    ctx.beginPath();
    for(let y=315;y<1062;y+=5){const X=railX(y,sy,side,spacing);y===315?ctx.moveTo(X,y):ctx.lineTo(X,y);}
    ctx.lineWidth=32;ctx.strokeStyle='#192a25';ctx.stroke();
    ctx.lineWidth=26;ctx.strokeStyle=side<0?'#4e5143':'#42463c';ctx.stroke();
    ctx.lineWidth=21;ctx.strokeStyle=side<0?'#373b2f':'#333a31';ctx.stroke();
    for(let y=329+((side+1)/2)*9;y<1052;y+=18){
     const x=railX(y,sy,side,spacing);tooth(x,y,-side,{s:.94});
     line(x+side*13,y-3,x+side*14,y+5,'rgba(213,200,149,.48)',.65);
    }
   }
 }
 function zipperShell(sy,{transparent=0,pull=0}={}){
   ctx.save();ctx.translate(360,sy);
   shadow(0,39,89,48,.65);
   ctx.beginPath();ctx.moveTo(-51,-63);ctx.quadraticCurveTo(0,-76,51,-63);
   ctx.lineTo(63,-27);ctx.quadraticCurveTo(63,1,36,26);ctx.lineTo(27,62);ctx.quadraticCurveTo(0,68,-27,62);
   ctx.lineTo(-36,26);ctx.quadraticCurveTo(-63,1,-63,-27);ctx.closePath();
   ctx.save();ctx.globalAlpha=1-.82*transparent;ctx.fillStyle=brass(-62,63);ctx.fill();ctx.strokeStyle='#f1cc94';ctx.lineWidth=1.9;ctx.stroke();
   ctx.save();ctx.clip();
   ctx.globalAlpha*=.47;ctx.fillStyle=grain;ctx.fillRect(-65,-75,130,145);
   for(let i=0;i<85;i++){const X=-50+hash(i+15)*93,Y=-63+hash(i+40)*128;line(X,Y,X+6+hash(i+25)*19,Y+.75,'rgba(68,40,17,.23)',.53);}
   ctx.restore();ctx.restore();
   if(transparent>.02){
     ctx.save();ctx.globalAlpha=transparent;
     ctx.strokeStyle='#e1bd86';ctx.lineWidth=2.4;ctx.stroke();
     for(const side of [-1,1]){
       ctx.beginPath();ctx.moveTo(side*42,-49);ctx.bezierCurveTo(side*34,-17,side*15,-9,side*12,44);
       ctx.strokeStyle='#f9cc8e';ctx.lineWidth=4.3;ctx.stroke();
     }
     ctx.beginPath();ctx.moveTo(0,-56);ctx.lineTo(-15,-30);ctx.lineTo(17,-30);ctx.closePath();ctx.fillStyle='#b08958';ctx.fill();ctx.restore();
   }
   if(transparent<.9){
    ctx.save();ctx.globalAlpha=1-transparent;ctx.rotate(pull);rect(-19,-8,38,31,7,'#84603a');
    ellipse(0,11,13,8,null,'#e4bc7f',4);
    ctx.beginPath();ctx.moveTo(-25,18);ctx.quadraticCurveTo(-36,29,-31,72);ctx.quadraticCurveTo(0,101,31,72);
    ctx.quadraticCurveTo(36,30,25,18);ctx.closePath();ctx.fillStyle=brass(-35,35);ctx.fill();ctx.strokeStyle='#f0c98f';ctx.lineWidth=1.5;ctx.stroke();
    rect(-18,49,36,24,6,'#4b3726');line(-16,50,16,50,'#f5d097',1);ctx.restore();
   }
   ctx.restore();
 }
 function zipperSequence(b,p,t){
   const light=false;clothBackground(null);
   const u=ease(.10,.90,p);
   if(b.id==='jacket'||b.id==='return'){
     const sy=lerp(b.id==='jacket'?845:868,444,u);
     camera(b.id==='jacket'?1.02+.08*p:1.14-.09*p,0,0,()=>{
       clothPanel(-1,sy);clothPanel(1,sy);zipRails(sy);zipperShell(sy,{pull:-.12*Math.sin(p*6)});
       for(const side of [-1,1]){
         ctx.save();ctx.translate(360+side*222,817);ctx.rotate(side*.21);
         rect(-78,-7,156,16,5,'#27342c');line(-77,8,77,8,'#9c9a72',1);
         for(let i=-72;i<73;i+=8)line(i,13,i+3,14,'rgba(223,188,136,.4)',.8);
         ctx.restore();
       }
     });
   }else if(b.id==='macro'){
     camera(1.17+.23*u,0,42,()=>{
       zipRails(720,{fabric:true});zipperShell(720);
       if(p>.26)annotation('TWO ROWS',274,457,145,419);
     });
   }else if(b.id==='shell'||b.id==='mesh'||b.id==='reverse'){
     const rev=b.id==='reverse';
     const sy=b.id==='shell'?694:lerp(rev?581:803,rev?802:567,u);
     const sn=b.id==='shell'?ease(.15,.67,p):1;
     camera(b.id==='shell'?1.50:1.30,0,b.id==='shell'?-20:5,()=>{
       zipRails(sy);zipperShell(sy,{transparent:sn});
       if(b.id==='mesh'){
         const track=lerp(511,825,u),fade=.49+Math.sin(t*4)*.15;
         for(const side of [-1,1]){
           const X=railX(track,sy,side);
           ellipse(X,track,24,24,radial(X,track,24,'rgba(240,156,64,'+fade+')'));
         }
       }
       if(p>.29&&b.id==='shell')annotation('Y CHANNEL',360,665,459,618,{align:'right'});
       if(p>.32&&rev)annotation('ROWS SEPARATE',285,540,161,504);
     });
   }else if(b.id==='teeth'){
     const q=ease(.22,.72,p);
     ctx.save();ctx.translate(360,639);ctx.rotate(-.27+u*.14);
     for(let i=-2;i<=2;i++){
       tooth(lerp(-155,-70,q),i*68,1,{s:4.3,selected:i===0});
       tooth(lerp(155,70,q),i*68+34,-1,{s:4.3,selected:i===0});
     }
     ctx.restore();
     if(p>.38)annotation('THE NEXT TOOTH FITS HERE',380,647,556,893,{align:'right'});
   }else if(b.id==='proof'){
     // Two clips tension one piece of fabric. The teeth stay meshed until the slider reaches them.
     const release=ease(.37,.84,p),tension=ease(.06,.27,p),slider=lerp(493,854,release),Y=647;
     camera(lerp(1.42,1.68,ease(.18,.83,p)),0,-64,()=>{
       zipRails(slider,{fabric:true});
       zipperShell(slider,{transparent:.13,pull:lerp(-.12,.14,release)});
       for(const side of [-1,1]){
         const edge=railX(Y,slider,side),outer=edge+side*(132+17*tension);
         for(let i=0;i<4;i++){
           const yy=Y-18+i*12;
           ctx.beginPath();ctx.moveTo(outer,yy);
           ctx.quadraticCurveTo(edge+side*67,yy+3*Math.sin(i),edge+side*41,yy+1);
           ctx.strokeStyle=i%2?'rgba(188,183,135,.34)':'rgba(22,39,32,.61)';ctx.lineWidth=i%2?1.1:2;ctx.stroke();
         }
         const X=outer-15;
         rect(X,Y-17,30,35,4,gradient(X,Y-17,X+30,Y+18,[[0,'#bba277'],[.42,'#83785d'],[1,'#4a4838']]));
         line(X+5,Y-10,X+25,Y-10,'#e3c79b',1.4);
         line(outer+side*14,Y,outer+side*89,Y,'#857a57',3);
       }
       const sy=Y+9;
       if(p>.18&&p<.54){
         tooth(railX(sy,slider,-1),sy,1,{s:.94,selected:true});
         tooth(railX(sy+9,slider,1),sy+9,-1,{s:.94,selected:true});
       }
     });
     if(p>.20&&p<.55)annotation('TEETH STAY MESHED',360,591,152,799);
     if(p>.71)annotation('THE SLIDER FREES THE SEAM',360,lerp(1.42,1.68,ease(.18,.83,p))*(slider-640)+576,645,1042,{align:'right'});
   }
   if(['macro','shell','mesh','reverse','proof'].includes(b.id)){
     ctx.fillStyle=gradient(0,169,0,386,[[0,'#121b1b'],[.38,'#16201d'],[1,'rgba(22,32,29,0)']]);ctx.fillRect(0,0,720,386);
   }
   edgeTone(light?'paper':'cool');
   head(b.lead,b.focus,p,light,['jacket','shell','teeth','return'].includes(b.id));
 }
 function coinPuck(x,y,s=1,{side=false,seen=true}={}){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   const R=side?17:31;
   ellipse(0,4,35,R,'#5c3420','#a3723e',1.7);
   ellipse(0,0,35,R,gradient(-35,-22,23,23,[[0,'#8b562e'],[.5,'#db9955'],[.74,'#b4753f'],[1,'#f1bd78']]),'#f1bb7b',1.55);
   ellipse(0,-.4,29,R*.83,null,'#92592e',1.1);
   for(let j=0;j<26;j++){
     const f=j*tau/26;
     line(Math.cos(f)*25,Math.sin(f)*R*.71,Math.cos(f)*28,Math.sin(f)*R*.79,'rgba(243,196,120,.67)',.72);
   }
   if(seen){ctx.save();ctx.scale(1,side?.64:1);label('5',0,0,{align:'center',size:29,color:'#844c29',weight:700});ctx.restore();}
   ctx.restore();
 }
 function ceramicBowl(x,y,s,{height=0,seen=0,sideview=true,time=0,washed=false}={}){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   const base=washed?'#929f90':'#567075';
   const rx=214,ry=sideview?78:178;
   if(!sideview){
     shadow(0,88,247,130,.66);
     ellipse(0,0,223,188,'#202d30','#748584',4);
     ellipse(0,-4,211,179,radial(-44,-56,230,washed?'#b4c5b8':'#618589','#2d4143'),'#96aaa2',2);
     ellipse(0,13,151,106,radial(0,4,168,'#718f8c','#2d4448'),'rgba(204,232,226,.17)',1.5);
     coinPuck(-39,39,.98);
     ellipse(0,-4,201,171,null,'rgba(220,242,233,.59)',5.2);
     ctx.restore();return;
   }
   shadow(0,157,247,49,.74);
   ctx.beginPath();ctx.moveTo(-rx,0);ctx.bezierCurveTo(-192,85,-138,150,-86,162);
   ctx.quadraticCurveTo(0,179,86,162);ctx.bezierCurveTo(138,150,192,85,rx,0);ctx.closePath();
   ctx.fillStyle=gradient(-220,20,190,115,[[0,'#283b42'],[.16,'#56717a'],[.37,base],[.55,'#6c898a'],[.80,'#344951'],[1,'#233539']]);ctx.fill();
   ctx.save();ctx.clip();
   ctx.fillStyle=grain;ctx.globalAlpha=.48;ctx.fillRect(-218,-7,438,189);ctx.globalAlpha=1;
   for(let i=0;i<22;i++){const yy=i*5+27;ellipse(0,yy,190-i*4.7,41,null,i%3?'rgba(185,222,223,.14)':'rgba(32,64,68,.19)',.72);}
   ctx.restore();
   ellipse(0,0,rx,ry,gradient(-50,-86,45,69,[[0,'#90a9a8'],[.14,'#516165'],[.44,'#354c50'],[.76,'#697e7a'],[1,'#172c32']]),'#b8c9c1',3);
   ctx.save();ellipse(0,-1,rx-9,ry-8,null);ctx.clip();
   if(height>0){
     const Y=lerp(57,1,height);
     ellipse(0,Y,lerp(102,rx-9,height),lerp(30,ry-14,height),gradient(-20,-77,40,73,[[0,'#527b83'],[.54,'#477176'],[1,'#8bb8b5']]),'rgba(192,229,228,.52)',1.6);
     for(let i=0;i<3;i++){
       const wave=(time*.59+i*.31)%1, W=30+wave*128;
       ellipse(60,Y+4,W,5+wave*23,null,'rgba(213,243,237,'+((1-wave)*.23)+')',1.5);
     }
   }
   if(seen>.001){
     ctx.globalAlpha=seen;
     coinPuck(-52,lerp(59,36,height),1.03,{side:true});ctx.globalAlpha=1;
   }
   ellipse(0,0,rx,ry,null,'rgba(240,242,212,.44)',5);
   ctx.restore();
   ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,.07,Math.PI-.07);ctx.lineWidth=4.3;ctx.strokeStyle='#afc7bd';ctx.stroke();
   ctx.restore();
 }
 function opticsDiagram(p,apparent,t){
   // Same oak surface and ceramic profile as the live shot; the front wall peels away.
   worktop(845,-41);
   const x=360,y=698;
   const a=[292,830],bend=[410,698],observer=[642,578],water=698;
   shadow(x,850,247,40,.74);
   ctx.beginPath();ctx.moveTo(142,663);ctx.bezierCurveTo(167,750,218,833,315,851);
   ctx.quadraticCurveTo(423,864,477,804);ctx.quadraticCurveTo(505,768,520,662);
   ctx.lineWidth=10;ctx.strokeStyle=gradient(132,660,527,813,[[0,'#93b0a8'],[.55,'#567878'],[1,'#acbca6']]);ctx.stroke();
   ctx.beginPath();ctx.moveTo(154,water);ctx.lineTo(513,water);ctx.bezierCurveTo(501,767,478,817,427,837);
   ctx.quadraticCurveTo(357,863,295,842);ctx.bezierCurveTo(221,812,173,777,154,water);ctx.closePath();
   ctx.fillStyle=gradient(139,water,518,852,[[0,'rgba(109,185,185,.43)'],[.53,'rgba(55,110,128,.59)'],[1,'rgba(39,75,95,.35)']]);ctx.fill();
   ctx.save();ctx.clip();ctx.globalAlpha=.19;ctx.fillStyle=grain;ctx.fillRect(151,698,366,160);ctx.restore();
   line(154,water,513,water,'rgba(177,222,218,.75)',1.7);
   line(162,water+4,489,water+4,'rgba(228,236,198,.25)',1.0);
   ellipse(144,660,5,4,'#d4d9c3');ellipse(519,661,5,4,'#d4d9c3');
   coinPuck(...a,.59,{side:true,seen:false});
   const travel=ease(.13,.48,p), intoAir=ease(.41,.81,p);
   line(...a,lerp(a[0],bend[0],travel),lerp(a[1],bend[1],travel),'#f1b98d',2.6);
   if(intoAir>.01)line(...bend,lerp(bend[0],observer[0],intoAir),lerp(bend[1],observer[1],intoAir),'#ffd4a3',2.3);
   if(p>.31){ellipse(...bend,4.6,4.6,'#efb887');ctx.save();ctx.setLineDash([4,7]);line(bend[0],628,bend[0],759,'rgba(155,217,217,.67)',1.25);ctx.restore();}
   if(p>.56){ellipse(...observer,2.6,2.6,'#ced7c0');label('YOUR VIEW',observer[0]-7,observer[1]-19,{align:'right',size:12,color:'#d9d8c1'});}
   // Dashed projection extends the actual outgoing ray; it does not move the coin.
   if(apparent){
     const z=ease(.52,.92,p),gx=lerp(bend[0],a[0],z),gy=lerp(bend[1],bend[1]+(a[0]-bend[0])*(observer[1]-bend[1])/(observer[0]-bend[0]),z);
     ctx.save();ctx.setLineDash([7,5]);line(...bend,gx,gy,'#88ced1',2.2);ctx.restore();
     if(p>.69){ellipse(gx,gy,4.3,4.3,'#a2d5d3');annotation('WHERE IT SEEMS TO BE',gx,gy,252,605,{align:'right'});}
   }else if(p>.39)annotation('BENDS AT WATER',...bend,353,583,{align:'right'});
 }
 function coinSequence(b,p,t){
   const light=false;
   backdrop('warm',t);
   const u=ease(.10,.92,p);
   if(b.id==='rays'||b.id==='apparent'){opticsDiagram(p,b.id==='apparent',t);}
   else if(b.id==='split'){
     // One locked lens, one prop; a cut changes the water state, never the bowl or coin.
     const wet=p>.46;
     worktop(786,-41);
     ceramicBowl(360,686,1.13,{height:wet?.9:0,seen:wet?1:0,time:0});
     if(wet)annotation('COIN VISIBLE',302,731,178,542,{align:'right'});
     else annotation('FRONT RIM',432,770,553,541,{align:'right'});
     label(wet?'WATER ADDED':'DRY',155,881,{size:13,color:'#d9c3ae'});
   }else if(b.id==='overhead'){
     camera(1.03+.18*u,0,0,()=>{worktop(690,25);ceramicBowl(360,668,1.05,{sideview:false});
       if(p>.24)annotation('COIN',320,706,111,505);
     });
   }else{
     const fill=b.id==='water'?ease(.17,.79,p):b.id==='reveal'?.9:0;
     const show=b.id==='water'?ease(.51,.78,p):b.id==='reveal'?1:0;
     const framing=b.id==='reveal'?1.00+.08*u:1.0;
     camera(framing,0,b.id==='sight'?18*ease(0,1,p):0,()=>{
       worktop(786,-41);ceramicBowl(360,686,1.13,{height:fill,seen:show,time:t});
       if(b.id==='water'){
         const strength=ease(.10,.19,p)*(1-ease(.72,.81,p));
         // Keep the spout visible and put the stream on its lower lip.
         const approach=ease(.01,.11,p)*(1-ease(.81,.96,p));
         ctx.save();ctx.translate(543+67*(1-approach),408-51*(1-approach));ctx.rotate(-.63);
         ctx.beginPath();ctx.moveTo(-13,-14);ctx.lineTo(28,-7);ctx.bezierCurveTo(51,-2,77,39,117,49);
         ctx.quadraticCurveTo(168,43,179,-4);ctx.lineTo(142,-78);ctx.quadraticCurveTo(119,-102,92,-76);
         ctx.bezierCurveTo(68,-45,51,-26,24,-27);ctx.lineTo(-8,-30);ctx.closePath();
         ctx.fillStyle=gradient(-12,-26,162,31,[[0,'rgba(183,223,227,.67)'],[.29,'rgba(83,129,142,.42)'],[.63,'rgba(122,183,193,.38)'],[1,'rgba(219,245,236,.66)']]);ctx.fill();
         ctx.strokeStyle='#a8c6c5';ctx.lineWidth=2.2;ctx.stroke();
         ctx.save();ctx.clip();ctx.fillStyle=gradient(37,-14,54,49,[[0,'rgba(137,204,216,.12)'],[1,'rgba(97,163,183,.73)']]);
         ctx.fillRect(21,-10+18*fill,160,64);line(36,-10+18*fill,176,-10+18*fill,'rgba(211,248,243,.64)',1.5);ctx.restore();
         ctx.beginPath();ctx.ellipse(-9,-20,7,11,.45,0,tau);ctx.fillStyle='#546d73';ctx.fill();ctx.strokeStyle='#cee8e6';ctx.lineWidth=1.6;ctx.stroke();
         ctx.restore();
         ctx.save();ctx.globalAlpha=.8*strength;
         ctx.beginPath();ctx.moveTo(543,395);ctx.bezierCurveTo(521,505,485,564,421,686-52*fill);
         ctx.strokeStyle='rgba(193,232,240,.60)';ctx.lineWidth=12;ctx.stroke();
         ctx.strokeStyle='rgba(251,253,246,.76)';ctx.lineWidth=2.6;ctx.stroke();
         for(let i=0;i<17;i++){
           const d=(t*2.7+i*.071)%1,x=lerp(543,421,d)+12*Math.sin(d*3),y=lerp(395,686-52*fill,d);
           ellipse(x,y,2.7,2.8,'rgba(242,249,238,.64)');
         }
         ctx.restore();
       }
       if(b.id==='dry'&&p>.32)annotation('FRONT RIM',375,767,551,548,{align:'right'});
     });
   }
   edgeTone(light?'paper':'warm');
   head(b.lead,b.focus,p,light,['sight','water','rays','reveal'].includes(b.id));
 }



 // Character keys use a grounded foot origin; scene props share the actor's coordinate system.
 const people={
   noa:{skin:['#e4b091','#b8795d','#795043'],hair:'#29202a',coat:['#cad2bf','#76877b','#3c5351'],pants:'#263748',shoe:'#c2b9a8',style:'braid'},
   eli:{skin:['#d4a07b','#966142','#573629'],hair:'#272524',coat:['#c18468','#a2574a','#542e31'],pants:'#27343c',shoe:'#c0a999',style:'curls'},
   ren:{skin:['#d5ab8a','#9f7158','#64493e'],hair:'#252e30',coat:['#c7bf92','#959267','#535c48'],pants:'#233e4a',shoe:'#e1cdb3',style:'short'},
 };
 function polyCast(points,fill,ink=null,w=1.3){
   ctx.beginPath();for(const [i,q] of points.entries())i?ctx.lineTo(...q):ctx.moveTo(...q);ctx.closePath();
   ctx.fillStyle=fill;ctx.fill();if(ink){ctx.lineWidth=w;ctx.strokeStyle=ink;ctx.stroke();}
 }
 function palmAt(x,y,rot,c,open=true){
   ctx.save();ctx.translate(x,y);ctx.rotate(rot);
   const skin=gradient(-13,-12,15,12,[[0,c.skin[0]],[.62,c.skin[1]],[1,c.skin[2]]]);
   ctx.beginPath();ctx.moveTo(-13,12);ctx.quadraticCurveTo(-20,1,-14,-8);
   if(open){
     ctx.quadraticCurveTo(-14,-22,-9,-23);ctx.quadraticCurveTo(-4,-23,-7,-6);
     ctx.lineTo(-2,-19);ctx.quadraticCurveTo(4,-22,3,-12);ctx.lineTo(6,-15);ctx.quadraticCurveTo(14,-16,10,-5);
   }
   ctx.quadraticCurveTo(16,-8,15,-2);ctx.lineTo(17,10);ctx.quadraticCurveTo(11,22,0,23);ctx.closePath();
   ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle=c.skin[2];ctx.lineWidth=1.1;ctx.stroke();
   line(-4,4,6,7,'rgba(76,53,39,.42)',1);ctx.restore();
 }
 function castActor(name,x,y,s,{dir=1,lean=0,headTurn=.45,reach=null,other=null,look=0,emotion='calm',stance=0,backpack=0,gaze=null,blink=0,drop=0,feet=null}={}){
   const c=people[name];ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);
   const chest=lean*110,hip=lean*22;
   shadow(15,-3,103,16,.61);
   const grad=gradient(-66,-270,80,-175,[[0,c.coat[2]],[.43,c.coat[1]],[.73,c.coat[0]],[1,c.coat[1]]]);
   const skin=gradient(chest-64,-450,chest+43,-351,[[0,c.skin[2]],[.31,c.skin[1]],[.71,c.skin[0]],[1,c.skin[1]]]);
   // Both feet use explicit surface-relative marks. The pelvis can lower without moving a planted shoe.
   const marks=feet??[[-32-stance*23,0],[20+stance*25,0]];
   for(const [j,[foot,lift]] of marks.entries()){
     const pelvis=[hip+(j?19:-18),-180+drop],ankle=[foot,-24-lift];
     const knee=[lerp(pelvis[0],foot,.45)+drop*(j?.55:.34),-101+drop*.52-lift*.27];
     const cloth=gradient(pelvis[0]-25,pelvis[1],foot+25,-10,[[0,'#16232b'],[.51,c.pants],[1,j?'#526b76':'#3b4e58']]);
     line(...pelvis,...knee,'#17252f',47);line(...knee,...ankle,'#182a32',32);
     line(...pelvis,...knee,cloth,43);line(...knee,...ankle,cloth,28);
     line(knee[0]+6,knee[1]-10,ankle[0]+4,ankle[1]-13,'rgba(169,191,187,.18)',1.4);
     ctx.save();ctx.translate(foot,-lift);
     rect(-14,-27,26,16,3,'#39444c');
     ctx.beginPath();ctx.moveTo(-17,-22);ctx.quadraticCurveTo(-4,-27,8,-19);
     ctx.quadraticCurveTo(24,-16,37,-8);ctx.quadraticCurveTo(42,-3,34,0);
     ctx.lineTo(-16,0);ctx.quadraticCurveTo(-19,-6,-17,-22);ctx.closePath();ctx.fillStyle=c.shoe;ctx.fill();
     line(-14,-2,34,-2,'#655d54',2);
     for(let j=0;j<3;j++)line(4+j*4,-13+j*.7,13+j*2,-11+j*.7,'#e4dbc9',1.2);
     ctx.restore();
   }
   ctx.translate(0,drop);
   if(backpack)travelPack(chest-65-backpack*48,-291,1.02,backpack);
   if(other)actorArm([chest-31,-327],[other[0]*.59-7,other[1]+37],other,c,true);
   ctx.beginPath();ctx.moveTo(chest-48,-346);ctx.quadraticCurveTo(chest-73,-334,chest-71,-304);
   ctx.lineTo(hip-59,-170);ctx.quadraticCurveTo(hip,-151,hip+55,-177);ctx.lineTo(chest+51,-314);
   ctx.quadraticCurveTo(chest+43,-342,chest+22,-347);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
   ctx.strokeStyle=c.coat[2];ctx.lineWidth=2;ctx.stroke();
   ctx.save();ctx.clip();ctx.fillStyle=grain;ctx.globalAlpha=.29;ctx.fillRect(-160,-361,340,222);ctx.restore();
   ctx.beginPath();ctx.moveTo(chest-38,-313);ctx.quadraticCurveTo(chest-25,-237,hip-23,-173);
   ctx.strokeStyle='rgba(223,214,185,.22)';ctx.lineWidth=1.6;ctx.stroke();
   line(hip-52,-179,hip+52,-177,'rgba(28,40,42,.55)',3);
   if(backpack){
     const bx=chest-65-backpack*48;
     ctx.beginPath();ctx.moveTo(bx+37,-333);ctx.bezierCurveTo(bx+44,-365,chest+9,-356,chest+33,-322);
     ctx.bezierCurveTo(chest+48,-293,chest+27,-237,hip+33,-209);
     ctx.strokeStyle='#4e493a';ctx.lineWidth=10;ctx.stroke();
     ctx.strokeStyle='rgba(217,168,113,.59)';ctx.lineWidth=1.3;ctx.stroke();
     rect(hip+26,-243,14,17,3,'#49493e');line(hip+28,-237,hip+38,-237,'#9e9071',1.1);
   }
   if(name==='eli'){
     for(const y of [-298,-270,-243])line(chest-40,y,chest+38,y+5,'rgba(240,160,134,.15)',1.2);
     rect(chest-29,-279,26,24,2,'rgba(69,44,47,.29)');
     line(chest-29,-278,chest-4,-277,'#c58472',1.4);line(chest-25,-256,chest-6,-256,'#744f50',1.1);
   }
   else if(name==='noa'){line(chest-9,-332,hip+7,-180,'#6d807b',2.1);for(const y of [-276,-238,-196])ellipse(hip+4,y,2,2,'#dbccb6');}
   else{rect(chest-23,-287,24,23,2,'rgba(65,84,58,.30)');line(chest-23,-288,chest+1,-288,'#c1ba86',2);}
   rect(chest-22,-374,39,39,11,skin);
   const hx=chest+look*7,hy=-405+look*4;
   ctx.save();ctx.translate(hx,hy);ctx.rotate(look*.075);
   if(c.style==='braid'){ctx.beginPath();ctx.moveTo(-40,-21);ctx.bezierCurveTo(-80,12,-75,65,-53,87);ctx.quadraticCurveTo(-26,83,-40,46);ctx.lineTo(-13,-13);ctx.closePath();ctx.fillStyle=c.hair;ctx.fill();line(-64,68,-47,65,'#94573f',5);}
   ctx.beginPath();ctx.moveTo(-39,-40);ctx.bezierCurveTo(-24,-74,29,-70,45,-37);
   const yaw=clamp(headTurn),nose=lerp(43,54,yaw);
   ctx.bezierCurveTo(42,-25,nose-3,-8,nose,0);ctx.quadraticCurveTo(nose-4,5,43,9);ctx.quadraticCurveTo(44,39,24,50);
   ctx.quadraticCurveTo(-1,61,-29,36);ctx.quadraticCurveTo(-54,8,-39,-40);ctx.closePath();
   ctx.fillStyle=gradient(-42,-34,43,21,[[0,c.skin[2]],[.47,c.skin[1]],[1,c.skin[0]]]);ctx.fill();
   ctx.strokeStyle=c.skin[2];ctx.lineWidth=1.2;ctx.stroke();
   ctx.beginPath();ctx.moveTo(-45,-3);ctx.bezierCurveTo(-57,-23,-43,-64,-12,-68);
   ctx.bezierCurveTo(17,-78,51,-53,45,-30);
   ctx.bezierCurveTo(27,-32,22,-48,10,-46);ctx.quadraticCurveTo(-8,-31,-29,-22);ctx.lineTo(-31,0);ctx.closePath();
   ctx.fillStyle=gradient(-47,-61,34,-29,[[0,c.hair],[.66,'#45343a'],[1,c.hair]]);ctx.fill();
   if(c.style==='curls')for(let j=0;j<15;j++){const a=j*.17-2.88;ellipse(Math.cos(a)*45-3,Math.sin(a)*26-42,8+hash(j)*4,8,c.hair);}
   else for(let i=0;i<18;i++){const z=hash(i+22);line(-30+i*3,-33-z*19,6+i*2,-53+z*9,'rgba(183,132,102,.16)',.8);}
   ellipse(-26,4,10,14,c.skin[1],c.skin[2],1);ellipse(-26,5,5,8,null,c.skin[2],1.05);
   // This head silhouette is a side profile, regardless of the amount of turn
   // inside the pose. The nose and skull fully occlude the far eye and brow.
   // A future front or three-quarter shot needs its own head silhouette.
   const config={
     calm:[.79,0,0,.12],curious:[.95,-2.9,.4,.24],alert:[1.10,-4.2,2.8,.50],
     listening:[.82,-2.0,2.1,.10],focused:[.67,2.3,-2.1,.02],
     pleased:[.65,-.6,1.9,-.56],tired:[.41,2.5,.6,.23],effort:[.70,2.8,-2.9,.39],
   }[emotion]??[.79,0,0,.12];
   const [alert,brow,browTilt,mouth]=config;
   const ey=-12+look*3;
   const target=gaze??[32,look*24],gx=clamp((target[0]-15)/105,-1,1),gy=clamp(target[1]/103,-1,1);
   function profileEye(X,Y,half){
     ctx.save();
     const open=Math.max(.27,4.8*alert*(1-clamp(blink)));
     ctx.beginPath();ctx.moveTo(X-half,Y+.8);
     ctx.quadraticCurveTo(X,Y-open*1.79,X+half,Y+.65);
     ctx.quadraticCurveTo(X,Y+open*1.24,X-half,Y+.8);
     ctx.fillStyle='#ebd9c2';ctx.fill();ctx.save();ctx.clip();
     const px=X+gx*half*.29,py=Y-.42+gy*open*.42;
     ellipse(px,py,3.20,3.85,'#442e28');
     ellipse(px+.35,py-.6,1.55,1.85,'#231d20');
     ellipse(px+.85,py-1.7,.61,.73,'#f8dfc6');ctx.restore();
     ctx.beginPath();ctx.moveTo(X-half,Y+.5);ctx.quadraticCurveTo(X,Y-open*1.79,X+half,Y+.65);ctx.lineWidth=1.04;ctx.strokeStyle='#583730';ctx.stroke();
     ctx.beginPath();ctx.moveTo(X-half-1.5,Y-12+brow-.47*browTilt);
     ctx.quadraticCurveTo(X-1,Y-16+brow,X+half+1,Y-12+brow+.61*browTilt);
     ctx.lineWidth=2.58;ctx.strokeStyle=c.hair;ctx.stroke();ctx.restore();
   }
   profileEye(lerp(22,28,yaw),ey,lerp(8.4,7.5,yaw));
   ctx.beginPath();ctx.moveTo(lerp(28,32,yaw),21);ctx.quadraticCurveTo(34,23+mouth*10,47,19-mouth*2);
   ctx.strokeStyle='#70463e';ctx.lineWidth=1.8;ctx.stroke();
   if(emotion==='alert')ellipse(36,24,4.3,3.5,'#8c5548');
   ctx.restore();
   const end=reach??[chest+39,-190];
   actorArm([chest+37,-310],[(chest+37+end[0])*.5+11,(end[1]-310)*.5+18],end,c,false);
   ctx.restore();
 }
 function actorArm(a,e,b,c,far){
   const shade=gradient(a[0]-24,a[1],b[0]+21,b[1]+34,[[0,c.coat[2]],[.59,c.coat[1]],[1,c.coat[0]]]);
   line(...a,...e,c.coat[2],34);line(...e,...b,c.coat[2],29);
   line(...a,...e,shade,30);line(...e,...b,shade,24);
   line(e[0]+4,e[1]+3,b[0]-4,b[1]+1,'rgba(255,225,191,.16)',1.5);
   const k=Math.atan2(b[1]-e[1],b[0]-e[0])+Math.PI/2;
   palmAt(b[0],b[1],k,c,!far);
 }
 function travelPack(x,y,s,gap=0){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   const g=gradient(-72,-49,48,78,[[0,'#5e3230'],[.34,'#a45c49'],[.64,'#91443a'],[1,'#512e32']]);
   ctx.beginPath();ctx.moveTo(-54,-41);ctx.quadraticCurveTo(-39,-72,7,-64);ctx.quadraticCurveTo(53,-57,56,-28);
   ctx.lineTo(62,63);ctx.quadraticCurveTo(53,94,-1,90);ctx.quadraticCurveTo(-63,89,-66,56);ctx.closePath();ctx.fillStyle=g;ctx.fill();
   ctx.lineWidth=1.6;ctx.strokeStyle='#d28c6b';ctx.stroke();ctx.save();ctx.clip();ctx.fillStyle=grain;ctx.globalAlpha=.43;ctx.fillRect(-69,-70,137,165);ctx.restore();
   rect(-52,15,90,54,17,'#824136');line(-41,17,26,17,'#c88a68',2.8);
   for(let j=0;j<14;j++)line(-36+j*4.2,22,-35+j*4.2,24,'rgba(250,208,152,.57)',.7);
   rect(21,17,5,14,2,'#ac8a6b');
   ctx.beginPath();ctx.moveTo(-14,-57);ctx.quadraticCurveTo(-19,-86,10,-84);ctx.quadraticCurveTo(31,-79,28,-64);ctx.strokeStyle='#a36852';ctx.lineWidth=5;ctx.stroke();
   ctx.beginPath();ctx.moveTo(37,-49);ctx.bezierCurveTo(80+gap*25,-66,91+gap*26,46,54,65);ctx.lineWidth=11;ctx.strokeStyle='#4f4940';ctx.stroke();ctx.lineWidth=1.3;ctx.strokeStyle='#c48d72';ctx.stroke();
   ctx.restore();
 }



 function flavorWall(tone){
   const warm=tone==='door',blue=tone==='bag';
   ctx.fillStyle=gradient(0,119,W,1050,[[0,warm?'#1c201f':blue?'#172834':'#202638'],[.58,warm?'#554b3b':blue?'#365465':'#394757'],[1,'#111c25']]);
   ctx.fillRect(0,0,W,H);ctx.fillStyle=radial(397,570,566,warm?'rgba(244,171,92,.20)':'rgba(152,199,216,.19)');ctx.fillRect(0,0,W,H);
 }
 function hallFloor(y,hue='#4e3d32'){
   ctx.fillStyle=gradient(0,y,0,1200,[[0,'#605e55'],[.16,hue],[1,'#181c20']]);ctx.fillRect(0,y,W,H-y);
   for(let i=-8;i<=8;i++)line(357+i*44,y,358+i*193,1300,'rgba(20,26,32,.52)',1.7);
   for(const z of [18,39,62,95,134,190,279,410])line(0,y+z,720,y+z,'rgba(22,27,28,.62)',1.9);
   line(0,y-8,720,y-8,'rgba(204,190,158,.36)',4.4);
 }
 function doorSet({sealed=0,approach=0}={}){
   flavorWall('door');hallFloor(944);
   for(const x of [65,240,660]){
     rect(x,330,4,596,0,'rgba(13,22,19,.21)');line(x+3,326,x+3,923,'rgba(204,186,155,.12)',1);
   }
   rect(373,285,257,658,4,'#292925');
   rect(389,300,221,632,1,gradient(386,480,611,854,[[0,'#6a6653'],[.32,'#85806b'],[.73,'#4b4c42'],[1,'#302e29']]));
   for(let i=0;i<107;i++){
     const x=394+hash(i+80)*212;
     line(x,304,x+hash(i+160)*3,928,i%2?'rgba(177,160,120,.13)':'rgba(27,31,28,.22)',.6);
   }
   for(const [x,y,w,h] of [[414,344,171,206],[414,615,171,254]]){
     rr(x,y,w,h,2);ctx.strokeStyle='#aaa180';ctx.lineWidth=1.8;ctx.stroke();
     rr(x+4,y+5,w-8,h-9,2);ctx.strokeStyle='#353c33';ctx.lineWidth=3.5;ctx.stroke();
   }
   const beam=1-sealed;
   rect(391,928,217,11,0,'#182a32');rect(393,931,211,4,1,beam>.5?'#91b5b9':'#282e2b');
   if(beam>.05){
     polyCast([[403,936],[588,936],[671,993],[342,986]],gradient(0,933,0,997,[[0,'rgba(145,219,238,.43)'],[1,'rgba(142,218,245,0)']]));
   }else{rect(394,926,211,11,3,'#3d514b');line(399,925,603,925,'#778a7b',1.7);}
   rect(562,553,26,49,4,'#383b32');ellipse(574,577,15,15,metalGradient(556,589),'#d1bb9f',1.1);
   ellipse(574,559,2,2,'#bbb193');ellipse(574,596,2,2,'#bbb193');
   for(const Y of [384,796]){rect(389,Y,12,33,2,metalGradient(387,401));line(395,Y+2,395,Y+31,'#bab19a',1.2);}
   line(395,922,605,922,'#837e6d',1.25);
   polyCast([[87,974],[272,974],[303,1034],[58,1034]],'#35352e','#555b4d',1.45);
   for(let i=0;i<17;i++)line(84-i*.9,978+i*3.2,274+i*1.2,978+i*3.2,i%3?'#504c3d':'#242823',.94);
   for(let i=0;i<31;i++){const X=82+hash(i)*193,Y=978+hash(i+87)*50;line(X,Y,X+3,Y+1,'rgba(187,170,133,.31)',.66);}
   rect(59,390,137,10,2,'#635140');line(79,401,79,468,'#362e24',6);line(166,401,166,468,'#362e24',6);
   for(let i=0;i<5;i++){ellipse(85+i*18,385-i%3*4,7,2,'#c4a377');}
   ctx.fillStyle=radial(192,511,178,'rgba(225,167,95,.17)');ctx.fillRect(21,350,350,328);
 }
 function doorRibbon(x,y,amp,t){
   const tip=(x,y)=>[x,y+Math.sin(x*.048-t*7.4)*amp];
   ctx.beginPath();ctx.moveTo(x,y);
   for(let i=1;i<35;i++){const xx=x-i*2.4;const q=tip(xx,y+i*.72);ctx.lineTo(...q);}
   ctx.lineWidth=8;ctx.strokeStyle='#bc7855';ctx.stroke();
   ctx.lineWidth=2;ctx.strokeStyle='#e3a970';ctx.stroke();
 }
 function draftSequence(b,p,t){
   const light=b.id==='gap'||b.id==='seal',u=ease(.12,.83,p);
   if(light){physicalDoorSection(p,b.id==='seal');}
   else if(b.id==='trace'){
     camera(1.60+.09*ease(.07,.56,p),-166,-304,()=>{
       doorSet();doorRibbon(540,914,12,t);
       ctx.save();ctx.translate(540,913);ctx.rotate(-.11);rect(-7,-22,17,31,2,'#bb9a64');
       line(-5,-18,8,-17,'#e8cfa0',1.2);ctx.restore();
       annotation('TAPE HOLDS THE STRIP',540,910,579,852,{align:'right'});
     });
   }else{
     const closing=b.id==='test', s=1.07;
     doorSet({sealed:closing?ease(.25,.63,p):0});
     const sec=p*currentBeatSeconds,step=ease(.08,.42,sec),inspect=b.id==='notice'?ease(.20,.62,sec):closing?ease(.34,.71,sec):0;
     const x=258+22*step,ground=957;
     const reach=b.id==='entry'?[67+step*27,-224]:b.id==='notice'?[70+41*inspect,-232+33*inspect]:[89+18*inspect,-206];
     camera(b.id==='notice'?1.16:1.0,b.id==='notice'?-34:0,-7,()=>{
       castActor('noa',x,ground,s,{reach,look:.23+inspect*.65,emotion:closing&&p>.70?'pleased':inspect>.16?'focused':'curious',
         lean:.08+.33*inspect,gaze:[67,32+inspect*39],headTurn:.56+.19*inspect,drop:40*inspect,
         feet:[[-35-22*step,0],[29+18*step,b.id==='entry'?14*Math.sin(Math.PI*step):0]]});
       if(b.id==='notice')doorRibbon(x+reach[0]*s+4,ground+(reach[1]+40*inspect)*s+5,8+t%1*1.2,t);
       if(closing){doorRibbon(540,914,13*(1-ease(.21,.54,p)),t);rect(534,900,13,19,2,'#b79562');}
     });
   }
   edgeTone(light?'paper':'warm');head(b.lead,b.focus,p,light,['entry','gap','test'].includes(b.id));
 }
 function echoRoom(soft,xy=0){
   flavorWall('echo');hallFloor(980,'#434f58');
   polyCast([[0,274],[216,452],[216,977],[0,1130]],gradient(0,500,230,600,[[0,'#252b37'],[1,'#536171']]));
   polyCast([[720,268],[575,458],[575,974],[720,1154]],gradient(575,573,711,624,[[0,'#566471'],[1,'#2a3041']]));
   rect(219,449,351,515,0,gradient(207,417,550,918,[[0,'#3c4c5a'],[.52,'#58707e'],[1,'#303944']]));
   for(let j=0;j<8;j++)line(219,473+j*58,573,473+j*58,'rgba(24,35,45,.62)',1.7);
   for(let j=0;j<8;j++){line(0,362+j*86,216,484+j*65,'rgba(168,179,170,.18)',1.2);line(575,484+j*65,720,362+j*86,'rgba(169,180,177,.23)',1.2);}
   polyCast([[450,554],[544,554],[544,967],[446,967]],gradient(449,552,547,966,[[0,'#5b7075'],[.56,'#394f52'],[1,'#28393e']]),'#72807e',2.4);
   line(453,561,453,961,'#293e43',2.2);line(459,962,537,962,'#758382',1.7);
   rect(521,704,10,24,2,metalGradient(519,534));line(524,714,538,714,'#a4afaa',3.2);
   for(const y of [618,879])rect(450,y,8,21,1,'#657574');
   rect(466,505,69,20,2,'#253b37');label('STAIR 2',500,516,{align:'center',size:10,color:'#adbea7'});
   polyCast([[39,734],[215,790],[215,804],[39,757]],gradient(38,735,217,804,[[0,'#716f62'],[1,'#3e514e']]),'#617474',1.2);
   for(const [X,Y] of [[66,753],[159,781]]){line(X,Y,X,Y+25,'#283735',3.4);ellipse(X,Y+21,3,4,'#8f9c88');}
   line(634,507,634,796,'#596868',3);rect(627,774,15,29,2,'#555c57');ellipse(634,784,1.8,1.8,'#a8afa0');
   ctx.fillStyle=radial(584,883,143,'rgba(211,158,93,.12)');ctx.fillRect(434,720,286,291);
   if(soft){
     rect(463,444,144,518,5,gradient(466,652,619,645,[[0,'#54464e'],[.26,'#78616a'],[.62,'#665256'],[1,'#473b48']]));
     for(let i=0;i<13;i++){
       let x=469+i*10;
       ctx.beginPath();ctx.moveTo(x,448);ctx.bezierCurveTo(x-8,552,x+12,757,x-5,958);ctx.strokeStyle=i%3?'rgba(45,28,37,.65)':'rgba(213,173,165,.31)';ctx.lineWidth=3.8;ctx.stroke();
     }
   }
   for(const [y,span] of [[347,129],[417,69]]){
     polyCast([[360-span,y],[360+span,y],[359+span*.81,y+13],[361-span*.81,y+13]],'#354045');
     line(373-span,y+3,347+span,y+3,'#bdbba2',3.5);
     ctx.fillStyle=radial(360,y+8,168,'rgba(199,200,170,.10)');ctx.fillRect(187,y-35,346,202);
   }
 }
 function clapPose(p,at=.32){
   const open=Math.abs(p-at);
   return (1-ease(.012,.105,open));
 }
 function echoWave(x,y,z,{soft=false}={}){
   if(z<=0||z>1)return;
   for(let k=0;k<4;k++){
     const u=clamp(z-k*.085);if(u<=0)continue;
     const R=18+u*235,V=17+u*97;
     ctx.beginPath();ctx.ellipse(x,y,R,V,0,-.72,.72);ctx.strokeStyle='rgba(154,225,230,'+((1-u)*(soft?.28:.75))+')';ctx.lineWidth=2;ctx.stroke();
   }
 }
 // A pulse is emitted only on contact. In the replay both setups run at
 // the same positions and speed; wall material changes the reflected strength.
 function echoFront(x,y,dir,strength,amplitude=1){
   if(strength<=.003)return;
   ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
   for(let i=0;i<3;i++){
     const W=21-i*3,H=(38-i*5)*amplitude,X=-i*15;
     ctx.globalAlpha=strength*(1-i*.24);
     ctx.beginPath();ctx.moveTo(X-8,-H);
     ctx.bezierCurveTo(X+W,-H*.67,X+W,H*.67,X-8,H);
     ctx.strokeStyle=dir>0?'#eec189':'#a6d9d5';ctx.lineWidth=2.7-i*.43;ctx.stroke();
   }
   ctx.restore();
 }
 function echoMaterial(Y,soft,impact){
   const x=605;
   shadow(x+2,Y+87,58,12,.70);
   rect(x+13,Y-77,32,152,2,gradient(x,Y,x+45,Y,[[0,'#475657'],[.24,'#586c6d'],[1,'#27353b']]));
   for(let i=0;i<4;i++)line(x+13,Y-73+i*47,x+45,Y-73+i*47,'#27393c',1.4);
   if(soft){
     line(x-29,Y-89,x+39,Y-89,'#91876e',3);
     ctx.beginPath();ctx.moveTo(x-25,Y-87);ctx.lineTo(x+12,Y-87);ctx.lineTo(x+23,Y+68);
     ctx.quadraticCurveTo(x-1,Y+75,x-29,Y+67);ctx.closePath();
     ctx.fillStyle=gradient(x-30,Y,x+22,Y,[[0,'#654f47'],[.25,'#8c7768'],[.59,'#544a48'],[.82,'#857769'],[1,'#483f3d']]);ctx.fill();
     for(let j=0;j<7;j++){
       const xx=x-23+j*6.1;ctx.beginPath();ctx.moveTo(xx,Y-84);
       ctx.bezierCurveTo(xx-5,Y-49,xx+8,Y+42,xx-2,Y+60);
       ctx.lineWidth=j%2?2.1:1;ctx.strokeStyle=j%2?'rgba(30,24,24,.42)':'rgba(182,149,118,.31)';ctx.stroke();
     }
   }else{
     rect(x,Y-80,13,155,2,gradient(x,Y,x+13,Y,[[0,'#a2ada0'],[.25,'#687c78'],[1,'#434f50']]));
     for(let i=0;i<4;i++)line(x+1,Y-76+i*49,x+13,Y-76+i*49,'#384b4b',1.2);
   }
   const target=soft?x-27:x;
   if(impact>.01){
     const A=soft?.24:.65;
     ctx.fillStyle=radial(target,Y,41,'rgba(227,204,164,'+(impact*A)+')');
     ctx.fillRect(target-42,Y-42,84,84);
     line(target,Y-35*impact,target,Y+35*impact,soft?'#9a8670':'#a9bdb1',2.2);
   }
   return target;
 }
 function echoContactActor(y,time){
   const contact=1-ease(.012,.11,Math.abs(time-.16));
   const s=.37,frontY=-193-26*contact;
   castActor('eli',126,y+78,s,{look:.10,reach:[66+52*contact,frontY],
     other:[51+61*contact,-247+30*contact],headTurn:.62,emotion:'focused',
     gaze:[63,16],feet:[[-22,0],[39,0]],drop:2+4*contact});
 }
 function echoPhysicalRow(Y,soft,seconds,{tag=true,comparison=false}={}){
   const target=soft?578:605,from=174,hit=.92,clap=.16,travel=hit-clap;
   const elapsed=seconds-clap,out=ease(0,travel,elapsed),ref=ease(0,.74,seconds-hit);
   const contact=Math.max(0,1-Math.abs(seconds-hit)/.19);
   // Same anchored floor plane and scale. No card outline or frame.
   polyCast([[95,Y+56],[647,Y+56],[668,Y+91],[69,Y+91]],gradient(0,Y+54,0,Y+94,[[0,'#334140'],[1,'#19292e']]));
   line(95,Y+56,647,Y+56,'#526362',1.15);
   for(let i=0;i<8;i++)line(110+i*70,Y+57,96+i*75,Y+89,'rgba(146,162,147,.13)',.7);
   echoMaterial(Y,soft,contact);
   echoContactActor(Y,seconds);
   if(elapsed>=0&&seconds<hit){
     const x=lerp(from,target-17,out);echoFront(x,Y,1,.89);
   }
   if(seconds>=hit){
     const fade=1-ease(.48,.93,seconds-hit);
     const x=lerp(target-15,211,ref);
     echoFront(x,Y,-1,(soft?.47:.94)*fade,soft?.58:1);
     // Brief retained ghost at the impact point ties the returning front to the wall.
     if(contact>.01)echoFront(target-11,Y,-1,contact*(soft?.24:.50));
   }
   if(tag){
     label(soft?'FABRIC CURTAIN':'HARD WALL',620,Y-113,{align:'right',size:20,color:soft?'#dbc4aa':'#d4dfd3'});
     if(seconds>=hit+.20&&comparison){
       label(soft?'WEAKER RETURN':'STRONG RETURN',177,Y-100,{size:19,color:soft?'#9fb8bc':'#bce1d9'});
     }
   }
 }
 function waveProof(p,{paired=false}={}){
   echoRoom(false);
   ctx.fillStyle=gradient(0,303,0,1130,[[0,'rgba(8,14,21,0)'],[.22,'rgba(8,14,21,.80)'],[.78,'rgba(8,14,21,.82)'],[1,'rgba(8,14,21,0)']]);
   ctx.fillRect(0,303,720,827);
   const seconds=p*currentBeatSeconds;
   const replay=paired?(seconds<1.82?seconds:seconds-1.82):seconds;
   if(paired){
     echoPhysicalRow(508,false,replay,{comparison:true});
     echoPhysicalRow(826,true,replay,{comparison:true});
     label('SAME CLAP  ·  SAME DISTANCE',96,359,{size:17,color:'#b3c3bd'});
     label('Sound paths illustrated',97,1030,{size:14,color:'#9eafac',weight:500});
   }else{
     echoPhysicalRow(643,false,replay);
     if(replay<.92)annotation('OUTGOING SOUND',305,643,139,416);
     else annotation('REFLECTION',452,643,631,833,{align:'right'});
   }
 }
 function echoSequence(b,p,t){
   const light=b.id==='trace'||b.id==='compare';
   if(light){waveProof(p,{paired:b.id==='compare'});}
   else if(b.id==='path'){
     backgroundEchoPath(p);
   }else{
     const soft=b.id==='curtain'||b.id==='return';
     echoRoom(soft);
     const sec=p*currentBeatSeconds;
     const listen=b.id==='reaction',first=b.id==='clap';
     const cue=currentBeatSeconds*.34;
     // Neutral -> weight shift -> clap contact -> recoil; reaction has its own listening action.
     const gather=ease(cue-.24,cue-.04,sec),release=ease(cue+.02,cue+.25,sec),hands=gather*(1-release);
     const turn=ease(.07,.29,sec),settle=ease(.45,.92,sec);
     const step=ease(.03,.33,sec),rise=Math.sin(Math.PI*step)*(first?19:9);
     const x=first?309+22*step:b.id==='return'?334:332;
     const footMarks=first?[[-35-22*step,0],[18+21*step,rise]]:[[-38,0],[42,0]];
     const gaze=listen?[58,-27]:soft?[24,16]:[50,14];
     const pose=listen?'listening':sec>=cue&&sec<cue+.31?(soft?'pleased':'alert'):'focused';
     camera(listen?1.39+.10*turn:first&&sec>cue+.23?1.15:1,listen?-31:0,listen?112:0,()=>{
       const bx=listen?34-31*turn:72+40*hands,by=listen?-199-201*turn+7*settle:-258-36*hands;
       const other=listen?[-26,-198]:[56+40*hands,-321+24*hands];
       castActor('eli',x,967,1.03,{reach:[bx,by],other,headTurn:listen?.24+turn*.48:.31+hands*.17,look:listen?-.58*turn:.02,
         gaze,lean:listen?.23*turn:(.07+.17*hands),emotion:pose,drop:listen?14*turn:12*hands,feet:footMarks,
         blink:listen?Math.sin(Math.PI*ease(.60,.75,sec))**4:0});
       if(!listen&&sec>=cue)echoWave(x+112,678,(sec-cue)*1.92,{soft});
     });
   }
   edgeTone(light?'paper':'cool');head(b.lead,b.focus,p,light,['clap','path','curtain','return'].includes(b.id));
 }
 function backgroundEchoPath(p){
   echoRoom(false);
   const seconds=p*currentBeatSeconds;
   camera(1.04+.13*ease(.05,.46,seconds),-16,18,()=>echoPhysicalRow(641,false,seconds));
 }
 function bagLab(){flavorWall('bag');hallFloor(977,'#34454d');
   rect(63,393,178,416,2,'#192a32');rect(71,402,162,401,2,gradient(71,402,230,799,[[0,'#688995'],[1,'#324952']]));
   for(let j=0;j<10;j++)line(72,417+j*30,232,417+j*30,'rgba(25,47,63,.56)',2);
   rect(517,383,131,477,2,'#38525b');rect(526,393,113,457,1,'#334850');
   for(let j=0;j<7;j++)line(526,446+j*56,639,446+j*56,'#30444c',1.5);
   rect(537,478,10,37,4,'#8e9d97');rect(537,689,10,37,4,'#8e9d97');
   rect(58,777,200,19,2,gradient(0,776,0,800,[[0,'#937653'],[.43,'#735d48'],[1,'#443b33']]));
   line(77,795,75,971,'#363d42',10);line(238,795,239,970,'#363d42',10);
   line(77,864,238,864,'#4b5656',5);
   for(let i=0;i<18;i++)line(63,779+i*.82,256,779+i*.82,'rgba(33,32,23,.21)',.55);
   for(const Y of [448,666]){
     rect(572,Y,43,20,2,'#263b46');label(Y===448?'17':'18',593,Y+10,{align:'center',size:11,color:'#a9c2be'});
     for(let j=0;j<3;j++)line(581,Y+36+j*5,606,Y+36+j*5,'#273c42',2);
   }
   rect(88,766,84,11,3,'#746d5c');
   for(let i=0;i<4;i++)line(90,767+i*2,169,767+i*2,'rgba(222,210,175,.27)',1);
   shadow(219,775,30,12,.45);rect(204,729,27,44,8,gradient(204,0,231,0,[[0,'#2a4c4d'],[.4,'#6a8990'],[.92,'#2c4750']]));
   rect(207,723,21,9,2,'#294047');line(207,730,229,730,'#a5b1a9',1.1);
 }
 function bagSequence(b,p,t){
   const u=ease(.12,.85,p),light=b.id==='lever'||b.id==='compare';
   if(light){packLeverPhysical(p,b.id==='compare');}
   else if(b.id==='same'){
     flavorWall('bag');worktop(844);
     camera(1.04+.16*u,0,0,()=>{shadow(361,777,146,34);travelPack(360,652,1.69);
       annotation('SAME BAG',354,596,192,491);
     });
   }else{
     bagLab();
     const shift=b.id==='loose'?lerp(.16,.94,u):b.id==='tight'?lerp(.94,.11,u):.30;
     const x=b.id==='hook'?411:426;
     camera(b.id==='tight'?1.08+.04*p:1,0,b.id==='tight'?16:0,()=>{
       castActor('ren',x,977,1.10,{dir:1,lean:.08+shift*.38,headTurn:.44,look:.15,stance:.34,backpack:shift,
         reach:[45+shift*36,-235-u*65],gaze:[31,24],drop:shift*11,feet:[[-33,0],[41+shift*6,0]],emotion:b.id==='tight'&&p>.60?'pleased':shift>.7?'effort':'focused'});
       // Track the bag's center in the actor's space, not the center of the screen.
       if(b.id==='loose'&&p>.42)annotation('BAG MOVES BACK',x-122,652,195,552,{align:'right'});
     });
   }
   edgeTone(light?'paper':'cool');head(b.lead,b.focus,p,light,['hook','loose','lever','tight'].includes(b.id));
 }



 function pendMetalGradient(x,y,X,Y,type='brass'){
   const c=type==='brass'?['#302619','#886640','#f5d298','#aa7c46','#52402c','#c9a371']:['#1b232c','#5b7883','#d3dfdc','#718996','#324954','#9bb4b8'];
   return gradient(x,y,X,Y,c.map((color,i)=>[[0,.19,.39,.57,.83,1][i],color]));
 }
 function pendKnurl(x,y,r){
   ellipse(x,y,r+4,r+4,'#151a1b','#6f5e47',1.2);ellipse(x,y,r,r,pendMetalGradient(x-r,y-r,x+r,y+r),'#dec18c',1.3);
   for(let i=0;i<34;i++){
     const a=i*tau/34;
     line(x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84,x+Math.cos(a)*r*.99,y+Math.sin(a)*r*.99,i%2?'#614b36':'#c4a16e',1.3);
   }
   ellipse(x,y,r*.6,r*.6,null,'rgba(61,45,31,.8)',2);
   line(x-r*.34,y+r*.16,x+r*.34,y-r*.16,'#564230',3.2);
 }
 function pendBob(X,Y,r,type){
   const metal=pendMetalGradient(X-r,Y-r,X+r,Y+r,type);
   ellipse(X+4,Y+6,r,r,'rgba(3,8,9,.42)');
   ellipse(X,Y,r,r,metal,type==='brass'?'#c9a374':'#8fb0b9',1.3);
   const glint=type==='brass'?'rgba(255,220,162,.63)':'rgba(231,247,255,.57)';
   ctx.save();ellipse(X,Y,r-1,r-1,null);ctx.clip();
   ctx.globalAlpha=.40;ctx.fillStyle=grain;ctx.fillRect(X-r,Y-r,r*2,r*2);ctx.globalAlpha=1;
   for(let k=0;k<37;k++){
     const y=Y-r+k/36*r*2;
     const x=X-r+hash(k+14)*r*.6;
     line(x,y,X+r*hash(k+119),y, k%3?'rgba(255,244,208,.12)':'rgba(3,18,23,.12)',.64);
   }
   ellipse(X-r*.31,Y-r*.26,r*.79,r*.79,radial(X-r*.31,Y-r*.26,r*.79,glint));
   ctx.restore();
   ellipse(X,Y,r*.78,r*.78,null,type==='brass'?'rgba(76,53,31,.63)':'rgba(35,66,76,.53)',1.35);
   ellipse(X,Y,3,3,type==='brass'?'#f1c88c':'#c5e0e2');
   label(type==='brass'?'BRASS':'ALUMINUM',X,Y+r*.34,{align:'center',size:Math.max(8,r*.22),color:type==='brass'?'#3f2a1c':'#23353d'});
 }
 function pendStand(kind,tableY=984,t=0){
   backdrop(kind,t);
   if(kind==='paper')return;
   ctx.fillStyle=gradient(14,320,688,940,[[0,'#1a2426'],[.39,'#384440'],[1,'#152126']]);ctx.fillRect(0,319,720,630);
   for(let i=0;i<9;i++){const x=i*101-26;line(x,329,x,971,'rgba(5,16,17,.27)',2);line(x+3,329,x+3,971,'rgba(155,174,162,.08)');}
   ctx.fillStyle=radial(335,655,441,'rgba(181,153,95,.26)');ctx.fillRect(0,320,720,650);
   worktop(tableY,24);
 }
 function pendRig(px,py,L,r,type,theta=0,{rules=false,guide=false}={}){
   const bx=px+L*Math.sin(theta),by=py+L*Math.cos(theta), B=py+L;
   if(guide){
     ctx.save();ctx.setLineDash([4,6]);
     line(px,py+34,px,B+39,'rgba(219,228,199,.33)',1);ctx.restore();
     ctx.beginPath();ctx.arc(px,py,L,Math.PI/2-.32,Math.PI/2+.32);
     ctx.strokeStyle='rgba(204,184,132,.27)';ctx.lineWidth=1.4;ctx.stroke();
   }
   line(px+4,py+3,bx+4,by-4,'rgba(4,10,10,.53)',6.0);
   line(px,py,bx,by-2,'#685e50',4.6);line(px-1,py,bx-1,by-2,'#d2b68a',1.25);
   if(rules){for(let i=1;i<=12;i++){const u=i/13,x=lerp(px,bx,u),y=lerp(py,by,u);line(x-3,y,x+3,y,'#9f9279',.9);}}
   pendBob(bx,by,r,type);
   pendKnurl(px,py,16);
   return [bx,by];
 }
 function pendHeaderTrack(px,py,x2=px){
   const a=Math.min(px,x2),b=Math.max(px,x2);
   shadow((a+b)/2,py+30,(b-a)/2+59,25,.85);
   rect(a-55,py-22,b-a+110,44,10,pendMetalGradient(a,py-21,a,py+22,'steel'));
   rect(a-52,py-3,b-a+104,7,3,'#2b3635');
   line(a-45,py-13,b+45,py-13,'#93a89e',1.2);
   for(const X of [a-38,b+38]){ellipse(X,py,5,5,'#2a3031','#afaa93',.9);line(X-3,py+2,X+3,py-2,'#8e8c73',.9);}
 }
 function pendOsc(s,L){return .258*Math.cos(tau*s/(2*Math.PI*Math.sqrt(L/9.81)));}
 function pendTimeBar(t,leftLength=.25,rightLength=.5,span=4.35){
   const x1=115,x2=606,y=969,w=x2-x1;
   const a='#e3af70',b='#9bd0df';
   for(let i=0;i<=4;i++){
     const x=x1+w*i/span;line(x,y-41,x,y+41,'rgba(223,228,217,.19)',1);
     label(String(i),x,y+65,{align:'center',size:13,color:'#b7c1b5'});
   }
   label('SECONDS',605,y+65,{align:'right',size:12,color:'#b7c1b5'});
   for(const [j,l,color] of [[-1,leftLength,a],[1,rightLength,b]]){
     const yy=y+j*17,T=tau*Math.sqrt(l/9.81);
     line(x1,yy,x2,yy,'rgba(213,229,218,.30)',1);
     for(let i=0;i*T<=span;i++){
       const q=i*T,x=x1+w*q/span;
       ellipse(x,yy,q<=t?4.5:2.35,q<=t?4.5:2.35,q<=t?color:'rgba(202,217,207,.21)');
     }
   }
   const mark=x1+w*clamp(t/span);
   line(mark,y-43,mark,y+43,'#e9e7be',1.75);ellipse(mark,y-44,3.3,3.3,'#f9e8a7');
 }
 function pendulumSequence(b,p,t){
   const id=b.id,z=ease(.03,.89,p);
   pendStand('warm',985,t);
   if(id==='pend-hook'||id==='pend-mass'||id==='pend-compare'){
     const comparison=id==='pend-compare',initial=id==='pend-hook';
     const px=205,qx=515,py=457;
     const t0=initial?.46:id==='pend-mass'?6.50:15.12;
     const s=Math.max(0,t-t0),left=comparison?.25:.50,right=.50;
     pendHeaderTrack(px,py,qx);
     pendRig(px,py,left*710,initial?43:45,'brass',pendOsc(s,left),{guide:!initial});
     pendRig(qx,py,right*710,initial?43:45,'steel',pendOsc(s,right),{guide:!initial});
     if(initial){label('01',129,589,{size:14,color:'#b1a590'});label('02',588,589,{size:14,color:'#b1a590'});}
     if(id==='pend-mass'){label('HEAVIER',px,921,{align:'center',size:18,color:'#daba87'});label('LIGHTER',qx,921,{align:'center',size:18,color:'#bdd9de'});}
     if(comparison){
       // Small brass reference pins sit behind the bobs at the right-hand release points.
       for(const [X,L,color] of [[px,left,'#d9a76f'],[qx,right,'#8bb6bd']]){
         const d=L*710,x=X+d*Math.sin(.258),y=py+d*Math.cos(.258);
         const glow=.12+.42*Math.pow(Math.max(0,Math.cos(tau*s/(tau*Math.sqrt(L/9.81)))),23);
         ellipse(x+12,y+5,14,14,radial(x+12,y+5,14,'rgba(232,189,118,'+glow+')'));
         ellipse(x+12,y+5,3.2,3.2,color,'#584633',1.2);
       }
       label('SHORT',px,713,{align:'center',size:17,color:'#dbac72'});
       label('LONG',qx,902,{align:'center',size:17,color:'#b1d6df'});
     }
   }else if(id==='pend-pivot'){
     const y=397,x=345,bottom=y+451;
     camera(1.03+.13*z,-26,8,()=>{
       pendHeaderTrack(x,y);
       const [X,Y]=pendRig(x,y,451,57,'brass',0,{rules:true});
       line(X-81,y,X-81,bottom,'#c0b49b',1);
       for(let i=0;i<=5;i++){
         const yy=lerp(y,bottom,i/5);
         line(X-81,yy,X-69,yy,'#d6c19e',1.4);label(String(i*10),X-96,yy,{align:'right',size:14,color:'#ccb997'});
       }
       label('cm',X-89,bottom+23,{align:'right',size:13,color:'#c5b191'});
       if(p>.15)annotation('PIVOT',x,y,469,438);
       if(p>.39)annotation('CENTER OF BOB',X,Y,468,Y-31);
     });
   }else if(id==='pend-short'){
     const f=ease(.21,.71,p),x=326,y=431,L=lerp(365,182.5,f);
     pendHeaderTrack(x,y,522);pendRig(522,y,365,35,'steel',0,{guide:true});
     let [X,Y]=pendRig(x,y,L,48,'brass',0,{rules:true});
     ctx.save();ctx.setLineDash([5,7]);line(x+62,y+185,x+62,y+365,'#9f9b86',1.25);ctx.restore();
     line(x+54,Y,x+70,Y,'#efe0b8',2);ellipse(x+62,Y,4,4,'#ead0a2');
     if(p>.39)annotation('BOB MOVES UP',x+25,Y,111,Y+158);
     if(p>.65)label('25 cm',x,Y+101,{align:'center',size:20,color:'#dbc4a0'});
     label('50 cm',522,887,{align:'center',size:20,color:'#b8d5d9'});
   }else if(id==='pend-proof'){
     // Both bobs and the common mechanical second hand get one shared time origin.
     // Exact ideal small-angle period, SI: T=2*pi*sqrt(L/g).
     const short=tau*Math.sqrt(.25/9.81),long=tau*Math.sqrt(.50/9.81),span=1.60;
     const elapsed=Math.max(0,t-b.start/30-.27),sweep=Math.min(long,elapsed);
     const x=360,y=909,R=141;
     pendHeaderTrack(169,401,549);
     pendRig(169,401,.25*710,41,'brass',pendOsc(elapsed,.25),{guide:true});
     pendRig(549,401,.50*710,41,'steel',pendOsc(elapsed,.50),{guide:true});

     // Two brass feet contact the bench. Face is printed on the actual timing dial.
     shadow(x,1065,181,27,.68);
     for(const q of [-1,1]){
       rect(x+q*109-17,1011,34,49,5,pendMetalGradient(x+q*109-17,1011,x+q*109+17,1060,'steel'));
       rect(x+q*109-24,1049,48,12,4,'#252525');
     }
     ellipse(x,y,R+8,R+8,'#181c1c','#847359',2);
     ellipse(x,y,R+1,R+1,pendMetalGradient(x-R,y-R,x+R,y+R),'#b8a487',1.8);
     ellipse(x,y,R-10,R-10,gradient(x-R,y-R,x+R,y+R,[[0,'#26312f'],[.4,'#202826'],[1,'#141d1c']]),'#342b23',2);
     ctx.save();ellipse(x,y,R-12,R-12,null);ctx.clip();ctx.globalAlpha=.27;ctx.fillStyle=grain;
     ctx.fillRect(x-R,y-R,R*2,R*2);ctx.restore();
     const at=v=>-Math.PI*.85+(v/span)*Math.PI*1.70;
     const P=(a,r)=>[x+Math.sin(a)*r,y-Math.cos(a)*r];
     for(let i=0;i<=32;i++){
       const a=at(i*.05),major=i%10===0;
       line(...P(a,R-(major?32:25)),...P(a,R-17),major?'#e3cdae':'#7a8375',major?2.4:1);
       if(major)label((i*.05).toFixed(1),...P(a,R-49),{align:'center',size:16,color:'#e5d6b7'});
     }
     // Markers are on the dial rim at their exact resulting angles, not spaced by eye.
     for(const [v,color,txt] of [[short,'#d99252','25 CM'],[long,'#8bc3cc','50 CM']]){
       const a=at(v);line(...P(a,R-19),...P(a,R+4),color,5);
       if(elapsed>=v)ellipse(...P(a,R+5),5.5,5.5,color,'#aa8b64',1.05);
     }
     const [sx,sy]=P(at(sweep),R-28);
     line(x-6,y+8,sx,sy,'#e8c384',3.2);ellipse(x,y,9,9,'#b38e5b','#f2c88d',1.1);
     label('SECONDS',x,y-67,{align:'center',size:13,color:'#dfceaa'});
     for(const [i,v,color] of [[-1,short,'#d99252'],[1,long,'#8bc3cc']]){
       const px=x+i*190,y2=y+65;
       // Thin die-stamped plates are bolted to the timer frame, not composited cards.
       rect(px-61,y2-20,122,42,3,gradient(px-60,y2-20,px+60,y2+22,[[0,'#584936'],[.56,'#352f28'],[1,'#262722']]));
       for(const q of [-1,1])ellipse(px+q*52,y2,2.6,2.6,'#b9a178');
       label(elapsed>=v?v.toFixed(2)+' s':'—',px,y2,{align:'center',size:22,color});
     }
     label('IDEAL PERIOD · SMALL SWING ANGLES',360,1103,{size:14,align:'center',color:'#d0b690'});
   }else if(id==='pend-return'){
     const room='warm';const x=360,y=565;
     camera(1.04+.065*z,0,0,()=>{
       shadow(x,923,189,63,.74);
       rect(190,425,340,548,59,pendMetalGradient(190,400,530,920));rect(202,445,316,505,47,'#211d19');
       rect(225,466,270,456,33,gradient(220,420,480,850,[[0,'#161c1d'],[.55,'#3b4239'],[1,'#182327']]));
       ellipse(x,y,95,95,'#181a19','#be9d68',5);ellipse(x,y,83,83,'#d1b98e','#a98d6f',2);
       for(let i=0;i<60;i++){const a=i*tau/60;line(x+Math.sin(a)*72,y-Math.cos(a)*72,x+Math.sin(a)*(i%5?69:61),y-Math.cos(a)*(i%5?69:61),'#544637',i%5?1:2.5);}
       const at=(t-24.10)/60;
       line(x,y,x+26,y-29,'#3d342b',4);line(x,y,x+Math.sin(at*tau)*63,y-Math.cos(at*tau)*63,'#a15944',2.1);ellipse(x,y,4,4,'#43332b');
       pendRig(x,686,135,34,'brass',pendOsc(t-24.15,.25));
       ellipse(x,842,108,61,null,'rgba(191,215,188,.19)',3);
       for(const q of [-1,1])line(x+q*103,473,x+q*108,899,'rgba(209,226,200,.1)',1);
       label('PENDULUM REGULATOR',x,1016,{align:'center',size:14,color:'#c8baa1'});
     });
   }
   edgeTone('warm');
   head(b.lead,b.focus,p,false,['pend-hook','pend-pivot','pend-compare','pend-return'].includes(id));
 }



 function shMoth(x,y,s,ink,detail=false){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle=ink;
  for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   ctx.beginPath();ctx.moveTo(1,-5);ctx.bezierCurveTo(24,-42,63,-56,88,-32);ctx.bezierCurveTo(103,-14,74,2,46,9);ctx.bezierCurveTo(88,5,92,39,56,46);ctx.bezierCurveTo(30,50,11,31,3,16);ctx.closePath();ctx.fill();
   ctx.beginPath();ctx.moveTo(1,-12);ctx.quadraticCurveTo(10,-26,23,-30);ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.stroke();
   if(detail){ctx.beginPath();ctx.moveTo(9,1);ctx.quadraticCurveTo(27,-15,69,-24);ctx.moveTo(12,13);ctx.quadraticCurveTo(36,35,62,30);ctx.strokeStyle='rgba(241,166,87,.64)';ctx.lineWidth=1.4;ctx.stroke();}
   ctx.restore();
  }
  ellipse(0,6,8,23,ink);ctx.restore();
 }
 function shCraftScreen(x,y,w,h){
  shadow(x+w*.52,y+h+45,w*.61,65,.58);
  rect(x-24,y-23,w+48,h+46,9,gradient(x,y,x+w,y+h,[[0,'#8d5234'],[.15,'#4c2c23'],[.70,'#3a2625'],[1,'#6c4733']]));
  rect(x,y,w,h,2,gradient(x,y,x+w,y+h,[[0,'#bb875a'],[.42,'#e6b57a'],[.71,'#ba7852'],[1,'#85564c']]));
  ctx.save();rr(x,y,w,h,2);ctx.clip();
  ctx.fillStyle=radial(x+w*.46,y+h*.53,w*.62,'rgba(255,218,139,.66)');ctx.fillRect(x,y,w,h);
  for(let i=0;i<150;i++){
   const a=x+hash(700+i)*w,b=y+hash(800+i)*h;
   line(a,b,a+hash(900+i)*60,b+1,'rgba(96,60,41,.095)',.9);
  }
  ctx.restore();
 }
 function shLamp(x,y,s,lit=true){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  shadow(-28,116,100,28,.7);
  ellipse(-32,106,73,12,'#1b202a','#6f6259',1.5);
  ctx.beginPath();ctx.moveTo(-33,104);ctx.quadraticCurveTo(-106,53,-78,1);ctx.quadraticCurveTo(-66,-27,-40,-24);ctx.strokeStyle='#383740';ctx.lineWidth=12;ctx.stroke();
  ctx.strokeStyle='#7d6a55';ctx.lineWidth=1.6;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-55,-29);ctx.bezierCurveTo(-53,-51,-23,-49,-10,-41);ctx.lineTo(0,-22);ctx.lineTo(0,23);ctx.lineTo(-16,38);ctx.quadraticCurveTo(-52,37,-55,10);ctx.closePath();
  ctx.fillStyle=gradient(-55,-40,-1,31,[[0,'#817365'],[.42,'#3c3d46'],[.68,'#1e2330'],[1,'#565457']]);ctx.fill();ctx.strokeStyle='#be9270';ctx.lineWidth=1.3;ctx.stroke();
  ellipse(0,0,7,25,lit?'#ffd69c':'#2d2929','#aa7b50',1.8);
  if(lit){ellipse(3,0,33,33,radial(3,0,33,'rgba(255,161,66,.65)'));}
  ctx.restore();
 }
 function shTheater(p,mode){
  backdrop('warm',p);worktop(907);
  const opening=mode==='hook', proof=mode==='proof', scale=proof?1:opening?1.10+.07*ease(0,1,p):1.01+.08*ease(0,1,p);
  camera(scale,0,-8,()=>{
   const x=99,y=378,w=522,h=491;shCraftScreen(x,y,w,h);
   const railU=ease(.18,.78,p), railDistance=lerp(395,200,railU);
   const M=proof?481/railDistance:mode==='reveal'?1.65:mode==='return'?lerp(1.49,2.40,ease(.22,.79,p)):2.28;
   ctx.save();rr(x,y,w,h,2);ctx.clip();
   // Chalk ticks stay on the linen at the first wing span; only the live shadow grows.
   if(proof&&p>.16){
    const half=100*1.10*(481/395);
    for(const e of [-1,1]){
     const xx=351+e*half;
     line(xx,570,xx,649,'rgba(252,226,180,.7)',2);
     line(xx-e*8,648,xx+e*8,648,'rgba(252,226,180,.7)',2);
    }
   }
   // Diffuse only the screen image; the actual cutout stays sharp.
   ctx.globalAlpha=.45;
   for(const d of [-4,0,4])shMoth(351+d,607,1.10*M,'#36222d');
   ctx.globalAlpha=.88;shMoth(351,607,1.10*M,'#372432');
   ctx.restore();
   const P=mode==='reveal'?ease(.03,.65,p):opening?ease(.45,.95,p)*.6:1;
   ctx.save();ctx.globalAlpha=P;
   const puppetX=proof?lerp(563,344,railU):mode==='return'?lerp(579,505,ease(.22,.79,p)):519;
   const base=proof?lerp(918,986,railU):935;
   if(proof){
    const railY=x=>lerp(991,904,(x-327)/278);
    ctx.beginPath();ctx.moveTo(305,1003);ctx.lineTo(606,910);ctx.lineTo(626,934);ctx.lineTo(325,1026);ctx.closePath();
    ctx.fillStyle=gradient(312,1000,628,915,[[0,'#73472e'],[.48,'#a16c43'],[1,'#4c3430']]);ctx.fill();ctx.strokeStyle='#b08057';ctx.lineWidth=2;ctx.stroke();
    line(322,1003,608,916,'#372726',5);line(323,1000,608,913,'#b9895a',1);
    for(const X of [357,390,423,456,489,522,555,588]){
     const Y=railY(X)+27;
     line(X,Y,X+5,Y+5,'rgba(221,182,127,.7)',1.1);
    }
    rect(puppetX-24,base-8,49,17,4,gradient(puppetX-24,base-8,puppetX+24,base+9,[[0,'#695047'],[.4,'#bc8b54'],[1,'#594036']]));
   }
   shadow(puppetX,base+9,69,18,.63);line(puppetX,base-116,puppetX,base,'#7e523a',5.3);
   ellipse(puppetX,base,29,7,'#4f3429','#b78960',1.3);
   shMoth(puppetX,base-115,.60,'#43292e',true);
   shLamp(148,852,.69);
   if(proof&&p>.43)annotation('SLIDING BLOCK',puppetX,base,465,1043,{align:'left'});
   if(mode==='reveal'&&p>.49)annotation('CUTOUT',puppetX,817,472,977,{align:'right'});
   ctx.restore();
  });
 }
 function shRailMark(x,y,height,caption,color){
  line(x-4,y-height,x-4,y+height,color,1.2);
  line(x-10,y-height,x+3,y-height,color,1.2);line(x-10,y+height,x+3,y+height,color,1.2);
  if(caption)label(caption,x+12,y,{size:15,color,weight:700});
 }
 function shProjection(p,mode){
  backdrop('cool',p);
  const move=ease(.10,.88,p);
  const d=mode==='near'?lerp(285,150,move):mode==='far'?lerp(150,395,move):245;
  const L=111,S=592,cY=638,O=L+d,h=37,mul=(S-L)/d, projected=h*mul;
  ctx.fillStyle=radial(293,628,454,'rgba(188,114,74,.13)');ctx.fillRect(0,0,W,H);
  const fan=gradient(L,cY,S,cY,[[0,'rgba(245,156,74,.27)'],[.54,'rgba(232,167,107,.14)'],[1,'rgba(255,193,127,.12)']]);
  ctx.beginPath();ctx.moveTo(L,cY);ctx.lineTo(S,cY-projected-67);ctx.lineTo(S,cY+projected+67);ctx.closePath();ctx.fillStyle=fan;ctx.fill();
  const tint=gradient(L,cY,S,cY,[[0,'rgba(26,18,35,0)'],[.53,'rgba(48,29,51,.68)'],[1,'rgba(39,20,43,.91)']]);
  ctx.beginPath();ctx.moveTo(O,cY-h);ctx.lineTo(S,cY-projected);ctx.lineTo(S,cY+projected);ctx.lineTo(O,cY+h);ctx.closePath();ctx.fillStyle=tint;ctx.fill();
  for(const side of [-1,1]){
   const progress=mode==='rays'?ease(.13,.62,p):1;
   line(L,cY,lerp(L,S,progress),lerp(cY,cY+side*projected,progress),'rgba(245,190,124,.90)',1.7);
   if(mode==='rays'&&progress>.60){
    const ph=(p*2.5)%1;const rx=lerp(L,S,ph),ry=lerp(cY,cY+side*projected,ph);
    ellipse(rx,ry,6,6,radial(rx,ry,6,'rgba(255,238,167,.97)'));
   }
  }
  rect(S+3,431,18,411,3,gradient(S,431,S+19,842,[[0,'#977c76'],[.48,'#ffd0a3'],[1,'#87706f']]));
  rect(S+2,cY-projected,8,projected*2,1,'#422742');
  shLamp(L,cY,.73);
  line(O,cY+h,O,829,'#8a635b',3.5);
  rect(O-8,cY-h,16,h*2,3,gradient(O-8,cY-h,O+8,cY+h,[[0,'#d9a077'],[.22,'#9e6358'],[1,'#4c2a46']]));
  line(89,829,642,829,'#6f5055',1.3);
  shRailMark(S-13,cY,projected,'','#ef9d9b');
  label('LAMP',114,874,{align:'center',size:16,color:'#e9bda0'});
  label('CUTOUT',O,874,{align:'center',size:16,color:'#e9bda0'});
  label('SCREEN',601,874,{align:'center',size:16,color:'#e9bda0'});
  label('SIDE VIEW',360,978,{align:'center',size:15,color:'#d6a3a0'});
 }
 function shadowSequence(b,p,t){
  const onStage=['hook','reveal','proof','return'].includes(b.id);
  if(onStage)shTheater(p,b.id);
  else shProjection(p,b.id);
  edgeTone(onStage?'warm':'cool');
  head(b.lead,b.focus,p,false,['hook','near','far','return'].includes(b.id));
 }




 function checkoutGrocery(x,y,s=1,kind=0,rot=0) {
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(rot);
   const colors=[['#b86738','#e39f5e','#622d2a'],['#877541','#c9aa70','#554632'],['#557671','#92aba1','#314b4a']][kind];
   shadow(0,33,68,16,.55);
   rect(-55,-40,91,66,4,gradient(-55,-40,40,31,[[0,colors[1]],[.62,colors[0]],[1,colors[2]]]));
   polyCast([[36,-40],[55,-55],[55,11],[36,26]],colors[2]);
   polyCast([[-55,-40],[-37,-55],[55,-55],[36,-40]],colors[1]);
   line(-17,-54,-35,-39,'rgba(255,222,163,.44)',2);
   line(-53,23,35,23,'rgba(37,30,24,.39)',2.4);
   ctx.save();rr(-55,-40,91,66,4);ctx.clip();ctx.fillStyle=grain;ctx.globalAlpha=.27;ctx.fillRect(-58,-41,101,71);ctx.restore();
   rect(-42,-23,63,28,2,'#d9c6a1');label(['OATS','TEA','RICE'][kind],-11,-9,{size:14,align:'center',color:'#453530',weight:700});
   for(let i=0;i<13;i++)line(-39+i*3.8,11,-39+i*3.8,17,i%3?'#714f38':'#442f27',i%4?1:2.0);
   ctx.restore();
 }
 function checkoutLane(phase){
   // Store depth: foreground till, lane and a separate bank of shelves behind it.
   backdrop('cool',0);
   rect(31,343,653,328,3,'#303032');
   for(let i=0;i<5;i++){
     const y=375+i*58;rect(34,y+39,647,7,1,'#625247');line(38,y+47,677,y+47,'#201f21',3);
     for(let j=0;j<17;j++){
       const x=47+j*36, h=19+hash(18*j+i)*17;
       const color=['#a36a49','#887752','#5e7872','#7d5c54','#ad9272'][(j+i*3)%5];
       rect(x,y+42-h,20+hash(j+17)*7,h,2,gradient(x,y,x+28,y+38,[[0,color],[1,'#433936']]));
       if(j%4!==0)rect(x+3,y+44-h,13,5,1,'rgba(227,219,192,.45)');
     }
   }
   rect(31,345,653,324,0,'rgba(16,25,33,.37)');
   for(let i=0;i<4;i++)for(let j=1;j<8;j++){
     const x=65+i*160+j*16,y=421+(i%3)*58;
     rect(x,y,12,4,1,'#a79e7e');line(x+1,y+2,x+9,y+2,'#6c6056',.5);
   }
   rect(536,307,137,25,3,'#283c3c');line(541,309,667,309,'#6c7e70',.8);
   label('CHECKOUT  02',602,321,{align:'center',size:11,color:'#c4c9a9'});
   for(const x of [61,227,439,653]){rect(x,348,9,326,1,'#33383b');line(x+1,354,x+1,660,'rgba(221,180,139,.21)',1.5);}
   hallFloor(927,'#514b47');
   shadow(360,953,400,64,.71);
   const farY=705,frontY=847;
   polyCast([[108,farY],[588,farY],[698,frontY],[20,frontY]],gradient(0,farY,0,frontY,[[0,'#25373b'],[.5,'#39474b'],[1,'#141e23']]),'#928b7f',8);
   ctx.save();ctx.clip();
   for(let i=0;i<23;i++){
     const d=78*(i/23)+Math.sin(i)*7+((phase*17)%8);
     line(41,739+d,682,739+d,'rgba(179,185,164,.16)',1.15);
   }
   ctx.restore();
   polyCast([[22,845],[698,845],[685,897],[34,897]],metalGradient(28,694), '#645f5a',1.8);
   rect(36,896,648,43,2,gradient(0,895,0,944,[[0,'#343432'],[1,'#191e23']]));
   polyCast([[493,632],[604,633],[631,736],[497,736]],gradient(488,633,621,749,[[0,'#66696a'],[.67,'#303b41'],[1,'#141f25']]),'#889695',2.2);
   rect(509,653,88,52,3,'#162a2f');line(518,666,582,666,'#6faba5',2.7);line(518,677,565,677,'#688885',1.8);
   ellipse(598,721,4,4,'#a9633b');ellipse(613,721,4,4,'#628d72');
   rect(111,681,78,12,2,'#a59782');for(let j=0;j<5;j++)line(118,683+j*1.2,175,682+j*1.3,'#c1b9a6',.7);
 }
 function checkoutBelt(p,{wire=false,advance=false}={}){
   backdrop('cool',0);
   const x1=153,x2=565,y=681,R=56,travel=advance?247:149;
   const shift=ease(.08,.96,p)*travel;
   const wheel=(x)=>{
     ellipse(x,y,R,R,radial(x-22,y-24,R+28,'#9aa9a4','#394a51'),'#a7b6b1',2.0);
     ellipse(x,y,R-11,R-11,null,'#64757a',3.6);
     ctx.save();ctx.translate(x,y);ctx.rotate(shift/R);
     for(let i=0;i<8;i++){const a=i*tau/8;line(0,0,Math.cos(a)*(R-11),Math.sin(a)*(R-11),'#263b43',3);}
     ellipse(R-13,0,4,4,'#eca76c');
     ctx.restore();
     ellipse(x,y,13,13,'#243941','#b3cbc4',1.2);
   };
   shadow(359,811,286,39,.5);
   wheel(x1);wheel(x2);
   ctx.beginPath();ctx.moveTo(x1,y-R);ctx.lineTo(x2,y-R);
   ctx.arc(x2,y,R,-Math.PI/2,Math.PI/2);ctx.lineTo(x1,y+R);ctx.arc(x1,y,R,Math.PI/2,Math.PI*1.5);
   ctx.lineWidth=11;ctx.strokeStyle='#768a88';ctx.stroke();ctx.lineWidth=6;ctx.strokeStyle='#26373d';ctx.stroke();
   for(let k=0;k<28;k++){
     const run=(k*34+shift)%(2*(x2-x1)+tau*R);let x,yy,phi=0;
     if(run<x2-x1){x=x1+run;yy=y-R;}
     else if(run<x2-x1+Math.PI*R){phi=(run-(x2-x1))/R-Math.PI/2;x=x2+R*Math.cos(phi);yy=y+R*Math.sin(phi);}
     else if(run<2*(x2-x1)+Math.PI*R){x=x2-(run-(x2-x1+Math.PI*R));yy=y+R;}
     else{phi=(run-(2*(x2-x1)+Math.PI*R))/R+Math.PI/2;x=x1+R*Math.cos(phi);yy=y+R*Math.sin(phi);}
     ellipse(x,yy,2.9,2.9,k%4===0?'#e9a259':'#84938f');
   }
   if(!wire)checkoutGrocery(194+Math.min(shift,x2-x1-63),y-R-29,.94,0);
   if(wire||p>.41){
     annotation(wire?'RETURN SIDE':'TOP CARRIES THE GROCERIES',wire?381:388,wire?737:625,wire?546:600,wire?834:552,{align:'right'});
   }
 }
 function beltSequence(b,p,t){
   const u=ease(.08,.79,p);
   if(b.id==='return-track'){markedBeltProof(p);}
   else if(['inside','mark'].includes(b.id)){
     camera(b.id==='inside'?lerp(1.03,1.12,u):1,0,b.id==='inside'?-19:0,()=>checkoutBelt(p,{wire:b.id==='return-track',advance:b.id==='mark'}));
   }else if(b.id==='top'){
     backdrop('warm',t);worktop(814);
     ctx.save();ctx.translate(360,675);ctx.rotate(-.07);
     rect(-250,-162,500,330,5,'#58686a');rect(-233,-147,466,300,5,'#374749');
     for(let j=0;j<15;j++)line(-231,-128+j*19,232,-128+j*19,'rgba(150,172,175,.16)',1.0);
     for(const q of [[-119,0,0],[41,31,1],[122,-49,2]])checkoutGrocery(q[0]-u*66,q[1],.90,q[2],-.08*q[2]);
     ctx.restore();annotation('MOVING BELT',393,733,579,883,{align:'right'});
   }else{
     const close=b.id==='load';
     const arrive=ease(.005,.176,p*currentBeatSeconds);
     camera(close?lerp(1.18,1.32,arrive):b.id==='finish'?1.05:1.0,close?lerp(45,28,arrive):0,close?lerp(-47,-72,arrive):0,()=>{
       checkoutLane(t);
       const x=232+u*(b.id==='finish'?230:144);
       checkoutGrocery(358,744,.8,1,-.05);
       checkoutGrocery(x,771,.99,0,.02);
       if(!close)castActor('eli',155+u*16,944,.89,{reach:[87+u*32,-214],look:.53,headTurn:.52,lean:.14*u,emotion:'calm'});
       else{
         const xx=193+u*136,yy=741-u*16;
         polyCast([[18,879],[51,822],[xx-20,yy+4],[xx+3,yy+18],[91,887],[41,932]],gradient(18,896,xx,yy,[[0,'#524044'],[.55,'#795958'],[1,'#b3846c']]));
         palmAt(xx,yy,.32,people.eli);
       }
     });
   }
   edgeTone('cool');head(b.lead,b.focus,p,false,['wide','inside','return-track','finish'].includes(b.id));
 }



 function snPoly(points,fill,stroke=null,width=1){
  ctx.beginPath();for(let i=0;i<points.length;i++)i?ctx.lineTo(...points[i]):ctx.moveTo(...points[i]);ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
 }
 function snSteel(a,b,c,d){return gradient(a,b,c,d,[[0,'#344149'],[.21,'#8f9ba0'],[.44,'#454f56'],[.61,'#a0a7a7'],[1,'#303b40']]);}
 function snFaucet(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ellipse(161,46,34,11,'#2b3335','#8e9290',1.5);
  rect(138,-35,46,83,11,snSteel(137,-20,187,15));line(179,-12,225,-36,'#545d60',13);
  line(182,-15,225,-38,'#a7a7a0',3);
  const pipe=()=>{ctx.beginPath();ctx.moveTo(161,-11);ctx.lineTo(161,-120);ctx.bezierCurveTo(161,-221,0,-221,0,-120);ctx.lineTo(0,-5);};
  pipe();ctx.lineWidth=38;ctx.strokeStyle='#32393d';ctx.stroke();
  pipe();ctx.lineWidth=32;ctx.strokeStyle=snSteel(-24,-169,193,-50);ctx.stroke();
  pipe();ctx.lineWidth=3;ctx.strokeStyle='rgba(224,230,224,.28)';ctx.stroke();
  rect(-22,-38,44,35,5,snSteel(-24,-29,24,-10));ellipse(0,-3,20,6,'#222e35','#94a3a7',1.4);
  ctx.restore();
 }
 function snKitchen(over=false){
  backdrop('warm',0);
  if(!over){
   rect(0,323,720,310,0,gradient(0,320,50,660,[[0,'#201c1c'],[.41,'#3e3027'],[.79,'#68523d'],[1,'#2c2927']]));
   rect(122,337,408,236,4,'#211f20');rect(132,348,386,211,2,gradient(139,385,489,560,[[0,'#201d1f'],[1,'#3b3936']]));
   line(323,352,323,556,'#39332d',9);
   for(const y of [389,471,551,600])line(0,y,720,y,'rgba(229,202,167,.12)',1);
   rect(0,919,720,361,0,gradient(0,919,23,1280,[[0,'#3d2722'],[.38,'#231a19'],[1,'#141418']]));
   for(const x of [24,258,508]){rect(x,950,186,250,3,'#2e211e');line(x+63,989,x+117,989,'#6f6055',6);}
  }
  const top=over?334:586,btm=over?1136:951;
  rect(0,top,720,btm-top,0,gradient(0,top,60,btm,[[0,'#303137'],[.55,'#272a2b'],[1,'#181f23']]));
  ctx.save();ctx.globalAlpha=.53;ctx.fillStyle=grain;ctx.fillRect(0,top,720,btm-top);ctx.restore();
  for(let i=0;i<146;i++){
   const x=hash(230+i)*720,y=lerp(top,btm,hash(590+i)),a=.05+hash(402+i)*.15;
   ellipse(x,y,hash(i+48)*1.8,.55+i%3*.25,'rgba(223,203,185,'+a+')');
  }
  if(over){
   rect(35,363,420,698,35,snSteel(41,372,464,817));rect(57,387,379,649,26,'#38454a');
   rect(86,420,321,574,26,gradient(45,457,345,991,[[0,'#566369'],[.55,'#37464b'],[1,'#68777a']]));
   ellipse(250,749,39,36,'#202a2f','#879297',3.5);ellipse(250,749,24,24,'#141d22','#4c626a',2);
   for(let i=0;i<132;i++){const x=94+hash(20+i)*290,y=444+hash(40+i)*522;line(x,y,x+13+hash(47+i)*14,y,'rgba(208,221,218,.085)',.65);}
   snFaucet(195,366,.61);
  }else{
   snPoly([[105,601],[552,601],[634,904],[33,904]],snSteel(81,710,621,901),'#acb0ad',3);
   snPoly([[120,621],[538,621],[609,879],[55,883]],'#283437','#626d70',3);
   snPoly([[167,672],[499,671],[564,831],[93,832]],gradient(135,669,480,835,[[0,'#66716f'],[.53,'#384850'],[1,'#606c70']]),'#56636a',3);
   ellipse(315,763,45,22,'#232c2d','#8e9899',2);ellipse(315,763,28,13,'#101b1e');
   for(let i=0;i<108;i++){const x=145+hash(44+i)*360,y=687+hash(63+i)*137;line(x,y,x+6+i%4,y,'rgba(208,221,218,.11)',.75);}
   snFaucet(306,573,.83);
  }
 }
 function snDrop(x,y,r,a=.9){
  ctx.save();ctx.globalAlpha=a;
  ellipse(x,y,r,r*.74,radial(x-r*.22,y-r*.34,r*1.1,'rgba(226,246,247,.91)','rgba(76,132,152,.22)'),'rgba(211,233,240,.62)',.9);
  ellipse(x-r*.23,y-r*.29,Math.max(1,r*.20),Math.max(.6,r*.13),'#e8fcff');ctx.restore();
 }
 function snStream(x,y,X,Y,t,strength,amount=24){
  if(strength<.01)return;
  ctx.save();ctx.globalAlpha=strength;
  for(let i=0;i<10;i++){
   const k=i-4.5;ctx.beginPath();ctx.moveTo(x+k*1.45,y);
   ctx.bezierCurveTo(lerp(x,X,.35)+k*(1+Math.sin(t*14+i*.4)),lerp(y,Y,.39),lerp(x,X,.72)+k*.8,lerp(y,Y,.74),X+k*.9,Y);
   ctx.strokeStyle=i%3?'rgba(203,232,233,.28)':'rgba(235,253,250,.72)';ctx.lineWidth=i%3?1.9:2.5;ctx.stroke();
  }
  for(let i=0;i<amount;i++){
   const phase=(t*(.89+hash(i+431)*.37)+hash(i+62))%1, sign=i%2?-1:1;
   const reach=(39+162*hash(i+32))*phase, lift=4*(26+100*hash(i+561))*phase*(1-phase);
   snDrop(X+sign*reach,Y-lift+phase*phase*39,1.6+hash(i+78)*4,(1-phase)*.93);
  }
  for(let i=0;i<5;i++){
   const u=(t*1.8+i/5)%1;
   ellipse(X,Y+2,8+52*u,3+12*u,null,'rgba(204,243,248,'+((1-u)*.45)+')',1.7);
  }
  ctx.restore();
 }
 function snSpoon(x,y,s,tilt){
  ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);
  shadow(42,46,118,23,.65);
  rect(22,-7,156,14,7,snSteel(20,-8,165,9));line(47,-4,158,-4,'#c5c3b6',.8);
  ellipse(-10,0,61,37,snSteel(-58,-31,61,26),'#d0d0c4',1.1);
  ellipse(-9,-1,51,29,gradient(-45,-26,39,21,[[0,'#e0d8bd'],[.4,'#667779'],[.72,'#394a54'],[1,'#a8ad9d']]),'#aaa99b',1.3);
  ctx.restore();
 }
 function snGrip(x,y,from=1,open=false){
  ctx.save();ctx.translate(x,y);
  const ex=from*148,ey=Math.max(343,1368-y);
  ctx.beginPath();ctx.moveTo(ex-20,ey);ctx.quadraticCurveTo(ex*.54,ey*.79,-18,18);ctx.lineTo(19,-2);
  ctx.quadraticCurveTo(ex*.77,ey*.62,ex+41,ey);ctx.closePath();
  ctx.fillStyle=gradient(-20,35,70,346,[[0,'#ba8c68'],[.27,'#aa7858'],[.46,'#806248'],[.5,'#33413d'],[1,'#162322']]);ctx.fill();ctx.strokeStyle='#5f4d3e';ctx.lineWidth=1;ctx.stroke();
  ctx.translate(0,1);ctx.scale(1.73,1.73);palmAt(0,0,from*.56,{skin:['#c8956f','#b58965','#7a5d49']},open);ctx.restore();
 }
 function snPuddle(x,y,s,t,wet){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const g=ctx.createRadialGradient(-17,-23,4,0,0,120);g.addColorStop(0,'rgba(136,178,185,.45)');g.addColorStop(1,'rgba(67,118,129,.10)');
  ctx.beginPath();
  for(let i=0;i<=49;i++){
   const a=i/49*tau,r=wet?(72+9*Math.sin(a*4)+7*Math.cos(a*6+t)):(30+4*Math.sin(a*4));
   const u=Math.cos(a)*r,v=Math.sin(a)*r*.61;
   if(!i)ctx.moveTo(u,v);else ctx.lineTo(u,v);
  }
  ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(203,231,228,.51)';ctx.lineWidth=1.4;ctx.stroke();
  for(let i=0;i<5;i++){const ph=i*.7;line(-27+i*12,-10+i*3,-19+i*12,-13+i*3,'rgba(206,241,240,.43)',1.1+Math.sin(ph+t)*.45);}
  ctx.restore();
 }
 function sinkSequence(b,p,t){
  const mode=b.id, u=ease(.04,.83,p);
  if(mode==='sinkMacro'){
   backdrop('cool',p);
   // A low view keeps the actual faucet and wet spoon edge in the same shot.
   ctx.fillStyle=radial(316,700,340,'rgba(96,143,144,.26)');ctx.fillRect(0,350,720,745);
   snFaucet(321,471,1.07);
   ctx.save();ctx.translate(340,738);ctx.rotate(-.095);
   shadow(70,79,279,53,.8);
   snPoly([[-273,18],[-216,-14],[246,-18],[295,-2],[280,32],[-245,52]],snSteel(-240,-18,185,43),'#929e9f',2.1);
   ctx.beginPath();ctx.moveTo(-232,-13);ctx.quadraticCurveTo(-100,-16,-38,-25);ctx.bezierCurveTo(-11,-28,2,1,25,0);ctx.quadraticCurveTo(123,-31,251,-20);ctx.strokeStyle='rgba(198,241,240,.84)';ctx.lineWidth=2.7;ctx.stroke();
   ctx.restore();
   snStream(321,468,322,711,t,ease(.03,.25,p),34);
   if(p>.38)annotation('IMPACT',326,722,422,650);
   if(p>.67)annotation('DROPLETS',475,687,571,609,{align:'right'});
  }else if(mode==='sinkOver'||mode==='sinkCompare'||mode==='sinkContact'){
   snKitchen(true);
   if(mode==='sinkOver'){
    snPuddle(535,705,.8+u*.35,t,true);
    for(let i=0;i<7;i++){
     const k=ease(.18,.88,p),x=lerp(234+i*19,487+i*9,k),y=lerp(696-i*13,661+i*8,k);
     snDrop(x,y,3.3+i%3*2,.84);
    }
    annotation('MERGING WATER',512,681,649,593,{align:'right'});
    snSpoon(273,660,.65,.17);snGrip(370,688,1,false);
   }else if(mode==='sinkCompare'){
    // Same overhead sink from the previous shot: follow one chain of drops to the cup.
    const spread=ease(.13,.73,p), placed=ease(.58,.93,p);
    const cupX=lerp(718,545,placed), cupY=670;
    ctx.save();
    for(let i=0;i<13;i++){
     const n=i/12, f=clamp(spread*1.22-n*.22);
     const dx=lerp(371,550,n*f),dy=663+15*Math.sin(n*6.8);
     snDrop(dx,dy,3.1+hash(703+i)*3.4,ease(0,.38,p)*(.93-placed*.30));
    }
    snPuddle(551,665,.91*ease(.01,.56,p)+.13,t,true);
    ctx.restore();
    snSpoon(281,659,.60,.16);snGrip(369,679,1,false);
    shadow(cupX,661,52,23,.45);rect(cupX-40,cupY-77,80,71,10,gradient(cupX-42,cupY-70,cupX+41,cupY-16,[[0,'#424847'],[.48,'#7f8c89'],[1,'#4c6b6b']]));
    ellipse(cupX,cupY-77,40,13,'#566966','#a9b5a4',2);
    snGrip(cupX+36,cupY-39,1,false);
    if(p>.83)annotation('CUP MEETS THE WET PATCH',cupX-13,cupY-5,635,529,{align:'right'});
   }else{
    snPuddle(551,665,.91,t,true);
    const lift=ease(.12,.76,p),x=lerp(545,565,lift),y=lerp(670,615,lift);
    // Cup base meets the wet patch before the hand lifts it.
    shadow(x,661,52,23,.45*(1-lift));rect(x-40,y-77,80,71,10,gradient(x-42,y-70,x+41,y-16,[[0,'#424847'],[.48,'#7f8c89'],[1,'#4c6b6b']]));
    ellipse(x,y-77,40,13,'#566966','#a9b5a4',2);
    if(lift>.03)for(let i=0;i<6;i++)snDrop(x-31+i*11,y-2+4*Math.sin(t*2+i),3+i%2,.81);
    snGrip(x+36,y-39,1,false);
    if(p>.59)annotation('WATER ON THE BASE',x+12,y-4,665,509,{align:'right'});
   }
  }else{
   const s=mode==='sinkGrip'?1.15+.08*u:1.0+.08*u;
   camera(s,0,mode==='sinkGrip'?-1:8,()=>{
    snKitchen(false);
    const x=mode==='sinkGrip'?lerp(382,316,u):312;
    const y=mode==='sinkReturn'?728:711;
    snSpoon(x,y,.80,mode==='sinkReturn'?-.13:.08+u*.10);
    const handX=x+122, handY=y+12;
    snGrip(handX,handY,1,false);
    const power=mode==='sinkReturn'?lerp(.73,.24,u):1;
    snStream(306,571,Math.max(282,x-21),y-11,t,power,26);
    for(let i=0;i<11;i++)snDrop(396+i*18,732+37*hash(818+i),2+i%3*1.8,.75);
    if(mode==='sinkReturn'&&p>.49){annotation('FIRST SPLASH',309,706,182,580);annotation('ON THE COUNTER',590,768,674,835,{align:'right'});}
   });
  }
  edgeTone(mode==='sinkMacro'?'cool':'warm');
  head(b.lead,b.focus,p,false,['sinkHook','sinkMacro','sinkOver','sinkContact'].includes(mode));
 }



 // The display in this study is assumed to emit linearly polarized light.
 function lensDeskGroove(y,t){
   worktop(y,55);
   line(0,y+122,720,y+122,'#b98352',3);
   rect(4,y+124,716,39,2,gradient(0,y+121,0,y+165,[[0,'#523b31'],[.20,'#372923'],[1,'#191a1a']]));
 }
 function lensLamp(x,y,s,t){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   ctx.beginPath();ctx.moveTo(-132,-227);ctx.lineTo(-274,38);ctx.lineTo(108,38);ctx.lineTo(-43,-215);ctx.closePath();
   ctx.fillStyle=gradient(0,-226,0,29,[[0,'rgba(250,198,130,.27)'],[.76,'rgba(238,173,98,.12)'],[1,'rgba(216,150,91,0)']]);ctx.fill();
   shadow(0,7,57,18,.7);rect(-60,-7,108,13,7,'#302a26');line(-49,-7,37,-7,'#927159',2);
   line(-1,-8,32,-141,'#241e1d',10);line(30,-142,-55,-222,'#3a2e29',9);
   line(30,-142,-55,-222,'rgba(201,152,105,.50)',1.6);ellipse(30,-142,8,8,'#744d39','#ae7e55',1.2);
   ctx.beginPath();ctx.moveTo(-67,-255);ctx.lineTo(-131,-235);ctx.lineTo(-151,-191);ctx.lineTo(-51,-213);ctx.closePath();ctx.fillStyle=gradient(-144,-224,-59,-249,[[0,'#865846'],[.47,'#583726'],[1,'#412923']]);ctx.fill();
   ctx.save();ctx.translate(-101,-202);ctx.rotate(-.23);ellipse(0,0,53,7,'#f2c58e','#e9aa6e',1.6);
   ellipse(-5,1,62,53,radial(-5,1,58,'rgba(254,211,146,.39)'));ctx.restore();
   for(let i=0;i<15;i++){const x=-216+hash(i)*271,y=-184+hash(i+18)*183;ellipse(x+Math.sin(t*.65+i)*4,y,1.2,1.2,'rgba(245,206,163,.16)');}
   ctx.restore();
 }
 function lensRoom(t,wall=true){
   backdrop('warm',t);
   if(!wall)return;
   ctx.fillStyle=gradient(0,278,720,1000,[[0,'#191925'],[.48,'#464350'],[1,'#28242b']]);ctx.fillRect(0,272,720,766);
   ctx.fillStyle=radial(526,681,395,'rgba(247,166,110,.27)');ctx.fillRect(0,292,W,714);
   rect(443,325,228,334,3,'#252029');rect(452,334,210,313,2,gradient(0,330,0,660,[[0,'#293740'],[1,'#3c626e']]));
   for(let i=0;i<17;i++){
     const y=340+i*18;
     rect(456,y,201,8,2,gradient(0,y,0,y+8,[[0,'#65564f'],[.5,'#747175'],[1,'#3f454d']]));
     line(458,y+8,653,y+8,'rgba(196,205,190,.19)',1.1);
   }
   rect(432,646,253,19,3,'#3c2a29');line(437,646,680,646,'#93634c',1.3);
   for(let k=0;k<6;k++){const x=485+k*27;rect(x,695+k%3*8,24,92-k%3*8,3,['#795951','#3c5863','#6c5550'][k%3]);line(x+4,706+k%3*8,x+19,706+k%3*8,'#a79a87',1);}
   rect(462,787,217,13,2,'#523b34');
   ctx.fillStyle=gradient(0,965,0,H,[[0,'#50413e'],[1,'#29212a']]);ctx.fillRect(0,965,W,H-965);
   for(let i=0;i<9;i++)line(i*100-25,1048,i*131-83,1280,'rgba(17,12,23,.28)',2);
 }
 function lensPhoneArt(w,h,t){
   rr(-w/2,-h/2,w,h,22);ctx.save();ctx.clip();
   ctx.fillStyle=gradient(-w*.56,-h*.42,w*.49,h*.49,[[0,'#1d4554'],[.29,'#317884'],[.62,'#2d4d6e'],[1,'#263144']]);ctx.fillRect(-w/2,-h/2,w,h);
   ctx.fillStyle=radial(-w*.21,-h*.25,w*1.15,'rgba(168,231,221,.55)');ctx.fillRect(-w/2,-h/2,w,h);
   for(let i=0;i<4;i++){
     const f=i*.29;
     ctx.beginPath();ctx.moveTo(-w/2,h*(.08+f));ctx.bezierCurveTo(-w*.20,h*(.10+f),w*.14,h*(-.26+f),w*.52,h*(-.27+f));
     ctx.lineTo(w*.52,h*.54);ctx.lineTo(-w*.52,h*.54);ctx.closePath();
     ctx.fillStyle=['rgba(67,170,182,.25)','rgba(40,89,118,.59)','rgba(55,99,139,.64)','rgba(30,47,76,.67)'][i];ctx.fill();
   }
   ctx.globalAlpha=.31;ctx.fillStyle=grain;ctx.fillRect(-w/2,-h/2,w,h);ctx.globalAlpha=1;
   label('23:42',0,-h*.26,{align:'center',size:w*.25,weight:500,color:'#ebf5ef'});
   rect(-w*.105,h*.414,w*.21,2.7,2.0,'rgba(236,251,234,.73)');
   ctx.restore();
 }

 function lensRigMetal(x,y,X,Y){return gradient(x,y,X,Y,[[0,'#29282a'],[.28,'#4d4b48'],[.47,'#b2a28a'],[.62,'#4a4239'],[1,'#a3927c']]);}
 function lensMountBase(lx,ly,{sat=true}={}){
   shadow(590,873,130,52,.68);
   rect(553,731,104,160,14,gradient(555,740,654,887,[[0,'#3d3029'],[.4,'#2b2a2b'],[1,'#171c21']]));
   rect(554,739,99,148,12,'#27272a');line(561,750,637,750,'#765d47',2);
   for(const [x,y] of [[568,755],[639,755],[568,870],[639,870]]){
     ellipse(x,y,4.2,4.2,lensRigMetal(x-3,y-3,x+3,y+3),'#0d1214',1);line(x-1,y+2,x+2,y-1,'#423e39',.8);
   }
   if(!sat)return;
   const endX=lx+104,endY=ly, x=602,y=775,k=529;
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-10,endY,k,endY);ctx.lineTo(endX,endY);
   ctx.strokeStyle='#0d1217';ctx.lineWidth=14;ctx.lineCap='round';ctx.stroke();
   ctx.strokeStyle=lensRigMetal(endX,endY,k,endY+9);ctx.lineWidth=9;ctx.stroke();
   ctx.strokeStyle='rgba(231,182,119,.54)';ctx.lineWidth=1.5;ctx.stroke();
   ellipse(x,y,19,19,'#181b20','#b59872',2.4);ellipse(x,y,10,10,lensRigMetal(x-9,y-8,x+9,y+8),'#12191f',1);
   line(x-5,y+2,x+4,y-3,'#4b3c32',2);
 }
 function lensSurface(x,y,r,angle){
   ellipse(x,y,r-6,r-6,radial(x-r*.36,y-r*.36,r*1.42,'rgba(207,215,190,.17)','rgba(65,88,91,.18)'));
   ctx.save();ctx.translate(x,y);ctx.rotate(angle);
   ellipse(2,2,r+1,r+1,null,'#0a1016',13);
   ellipse(0,0,r,r,null,lensRigMetal(-r,-r,r,r),8);
   ellipse(0,0,r-5,r-5,null,'rgba(167,192,180,.37)',1.5);
   for(let i=0;i<48;i++){
     const a=i*tau/48,dx=Math.cos(a),dy=Math.sin(a);
     line(dx*(r-1),dy*(r-1),dx*(r+3),dy*(r+3),i%2?'#98897b':'#37302d',.95);
   }
   line(-5,-r-5,5,-r-5,'#f0ca87',3.4);
   ctx.save();ctx.beginPath();ctx.arc(0,0,r-10,Math.PI*1.14,Math.PI*1.46);
   ctx.strokeStyle='rgba(241,220,172,.68)';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();ctx.restore();
 }
 function lensMountClip(x,y){
   // Fixed phone platform and clamping rails are behind the lens, not part of its effect.
   shadow(x+9,y+14,149,205,.72);
   rect(x-121,y-194,242,388,24,'#393534');
   rect(x-116,y-190,232,380,22,gradient(x-118,y-182,x+114,y+184,[[0,'#705949'],[.39,'#4a4b47'],[1,'#262e33']]));
   for(const [px,py] of [[x-115,y-145],[x+108,y-145],[x-115,y+132],[x+108,y+132]]){
     rect(px,py,8,37,3,'#bca382');line(px+2,py+4,px+2,py+32,'#f0c48b',1);
   }
 }
 function lensMountedPhone(x,y,s,{filter=null,t=0,mount=true}={}){
   if(mount){ctx.save();ctx.translate(x,y);ctx.scale(s,s);lensMountClip(0,0);ctx.restore();}
   const w=196,h=362;
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   rect(-w/2-9,-h/2-9,w+18,h+18,29,'#101419');
   rect(-w/2-5,-h/2-6,w+10,h+12,24,lensRigMetal(-w/2,-h/2,w/2,h/2));
   lensPhoneArt(w,h,t);
   rect(-20,-h/2+7,40,8,4,'#131b21');ellipse(11,-h/2+10,2.1,2.1,'#819898');
   ctx.restore();
   if(!filter)return;
   const {x:fx,y:fy,r,a}=filter;
   // Apply Malus's law only to pixels actually seen through the aperture AND inside the display.
   ctx.save();
   rr(x-w*s/2,y-h*s/2,w*s,h*s,21*s);ctx.clip();
   const opacity=Math.max(0,Math.min(.991,1-Math.cos(a)**2));
   ellipse(fx,fy,r-5,r-5,'rgba(3,8,12,'+opacity.toFixed(4)+')');
   ctx.restore();
   lensSurface(fx,fy,r,a);
 }
 function lensHandGrip(f,a){
   const r=f.r,u=-.73+a*.49;
   const gx=f.x+Math.cos(u)*(r+7),gy=f.y+Math.sin(u)*(r+7);
   const ex=618,ey=916,wx=gx+39,wy=gy+39;
   // Silhouette: upper sleeve, firmly planted elbow, distinct wrist and finger pad.
   function limb(points,ink,w){
     ctx.beginPath();ctx.moveTo(...points[0]);
     for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
     ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=ink;ctx.lineWidth=w;ctx.stroke();
   }
   shadow(ex-5,ey+9,74,22,.69);
   limb([[704,1018],[683,998],[ex,ey],[wx,wy]],'#271f22',72);
   limb([[704,1016],[681,990],[ex,ey],[wx,wy]],gradient(ex-9,ey-30,ex+31,ey+21,[[0,'#ab7466'],[.29,'#8a594e'],[.67,'#624149'],[1,'#3a2b33']]),65);
   limb([[701,1006],[674,979],[ex-9,ey-15],[wx-7,wy-12]],'rgba(214,150,114,.33)',2.4);
   ctx.save();ctx.translate(wx,wy);ctx.rotate(Math.atan2(wy-ey,wx-ex));
   rect(-15,-29,26,58,8,gradient(0,-28,0,29,[[0,'#94584e'],[.4,'#55363b'],[1,'#39272e']]));
   for(let i=-2;i<=2;i++)line(-10,i*8,8,i*8,'rgba(219,135,105,.38)',1);
   ctx.restore();
   const skin=gradient(gx-12,gy-19,wx+15,wy+17,[[0,'#dfb190'],[.48,'#b27e62'],[1,'#75504a']]);
   ctx.beginPath();ctx.moveTo(wx+9,wy+20);ctx.quadraticCurveTo(wx-10,wy+22,gx-12,gy+10);
   ctx.quadraticCurveTo(gx-21,gy+2,gx-12,gy-7);ctx.quadraticCurveTo(gx-4,gy-13,gx+5,gy-9);
   ctx.lineTo(gx+20,gy+1);ctx.quadraticCurveTo(wx-3,wy-20,wx+10,wy-15);
   ctx.bezierCurveTo(wx+25,wy-12,wx+27,wy+12,wx+9,wy+20);ctx.closePath();
   ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle='#754a42';ctx.lineWidth=1.4;ctx.stroke();
   line(gx+3,gy+1,gx+16,gy+9,'rgba(89,48,39,.55)',1.4);
   line(gx+13,gy+8,gx+24,gy+19,'rgba(102,55,43,.51)',1.25);
   ellipse(gx-6,gy+1,6.1,4.6,'#d1a389','#966456',1);
 }
 function lensBench(t){
   lensRoom(t,false);
   ctx.fillStyle=gradient(0,405,0,1120,[[0,'#342823'],[.35,'#5f4433'],[.78,'#49342c'],[1,'#302527']]);ctx.fillRect(0,397,W,H-397);
   ctx.save();ctx.fillStyle=grain;ctx.globalAlpha=.49;ctx.fillRect(0,396,W,H-396);ctx.restore();
   for(let i=0;i<116;i++){const y=404+i*7.5, x=hash(i+617)*205;line(x,y,720,y+(hash(i+635)-.5)*4,'rgba(31,20,18,'+(.07+hash(i+672)*.25)+')',.65);}
   for(const y of [512,822,1080]){line(0,y,W,y+6,'#382820',2);line(0,y+3,W,y+9,'rgba(186,138,85,.15)',.9);}
   ctx.fillStyle=radial(410,661,406,'rgba(255,173,86,.21)');ctx.fillRect(0,392,W,H-392);
   lensLamp(676,435,.49,t);
   ctx.save();ctx.translate(106,548);ctx.rotate(-.14);
   shadow(1,9,109,96,.69);rect(-77,-76,153,172,5,'#413134');
   rect(-71,-77,141,167,4,gradient(-73,-64,74,105,[[0,'#5e5951'],[1,'#443d3d']]));
   for(let i=0;i<11;i++){line(-58,-68+i*14,58,-68+i*14,'rgba(208,173,129,.17)',1);ellipse(-69,-65+i*14,1.7,1.7,'#9d815d');}
   line(-43,-61,-43,75,'rgba(204,141,107,.37)',1);ctx.restore();
   ctx.save();ctx.translate(547,539);ctx.rotate(.88);line(-53,0,46,0,'#323632',8);line(-47,-1,43,-1,'#b9a57c',1.4);
   line(46,0,56,0,'#6d5b48',4);ctx.restore();
 }
 function lensTraceMap(p,t){
   const y=670,first=203,second=511,q=ease(.36,.50,p);
   const a=q*Math.PI/2,r=71;
   function wave(from,to,o,col){
     if(o<=.01)return;
     ctx.save();ctx.globalAlpha=o;ctx.beginPath();
     for(let x=from;x<=to;x+=1.1){const Y=y+12*Math.cos((x-from)*.077-t*4.2);x===from?ctx.moveTo(x,Y):ctx.lineTo(x,Y);}
     ctx.lineWidth=3.3;ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=7;ctx.stroke();ctx.restore();
   }
   function plate(x,theta){
     ctx.save();ctx.translate(x,y);ctx.scale(.51,1);
     ellipse(0,0,107,107,'rgba(53,115,124,.23)','#718d8c',5);
     ctx.save();ellipse(0,0,98,98,null);ctx.clip();ctx.rotate(theta);
     for(let i=-8;i<=8;i++)line(i*18,-124,i*18,124,'rgba(189,222,207,.41)',2);
     ctx.restore();ellipse(0,0,95,95,null,'rgba(181,222,216,.36)',1.3);ctx.restore();
   }
   for(let i=0;i<12;i++)line(89+i*50,440,89+i*50,880,'rgba(105,145,149,.09)',1);
   wave(89,first,.76,'#73aeb9');wave(first,second,.90,'#92d5c5');wave(second,641,.86*Math.cos(a)**2,'#92d5c5');
   plate(first,0);plate(second,a);
   annotation('DISPLAY POLARIZER',first,y-100,173,482,{align:'left'});
   annotation('ROTATING FILTER',second,y+103,552,876,{align:'right'});
   label('SCHEMATIC · LIGHT DIRECTION',360,991,{size:15,align:'center',color:'#a7b9bb'});
 }
 function lensSequence(b,p,t){
   const id=b.id;
   if(id==='lens-desk'){
     lensRoom(t,true);
     const dx=ease(.18,.32,p);
     rect(283,796,18,308,2,'#4a3834');rect(641,792,15,310,2,'#4a3834');shadow(434,1095,276,51,.62);
     castActor('eli',253,1089,1.24,{lean:.43+.14*dx,look:1-.28*dx,emotion:'curious',reach:[104+20*dx,-225-6*dx]});
     rect(298,801,395,25,3,gradient(0,799,0,829,[[0,'#a8734f'],[.32,'#745138'],[1,'#50362d']]));
     rect(339,825,134,56,5,'#604332');line(374,851,435,851,'#a58966',4);
     lensLamp(624,800,.77,t);
     rect(486,713,90,75,5,'#1f2028');rect(491,717,81,63,4,gradient(491,717,560,780,[[0,'#587782'],[1,'#293640']]));
     line(481,789,587,789,'#817467',5);line(494,782,567,782,'#3e4243',3);
     lensMountedPhone(410,747,.255,{t,filter:{x:410,y:753,r:26,a:Math.PI/2}});
     rect(458,770,21,15,3,'#42423c');
   }else if(id==='lens-layer'){
     backdrop('cool',t);lensTraceMap(p,t);
   }else if(id==='lens-proof'){
     // One locked-off take. The clutch ring sweeps while the clamp, screen and frame stay put.
     const focus={x:311,y:735,r:104,a:(ease(.14,.34,p)+ease(.48,.67,p))*Math.PI/4};
     lensBench(t);
     lensMountBase(focus.x,focus.y);
     lensMountedPhone(311,672,1.13,{t,filter:focus});
     // Etched dial is above the LCD aperture, attached to its side mount.
     ctx.beginPath();ctx.arc(focus.x,focus.y,focus.r+11,-Math.PI/2,0);
     ctx.strokeStyle='#8d7557';ctx.lineWidth=5;ctx.stroke();
     for(let i=0;i<=18;i++){
       const a=-Math.PI/2+(i/18)*Math.PI/2,m=focus.r+10,n=m+(i%9===0?14:5);
       line(focus.x+Math.cos(a)*m,focus.y+Math.sin(a)*m,focus.x+Math.cos(a)*n,focus.y+Math.sin(a)*n,i%9===0?'#ead0a2':'#bfa380',i%9===0?2.1:.9);
     }
     for(const [a,name] of [[-Math.PI/2,'0°'],[-Math.PI/4,'45°'],[0,'90°']]){
       const R=focus.r+33,px=focus.x+R*Math.cos(a),py=focus.y+R*Math.sin(a);
       label(name,px,py-(a===0?17:0),{align:'center',size:17,color:'#e9cda0'});
     }
   }else{
     lensBench(t);
     const turn=ease(.225,.327,p);
     let a=0,dx=0,dy=0;
     if(id==='lens-hook'||id==='lens-cross')a=turn*Math.PI/2;
     if(id==='lens-same')dx=lerp(163,0,ease(.19,.303,p));
     if(id==='lens-return'){a=Math.PI/2;dx=lerp(0,147,ease(.24,.35,p));dy=lerp(0,-158,ease(.24,.35,p));}
     const filter={x:311+dx,y:735+dy,r:104,a};
     lensMountBase(filter.x,filter.y);
     lensMountedPhone(311,672,1.13,{t,filter});
     if(id!=='lens-hook'||p>.08)lensHandGrip(filter,a);
     if(id==='lens-cross'&&p>.43)annotation('SCREEN STILL ON',294,528,120,449);
     if(id==='lens-same'&&p>.47)annotation('ALIGNED FILTER',218,700,76,897);
   }
   edgeTone(id==='lens-layer'?'cool':'warm');
   const words={
     'lens-hook':['Turn one filter.','Part of the screen goes dark.'],
     'lens-desk':['One phone.','A polarized display.'],
     'lens-same':['Line them up.','Light passes through.'],
     'lens-cross':['Turn 90 degrees.','Light is blocked here.'],
     'lens-layer':['Two filters.','Different directions.'],
     'lens-proof':['Watch the dial.','One continuous turn.'],
     'lens-return':['Move the filter away.','The screen was still on.']
   }[id]??[b.lead,b.focus];
   head(words[0],words[1],p,false,['lens-hook','lens-cross','lens-layer','lens-return'].includes(id));
 }

 function buzzSceneWall(){
   ctx.fillStyle=gradient(0,0,578,1120,[[0,'#0b0c12'],[.50,'#2d2425'],[.71,'#372a29'],[1,'#151319']]);ctx.fillRect(0,0,W,H);
   ctx.fillStyle=radial(595,578,486,'rgba(240,147,70,.20)');ctx.fillRect(0,0,W,H);
   ctx.fillStyle=gradient(0,1060,0,1280,[[0,'#332421'],[1,'#131114']]);ctx.fillRect(0,1062,W,218);
   line(0,1043,720,1043,'#302421',15);
   for(let i=-6;i<=7;i++)line(350+i*41,1067,347+i*112,1320,'rgba(10,10,16,.54)',1.9);
   const x=75,y=336;
   rect(x,y,239,379,6,'#14141a');
   rect(x+12,y+12,217,354,3,gradient(x+12,y+12,x+230,y+367,[[0,'#181b37'],[.69,'#2f3556'],[1,'#49425b']]));
   ellipse(x+138,y+119,26,26,'#babfc8');
   for(let i=0;i<32;i++){const px=x+23+hash(i+94)*196, py=y+28+hash(i+103)*253;ellipse(px,py,1.1+hash(i)*.9,1.1,'rgba(237,220,205,.50)');}
   for(let i=0;i<11;i++){
     const rx=18+hash(i+32)*23, ry=68+hash(i+20)*89, px=x+13+i*21;
     rect(px,y+365-ry,rx,ry,0,'#171b30');
     for(let j=0;j<3;j++)if(hash(i*3+j)>.53)rect(px+5+j*6,y+373-ry+hash(j+i+91)*23,2,5,0,'rgba(255,196,113,.52)');
   }
   line(x+120,y+12,x+120,y+367,'#151321',9);line(x+12,y+216,x+228,y+216,'#151321',8);
   rect(56,713,279,12,2,'#594033');
   rect(101,698,52,14,2,'#755a5a');line(104,701,148,701,'#a8806e',1.1);
   rect(110,688,44,11,2,'#594552');line(112,697,149,697,'#977c76',1.3);
   ctx.fillStyle=radial(548,772,338,'rgba(247,166,106,.26)');ctx.fillRect(221,471,481,650);
   for(const x of [43,294]){
     ctx.beginPath();ctx.moveTo(x,321);ctx.bezierCurveTo(x-20,488,x+28,637,x+2,760);
     ctx.lineTo(x+37,760);ctx.bezierCurveTo(x+68,598,x+35,482,x+48,321);ctx.closePath();
     ctx.fillStyle=gradient(x,327,x+55,758,[[0,'#322d42'],[.46,'#423951'],[1,'#262535']]);ctx.fill();
     for(let i=0;i<6;i++){const k=i*8;line(x+k,340,x+k+2,751,'rgba(135,110,136,.18)',2);}
   }
   rect(471,342,116,124,3,'#443331');
   rect(479,350,100,108,1,'#ae8a73');
   rect(487,357,84,95,0,'#695157');
   ctx.beginPath();ctx.moveTo(490,433);ctx.lineTo(528,392);ctx.lineTo(568,434);ctx.closePath();ctx.fillStyle='#8e776b';ctx.fill();
   ellipse(543,377,11,11,'#ba8c70');
 }
 function buzzBed(u=0,returning=false){
   const wake=returning?ease(.01,.52,u):.24*ease(.37,.87,u);
   const tapp=returning?ease(.26,.61,u)*(1-ease(.68,.93,u)):0;
   // Mattress and seam establish one uninterrupted support plane.
   shadow(159,1064,243,25,.72);
   rect(-48,790,425,153,23,gradient(32,772,354,949,[[0,'#34252a'],[.43,'#594040'],[1,'#281f29']]));
   for(let i=0;i<11;i++)line(-23+i*35,806,-22+i*35,879,'rgba(202,147,128,.19)',1.6);
   line(-19,806,353,806,'#7b5753',2);
   rect(-79,904,503,80,14,gradient(-10,906,411,981,[[0,'#64493f'],[.49,'#6e4b40'],[1,'#48323a']]));
   rect(-68,950,496,72,13,'#3b2827');
   line(-53,1009,412,1009,'#68463c',3);
   rect(388,1011,23,52,4,'#2e211e');
   // Slightly compressed pillow under the sleeper's jaw, with piping and fabric grain.
   const px=293,py=907-4*wake;
   shadow(px,py+10,103,19,.74);
   ctx.save();ctx.translate(px,py);ctx.rotate(-.08);
   ctx.beginPath();ctx.moveTo(-97,-5);ctx.bezierCurveTo(-96,-36,-56,-36,-17,-29);
   ctx.quadraticCurveTo(32,-20,48,-35);ctx.quadraticCurveTo(78,-39,94,-23);
   ctx.bezierCurveTo(103,-8,92,18,73,23);ctx.quadraticCurveTo(15,28,-65,24);
   ctx.bezierCurveTo(-91,23,-104,12,-97,-5);ctx.closePath();
   ctx.fillStyle=gradient(-98,-34,83,23,[[0,'#674e56'],[.37,'#a58178'],[.74,'#806562'],[1,'#50434e']]);ctx.fill();
   ctx.strokeStyle='#9b776f';ctx.lineWidth=2;ctx.stroke();
   ctx.save();ctx.clip();ctx.globalAlpha=.44;ctx.fillStyle=grain;ctx.fillRect(-104,-41,207,76);ctx.restore();
   for(let i=0;i<5;i++){const Y=-31+i*8;line(79-i*4,Y,91-i*5,Y+13,'rgba(58,43,50,.48)',1.2);}ctx.restore();
   const skin=gradient(253,759,364,914,[[0,'#d49d7b'],[.65,'#b67b62'],[1,'#795253']]);
   const shirt=gradient(184,820,340,945,[[0,'#818083'],[.48,'#5d5969'],[1,'#424452']]);
   const hx=lerp(316,300,wake),hy=lerp(862,722,wake);
   const sx=lerp(251,283,wake),sy=lerp(869,790,wake);
   // Torso follows a seated arc around the hip. Far arm compresses the mattress.
   if(wake>.05){
     ctx.beginPath();ctx.moveTo(sx-18,sy+17);ctx.quadraticCurveTo(238,sy+69,213,893);ctx.quadraticCurveTo(219,903,236,904);
     ctx.quadraticCurveTo(267,sy+75,sx+10,sy+30);ctx.closePath();ctx.fillStyle=shirt;ctx.fill();
     rect(207,893,35,12,5,skin);line(221,899,249,898,'#c89780',2);
   }
   ctx.beginPath();ctx.moveTo(sx-7,sy-29);ctx.bezierCurveTo(sx-47,sy-34,190,854,138,893);
   ctx.lineTo(165,929);ctx.bezierCurveTo(223,927,sx+16,sy+72,sx+40,sy+43);
   ctx.quadraticCurveTo(sx+48,sy-13,sx+11,sy-28);ctx.closePath();ctx.fillStyle=shirt;ctx.fill();
   ctx.strokeStyle='#454252';ctx.lineWidth=2;ctx.stroke();
   line(sx-23,sy-7,sx-29,sy+21,'rgba(181,156,152,.44)',2.2);
   // Blankets cover knees and feet, but follow a clear shoulder–hip–knee silhouette.
   ctx.beginPath();ctx.moveTo(-55,887);ctx.bezierCurveTo(2,850,61,835,102,862);
   ctx.bezierCurveTo(142,876,145,891,169,897);ctx.quadraticCurveTo(200,882,222,908);
   ctx.quadraticCurveTo(242,933,277,948);ctx.bezierCurveTo(219,982,74,989,-46,969);ctx.closePath();
   ctx.fillStyle=gradient(-30,861,250,981,[[0,'#84716e'],[.28,'#756067'],[.56,'#5d475f'],[1,'#392d43']]);ctx.fill();ctx.strokeStyle='#80656c';ctx.lineWidth=1.4;ctx.stroke();
   ctx.save();ctx.clip();ctx.fillStyle=grain;ctx.globalAlpha=.49;ctx.fillRect(-63,834,370,167);ctx.globalAlpha=1;
   for(let j=0;j<16;j++){
     const Y=888+j*5, X=j*5;
     ctx.beginPath();ctx.moveTo(X-69,Y+21);ctx.bezierCurveTo(29,Y-24,63,Y-32,112,Y-11);ctx.quadraticCurveTo(192,Y+8,268,Y+13);
     ctx.strokeStyle=j%4?'rgba(195,152,149,.24)':'rgba(31,18,41,.45)';ctx.lineWidth=j%4?1.0:3.5;ctx.stroke();
   }ctx.restore();
   // Collar and neck visibly join at the shoulder; head is an adult profile, not a separate dot.
   ctx.beginPath();ctx.moveTo(sx+11,sy-9);ctx.lineTo(hx-29,hy-9);ctx.lineTo(hx-21,hy+23);
   ctx.quadraticCurveTo(sx+23,sy+29,sx+7,sy+12);ctx.closePath();ctx.fillStyle=skin;ctx.fill();
   ctx.strokeStyle='#684b4d';ctx.lineWidth=1.3;ctx.stroke();
   ctx.save();ctx.translate(hx,hy);ctx.rotate(lerp(.47,-.08,wake));
   shadow(-11,34,42,10,.46*(1-wake));
   ctx.beginPath();ctx.moveTo(-38,-9);ctx.bezierCurveTo(-38,-37,-20,-52,3,-52);
   ctx.bezierCurveTo(23,-51,33,-32,34,-13);ctx.quadraticCurveTo(35,-5,45,-1);
   ctx.quadraticCurveTo(45,6,37,7);ctx.lineTo(36,21);ctx.quadraticCurveTo(34,34,20,36);
   ctx.bezierCurveTo(-6,44,-35,27,-38,-9);ctx.closePath();ctx.fillStyle=skin;ctx.fill();
   ctx.strokeStyle='#78544e';ctx.lineWidth=1.3;ctx.stroke();
   ctx.beginPath();ctx.moveTo(-37,17);ctx.bezierCurveTo(-64,-13,-37,-55,-7,-55);ctx.quadraticCurveTo(22,-56,30,-37);
   ctx.quadraticCurveTo(13,-39,9,-26);ctx.quadraticCurveTo(-4,-24,-14,-14);ctx.lineTo(-22,13);ctx.lineTo(-37,17);ctx.closePath();
   ctx.fillStyle=gradient(-48,-44,27,-28,[[0,'#231d26'],[.58,'#463134'],[1,'#6c4b45']]);ctx.fill();
   ctx.save();ctx.clip();
   for(let j=0;j<12;j++){ctx.beginPath();ctx.moveTo(-44+j*2,-28-j*2);ctx.quadraticCurveTo(-11+j*2,-54,23,-34+j*.75);ctx.strokeStyle='rgba(207,137,104,.21)';ctx.lineWidth=1;ctx.stroke();}
   ctx.restore();
   ellipse(-15,-1,8,11,'#a26d5d','#8e6056',1.1);ellipse(-14,0,3.7,6,null,'#7f5651',1);
   const awake=returning?1:ease(.50,.80,u);
   ctx.beginPath();ctx.moveTo(15,-7);ctx.quadraticCurveTo(22,-6-6*awake,32,-8);ctx.strokeStyle='#654240';ctx.lineWidth=1.6;ctx.stroke();
   if(awake>.35){ellipse(25,-9,3.0,2.9,'#f0cbab');ellipse(27,-9,1.7,2.1,'#372c32');}
   line(15,-17,29,-19-(tapp>0?.6:0),'#6a4b48',2);line(28,17,35,16,'#8b5b52',1.4);
   ctx.restore();
   // Forearm motion tracks the elbow and thumb through the reach, with a continuous sleeve.
   const ax=sx+20,ay=sy+11;
   const elbowX=lerp(279,369,wake),elbowY=lerp(915,801,wake)-31*tapp;
   const handX=lerp(326,490,tapp),handY=lerp(925-154*wake,750,tapp);
   ctx.beginPath();ctx.moveTo(ax-12,ay-12);ctx.quadraticCurveTo(elbowX-4,elbowY-21,elbowX+11,elbowY-9);
   ctx.lineTo(lerp(elbowX,handX,.54),lerp(elbowY,handY,.54)-7);ctx.lineTo(lerp(elbowX,handX,.57),lerp(elbowY,handY,.57)+10);
   ctx.quadraticCurveTo(elbowX+5,elbowY+22,elbowX-8,elbowY+8);ctx.lineTo(ax+5,ay+19);ctx.closePath();
   ctx.fillStyle=shirt;ctx.fill();ctx.strokeStyle='#514b59';ctx.lineWidth=1.3;ctx.stroke();
   ctx.beginPath();ctx.moveTo(lerp(elbowX,handX,.53),lerp(elbowY,handY,.53)-8);
   ctx.quadraticCurveTo(handX-25,handY-9,handX-7,handY-6);ctx.quadraticCurveTo(handX+12,handY-3,handX+15,handY);
   ctx.quadraticCurveTo(handX+16,handY+5,handX+4,handY+6);ctx.lineTo(handX-7,handY+6);
   ctx.quadraticCurveTo(handX-25,handY+8,lerp(elbowX,handX,.58),lerp(elbowY,handY,.58)+8);ctx.closePath();
   ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle='#895e58';ctx.lineWidth=1.1;ctx.stroke();
   line(handX+1,handY+1,handX+11,handY+2,'#d9ad98',1.0);
 }

 function buzzWoodTop(x,y,w,m=0){
   const h=39;
   ctx.beginPath();ctx.moveTo(x+26,y-35);ctx.lineTo(x+w-22,y-35);ctx.lineTo(x+w,y);ctx.quadraticCurveTo(x+w*.43,y+m,x,y);ctx.closePath();
   ctx.fillStyle=gradient(x,y-10,x+w,y-25,[[0,'#564133'],[.32,'#9b6c48'],[.63,'#7a5237'],[1,'#57362b']]);ctx.fill();
   ctx.strokeStyle='#a17d5b';ctx.lineWidth=2.0;ctx.stroke();
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+w*.43,y+m,x+w,y);
   ctx.lineTo(x+w,y+h);ctx.quadraticCurveTo(x+w*.61,y+h+m,x,y+h-3);ctx.closePath();
   ctx.fillStyle=gradient(x,y,x+w,y+h,[[0,'#483128'],[.34,'#784d33'],[.54,'#63402e'],[1,'#3d291f']]);ctx.fill();
   ctx.save();ctx.clip();
   for(let j=0;j<26;j++){
     const Y=y+hash(j+31)*34;ctx.beginPath();ctx.moveTo(x,Y);ctx.quadraticCurveTo(x+w*.51,Y+(hash(j+32)-.44)*11,x+w,Y+hash(j+33)*7);
     ctx.strokeStyle=j%3?'rgba(243,176,115,.17)':'rgba(28,18,18,.32)';ctx.lineWidth=j%2?.65:1.4;ctx.stroke();
   }ctx.restore();
   line(x+6,y+h-2,x+w-8,y+h,'rgba(212,142,94,.50)',1.7);
 }
 function buzzStand(x,y,w=265){
   shadow(x+w/2,y+287,w*.61,23);
   for(const z of [15,w-40]){
     rect(x+z,y+65,27,224,3,gradient(x+z,y,x+z+28,y+255,[[0,'#644832'],[.52,'#493129'],[1,'#2a211e']]));
     line(x+z+4,y+123,x+z+4,y+278,'rgba(157,110,75,.33)',2);
   }
   rect(x+27,y+35,w-54,104,4,gradient(x,y,x+w,y+111,[[0,'#66442e'],[.64,'#58392d'],[1,'#3f2827']]));
   rr(x+35,y+46,w-70,80,3);ctx.strokeStyle='#865846';ctx.lineWidth=2;ctx.stroke();
   ellipse(x+w*.5,y+84,10,8,'#927451','#c6a17a',1.7);
   buzzWoodTop(x,y,w);
 }
 function buzzLamp(x,y,s=1){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   const k=gradient(-58,-173,59,-95,[[0,'#bd966d'],[.35,'#eed2a1'],[.65,'#d7a77a'],[1,'#92715e']]);
   ellipse(0,-5,32,11,'#473738','#9c7352',1);
   line(0,-6,0,-126,'#966f55',7);
   ctx.beginPath();ctx.moveTo(-37,-176);ctx.lineTo(39,-176);ctx.lineTo(70,-96);ctx.quadraticCurveTo(0,-79,-67,-100);ctx.closePath();
   ctx.fillStyle=k;ctx.fill();ctx.strokeStyle='#bd9874';ctx.lineWidth=1.3;ctx.stroke();
   for(let i=0;i<11;i++)line(-36+i*7,-173,-64+i*13,-102,'rgba(114,78,55,.19)',1.4);
   ellipse(2,-98,66,8,'rgba(255,222,151,.53)');ctx.restore();
 }
 function buzzPhone(x,y,sc,{off=false,side=false,jitter=0}={}){
   ctx.save();ctx.translate(x+jitter,y);ctx.scale(sc,sc);
   if(side){
     rect(-111,-17,222,17,6,gradient(-110,-18,110,0,[[0,'#171a21'],[.31,'#626674'],[.49,'#40444d'],[1,'#1b1d27']]));
     line(-104,-16,104,-16,'#8b8a88',1.4);line(-93,-4,96,-4,'#232533',1.2);
     rect(50,-10,7,3,1,'#9f9480');rect(-46,-9,40,3,1,'#191a20');
     if(!off)line(-101,-18,95,-18,'#c39881',1.5);
   }else{
     ctx.transform(1,0,-.38,.16,0,0);
     rect(-54,-110,108,226,18,'#10141c');
     rect(-54,-115,108,226,18,gradient(-55,-115,56,114,[[0,'#85818c'],[.48,'#363947'],[1,'#646775']]));
     rect(-50,-110,100,217,14,gradient(-50,-110,48,109,[[0,'#212431'],[.47,off?'#191922':'#3d2533'],[1,off?'#101119':'#72535b']]));
     line(-42,-101,39,-104,'rgba(229,195,182,.35)',1);
     if(!off){label('06:40',0,0,{align:'center',size:27,color:'#f0d9c5'});rect(-20,25,40,2,1,'#a87879');}
     ellipse(2,-101,3.2,3.6,'#10131c');
   }
   ctx.restore();
 }
 function buzzHand(x,y,s=1){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   ctx.beginPath();ctx.moveTo(23,-23);ctx.bezierCurveTo(65,-79,170,-136,311,-157);ctx.lineTo(315,-59);
   ctx.bezierCurveTo(219,-47,140,-24,94,-3);ctx.quadraticCurveTo(64,28,52,29);ctx.quadraticCurveTo(28,30,24,14);
   ctx.lineTo(-13,22);ctx.quadraticCurveTo(-30,26,-35,14);ctx.quadraticCurveTo(-34,4,-19,0);ctx.lineTo(8,-10);
   ctx.lineTo(-16,-5);ctx.quadraticCurveTo(-30,-7,-26,-17);ctx.quadraticCurveTo(-19,-26,23,-23);ctx.closePath();
   ctx.fillStyle=gradient(-20,-23,180,-18,[[0,'#d2a38b'],[.46,'#ae7c69'],[1,'#825b52']]);ctx.fill();
   ctx.strokeStyle='#6d4c47';ctx.lineWidth=1.2;ctx.stroke();
   line(-17,4,-6,5,'rgba(251,219,194,.62)',1.7);
   ctx.beginPath();ctx.moveTo(185,-122);ctx.quadraticCurveTo(209,-75,202,-51);ctx.lineTo(325,-61);ctx.lineTo(315,-157);ctx.closePath();
   ctx.fillStyle=gradient(189,-123,297,-51,[[0,'#56536c'],[1,'#292c47']]);ctx.fill();line(198,-117,214,-57,'#6c637b',2.0);
   ctx.restore();
 }
 function buzzCloth(x,y,w){
   ctx.beginPath();ctx.moveTo(x+22,y-35);ctx.lineTo(x+w-18,y-38);ctx.quadraticCurveTo(x+w+14,y-11,x+w,y);
   ctx.bezierCurveTo(x+w*.78,y+8,x+26,y+3,x,y+3);ctx.quadraticCurveTo(x-12,y-20,x+22,y-35);ctx.closePath();
   ctx.fillStyle=gradient(x,y-37,x+w,y+2,[[0,'#526670'],[.40,'#647783'],[.68,'#475965'],[1,'#354652']]);ctx.fill();
   ctx.save();ctx.clip();ctx.fillStyle=grain;ctx.globalAlpha=.9;ctx.fillRect(x-10,y-40,w+20,47);ctx.globalAlpha=1;
   for(let j=0;j<20;j++)line(x,y-32+j*2,x+w,y-34+j*2,'rgba(171,186,198,.16)',.75);
   ctx.restore();line(x+8,y+1,x+w-8,y,'#91a4ad',1.3);
 }
 function buzzInnerMotor(p,t){
   backdrop('cool',t);
   ctx.fillStyle=radial(366,652,420,'rgba(125,114,159,.22)');ctx.fillRect(0,298,720,760);
   const shakes=Math.sin(t*56)*(1.2+ease(.08,.43,p)*3.1);
   ctx.save();ctx.translate(shakes,0);
   shadow(370,827,264,43,.69);
   rect(93,519,532,263,36,gradient(120,519,602,782,[[0,'#71636b'],[.52,'#22222f'],[1,'#464553']]));
   rect(104,530,510,239,30,'#181925');
   rect(143,557,418,180,23,gradient(146,566,545,734,[[0,'#52645a'],[.37,'#354943'],[1,'#293338']]));
   for(let i=0;i<11;i++){
     const k=155+i*29;
     ctx.beginPath();ctx.moveTo(k,576);ctx.lineTo(k+15,588+13*(i%6));ctx.lineTo(k+41,588+13*(i%6));
     ctx.strokeStyle=i%3?'#7c8980':'#c69669';ctx.lineWidth=2;ctx.stroke();
     ellipse(k+41,588+13*(i%6),3.4,3.2,'#999371');
   }
   rect(167,617,192,96,13,'#302e39');line(184,627,340,627,'#706472',1.3);line(184,704,340,704,'#171723',1.7);
   ellipse(448,649,66,66,gradient(397,587,505,708,[[0,'#8e8894'],[.54,'#443e4b'],[1,'#a09199']]),'#b5a7a2',2.4);
   ellipse(448,649,48,48,'#262733','#615765',2);
   ctx.save();ctx.translate(448,649);ctx.rotate(t*13);ctx.beginPath();ctx.arc(0,0,45,-1.17,1.17);ctx.arc(0,0,16,1.17,-1.17,true);ctx.closePath();
   ctx.fillStyle=gradient(14,-44,47,39,[[0,'#f0bd8f'],[.54,'#be825e'],[1,'#835641']]);ctx.fill();ctx.strokeStyle='#efd2a7';ctx.lineWidth=1.3;ctx.stroke();ctx.restore();
   ellipse(448,649,8,8,'#9b8e8c','#d2c3c0',2);
   ctx.restore();
   if(p>.26)annotation('OFFSET WEIGHT',456,616,554,443,{align:'right'});
   if(p>.57)annotation('MOTOR',464,709,518,863,{align:'right'});
 }
 function buzzPhysicalClose(b,p,t){
   backdrop('warm',t);
   ctx.fillStyle=radial(531,574,450,'rgba(233,157,82,.22)');ctx.fillRect(31,310,680,704);
   const cloth=b.id==='buzz-cloth',lift=b.id==='buzz-lift',coupled=b.id==='buzz-coupled';
   const y=777,smooth=lift?ease(.24,.66,p):0;
   const srcX=359,shake=Math.sin(t*51),vibr=shake*(lift?lerp(2.2,.62,smooth):2.4);
   const coupling=cloth?.085:lift?lerp(.8,0,smooth):1;
   const boardFlex=Math.sin(t*51-.70)*coupling*3.55;
   const zoom=coupled||cloth?1.16:1.03+.12*ease(.03,.58,p);
   camera(zoom,coupled||cloth?14:0,coupled||cloth?-125:-72,()=>{
     buzzWoodTop(42,y,637,boardFlex);
     // Vibration is revealed by the grain itself. Nothing is drawn off the oak.
     if(coupled||cloth){
       const phase=t*51, gain=(cloth?.12:1)*ease(.08,.40,p);
       ctx.save();ctx.beginPath();ctx.moveTo(44,y+1);ctx.quadraticCurveTo(317,y+boardFlex,677,y+1);
       ctx.lineTo(677,y+38);ctx.quadraticCurveTo(433,y+38+boardFlex,44,y+35);ctx.closePath();ctx.clip();
       for(let j=0;j<5;j++){
         const y0=y+8+j*6;
         ctx.beginPath();
         for(let a=45;a<677;a+=4){
           const d=Math.abs(a-srcX),depth=j*7;
           const w=Math.sin(phase-.071*Math.hypot(d,depth*3))*Math.exp(-d/141-depth/43);
           const gy=y0+w*gain*(coupled?5.0:2.8);
           if(a===45)ctx.moveTo(a,gy);else ctx.lineTo(a,gy);
         }
         ctx.strokeStyle='rgba(239,184,122,'+((cloth?.17:.38)-j*.022)+')';ctx.lineWidth=j===0?1.25:.8;ctx.stroke();
       }
       ctx.restore();
     }
     const matTop=cloth?y-18+shake*1.6:y+boardFlex*.48;
     if(cloth)buzzCloth(195,matTop+14,338);
     const py=matTop-smooth*153;
     shadow(srcX,y-3,139,12,lerp(.53,.22,smooth));
     buzzPhone(srcX,py,1.10,{side:true,jitter:vibr});
     if(lift){
       const reach=ease(0,.19,p);
       buzzHand(lerp(721,486,reach)+vibr,py-12,.97);
     }
     if(coupled&&p>.24)annotation('THE WOOD SHAKES',450,y+17,557,y+143,{align:'right'});
     if(cloth&&p>.25)annotation('THE CLOTH FLEXES',475,matTop+7,558,y+143,{align:'right'});
   });
 }
 function buzzSequence(b,p,t){
   if(b.id==='buzz-motor')buzzInnerMotor(p,t);
   else if(b.id==='buzz-room'||b.id==='buzz-return'){
     const end=b.id==='buzz-return', done=ease(.42,.67,p),jitter=(end?1.8*(1-done):3.6)*Math.sin(t*56);
     // The fast bedroom pullback follows the phone, then reveals the sleeper and furniture.
     const seconds=p*currentBeatSeconds;
     const reveal=ease(.60,1.03,seconds), scale=lerp(2.04,1.02,reveal);
     camera(end?1.02+.09*ease(.12,.75,p):scale,end?-12:lerp(-294,4,reveal),end?0:lerp(-204,0,reveal),()=>{
       buzzSceneWall();buzzStand(401,772);buzzLamp(616,739,.78);
       if(end){ctx.save();ctx.translate(432,768);ctx.scale(1,.63);buzzCloth(0,0,168);ctx.restore();}
       rect(438,727,44,12,3,'#876856');line(441,730,477,730,'#c3a58c',1.2);ellipse(565,728,15,4,'#3c353d');rect(552,706,27,21,5,'#6e5a58');ellipse(565,706,13.5,5,'#9d8278','#b69581',1);shadow(501,755,78,15);buzzPhone(501,end?749:754,.83,{jitter,off:end&&done>.87});
       buzzBed(p,end);
     });
   }else buzzPhysicalClose(b,p,t);
   edgeTone('warm');head(b.lead,b.focus,p,false,true);
 }



 function gearStroke(points,color,width){
   ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
 }
 function gearWheel(x,y,r,phase,fine=false){
   ellipse(x,y,r+5,r+5,'#080d10','#424b4e',1.3);
   ellipse(x,y,r-4,r-4,null,'#222e34',8);
   ellipse(x,y,r-10,r-10,null,'#6e8186',2.6);
   ellipse(x,y,r-15,r-15,null,'rgba(169,195,197,.34)',1.2);
   const spokes=fine?28:22;
   for(let k=0;k<spokes;k++){
     const a=phase+k*tau/spokes, z=a+((k%2)?-.51:.51);
     line(x+Math.cos(z)*8,y+Math.sin(z)*8,x+Math.cos(a)*(r-14),y+Math.sin(a)*(r-14),k%3?'#334952':'#617278',.75);
   }
   for(let k=0;k<36;k++){
     const a=phase+k*tau/36,b=a+.024;
     line(x+Math.cos(a)*(r+1),y+Math.sin(a)*(r+1),x+Math.cos(b)*(r-3),y+Math.sin(b)*(r-3),'#343e41',1.2);
   }
   ellipse(x,y,11,11,'#283940','#789092',1.5);ellipse(x,y,3,3,'#b2ac96');
   const a=phase+.62;line(x+Math.cos(a)*(r-21),y+Math.sin(a)*(r-21),x+Math.cos(a)*(r-10),y+Math.sin(a)*(r-10),'#c4966b',3);
 }
 function gearCog(x,y,n,unit,a,active=false){
   const R=n*unit;
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   ctx.beginPath();
   for(let i=0;i<n;i++){
     for(const [q,k] of [[0,1],[.23,1.105],[.55,1.105],[.78,1]]){
       const th=(i+q)*tau/n, X=Math.cos(th)*R*k,Y=Math.sin(th)*R*k;
       (i||q)?ctx.lineTo(X,Y):ctx.moveTo(X,Y);
     }
   }
   ctx.closePath();
   ctx.fillStyle=gradient(-R,-R,R,R,[[0,active?'#c3874f':'#a1a39a'],[.45,'#42565a'],[1,active?'#8f673f':'#2d404b']]);
   ctx.fill();ctx.strokeStyle=active?'#f1c58d':'#a1a7a3';ctx.lineWidth=1.7;ctx.stroke();
   ellipse(0,0,R*.83,R*.83,'#1b272d','#4d6268',2);
   for(let j=0;j<5;j++){
     const A=j*tau/5;
     line(Math.cos(A)*R*.26,Math.sin(A)*R*.26,Math.cos(A+.32)*R*.74,Math.sin(A+.32)*R*.74,active?'#ad8358':'#5c7377',Math.max(4,R*.105));
   }
   ellipse(0,0,R*.25,R*.25,'#788185','#c0a591',1.4);ellipse(0,0,R*.11,R*.11,'#19272e');ctx.restore();
 }
 function gearChain(x,y,X,Y,r,R,phase,big=false){
   const dx=X-x,dy=Y-y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),n=Math.acos(clamp((r-R)/d,-1,1));
   const ui=a-n,vi=a+n;
   const l=[x+r*Math.cos(ui),y+r*Math.sin(ui)],m=[X+R*Math.cos(ui),Y+R*Math.sin(ui)];
   const k=[x+r*Math.cos(vi),y+r*Math.sin(vi)],m2=[X+R*Math.cos(vi),Y+R*Math.sin(vi)];
   ctx.beginPath();ctx.moveTo(...l);ctx.lineTo(...m);ctx.arc(X,Y,R,ui,vi);ctx.lineTo(...k);ctx.arc(x,y,r,vi,ui+tau);ctx.closePath();
   ctx.strokeStyle='#16232a';ctx.lineWidth=big?13:7;ctx.stroke();
   ctx.strokeStyle=big?'#c39560':'#889398';ctx.lineWidth=big?6:2.3;ctx.stroke();
   ctx.save();ctx.setLineDash(big?[4,6]:[2,3]);ctx.lineDashOffset=-(phase*R)%40;
   ctx.strokeStyle=big?'#f2cf9a':'#a7abad';ctx.lineWidth=big?3.5:1;ctx.stroke();ctx.restore();
 }
 function gearTube(x,y,X,Y,w=12){
   line(x,y,X,Y,'#0d181d',w+3);
   line(x,y,X,Y,'#435359',w);
   line(x,y-2,X,Y-2,'#85969a',w*.32);
 }
 function gearPerson(crank,cx,cy){
   const hip=[295,554],shoulder=[398,473],wrist=[505,550];
   const skin=gradient(275,810,448,513,[[0,'#88533d'],[.49,'#b47a56'],[.8,'#dcb091'],[1,'#f2c2a5']]);
   function leg(a,near){
     const foot=[cx+Math.cos(a)*45,cy+Math.sin(a)*45];
     const ankle=[foot[0]-19,foot[1]-19];
     const dx=ankle[0]-hip[0],dy=ankle[1]-hip[1],d=Math.hypot(dx,dy);
     const bend=Math.sqrt(Math.max(0,123**2-(d*.5)**2)),knee=[(hip[0]+ankle[0])*.5+dy/d*bend,(hip[1]+ankle[1])*.5-dx/d*bend];
     const pant=[lerp(hip[0],knee[0],.76),lerp(hip[1],knee[1],.76)];
     line(...hip,...pant,near?'#32363b':'#171f24',37);
     if(near)line(hip[0],hip[1]-7,pant[0],pant[1]-7,'#555458',5);
     line(...pant,...knee,near?skin:'#785c4c',21);line(...knee,...ankle,near?skin:'#785c4c',17);
     line(ankle[0]-1,ankle[1]-13,...ankle,near?'#dad7c8':'#7b8785',14);
     gearStroke([[ankle[0]-12,ankle[1]+4],[foot[0]+18,foot[1]-9],[foot[0]+21,foot[1]-4],[foot[0]-18,foot[1]-2]],near?'#e9e5d7':'#8a9998',6);
     line(foot[0]-16,foot[1]+1,foot[0]+15,foot[1]+1,'#0c1215',5);
   }
   leg(crank+Math.PI,false);
   ctx.beginPath();ctx.moveTo(279,533);ctx.bezierCurveTo(306,508,330,468,375,452);ctx.quadraticCurveTo(399,446,423,478);
   ctx.lineTo(404,510);ctx.bezierCurveTo(365,505,337,557,306,576);ctx.quadraticCurveTo(285,573,279,533);ctx.closePath();
   ctx.fillStyle=gradient(279,460,433,557,[[0,'#515f60'],[.3,'#708b84'],[.69,'#3f625f'],[1,'#263d41']]);ctx.fill();
   ctx.strokeStyle='#829894';ctx.lineWidth=1.8;ctx.stroke();
   gearStroke([[286,537],[304,531],[323,534]],'#936851',3);gearStroke([[346,491],[368,470],[394,462]],'#94a6a0',3.5);
   ctx.save();ctx.clip();ctx.fillStyle=grain;ctx.fillRect(275,441,160,140);ctx.restore();
   line(...shoulder,429,510,'#547570',22);line(424,502,450,530,skin,15);line(450,530,...wrist,skin,13);
   line(...wrist,516,551,'#543825',12);line(506,548,515,548,'#d7a884',3);
   line(401,471,427,450,skin,19);
   ctx.beginPath();ctx.moveTo(422,418);ctx.quadraticCurveTo(457,401,473,426);ctx.lineTo(478,439);
   ctx.lineTo(488,448);ctx.lineTo(476,454);ctx.lineTo(475,469);ctx.quadraticCurveTo(449,479,429,454);ctx.closePath();
   ctx.fillStyle=skin;ctx.fill();
   ellipse(450,445,6,8,'#c48d6d','#9c6347',1);
   line(450,443,452,448,'#87583d',1.1);
   ctx.beginPath();ctx.moveTo(465,441);ctx.quadraticCurveTo(470,437,476,440);ctx.quadraticCurveTo(473,445,465,441);
   ctx.fillStyle='#e7d3bd';ctx.fill();ellipse(473,440.9,1.65,1.65,'#1d2527');
   line(466,437,474,437,'#49362d',1.35);line(470,459,476,458,'#88533d',1.1);
   ctx.beginPath();ctx.moveTo(415,431);ctx.bezierCurveTo(411,389,471,382,480,422);ctx.quadraticCurveTo(466,428,450,421);ctx.lineTo(430,434);ctx.closePath();
   ctx.fillStyle=gradient(422,391,477,429,[[0,'#586676'],[.42,'#a8bec1'],[1,'#56696d']]);ctx.fill();ctx.strokeStyle='#d0d7cf';ctx.lineWidth=1.5;ctx.stroke();
   for(let j=0;j<4;j++)line(426+j*10,419-j*4,437+j*10,409-j*2,'#344b54',4);
   gearStroke([[452,423],[454,454],[468,462]],'#30393c',2.5);
   leg(crank,true);
 }
 function gearBike(crank,ratio,person=true,mark=false){
   const x=160,y=800,X=555,cx=340,cy=747,r=122,phase=crank*ratio;
   shadow(x,y+r+5,164,13,.65);shadow(X,y+r+5,166,13,.65);
   gearWheel(x,y,r,phase);gearWheel(X,y,r,phase+.47);
   const seat=[291,573],front=[500,599],headp=[514,658],BB=[cx,cy],Ax=[x,y];
   for(const [a,b,w] of [[Ax,seat,11],[Ax,BB,10],[seat,BB,15],[seat,front,12],[headp,BB,19]])gearTube(...a,...b,w);
   gearTube(...front,...headp,16);gearTube(...headp,X,y,11);
   gearTube(...seat,282,544,9);line(257,546,317,544,'#161f22',11);line(258,542,312,541,'#8a9797',2.3);
   gearTube(...front,518,563,9);gearStroke([[518,564],[503,558],[525,556],[541,568],[541,594],[529,607],[515,606]],'#526667',8);
   gearStroke([[527,561],[543,566],[543,600],[530,607]],'#242a25',5);
   gearCog(x,y,ratio>2?16:32,.66,phase);gearCog(cx,cy,48,.66,crank);gearChain(x,y,cx,cy,ratio>2?10.56:21.12,31.68,crank);
   line(cx,cy,cx+Math.cos(crank)*45,cy+Math.sin(crank)*45,'#b2b3a8',6);
   if(person)gearPerson(crank,cx,cy);
   if(mark){
     const a=crank+Math.PI;
     ellipse(cx+Math.cos(a)*45,cy+Math.sin(a)*45,4,4,'#ffd19c');
   }
 }
 function gearRoad(t,phase){
   // The view rotates around the contact plane. Draw the entire world beyond all four edges.
   const sky=gradient(0,0,0,1280,[[0,'#080c12'],[.45,'#14212a'],[.72,'#13222a'],[1,'#090d12']]);
   ctx.fillStyle=sky;ctx.fillRect(-192,-128,W+384,H+256);
   ctx.fillStyle=radial(432,672,494,'rgba(116,144,147,.22)');ctx.fillRect(-192,260,W+384,800);
   const distance=phase*127;
   const bgShift=distance*.22,bgCell=Math.floor(bgShift/125),bgOffset=bgShift-bgCell*125;
   const roadShift=((distance%172)+172)%172;
   for(let row=-2;row<10;row++){
     const k=bgCell+row,x=row*125-bgOffset,w=64+hash(k+12)*54,h=82+hash(k+22)*154;
     rect(x,860-h,w,h,2,k%3?'#1b2a31':'#223039');
     line(x+2,861-h,x+w-2,861-h,'rgba(136,158,160,.13)',1);
     for(let j=0;j<10;j++)if(hash(j*2.11+k*41.6)>.60)rect(x+9+j%3*19,877-h+Math.floor(j/3)*24,9,5,1,'#685e4b');
   }
   line(-240,870,W+240,870,'#29363d',4);
   ctx.fillStyle=gradient(0,915,0,1300,[[0,'#3c494d'],[.24,'#263339'],[1,'#0b1116']]);
   ctx.fillRect(-500,923,1740,H+200-923);
   line(-500,925,1220,925,'#77878a',2);
   line(-500,929,1220,929,'rgba(111,135,139,.43)',.95);
   for(let k=-2;k<10;k++)line(k*172-roadShift,984,k*172+74-roadShift,984,'rgba(183,164,112,.52)',4);
   const texShift=((distance%1200)+1200)%1200;
   for(let k=0;k<125;k++){
     const X=(hash(k+125)*1200-texShift+1200)%1200-240,Y=928+hash(k+339)*250;
     line(X,Y,X+2+hash(k+27)*9,Y,'rgba(162,178,169,.11)',1.2);
   }
 }
 function gearRingAt(x,y,r,a,col){
   ctx.beginPath();ctx.arc(x,y,r,a-2.12,a+.08);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();
   gearStroke([[x+Math.cos(a-.14)*r,y+Math.sin(a-.14)*r],[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a+.17)*(r-9),y+Math.sin(a+.17)*(r-9)]],col,3);
 }
 function gearMacro(crank,rear,showLabels=true,wide=true){
   const x=192,y=677,X=517,Y=641,u=2.04;
   shadow(370,780,325,53,.58);
   for(const [x1,y1,x2,y2,w] of [[x,y,360,445,23],[x,y,X,Y,23],[X,Y,346,440,32],[X,Y,663,462,29]])gearTube(x1,y1,x2,y2,w);
   gearCog(x,y,rear,u,crank*48/rear,true);gearCog(X,Y,48,u,crank);
   gearChain(x,y,X,Y,rear*u,48*u,crank,true);
   line(X,Y,X+Math.cos(crank)*118,Y+Math.sin(crank)*118,'#aeb4aa',12);
   line(X,Y-2,X+Math.cos(crank)*118,Y+Math.sin(crank)*118-2,'#ddd0ae',3);
   const px=X+Math.cos(crank)*118,py=Y+Math.sin(crank)*118;
   rect(px-24,py-4,48,10,4,'#797f79');
   if(showLabels){
     annotation('REAR '+rear+' TEETH',x-17,y+rear*u*.85,83,804);
     annotation('FRONT 48 TEETH',X,Y+48*u*.94,577,824,{align:'right'});
   }
 }
 function gearProof(u,mode){
   if(mode==='distance'){
     // One actual wheel on a single test lane, not two layouts. Centre travel = radius × angle.
     const r=54,start=106,y=721,floor=y+r+5,turns=1.5,angle=u*tau*turns;
     const x=start+r*angle;
     ctx.fillStyle=radial(347,floor,485,'rgba(84,130,141,.18)');
     ctx.fillRect(0,390,W,560);
     ctx.fillStyle=gradient(0,floor,0,1030,[[0,'#35474d'],[.67,'#1d2e37'],[1,'rgba(16,23,29,0)']]);
     ctx.fillRect(0,floor,W,1030-floor);
     line(0,floor,720,floor,'#6c878d',2.2);
     const marks=[0,.5,1,1.5];
     for(const m of marks){
       const X=start+r*tau*m;
       line(X,floor+5,X,floor+22,'#82959a',2.5);
       line(X,floor+22,X+31,floor+67,'rgba(96,121,126,.48)',2.3);
       label(m.toFixed(m%1?1:0),X+8,floor+89,{size:18,align:'center',color:'#b5bebb'});
     }
     line(start-17,floor+40,start+22,floor+40,'#c0ae75',3.4);
     label('START',start-1,floor+70,{size:13,align:'center',color:'#d8c58d'});
     shadow(x,floor+1,64,11,.64);
     gearWheel(x,y,r,angle,true);
     const stripe=angle+.62;
     ellipse(x+Math.cos(stripe)*(r-5),y+Math.sin(stripe)*(r-5),3.7,3.7,'#e0b77b');
     if(u>.28)annotation('ONE CRANK TURN',x,y,416,595,{align:'right'});
     label(u>.97?'1½ WHEEL TURNS':'LOW GEAR · ONE PEDAL TURN',360,973,{size:22,align:'center',color:'#dbb581'});
     return;
   }
   // Rear sprocket and chain stay physically connected while the contact moment arm is exposed.
   const crank=u*.86,x=192,y=677,X=517,Y=641,r=32*2.04,R=48*2.04;
   gearMacro(crank,32,false);
   const a=Math.atan2(Y-y,X-x)-Math.acos((r-R)/Math.hypot(X-x,Y-y));
   const tx=x+r*Math.cos(a),ty=y+r*Math.sin(a),ux=X+R*Math.cos(a),uy=Y+R*Math.sin(a);
   const k=ease(.05,.31,u),h=ease(.34,.81,u);
   if(k>.02){
     line(tx,ty,lerp(tx,ux,k),lerp(ty,uy,k),'#ffd199',3.6);
     const sx=lerp(tx,ux,.63*k),sy=lerp(ty,uy,.63*k),theta=Math.atan2(uy-ty,ux-tx);
     gearStroke([[sx-15*Math.cos(theta-.5),sy-15*Math.sin(theta-.5)],[sx,sy],[sx-15*Math.cos(theta+.5),sy-15*Math.sin(theta+.5)]],'#ffd6a0',3.3);
   }
   if(h>.02){
     line(x,y,lerp(x,tx,h),lerp(y,ty,h),'#eab77c',3.1);
     ellipse(tx,ty,3.8,3.8,'#ffe1a1');
     annotation('LONGER LEVER ARM',lerp(x,tx,.55),lerp(y,ty,.55),78,794);
   }
   if(u>.60) annotation('SAME CHAIN PULL',lerp(tx,ux,.66),lerp(ty,uy,.66),503,453,{align:'right'});
   label('Rear axle shown · ideal drivetrain',360,952,{size:16,align:'center',color:'#9caaa8'});
 }
 function gearSequence(b,p,t){
   const mode=b.id;
   if(mode==='gear-roll'||mode==='gear-climb'||mode==='gear-return'){
     const returnShot=mode==='gear-return', uphill=mode!=='gear-roll';
     const crank=(uphill?6.6:7.5)*t, ratio=uphill?1.5:3;
     const tilt=uphill?-.075:0;
     ctx.fillStyle='#080d12';ctx.fillRect(0,0,720,1280);
     ctx.save();ctx.translate(360,918);ctx.rotate(tilt);ctx.translate(-360,-918);
     gearRoad(t,crank*ratio);
     const intro=mode==='gear-roll'?lerp(1.43,.91,ease(.02,.42,p)):lerp(.96,1.02,ease(.24,1,p));
     const x=mode==='gear-roll'?lerp(-114,0,ease(.01,.46,p)):returnShot?lerp(-41,52,ease(.04,1,p)):0;
     camera(intro,x,287*(1-intro),()=>gearBike(crank,ratio,true,uphill));
     ctx.restore();
     edgeTone('cool');
     if(mode==='gear-climb'&&p>.48){
       const hx=(160-360)*intro+x,hy=(800-640)*intro+640+287*(1-intro)-918;
       const gx=360+hx*Math.cos(tilt)-hy*Math.sin(tilt),gy=918+hx*Math.sin(tilt)+hy*Math.cos(tilt);
       annotation('LOWER GEAR',gx,gy,106,597);
     }
   }else{
     backdrop('cool',t);
     if(mode==='gear-chain'){
       const r=16+16*ease(.22,.46,p),crank=.35*t;
       const rear=r>=24?32:16;
       camera(lerp(1.17,1,ease(.02,.38,p)),0,0,()=>gearMacro(crank,rear,p>.17));
     }else if(mode==='gear-turn'){
       const u=ease(.06,.89,p),crank=u*tau;
       gearMacro(crank,32,p>.65);
       gearRingAt(517,641,142,crank,'#e1c096');
       gearRingAt(192,677,99,crank*1.5,'#dca66d');
       label('1 crank turn',550,954,{align:'center',size:23,color:'#ded4bc'});
       label('1½ wheel turns',162,954,{align:'center',size:23,color:'#ded4bc'});
     }else if(mode==='gear-distance'||mode==='gear-torque'){
       gearProof(ease(.12,.77,p),mode==='gear-distance'?'distance':'torque');
     }
     edgeTone('cool');
   }
   head(b.lead,b.focus,p,false,true);
 }


 function heatRayStudy(mode,p){
   const reflected=mode==='mirror';
   // Tight crop of the coating and opposing metal surface, composed as material,
   // not a panel. The path meets the coating before the return is drawn.
   backdrop('cool',0);
   ctx.fillStyle=radial(350,655,349,'rgba(129,100,76,.21)');ctx.fillRect(0,300,W,744);
   polyCast([[104,537],[193,495],[203,798],[119,833]],gradient(101,529,221,788,[[0,'#c58f66'],[.20,'#a7795a'],[.41,'#75584c'],[.76,'#3a3c3c'],[1,'#18282e']]),'#ae8c73',1.5);
   polyCast([[193,495],[209,504],[224,791],[203,798]],gradient(193,495,229,791,[[0,'#ffe5b7'],[.5,'#d19a72'],[1,'#744d3b']]),'#b48262',1.4);
   polyCast([[539,496],[608,527],[603,827],[522,799]],gradient(532,488,620,837,[[0,'#72898b'],[.34,'#3c5157'],[.58,'#9badab'],[1,'#32414a']]),'#87958b',1.5);
   polyCast([[521,501],[539,496],[522,799],[504,804]],gradient(515,492,534,804,[[0,'#edf3e8'],[.23,'#9eb9b9'],[.58,'#cdded5'],[1,'#546c70']]),'#b8c8bd',1.3);
   for(let i=0;i<81;i++){
     const y=522+hash(i+61)*271, l=hash(i+31);
     line(118+l*59,y,140+l*57,y-3,'rgba(255,206,145,.15)',.58);
     line(545+l*31,y,553+l*45,y+5,'rgba(197,220,219,.18)',.68);
   }
   const mark=[530,652],from=[211,556],back=[224,747];
   const t=p*currentBeatSeconds, q=ease(.14,.87,t),r=ease(.87,1.67,t);
   const arm=(A,B,extent,color,stroke)=>{
     if(extent<=0)return;
     ctx.beginPath();
     for(let i=0;i<=66;i++){
       const a=i*extent/66,x=lerp(A[0],B[0],a),y=lerp(A[1],B[1],a)+Math.sin(a*tau*6-t*10)*5.6*Math.sin(Math.PI*a);
       i?ctx.lineTo(x,y):ctx.moveTo(x,y);
     }
     ctx.strokeStyle=color;ctx.lineWidth=stroke;ctx.stroke();
     const X=lerp(A[0],B[0],extent),Y=lerp(A[1],B[1],extent);
     ellipse(X,Y,15,15,radial(X,Y,15,reflected?'rgba(235,185,111,.23)':'rgba(198,173,113,.21)'));
   };
   arm(from,mark,q,'#e3aa77',2.65);
   if(reflected)arm(mark,back,r,'#e4cda2',2.44);
   if(t>.78){
     const f=1-ease(.86,1.23,t);ellipse(...mark,29,29,radial(...mark,29,'rgba(254,232,176,'+(.56*f)+')'));
     ellipse(...mark,2.9,2.9,'#e2d7b7');
     annotation(reflected?'POLISHED COATING':'OUTER WALL',532,649,624,435,{align:'right'});
   }
   if(reflected&&t>1.26)label('REFLECTED BACK',345,830,{align:'center',size:20,color:'#e5c89a'});

 }
 function physicalDoorSection(p,closed){
   const t=p*currentBeatSeconds;
   backdrop('cool',0);
   ctx.fillStyle=radial(352,720,403,'rgba(107,123,111,.21)');ctx.fillRect(0,259,W,795);
   // A continuous slab, threshold and support structure. Seal stays attached to
   // its channel and compresses as the slab lowers into contact.
   const land=closed?ease(.28,.68,t):0;
   const y=538+44*land;
   const floor=753,sealY=y+69;
   shadow(361,843,283,35,.60);
   polyCast([[120,753],[188,714],[583,714],[623,750],[590,844],[138,844]],gradient(0,712,0,846,[[0,'#97a59b'],[.23,'#5d6c66'],[.62,'#3f4c48'],[1,'#242f2e']]),'#7a887c',1.7);
   polyCast([[139,772],[618,767],[585,845],[139,845]],gradient(0,769,0,845,[[0,'#536660'],[.6,'#344342'],[1,'#263436']]),'#566963',1.8);
   for(let i=0;i<9;i++)line(156+i*49,776,151+i*51,834,'rgba(155,177,162,.17)',.9);
   polyCast([[181,y-175],[501,y-175],[539,y-151],[538,y+66],[499,y+79],[180,y+80]],gradient(174,y-160,548,y+85,[[0,'#8e7151'],[.41,'#625548'],[1,'#3e3a32']]),'#967f61',1.8);
   polyCast([[501,y-175],[539,y-151],[538,y+66],[499,y+79]],gradient(501,y-170,541,y+65,[[0,'#3e4339'],[.6,'#686255'],[1,'#262c29']]),'#887566',1.15);
   for(let j=0;j<86;j++){
     const X=184+hash(j+16)*311,v=hash(j+88)*244+ y-168;
     line(X,v,X+hash(j+118)*13,v+11+hash(j+62)*16,j%3?'rgba(198,160,112,.15)':'rgba(29,30,26,.24)',.68);
   }
   line(180,y+70,499,y+72,'#a89876',2);
   if(closed){
     rect(229,sealY-10,232,17,4,'#242d2b');
     const sy=sealY+3,base=lerp(sy+77,718,land);
     ctx.beginPath();ctx.moveTo(236,sy);
     ctx.bezierCurveTo(231,base,268,base+4,288,base);ctx.lineTo(429,base);
     ctx.quadraticCurveTo(455,base-4,451,sy);ctx.closePath();
     ctx.fillStyle=gradient(234,sy,456,base,[[0,'#608674'],[.35,'#405e54'],[.83,'#263932'],[1,'#142b29']]);ctx.fill();
     ctx.strokeStyle='#8caa99';ctx.lineWidth=1.8;ctx.stroke();
     if(land>.82)line(272,717,432,717,'#b7c4a4',1.9);
   }
   const amp=(1-land)**1.9;
   if(amp>.016){
     for(let i=0;i<5;i++){
       const f=(t*1.17+i*.177)%1,x=lerp(150,581,f),Y=690+(i%3)*8;
       const opacity=amp*(.20+.59*Math.sin(Math.PI*f));
       ctx.strokeStyle='rgba(138,195,199,'+opacity+')';ctx.lineWidth=1.8;
       ctx.beginPath();ctx.moveTo(x-29,Y+3);ctx.quadraticCurveTo(x-16,Y-3,x,Y);ctx.stroke();
       ellipse(x,Y,2,2,'rgba(183,222,219,'+opacity+')');
     }
   }
   if(t>.29)annotation(closed?'SEAL CONTACT':'OPEN AIR PATH',closed?428:458,closed?715:694,642,643,{align:'right'});
   label('Door and threshold · enlarged',133,901,{size:15,color:'#afbdb4'});
 }
 function packLeverPhysical(p,proof){
   backdrop('cool',0);worktop(920);
   const t=p*currentBeatSeconds, shift=ease(.31,.90,t);
   const pivot=[514,591],dist=proof?lerp(136,272,shift):lerp(142,257,shift),cx=pivot[0]-dist;
   shadow(421,922,209,39,.66);
   polyCast([[489,570],[538,570],[555,889],[483,894]],gradient(485,553,557,906,[[0,'#8b9a8a'],[.3,'#626f60'],[.67,'#283e39'],[1,'#22302c']]),'#829889',1.4);
   rect(454,887,130,24,4,'#4c6154');line(459,891,580,891,'#a2ad89',1.15);
   rect(187,576,333,27,5,gradient(0,574,0,606,[[0,'#b9a478'],[.24,'#977d58'],[.66,'#6f6049'],[1,'#443732']]));
   line(197,581,511,581,'#d2ba8a',1.7);
   for(let mark=200;mark<=505;mark+=17){
     line(mark,582,mark,590+(mark%3?0:5),'#494335',.8);
   }
   if(proof){
     for(const [step,value] of [[0,'0'],[136,'20 cm'],[272,'40 cm']]){
       const X=pivot[0]-step;
       line(X,573,X,582,'#ead9af',1.9);label(value,X,554,{align:'center',size:14,color:'#d5caab'});
     }
   }
   ellipse(...pivot,16,16,'#82948b','#c5cbb4',1.55);ellipse(...pivot,5,5,'#38473f');
   rect(cx-17,572,34,35,4,metalGradient(cx-18,cx+18));line(cx,605,cx,661,'#a3967d',3.4);
   ellipse(cx,655,8,8,null,'#bfb49d',2.6);
   travelPack(cx,734,1.04);
   const f=ease(.92,1.31,t)* (proof?1:.88);
   if(f>.004){
     const Y=851,X0=pivot[0]-136,X1=lerp(X0,cx,.35+.65*f);
     line(X1,Y,pivot[0],Y,'#a9ccbf',1.9);line(pivot[0],Y-8,pivot[0],Y+8,'#a9ccbf',1.9);
     line(X1,Y-8,X1,Y+8,'#a9ccbf',1.9);
     label(proof?'TWICE THE DISTANCE':'DISTANCE FROM PIVOT',(X1+pivot[0])/2,Y+22,{align:'center',size:17,color:'#c5d7ca'});
   }
   if(t>.70)annotation('PIVOT',...pivot,641,501,{align:'right'});
   if(t>.34)annotation('SAME BAG',cx-29,750,131,663);
 }
 function markedBeltProof(p){
   backdrop('cool',0);
   const t=p*currentBeatSeconds,q=ease(.04,1.58,t),R=66,x=499,Y=646,l=130;
   const dist=q*((x-l)+Math.PI*R+128-153);
   polyCast([[101,509],[581,509],[619,820],[82,836]],gradient(90,515,611,831,[[0,'#4b6062'],[.36,'#28393e'],[.78,'#384a4c'],[1,'#213233']]),'#6e8582',1.55);
   polyCast([[112,549],[554,549],[581,779],[102,789]],'#0f1d24','#3f5557',2);
   shadow(366,852,253,37,.63);
   for(const [X,B] of [[109,544],[577,542],[581,788],[107,812]]){
     ellipse(X,B,5,5,'#8ea49c','#435956',1.4);line(X-2,B+1,X+2,B-1,'#2b453d',1.1);
   }
   for(const X of [l,x]){
     ellipse(X,Y,R,R,radial(X-17,Y-19,R+19,'#82918e','#3b4e52'),'#859893',1.8);
     ctx.save();ctx.translate(X,Y);ctx.rotate(dist/R);
     for(let j=0;j<7;j++){const ph=j*tau/7;line(0,0,(R-8)*Math.cos(ph),(R-8)*Math.sin(ph),'#31464b',3.55);}
     ellipse(0,0,14,14,'#8b9d92','#566861',1.2);ctx.restore();
   }
   ctx.beginPath();ctx.moveTo(l,Y-R);ctx.lineTo(x,Y-R);ctx.arc(x,Y,R,-Math.PI/2,Math.PI/2);ctx.lineTo(l,Y+R);ctx.arc(l,Y,R,Math.PI/2,Math.PI*1.5);
   ctx.strokeStyle='#758f8b';ctx.lineWidth=14;ctx.stroke();ctx.strokeStyle='#263d45';ctx.lineWidth=9;ctx.stroke();
   const run=x-l, start=153;
   function beltPoint(d){
     const per=2*run+tau*R,v=((d%per)+per)%per;
     if(v<run)return [l+v,Y-R,0];
     if(v<run+Math.PI*R){const z=(v-run)/R-Math.PI/2;return [x+R*Math.cos(z),Y+R*Math.sin(z),z+Math.PI/2];}
     if(v<2*run+Math.PI*R)return [x-(v-run-Math.PI*R),Y+R,Math.PI];
     const z=(v-2*run-Math.PI*R)/R+Math.PI/2;
     return [l+R*Math.cos(z),Y+R*Math.sin(z),z+Math.PI/2];
   }
   for(let i=0;i<49;i++){
     const [X,B,z]=beltPoint(i*25+dist);ctx.save();ctx.translate(X,B);ctx.rotate(z);
     line(0,-4.5,0,4.5,'rgba(137,166,161,.32)',.95);ctx.restore();
   }
   const [X,B,z]=beltPoint(start+dist);
   ctx.save();ctx.translate(X,B);ctx.rotate(z);
   rect(-12,-5,24,10,2,'#ebbc75');line(-8,-1,8,-1,'#ab7541',1.1);ctx.restore();
   if(t>.33){
     const top=B<Y;
     annotation(top?'FOLLOW THE TAPE':'SAME TAPE, BELOW',X,B,620,top?450:884,{align:'right'});
   }
 }

 function drawFrame(raw){
   const frame=clamp(Math.floor(raw*30/fps),0,variant.settings.durationInFrames-1);
   const b=variant.frames.find(s=>frame<s.stop)??variant.frames.at(-1),p=(frame-b.start)/(b.stop-b.start-1), t=frame/30;
   currentBeatSeconds=b.frames/30;
   ctx.reset(); ctx.setTransform(width/W,0,0,height/H,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.lineCap='round';ctx.lineJoin='round';
   if(study==='zipper'){zipperSequence(b,p,t);return;}
   if(study==='coin'){coinSequence(b,p,t);return;}
   if(study==='draft'){draftSequence(b,p,t);return;}
   if(study==='echo'){echoSequence(b,p,t);return;}
   if(study==='bag'){bagSequence(b,p,t);return;}
   if(study==='pendulum'){pendulumSequence(b,p,t);return;}
   if(study==='shadow'){shadowSequence(b,p,t);return;}
   if(study==='belt'){beltSequence(b,p,t);return;}
   if(study==='sink'){sinkSequence(b,p,t);return;}
   if(study==='lens'){lensSequence(b,p,t);return;}
   if(study==='buzz'){buzzSequence(b,p,t);return;}
   if(study==='gear'){gearSequence(b,p,t);return;}
   const kind=['explode','proof','compare'].includes(b.id)?'paper':['window','pour','lid','seal','clock','return'].includes(b.id)?'warm':'cool';
   backdrop(kind,t);
   switch(b.id){
   case 'window':
     camera(lerp(1,1.12,ease(0,1,p)),lerp(0,-18,p),0,()=>{
       windowSet(-6,-5,t);worktop(873,-8);
       shadow(493,905,129,40);shadow(233,902,94,23);
       flaskBody(487,896,1.02);mug(233,901,1.05,{glass:true,fill:.76,steamLevel:1-.63*p,time:t});
     });break;
   case 'pour': {
     camera(1.04+.13*ease(.10,.86,p),lerp(54,-24,ease(.04,.76,p)),-32,()=>{worktop(837,-125);shadow(252,852,117,30);shadow(519,850,83,31);
       mug(248,855,1.31,{fill:lerp(.12,.87,ease(.16,.79,p)),steamLevel:.42,time:t});
       flaskBody(518,851,.80,{cap:0,open:9,hot:1});
       // Match-cut the same pitcher across the two receiving vessels.
       const second=p>=.53, q=second?(p-.53)/.47:p/.53;
       const a=ease(.03,.26,q)*(1-ease(.80,.99,q));const dx=20*(1-a),cx=second?518:248;
       const top=second?586:671;
       pitcher(cx+dx,top-104-46*(1-a),1.06,-.14-.13*a);
       stream(cx+dx+6,top-124-46*(1-a),cx,top,t,a);
       steam(cx,top-2,.4*a,t);
     });break;}
   case 'lid': {
     const a=ease(.09,.74,p);
     camera(1.16+.10*p,12,69,()=>{worktop(952,-80);shadow(361,944,145,40);
       flaskBody(356,925,1.48,{open:104*(1-a),stride:76*(1-a),rotation:-.035+Math.sin(a*13)*.027});
       if(p>.73)annotation('GASKET',443,444,534,401);
     });break;}
   case 'section': {
     const u=ease(.03,.82,p);
     camera(1+.18*u,0,22,()=>{
       shadow(360,1007,184,26,.65);
       vesselSection(360,962,1.56,{heat:.66,cap:1});
       if(p<.87){
         ctx.save();ctx.beginPath();ctx.rect(0,286,720*(1-u),810);ctx.clip();
         ctx.fillStyle=gradient(0,0,0,1080,[[0,'#111b24'],[1,'#101820']]);ctx.fillRect(0,289,720,779);
         flaskBody(360,962,1.56);ctx.restore();
         if(p>.08)line(720*(1-u),392,720*(1-u),982,'rgba(190,214,222,.47)',1);
       }
     });break;}
   case 'explode': {
     const opening=ease(.06,.65,p);const s=1.31;
     camera(.96+.06*p,0,20,()=>{shadow(360,948,258,53,.48);vesselSection(360,940,s,{spread:opening*70,heat:.53,light:true});
       if(p>.36){annotation('INNER VESSEL',267,639,235,485,{light:true,align:'right'});
         annotation('OUTER SHELL',584,720,624,827,{light:true,align:'right'});}
     });break;}
   case 'air':case 'vacuum':
     camera(1+.07*ease(.2,1,p),0,5,()=>gapStage({mode:b.id,t:p}));break;
   case 'edge': {
     camera(1.16+.12*p,0,104,()=>{vesselSection(358,1071,1.79,{heat:.6});
       const u=ease(.15,.74,p);const fx=465+u*44,Y=500+u*(-36);
       for(let j=1;j<=11;j++)line(465+(j-1)*u*44/11,500-(j-1)*u*36/11,465+j*u*44/11,500-j*u*36/11,'rgba(255,172,89,.65)',2.3);
       ellipse(fx,Y,14,14,radial(fx,Y,14,'rgba(255,178,90,.77)'));
       if(p>.32)annotation('JOIN AT RIM',488,482,607,424,{align:'right'});
     });break;}
   case 'mirror': heatRayStudy('mirror',p); break;
   case 'waves':
     camera(1.03+.07*ease(.1,.8,p),0,4,()=>gapStage({mode:b.id,t:p}));
     break;
   case 'seal':{
     const pos=ease(.10,.70,p), X=360,Y=949;
     worktop(944,-110);shadow(X,Y+18,211,31);
     vesselSection(X,Y,1.56,{cap:0,heat:.87});
     steam(360,443,(1-pos)*1.65,t);
     const cY=lerp(365,427,pos);rect(226,cY,268,65,12,metalGradient(221,501));
     for(let i=0;i<33;i++)line(236+i*7.65,cY+11,236+i*7.65,cY+54,'rgba(37,47,51,.58)',1.2);
     rect(238,cY+60,245,11,4,'#514139');line(240,cY+62,476,cY+62,'#b78757',1.6);
     if(p>.55)annotation('COMPRESSED SEAL',477,cY+65,601,540,{align:'right'});
     break;}
   case 'clock':
     camera(1.27-.32*ease(.08,.83,p),lerp(12,0,p),lerp(13,-7,p),()=>{windowSet(-18,-18,t);worktop(879,-110);shadow(366,908,269,50);
       flaskBody(548,890,.70);mug(170,888,.78,{glass:true,fill:.76,steamLevel:1-.8*p,time:t});analogClock(361,751,.81,p);
     });break;
   case 'compare':{
     const u=ease(.14,.8,p);shadow(197,875,128,27,.56);shadow(517,892,115,28,.49);
     mug(197,858,1.37,{glass:true,fill:.78});vesselSection(514,884,1.05,{heat:.89,cap:1,light:true});
     thermometer(112,491,.93-.66*u,'#a45632');thermometer(641,491,.93-.20*u,'#a45632');
     label('OPEN CUP',197,955,{size:17,align:'center',color:'#b9c9ca'});label('VACUUM FLASK',515,955,{size:17,align:'center',color:'#b9c9ca'});
     label('Illustrative comparison',360,999,{size:15,align:'center',color:'#aeb9b1',weight:500});break;}
   case 'proof':
     camera(1+.05*p,0,-7,()=>paperChart(p));break;
   case 'return':{
     const a=ease(.04,.46,p),b=ease(.37,.55,p)*(1-ease(.79,.94,p));
     windowSet(16,-44,t);worktop(879,65);shadow(436,908,187,38);
     const fill=.28+.60*ease(.39,.86,p);
     mug(427,894,1.27,{fill,time:t,steamLevel:.12+.88*ease(.44,.86,p)});
     const tx=lerp(192,205,a),ty=lerp(921,530,a);
     const ang=lerp(.04,1.83,a);
     grip(tx,ty,ang,false);
     flaskBody(tx,ty,.98,{open:13,cap:0,rotation:ang,hot:1});
     grip(tx,ty,ang,true);
     const sx=tx+325*.98*Math.sin(lerp(.04,1.83,a)),sy=ty-325*.98*Math.cos(lerp(.04,1.83,a));
     const surface=894+1.27*lerp(-13,-120,fill);
     stream(sx+3,sy+14,426,surface,t,b);
     break;}
   }
   edgeTone(kind);
   ctx.save();ctx.globalAlpha=.10;ctx.fillStyle=grain;ctx.fillRect(0,0,W,H);ctx.restore();
   head(b.lead,b.focus,p,kind==='paper',['window','section','air','vacuum','mirror','compare','return'].includes(b.id));
   if(captions && ['air','vacuum','edge','waves','mirror'].includes(b.id)) label('Magnified illustration',65,1040,{size:14,color:'#aebabe',weight:500});
 }
 return {drawFrame};
}


