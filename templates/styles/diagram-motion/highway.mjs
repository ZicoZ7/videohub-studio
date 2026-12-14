import {cue,ink,warm,teal,lerp,ease,random} from './stage.mjs';

export function highway(p,f,beat){
  const s=f/30;
  const close=beat>=3&&beat<=5;
  const side=beat===4||beat===5;
  const vx=side?665:close?417:beat===6?515:622;
  const camX=side?7.2:close?.5:4.5;
  const focal=side?950:820;
  const horizon=side?338:close?294:313;
  const q=(x,y,z)=>[vx+(x-camX)*focal/z,horizon+(10.6-y)*focal/z];
  const quad=(points,fill,stroke,w)=>p.path(points.map(a=>q(...a)),fill,stroke,w);
  const strip=(x,w,c,y=0)=>quad([[x,y,4.5],[x+w,y,4.5],[x+w,y,460],[x,y,460]],c);
  const shade=(a,b,c)=>p.gradient(0,a,0,1280,[[0,b],[1,c]]);
  p.rect(0,0,720,1280,shade(0,'#cfdfe7','#e8eae4'));
  p.rect(0,horizon,720,1280-horizon,shade(horizon,'#b8c6a2','#819968'));
  strip(-17,5,'#9aa5a1');
  strip(-9,1.7,'#b3ba9a');
  strip(-5.8,11.3,shade(horizon,'#9cabae','#717a81'));
  strip(-3.76,7.50,shade(horizon,'#929b9f','#68747d'));
  strip(6.1,61.0,shade(horizon,'#ddc793','#bda16b'));
  strip(-3.78,.085,'#e4ba5f',.005);strip(3.76,.10,'#f4eee0',.005);
  for(const x of [-2.82,-.76,1.02,2.8])strip(x,.26,'#343d4615',.007);
  const travel=s*8.8;
  for(let i=42;i>=0;i--){
    const z=5.3+i*9.2-(travel%9.2);
    if(z>4.4)quad([[-.049,.012,z],[.049,.012,z],[.049,.012,z+3.75],[-.049,.012,z+3.75]],'#fbf4df');
  }
  const rng=random(7);
  for(let i=0;i<330;i++){
    const z=6+(i*1.45+travel)%490,x=(rng()-.48)*98;
    if(x>-5.8&&x<6.4)continue;
    const [u,v]=q(x,0,z);if(u<0||u>720||v>1280)continue;
    const m=Math.min(9,190/z);
    p.path([[u,v],[u-2*m,v-2*m],[u+.7*m,v-1.2*m]],null,x>6?'#97784c72':'#697f5170',Math.max(.7,m*.43));
  }
  for(let i=0;i<31;i++){
    const x=i*25-10, r=3+rng()*7,y=horizon+3-rng()*8;
    p.ellipse(x,y,r,2+r*.39,i%2?'#708965':'#829974');
  }
  function vehicle(cx,z,truck,color){
    const w=truck?2.95:1.98, h=truck?4.15:1.46, l=truck?11.4:4.28;
    const x=cx-w/2,X=cx+w/2,d=z+l,b=truck?.86:.29;
    const tire=truck?.57:.32;
    const [sx,sy]=q(cx,0,z+1.6);
    p.shadow(sx,sy,Math.max(16,w*focal/z*.84),Math.max(12,l*focal/z*.11),.48);
    for(const axle of (truck?[z+1.2,z+2.8,d+1.5]:[z+.75,d-.82])){
      for(const xx of [x+.03,X-.03]){
        quad([[xx,0,axle-tire],[xx,0,axle+tire],[xx,tire*1.9,axle+tire],[xx,tire*1.9,axle-tire]],'#26313b');
        const [u,v]=q(xx,tire*.88,axle);
        const r=tire*focal/axle;
        p.ellipse(u,v,Math.max(3,r*.47),Math.max(4,r),'#242b33','#1a2027');
        p.ellipse(u,v,Math.max(1.8,r*.22),Math.max(2,r*.47),'#a3a8a6','#677079');
      }
    }
    if(truck){
      const right=camX>cx, flank=right?X:x;
      quad([[flank,.56,d-.1],[flank,.59,d+2.6],[flank,3.04,d+2.6],[flank,3.55,d-.1]],'#c8a169','#73634f',1.2);
      quad([[x,3.55,d-.1],[X,3.55,d-.1],[X,3.04,d+2.6],[x,3.04,d+2.6]],'#e3c189','#9f875f',1);
      quad([[flank,2.32,d+.23],[flank,2.28,d+2.14],[flank,2.91,d+2.21],[flank,3.13,d+.23]],'#486171','#a2977f',1.1);
      quad([[flank,b,z],[flank,b,d],[flank,h,d],[flank,h,z]],right?'#d9dfdc':'#e4ded0','#6d7677',1);
      for(let j=1;j<20;j++){
        const xx=z+j*l/20;
        quad([[flank,b+.08,xx],[flank,h-.10,xx]],null,j%5?'#a2adab':'#8e9999',Math.max(1,1.65*focal/xx/40));
      }
      quad([[x,h,z],[x,h,d],[X,h,d],[X,h,z]],'#faf4e5','#879191',1.2);
      quad([[flank,h-.05,z],[flank,h-.05,d]],null,'#eef0e7',1.5);
      quad([[x,b,z],[x,h,z],[X,h,z],[X,b,z]],'#ebe9df','#65717a',2);
      quad([[x+.11,b+.12,z-.008],[x+.11,h-.12,z-.008],[X-.11,h-.12,z-.008],[X-.11,b+.12,z-.008]],null,'#b7b7af',1.8);
      for(const a of [.12,.30,.50,.70,.87]){
        const xx=x+a*w;
        quad([[xx,b+.26,z-.015],[xx,h-.28,z-.015]],null,'#64767d',a===.50?2.4:1.3);
        for(const y of [1.23,2.66,3.77])quad([[xx-.105,y,z-.02],[xx+.105,y,z-.02]],null,'#627581',2.6);
      }
      quad([[x,.36,z-.05],[x,.65,z-.05],[X,.65,z-.05],[X,.36,z-.05]],'#2b3a43');
      for(let j=0;j<9;j++){
        const a=x+w*j/9,c=j%2?'#fbf4dd':'#c64f3e';
        quad([[a,b,z-.045],[a+.24,b,z-.045],[a+.24,b+.10,z-.045],[a,b+.10,z-.045]],c);
      }
      for(const a of [x+.23,X-.23]){
        const [u,v]=q(a,.55,z-.13);
        p.ellipse(u,v,5,3.8,'#d95140','#8f332b');
      }
      return;
    }
    const roofZ=z+l*.38, roofEnd=d-l*.19, cabX=x+.16,cabY=X-.16;
    const paint=color;
    quad([[x,b,z],[x,.81,z],[x,.81,d],[x,b,d]],'#176583','#0c354f',1.15);
    quad([[X,b,z],[X,.82,z],[X,.82,d],[X,b,d]],'#277d9a','#0c354f',1.15);
    quad([[x,.82,d],[X,.82,d],[cabY,h,roofEnd],[cabX,h,roofEnd]],'#729aa6','#25566a',1);
    if(camX>cx){
      quad([[X,.82,z+.55],[X,.82,d-.53],[cabY,h,roofEnd],[cabY,h,roofZ]],'#27677f','#1a435a',1.2);
      quad([[X-.015,.94,z+1.34],[X-.015,.94,d-.89],[cabY-.01,h-.09,roofEnd-.1],[cabY-.01,h-.09,roofZ+.10]],'#426073','#8ba9af',1);
      quad([[X-.01,.93,z+2.39],[cabY-.01,h-.07,z+2.38]],null,'#20475c',1.4);
    }
    quad([[x,.80,z],[X,.80,z],[cabY,h,roofZ],[cabX,h,roofZ]],'#73b6c5','#14445a',1.1);
    quad([[cabX,h,roofZ],[cabY,h,roofZ],[cabY,h,roofEnd],[cabX,h,roofEnd]],paint,'#164759',1);
    quad([[x,.83,z+.46],[X,.83,z+.46],[cabY-.03,h-.04,roofZ],[cabX+.03,h-.04,roofZ]],'#213e51','#6bafbd',1);
    quad([[x,b,z],[X,b,z],[X,.80,z],[x,.80,z]],'#327c92','#1d4e62',1.25);
    for(const xx of [x+.07,X-.34])quad([[xx,.55,z-.01],[xx+.25,.55,z-.01],[xx+.25,.66,z-.01],[xx,.66,z-.01]],'#e16b56');
    quad([[cx-.25,.45,z-.02],[cx+.25,.45,z-.02],[cx+.25,.55,z-.02],[cx-.25,.55,z-.02]],'#dce2d8');
  }
  const pass=ease(4,15,s)*(1-ease(18,23,s));
  const truckZ=side?18.5:close?22:26;
  const carZ=side?16.7+1.5*ease(18,22,s):
    lerp(17.5,21.4,pass)+(s>=35&&s<37.73?10*ease(35,37.7,s):0);
  const gust=ease(14.6,17.1,s)*(1-ease(19,23,s));
  const tx=1.93-gust*.57;
  if((s>7&&s<10)||(s>=35.9)){
    quad([[-2.86,.03,carZ-2],[-.42,.03,carZ-2],[-.42,.03,truckZ+9],[-2.86,.03,truckZ+9]],'#4aaf9d52');
  }
  if((s>=15&&s<18)||(s>=34&&s<35.8))quad([[-.95,.04,carZ-2],[.50,.04,carZ-2],[.50,.04,truckZ+9],[-.95,.04,truckZ+9]],'#e2723e6e');
  const vehicles=[[tx,truckZ,true,'#eee8d9'],[-1.84+(s>=28&&s<30?Math.sin(s*4)*.12:0),carZ,false,'#348dab']];
  for(const v of vehicles.sort((a,b)=>b[1]-a[1]))vehicle(...v);
  if((s>1&&s<24)||(s>26&&s<28)||(s>35&&s<39)){
    for(let j=0;j<5;j++){
      const z=truckZ+2+j*2.1+Math.sin(s*9+j)*.4;
      const [x,y]=q(tx+2.5,2.2,z),[a,b]=q(tx+6.6,2.2,z);
      p.path([[a,b],[x,y],[x+9,y-4],[x,y],[x+8,y+4]],null,'#2a566580',2.5);
    }
  }
  if(s>=23.9&&s<26.35){
    const z=74-27.6*(s-23.9), k=Math.max(7.2,z), edges=[-17,11];
    quad([[-5.75,.015,k-1],[5.65,.015,k-1],[5.65,.015,k+5],[-5.75,.015,k+5]],'#28374437');
    if(z>6){
      for(const x of [-7.2,5.4]){
        quad([[x,0,k],[x+.9,0,k],[x+.9,6.9,k],[x,6.9,k]],'#d1c8b5','#9a9d8d',1);
        quad([[x+.9,0,k],[x+.9,0,k+1],[x+.9,6.9,k+1],[x+.9,6.9,k]],'#a6a491');
      }
      quad([[edges[0],6.5,k],[edges[1],6.5,k],[edges[1],7.9,k],[edges[0],7.9,k]],'#d2c9b7','#a29a87',2);
      quad([[edges[0],6.5,k],[edges[1],6.5,k],[edges[1],6.5,k+4.2],[edges[0],6.5,k+4.2]],'#908f85');
      quad([[edges[0],7.45,k-.1],[edges[1],7.45,k-.1]],null,'#f1e9d7',3);
    }
  }
  if(s>=26.2&&s<37.5){
    for(let i=14;i>=0;i--){
      const z=11+(i*4.1+(s*6.5)%4.1),x=7.5;
      const [u,v]=q(x,0,z), [ux,uy]=q(x,4.35,z);
      p.path([[u,v],[ux,uy]],null,'#715442',Math.max(2,92/z));
      p.ellipse(ux,uy,Math.max(10,1050/z),Math.max(11,890/z),i%2?'#5c7756':'#769064','#526f51');
    }
  }
  const head=['PASSING IN A CROSSWIND','LEAVE ROOM','LARGE SIDE SURFACE','THE TRAILER CAN DRIFT','THE SIDE CATCHES WIND','THE WHOLE RIG SHIFTS','UNDER THE BRIDGE','TREES CHANGE THE WIND','HOLD YOUR LINE','AVOID RIDING BESIDE IT','PASS WITH ROOM','KEEP A FOLLOWING GAP','KEEP A FOLLOWING GAP'];
  cue(p,head[beat],48,146,beat===3?warm:ink,35);
}
