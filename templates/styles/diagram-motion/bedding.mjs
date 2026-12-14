import {badge,camera,clock,cue,ease,floor,ink,lerp,mask,metal,outlineCircle,random,teal,tint,transform,warm} from './stage.mjs';

function fabric(p,x,y,w,h,seed,shade='#5d91ac'){
  mask(p,x,y,w,h,7,()=>{
    const rng=random(seed);
    for(let i=0;i<270;i++){
      const xx=x+rng()*w,yy=y+rng()*h;
      p.path([[xx,yy],[xx+5+rng()*28,yy+(rng()-.55)*3]],null,i%4?shade+'43':'#ffffff66',.7+rng());
    }
    for(let line=0;line<h;line+=19)p.path([[x,y+line],[x+w,y+line]],null,shade+'27',.6);
  });
}
function marks(p,count,f,open=false){
  const rng=random(509);
  for(let i=0;i<count;i++){
    const x=156+rng()*400,y=282+rng()*635,z=2+rng()*7;
    if(i%4===0){
      p.ellipse(x,y,z,z*.67,'#f0c775','#886d48');
      p.ellipse(x-z*.15,y-z*.22,z*.39,z*.19,'#fff7cc');
    }else if(i%4===1&&count>39){
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        p.path([[x,y],[x+Math.cos(a)*z*1.7,y+Math.sin(a)*z*1.7]],null,'#667786bd',1.1);
      }
      p.ellipse(x,y,z*.5,z*.5,'#8498a2');
    }else if(i%4===2&&count>56){
      const ctx=p.ctx;
      ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+8,y-12,x-18,y+15,x+18,y+z*4);
      ctx.strokeStyle='#314858';ctx.lineWidth=2.3;ctx.stroke();
    }else {
      const color=open&&y<444?'#5b9094':'#dcc6a0';
      p.ellipse(x,y,z*.65,z*.41,color,'#a0a38c');
    }
  }
}
function set(p,count,f,damp=0){
  p.shadow(362,650,265,490,.35);
  p.wood(91,226,536,55,false,64);
  p.rect(93,231,531,10,'#865936',3);
  p.rect(106,263,506,724,'#b0a082',13,'#6c563e');
  p.rect(119,269,480,705,p.gradient(121,281,591,953,[[0,'#e2edf0'],[.44,'#b4d1df'],[.79,'#c3d7e0'],[1,'#80a8c0']]),16,'#a8bfcc');
  p.rect(136,280,449,661,'#ffffff00',13,'#deedf1');
  fabric(p,119,269,480,705,17);
  p.shadow(361,437,216,33,.28);
  p.rect(174,295,375,160,'#c6b598',22);
  p.rect(169,285,381,161,p.gradient(0,285,0,445,[[0,'#fffdf2'],[.45,'#f4e7cc'],[1,'#e3d0ad']]),23,'#cec1a1');
  p.rect(186,300,347,132,'#ffffff00',16,'#ded2b9');
  fabric(p,189,302,340,128,81,'#bb9769');
  if(damp>0){
    const c=p.ctx,g=c.createRadialGradient(357,359,3,357,359,106*damp+7);
    g.addColorStop(0,'#376e8dc0');g.addColorStop(.72,'#739bbfb0');g.addColorStop(1,'#8ab2c200');
    p.ellipse(357,359,106*damp+7,64*damp+5,g);
    const r=random(91);
    for(let i=0;i<25;i++){
      const a=r()*6.283,k=(.43+r()*.57)*damp;
      p.ctx.beginPath();p.ctx.moveTo(358+Math.cos(a)*32,360+Math.sin(a)*17);
      p.ctx.quadraticCurveTo(360+130*Math.cos(a)*k,355+62*Math.sin(a)*k,357+141*Math.cos(a)*k,360+80*Math.sin(a)*k);
      p.ctx.lineWidth=1.8;p.ctx.strokeStyle='#496475';p.ctx.stroke();
    }
  }
  marks(p,count,f,damp>.28);
  p.shadow(360,944,244,86,.28);
  p.rect(103,807,518,185,p.gradient(0,805,0,997,[[0,'#295b72'],[.2,'#1c465d'],[1,'#0c2e49']]),8,'#153b50');
  fabric(p,103,807,518,185,551,'#97bac7');
  for(let x=122;x<605;x+=58)p.path([[x,833],[x,981]],null,'#6793aa57',.9);
  for(let y=837;y<985;y+=43)p.path([[116,y],[610,y]],null,'#7ba7b653',.9);
  p.rect(101,809,518,17,'#487b93',5);
  for(const x of [28,629]){
    p.shadow(x+35,339,42,17,.25);
    p.wood(x,258,65,71,true,x);
  }
  p.ellipse(60,288,24,24,'#f1e4c6','#a48b62');
  p.ellipse(60,288,7,7,'#e1cba1');
  p.rect(642,270,24,46,'#16415d',4,'#4c7a91');
  p.ellipse(674,283,11,11,'#d9eaf0','#91b5c5');
}

