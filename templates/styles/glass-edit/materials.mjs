import {surface,paint,seeded,reliefTile} from './optics.mjs';

export function finishTexture() {
  const canvas=surface(256,256),ctx=canvas.getContext('2d');
  const sample=seeded(433),image=ctx.createImageData(256,256);
  for(let i=0;i<image.data.length;i+=4){
    const tone=sample()>.5?255:0;
    image.data[i]=image.data[i+1]=image.data[i+2]=tone;
    image.data[i+3]=sample()*10;
  }
  ctx.putImageData(image,0,0);return canvas;
}

export function packageArt(i) {
  const palettes=[
    ['#edd096','#aa4a3b','#fef2d0','#411b16'],['#a3c577','#3a7150','#eaf4d4','#1a3835'],
    ['#e7a2b3','#8f2850','#fef0dc','#521a39'],['#6dbbd0','#296195','#e9f5f6','#112a58'],
    ['#eec591','#c07656','#fcf4e2','#522912'],['#d3b9ec','#765ba8','#fff3f0','#351f5b'],
  ];
  const [base,shade,cream,inkColor]=palettes[i%palettes.length];
  const name=['EMBER','VERDANT','PETAL','CURRENT','SUNROOM','DUSK'][i%6];
  const canvas=surface(380,382),p=paint(canvas),{ctx,rect,path,ink,linear,glow}=p;
  const rng=seeded(710+i*33);
  rect(0,0,380,382,0,linear(0,0,380,382,[[0,cream],[.36,base],[1,shade]]));
  if(i%3===0) {
    for(let k=-4;k<12;k++)path([[k*52,382],[k*52+146,0]],null,cream+'8a',10);
  }else if(i%3===1){
    for(let k=0;k<70;k++){
      const x=rng()*390,y=rng()*390;
      ctx.save();ctx.translate(x,y);ctx.rotate(rng()*6);
      ctx.beginPath();ctx.ellipse(0,0,5+rng()*58,6+rng()*18,0,0,Math.PI*2);
      ctx.fillStyle=k%2?cream+'80':shade+'7a';ctx.fill();
      ctx.restore();
    }
  }else{
    for(let k=0;k<7;k++)glow(rng()*380,rng()*382,130,100,k%2?shade+'bf':cream+'cc',1,-.45);
  }
  ctx.save();ctx.translate(190,190);ctx.rotate(i%2?-.18:.15);
  ctx.shadowColor=inkColor+'95';ctx.shadowBlur=30;ctx.shadowOffsetX=14;ctx.shadowOffsetY=21;
  const bottle=i%4===1, carton=i%4===2;
  if(bottle){
    rect(-65,-88,130,205,29,shade);ctx.shadowBlur=0;ctx.shadowOffsetX=ctx.shadowOffsetY=0;
    rect(-64,-88,128,205,28,linear(-66,0,65,0,[[0,inkColor],[.23,shade],[.44,cream],[.66,base],[1,inkColor]]));
    rect(-39,-132,78,71,13,linear(-40,0,40,0,[[0,inkColor],[.4,base],[.8,shade],[1,inkColor]]));
    rect(-42,-142,84,20,5,'#eee5d8','#b1a89a');
    for(let j=0;j<15;j++)rect(-38+j*5.4,-141,1.1,18,.5,'#77737c77');
    rect(-64,-47,128,108,6,shade+'eb');
    ctx.save();rect(-64,-47,128,108,6);ctx.clip();
    ctx.drawImage(reliefTile('paper'),-64,-47,128,108);
    ctx.restore();
    path([[-58,-44],[57,-44]],null,cream+'80',1.1);
    path([[-56,57],[55,57]],null,inkColor+'68',1);
    ink(name,0,-4,25,cream,{weight:850,maxWidth:116});
    ink('SMALL BATCH',0,26,10,cream,{weight:680,spacing:.10});
    glow(-42,-40,15,134,'#ffffff59');
    ctx.restore();
  }else if(carton){
    const face=linear(-98,-93,94,120,[[0,cream],[.55,base],[1,shade]]);
    path([[-124,-112],[52,-128],[121,-74],[-63,-55]],cream,shade+'ac',1.5);
    path([[52,-128],[121,-74],[121,127],[65,81]],shade,inkColor+'79',1.5);
    path([[-124,-112],[52,-128],[65,81],[-116,102]],face,cream+'88',2.2);
    ctx.save();path([[-124,-112],[52,-128],[65,81],[-116,102]],cream+'00');ctx.clip();
    ctx.drawImage(reliefTile('paper'),-125,-131,198,236);ctx.restore();
    path([[-115,94],[63,73]],null,inkColor+'5a',1);
    ctx.shadowBlur=0;ctx.shadowOffsetX=ctx.shadowOffsetY=0;
    path([[-117,-6],[60,-20],[63,44],[-115,60]],shade);
    ink(name,-27,19,31,cream,{weight:860,maxWidth:153});
    ink('SPARKLING',-27,74,12,inkColor,{weight:790,spacing:.10});
    for(let j=0;j<6;j++)path([[73+j*6,-59+j*4],[81+j*6,80+j*4]],null,cream+'41',1.3);
    ctx.restore();
  }else{
  rect(-76,-112,152,224,21,shade);ctx.shadowBlur=0;ctx.shadowOffsetX=ctx.shadowOffsetY=0;
  const can=linear(-76,-30,76,-30,[[0,inkColor],[.13,shade],[.29,base],[.43,cream],[.55,base],[.87,shade],[1,inkColor]]);
  rect(-76,-109,152,214,19,can);
  rect(-77,-115,154,15,6,linear(-70,0,70,0,[[0,'#777579'],[.38,'#ffffff'],[.76,'#b3aeb2'],[1,'#585760']]));
  path([[-71,-109],[-27,-111],[27,-111],[71,-109]],null,'#f8f7f5b3',1.4);
  path([[-71,-104],[-25,-103],[29,-103],[70,-104]],null,'#292b2f7a',.9);
  rect(-78,95,156,15,6,'#e1d9d1af');
  rect(-74,-55,148,107,0,shade+'ef');
  ctx.drawImage(reliefTile('paper'),-74,-55,148,107);
  path([[-74,-55],[74,-55]],null,cream+'cc',2);
  path([[-74,51],[74,51]],null,cream+'a6',2);
  ink(name,0,-7,26,cream,{weight:850,maxWidth:136});
  ink('BOTANICAL SODA',0,22,9,cream,{weight:820,spacing:.1});
  for(let i=0;i<14;i++){
    const y=-104+i*14;
    path([[-73,y],[-66,y]],null,i%2?'#fffaf850':'#26273130',.6);
    path([[66,y+1],[73,y+1]],null,'#29253031',.55);
  }
  glow(-43,-24,18,107,'#ffffff3d');
  ctx.restore();
  }
  const grain=ctx.createPattern(finishTexture(),'repeat');
  ctx.save();ctx.globalAlpha=.48;
  ctx.fillStyle=grain;ctx.fillRect(0,0,380,382);ctx.restore();
  return canvas;
}

