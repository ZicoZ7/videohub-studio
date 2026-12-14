import {badge,cue,ease,floor,ink,lerp,mask,metal,outlineCircle,random,teal,transform,warm} from './stage.mjs';
function potato(p,x,y,scale,color='#cf9d58',seed=1){
  transform(p,x,y,scale,()=>{
    const c=p.ctx, r=random(seed);
    c.beginPath();c.moveTo(-38,7);c.bezierCurveTo(-44,-13,-19,-26,8,-22);c.bezierCurveTo(28,-28,46,-9,40,7);c.bezierCurveTo(34,25,-24,30,-38,7);
    c.fillStyle=p.gradient(-24,-23,26,21,[[0,'#eed097'],[.53,color],[1,'#966339']]);c.fill();c.lineWidth=1.1;c.strokeStyle='#95643b';c.stroke();
    c.save();c.clip();
    for(let j=0;j<38;j++){const a=(r()-.5)*82,b=(r()-.5)*48;p.ellipse(a,b,.65+r()*1.5,.6+r()*1.3,j%3?'#754a2b58':'#fce7ad80');}
    c.restore();
  },Math.sin(seed*11)*.18);
}
function bag(p,x,y,s=1){
  transform(p,x,y,s,()=>{
    p.shadow(0,4,113,22,.27);
    for(let i=0;i<8;i++){
      const a=(i%3-1)*48+(i>4?5:0),b=-22-Math.floor(i/3)*36;
      potato(p,a,b,.84,'#cfa66b',i+8);
    }
    const c=p.ctx;c.save();
    c.beginPath();c.moveTo(0,-163);c.quadraticCurveTo(-89,-132,-108,-27);c.quadraticCurveTo(-76,28,0,21);c.quadraticCurveTo(92,18,105,-27);c.quadraticCurveTo(79,-139,0,-163);c.clip();
    for(let i=-225;i<=260;i+=17){
      p.path([[i,-173],[i+162,32]],null,'#557c64ba',1.7);
      p.path([[i,-173],[i-162,32]],null,'#4f725dbc',1.6);
    }
    c.restore();
    p.path([[-17,-169],[8,-163],[29,-183]],null,'#48745d',2.5);
    p.path([[-8,-164],[-30,-188]],null,'#5b806b',2);
  });
}
function cupboard(p,x,y,s,door,fill){
  transform(p,x,y,s,()=>{
    p.shadow(132,510,184,30,.38);
    p.path([[0,2],[29,-30],[299,-30],[276,2]],'#805635','#62432e',1.8);
    p.path([[276,0],[299,-30],[299,482],[276,510]],'#795135','#5f3c29',1.6);
    mask(p,0,0,278,511,2,()=>p.wood(0,0,278,511,true,45));
    p.rect(18,15,245,478,p.gradient(18,20,263,510,[[0,'#17364a'],[1,'#0e2635']]),4,'#6e472e');
    for(let j=0;j<3;j++){
      const yy=103+169*j;
      p.path([[23,yy-15],[255,yy-15],[255,yy+7],[19,yy+7]],'#93663c','#533c2e',1.4);
      p.rect(19,yy+7,243,17,'#9b6a43',2,'#ad8154');
      p.path([[23,yy-14],[253,yy-14]],null,'#cb9d68',2.2);
    }
    if(fill==='bag')bag(p,144,256,.92);
    if(fill==='single'||fill==='sprouts'){
      for(let i=0;i<3;i++){
        const a=66+i*72,b=429+Math.sin(i*2)*10;
        potato(p,a,b,.78,'#c69c65',i+2);
        if(fill==='sprouts'){
          p.path([[a+7,b-15],[a+10,b-45],[a-2,b-65]],null,'#e8d9a8',5);
          p.path([[a+10,b-41],[a+27,b-51]],null,'#c9c296',4);
        }
      }
    }
    if(door>0){
      const xx=lerp(251,-58,door);
      p.path([[10,6],[xx,17-51*door],[xx,510+34*door],[10,504]],p.gradient(xx,0,38,0,[[0,'#a97043'],[1,'#70452e']]),'#604027',3);
      p.path([[14,26],[xx+(door>.8?12:-12),31-46*door],[xx+(door>.8?12:-12),493+29*door],[14,486]],null,'#bc8959',2.5);
      p.ellipse(lerp(217,-37,door),276,5.9,5.9,'#ddbe7e','#9c743d');
    }
  });
}
function icebox(p,x,y,s,open,content){
  transform(p,x,y,s,()=>{
    p.shadow(134,510,172,28,.30);
    p.rect(0,-4,286,511,p.gradient(0,0,286,0,[[0,'#fcfbef'],[.7,'#efeee2'],[1,'#cadbd9']]),17,'#a0b8bb');
    if(open>.03){
      p.rect(10,12,269,470,p.gradient(5,0,273,483,[[0,'#f1f7ed'],[.22,'#bacfd8'],[.65,'#9ac3d4'],[1,'#76a6bb']]),10,'#edf6ed');
      p.path([[14,19],[266,19],[241,55],[39,55]],'#f0f6efac','#d8e7e7',1);
      p.path([[14,30],[42,54],[39,441],[13,471]],'#a6cbdc99');
      for(let i=0;i<3;i++){
        const yy=127+i*153;
        p.path([[16,yy],[44,yy-20],[236,yy-20],[272,yy]],'#d5e7e6bc','#eff4df',1.7);
        p.rect(15,yy,260,10,'#e8f1eb',3);
      }
      p.rect(23,368,242,101,'#c6e0e389',6,'#ecf7ea');
      p.rect(91,383,104,8,'#86a4af',4);
      if(content!=='empty'){
        p.rect(85,60,37,68,'#ecf0dd',6,'#87a7ae');p.rect(95,52,17,14,'#81a3b0',3);p.rect(183,89,39,40,'#c28c58',4,'#907f58');
      }
      if(content==='bag')bag(p,145,447,.88);
      if(content==='single')potato(p,142,443,1.1,'#ce9d66',1);
      if(open>.05){
        const dx=lerp(244,132,open),lift=lerp(0,73,open);
        p.path([[279,17],[279+dx,18-lift],[279+dx,480-lift],[279,492]],'#e4eee9','#91adba',3);
        p.path([[286,31],[270+dx,32-lift],[270+dx,462-lift],[286,478]],'#d0e4e685','#aec7cb',2);
        for(let yy=132;yy<473;yy+=105)p.path([[288,yy],[271+dx,yy-lift],[271+dx,yy+17-lift],[289,yy+19]],'#adcbd5','#6f9bae',1.3);
      }
    }else{
      p.rect(17,144,12,185,'#a6b8bc',5,'#d7dfdf');p.rect(22,145,3,180,'#e9efe4',1);
    }
    p.rect(13,490,262,17,'#233e4c',4);
    for(let i=18;i<271;i+=13)p.rect(i,496,7,6,'#3d5c69',2);
  });
}
function pantry(p,f,beat){
  p.grid(85,73,'#eee6d6');
  floor(p,887,true);p.rect(0,882,720,8,'#e9d4a9');
  const start=beat===0;
  let open=start?ease(83,119,f):beat===2?ease(251,286,f):1;
  const door=start?.93*ease(0,31,f)+.05:1;
  cupboard(p,102,370,.94,door,beat===8&&f>982?'empty':'bag');
  icebox(p,399,364,.99,open,beat===8&&f>982?'bag':'shelf');
  if(beat===8&&f>956&&f<=987){
    const a=ease(956,987,f);
    p.path([[270,615],[363,535],[485,592]],null,warm,3.5);
    bag(p,lerp(268,538,a),lerp(602,815,a)-Math.sin(a*Math.PI)*179,.60);
  }
  if(beat===1){
    p.rect(0,0,720,1280,'#f8ece0a5');
    transform(p,360,535,1,()=>{
      p.rect(-281,-89,562,172,'#f0e9d8',4,ink);
      p.rect(-271,-79,542,151,'#ffffff00',3,'#547282');
      p.text('OLD STORAGE ADVICE',0,-16,40,ink,730,'center');
      p.text('CUPBOARD ONLY',0,50,52,ink,750,'center');
      if(f>140)p.path([[-255,47],[257,-37]],null,'#e2773c',9);
    },-.115);
  }
}
function tray(p,f,food=true){
  p.grid(72,83,'#ede4d2');p.wood(-160,437,1040,553,false,11);
  p.rect(0,974,720,18,'#906538');p.rect(0,993,720,370,'#275471');
  for(let x=0;x<720;x+=235){p.rect(x,1000,227,330,'#244a68');p.rect(x+80,1030,57,5,'#c4d4db',2);}
  p.shadow(356,857,360,54,.34);
  p.path([[153,500],[563,500],[658,861],[54,861]],'#304655','#8ba7ae',3);
  p.path([[165,522],[551,522],[625,831],[87,831]],p.gradient(0,521,0,831,[[0,'#405a67'],[1,'#203645']]),'#8ba2ac',3.2);
  p.path([[98,828],[611,828]],null,'#7894a1',2.4);
  if(food){
    const gold=ease(1163,1238,f);
    for(let i=0;i<9;i++){
      const x=lerp(207,518,(i%3)/2),y=561+Math.floor(i/3)*104;
      potato(p,x+(i%3===0?-Math.floor(i/3)*15:Math.floor(i/3)*10),y,.73+Math.floor(i/3)*.17,gold>.3?'#e1aa4c':'#dbbc76',i+1);
    }
    p.rect(80,907,562,69,'#fffaf0',11,'#d3c9b1');
    const colors=['#eccb89','#e3a241','#c78237','#9a5a32','#62402d'];
    colors.forEach((color,i)=>p.rect(102+i*101,920,91,39,color,6));
    if(f>1207)p.rect(201,913,100,51,'#ffffff00',6,'#437a77');
  }
}
export function potatoes(p,f,beat){
  const titles=['CUPBOARD OR FRIDGE?','THE OLD ADVICE','THE CUPBOARD RULE','INSIDE THE FRIDGE','IN THE OVEN','COMPARE BOTH PLACES','MATCHED COMPARISON','ROASTING TRAY','EITHER PLACE','AFTER STORAGE','LESS WASTE','ROAST TO GOLDEN','CUPBOARD OR FRIDGE?'];
  if([0,1,2,8,12].includes(beat)){
    pantry(p,f,beat);cue(p,titles[beat],49,145,beat===8?teal:warm,36);return;
  }
  if(beat===3){
    p.rect(0,0,720,1280,p.gradient(0,0,720,1280,[[0,'#e6f2f3'],[1,'#b2d0df']]));
    p.path([[0,623],[683,623],[720,812],[0,812]],'#a5cada','#f0f6ef',4);
    for(let x=-10;x<720;x+=49)p.path([[x,631],[x+87,801]],null,'#d9e8e6a5',1.5);
    p.rect(0,807,720,104,'#cee1e5');p.rect(151,847,289,14,'#91b2c1',7);
    potato(p,221,713,1.83,'#c99b63',52);
    p.path([[223,703],[335,547]],null,ink,2.1);p.ellipse(223,703,8,8,'#f5e6b6',ink);
    const split=ease(422,468,f);
    outlineCircle(p,388,463,151,()=>{
      p.rect(230,305,317,315,split>.5?'#91b3b0':'#eddb9e');
      const r=random(6);for(let i=0;i<33;i++){
        const xx=245+r()*284,yy=320+r()*281;
        p.ellipse(xx,yy,8+r()*10,7+r()*9,'#f6f0c9','#d8cc98');
        p.ellipse(xx,yy,3.1,2.5,'#beac7b');
      }
    });
    if(f>398)badge(p,'Starch',120,451);if(split>.45)badge(p,'Sugars',127,503,teal);
  }else if(beat===4){
    p.grid(73,70,'#eee6d6');
    p.rect(46,322,632,901,'#172a38',18,'#465963');
    p.rect(65,351,594,826,'#344652',15,'#6a7780');
    p.rect(87,376,550,698,p.gradient(0,380,0,1067,[[0,'#493936'],[.35,'#614737'],[1,'#172d39']]),8,'#0c222f');
    p.rect(152,492,414,14,'#ef8d48',6,'#ffb957');
    p.rect(160,497,395,4,'#ffcf88',2);
    p.path([[170,721],[555,721],[618,1003],[108,1003]],'#384b56','#9babb0',3.4);
    const heat=ease(506,596,f);
    for(let i=0;i<4;i++)potato(p,282+(i%2)*125,755+Math.floor(i/2)*143,1.05,heat>.65?'#a96d34':'#e8ba65',6+i);
  }else if(beat===5||beat===6||beat===9||beat===10){
    p.grid(81,73,'#efe6d4');
    floor(p,1047,true);
    const cupboardFill=beat>=9&&f>1044?'sprouts':'single';
    cupboard(p,68,360,.93,0,cupboardFill);icebox(p,408,354,.92,.06,beat>=9?'bag':'single');
    badge(p,'Cupboard',79,289);badge(p,'Refrigerator',411,289,teal);
    if(beat===6){
      p.rect(114,447,153,240,'#f1efe3',18,'#ad9b83');p.rect(447,447,153,240,'#ebf4f5',18,'#97adbc');
      for(const x of [178,507]){
        p.rect(x,465,26,190,'#f9f9ed',8,'#738b8d');
        const a=ease(684,755,f);
        if(a>0)p.rect(x+3,652-94*a,20,94*a,'#375c70',5);
      }
      if(f>741){
        p.path([[207,558],[507,558]],null,'#506c76',2);
        p.ellipse(353,558,21,21,'#fff9e9','#7d989b');
        p.text('≈',353,567,27,warm,700,'center');
      }
    }
    if(beat===10){
      p.shadow(197,1046,87,23,.28);p.rect(130,928,133,106,metal(p,932,105),15,'#718795');p.ellipse(197,926,68,18,'#607d8c','#d5e0db');
      if(f>1090)p.ellipse(190,886,63,14,'#a9b8bb','#657d89');
    }
  }else tray(p,f,beat===11);
  cue(p,titles[beat],49,145,beat===6?teal:warm,36);
}