function machine(p,f,beat){
  const pan=ease(1165,1193,f);
  p.rect(0,0,720,1280,'#82b4cb');
  p.rect(0,0,720,1103,p.gradient(0,0,720,1000,[[0,'#76abc4'],[1,'#4d91b5']]));
  for(let x=0;x<720;x+=57)p.path([[x,0],[x,1098]],null,'#3b789c85',1.5);
  for(let y=0;y<1100;y+=55)p.path([[0,y],[720,y]],null,'#3f83a791',1.5);
  floor(p,1032,true);p.rect(0,1023,720,13,'#efe2c7');
  const s=lerp(1,.73,pan);
  transform(p,360,1037,s,()=>{
    p.shadow(28,-2,302,34,.41);
    p.path([[-224,-565],[191,-565],[228,-545],[-189,-545]],'#fcf9e8','#9da29c',1);
    p.path([[207,-546],[228,-545],[228,-18],[207,0]],'#aeb9b4','#869592',1.25);
    p.rect(-224,-548,437,548,p.gradient(-224,-548,213,0,[[0,'#fffdf1'],[.56,'#efeadb'],[1,'#d1d4c8']]),12,'#8c9b99');
    p.rect(-213,-532,413,96,'#e3e1d5',8,'#b9c1b8');
    p.rect(-192,-513,179,35,'#c4c9bb',4,'#a8b4ad');p.rect(-190,-471,178,21,'#25404f',3);
    p.text(f<1084?'READY':'WASH',-183,-456,14,'#c7e1c7');
    p.ellipse(105,-485,37,37,metal(p,-522,75),'#828f93');p.ellipse(105,-485,29,29,'#f7f4e5');
    const a=ease(1084,1130,f)*1.8-.8;
    p.path([[105,-485],[105+Math.sin(a)*23,-485-Math.cos(a)*23]],null,warm,3);
    p.text('COLD',38,-533,15,ink);p.text('HOT',147,-510,15,warm);
    p.ellipse(-7,-242,163,163,metal(p,-406,324),'#81979e');
    p.ellipse(-7,-242,137,137,'#183e51','#64848e');
    p.ellipse(-7,-242,121,121,p.gradient(-92,-351,93,-155,[[0,'#7499a6'],[.42,'#3b677b'],[1,'#173344']]));
    outlineCircle(p,-7,-242,111,()=>{
      transform(p,-7,-242,1,()=>{
        for(let j=0;j<18;j++){
          const a=j*Math.PI/9;
          p.ellipse(Math.cos(a)*83,Math.sin(a)*83,4,4,'#b8c2bd');
          p.ellipse(Math.cos(a)*95,Math.sin(a)*95,3.7,3.7,'#5b7e8d');
        }
        p.rect(-66,-66,126,108,'#b9c8b9',19,'#a0b0a5');
        p.rect(-44,-52,100,68,'#d6e1d5',13,'#9caaa1');
        fabric(p,-62,-55,117,96,27,'#657f87');
      },f>1066?f*.071:0);
    });
    p.path([[-102,-271],[-90,-305],[-64,-326],[26,-342]],null,'#dbe9e376',6);
    p.rect(-158,-257,16,74,'#d0dcda',7,'#9badab');
    p.rect(-202,-7,36,13,'#314955',3);p.rect(160,-7,37,13,'#314955',3);
  });
  if(beat===11){cue(p,'WASH BY THE CARE LABEL',50,143);badge(p,'Hot cycle if permitted',52,244,teal);}
  else{cue(p,'WASHING FREQUENCY',50,151);badge(p,'Weekly',60,273);if(f>1214)badge(p,'Every two weeks',60,352);if(f>1254)badge(p,'Monthly',60,431);}
}

