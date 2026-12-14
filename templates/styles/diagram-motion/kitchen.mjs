import {badge,bench,camera,clock,cue,ease,floor,ink,lerp,mask,metal,outlineCircle,random,teal,transform,warm} from './stage.mjs';

function steam(p,x,y,t,count=4){
  const c=p.ctx;
  for(let i=0;i<count;i++){
    const a=x+(i-(count-1)/2)*44, b=y-10+(i%2)*13;
    c.beginPath();c.moveTo(a,b);
    c.bezierCurveTo(a-22,b-38,a+31*Math.sin(t*1.8+i),b-66,a+10*Math.cos(t+i),b-100);
    c.strokeStyle='#faf9e4c9';c.lineWidth=5.6;c.stroke();
  }
}
function bowl(p,x,y,s,water=0,color='#5592af',hot=false,t=0,section=false){
  transform(p,x,y,s,()=>{
    p.shadow(5,21,211,46,.35);
    const c=p.ctx;
    if(section){
      c.beginPath();c.moveTo(-218,-171);c.quadraticCurveTo(-189,17,0,20);c.quadraticCurveTo(177,18,217,-171);c.closePath();
      c.fillStyle=metal(p,-172,194);c.fill();c.save();c.clip();
      c.beginPath();c.moveTo(-192,-157);c.quadraticCurveTo(-170,3,0,4);c.quadraticCurveTo(165,5,192,-157);
      c.fillStyle=color;c.fill();c.restore();
      p.path([[-203,-157],[203,-157]],null,'#e8eef0',7);
    }else{
      c.beginPath();c.moveTo(-221,-171);c.bezierCurveTo(-205,-79,-174,5,-111,20);c.bezierCurveTo(-52,30,56,30,115,19);c.bezierCurveTo(183,3,208,-91,221,-171);c.closePath();
      c.fillStyle=p.gradient(-214,0,221,0,[[0,'#6c879a'],[.19,'#c1d1d8'],[.34,'#f0f4f1'],[.48,'#dbe4e7'],[.74,'#9bb1bd'],[1,'#80939f']]);c.fill();c.strokeStyle='#647785';c.lineWidth=2.5;c.stroke();
      p.ellipse(0,-171,221,70,'#c1ced3','#617687');
      p.ellipse(0,-173,213,63,p.gradient(0,-223,0,-108,[[0,'#8fa6b4'],[.46,'#bacad2'],[1,'#718995']]),'#f2f3ea');
      if(water){
        p.ellipse(0,lerp(-128,-170,water),lerp(168,206,water),lerp(22,52,water),p.gradient(0,-209,0,-112,[[0,color],[1,hot?'#dca96e':'#2e6e94']]),'#d7e1d9');
        c.beginPath();c.ellipse(-11,-163,182,42,0,Math.PI*1.13,Math.PI*1.81);c.strokeStyle='#ecf0ddbd';c.lineWidth=3;c.stroke();
      }
      for(let j=0;j<13;j++){
        const yy=-103+j*8,len=lerp(192,116,j/12);
        c.beginPath();c.moveTo(-len,yy);c.quadraticCurveTo(0,yy+34,len,yy);
        c.strokeStyle=j%3?'#f4faf823':'#5b748637';c.lineWidth=1.2;c.stroke();
      }
    }
    if(hot)steam(p,0,-191,t);
  });
}
function food(p,x,y,s=1,closed=true,a=0){
  transform(p,x,y,s,()=>{
    p.shadow(4,5,147,19,.24);
    p.rect(-151,-82,301,107,'#eff4ed',15,'#b4c6c9');
    p.rect(-142,-73,284,88,'#e5ece8',11,'#f8fcf4');
    for(const x of [-71,71]){
      p.ellipse(x,-26,55,37,'#ebae9a','#d98375');
      p.ellipse(x+1,-28,49,30,'#f1bba7');
      p.path([[x-37,-36],[x-1,-46],[x+36,-32]],null,'#ffe3c7b9',2.3);
    }
    p.rect(-141,-76,281,10,closed?'#7ba991':'#c1b5aa',4,'#97afa8');
    for(let i=-135;i<140;i+=9)p.path([[i,-78],[i,-68]],null,'#f7fbf3a4',.7);
  },a);
}
function tap(p,x,y){
  p.path([[x+142,y],[x+44,y],[x+28,y+4],[x+20,y+18],[x+20,y+46]],null,'#547587',21);
  p.path([[x+142,y-2],[x+43,y-2],[x+29,y+3],[x+23,y+16],[x+23,y+42]],null,'#cedce0',12);
  p.rect(x+10,y+40,22,13,'#7997a7',3,'#537184');
  p.rect(x+85,y-21,14,27,'#7598ab',5);
  p.rect(x+71,y-24,45,9,'#264d64',4);
}
let doorMesh;
function microwave(p,x,y,s,f,open=false,power=true,glass=false){
  transform(p,x,y,s,()=>{
    p.shadow(9,12,337,36,.35);
    p.path([[-326,-381],[281,-381],[324,-347],[-300,-347]],'#2e5368','#183d52',2);
    p.path([[296,-358],[324,-347],[324,-21],[299,0]],'#173548','#0a2b3f',2);
    p.rect(-327,-357,628,359,p.gradient(0,-357,0,1,[[0,'#243f52'],[.6,'#18354b'],[1,'#112c40']]),13,'#102b40');
    p.rect(-314,-340,471,320,'#142f42',14,'#375467');
    p.rect(-291,-317,428,271,open?'#8e8c7a':power?'#bd9e6a':'#3b4e55',10,'#1e3546');
    mask(p,-291,-317,428,271,8,()=>{
      p.path([[-291,-317],[142,-317],[104,-274],[-246,-274]],power?'#d5c393':'#657174');
      p.path([[-293,-316],[-245,-273],[-244,-94],[-293,-45]],power?'#ab946c':'#586669');
      p.path([[142,-317],[103,-273],[103,-93],[141,-47]],power?'#a28a5d':'#4e5e62');
      p.path([[-292,-45],[-246,-94],[103,-94],[141,-45]],power?'#cfb884':'#697577');
      p.ellipse(-76,-96,159,27,'#d8c9a15c','#ede4bdc9');
      p.ellipse(-76,-95,133,18,'#eee0bd22','#e9dbb693');
      if(!open||glass){
        const turn=Math.sin(f*.078);
        p.ctx.save();p.ctx.translate(-75,-103);p.ctx.scale(.82+.18*Math.abs(turn),1);
        tub(p,0,0,.69,glass);
        p.ctx.restore();
      }
      if(!open){
        if(!doorMesh){
          doorMesh=new Path2D();
          for(let a=-288;a<139;a+=7.6)for(let b=-315;b<-47;b+=7.6){
            doorMesh.moveTo(a+1.38,b);
            doorMesh.ellipse(a,b,1.38,1.35,0,0,Math.PI*2);
          }
        }
        p.ctx.fillStyle='#10293b91';
        p.ctx.fill(doorMesh);
        p.path([[-269,-310],[-195,-310],[-238,-58],[-286,-58]],'#e2edf521');
      }
    });
    if(open){
      p.path([[-324,-341],[-429,-303],[-429,-19],[-324,-48]],'#1d4056','#102d42',3);
      p.path([[-341,-306],[-410,-282],[-410,-57],[-341,-71]],'#58768e','#102d42',2);
    }else{
      p.rect(147,-292,10,219,'#839da7',5,'#c3d1cb');
    }
    p.rect(174,-330,105,43,'#081c29',5);
    p.text(power?('0:'+String(Math.max(0,58-Math.floor(f/30))).padStart(2,'0')):'0:00',186,-300,22,'#bdd4bf',560);
    for(let j=0;j<5;j++)for(let i=0;i<3;i++)p.rect(180+i*32,-271+j*34,23,18,j%2?'#325873':'#284b64',4,'#213d52');
    p.rect(182,-100,93,29,'#365e77',4);
    p.rect(-276,-10,61,21,'#183144',4);p.rect(187,-10,61,21,'#193344',4);
  });
}
function tub(p,x,y,s,glass=false,angle=0){
  transform(p,x,y,s,()=>{
    const side=glass?'#9dc9d5ac':'#314659',rim=glass?'#438ba7':'#1c2f40';
    p.shadow(5,9,137,22,.31);
    p.path([[-137,-98],[-106,-8],[112,-8],[136,-98]],side,rim,3.4);
    p.path([[112,-8],[136,-98],[162,-120],[134,-25]],glass?'#aad9df92':'#1a2d3d',rim,2);
    p.path([[-137,-98],[-113,-122],[160,-122],[135,-98]],glass?'#dceff1':'#506373',rim,2.6);
    p.path([[-113,-110],[-97,-118],[139,-118],[125,-106]],glass?'#daebda':'#be835e','#7d8a87',1.4);
    if(!glass)for(let i=-95;i<124;i+=14)p.ellipse(i,-113,3.9,2.1,i%3?'#e4bb82':'#b75942');
    else {
      p.path([[-112,-88],[-101,-23],[103,-23],[126,-89]],null,'#f4f8e6dc',2.5);
      p.ellipse(0,-49,22,9,'#f5f4e5','#366680');
      p.path([[-6,-42],[-11,-59],[-5,-67],[8,-62],[4,-54]],null,'#487f96',2);
    }
  },angle);
}
function fridge(p,open=false,dark=false){
  p.rect(0,0,720,1050,dark?'#223951':'#e9ecdf');floor(p,996,true);
  p.shadow(305,1021,262,57,.37);
  p.rect(80,338,397,671,p.gradient(85,0,479,0,[[0,'#f8f7e9'],[.6,'#e2e8e3'],[1,'#a5bbc4']]),21,'#7d98a5');
  if(open){
    p.rect(95,362,366,619,'#96c6d8',14,'#f7f9ed');
    for(let y=492;y<956;y+=121){p.rect(111,y,334,8,'#edf3ef');p.rect(113,y+8,329,9,'#74a4ba');}
    for(const [a,b,c] of [[135,476,'#e5bf73'],[234,476,'#aec9c2'],[375,594,'#83a07d'],[184,714,'#d7a16e']])p.rect(a,b-59,37,54,c,6,'#7a9b9e');
    food(p,264,874,.68);
    p.path([[456,365],[532,277],[532,926],[456,989]],'#e9f1ed','#7797a8',3);
    for(let y=477;y<900;y+=148)p.path([[463,y],[525,y-66],[524,y-43],[464,y+14]],'#b0cbd2','#668da6',1.8);
  }else{
    p.path([[89,522],[464,522]],null,'#6f8b9d',3);p.rect(115,551,13,193,'#7996a6',6);
  }
  p.rect(550,379,112,199,dark?'#142944':'#b3d4da',2,'#7a99a2');
  p.path([[606,382],[606,575]],null,'#e7efe8',2);
  p.path([[552,484],[659,484]],null,'#e7efe8',2);
  if(dark)p.ellipse(608,440,19,19,'#eaddb1');
  clock(p,610,695,38,open?Math.PI:1.2);
}
export function thawing(p,f,beat){
  const t=f/30;
  if(beat>=11&&beat<=12){
    fridge(p,beat===11?f>=1125:f>=1188,beat===11);
    p.text(beat===11?'OVERNIGHT IN THE FRIDGE':'READY THE NEXT MORNING',49,150,35,beat===11?'#f7f4dd':ink,730);
    return;
  }
  if(beat>=2&&beat<=4){
    p.grid(69,68,'#eee6d4');cue(p,beat===2?'WARM OUTSIDE|FROZEN CENTER':beat===3?'TEMPERATURE RANGE':'THE SURFACE HEATS FIRST',49,151,warm,37);
    transform(p,460,383,.30,()=>{p.wood(-350,5,700,130);bowl(p,0,0,1,.85,'#d59e64',true,t);});
    p.path([[461,389],[362,541],[362,636]],null,'#758c91',1.8);p.ellipse(362,636,5,5,ink);
    p.shadow(333,784,270,37,.23);
    p.rect(82,620,494,158,'#e8b879',22,'#9f754e');
    for(const x of [210,424]){
      p.ellipse(x,702,97,60,'#f18847','#ac6742');
      p.ellipse(x,703,77-33*ease(229,342,f),40,'#d8e9ee','#9db9c8');
      for(let j=0;j<9;j++)p.path([[x-49+j*12,701],[x-48+j*12,714]],null,'#f2fcf7',1.5);
    }
    if(beat===3){
      p.rect(622,433,28,442,'#f1f3ec',15,'#9eb5bb');
      const top=lerp(804,553,ease(363,425,f));
      p.rect(629,top,14,818-top,'#e88043',7);
      p.ellipse(636,862,23,24,'#f2ece2','#819fa7');
      if(f>408)p.text('40°F',654,810,20);
      if(f>430)p.text('140°F',641,546,20);
      if(f>458)p.leader('Cold center',426,703,312,817,teal);
    }
    else {badge(p,'Warmer rim',89,836,warm);if(f>303)badge(p,'Cold center',392,836,teal);}
    return;
  }
  bench(p,708,{depth:258});
  if(beat===9||beat===10){
    microwave(p,beat===9?357:258,720,beat===9?.85:.65,f,beat===10,true);
    if(beat===10){
      p.shadow(561,858,156,43,.35);
      p.path([[402,762],[705,762],[720,911],[369,911]],'#1b3547','#527083',2);
      p.ellipse(554,827,126,48,'#1d2931','#6895a5');
      p.ellipse(554,814,98,38,'#56666a','#abc1bd');
      p.path([[637,820],[704,796]],null,'#303d48',18);
      food(p,554,809,.39);
    }
    cue(p,beat===9?'MICROWAVE DEFROST':'COOK IT RIGHT AWAY',49,143,warm,37);return;
  }
  const hot=beat<6;
  const fluid=hot?'#d9ae76':'#5d9fbc';
  const zoom=beat===7?1+.25*ease(761,788,f):1;
  const object=()=>{
    if(beat<=1)clock(p,608,219,56,t*.24);
    if(beat>=6&&beat<=8)tap(p,558,471);
    if(beat===13){
      bowl(p,182,871,.68,.92,'#d6a56f',true,t);bowl(p,526,871,.68,.91,'#498caf',false,t);
      badge(p,'Warm water',70,971,warm);badge(p,'Cold water',430,971,teal);return;
    }
    const water=beat===0?ease(41,74,f):beat===5?0:beat===6?ease(682,735,f):.88;
    bowl(p,359,884,.96,water,fluid,hot&&f>66,t);
    if(beat===0&&f<77){
      food(p,172,853,.58);
      transform(p,533,408,.72,()=>{
        p.ellipse(0,0,111,97,metal(p,-90,190),'#668496');
        p.path([[-85,-18],[-147,14],[-103,33],[-81,32]],'#a9bfca','#588097',2);
        p.ellipse(45,-38,31,40,'#305267','#89a8b6');
      },-.32*ease(39,57,f));
      if(f>39&&f<69)p.path([[431,443],[398,508],[373,617],[366,711]],null,'#cea368b9',6);
    }else{
      const y=beat===5?752:beat===6||beat===7?548:beat===1?lerp(683,751,ease(76,115,f)):740;
      food(p,beat===5?221:356,y,beat===5?.86:.68,beat!==6);
    }
    if(beat===6||beat===8&&f>945)p.path([[581,524],[580,571],[581,700]],null,'#9fd6e7bc',6.1);
  };
  if(zoom>1)camera(p,378,635,zoom,object);else object();
  if(beat===1&&f>164){
    const c=p.ctx;c.beginPath();c.ellipse(359,884-.96*171,212,67,0,Math.PI*.04,Math.PI*.96);
    c.lineWidth=4;c.strokeStyle='#d9834b';c.stroke();
  }
  const head={0:'KETTLE AND FROZEN FOOD',1:'THE HOT WATER SHORTCUT',5:'THE COUNTER TEST',6:'USE COLD WATER',7:'KEEP THE PACKAGE SEALED',8:'CHANGE THE WATER',13:'HOT OR COLD WATER?'};
  cue(p,head[beat],49,152,hot?warm:teal,35);
}
export function containers(p,f,beat){
  const t=f/30;
  bench(p,702,{blue:false,depth:267});
  const head=['IN THE TAKEOUT TUB','CHECK THE CONTAINER','TESTED MATERIALS','LOOK FOR THE MARK','TUBS LOOK SIMILAR','CHECK THE LABEL','NO MARKING','LOOK AT THE SURFACE','COVER THE BOWL','KEEP FILM OFF THE FOOD','USE A FITTED LID','LEAVE A STEAM GAP','MOVE FOOD TO GLASS','CLOSE AND REHEAT','THE TWO CONTAINERS'];
  cue(p,head[beat],48,150,warm,36);
  if(beat===2){
    p.shadow(284,909,209,32,.27);
    p.path([[108,895],[108,654],[138,578],[211,553],[291,579],[324,646],[324,894]],null,'#1a3c52',38);
    p.path([[95,893],[96,650],[134,574],[209,547],[286,575]],null,'#426a7e',8);
    badge(p,'Container test',102,541);tub(p,lerp(480,211,ease(171,228,f))+164*ease(231,257,f),891,.73,true);return;
  }
  if(beat>=3&&beat<=5){
    const list=beat>=4;
    if(!list){tub(p,348,887,1.54,true);badge(p,'Heat-safe symbol',225,580,teal);}
    else {
      const off=beat===5?lerp(0,-163,ease(442,484,f)):0;
      for(let i=0;i<4;i++){
        const x=116+i*208+off;
        if(i<2)tub(p,x,893,.65,Boolean(i));
        else {
          p.shadow(x,902,83,16,.25);p.rect(x-54,796,108,103,'#e6e9df',15,'#99b1b5');p.ellipse(x,798,57,15,'#f7f5ea','#91aab1');
          if(beat===5&&i===3)p.rect(x-53,820,105,35,'#729caf',6);
        }
      }
    }
    return;
  }
  if(beat>=8&&beat<=11){
    const cross=beat>8;
    bowl(p,358,885,1.12,.92,'#ac5c3b',false,t,cross);
    const r=random(501);
    for(let i=0;i<35;i++){
      const x=172+r()*364, y=cross?731+r()*104:675+r()*33;
      if(cross&&Math.abs(x-360)>164&&y>798)continue;
      p.ellipse(x,y,3+r()*4,1.9+r()*3,i%3?'#d99a56':'#f1bc6a');
    }
    if(beat===8){
      const yy=lerp(396,706,ease(655,709,f));
      p.path([[143,yy],[598,yy-12],[562,yy+30],[159,yy+41]],'#dbeeff79','#83a9be',2.1);
      p.path([[166,yy+5],[373,yy-4],[571,yy-4]],null,'#f3f8f0bf',3.5);
    }else if(beat===9){
      p.path([[142,690],[285,698],[371,738],[503,704],[578,693]],null,'#628eaa',4);
      p.leader('Film contact',371,738,430,520,warm);
    }else if(beat===10){
      const c=p.ctx;c.beginPath();c.moveTo(141,706);c.quadraticCurveTo(349,587,573,707);c.strokeStyle='#8db1c2';c.lineWidth=6;c.stroke();
      p.rect(337,632,48,16,'#4d829e',6);
    }else{
      p.path([[151,703],[324,703],[482,706],[576,689],[597,671]],null,'#eee4ba',8);
      steam(p,568,685,t,2);
      p.leader('Steam gap',577,692,502,506,teal);
    }
    return;
  }
  const glass=beat>=12;
  const open=beat===12||beat===13&&f<1217;
  const s=beat===1?lerp(.88,1.10,ease(104,126,f)):.79;
  microwave(p,359,755,s,f,open,beat!==6||f<529,glass&&f>=1186);
  if(beat===7){
    p.path([[301,668],[490,503]],null,ink,2);
    outlineCircle(p,536,443,105,()=>{p.rect(426,338,223,221,'#a16a44');for(let a=0;a<25;a++){const r=random(720+a);p.ellipse(435+r()*199,351+r()*180,3+r()*9,2+r()*7,'#d8ac70');}p.path([[479,361],[502,522]],null,'#2f3e40',7);});
  }
  if(glass&&f<1186){
    const tipping=ease(1071,1113,f)*(1-ease(1144,1184,f));
    tub(p,214,900-131*tipping,.71,false,tipping*1.3);
    tub(p,495,899,.72,true);
    if(f>1093&&f<1146)p.path([[300,813],[365,838],[467,863]],null,'#be834e',8);
  }else if(!glass||beat===14){
    tub(p,493,905,.56,beat<6);
    if(beat===1||beat>=6)badge(p,'Look for the marking',331,1023,warm);
  }
}
