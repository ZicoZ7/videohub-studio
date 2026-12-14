import {badge,ease,ink,lerp,mask,metal,outlineCircle,random,transform,warm} from './stage.mjs';
const headlines=[
  ['Raw meat on ', 'plastic'], ['Wood and ', 'plastic'], ['Either material ', 'works'],
  ['Wood or a ', 'hard surface'], ['Wash after ', 'each use'], ['What matters is ', 'how many'],
  ['Use ', 'two boards'], ['Salad is served ', 'raw'], ['Left on the ', 'board'],
  ['Every board ', 'wears out'], ['Residue stays in ', 'grooves'], ['', 'Discard worn boards'],
  ['Wood or ', 'plastic?'],
];
function headline(p,fragments){
  p.ctx.font='730 43px "Segoe UI", Arial, sans-serif';
  const widths=fragments.map(text=>p.ctx.measureText(text).width);
  const left=(720-widths[0]-widths[1])/2;
  p.text(fragments[0],left,145,43,ink,730);
  p.text(fragments[1],left+widths[0],145,43,warm,730);
}
function table(p,cool=false){
  p.rect(0,0,720,1280,p.gradient(0,0,720,1280,[[0,cool?'#eef2f5':'#f6f1e6'],[1,cool?'#d7e5ea':'#e8dcc5']]));
  const r=random(667);for(let i=0;i<125;i++){const x=r()*720,y=r()*1280;p.ellipse(x,y,.7,.6,'#4d5d6527');}
}
function board(p,x,y,w,h,wood,wear=0,{handle=true,surface,shadow=true}={}){
  const color=wood?['#e3b982','#d7a773','#a77547','#a67b53']:
    surface==='glass'?['#d6e9ed','#9fc9d8','#91b4c1','#8bb2c0']:
    surface==='stone'?['#f6f3ed','#e1ddd4','#b9b7af','#aba89e']:
    ['#edf4f5','#e1ebf1','#a9becd','#a9bac6'];
  if(shadow)p.shadow(x+w*.51,y+h+19,w*.52,22,.21);
  p.rect(x,y+12,w,h,color[2],17,color[3]);
  p.rect(x,y,w,h,p.gradient(x,y,x+w*.61,y+h,[[0,color[0]],[1,color[1]]]),17,color[3]);
  p.rect(x+7,y+7,w-14,h-14,'#ffffff00',12,wood?'#edc191':'#f5f8f8');
  if(wood){
    const ctx=p.ctx, r=random(38);
    mask(p,x+8,y+8,w-16,h-16,12,()=>{
      for(let i=0;i<15;i++){
        const a=x+12+r()*28, b=y+11+i*(h-14)/15;
        const end=x+w-14-r()*64;
        ctx.beginPath();ctx.moveTo(a,b);
        ctx.bezierCurveTo(a+w*.22,b-3,a+w*.42,b+4,end,b-2);
        ctx.strokeStyle=i%3?'#9c71444b':'#f8d4a272';
        ctx.lineWidth=i%3?1.05:1.4;ctx.stroke();
      }
      p.ellipse(x+w*.39,y+h*.72,15,4,'#ffffff00','#986b493d');
      p.ellipse(x+w*.39,y+h*.72,9,2.5,'#ffffff00','#986b4930');
    });
  }
  if(surface==='glass')for(let i=0;i<2;i++)p.path([[x+34+i*17,y+h-15],[x+83+i*17,y+16]],null,'#f5ffffa0',3.3);
  if(surface==='stone'){
    const ctx=p.ctx;
    for(let i=0;i<2;i++){
      ctx.beginPath();ctx.moveTo(x+9,y+21+i*42);
      ctx.bezierCurveTo(x+w*.4,y+h*.18+i*30,x+w*.54,y+h*.83-i*10,x+w-16,y+h*.56+i*29);
      ctx.strokeStyle='#87949b72';ctx.lineWidth=1.5;ctx.stroke();
    }
  }
  if(handle){
    const tall=h>w;
    const left=tall?x+w*.37:x+w-55, top=tall?y+24:y+h*.32;
    const width=tall?w*.26:23,height=tall?18:h*.37;
    p.rect(left,top,width,height,wood?'#97683c':'#a6bbc9',Math.min(width,height)*.45,wood?'#a9794c':'#98afbe');
    p.path([[left+3,top+5],[left+3,top+height-5]],null,wood?'#82583355':'#87a0b04b',1.5);
  }
  const r=random(268);
  for(let i=0;i<wear;i++){
    const xx=x+25+r()*(w-115),yy=y+24+r()*(h-52);
    p.path([[xx,yy],[Math.min(xx+25+r()*145,x+w-53),Math.min(y+h-17,Math.max(y+15,yy+(r()-.52)*121))]],null,'#3e667ea0',1.7);
  }
}
function steakShape(ctx){
  ctx.beginPath();ctx.moveTo(-45,4);
  ctx.bezierCurveTo(-49,-13,-45,-27,-28,-32);
  ctx.bezierCurveTo(-17,-36,-1,-36,10,-33);
  ctx.bezierCurveTo(28,-35,45,-27,47,-11);
  ctx.bezierCurveTo(49,-4,45,0,47,6);
  ctx.bezierCurveTo(46,24,34,34,10,35);
  ctx.bezierCurveTo(-1,34,-11,37,-25,33);
  ctx.bezierCurveTo(-40,28,-46,17,-45,4);ctx.closePath();
}
function steak(p,x,y,s,split=0,incision=0){
  transform(p,x,y,s,()=>{
    const ctx=p.ctx;
    p.shadow(1,25,55,13,.19);
    function flesh(){
      steakShape(ctx);
      ctx.fillStyle=p.gradient(-33,-34,43,28,[[0,'#b6323e'],[.5,'#b12c3c'],[1,'#ab2b3b']]);ctx.fill();
      ctx.strokeStyle='#dbab9f';ctx.lineWidth=6.1;ctx.stroke();
      ctx.strokeStyle='#f4cec0';ctx.lineWidth=4.8;ctx.stroke();
      ctx.save();ctx.clip();
      const grain=[
        [-29,-14,-19,-8,-11,-17,0,-10],
        [14,-21,24,-17,32,-22,38,-15],
        [-14,13,-3,19,7,12,21,19],
        [22,10,29,4,33,12,40,6],
        [-35,17,-29,23,-24,20,-16,28],
      ];
      for(const [ax,ay,bx,by,cx,cy,dx,dy] of grain){
        ctx.beginPath();ctx.moveTo(ax,ay);ctx.bezierCurveTo(bx,by,cx,cy,dx,dy);
        ctx.strokeStyle='#e99191d1';ctx.lineWidth=1.5;ctx.stroke();
      }
      ctx.restore();
    }
    if(split>0){
      for(const side of [-1,1]){
        transform(p,0,side*split*5,1,()=>{
          mask(p,-53,side<0?-42:0,106,43,0,flesh);
          p.path([[-45,0],[46,0]],null,side<0?'#f4c3ad':'#7d2335',1.5);
        });
      }
    }else{
      flesh();
      if(incision>0)p.path([[45,0],[lerp(45,-45,incision),0]],null,'#72293a',1.7);
    }
  });
}
function protein(p,x,y,k=0,s=1){
  if(k===0){steak(p,x,y,s);return;}
  transform(p,x,y,s,()=>{
    if(k===2){
      const ctx=p.ctx;
      p.shadow(8,17,56,9,.18);
      p.path([[37,1],[59,-19],[55,-1],[59,19]],'#83adc4','#638ca3',1.2);
      ctx.beginPath();ctx.moveTo(-47,3);ctx.bezierCurveTo(-35,-15,-21,-21,-1,-20);
      ctx.bezierCurveTo(16,-20,35,-9,42,1);ctx.bezierCurveTo(32,15,13,21,-8,20);
      ctx.quadraticCurveTo(-34,18,-47,3);ctx.closePath();
      ctx.fillStyle=p.gradient(0,-21,0,23,[[0,'#91b8cd'],[.72,'#9dbfce'],[1,'#b7d2dd']]);ctx.fill();ctx.strokeStyle='#648da2';ctx.lineWidth=1.4;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-25,-15);ctx.quadraticCurveTo(-19,2,-27,17);ctx.strokeStyle='#6893a8';ctx.stroke();
      ctx.beginPath();ctx.moveTo(-36,10);ctx.quadraticCurveTo(-3,28,34,8);ctx.strokeStyle='#d7eaf0';ctx.lineWidth=1.8;ctx.stroke();
      p.ellipse(-35,-3,3.4,3.5,ink);p.ellipse(-36,-4,1.15,1.15,'#e4efeb');
    } else {
      p.shadow(9,27,61,12,.19);
      transform(p,34,-5,1,()=>{
        p.rect(-7,-5,34,12,'#f2ead6',5,'#d5cbb3');
        p.ellipse(26,-5,8,7,'#fff3db','#eee0c8');p.ellipse(27,6,8,7,'#fff3db','#eee0c8');
      },-.18);
      const ctx=p.ctx;
      ctx.beginPath();ctx.moveTo(-43,2);ctx.bezierCurveTo(-45,-16,-29,-29,-11,-30);
      ctx.bezierCurveTo(13,-33,35,-24,38,-10);ctx.bezierCurveTo(42,9,25,23,10,29);
      ctx.bezierCurveTo(-15,40,-39,29,-43,2);
      ctx.fillStyle=p.gradient(0,-32,0,35,[[0,'#f4bc9e'],[.57,'#f0b399'],[1,'#e9a98d']]);ctx.fill();ctx.strokeStyle='#d59983';ctx.lineWidth=1.4;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-33,-7);ctx.bezierCurveTo(-25,-20,-10,-25,10,-21);ctx.strokeStyle='#ffdbc3';ctx.lineWidth=3.5;ctx.stroke();
      for(const [a,b] of [[-24,8],[-11,17],[1,4],[15,13],[-9,-6]])p.ellipse(a,b,1.25,1.3,'#d48c777e');
    }
  });
}
function veg(p,x,y,s=1){
  transform(p,x,y,s,()=>{
    const ctx=p.ctx;
    p.shadow(-3,43,67,12,.15);
    ctx.beginPath();ctx.moveTo(-57,23);ctx.bezierCurveTo(-75,9,-74,-26,-47,-42);
    ctx.bezierCurveTo(-32,-54,-16,-54,4,-52);ctx.bezierCurveTo(34,-56,57,-39,53,-17);
    ctx.bezierCurveTo(56,4,40,23,26,32);ctx.bezierCurveTo(1,41,-38,37,-57,23);
    ctx.fillStyle=p.gradient(-55,-46,39,39,[[0,'#86bf58'],[.65,'#7fba54'],[1,'#79b451']]);ctx.fill();
    ctx.strokeStyle='#62934b';ctx.lineWidth=2;ctx.stroke();
    p.path([[-61,12],[-25,-3],[5,-14],[43,-27]],null,'#cce79c',3.6);
    for(const [a,b,c,d] of [[-38,1,-46,-26],[-12,-10,-14,-39],[13,-19,18,-36],[-31,3,-17,24],[-1,-7,13,24]]){
      p.path([[a,b],[c,d]],null,'#b0d784',1.9);
    }
    for(const [u,v,r,turn] of [[52,22,25,.67],[54,-22,22,-.54]]){
      p.ellipse(u,v,r,r,'#d44c3c','#b94c3e');p.ellipse(u,v,r-3,r-3,'#ed6a51');
      for(let j=0;j<3;j++){
        const a=turn+j*Math.PI*2/3;
        transform(p,u+9*Math.cos(a),v+9*Math.sin(a),1,()=>{
          p.ellipse(0,0,7.1,5.3,'#f4a581');
          p.ellipse(.8,-1.9,2.0,1.4,'#ffd0a1');p.ellipse(2.8,.9,1.65,1.2,'#ffc89b');
        },a);
      }
      p.ellipse(u,v,3.8,3.2,'#f7ab82');
    }
    for(const [u,v,r] of [[-41,36,20],[17,45,21]]){
      p.ellipse(u,v,r,r,'#517a3f','#426938');p.ellipse(u,v,r-2.5,r-2.5,'#cee69c');
      p.ellipse(u,v,r-7,r-7,'#d6e8ae');
      for(let j=0;j<7;j++){
        const a=j*Math.PI*2/7;
        transform(p,u+8*Math.cos(a),v+8*Math.sin(a),1,()=>p.ellipse(0,0,2.55,1.9,'#a1c276'),a);
      }
    }
  });
}
function produce(p,x,y,kind,s=1){
  transform(p,x,y,s,()=>{
    const ctx=p.ctx;
    p.shadow(1,25,51,11,.19);
    if(kind==='apple'){
      ctx.beginPath();ctx.moveTo(0,-23);ctx.bezierCurveTo(-28,-39,-47,-15,-44,12);
      ctx.bezierCurveTo(-38,37,-20,38,-4,32);ctx.bezierCurveTo(25,45,44,25,44,1);ctx.bezierCurveTo(44,-27,18,-36,0,-23);
      ctx.fillStyle=p.gradient(-29,-29,30,28,[[0,'#d94d41'],[1,'#cd4038']]);ctx.fill();ctx.strokeStyle='#a83e34';ctx.lineWidth=1.65;ctx.stroke();
      p.ellipse(-23,-7,7.5,12.6,'#e98672');p.path([[0,-24],[4,-37],[7,-44]],null,'#6e4b31',4);
      p.path([[6,-36],[22,-46],[34,-42],[27,-33],[14,-32]],'#6e9957','#587948',1.2);
    }else if(kind==='carrot'){
      ctx.beginPath();ctx.moveTo(-59,23);ctx.quadraticCurveTo(-26,-1,39,-21);ctx.quadraticCurveTo(51,-20,52,0);
      ctx.quadraticCurveTo(24,13,-59,23);ctx.closePath();
      ctx.fillStyle=p.gradient(0,-20,0,25,[[0,'#ee994f'],[1,'#de8741']]);ctx.fill();ctx.strokeStyle='#bd7b42';ctx.lineWidth=1.35;ctx.stroke();
      for(const [a,b] of [[-28,14],[-10,5],[13,-2],[34,-9]])p.path([[a,b],[a+4,b+4]],null,'#aa673eaa',1.5);
      for(const [a,b] of [[63,-42],[76,-20],[76,-2]])p.path([[48,-11],[57,-17],[a,b]],null,'#5f9a51',4.7);
    }else{
      ctx.beginPath();ctx.moveTo(-52,18);ctx.lineTo(-52,3);ctx.bezierCurveTo(-57,-28,-22,-34,13,-31);ctx.bezierCurveTo(41,-28,55,-10,54,14);ctx.quadraticCurveTo(54,23,39,23);ctx.lineTo(-41,23);ctx.quadraticCurveTo(-52,23,-52,18);
      ctx.fillStyle=p.gradient(0,-32,0,23,[[0,'#c58d48'],[.60,'#d4a45e'],[1,'#dcb47b']]);ctx.fill();ctx.strokeStyle='#ad7c42';ctx.lineWidth=1.75;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-42,10);ctx.quadraticCurveTo(-44,-18,-22,-23);ctx.strokeStyle='#e2b87a';ctx.stroke();
      for(const a of [-25,2,28])p.path([[a-8,4],[a,0],[a+12,-16]],null,'#f3d6a0',4.3);
      const r=random(60);for(let i=0;i<15;i++)p.ellipse(-41+r()*81,-11+r()*26,1.05,.65,'#a76f3440');
    }
  });
}
function knife(p,x,y,a=0,s=1){
  transform(p,x,y,s,()=>{
    const c=p.ctx;
    p.shadow(-34,11,135,12,.17);
    c.beginPath();c.moveTo(-182,9);c.quadraticCurveTo(-174,-5,-132,-13);
    c.quadraticCurveTo(-103,-18,28,-17);c.lineTo(33,12);c.quadraticCurveTo(-104,15,-182,9);
    c.fillStyle=metal(p,-19,34);c.fill();c.strokeStyle='#91a3af';c.lineWidth=1.4;c.stroke();
    p.path([[-175,9],[-133,10],[-70,11],[28,10]],null,'#f4f9f5',1.8);
    p.path([[-158,0],[-129,-8],[-101,-10],[11,-10]],null,'#edf4f7a9',1.2);
    p.rect(17,-17,15,29,'#a0b4c2',2,'#95aabc');
    p.rect(27,-16,101,30,p.gradient(0,-16,0,14,[[0,'#234960'],[1,'#112d41']]),8,'#102d41');
    for(const x of [49,76,103]){p.ellipse(x,-1,3.8,3.8,'#b0c7d5','#7697ac');p.ellipse(x-1,-2,1.2,1.2,'#f1f5f3');}
  },a);
}
function spots(p,x,y,w,h,n,color='#8f6f9b'){
  const r=random(754);
  for(let i=0;i<n;i++){
    const a=x+r()*w,b=y+r()*h;
    p.ellipse(a,b,4+r()*5,3+r()*3,color,'#f3e1eb');
  }
}
function wipe(p,x,y){
  p.shadow(x+3,y+18,58,15,.22);
  p.rect(x-48,y-18,97,38,'#dfac48',8,'#bd8338');
  p.rect(x-48,y-23,97,14,'#5d9070',5,'#386b55');
  const r=random(53);for(let i=0;i<22;i++)p.ellipse(x-40+r()*81,y-4+r()*17,.9,1,'#a974327e');
}
function scrubTrail(p,x,y,w,h,edge,n,wood){
  const r=random(754);
  mask(p,x+9,y+9,w-18,h-19,11,()=>{
    if(edge<x+w){
      const left=Math.max(x,edge);
      p.rect(left,y,w+x-left,h,wood?'#cbe3d146':'#8abed150');
      for(let i=0;i<7;i++){
        const xx=left+13+i*63, yy=y+31+(i%4)*45;
        if(xx<x+w-18){
          p.path([[xx,yy-17],[xx+4,yy-4],[xx+1,yy+11]],null,'#f1f8eead',1.6);
          p.ellipse(xx+11,yy+11,3.3,3.2,'#edf7ee','#accdd2');
        }
      }
    }
    for(let i=0;i<n;i++){
      const a=x+33+r()*(w-103),b=y+32+r()*(h-69), radius=3.2+r()*5;
      if(a>=edge)continue;
      if(i%4===0)p.ellipse(a,b,16,8,'#c8929a58');
      p.ellipse(a,b,radius,radius*.73,'#936ba9','#ecd9ed');
    }
  });
}
function plate(p,x,y){
  p.shadow(x+11,y+13,118,109,.19);
  p.ellipse(x,y+4,109,108,'#d7d7cf','#cccfc8');
  p.ellipse(x,y,109,107,p.gradient(x-69,y-100,x+54,y+95,[[0,'#ffffff'],[.8,'#fafbf8'],[1,'#eff1ec']]),'#d8dad4');
  p.ellipse(x,y,82,81,'#fdfdfb','#e1e4e0');
}
const cluster=[[-36,-5],[-24,15],[-13,2],[-6,-25],[4,8],[16,-8],[26,18],[35,-15],[42,4]];
function residue(p,x,y,indices){
  for(const index of indices){
    const [a,b]=cluster[index], r=5+index%3;
    p.ellipse(x+a,y+b,r,r,'#865cb2','#fff7ea');
    p.ellipse(x+a-2,y+b-2,1.6,1.35,'#d0a5df');
  }
}
function flame(p,x,y,crossed){
  transform(p,x,y,1,()=>{
    const ctx=p.ctx;
    ctx.beginPath();ctx.moveTo(-20,15);ctx.quadraticCurveTo(-36,-1,-16,-21);ctx.quadraticCurveTo(-13,-8,-7,-8);ctx.quadraticCurveTo(2,-19,-3,-38);ctx.quadraticCurveTo(32,-18,26,8);ctx.quadraticCurveTo(21,29,-3,29);ctx.quadraticCurveTo(-16,27,-20,15);
    ctx.fillStyle='#dc7450';ctx.fill();p.ellipse(1,10,10,14,'#f1bc68');
    if(crossed){p.ellipse(0,-2,40,40,'#ffffff00',ink);p.path([[-29,-31],[28,28]],null,ink,4.8);}
  });
}
const scores=[
  [1188,1206,.13,.29,.71,.61],[1207,1222,.65,.18,.27,.74],
  [1223,1236,.21,.71,.82,.32],[1237,1252,.43,.16,.73,.75],
  [1253,1268,.72,.66,.16,.47],[1269,1284,.25,.18,.61,.71],
  [1285,1293,.33,.80,.82,.53],
];
function scoredSurface(p,f,x,y,w,h,drawKnife,options){
  board(p,x,y,w,h,false,0,options);
  for(const [i,[start,end,ax,ay,bx,by]] of scores.entries()){
    const a=ease(start+4,end,f), x1=x+w*ax, y1=y+h*ay;
    const x2=lerp(x1,x+w*bx,a),y2=lerp(y1,y+h*by,a);
    if(a>0){
      p.path([[x1,y1+1.8],[x2,y2+1.8]],null,'#eff6f7',2.6);
      p.path([[x1,y1],[x2,y2]],null,'#56748a',1.65);
      if(i%2===0){
        const dx=(i%3-1)*12,dy=i%4===0?10:-10;
        p.path([[lerp(x1,x2,.73)+dx,lerp(y1,y2,.73)+dy],[x2+dx,y2+dy-4]],null,'#7090a369',1.25);
      }
    }
    const enter=i===0?1184:start;
    if(drawKnife&&f>=enter&&f<=end){
      const angle=Math.atan2((by-ay)*h,(bx-ax)*w)+Math.PI;
      const handoff=ease(enter,start+4,f);
      const previous=scores[i-1];
      const previousAngle=previous?Math.atan2((previous[5]-previous[3])*h,(previous[4]-previous[2])*w)+Math.PI:Math.PI;
      const delta=angle-previousAngle;
      const facing=previousAngle+Math.atan2(Math.sin(delta),Math.cos(delta))*handoff;
      const tipX=lerp(previous?x+w*previous[4]:-17,x2,handoff);
      const tipY=lerp(previous?y+h*previous[5]:y+h*.21,y2,handoff)-13*Math.sin(Math.PI*handoff);
      const size=.63;
      knife(p,tipX+size*(182*Math.cos(facing)+9*Math.sin(facing)),
        tipY+size*(182*Math.sin(facing)-9*Math.cos(facing)),facing,size);
    }
  }
}
function discardedBoards(p,f){
  const ctx=p.ctx, x=326, lip=680;
  const alpha=lerp(.44,1,ease(1370,1375,f));
  ctx.save();ctx.globalAlpha=alpha;
  p.shadow(x+1,897,128,13,.23);
  p.rect(211,560,230,144,p.gradient(211,561,441,695,[[0,'#6a8493'],[1,'#698593']]),25,'#5b7382');
  p.rect(224,573,205,121,p.gradient(224,573,424,692,[[0,'#839aa6'],[1,'#7a919f']]),17);
  p.ellipse(x,lip,120,21,'#203440','#849ca8');
  ctx.restore();

  // The full board carries over from the close-up, tips over the opening,
  // then passes behind the front lip.
  const tilt=ease(1370,1376,f), drop=ease(1375,1383,f), settle=ease(1383,1394,f);
  const wide=lerp(472,355,tilt)-126*drop, high=lerp(201,137,tilt)-48*drop;
  transform(p,lerp(352,380,drop),lerp(466,418,tilt)+242*drop-8*settle,1,()=>{
    scoredSurface(p,1294,-wide/2,-high/2,wide,high,false,{shadow:false});
  },-.69*tilt-.61*drop+.02*settle);
  if(f>=1401){
    const wood=ease(1401,1419,f), rock=ease(1409,1425,f);
    transform(p,lerp(230,274,wood),lerp(482,662,wood),1,()=>{
      board(p,-113,-45,226,90,true,14,{shadow:false});
    },lerp(-1.57,-1.81,rock));
  }

  ctx.save();ctx.globalAlpha=alpha;
  ctx.beginPath();ctx.moveTo(206,lip);
  ctx.quadraticCurveTo(210,719,221,884);
  ctx.quadraticCurveTo(222,892,234,893);
  ctx.lineTo(419,893);ctx.quadraticCurveTo(431,892,432,884);
  ctx.lineTo(446,lip);
  ctx.bezierCurveTo(420,712,232,713,206,lip);ctx.closePath();
  ctx.fillStyle=p.gradient(207,685,444,768,[[0,'#627d8d'],[.22,'#546e7e'],[1,'#536b7c']]);
  ctx.fill();ctx.strokeStyle='#698494';ctx.lineWidth=1.7;ctx.stroke();
  ctx.beginPath();ctx.moveTo(207,681);ctx.bezierCurveTo(232,709,419,709,445,681);
  ctx.strokeStyle='#90a6ae';ctx.lineWidth=3.5;ctx.stroke();
  ctx.beginPath();ctx.moveTo(218,707);ctx.quadraticCurveTo(226,817,230,876);
  ctx.strokeStyle='#89a6b254';ctx.lineWidth=9;ctx.stroke();
  p.rect(296,885,56,13,'#334e5e',5,'#496571');
  ctx.restore();
}
export function boards(p,f,beat){
  table(p,beat===5||beat===6);
  if(beat!==0||f>=12)headline(p,beat===8&&f>=1135?['Onto the ', 'salad']:headlines[beat]);
  if(beat===0){
    board(p,45,413,560,245,false);
    const sweep=ease(2,35,f), release=ease(36,60,f);
    steak(p,275,509,1.83,ease(33,52,f),ease(22,34,f));
    knife(p,lerp(592,321,sweep)-1*release,lerp(528,499,ease(4,26,f))+88*release,0,.97);
    return;
  }
  if(beat>=1&&beat<=4){
    const mini=beat===3;
    const x=mini?346:94,w=mini?241:469,h=mini?113:209;
    const top=mini?313:321, bottom=mini?529:654;
    board(p,x,top,w,h,false);
    board(p,mini?46:x,bottom,w,h,true);
    if(beat===1){
      steak(p,288,392,1.52,1);
      knife(p,349,473,0,.79);
      const specks=Math.round(9*ease(101,128,f));
      if(f<140)spots(p,154,693,335,112,specks);
      else spots(p,154,693,335,112,9,'#a5794e');
    }
    if(beat===2&&f>=200){
      for(const y of [top,bottom]){
        p.ellipse(x+w-44,y+35,22,22,'#428ea0','#e8f5ef');
        p.path([[x+w-54,y+35],[x+w-47,y+42],[x+w-32,y+27]],null,'#f5fbf7',3.3);
      }
    }
    if(mini){
      if(f>=289)p.text('Wood',166,679,24,ink,700,'center');
      if(f>=325)p.text('Hard surface',467,292,24,ink,700,'center');
      if(f>=356)p.text('Plastic',467,458,22,ink,650,'center');
      if(f>370){board(p,346,529,241,113,false,0,{surface:'glass'});p.text('Glass',467,675,22,ink,650,'center');}
      if(f>408){board(p,346,736,241,113,false,0,{surface:'stone'});p.text('Stone',467,883,22,ink,650,'center');}
    }
    if(beat===4){
      const upper=lerp(523,146,ease(448,486,f));
      const lower=lerp(109,522,ease(542,602,f));
      scrubTrail(p,x,top,w,h,upper-47,17,false);
      const ctx=p.ctx;
      ctx.save();ctx.translate(x+w,0);ctx.scale(-1,1);
      scrubTrail(p,0,bottom,w,h,f<542?w:x+w-(lower+38),16,true);
      ctx.restore();
      if(f<523)wipe(p,upper,top+89);
      else if(f>=535&&f<610)wipe(p,lower,bottom+92);
      if(f>=567)p.text('Hot, soapy water',360,top+h+69,24,ink,650,'center');
    }
    return;
  }
  if(beat===5||beat===6){
    const a=ease(699,737,f);
    board(p,96,331+139*(1-a),468,207,true,0,{handle:false});
    if(f>699)board(p,96,663+91*(1-a),468,207,true,0,{handle:false});
    if(f>=802){p.ellipse(77,299,9,9,'#b75054');p.text('Raw meat, poultry, seafood',93,307,26,ink,700);}
    if(f>=829)protein(p,181,432,0,1.08*ease(826,838,f));
    if(f>=850)protein(p,317,437,1,.94*ease(847,863,f));
    if(f>=866)protein(p,468,434,2,1.08*ease(864,877,f));
    if(f>=916){p.ellipse(77,634,9,9,'#649357');p.text('Fruit, vegetables, bread',93,642,26,ink,700);}
    if(f>=929)produce(p,179,768,'apple',1.04*ease(925,939,f));
    if(f>=950)produce(p,319,768,'carrot',.96*ease(946,961,f));
    if(f>=979)produce(p,486,771,'bread',1.07*ease(975,989,f));
    return;
  }
  if(beat===7){flame(p,326,322,f>=1039);veg(p,312,502,1.69);plate(p,326,826);return;}
  if(beat===8){
    const shift=ease(1113,1140,f), boardX=lerp(194,62,shift);
    const onto=ease(1110,1127,f), off=ease(1128,1171,f);
    const foodX=lerp(316,241,onto)+83*off, foodY=lerp(350,539,onto)+280*off;
    board(p,boardX,391,530,239,true);plate(p,326,826);
    const soilX=boardX+138, soilY=517;
    p.ellipse(soilX-3,soilY-17,58,34,'#c6797177');
    const transfer=f>=1132;
    residue(p,soilX,soilY,transfer?[0,2,5,8]:[0,1,2,3,4,5,6,7,8]);
    if(f<1107)protein(p,soilX-10-240*ease(1087,1106,f),soilY+2,1,1.19);
    veg(p,foodX,foodY,1.25);
    if(transfer)residue(p,foodX-3,foodY+2,[1,3,4,6,7]);
    return;
  }
  if(beat===9||beat===10){
    const lift=beat===10?ease(1295,1305,f):0, x=lerp(82,116,lift),y=lerp(466,366,lift),w=lerp(541,472,lift),h=lerp(224,201,lift);
    scoredSurface(p,f,x,y,w,h,beat===9);
    if(beat===10&&f>=1304){
      p.ctx.save();p.ctx.globalAlpha=1-ease(1361,1369,f);
      const sx=x+w*.62,sy=y+h*.56,mx=445,my=802;
      p.path([[sx,sy],[mx,701]],null,ink,2.4);p.ellipse(sx,sy,11,11,'#ffffff05',ink);
      outlineCircle(p,mx,my,134,()=>{
        p.path([[309,779],[356,779],[374,839],[401,839],[421,779],[473,779],[493,848],[520,848],[538,779],[586,779],[586,947],[309,947]],'#a9c4d4',ink,2.5);
        for(const [x,y] of [[372,811],[383,829],[487,814],[500,837],[515,837]])p.ellipse(x,y,7.2,6.4,'#96749e','#745584');
        if(f>=1322&&f<1362){
          const x=lerp(284,590,ease(1322,1355,f));
          wipe(p,x,759);
        }
      });
      p.ctx.restore();
    }
    return;
  }
  if(beat===11){
    discardedBoards(p,f);
    return;
  }
  board(p,123,385,184,433,true);board(p,413,385,184,433,false);
  badge(p,'Wood',148,889);badge(p,'Plastic',433,889);
}
