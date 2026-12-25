import {createFilesScene} from './files.mjs';
import {createGreenwichScene} from './greenwich.mjs';
import {createPeopleScene} from './people.mjs';
import {voxCollage, voxCyanotype, voxFunicular} from './timing.mjs';

export {voxCollage, voxCyanotype, voxFunicular, voxFiles, voxGreenwich, voxPeople} from './timing.mjs';

export function createVoxScene(canvas, settings) {
  const create = {collage:createCollageScene, cyanotype:createCollageScene, funicular:createCollageScene, files:createFilesScene, greenwich:createGreenwichScene, people:createPeopleScene}[settings.study] ?? createFilesScene;
  return create(canvas, settings);
}

// Original cut-paper artwork. Frame and all registered layers are deterministic.

const W=540,H=960, ink='#242521', cream='#f3e8ce', red='#a92330', navy='#13283b';
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function seeded(s){return ()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296);}
export function createCollageScene(canvas, settings){
 const c=canvas.getContext('2d');
 const paths=new Map();
 const path=s=>{if(!paths.has(s))paths.set(s,new Path2D(s));return paths.get(s)};
 const fill=(s,clr)=>{c.fillStyle=clr;c.fill(path(s));};
 const stroke=(s,clr,w=1)=>{c.strokeStyle=clr;c.lineWidth=w;c.stroke(path(s));};
 const rect=(x,y,w,h,clr)=>{c.fillStyle=clr;c.fillRect(x,y,w,h);};
 const circle=(x,y,r,clr)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=clr;c.fill();};
 const layer=(x,y,k,a,fn)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore();};
 const gradient=(y0,y1,top,bottom)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,top);g.addColorStop(1,bottom);return g;};
 function texture(x,y,w,h,seed,n,alpha=.12){
  const r=seeded(seed); c.save();c.globalAlpha=alpha;
  for(let i=0;i<n;i++){const px=x+w*r(),py=y+h*r(),size=.45+1.8*r();rect(px,py,size,size*.7,i%3?'#271f14':'#fff7db');}
  c.restore();
 }
 function type(s,x,y,max,size,clr,kind='sans',align='left'){
  c.save();c.fillStyle=clr;c.textAlign=align;c.textBaseline='alphabetic';
  c.font=(kind==='stamp'?'900 ':'700 ')+size+'px '+(kind==='serif'?'Georgia,serif':kind==='stamp'?'Impact,"Arial Narrow",sans-serif':'Arial,sans-serif');
  c.fillText(s,x,y,max);c.restore();
 }
 function paper(s,color,seed=2){
  c.save();c.shadowColor='#0d141599';c.shadowBlur=18;c.shadowOffsetX=4;c.shadowOffsetY=8;fill(s,color);c.restore();
  c.save();c.clip(path(s));texture(-280,-210,1100,1320,seed,2100,.24);c.restore();
 }
 const rock='M -54 811 L -15 756 43 712 77 703 125 645 154 609 187 603 207 568 265 561 285 548 324 558 372 538 420 572 452 576 484 616 551 640 612 716 610 1020 -54 1010 Z';
 const tower='M 229 567 L 240 368 233 361 234 347 248 338 247 300 232 303 232 292 261 264 267 264 270 255 276 255 278 265 315 295 315 304 300 301 301 340 313 349 312 363 301 371 318 568 Z';
 const tagShape='M -113 -18 -74 -19 -34 -21 55 -19 109 -20 116 -14 111 18 73 21 -21 18 -85 22 -116 16 Z';
 function tag(s,x,y,ang,bg=cream,fg=ink){
  layer(x,y,1,ang,()=>{paper(tagShape,bg,38);type(s,0,7,202,22,fg,'serif','center');});
 }
 const clouds=[
  'M -12 141 Q 1 111 34 116 Q 45 87 70 98 Q 86 71 118 87 Q 137 92 150 110 Q 192 96 207 124 Q 240 123 250 143 Q 194 157 123 151 Q 32 161 -12 141 Z',
  'M 241 145 Q 270 130 290 139 Q 303 112 337 122 Q 353 93 379 110 Q 405 99 420 129 Q 479 111 487 137 Q 515 137 536 160 L 427 171 295 165 Z'
 ];
 function cloud(s,x,y,k,seed){
  layer(x,y,k,-.025,()=>{paper(s,'#e0d9c5',seed);c.save();c.clip(path(s));const r=seeded(seed);
  for(let i=0;i<120;i++){const a=540*r()-18,b=80+105*r();c.fillStyle=i%3?'#687b8280':'#fff5d4c9';c.fillRect(a,b,4+26*r(),.5+1.8*r());}c.restore();});
 }
 function ocean(y,t,dark){
  rect(0,y,W,H-y,gradient(y,H,dark?'#314863':'#6a9296',dark?'#101c30':'#213e4c'));
  const r=seeded(118);
  for(let i=0;i<425;i++){const base=r(), q=base*base, py=y+q*(H-y);
   const x=(r()*W+11*t*(.25+q))%(W+65)-35, w=(4+r()*30)*(.34+1.1*q);
   c.strokeStyle=i%4===0?'#131d2ca8':i%7===0?'#f3e5ce9c':'#b6ccd05e';
   c.lineWidth=.55+q*1.4;c.beginPath();c.moveTo(x,py);c.quadraticCurveTo(x+w*.58,py-2*w/22,x+w,py-1);c.stroke();
  }
 }
 function lighthouse(){
  paper(tower,'#f0ddb6',12);c.save();c.clip(path(tower));
  rect(275,311,49,275,'#aa9676');rect(242,311,25,280,'#e1cba1');
  const r=seeded(114);
  for(let y=370,row=0;y<570;y+=9,row++){
   stroke('M 232 '+y+' Q 272 '+(y+5)+' 320 '+y,'#675d52a1',1.2);
   for(let j=0;j<7;j++){const x=234+j*12+(row%2)*6;stroke('M '+x+' '+y+' v 8','#75614b69');}
  }
  for(let i=0;i<310;i++){const x=230+87*r(),y=283+289*r();rect(x,y,1+5*r(),.6,i%3?'#574b405c':'#ffffff82');}
  fill('M 226 297 L 268 265 279 265 318 296 L 318 303 226 302 Z','#8b2e35');
  for(let i=0;i<8;i++)stroke('M 273 267 L '+(239+i*10)+' 298','#49282b',.9);
  rect(247,302,54,39,'#282e36');rect(252,306,44,31,'#dfb65d');
  rect(255,309,12,26,'#f9e9a4');rect(274,308,2,30,'#342d28');rect(287,307,2,32,'#342d28');
  rect(232,345,82,15,'#54463c');stroke('M 230 343 H 315 M 231 356 H 315','#e4d2a5',2);
  for(let i=0;i<10;i++)stroke('M '+(235+i*8)+' 343 v 13','#282c29',1.3);
  fill('M 261 567 V 532 Q 279 513 290 534 V 567 Z','#483c33');stroke('M 267 569 V 534 Q 278 524 285 534 V 569','#ae946b',1.4);
  for(const [x,y] of [[274,398],[260,454],[278,482]]){
   fill('M '+x+' '+y+' h 11 v 21 h -11 Z','#393633');stroke('M '+(x+5)+' '+y+' v 21','#cdb285',1.5);
  }c.restore();
  stroke(tower,'#f9edcf',3.5);
 }
 function cliff(){
  paper(rock,'#877a70',78);c.save();c.clip(path(rock));
  fill('M -10 780 78 688 118 725 154 610 189 641 207 571 263 558 286 592 329 562 372 538 409 576 477 599 550 644 600 563 606 640 491 646 449 623 405 611 370 585 311 611 263 621 233 653 184 669 132 766 66 767 Z','#b5ad8f');
  const r=seeded(300);
  for(let i=0;i<480;i++){
   const x=r()*625-35,y=535+r()*480,a=14+49*r();c.strokeStyle=['#453e3fcc','#5c5652b8','#c9bca2ac','#252d337e'][i%4];
   c.lineWidth=.45+2.15*r();c.beginPath();c.moveTo(x,y);c.lineTo(x-a*.35,y+a*.38);c.lineTo(x-a,y+a*.57);c.stroke();
  }
  c.restore();stroke(rock,'#e5d9bd',3);
 }
 function heroTitle(s,x,y,t,size=116,max=470){
  c.save();c.beginPath();c.rect(x-7,y-size-9,max+14,ease(t/.55)*(size+21));c.clip();
  type(s,x,y,max,size,red,'stamp');c.restore();
 }
 function beam(x,y,t){
  const reach=750, a=-.19+Math.sin(t*1.8)*.36;
  layer(x,y,1,a,()=>{
   const g=c.createLinearGradient(0,0,reach,0);
   g.addColorStop(0,'#fff7cfe0');g.addColorStop(.44,'#fff2b44a');g.addColorStop(1,'#fff0b100');
   fill('M 0 -9 L 750 -116 L 750 94 L 0 9 Z',g);
   stroke('M 8 -7 L 330 -48','#fff4c349',1.2);
  });
 }
 function coast(t){
  rect(0,0,W,H,gradient(0,640,'#123050','#a6b5aa'));texture(0,0,W,520,19,1800,.32);
  layer(388,214,1,0,()=>{circle(0,0,29,'#e1c99c');circle(-6,-9,25,'#eedec4');});
  cloud(clouds[0],-23+15*t,76,1.23,11);cloud(clouds[1],-25-9*t,200,1.13,23);
  layer(-32-8*t,0,1.1,0,()=>{
   fill('M -25 526 L 59 443 77 455 112 403 163 467 191 450 235 486 292 479 348 508 403 479 456 470 540 530 Z','#627f87');
   fill('M -25 527 L 112 403 105 450 122 471 108 492 151 514 Z','#92aaa8');
   const r=seeded(74);c.save();c.clip(path('M -25 526 L 59 443 77 455 112 403 163 467 191 450 235 486 292 479 348 508 403 479 456 470 540 530 Z'));
   for(let i=0;i<118;i++){const x=r()*550,y=402+r()*137;stroke('M '+x+' '+y+' l -14 12','#2e47544e',.9);}c.restore();
  });
  ocean(525,t,false);
  layer(19,75,.92+ease(t/3.4)*.055,-.06,()=>{cliff();beam(276,317,t);lighthouse();});
  for(let n=0;n<9;n++){const y=718+n*11;stroke('M -12 '+y+' q 31 -8 57 -2','#c4d4c669',1.2);}
  if(t>.18)heroTitle('LIGHTHOUSE',32,152,t-.18,110,478);
  if(t>.93)tag('Same coast. Which light?',326,612,-.062);
 }
 function glassLens(t){
  rect(0,0,W,H,gradient(0,H,'#202c38','#111b25'));texture(0,0,W,H,39,4000,.38);
  const sheet='M -199 -259 L -128 -254 76 -267 195 -261 205 -174 196 -110 209 97 195 167 197 245 100 251 -40 242 -195 250 -203 21 -196 -83 Z';
  const e=ease(t/.49);
  layer(262+(1-e)*660,407,1.17,-.12+.04*e,()=>{
   paper(sheet,'#ddcb9f',228);
   c.save();c.clip(path(sheet));const r=seeded(14);
   for(let i=0;i<260;i++){const x=-200+402*r(),y=-265+510*r();rect(x,y,12+22*r(),.75,i%2?'#61594061':'#fff3c28a');}c.restore();
   type('FRESNEL LENS',-154,-176,309,61,red,'stamp');type('Cutaway',-153,-147,130,19,ink,'serif');
   layer(-7,-4,1,0,()=>{
    circle(0,0,116,'#524841');circle(0,0,108,'#af874d');circle(0,0,101,'#283d41');
    for(let i=0;i<9;i++){
     const rad=96-i*9;circle(0,0,rad,i%2?'#4c7b79':'#31575e');
     c.strokeStyle='#eddeadb7';c.lineWidth=1.5;c.beginPath();c.arc(0,0,rad-.8,0,Math.PI*2);c.stroke();
     c.strokeStyle='#121c24a8';c.lineWidth=2;c.beginPath();c.arc(0,0,rad-4,.03,3.16);c.stroke();
    }
    circle(0,0,15,'#f9db86');circle(0,0,7,'#fff6c2');
    for(let i=0;i<12;i++)layer(0,0,1,Math.PI*i/6,()=>{rect(105,-1,8,3,'#554837');});
    c.save();c.beginPath();c.arc(0,0,101,0,Math.PI*2);c.clip();beam(0,0,t);c.restore();
   });
   if(t>1.04){stroke('M -114 141 Q -43 147 -9 111',red,3);fill('M -9 111 -16 133 -28 117 Z',red);}
   type('THIN RINGS FOCUS THE BEAM',-152,182,306,22,ink,'sans');
  });
 }
 const ship='M 0 55 L 13 60 124 60 147 43 137 74 121 85 26 85 11 78 Z M 27 54 L 29 32 55 32 58 24 84 24 84 53 Z M 67 23 L 71 4 77 4 78 24 Z M 113 54 L 113 11 116 10 117 55 Z';
 function shipCutout(){
  paper(ship,'#342d2b',52);
  fill('M 18 70 L 135 68 121 83 27 83 Z','#903739');rect(28,51,64,7,'#bfad89');
  for(let i=0;i<6;i++)rect(36+i*7,39,3,5,'#e6d6b0');
  stroke('M 78 15 113 41 116 12 137 49 M 30 67 h 99','#decbae',1.1);
  stroke(ship,'#e4d6b8',1.8);
 }
 function passage(t){
  rect(0,0,W,H,gradient(0,542,'#102741','#778c9d'));texture(0,0,W,530,53,2600,.29);
  layer(367,166,1,0,()=>{circle(0,0,61,'#e0d8bd');c.save();c.beginPath();c.arc(0,0,59,0,Math.PI*2);c.clip();const r=seeded(83);for(let i=0;i<98;i++){const x=r()*120-60,y=r()*120-60;circle(x,y,r()*8,'#59657544');}c.restore();});
  cloud(clouds[0],41+14*t,194,1.42,451);ocean(519,t,true);
  const pulse=[.24,1.00].reduce((s,p)=>Math.max(s,Math.max(0,1-Math.abs(t-p)/.22)),0);
  if(pulse){c.save();c.globalAlpha=pulse;layer(431,458,1,3.21,()=>beam(0,0,0));c.restore();}
  layer(18+t*42,445+Math.sin(t*4)*3,1.8,-.023,shipCutout);
  if(t>.22)heroTitle('FLASH / FLASH',30,363,t-.22,88,478);
  if(t>1.29)tag('Then a longer pause',333,595,-.054,'#efce66',ink);
 }
 function logPage(t){
  rect(0,0,W,H,gradient(0,H,'#4c5b5b','#202729'));texture(0,0,W,H,332,3500,.45);
  layer(6,630,1,.13,()=>{
   circle(84,102,85,'#121714');circle(78,94,81,'#827762');circle(78,94,63,'#c1aa85');circle(78,94,54,'#2e2924');
   circle(73,93,46,'#55412c');c.strokeStyle='#ccb78aaa';c.lineWidth=2;c.beginPath();c.arc(74,93,39,.1,2.5);c.stroke();
  });
  layer(495,50,1,-.38,()=>{
   paper('M -113 14 L 47 16 49 293 -116 294 Z','#ac9876',52);
   for(let j=0;j<15;j++)rect(-102,48+j*15,123-j%3*17,2,'#5c524682');
   layer(-23,38,1,.03,()=>{rect(-9,1,16,275,'#bd9b5f');fill('M -9 276 L -1 301 7 276 Z','#544336');rect(-9,0,16,28,'#963943');});
  });
  const sheet='M 29 140 L 166 130 299 148 502 128 491 313 503 518 494 772 375 797 248 775 32 790 44 542 22 421 Z';
  layer(-65+ease(t/.45)*77,27,.93,-.068,()=>{
   paper(sheet,'#e2d1a6',404);
   c.save();c.clip(path(sheet));for(let y=228;y<780;y+=17)stroke('M 30 '+y+' L 510 '+y,'#9d967885',1);c.restore();
   type('COASTAL PILOT',63,214,390,56,ink,'stamp');
   type('Reading a light characteristic',63,265,395,25,ink,'serif');
   layer(151,413,1.46,-.027,shipCutout);
   stroke('M 93 524 Q 118 510 148 524 Q 180 534 211 525 M 198 562 Q 214 551 260 565 Q 274 571 311 554','#597879',2);
   if(t>.46){
    const u=ease((t-.46)/.58);c.save();c.globalAlpha=u;
    tag('Two flashes',173,345,-.07,cream,ink);
    for(const [j,x] of [291,326].entries())if(t>.58+j*.29){
      circle(x,337,9,red);c.beginPath();c.arc(x,337,17,0,Math.PI*2);c.strokeStyle='#962b38';c.lineWidth=1.3;c.stroke();
    }c.restore();
   }
   if(t>1.3){const u=ease((t-1.3)/.55);c.save();c.globalAlpha=u;layer(271,615,1,-.085,()=>{
    paper('M -184 -40 -74 -42 78 -39 182 -42 179 42 37 39 -80 43 -185 36 Z','#e5bf57',55);
    type('THAT IS ITS SIGNATURE.',0,12,334,33,ink,'stamp','center');});c.restore();}
  });
 }
 function fern(color,vein,x=234,y=559,k=1,a=.19){
  layer(x,y,k,a,()=>{
   const r=seeded(246);
   stroke('M 0 8 Q -24 -150 21 -408',vein,3.2);
   for(let i=0;i<27;i++){
    const h=i/27,y=-i*14,x=-10*Math.sin(h*Math.PI)+19*h*h;
    for(const side of [-1,1]){
     const size=(20+95*Math.sin(Math.PI*(.15+.85*h)))*(side===1?.92:1)+7*r();
     layer(x,y+(side===1?-5:0),1,side*(-.24-h*.27),()=>{
      const end=side*size;
      fill('M 0 5 Q '+end*.42+' -23 '+end+' -24 Q '+end*.72+' -8 '+end*.51+' 0 Q '+end*.17+' 11 0 5 Z',color);
      stroke('M 2 5 Q '+end*.43+' -6 '+end*.91+' -21',vein,.85);
      for(let j=1;j<5;j++){
       const pos=end*j/6;
       stroke('M '+pos+' '+(-2-j*2)+' l '+side*8+' -7',vein,.65);
      }
     });
    }
   }
  });
 }
 const folio='M 51 114 115 119 243 110 467 115 471 288 464 470 470 629 264 639 48 625 55 431 49 266 Z';
 function bench(t,blue=false){
  rect(0,0,W,H,gradient(0,H,blue?'#354e68':'#645f3e',blue?'#172538':'#302c22'));
  const r=seeded(910);
  for(let i=0;i<360;i++){
   const y=r()*H,x=r()*W,len=r()*190;
   stroke('M '+x+' '+y+' q '+len*.4+' 9 '+len+' 0',i%2?'#e2c7a455':'#151e251f',.5+1.25*r());
  }
  for(const y of [120,385,637,891]){stroke('M 0 '+y+' L 540 '+(y-31),'#17242d90',4);stroke('M 0 '+(y+4)+' L 540 '+(y-27),'#e6be8a33',2);}
 }
 function printPaper(t, exposed=false){
  paper(folio,cream,45);
  c.save();c.clip(path(folio));rect(72,138,369,458,gradient(138,596,exposed?'#576b58':'#b5b56d',exposed?'#89936a':'#d0c292'));
  texture(72,138,369,458,84,2700,.24);c.restore();
  for(const [x,y] of [[75,141],[420,141],[76,594],[418,594]]){
   layer(x,y,1,.14,()=>{rect(-18,-9,37,18,'#cba86cba');stroke('M -18 -9 h 35','#fff0ca8a');});
  }
 }
 function botanical(t){
  bench(t);
  layer(-12,13,1,-.085,()=>{printPaper(t);fern('#334731','#b4bb71',239,555,.96,.16);});
  layer(493,425,1,.3,()=>{paper('M -54 -22 57 -20 59 156 -51 157 Z','#e9d2a8',45);for(let y=10;y<142;y+=13)stroke('M -39 '+y+' h 86','#8a795b9e');});
  c.save();c.globalAlpha=ease(t/.52);layer(265,116,1,-.058,()=>{
   paper('M -229 -42 8 -38 222 -46 227 62 -215 65 Z','#efe1bb',71);type('A PRINT WITHOUT A CAMERA',-206,29,415,55,'#892436','stamp');
  });c.restore();
 }
 function exposure(t){
  bench(t);
  const e=ease(t/.42);
  layer(23,19,1.08,-.08,()=>{
   printPaper(t,true);fern('#bdc395','#dbe4ad',247,547,1.03,.14);
   layer(42*(1-e),-206*(1-e),1,0,()=>{fern('#293a27','#8a985a',247,547,1.03,.14);});
   c.save();c.clip(path(folio));
   const g=c.createLinearGradient(39,112,464,459);g.addColorStop(0,'#f8e2a64d');g.addColorStop(.54,'#fff7bb09');g.addColorStop(1,'#e6f8f549');
   fill('M -39 93 243 71 408 679 260 714 Z',g);
   stroke('M 59 118 457 115 461 615','#effcffc1',2.9);c.restore();
  });
  if(t>1.02)tag('The leaf blocks the light',290,613,-.055,'#e6c477',ink);
 }
 function rinse(t){
  bench(t,true);
  layer(22,72,.94,-.09,()=>{
   paper('M -10 44 H 548 Q 581 48 580 91 L 572 663 Q 572 704 534 710 H 6 Q -34 708 -37 663 L -25 86 Q -27 49 -10 44 Z','#899991',76);
   fill('M 5 81 H 533 L 548 670 H -3 Z',gradient(81,670,'#445a68','#6a9ba7'));
   stroke('M 13 89 H 523 L 535 658 H 8 Z','#ccdbcd',3);
   layer(25,28,.89,.052,()=>{
    paper(folio,'#cbcca1',45);
    c.save();c.clip(path(folio));
    rect(49,110,426,530,gradient(110,645,'#708c7b','#9eac72'));fern('#d5d6b3','#a2b6a5');
    c.beginPath();const edge=116+easelong(t)*536;c.moveTo(46,99);c.lineTo(480,98);c.lineTo(487,edge-29);c.bezierCurveTo(374,edge+27,199,edge-20,43,edge+17);c.closePath();c.clip();
    rect(47,110,431,531,gradient(110,640,'#285383','#163767'));texture(47,110,431,530,145,4400,.42);
    fern('#e4e6cc','#9aaeb4');c.restore();
   });
   for(let j=0;j<12;j++){
    const y=94+(j*62+t*74)%550;c.save();c.globalAlpha=.23;
    stroke('M 22 '+y+' Q 146 '+(y+18)+' 272 '+(y-3)+' T 539 '+y,j%3?'#c7e3d4':'#d7e5cb',1.2);c.restore();
   }
  });
  if(t>.44)tag('WASH',144,114,-.06,'#ede4c8','#173e65');
 }
 function easelong(t){return ease((t-.15)/2.42);}
 function bluePrint(t){
  rect(0,0,W,H,gradient(0,H,'#193753','#10233c'));texture(0,0,W,H,78,3400,.22);
  layer(9,13+29*(1-ease(t/.5)),1.02,-.08,()=>{
   paper(folio,'#e6ddbd',72);rect(65,130,388,470,gradient(130,600,'#2e5992','#193b70'));
   texture(65,130,388,470,70,6200,.43);
   fern('#dfdfc0','#a0b1bc',235,551,1.01,.14);
   stroke('M 79 142 430 143 429 572 82 576 Z','#e8ebdf64',1.4);
  });
  if(t>.55)tag('CYANOTYPE',324,619,-.09,'#eac361','#152f49');
 }
 const slope='M -35 801 64 697 138 681 211 584 263 508 308 446 346 355 432 271 484 218 549 200 609 197 607 978 -37 985 Z';
 function mountains(t){
  rect(0,0,W,H,gradient(0,600,'#1e4a6c','#c5b590'));texture(0,0,W,710,494,2600,.34);
  cloud(clouds[0],7+t*11,-1,1.7,190);
  fill('M 0 567 79 399 122 379 163 284 196 252 225 293 263 316 307 396 379 346 435 389 539 288 544 680 0 780 Z','#666e64');
  fill('M 125 391 194 250 224 294 242 331 220 321 207 344 201 315 173 337 153 377 Z','#dccfb1');
  const r=seeded(392);
  for(let j=0;j<121;j++){const x=r()*W,y=340+r()*329;stroke('M '+x+' '+y+' l -22 34 11 5','#333b4268',.8);}
  paper(slope,'#747c53',849);c.save();c.clip(path(slope));
  for(let j=0;j<335;j++){const x=r()*620-40,y=210+r()*750;stroke('M '+x+' '+y+' l -16 7 -20 16',j%3?'#314a4b97':'#ede0af91',1.25);}
  c.restore();
  for(let i=0;i<32;i++){
   const x=6+17*i,y=708-.94*x;
   layer(x,y+66+(i%4)*12,.4+.08*(i%4),0,()=>pine('#2c4841'));
  }
 }
 function pine(color){
  fill('M 0 -47 -8 -26 -17 -23 -11 -18 -28 -8 -14 -7 -35 7 -3 4 -3 15 4 15 4 4 33 7 14 -7 26 -8 12 -19 17 -23 8 -26 Z',color);
  stroke('M 0 -33 v 45','#c3ac6d7f',.75);
 }
 function cableCar(color,id){
  const body='M -74 1 -71 -31 -43 -54 45 -53 71 -36 75 -8 70 26 -72 26 Z';
  paper(body,color,id==='A'?70:296);
  fill('M -72 -34 -43 -56 45 -55 73 -36 68 -30 -68 -30 Z','#303638');
  for(let i=0;i<5;i++){
   const x=-56+24*i;rect(x,-26,19,25,'#283d46');rect(x+2,-24,14,20,'#97b5ab');
   fill('M '+(x+2)+' -24 h 14 l -14 16 Z','#c5d2ae');rect(x+3,-11,4,7,'#655f51');
  }
  rect(-72,9,145,5,'#d1ba84');rect(-74,24,147,7,'#353636');
  for(const x of [-43,44]){circle(x,32,10,'#292a2a');circle(x,32,4,'#a48656');}
  texture(-63,-4,125,13,26,105,.38);
 }
 function hillside(t){
  mountains(t);
  for(const dy of [-8,6])stroke('M -25 '+(776+dy)+' L 553 '+(231+dy),dy<0?'#e1cf9e':'#1f383e',6);
  for(let i=0;i<26;i++){
   const x=i*21,y=752-x*.942;stroke('M '+(x-6)+' '+(y-7)+' l 17 22','#372e29',4);
  }
  const x=120+96*ease(t/3.4);
  layer(x,751-x*.942-36,1.06,-.756,()=>cableCar('#9f4143','A'));
  layer(-35,822,2.35,.16,()=>pine('#1b3836'));layer(520,750,2.8,-.11,()=>pine('#213a33'));
  if(t>.24)heroTitle('UP THE HILL',32,154,t-.24,104,476);
 }
 function engineering(t){
  rect(0,0,W,H,gradient(0,H,'#244556','#26343b'));texture(0,0,W,H,524,3800,.36);
  layer(10,11,1,-.055,()=>{
   const blueprint='M 22 99 274 104 515 92 518 369 511 646 220 648 22 637 24 482 Z';
   paper(blueprint,'#cdb98e',202);c.save();c.clip(path(blueprint));
   for(let i=29;i<540;i+=18)stroke('M '+i+' 100 v 559','#6e7d6c4e',.8);
   for(let y=104;y<656;y+=18)stroke('M 21 '+y+' h 508','#6e7d6c4e',.8);
   type('ONE CABLE',59,177,362,64,'#8c363c','stamp');
   const a=ease((t-.13)/3);
   const xt=100+254*a, yt=523-(xt-100)*1.04;
   const xb=390-254*a, yb=522-(xb-100)*1.04+66;
   stroke('M 67 554 L 423 184 M 66 622 L 441 236','#53564f',3.5);
   stroke('M '+xt+' '+(yt-20)+' L 437 180 Q 457 160 480 179 Q 505 198 485 220 L '+xb+' '+(yb-20),'#8b3740',3);
   circle(468,196,23,'#c39c59');circle(468,196,13,'#5f6150');circle(468,196,5,'#dec79e');
   layer(xt,yt-21,.68,-.798,()=>cableCar('#9f4143','A'));
   layer(xb,yb-21,.68,-.798,()=>cableCar('#427a80','B'));
   c.restore();
  });
 }
 function passing(t){
  rect(0,0,W,H,gradient(0,H,'#b9b493','#576448'));texture(0,0,W,H,903,3910,.29);
  fill('M 106 700 206 136 330 136 441 699 387 739 161 743 Z','#a48c6e');
  for(let lane=0;lane<2;lane++){
   const x=180+lane*130;
   for(const dx of [-22,22])stroke('M '+(x+dx)+' 747 Q '+(x+dx+8)+' 509 '+(x+dx*.4+40-lane*58)+' 128','#484749',5);
   for(let j=0;j<16;j++){
    const y=194+j*34;stroke('M '+(x-30)+' '+y+' h 62','#625449',5);
   }
  }
  const a=.04+.88*ease(t/3.4);
  layer(171,670-478*a,.99,.02,()=>cableCar('#9f4143','A'));
  layer(321,196+478*a,.99,-.02,()=>cableCar('#427a80','B'));
  for(const [x,y,k] of [[36,377,2],[502,428,2.6],[27,529,2.3],[496,586,3.2],[-6,706,4.1]])layer(x,y,k,0,()=>pine('#2e4941'));
  if(t>.79)tag('One rises. One descends.',279,109,.04,'#e9d39d',ink);
 }
 function summit(t){
  mountains(.35*t);
  layer(12,13,1,-.06,()=>{
   const print='M 37 100 479 92 498 588 44 681 Z';paper(print,'#dccc9f',684);
   type('COUNTERBALANCE',65,187,397,66,'#8d3540','stamp');
   stroke('M 77 227 H 455','#93494c',2);
   type('A descending car offsets',68,284,384,28,ink,'serif');
   type('the weight of the rising car.',68,324,385,26,ink,'serif');
   layer(177,473,1.17,-.14,()=>cableCar('#9f4143','A'));
   layer(355,546,1.02,.08,()=>cableCar('#427a80','B'));
   stroke('M 89 531 Q 84 497 97 457','#812f3c',3);
   fill('M 97 451 104 475 87 469 Z','#812f3c');
   stroke('M 448 456 Q 465 484 442 530','#36576c',3);
   fill('M 438 535 436 513 453 522 Z','#36576c');
  });
 }
 const [study,shots] = {cyanotype:[voxCyanotype,[botanical,exposure,rinse,bluePrint]], funicular:[voxFunicular,[hillside,engineering,passing,summit]]}[settings.study] ?? [voxCollage,[coast,glassLens,passage,logPage]];
 const starts=[0];
 for(const s of study.shots)starts.push(starts.at(-1)+s.frames);
 return {drawFrame(frame){
  const f=Math.max(0,Math.min(study.durationInFrames-1,frame));
  const i=starts.findIndex((end,j)=>j>0&&f<end)-1;
  const t=(f-starts[i])/settings.fps,k=Math.max(canvas.width/W,canvas.height/H);
  c.setTransform(1,0,0,1,0,0);rect(0,0,canvas.width,canvas.height,'#182a36');
  c.setTransform(k,0,0,k,(canvas.width-W*k)/2,(canvas.height-H*k)/2);
  // Landscape preserves the portrait editorial layout, scaled to fit instead of cropping evidence.
  if(canvas.width/canvas.height>W/H){const fit=canvas.height/H;c.setTransform(fit,0,0,fit,(canvas.width-W*fit)/2,0);c.save();c.beginPath();c.rect(0,0,W,H);c.clip();}
  shots[i](t);
  if(i && t<.2 && (settings.study==='collage' || (settings.study==='funicular' && i===1))){
   const y=-100+(1-ease(t/.2))*1100;
   paper('M -20 '+(y-140)+' L 97 '+(y-151)+' 219 '+(y-135)+' 392 '+(y-144)+' 570 '+(y-118)+' V '+y+' L 419 '+(y+11)+' 273 '+(y-3)+' 135 '+(y+17)+' -20 '+y+' Z',cream,343);
  }
  if(canvas.width/canvas.height>W/H)c.restore();
 }};
}