export function scenic(variant) {
  const canvas=surface(990,1460),p=paint(canvas),{ctx,rect,path,glow,linear}=p;
  const coral=variant==='coral',purple=variant==='lavender';
  const bands=coral?['#c7d7ec','#fee7ef','#feebe7','#f09eac','#cf6e83','#a64e60']:
    purple?['#b6a7e1','#eee1fe','#fff1fc','#c4a9db','#ab84c5','#6d5199']:
      ['#315772','#5b85a8','#e1eff1','#8eb1c0','#3e6764','#224940'];
  const rng=seeded(coral?726:purple?7260:24);
  rect(0,0,990,1460,0,linear(0,0,0,1460,[[0,bands[0]],[.21,bands[1]],[.35,bands[2]],[.53,bands[3]],[.75,bands[4]],[1,bands[5]]]));
  glow(560,434,450,431,coral?'#fef5d8c0':'#fff1facb');
  for(let j=0;j<29;j++){
    const x=rng()*1100-40,y=rng()*560-30,g=65+rng()*126;
    for(let k=0;k<5;k++)glow(x+k*g*.46,y+Math.sin(k*2.3+j)*g*.18,g,g*.48,
      k===0?'#a9acd67c':coral?'#fff2f1e0':'#fff3ffd1',.8,-.09);
  }
  for(let layer=0;layer<7;layer++){
    const y=560+layer*62,pts=[];
    for(let x=-20;x<=1040;x+=9)pts.push([x,y+Math.sin(x*.004+layer*.63)*(85-layer*6)+Math.sin(x*.008+layer)*19+Math.sin(x*.091+layer)*3.1+Math.sin(x*.181+layer*4.39)*1.7]);
    path([...pts,[1040,1460],[-20,1460]],
      linear(0,y-30,0,1455,[[0,bands[layer<2?3:4]],[1,bands[5]]]));
    path(pts,null,coral?'#fdd6d339':'#f9e9ff39',2.2);
  }
  const stream=d=>465+Math.sin(d*8.1-.1)*112*d+d*d*104;
  const bank=d=>11+167*d**2.02;
  const course=Array.from({length:120},(_,i)=>i/119);
  const sides=sign=>course.map(d=>[stream(d)+sign*bank(d)+Math.sin(d*291)*d*5,630+d*830]);
  path([...sides(-1),...sides(1).reverse()],linear(0,630,0,1460,
    [[0,'#fce6f3'],[.29,'#ded5ec'],[.59,coral?'#f1b7c8':'#dfccf5'],[1,coral?'#d6a5c1':'#b6a5d6']]));
  // A shallow bank throws a narrow contact shadow onto the existing waterline.
  for(const side of [-1,1]){
    path(sides(side),null,coral?'#643c5276':'#543f795b',5);
    path(sides(side).map(([x,y])=>[x+side*4,y-1]),null,coral?'#ffe2d689':'#f8e3ff75',2.5);
  }
  const lightDot=coral?'#fee0df':'#f7defa';
  for(let i=0;i<42000;i++){
    const x=rng()*990,y=610+rng()*852,depth=Math.max(0,(y-630)/830);
    const gap=Math.abs(x-stream(depth));
    if(gap<bank(depth)-10){
      if(i%5===1){
        ctx.globalAlpha=.10+rng()*.17;
        ctx.fillStyle=i%3===0?'#8c779c':'#fff1ff';
        ctx.fillRect(x,y,rng()*(4+depth*42),1+depth*1.2);
      }
      continue;
    }
    const plant=(.8+depth**1.9*33)*rng();
    const density=Math.sin(x*.025+y*.021)*Math.cos(y*.034-x*.013);
    ctx.globalAlpha=(.23+rng()*.36)*(density*.24+.72);
    const tint=i%7<2?lightDot:i%3===0?bands[3]:bands[5];
    if(plant>2.4){
      path([[x,y],[x-plant*.21,y-plant*.73],[x+plant*(density*.39-.20),y-plant]],null,tint,.5+depth*1.8);
      if(i%4===0){
        ctx.fillStyle=lightDot;ctx.fillRect(x+plant*(density*.39-.20),y-plant,plant*.22+1,plant*.09+1);
      }
    }else{ctx.fillStyle=tint;ctx.fillRect(x,y,1.05+depth,.85+depth);}
  }
  ctx.globalAlpha=1;
  // Larger stalks and their lit tips separate the foreground from the fine meadow.
  for(let i=0;i<3200;i++){
    const x=rng()*990,y=832+rng()*628,d=(y-630)/830;
    if(Math.abs(x-stream(d))<bank(d)+9)continue;
    const clump=Math.sin(x*.029+y*.027)*Math.cos(x*.018-y*.036);
    if(clump<-.30)continue;
    const len=4+rng()*d*d*38, bend=(rng()-.64)*len;
    ctx.beginPath();ctx.moveTo(x+2,y+2);
    ctx.quadraticCurveTo(x+bend*.16,y-len*.54,x+bend,y-len);
    ctx.strokeStyle=coral?'#6934498c':'#5137608a';ctx.lineWidth=.7+d*1.05;ctx.stroke();
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+bend*.16-1,y-len*.54,x+bend-1,y-len);
    ctx.strokeStyle=coral?'#e9a397bd':'#dfbdebc4';ctx.lineWidth=.55+d*.78;ctx.stroke();
    if(i%7===0){
      ctx.beginPath();ctx.ellipse(x+bend-1,y-len,len*.09,len*.18,bend*.04,0,Math.PI*2);
      ctx.fillStyle=coral?'#fce0bad4':'#f0ccf3cf';ctx.fill();
    }
  }
  glow(480,680,600,153,coral?'#fddedfd1':'#f2dcf7b7');
  glow(104,1020,491,240,coral?'#f6b1b866':'#dfb2f77f');
  ctx.save();ctx.globalAlpha=.46;
  ctx.fillStyle=ctx.createPattern(finishTexture(),'repeat');ctx.fillRect(0,630,990,830);ctx.restore();
  return canvas;
}

