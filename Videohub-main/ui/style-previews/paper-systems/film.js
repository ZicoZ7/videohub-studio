
'use strict';
(()=>{
const {g,W,H,C,fill,line,dot,text,card,tag,coin,worker,owner,robot,shop,ledger,clear,finish}=paper;
const cuts=[0,3.2,7.8,12.1,16.1,20.3,25.3,30,36.2,40.35,45,50,55,60];
const names=['Open on the board','Populate four shops','Split the pay','Trace the spending loop','Replace one worker','Calculate the shop result','Recount the market','Fill the decision matrix','Scale from four to a hundred','Compare both totals','Shop A orders labels','Shop B fills the order','Follow the three coins'];
window.VH_SCENES=names.map((name,i)=>({name,t0:cuts[i],t1:cuts[i+1]}));
window.VH_DURATION=cuts.at(-1);
const p=(x)=>Math.max(0,Math.min(1,x)), out=x=>1-Math.pow(1-p(x),3), ease=x=>{x=p(x);return x*x*(3-2*x)};
const B=[82,187,292,397], AY=148, TEXTY=658;
const appear=(dt,f,x=0,y=0)=>{if(dt<0)return;const a=out(dt/.23);g.save();g.globalAlpha=a;g.translate(x,y+(1-a)*14);f();g.restore();};
function gridCoins(n,x,y,step=25,row=5,empty=false,t=9){
 for(let i=0;i<n;i++)appear(t-i*.052,()=>coin(0,0,10,empty),x+i%row*step,y+Math.floor(i/row)*step);
}
function openBoard(t=9,workerN=10,loss=false){
 tag('MARKET ROW',165,72,150,'red',17);
 B.forEach((x,i)=>{
   appear(t-i*.11,()=>shop(0,0,1.03,'ABCD'[i],loss&&i===0),x,AY);
   for(let j=0;j<workerN;j++){
    const xx=x-31+(j%5)*15.4, yy=210+Math.floor(j/5)*25;
    appear(t-.44-i*.045-j*.043,()=>{if(loss&&i===0&&j===9)robot(0,0,.35);else worker(0,0,.58,j%3===1?C.pink:C.orange);},xx,yy);
   }
 });
}
function caption(full,dt,index=-1){
 const words=full.split(' '), n=Math.min(words.length,Math.max(1,1+Math.floor(dt/.16)));
 const left=52,right=428,width=right-left, gap=5;
 let size=20, rows;
 g.save();
 function layout(fontSize){
   g.font='800 '+fontSize+'px Arial, sans-serif';
   const result=[[]];let x=left;
   words.forEach((word,i)=>{
     const span=g.measureText(word).width;
     if(x>left && x+span>right){result.push([]);x=left;}
     result.at(-1).push({word,i,x,span});
     x+=span+gap;
   });
   return result;
 }
 for(;size>13;size--){rows=layout(size);if(rows.length<=2&&rows.every(r=>r.every(a=>a.span<=width)))break;}
 rows=layout(size);
 const h=rows.length===1?48:Math.max(60,rows.length*(size+4)+14);
 card(38,TEXTY,404,h,{r:5,shadow:1.1});
 g.beginPath();g.rect(44,TEXTY+5,392,h-10);g.clip();
 const step=size+4, middle=TEXTY+h/2;
 rows.forEach((row,r)=>{
   const y=middle+(r-(rows.length-1)/2)*step;
   for(const {word,i,x,span} of row){
     if(i>=n)continue;
     if(i===index)fill(x-2,y-(size+5)/2,Math.min(span+4,right-x+2),size+5,C.highlight,2);
     text(word,x,y,{size,max:right-x});
   }
 });
 if(window.PAPER_AUDIT)window.PAPER_AUDIT.push({kind:'caption',full,rows:rows.map(r=>r.map(a=>a.x+a.span)),right});
 g.restore();
}
function rule(y){line(50,y,430,y,C.rule,1);}
function weight(s,x,y,w,orange=false){tag(s,x,y,w,orange?'red':'dark',13);}
function oval(cx,cy,rx,ry,a0,a1){
 g.beginPath();g.ellipse(cx,cy,rx,ry,0,a0,a1);g.strokeStyle=C.orange;g.lineWidth=3;g.lineCap='round';g.stroke();
}
function arrow(x,y,ang,c=C.orange){
 g.save();g.translate(x,y);g.rotate(ang);g.beginPath();g.moveTo(5,0);g.lineTo(-7,-5);g.lineTo(-6,5);g.closePath();g.fillStyle=c;g.fill();g.restore();
}
const ownRows=[['Wages saved','+6'],['Lost sales here','−2'],['Net for this shop','+4']];
const townRows=[['Wages saved','+6'],['Lost sales across town','−8'],['Net across the market','−2']];
function show1(t){
 appear(t,()=>{text('MARKET',240,258,{size:66,align:'center',c:C.orange});text('ROW',240,322,{size:74,align:'center'});});
 [[106,184],[245,143],[375,178],[427,301],[344,424],[228,401],[101,376]].forEach(([x,y],i)=>appear(t-.19-i*.07,()=>coin(0,0,15),x,y));
 appear(t-1.5,()=>tag('FOUR SHOPS · ONE MARKET',114,440,252,'light',15));
 caption('Picture four shops in one market.',t);
}
function show2(t){
 openBoard(t);
 if(t>1.35){appear(t-1.35,()=>tag('10 WORKERS PER SHOP',123,312,234,'dark',15));}
 if(t>2.6){appear(t-2.6,()=>{worker(0,0,1.85);tag('ONE WORKER',-62,57,124);},240,449);}
 caption(t<1.65?'Four shops open side by side.':t<2.6?'Each starts with 10 workers.':'Follow what one worker earns.',t<(1.65)?t:t<2.6?t-1.65:t-2.6,t>=1.65&&t<2.6?3:-1);
}
function show3(t){
 openBoard();worker(110,354,1.65);tag('DAILY PAY',53,412,114,'dark');
 const separation=ease((t-1.45)/.29);
 for(let i=0;i<10;i++){const take=i>=8,x=215+i%5*35,y=345+Math.floor(i/5)*36;appear(t-.09-i*.055,()=>coin(0,0,12),x+(take?separation*16:0),y+(take?separation*101:0));}
 if(t>1.4)appear(t-1.4,()=>tag('SPEND 8',207,421,112,'red'));
 if(t>2.25)appear(t-2.25,()=>tag('SAVE 2',300,535,106));
 caption(t<1.45?'The worker earns 10 coins.':t<2.25?'8 go back to the shops.':'2 stay in savings.',t<(1.45)?t:t<2.25?t-1.45:t-2.25,t<1.45?3:0);
}
function show4(t){
 openBoard();
 shop(240,339,.85,'A');[198,240,282].forEach((x,i)=>worker(x,519,1,C.orange));
 const start=-Math.PI/2, frac=out(t/.29), end=start+Math.PI*2*frac;
 oval(240,429,111,89,start,end);
 if(frac>.97){arrow(345,403,1.15);arrow(135,457,-1.95);}
 for(let i=0;i<8;i++){const dt=t-.2-i*.064;if(dt<0)continue;const a=start+(i/8+dt*.41)*Math.PI*2;appear(dt,()=>coin(0,0,9),240+111*Math.cos(a),429+89*Math.sin(a));}
 if(t>2.05)appear(t-2.05,()=>tag('BACK INTO THE SHOPS',126,562,228,'dark'));
 caption(t<2.05?'Coins circulate through the market.':'One shop’s wages fund another’s sales.',t<2.05?t:t-2.05);
}
function show5(t){
 openBoard(9,10,t>.42);
 const a=ease((t-.22)/.25);g.save();g.globalAlpha=1-a*.61;worker(127,375,1.55);g.restore();
 appear(t-.28,()=>robot(0,0,1.55),353,373);
 line(174,374,302,374,C.orange,2);arrow(300,374,0);
 gridCoins(10,75,464,25,5,false,9);gridCoins(4,310,464,25,4,false,t-.65);
 appear(t-.9,()=>{tag('10 COINS',76,529,101);tag('4 COINS',303,529,99,'red')});
 if(t>2.45)appear(t-2.45,()=>weight('6 COINS SAVED',154,575,172));
 caption(t<1.18?'Shop A replaces one worker.':t<2.45?'The robot costs only 4 coins.':'Shop A saves 6 on wages.',t<1.18?t:t<2.45?t-1.18:t-2.45,t<1.18?-1:t<2.45?4:3);
}
function openHoles(t=9){
 B.forEach((x,i)=>{for(let j=0;j<2;j++){const d=t-i*.084-j*.047;if(d<0)continue;appear(d,()=>coin(0,0,9,true),x-11+j*22,273);}});
}
function show6(t){
 openBoard(9,10,true);openHoles(t-.65);
 if(t<1.4){gridCoins(8,132,375,30,8,t>.78,9);}
 else {gridCoins(6,111,356,28,6,false,t-1.42);appear(t-1.42,()=>owner(347,372,1.34));appear(t-1.55,()=>tag('OWNER',300,403,94,'dark',12));}
 ledger(66,444,348,'SHOP A  /  DAILY CHANGE',ownRows,1+(t>1.65?1:0)+(t>3.02?1:0),true);
 if(t>3.02)appear(t-3.02,()=>tag('SHOP A GAINS',160,603,160,'red'));
 caption(t<1.65?'8 spent coins leave circulation.':t<3.02?'Shop A only loses 2 sales.':'Shop A is still ahead by 4.',t<1.65?t:t<3.02?t-1.65:t-3.02,t<1.65?0:t<3.02?4:6);
}
function show7(t){
 openBoard(9,10,true);openHoles();
 const amount=p((t-.24)/.28);
 for(let i=0;i<8;i++){const x=B[Math.floor(i/2)]+(i%2?11:-11);const d=t-i*.043;appear(d,()=>coin(0,0,10,d>1.28),x+(103+i*39-x)*ease(amount),(273+95*ease(amount)));}
 ledger(66,423,348,'WHOLE MARKET  /  DAILY CHANGE',townRows,1+(t>1.15?1:0)+(t>2.55?1:0),true);
 if(t>2.55)appear(t-2.55,()=>tag('MARKET LOSES 2',151,575,178,'red'));
 caption(t<1.13?'Count what all four shops lost.':t<2.55?'Together they lose all 8 sales.':'A private gain. A market loss.',t<1.13?t:t<2.55?t-1.13:t-2.55,t>=1.13&&t<2.55?4:-1);
}
function show8(t){
 tag('COMPARE 10 ROLES PER SHOP',94,46,292); shop(101,133,.77,'A');tag('YOUR SHOP',42,179,118);
 text('OTHER SHOPS',337,119,{size:13,align:'center',c:C.muted});
 tag('HOLD BACK',192,155,112,'dark',12);tag('AUTOMATE',315,155,112,'red',12);
 const vals=['+40','−20','0','−60'], starts=[.32,1.62,3.5,2.66];
 for(let row=0;row<2;row++){
  const y=219+row*103,hot=t>4.7&&row===0;
  card(49,y,126,89,{fill:row?C.dark:C.orange,stitch:C.cream});if(row)worker(76,y+42,.75,C.pink);else robot(75,y+44,.63);
  text(row?'HOLD BACK':'AUTOMATE',93,y+48,{size:11,c:C.cream,max:77});
  for(let col=0;col<2;col++){const x=192+123*col,i=row*2+col;
   if(t<starts[i]){card(x,y,112,89,{fill:C.gridIdle,shadow:0});text('·',x+56,y+44,{size:26,align:'center',c:'#baa585'});continue;}
   appear(t-starts[i],()=>{card(0,0,112,89,{fill:hot?C.gridActive:C.cream,stitch:hot?C.gridEdge:undefined});text(vals[i],56,45,{size:35,align:'center',c:vals[i][0]==='−'?C.red:C.ink});},x,y);
  }
 }
 ledger(49,446,378,'PRIVATE RESULT  /  COMPARE EACH COLUMN',[['Others hold: +40 beats 0','+40'],['Others automate: −20 beats −60','−20']],(t>3.55?1:0)+(t>4.37?1:0));
 const cue=t<1.6?['If others hold, you gain 40.',0,5]:t<2.65?['If all automate, you lose 20.',1.6,5]:t<4.3?['If only you hold, you lose 60.',2.65,6]:['The top row still wins for you.',4.3,-1];
 caption(cue[0],t-cue[1],cue[2]);
}
function show9(t){
 const n=Math.floor(100*out((t-.35)/.57));
 for(let i=0;i<n;i++){const x=61+i%10*39.6,y=111+Math.floor(i/10)*32.6;shop(x,y,.35,'',i===0);if(i%7===0)coin(x,y+15,2.8,true);}
 if(t<.36){openBoard(9,10,true);openHoles();}
 if(t>.9)appear(t-.9,()=>tag('100 SHOPS',160,444,160,'dark',15));
 if(t>1.4)ledger(66,484,348,'EACH SHOP FEELS A TINY SLICE',[['Wages saved','+6'],['Share of the lost sales','−0.08']],1+(t>2.18?1:0));
 if(t>2.9)appear(t-2.9,()=>tag('SMALL PER SHOP',126,598,228,'red'));
 caption(t<1.05?'Now scale the board to 100 shops.':t<2.6?'Each shop feels only a sliver.':'The missing demand is still real.',t<1.05?t:t<2.6?t-1.05:t-2.6,t<1.05?6:-1);
}
function show10(t){
 tag('SAME CHANGE. TWO TOTALS.',75,115,330,'dark',17);
 appear(t,()=>ledger(65,185,350,'ONE SHOP',ownRows,3,true));
 appear(t-.55,()=>ledger(65,376,350,'WHOLE MARKET',townRows,3,true));
 if(t>2.35)appear(t-2.35,()=>{rule(552);text('Follow where the coins go.',240,591,{size:22,align:'center'});});
 caption(t<1.55?'One shop comes out ahead.':t<2.36?'The market still comes out behind.':'Follow what changes for everyone.',t<1.55?t:t<2.36?t-1.55:t-2.36);
}

function storyHead(step,title){
 tag('MARKET ROW  /  THE NEXT DAY',79,52,322,'dark',14);
 text(step,240,117,{size:12,align:'center',c:C.muted});
 text(title,240,148,{size:27,align:'center',max:388});
}
function orderSlip(x,y,paid=false){
 card(x,y,164,115,{edge:C.storyEdge});fill(x+1,y+1,162,24,C.storyAccent,5);
 text(paid?'PAID RECEIPT':'ORDER SLIP',x+82,y+13,{size:13,align:'center',c:C.cream});
 text('SHOP A  →  SHOP B',x+14,y+44,{size:12});
 text('Labels for 3 crates',x+14,y+66,{size:14,weight:600});
 line(x+14,y+81,x+150,y+81,C.cardEdge);
 text('TOTAL',x+14,y+96,{size:10,c:C.muted});
 text('3 COINS',x+150,y+96,{size:15,align:'right'});
}
function labelPack(x,y){
 card(x,y,40,31,{fill:C.storyPale,edge:C.storyEdge,r:3,dash:false,shadow:1});
 for(let i=0;i<3;i++)line(x+8,y+9+i*5,x+31-i*4,y+9+i*5,C.storyAccent,.85);
}
function crate(x,y,s=1){
 g.save();g.translate(x,y);g.scale(s,s);
 card(-38,-25,76,50,{fill:C.storyPrize,edge:C.edge,dash:false,r:3,shadow:3});
 [-17,17].forEach(a=>fill(a,-24,5,48,C.dark,1));
 line(-37,-8,37,-8,C.edge,.8);line(-37,9,37,9,C.edge,.8);
 labelPack(-20,-15);g.restore();
}
function coinTrail(t,delay,x0,y0,x1,y1,n=3){
 for(let i=0;i<n;i++){
  const part=(t-delay-i*.085)/.46;if(part<0||part>1)continue;
  const u=ease(part);
  coin(x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(u*Math.PI)*28,10);
 }
}
function show11(t){
 storyHead('01  /  PLACE THE ORDER','Where could the savings go?');
 shop(116,251,1.12,'A');shop(364,251,1.12,'B');owner(116,359,1.37);worker(364,358,1.42,C.storyAccent);
 tag('THE OWNER',57,394,118);tag('LABEL SHOP',305,394,118);
 const send=ease((t-1.12)/.68);
 appear(t-.22,()=>orderSlip(0,0),76+send*165,453);
 coinTrail(t,2.1,115,597,364,597);
 if(t>2.56)for(let i=0;i<3;i++)appear(t-2.56-i*.085,()=>coin(0,0,11),336+i*27,597);
 caption(t<1.08?'Shop A still needs labels for its crates.':t<2.1?'The owner orders from the shop next door.':'Three coins go from Shop A to Shop B.',t<1.08?t:t<2.1?t-1.08:t-2.1);
}
function show12(t){
 storyHead('02  /  FILL THE ORDER','Shop B gets to work.');
 card(54,215,372,142);fill(60,294,360,9,C.dark,2);
 worker(113,272,1.34,C.storyAccent);
 fill(176,245,91,48,C.storyAccent,6);fill(192,255,59,22,C.dark,3);
 dot(251,266,3,C.storyPrize);fill(200,289,43,4,C.dark,1);
 if(t>.3){const feed=ease((t-.3)/.4);labelPack(201,278+feed*36);}
 const trip=ease((t-2.15)/.85),x=110+trip*242;
 if(t>1.48)appear(t-1.48,()=>{
  line(-49,-20,-40,-7,C.dark,4);fill(-42,-7,87,12,C.storyAccent,4);
  [-24,27].forEach(a=>{dot(a,13,10,C.dark);dot(a,13,4,C.cream);});
 },x,548);
 for(let i=0;i<3;i++){
  const u=ease((t-1.53-i*.09)/.31),fromX=129+i*112,toX=x+[-19,18,0][i],toY=[527,527,503][i];
  appear(t-.83-i*.19,()=>crate(0,0,.79-u*.34),fromX+(toX-fromX)*u,415+(toY-415)*u-Math.sin(Math.PI*u)*23);
 }
 if(t>3.15)appear(t-3.15,()=>tag('DELIVERED',300,579,121,'red',12));
 caption(t<1.65?'Shop B prints and packs the order.':t<3.22?'The labeled crates roll back to Shop A.':'Shop B books a real sale.',t<1.65?t:t<3.22?t-1.65:t-3.22);
}
function show13(t){
 storyHead('03  /  FOLLOW THE PAYMENT','A cost becomes a sale.');
 shop(116,259,1,'A');shop(364,259,1,'B');
 tag('A PAYS 3',55,336,122,'dark');tag('B EARNS 3',303,336,122,'dark');
 line(185,271,295,271,C.storyAccent,2);arrow(292,271,0);
 coinTrail(t,.2,142,305,341,305);
 appear(t-.48,()=>orderSlip(158,389,true));
 if(t>1.22)appear(t-1.22,()=>ledger(65,515,350,'WHAT CHANGED?',[['Shop A bought labels','-3'],['Shop B made a sale','+3']],t>1.82?2:1));
 caption(t<2?'Same three coins. Two sides of one sale.':'This is one way spending gets back into the loop.',t<2?t:t-2);
}

const scenes=[show1,show2,show3,show4,show5,show6,show7,show8,show9,show10,show11,show12,show13];
window.renderOut=function(t){t=Math.min(window.VH_DURATION-.00001,Math.max(0,+t||0));let i=cuts.findIndex(c=>t<c)-1;if(i<0)i=scenes.length-1;clear();scenes[i](t-cuts[i]);finish();};
window.renderOut(0);window.READY=true;
})();