export function bedding(p,f,beat){
  if(beat>=11){machine(p,f,beat);return;}
  const t=f/30;
  const lights=beat===2||beat===3||((beat===5||beat===9)&&Math.floor((t-12)*1.3)%2===1);
  const count=Math.round(lerp(0,27,ease(183,240,f))+lerp(0,126,ease(294,552,f)));
  const zoom=1+.32*ease(545,568,f)-.31*ease(806,840,f);
  const damp=ease(655,700,f)*(1-ease(806,851,f));
  if(beat===8){
    floor(p,0);
    transform(p,-5,350,.51,()=>set(p,count,f,1));
    transform(p,356,350,.51,()=>set(p,count,f,0));
    p.path([[358,220],[358,1095]],null,'#fff1d6',3);
    badge(p,'Damp pillow',43,310);badge(p,'Dry pillow',408,310);
  }else{
    camera(p,360,590,zoom,()=>{floor(p,-260);set(p,count,f,damp);});
  }
  if(lights)tint(p,'#193d5e',.40);
  if(beat===9){
    const amount=ease(868,902,f)*(1-.83*ease(966,1006,f));
    const g=p.ctx.createRadialGradient(358,392,1,358,392,117);
    g.addColorStop(0,'#eeab4dbd');g.addColorStop(1,'#dfa14c00');
    p.ctx.save();p.ctx.globalAlpha=amount;
    p.ellipse(358,392,117,58,g);
    p.ctx.restore();
    if(f>=899&&f<971)p.leader('Residue on pillow',401,389,409,526,warm);
  }
  if(beat===1||beat===3||beat===7&&f>727&&f<780){
    const ax=beat===7?363:360, ay=beat===1?477:beat===3?570:430;
    p.path([[ax,ay],[463,396]],null,'#244b62',2.5);p.ellipse(ax,ay,8,8,'#e1edf2',ink);
    const inAt=beat===1?85:beat===3?256:725;
    const radius=lerp(34,116,ease(inAt,inAt+9,f));
    outlineCircle(p,526,339,radius,()=>{
      p.rect(403,216,246,246,'#9dbed0');
      for(let j=-9;j<=9;j++){
        p.path([[526+j*15,207],[526+j*15,465]],null,'#4e85a9a3',2.4);
        p.path([[394,337+j*15],[657,337+j*15]],null,'#5294b3ad',2.2);
      }
      for(let j=0;j<12;j++){
        const a=j*2.399, r=j*7;
        p.ellipse(526+Math.cos(a)*r,340+Math.sin(a)*r,8,5,j%2?'#d8b574':'#e1cf9e','#9b927b');
      }
    });
  }
  if(beat===10){
    const shrink=ease(1044,1056,f);
    transform(p,357,547,1-shrink*.76,()=>{p.rect(-205,-186,410,372,'#a6c7d6',32);p.rect(-150,-65,299,174,'#ddd5bc',20);});
  }
  const words=['THE SHEETS LOOK CLEAN','LOOK CLOSER','FIRST NIGHT','BACTERIA IN THE WEAVE','DUST AND PET HAIR','RESIDUE BUILDS UP','A WEEK ON THE SHEETS','WET HAIR','DAMP AND DRY','DAY TO NIGHT','REMOVE THE LINEN'];
  if(beat!==8)cue(p,words[beat],46,128,warm,34);
  if(beat===5)badge(p,'Night '+Math.min(7,2+Math.floor((f-377)/25)),52,193);
  if(beat===9)badge(p,f>963?'Before bed':'Morning',480,235,teal);
}