export function pearlPlate() {
  const size=525,canvas=surface(size,size),ctx=canvas.getContext('2d'),bits=ctx.createImageData(size,size);
  const stops=[[78,93,172],[102,143,198],[212,230,245],[250,238,244],[201,127,167],[216,126,132],[221,147,103],[249,217,171]];
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const x=2*(i+.5)/size-1,y=2*(j+.5)/size-1,q=x*x+y*y;
    if(q>=1)continue;
    const z=Math.sqrt(1-q),rx=2*x*z,ry=2*y*z,rz=2*z*z-1;
    const s=Math.max(0,Math.min(6.99,3.63+2.17*Math.sin(ry*2+rx*.66+rz*.37)+1.22*Math.cos(rx*1.9-rz*1.4)));
    const k=Math.floor(s), f=s-k;
    const reflection=Math.exp(-37*((x+.38)**2+(y+.47)**2))*.92+(1-z)**5*.26;
    const fade=.87+z*.10-y*.09;
    const at=(j*size+i)*4;
    for(let c=0;c<3;c++){
      const value=(stops[k][c]+(stops[k+1][c]-stops[k][c])*f)*fade;
      bits.data[at+c]=value*(1-reflection)+248*reflection;
    }
    bits.data[at+3]=Math.min(255,(1-q)*15000);
  }
  ctx.putImageData(bits,0,0);
  return canvas;
}
