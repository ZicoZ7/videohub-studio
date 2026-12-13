import {assetTiming,glassEditDemo,glassEditWorkflow,launchDetail,workflowDetail} from './timing.mjs';
import {ramp,glide,arrive,travel,depart,lerp,surface,paint,seeded,planePose,texturedPlane,device,phoneGrip,floatingCard,createGlass,reliefTile,createDisplayType} from './optics.mjs';
import {finishTexture,packageArt,scenic,pearlPlate} from './materials.mjs';

export {glassEditDemo,glassEditWorkflow};

const colors={paper:'#fafafa',ink:'#141416',coral:'#cd6d58',pink:'#cb5b7e',blue:'#5569c2',lavender:'#936fd3',night:'#151319'};
const {paper,ink:dark,coral,pink,blue,lavender,night}=colors;
const categories=['Campaigns','Social','Email','Search'];
const tasks=['Check brand colors','Draft headline','Studio photography','Find new audiences','Review last campaign','Refine product copy','Publish creative'];

function dashboard(art, type=0, light=true, variant=0, board=false) {
  const portrait=type!==4;
  const w=board?582:portrait?414:980,h=board?650:portrait?754:555;
  const c=surface(w,h),p=paint(c),{ctx,rect,ink,linear}=p;
  rect(0,0,w,h,0,light?'#fcfcfb':'#17223a');
  ink('Daymark',26,46,28,light?dark:'#f9f9fd',{align:'left',weight:750});
  rect(w-52,29,22,22,11,light?'#17181a':'#ffffff');
  ink(portrait?categories[type]:'Creative workspace',26,99,25,light?dark:'#ffffff',{align:'left'});
  if(portrait){
    rect(26,129,w-52,71,15,light?'#f0efef':'#262d45');
    ink(type===0?'Summer launch':type===1?'Brand library':type===2?'Welcome sequence':'Top results',43,159,19,light?'#212126':'#f7f7fa',{align:'left'});
    rect(43,178,146,5,2,'#c1b9be');
  }
  const top=portrait?219:135;
  if(type===2||type===3){
    for(let i=0;i<6;i++){
      const y=top+i*74;
      rect(26,y,w-52,64,11,i===0?'#fff0ef':'#f1f0f1');
      rect(39,y+12,36,36,9,i===0?'#d27b72':'#d0c7de');
      ink(tasks[(i+type)%tasks.length],89,y+22,13,'#252127',{align:'left',weight:650});
      rect(89,y+38,w*.52,5,2,'#b8b5bc');
      rect(89,y+47,w*.38,4,2,'#d2cdd3');
    }
  }else{
    const columns=type===0?1:portrait?2:3, cell=(w-52-(columns-1)*11)/columns;
    const cellH=type===0?267:cell*.68;
    for(let i=0;i<(type===0?1:6);i++){
      const x=26+(i%columns)*(cell+11), y=top+Math.floor(i/columns)*(cellH+10);
      ctx.save();rect(x,y,cell,cellH,13,'#ebe6ec');ctx.clip();
      ctx.drawImage(art[(i+type+variant)%art.length],x,y,cell,cellH);
      ctx.restore();
    }
    if(type===0){
      ink('Botanical soda',29,top+308,18,'#252127',{align:'left'});
      rect(28,top+342,w-56,39,19,linear(20,0,w,0,[[0,'#c25876'],[1,'#de9271']]));
      ink('View campaign',w/2,top+361,15,'#fff');
    }
  }
  return c;
}

function launchScreen(){
  const c=surface(414,754), {rect,ink,path}=paint(c);
  rect(0,0,414,754,0,'#fdfdfc');
  ink('9:41',24,32,19,'#222127',{align:'left',weight:730});
  for(let i=0;i<4;i++)rect(345+i*7,35-i*3,4,4+i*3,1,'#242329');
  rect(378,24,20,11,3,null,'#242329',1.8);
  rect(380,27,15,5,2,'#242329');
  path([[30,83],[21,91],[30,99]],null,'#504858',2.4);
  ink('Daymark',45,92,28,'#171620',{align:'left',weight:790});
  rect(356,77,30,30,15,'#eee9f0');
  ink('D',371,92,15,'#785875',{weight:720});
  ink('Launch plan',25,150,33,'#171620',{align:'left',weight:765});
  ink('Summer campaign',27,185,17,'#77717d',{align:'left'});
  rect(27,212,100,29,14,'#f5e6ee');
  ink('In progress',77,226,15,'#90556c');
  ink('This week',27,277,22,'#2c2831',{align:'left',weight:750});
  const labels=['Brand assets','Launch creative','Schedule posts','Welcome sequence','Campaign review'];
  for(let i=0;i<labels.length;i++){
    const y=312+i*65;
    rect(26,y,35,35,9,['#f4e0e9','#ecddee','#dde9f2','#f6e4da','#deebe6'][i]);
    ink(['↗','✦','≋','＋','✓'][i],43,y+16,19,'#6b5669',{weight:650});
    ink(labels[i],76,y+11,17,'#242129',{align:'left',weight:680});
    ink(['8 files','3 pieces','Mon–Fri','2 drafts','Friday'][i],76,y+33,13,'#796f7b',{align:'left'});
    ink('›',372,y+16,23,'#aa9fa8');
    path([[26,y+54],[384,y+54]],null,'#eae6e9',1);
  }
  rect(0,680,414,74,0,'#faf9fa');
  path([[0,680],[414,680]],null,'#e2dce5');
  for(let i=0;i<4;i++){
    const x=56+i*101;
    ink(['⌂','◫','✓','◎'][i],x,704,24,i===0?'#ac596e':'#6c6670');
    ink(['Home','Assets','Plan','Profile'][i],x,730,12,'#6c6670');
  }
  return c;
}

function pegboardTile(night){
  const tile=surface(22,17);
  const {rect}=paint(tile);
  rect(.5,1.1,3.6,3.6,1.8,night?'#8493ae52':'#fff9eda1');
  rect(0,0,3.2,3.2,1.6,night?'#111522':'#625c59');
  rect(.35,.35,1.35,1.2,.6,night?'#070a12':'#333031');
  return tile;
}

export function createGlassEditScene(output,{width,height,fps,study='launch'}) {
  const workflow=study==='workflow';
  const portrait=height>width;
  const w=portrait?720:1280,h=portrait?1280:720,m=w/2;
  const work=surface(w,h),p=paint(work),{ctx,rect,path,linear,glow}=p;
  const ink=createDisplayType(ctx,p.ink);
  const out=output.getContext('2d');
  const glass=createGlass(p,w,h);
  const grain=ctx.createPattern(finishTexture(),'repeat');
  const pegboard=workflow?[]:[pegboardTile(false),pegboardTile(true)].map(tile=>ctx.createPattern(tile,'repeat'));
  const art=Array.from({length:12},(_,i)=>packageArt(i));
  const boards=Array.from({length:5},(_,i)=>dashboard(art,i));
  const categoryBoards=workflow?[]:categories.map((_,index)=>dashboard(art,index,true,0,true));
  const refreshedBoards=workflow?[]:[dashboard(art,0,true,4,true),dashboard(art,1,true,6,true)];
  const phoneScreen=workflow?null:launchScreen();
  const orb=pearlPlate();
  const landscapes=workflow?[scenic('coral'),scenic('lavender')]:[];
  const centerY=h/2;
  const shots=(workflow?glassEditWorkflow:glassEditDemo).shots;
  const boundaries=assetTiming(shots);
  const camera=(t,zoom=1,x=0,y=0,yaw=0,pitch=0)=>({
    cx:m,cy:centerY,x,y,z:-1140/zoom,f:1050,
    yaw,pitch,
  });

  function texture(strength=.12){
    ctx.save();ctx.globalAlpha*=strength;
    ctx.fillStyle=grain;ctx.fillRect(0,0,w,h);
    ctx.restore();
  }
  function background(color=paper){rect(0,0,w,h,0,color);}
  function centered(text,y,size,color=dark,style={}) {
    ink(text,m,y,size,color,{maxWidth:w*.9,...style});
  }
  function title(text,y,size,t,color=dark,style={}){
    const settle=arrive(t,0,.36);
    ctx.save();
    ctx.globalAlpha*=glide(t,0,.19);
    centered(text,y+(1-settle)*Math.min(19,size*.16),size,color,style);
    ctx.restore();
  }
  function displayWord(label,px,t){
    const settle=arrive(t,0,.44);
    ctx.save();
    ctx.globalAlpha*=glide(t,0,.22);
    centered(label,centerY+(1-settle)*23,px,'#282f3f',{weight:655,maxWidth:w*.86});
    ctx.restore();
  }
  function photo(img,x,y,ww,hh,r=20,alpha=1) {
    ctx.save();ctx.globalAlpha*=alpha;
    rect(x,y,ww,hh,r,'#fff');ctx.clip();
    const scale=Math.max(ww/img.width,hh/img.height);
    ctx.drawImage(img,x+(ww-img.width*scale)/2,y+(hh-img.height*scale)/2,img.width*scale,img.height*scale);
    ctx.restore();
  }
  function bloom(t,strength=1){
    const y=centerY*.93;
    glow(m-105+Math.sin(t*1.5)*70,y,w*.33,h*.52,'#657ca8cb',strength*.81,-.3);
    glow(m+58+Math.sin(t*2.0)*86,y-42,w*.30,h*.34,'#415a86dc',strength*.72,-.13);
    glow(m+104+Math.sin(t)*115,y-68,w*.30,h*.30,'#a4b6d1b8',strength*.63,-.1);
  }
  function neutralRings(t) {
    for(let i=0;i<6;i++){
      const radius=65+i*41+t*120;
      ctx.beginPath();ctx.ellipse(m,centerY,radius,radius*.63,t*.7,0,Math.PI*2);
      ctx.strokeStyle=i%2?'#b3bdf635':'#e698815a';ctx.lineWidth=1.8;ctx.stroke();
    }
  }
  function pearl(x,y,d,roll,shadow=true){
    if(shadow)glow(x+13,y+d*.44,d*.59,d*.14,'#685fb477',.75,-.07);
    ctx.save();ctx.translate(x,y);ctx.rotate(roll);
    ctx.drawImage(orb,-d/2,-d/2,d,d);ctx.restore();
  }
  function quietTag(text,x,y,width=95){
    rect(x,y,width,23,11,'#fbf9f9dd','#bbb7c174',.8);
    ink(text,x+width/2,y+11.5,11,'#30313f',{weight:690,spacing:0});
  }
  function brand(text,t,sub=''){
    const size=portrait?80:89;
    pearl(m-size*text.length*.23-30,centerY,36,t*.18,false);
    centered(text,centerY,size,dark,{weight:750,maxWidth:w*.72});
    if(sub) centered(sub,centerY+90,24,'#5d5961',{weight:520});
  }

  // Launch 1: fractured color bands resolve into a readable product promise.
  function launchOpen(t){
    background();
    const force=glide(t,0,.67);
    if(t<.67) {
      ctx.save();ctx.globalAlpha=force;
      displayWord('Your',portrait?255:397,t);
      ctx.restore();
      return;
    }
    const end=travel(t,1.48,2.28);
    ctx.save();ctx.translate(m,centerY);ctx.scale(1-end*.66,1-end*.55);ctx.translate(-m,-centerY);
    if(t>1.78){rect(m-w*.35,centerY-h*.135,w*.70,h*.27,h*.135);ctx.clip();}
    bloom(t,1);
    for(let i=0;i<8;i++){
      const bw=w*.57/8,x=m-w*.285+i*bw;
      ctx.save();rect(x,centerY-h*.36,bw,h*.72,0);ctx.clip();
      glow(m+(i-3.5)*27,centerY+Math.cos(i+t*2)*52,w*.27,h*.42,i<4?'#465e8ae0':'#869bbbc6',.88,-.26);
      path([[x,centerY-h*.25],[x+3,centerY+h*.25]],null,'#ffffff9e',2);
      ctx.restore();
    }
    title(t<1.82?'Your next':'launch.',centerY,portrait?110:144,t-.60,'#fff',{weight:720});
    ctx.restore();
  }

  function phoneReveal(t){
    const absolute=t+launchDetail.pixels;
    const move=arrive(absolute,launchDetail.screenIn,launchDetail.screenSettle);
    const turn=travel(absolute,launchDetail.phoneTurn,4.87);
    const bright=linear(0,0,0,h,[[0,'#37465f'],[.28,'#536688'],[.51,'#7188ab'],[.70,'#a4b6ce'],[1,'#f9f9fb']]);
    rect(0,0,w,h,0,bright);
    for(let i=0;i<9;i++){
      const x=w*i/8;
      glow(x,h*.75,w*.17,h*.38,'#edf8ffb4',.68,-.05);
      path([[x,h*.04],[x,h*.69]],null,'#fff4f52f',1.4);
    }
    texture(.10);
    title('Make it happen.',h*.24+turn*90,portrait?92:138,t*1.8,'#fff',{weight:690});
    const cam=camera(t,lerp(1.16,1.34,move)+.08*turn,Math.sin(t*1.4)*38,21+turn*18,-.023+turn*.05,.025);
    for(let i=0;i<10;i++){
      const side=i%2?-1:1,a=Math.floor(i/2);
      const x=side*(211+a*(portrait?40:56)+Math.sin(t*2+i)*15);
      const y=102+((i*67)%210)-96,z=197+((i*71)%390);
      const pose=planePose(cam,x,y,z,side*.38,.12,side*.23+Math.sin(t+i)*.08);
      ctx.save();ctx.globalAlpha*=move*.88;
      const icon=pose(0,0), d=65*cam.f/icon[2];
      glow(icon[0],icon[1],d*1.6,d*1.6,'#fff1ffb6');
      const face=[pose(-36,-29),pose(35,-29),pose(35,30),pose(-36,30)];
      path(face,'#ffffffcd','#fff8ff',2);
      ink(['↗','▤','✦','✉','◫','✓','◎','⌕','≈','＋'][i],icon[0],icon[1],d*.52,i%2?'#615dbe':'#d17289',{weight:780});
      ctx.restore();
    }
    const phone={x:18,y:114+(1-move)*83-turn*27,z:40,w:256,h:355,
      yaw:-.36+move*.21+turn*.30,tilt:-.12+turn*.28,roll:.09-turn*.14,light:1};
    ctx.save();ctx.globalAlpha=move;
    phoneGrip(p,cam,phone);
    device(p,cam,phoneScreen,phone);
    phoneGrip(p,cam,phone,true);
    ctx.restore();
    if(absolute<3.17){
      const pixels=glide(absolute,2.70,3.03);
      const rng=seeded(52);ctx.save();ctx.globalAlpha=1-glide(absolute,3.03,3.12);
      for(let i=0;i<440;i++){
        const x=m+(rng()-.5)*w*(1-pixels*.42), y=h*(.37+rng()*.60);
        const s=lerp(4,17,pixels)*(0.6+rng()*.95);
        rect(Math.round(x/9)*9,Math.round(y/9)*9,s,s,0,[pink,coral,'#ebb881',blue,paper][i%5]);
      }
      ctx.restore();
    }
    if(absolute>launchDetail.whiteWipe){
      const feather=h*.19;
      const edge=lerp(h,-feather,travel(absolute,launchDetail.whiteWipe,4.90));
      const mask=linear(0,edge,0,edge+feather,[[0,'#fafafa00'],[1,paper]]);
      rect(0,edge,w,h-edge,0,mask);
    }
  }

  function gallery(t, proof=false){
    background();
    const frames=portrait?[[.17,.22],[.73,.25],[.13,.57],[.79,.61],[.32,.78],[.68,.85],[.43,.14],[.86,.43]]:
      [[.18,.26],[.29,.19],[.62,.16],[.80,.20],[.13,.67],[.26,.81],[.74,.72],[.89,.69]];
    const phase=proof?Math.floor(t/.75):0;
    for(let i=0;i<frames.length;i++){
      const [a,b]=frames[i],sz=(i%3+4)*w*.031;
      const z=i%3;
      const start=i*.032;
      const pass=arrive(t,start,start+.59);
      const x=a*w+(1-pass)*(i%2?83:-83);
      const y=b*h+(1-pass)*(28+z*11);
      ctx.save();ctx.globalAlpha=glide(t,start,start+.25);
      ctx.translate(x,y);ctx.rotate(Math.sin(i*2.9)*(.075+(1-pass)*.085));
      ctx.shadowColor='#32233e41';ctx.shadowBlur=16+z*5;ctx.shadowOffsetY=12;
      photo(art[(i+phase)%art.length],-sz/2,-sz/2,sz,sz,16);
      ctx.restore();
    }
    title(proof?'Work you can see.':'From one idea.',h*.51,portrait?73:103,t);
  }

  function orbBeat(t){
    background();
    neutralRings(t*.4);
    if(t<1.12){
      displayWord('Go.',portrait?350:525,t);
    }else{
      const u=t-1.12, d=lerp(130,portrait?535:473,glide(u,0,.50));
      const x=m+Math.sin(u*1.9)*34,y=centerY+Math.cos(u*1.3)*20;
      const labels=['Creative','Audience','Launch','Insights','Reach','Studio'];
      for(let i=0;i<6;i++){
        const phase=i*Math.PI/3+u*.76;
        if(Math.sin(phase)>0)continue;
        quietTag(labels[i],x+Math.cos(phase)*d*.7-45,y+Math.sin(phase)*d*.46,90);
      }
      pearl(x,y,d,u*.91-.4);
      for(let i=0;i<6;i++){
        const phase=i*Math.PI/3+u*.76;
        if(Math.sin(phase)<=0)continue;
        quietTag(labels[i],x+Math.cos(phase)*d*.7-45,y+Math.sin(phase)*d*.46,90);
      }
    }
  }

  function domain(t){
    background();bloom(t*1.12,1.06);
    const zoom=lerp(1.54,.72,glide(t,.44,1.63));
    const pan=glide(t,1.15,2.6);
    const ww=w*.55*zoom,hh=82*zoom,x=m-ww/2-pan*w*.13,y=centerY-hh/2;
    glass.capture();glass.panel(x,y,ww,hh,{radius:hh*.51,bend:16,grain,tint:'#f1a0a069'});
    const text='yourbrand.co';
    ink(text.slice(0,Math.floor(glide(t,.05,.88)*text.length))+(t<.91?'|':''),x+ww/2,y+hh/2,ww*.12,'#fff',{weight:620});
    if(t>.87){
      const fly=glide(t,1.0,2.66), cam=camera(t,1.20+fly*.87,24+fly*131,-18,-.085+fly*.08,.033);
      const deviceX=w*(.59-fly*.30), deviceY=-99+fly*169;
      ctx.save();ctx.globalAlpha=glide(t,.87,1.32);
      glow(m+w*.20,y+38,w*.27,h*.18,'#fcc9ec9d',.74,-.30);
      for(let i=0;i<4;i++){
        const pose=planePose(cam,deviceX+100+i*67,deviceY+100+i*55,230+i*104,.18+i*.14,.24,.1+i*.18);
        ctx.save();ctx.globalAlpha*=.73;
        texturedPlane(ctx,art[2+i],pose,-35,-35,70,70,{steps:2});
        ctx.restore();
      }
      device(p,cam,boards[1],{x:deviceX,y:deviceY,z:323-fly*343,w:230,h:416,
        yaw:-.62+fly*.32,tilt:.27-fly*.42,roll:.48-fly*.81,light:1});
      ctx.restore();
    }
  }

  function categoryBeat(t){
    background();
    const absolute=15.30+t;
    const cuts=launchDetail.category;
    const index=Math.max(0,cuts.findLastIndex(cut=>absolute>=cut));
    const rowStep=portrait?70:80;
    const marker=index===0?0:lerp(index-1,index,arrive(absolute,cuts[index],cuts[index]+.28));
    const markerY=centerY+(marker-(categories.length-1)/2)*rowStep;
    glow(w*.131,markerY,35,35,'#d86e91bb');
    rect(w*.13-6,markerY-6,12,12,6,'#cb5c83');
    for(let i=0;i<categories.length;i++){
      const textY=centerY+(i-(categories.length-1)/2)*rowStep;
      ink(categories[i],w*.155,textY,portrait?57:84,i===index?dark:'#bcbabd',
        {align:'left',maxWidth:w*.41,weight:560});
    }
    const cam=camera(t,1.06+Math.sin(t*.89)*.026,Math.sin(t*1.14)*16,0,0,.008);
    for(let i=0;i<categories.length;i++){
      const from=cuts[i], to=cuts[i+1]??launchDetail.cardClear;
      if(absolute<from-.13 || absolute>to+.30)continue;
      const enter=i===0?arrive(absolute,from-.13,from+.30):travel(absolute,from-.13,from+.30);
      const exit=i===categories.length-1?depart(absolute,to-.13,to+.30):travel(absolute,to-.13,to+.30);
      const refreshAt=[launchDetail.advertisingRefresh,launchDetail.socialRefresh][i];
      const refresh=refreshAt?glide(absolute,refreshAt-.10,refreshAt+.19):0;
      const x=w*.235, y=(1-enter-exit)*h*.98;
      const card={x,y,z:69,w:w*(portrait?.39:.41),h:h*(portrait?.43:.94),roll:.024-enter*.024,
        yaw:-.12+enter*.09,tilt:.09-exit*.14,light:enter*(1-exit)};
      ctx.save();ctx.globalAlpha=glide(absolute,from-.13,from+.09)*(1-glide(absolute,to+.07,to+.30));
      floatingCard(p,cam,categoryBoards[i],card);
      if(refresh>0){
        ctx.globalAlpha*=refresh;
        floatingCard(p,cam,refreshedBoards[i],card);
      }
      ctx.restore();
    }
  }

  function toggle(t){
    background();
    const settle=travel(t,.74,1.02);
    const thumb=arrive(t,.84,1.02);
    for(let i=0;i<8;i++){
      const appear=arrive(t,1.02+i*.037,1.27+i*.037);
      if(appear===0)continue;
      const a=(i+.5)*Math.PI/4, s=Math.min(w*.13,122);
      const x=m+Math.cos(a)*(m-s*.80),y=centerY+Math.sin(a)*(centerY-s*.79)+(1-appear)*18;
      ctx.save();ctx.globalAlpha=appear;
      ctx.filter='saturate(.65)';
      photo(art[i],x-s/2,y-s/2,s,s,14);
      ctx.restore();
    }
    const sw=lerp(w*.25,128,settle),sh=sw*.47;
    const gap=portrait?20:28, labelWidth=portrait?225:288;
    const x=m-sw/2+settle*(labelWidth+gap)/2,y=centerY-sh/2;
    const caption=glide(t,.86,1.08);
    ctx.save();ctx.globalAlpha=caption;
    ink('Always on',x-gap,centerY,portrait?49:67,dark,{align:'right',weight:690,maxWidth:labelWidth});
    ctx.restore();
    const from=[182,181,188],to=[101,170,135];
    const state='rgb('+from.map((v,i)=>Math.round(lerp(v,to[i],thumb))).join(',')+')';
    rect(x,y,sw,sh,sh/2,state,'#2527352a',1.4);
    const knob=sh*.80,kx=x+lerp(sh*.1,sw-knob-sh*.1,thumb),ky=y+sh*.1;
    ctx.save();ctx.shadowColor='#1d233240';ctx.shadowBlur=7;ctx.shadowOffsetY=2;
    rect(kx,ky,knob,knob,knob/2,'#fafafc');
    ctx.restore();
    rect(kx+1,ky+1,knob-2,knob-2,(knob-2)/2,null,'#ffffffbd',1);
  }

  function workstation(t, topDown=false){
    background();
    const u=topDown?0:travel(t,.93,1.48);
    const frameW=topDown?w*.88:w*lerp(.91,.54,glide(t,1.48,2.40));
    const frameH=h*(topDown?.84:.76), sx=m-frameW/2,sy=centerY-frameH/2;
    ctx.save();rect(sx,sy,frameW,frameH,35,'#cacaCA');ctx.clip();
    const pegboardLight=(isNight,alpha)=>{
      if(alpha===0)return;
      const tones=isNight?['#1e2333','#343f58','#101423']:['#d9d3c9','#aaa69f','#e7e3d9'];
      ctx.save();ctx.globalAlpha=alpha;
      rect(sx,sy,frameW,frameH,0,linear(sx,sy,sx+frameW,sy+frameH,[[0,tones[0]],[.55,tones[1]],[1,tones[2]]]));
      ctx.translate(sx,sy);
      ctx.fillStyle=pegboard[isNight?1:0];ctx.fillRect(0,0,frameW,frameH);
      ctx.restore();
    };
    pegboardLight(false,1);
    pegboardLight(true,u);
    if(topDown){
      ctx.save();ctx.translate(m,centerY);ctx.rotate(-.23);
      ctx.shadowColor='#3434408b';ctx.shadowBlur=22;ctx.shadowOffsetY=15;
      rect(-430,-258,900,570,3,linear(-429,-250,470,312,[[0,'#fffdf6'],[.57,'#f4f2ed'],[1,'#d6d2c9']]));
      ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      ctx.save();rect(-430,-258,900,570,3);ctx.clip();
      ctx.drawImage(reliefTile('paper'),-430,-258,900,570);
      ctx.restore();
      path([[-430,310],[469,310]],null,'#6f63577d',1.7);
      for(let i=0;i<49;i++)path([[-430+i*20,-258],[-430+i*20,312]],null,'#8d95a645',1);
      for(let i=0;i<29;i++)path([[-430,-258+i*20],[471,-258+i*20]],null,'#8d95a642',1);
      rect(-468,170,302,10,5,linear(-468,170,-468,180,[[0,'#26242d'],[.49,'#62626c'],[1,'#0d0d11']]));
      rect(-465,171,30,8,2,'#cac8c9');
      ctx.restore();
      glow(m-80,centerY+109,frameW*.31,84,'#2b293b77',.83,-.43);
      const cam=camera(t,1.18+Math.sin(t*.9)*.054,Math.sin(t*.9)*40,9,-.018,.045);
      device(p,cam,boards[3],{x:16,y:-24,w:211,h:365,yaw:-.095,tilt:-.13,roll:-.08,light:1});
      glow(m+frameW*.39,sy+60,frameW*.36,frameH*.55,'#fff9f1ac',1,-.5);
    }else{
      const bench=sy+frameH*.85;
      rect(sx,bench,frameW,20,0,u>.5?'#293146':'#aba499');
      glow(m,bench+10,frameW*.57,64,u>.5?'#11131dca':'#41454f89');
      const pcScreen=surface(800,460),q=paint(pcScreen);q.rect(0,0,800,460,0,'#f8f7f8');
      pcScreen.getContext('2d').globalAlpha=1-glide(u,.28,.50);
      q.ink('Through the day',400,229,64,dark,{weight:750});
      pcScreen.getContext('2d').globalAlpha=glide(u,.50,.74);
      q.ink('Through the night',400,229,64,dark,{weight:750});
      for(const sign of [-1,1]){
        const x=m+sign*frameW*.365,y=bench-135;
        glow(x+15,bench-4,60,9,'#131521a6',.75);
        rect(x-38,y,76,129,15,linear(x-39,y,x+38,y,[[0,'#41424a'],[.55,'#c4c0bf'],[1,'#5a575d']]));
        rect(x-35,y+4,70,121,12,null,u>.5?'#afc1e272':'#f5f0dfd7',1.5);
        for(const dy of [28,82]){
          const yy=y+dy;
          const rim=linear(x-15,yy-17,x+16,yy+16,[[0,'#a1a4ad'],[.45,'#24252d'],[1,'#101016']]);
          rect(x-19,yy-19,38,38,19,rim);
          rect(x-14,yy-14,28,28,14,'#20212a');
          rect(x-10,yy-10,20,20,10,linear(x-8,yy-9,x+8,yy+9,[[0,'#5b5f6b'],[.63,'#373942'],[1,'#11131a']]));
          rect(x-5,yy-6,10,10,5,'#292b34');
        }
      }
      rect(m-frameW*.29,sy+53,frameW*.13,38,6,u>.5?'#515362':'#e3d6bf');
      ctx.beginPath();ctx.arc(m+frameW*.35,sy+86,31,0,Math.PI*2);ctx.strokeStyle=u>.5?'#63616d':'#8a7771';ctx.lineWidth=9;ctx.stroke();
      const cam=camera(t,frameW/w*.97,Math.sin(t*1.05)*35,10,0,.021);
      device(p,cam,pcScreen,{x:0,y:-39,w:720,h:423,yaw:-.045,tilt:.04,roll:-.02,laptop:true,light:1-u});
      glow(m+frameW*.37,sy+frameH*.28,frameW*.45,frameH*.57,'#feedd48d',1-u,-.48);
      glow(m+frameW*.37,sy+frameH*.28,frameW*.45,frameH*.57,'#3e579553',u,-.48);
    }
    texture(.20);ctx.restore();
  }

  function queue(t){
    background();
    const base=h*.52-t*98;
    for(let i=-2;i<13;i++){
      const y=base+i*56, bright=Math.abs(y-centerY)<27;
      ink(tasks[(i+14)%tasks.length],m+(portrait?50:128),y,portrait?52:62,bright?dark:'#c0bfc2',
        {align:'center',maxWidth:w*.91});
      if(bright)rect(w*.14,y-5,10,10,5,pink);
    }
  }

  function montage(t){
    background();
    if(t<2.42){
      const s=w*(portrait?.205:.128);
      const spread=travel(t,.70,1.03);
      for(let i=0;i<7;i++){
        const r=i<4?0:1,v=i<4?i:i-4;
        const start=i===0?0:r?1.40+v*.052:.70+(i-1)*.052;
        const arriveAt=arrive(t,start,start+.35);
        const offset=r?v-1:v-1.5*spread;
        photo(art[i],m+(offset-.5)*s,centerY-s*.54+r*s*.83+(1-arriveAt)*24,
          s-5,s-5,10,i===0?1:glide(t,start,start+.22));
      }
    }else if(t<3.51){
      centered('Preparing the next round',centerY,portrait?46:62,dark,{weight:620});
      pearl(m+w*.32,centerY,32,t*2,false);
    }else gallery(t-3.51,true);
  }

  function growth(t){
    background();
    if(t<2){
      title(t<.43?'Campaigns':'Campaigns in motion.',centerY,portrait?63:82,t,t<.43?'#c65f90':dark);
      return;
    }
    const u=glide(t,2,3.4);
    const s=w/13;
    for(let i=0;i<13;i++){
      const height=(.092+i*.041)*h*(.50+u*.50);
      const x=i*s,y=h-height;
      rect(x+5,y,s-9,height,Math.min(height/2,16),linear(x,y,x+s,h,[[0,lavender],[.35,pink],[1,coral]]));
    }
    const value=Math.round(28940+7600*u);
    centered(value.toLocaleString('en-US'),h*.49,portrait?177:247,dark,{weight:790});
  }

  const launch=[launchOpen,phoneReveal,gallery,orbBeat,
    t=>{background();if(t<.55)title('Meet',centerY,116,t);else brand('Daymark',t);},
    domain,categoryBeat,toggle,workstation,queue,montage,t=>workstation(t,true),growth,
    t=>{background();title('daymark.studio',centerY,portrait?58:65,t,dark,{weight:720});}];

  function world(t,purple=false,tight=0, pan=0){
    background(purple?'#ccd0ea':'#becce1');
    const plate=landscapes[purple?1:0];
    const zoom=Math.max(w/plate.width,h/plate.height)*(1.09+tight*.18+Math.sin(t*.48)*.045);
    const scale=Math.max(zoom,(w+Math.abs(pan)*2+72)/plate.width);
    ctx.drawImage(plate,m-plate.width*scale*.5+Math.sin(t*.64)*35+pan,
      centerY-plate.height*scale*.5+Math.sin(t*.53+.7)*49,plate.width*scale,plate.height*scale);
    glow(m,centerY-h*.30,w*.62,h*.27,purple?'#ced5fc8e':'#fef4e099');
    const rng=seeded(purple?4683:76);
    for(let i=0;i<(purple?43:27);i++){
      const side=(purple||i%3)?1:-1;
      const y=h*(.77+rng()*.31), x=(side===1?0:w)+side*(rng()*w*.22-35);
      const stem=(purple?31:19)+rng()*h*.16, pull=Math.sin(t*.93+i*.24)*(21+stem*.16);
      const color=purple?['#8558a8','#b992dc','#eaccf2','#6e4994'][i%4]:
        ['#9d536e','#cb7b94','#fcc9d2','#f4aebb'][i%4];
      ctx.save();ctx.globalAlpha=.39+rng()*.56;
      path([[x,y],[x+pull*.28,y-stem*.53],[x+pull,y-stem]],null,color,1.1+stem*.011);
      for(let j=0;j<4;j++){
        const xx=x+pull+Math.sin(i+j*2.1)*(5+rng()*12),yy=y-stem+j*4.6;
        ctx.beginPath();ctx.ellipse(xx,yy,3+rng()*8,2+rng()*4,pull*.022,0,Math.PI*2);
        ctx.fillStyle=color;ctx.fill();
      }
      ctx.restore();
    }
  }

  function neon(t,position='diagonal'){
    background(night);
    const twirl=Math.sin(t*.75)*.14;
    if(position==='top'){
      rect(0,0,w,h*.43,0,linear(0,0,w*.12,h*.43,
        [[0,'#be534ee6'],[.29,'#bd574d86'],[.71,'#8c2f2f0f'],[1,'#651a2000']]));
    }
    if(position!=='bottom'){
      const a=position==='diagonal'?-.43+twirl:twirl;
      glow(w*.23,h*.01,w*1.19,h*.38,'#c04f41ff',1,a);
      glow(w*.34,h*.006,w*.74,h*.13,'#e99f86f4',1,a);
      glow(w*.18,-h*.026,w*.58,h*.08,'#fddfcfd9',1,a);
    }
    const bottom=position==='bottom';
    glow(w*.85,h*1.034,w*1.19,h*(bottom?.42:.31),'#c95e54f5',1,bottom?-.29+twirl:-.50+twirl);
    glow(w*.71,h*1.03,w*.91,h*.19,'#f5b5a7da',1,-.31+twirl);
    texture(.09);
  }
  function label(text,x,y,ww,fill=paper){
    rect(x,y,ww,43,3,fill,'#fff7f7a9');
    ink(text,x+ww/2,y+20.5,24,fill===paper?dark:'#fafafa',{weight:600,maxWidth:ww-16});
  }
  function spark(x,y,d,color){
    const pts=[];
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,r=i%2?d*.22:d*.5;
      pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);
    }
    path(pts,color,'#ffecebbb',1.5);
  }
  function floatingIcon(x,y,emoji,s=50,purple=false){
    const g=linear(x-s/2,y-s/2,x+s/2,y+s/2,[[0,purple?'#ae95ec':'#e29c77'],[1,purple?'#6648ae':'#c45e49']]);
    ctx.save();ctx.shadowColor=purple?'#714badaa':'#c0544895';ctx.shadowBlur=28;ctx.shadowOffsetY=12;
    rect(x-s/2,y-s/2,s,s,s*.24,g,'#fef2e9e2',1.1);
    ctx.restore();
    ink(emoji,x,y,s*.51,'#fff8f6',{weight:750,spacing:0});
  }

  function pathCursor(x,y){
    path([[x,y],[x+9,y+28],[x+15,y+18],[x+27,y+16]],'#faf9fc','#292431',2);
  }
  function cloudEdge(x,y,s,side){
    const set=side>0?'#dae8f2':'#c6d5df';
    ctx.save();ctx.shadowColor='#7793b181';ctx.shadowBlur=45;ctx.shadowOffsetY=21;
    const cloud=linear(x-s,y-s,x+s,y+s,[[0,'#f1f5fb'],[.52,set],[1,'#9fb5c7']]);
    ctx.beginPath();
    ctx.moveTo(x-s*1.9,y+s*.35);ctx.bezierCurveTo(x-s*1.18,y-s*.36,x-s*.90,y-s*.19,x-s*.58,y-s*.45);
    ctx.bezierCurveTo(x-s*.45,y-s*1.17,x+s*.23,y-s*1.02,x+s*.42,y-s*.47);
    ctx.bezierCurveTo(x+s*.86,y-s*.64,x+s*1.33,y-s*.16,x+s*1.5,y+s*.37);
    ctx.bezierCurveTo(x+s*.71,y+s*.71,x-s*1.31,y+s*.74,x-s*1.9,y+s*.35);
    ctx.fillStyle=cloud;ctx.fill();ctx.restore();
  }
  function dome(cx,cy,r,t){
    ctx.save();
    ctx.beginPath();ctx.ellipse(cx,cy,r,r*.84,0,0,2*Math.PI);ctx.clip();
    glow(cx-r*.32,cy-r*.53,r*.80,r*.58,'#ffffffd8',.91,-.34);
    glow(cx+r*.63,cy+r*.45,r*.52,r*.49,'#c59fedc5',.82);
    glow(cx-r*.4,cy+r*.60,r*.50,r*.23,'#fef1dcc9',.83);
    const g=linear(cx-r,cy-r,cx+r,cy+r,[[0,'#fff3f1d8'],[.20,'#ffffff6e'],[.49,'#ffffff08'],[.71,'#f9cdc347'],[.93,'#ffffffa8'],[1,'#e2c2fabd']]);
    ctx.beginPath();ctx.ellipse(cx,cy,r-1,r*.84-1,0,0,2*Math.PI);
    ctx.strokeStyle=g;ctx.lineWidth=9;ctx.stroke();
    ctx.beginPath();ctx.ellipse(cx,cy,r-9,r*.84-7,0,t*.08+Math.PI,2.24*Math.PI);
    ctx.strokeStyle='#ffffffbe';ctx.lineWidth=2;ctx.stroke();
    ctx.restore();
  }
  function workflowHook(t){
    world(t,false,.4);
    const rotate=glide(t,0,1.14), rise=(1-rotate)*230;
    glass.capture();
    const y=h*.408+rise, r=Math.min(w*.41,328);
    dome(m,y,r,t);
    if(t>.26){
      title('Great scripts',y-64,portrait?81:106,t-.22,dark,{weight:800});
      if(t>.37)title('start somewhere.',y+17,portrait?76:102,t-.37,'#251928',{weight:800});
      if(t>.65)title('Start here.',y+95,portrait?60:65,t-.65,'#be5c51',{serif:true,weight:650});
    }
    glow(m,y-r*.76,114,97,'#d07757bf');
    floatingIcon(m,y-r*.78,'✦',69);
    glass.panel(m-117,y+r*.54,234,47,{radius:23,grain,bend:25,tint:'#fff5ef44'});
    ink('A better first draft',m,y+r*.54+22,19,'#573c49',{weight:650});
    texture(.11);
  }

  function cloudBeat(t){
    world(t,false,.65);
    const travel=glide(t,0,.5);
    const line=t<1.58?'A blank':'Start with';
    title(line,h*.337,portrait?122:119,t,'#d0746a',{weight:560});
    title(t<1.58?'page?':'a plan.',h*.417,portrait?137:119,t-.22,'#c46c60',{weight:550,serif:t>1.5});
    glass.capture();
    glass.panel(m-145,h*.51,290,68,{radius:21,grain,bend:36,tint:'#ffffff79'});
    for(let i=0;i<3;i++)floatingIcon(m+(i-1)*81,h*.537,['✦','≋','↗'][i],42);
    floatingIcon(m,h*.665,'✦',76);
    cloudEdge(-w*.12+225*travel-Math.sin(t*2)*83,h*.23-80*travel,w*.22,-1);
    cloudEdge(w+.24*w-glide(t,1.72,2.55)*w*.18,h*.49,w*.30,1);
    dome(m,h*.83,Math.min(w*.58,480),t);
  }

  function promptBeat(t){
    const at=4.87+t,q=workflowDetail;
    const lift=travel(at,...q.promptLift);
    const zoom=.12+lift*.14;
    world(t,false,zoom,w*.24);
    glow(m,h*.20,w*.68,h*.42,'#e98c9cb4',.81);
    glow(w*.70,h*.48,w*.60,h*.25,'#fce2c075',.64,-.14);
    glass.capture();
    const appear=arrive(at,q.promptIn-.14,q.promptIn+.21);
    const press=arrive(at,q.submit,q.submit+.047)*(1-glide(at,q.submit+.047,q.submit+.20));
    const fw=Math.min(w*lerp(.695,.733,lift),598);
    const x=m-fw/2+lerp(-87,0,appear);
    const y=h*lerp(.274,.188,lift)+(1-appear)*35;
    const font=portrait?34:36;
    const command='Write a launch script';
    const entered=command.slice(0,Math.ceil(ramp(at,...q.type)*command.length));
    ctx.save();
    ctx.globalAlpha=appear;
    glass.panel(x,y,fw,138,{radius:31,bend:37,grain,lift:7,tint:'#fff1eab2'});
    rect(x+15,y+15,fw-30,108,23,'#fff5f12c','#fffbf7b9',1.1);
    ink(entered,x+34,y+47,font,'#574049',{align:'left',maxWidth:fw*.74,weight:520});
    ink('＋',x+36,y+101,24,'#ac717a',{align:'left'});
    if(at<q.type[1]&&Math.floor(at*5)%2===0){
      ctx.font=`520 ${font}px "Segoe UI", Arial`;
      const tx=x+40+Math.min(fw*.72,ctx.measureText(entered).width);
      path([[tx,y+30],[tx,y+61]],null,'#a66777',1.5);
    }
    const buttonX=x+fw-49,buttonY=y+93;
    glow(buttonX,buttonY,46+press*22,46+press*22,'#d96e86aa',.53+press*.37);
    floatingIcon(buttonX,buttonY,'↑',42-press*5);
    ctx.restore();

    const key=91, gap=14, keys=[['W','R','E'],['A','D']];
    for(let row=0;row<keys.length;row++){
      const labels=keys[row];
      for(let i=0;i<labels.length;i++){
        const bx=m-(labels.length*(key+gap)-gap)/2+i*(key+gap);
        const by=h*lerp(.546,.581,lift)+row*101;
        const note=q.type[0]+(i+row*labels.length)*.105;
        const pressKey=arrive(at,note,note+.037)*(1-glide(at,note+.037,note+.12));
        ctx.save();ctx.globalAlpha=appear*.79;
        glass.panel(bx+pressKey*1.6,by+pressKey*3,key,key,{radius:12,bend:16,lift:4,
          tint:pressKey>.2?'#fff6edb3':'#f2a4b034'});
        ink(labels[i],bx+key/2,by+key/2+pressKey*2,20,pressKey>.2?'#9c5969':'#fff8f0',{weight:620});
        ctx.restore();
      }
    }

    const answer=arrive(at,q.responseIn,q.responseIn+.27);
    if(answer>0){
      ctx.save();ctx.globalAlpha=glide(at,q.responseIn,q.responseIn+.19);
      const boxX=x+64, boxY=y+180+30*(1-answer), boxW=fw-128;
      glass.panel(boxX,boxY,boxW,180,{radius:32,bend:29,grain,lift:8,tint:'#fef0e9a1'});
      ink('The usual',m,boxY+66,portrait?37:36,'#6d5159',{weight:460,spacing:.025});
      const phrase='opening.';
      ink(phrase.slice(0,Math.ceil(ramp(at,...q.responseType)*phrase.length)),m,boxY+113,49,'#a35c6f',
        {serif:true,weight:520,spacing:-.05});
      ctx.restore();
    }
    for(let i=0;i<4;i++){
      const x0=m+(i-1.5)*w*.245+Math.sin(t*1.3+i)*14;
      const y0=h*(.28+i*.112)+Math.sin(i*2.2+t*1.8)*47;
      spark(x0,y0,25+i*5,i%2?'#f8b7d2b8':'#e187afc7');
    }
    if(at>4.96&&at<6.84){
      const approach=travel(at,5.22,q.hover);
      const leave=depart(at,q.submit+.06,6.83);
      pathCursor(lerp(m-30,buttonX+5,approach)-leave*129,lerp(h*.635,buttonY+6,approach)+leave*118);
    }
    if(at>q.firstTag)label(at<q.secondTag?'Sound':'Sound familiar?',m-121,h*.58,242);
    if(at<5.36){
      const sweep=glide(at,4.87,5.39);
      cloudEdge(lerp(w*.11,-w*.44,sweep),h*.23,w*.32,-1);
      cloudEdge(lerp(w*.77,w*1.45,sweep),h*.77,w*.33,1);
    }
    if(at>q.blackWipe){
      const feather=h*.22;
      const edge=lerp(0,h+feather,travel(at,q.blackWipe,9.10));
      const mask=linear(0,edge-feather,0,edge,[[0,night],[1,'#15131900']]);
      rect(0,0,w,Math.min(edge,h),0,mask);
    }
  }

  function inspectBeat(t){
    neon(t,'bottom');const top=h*.225;
    for(let row=0;row<10;row++){
      const y=top+row*17;
      for(let i=0;i<5;i++){
        const x=m-w*.29+i*w*.115;
        rect(x,y,w*(.073+.03*Math.sin(row*7+i)),2.6,1,i%2?'#c38d85':'#faf5f2');
      }
    }
    const lensX=m-130+260*glide(t,.15,1.9),lensY=top+48+Math.sin(t*2)*47;
    glass.capture();glass.panel(lensX-46,lensY-46,92,92,{radius:46,bright:false,bend:25,grain});
    path([[lensX+30,lensY+29],[lensX+67,lensY+65]],null,'#f1c2b6',8);
    const lede=t<1.45?'Where did':'That come from?';
    title(lede,h*.56,portrait?74:91,t<1.45?t:t-1.45,t<1.45?'#fcf7f7':'#d9806c',{serif:t>1.45});
    if(t>1.86)floatingIcon(m,h*.665,'!',53);
  }

  function comments(t){
    neon(t,'bottom');glass.capture();
    const a=arrive(t,0,.55),ww=Math.min(w*.65,490),x=m-ww/2,y=h*.32+(1-a)*99;
    label('Then the audience notices',m-167,h*.22,334);
    glass.panel(x,y,ww,h*.36,{radius:33,grain,bright:true,bend:35,tint:'#de8a7ca8'});
    for(let i=0;i<4;i++){
      const start=i/4.1;
      const seat=arrive(t,start,start+.27);
      if(seat===0)continue;
      const r=y+30+i*(portrait?70:45)+(1-seat)*17,s=36;
      ctx.save();ctx.globalAlpha=glide(t,start,start+.19);
      rect(x+25,r,s,s,s/2,'#eab3a6');
      rect(x+76,r+1,ww-111,33,16,'#fff4ed');
      ink(['Where is that from?','Can you show an example?','I have heard this before.','What happens next?'][i],
        x+90,r+17,16,'#2d1e26',{align:'left',maxWidth:ww-145,weight:590});
      ctx.restore();
    }
  }

  function method(t){
    world(t,true,.21);glass.capture();
    const fw=Math.min(w*.64,530), x=m-fw/2,y=h*.31 + (1-glide(t,0,.50))*160;
    label(t<1.95?'A better workflow':'Six clear steps',m-121,h*.23,242);
    glass.panel(x,y,fw,h*.36,{radius:40,bend:32,grain,tint:'#f2e4fe9e'});
    const tab=linear(x+90,y+58,x+260,y+186,[[0,'#8a72cd'],[.47,'#bba6f2'],[1,'#624da3']]);
    const iconW=fw*.58,iconX=m-iconW/2;
    rect(iconX,y+64,iconW,112,19,tab,'#dcd0fd',2);
    rect(iconX+9,y+50,iconW*.43,31,11,'#a088de');
    for(let i=0;i<3;i++){
      ctx.save();ctx.translate(m+(i-1)*31,y+82-26*glide(t,.35,1.45));ctx.rotate((i-1)*.2);
      rect(-43,-46,86,83,8,'#fff8ff','#d8c9fb');
      for(let j=0;j<4;j++)rect(-27,-25+j*12,54-j*4,3,1,'#d6c6f3');
      ctx.restore();
    }
    ink('Draftline',m,y+h*.258,portrait?88:67,'#5f458f',{weight:650,serif:true,maxWidth:fw*.93});
    if(t>1.60){
      const progress=glide(t,1.60,2.50);
      for(let i=0;i<6;i++){
        const a=Math.PI*2*i/6+t*.34, xx=m+Math.cos(a)*fw*.76*progress, yy=y+h*.15+Math.sin(a)*h*.22*progress;
        glass.panel(xx-49,yy-43,98,86,{radius:15,bend:18,grain,tint:'#fff2ff9c'});
        ink(String(i+1).padStart(2,'0'),xx,yy,36,'#7053b2',{serif:true,weight:760});
      }
    }
  }

  function process(t){
    const at=t+17.57,q=workflowDetail;
    neon(t,'top');
    const fw=Math.min(w*.69,510), x=m-fw/2, y=h*.344;
    const chapters=['Draftline starts','Opening ideas','Builds the outline','Plans each scene',
      'Then checks','Verifies each claim','Links the sources'];
    const section=q.chapter.findLastIndex(cue=>at>=cue);
    const shown=Math.max(0,section);
    const cut=q.chapter[shown];
    const seat=glide(at,cut,cut+.12);
    const labelW=335+Math.min(78,chapters[shown].length*3);
    const topY=h*.124+(1-seat)*9;
    rect(m-labelW/2,topY,labelW,55,4,'#fff6ef','#fff9ed');
    ink(chapters[shown],m,topY+26,30,'#36232b',{weight:610,maxWidth:labelW-14});
    for(const xx of [m-labelW/2-6,m+labelW/2+6]){
      rect(xx-3,topY-6,6,6,0,'#fff3e9');
      rect(xx-3,topY+60,6,6,0,'#fff3e9');
    }
    if(at<q.panelIn){
      const a=glide(t,0,.22);
      const pull=glide(at,17.92,18.31);
      const cx=m-128*pull,cy=h*.462-109*pull;
      ctx.save();ctx.globalAlpha=a;
      glow(cx,cy,105,98,'#e29678a2',.9);
      rect(cx-46,cy-46,92,92,21,'#fff7eb','#ffffff',1.6);
      ink('✦',cx,cy,60,'#cc7a60',{weight:690});
      ink('Draftline',m,h*.686,62,'#954d40',{serif:true,weight:600});
      ctx.restore();
      return;
    }
    const panel=glide(at,q.panelIn,q.panelIn+.14);
    glass.capture();
    ctx.save();ctx.globalAlpha=panel;
    const py=y+(1-panel)*46;
    glow(m,py+h*.27,fw*.65,h*.30,'#da7d6d4e');
    glass.panel(x,py,fw,h*.495,{radius:25,bright:false,bend:30,grain,lift:9,tint:'#2b1d249b'});
    rect(m-177,h*.225,354,52,10,'#fff6ef','#fffbda');
    ink(at<20.87?'✦   Drafting…':at<22.38?'⌕   Checking…':'✓   Sources ready',m,h*.244,25,'#a47974',
      {weight:530,spacing:.03});
    const labels=['Opening shot','Story beat','Tighten the opener','B-roll cue','Fact check',
      'Product close-up','Sources','Proof and result','Review headlines','End card'];
    for(let i=0;i<labels.length;i++){
      const enter=q.rowsIn[0]+i*.028;
      const reached=glide(at,enter,enter+.235);
      const pulse=q.rowWave.reduce((v,time)=>Math.max(v,1-glide(Math.abs(at-time-i*.023),0,.16)),0);
      const yy=py+38+i*h*.043+(1-reached)*16+5*pulse;
      const xp=x+72+10*pulse*Math.sin(i*.8);
      const width=fw-125;
      const ghost=lerp(.73,.15,i/(labels.length-1));
      ctx.save();ctx.globalAlpha*=lerp(ghost,1,reached);
      rect(xp+4,yy+5,width,45,9,'#100d12c9');
      rect(xp,yy,width,42,8,linear(xp,yy,xp+width,yy+41,[[0,'#fddfd5'],[.32,'#fff8f1'],[1,'#fdf5f3']]),'#fcd4cb',1);
      rect(xp+1,yy+1,62,40,8,linear(xp,yy,xp+62,yy+41,[[0,'#e9a384'],[1,'#c25f52']]));
      ink(String(i+1).padStart(2,'0'),xp+30,yy+20,21,'#fff7ec',{weight:700,spacing:0});
      ink(labels[i],xp+75,yy+14,17,'#473036',{weight:620,align:'left',maxWidth:width-91});
      rect(xp+75,yy+27,(width-98)*(.39+i%3*.16),2,1,'#c7a5a589');
      rect(xp+width-16,yy+12,6,6,3,pulse>.35?'#d57f6f':'#d7b4ae');
      ctx.restore();
    }
    for(let i=0;i<q.icons.length;i++){
      const arrive=glide(at,q.icons[i],q.icons[i]+.23);
      if(arrive===0)continue;
      const xx=x+17-(1-arrive)*45, yy=py+h*(.16+i*.108);
      glow(xx,yy,63,58,'#d4796b83',arrive);
      ctx.save();ctx.globalAlpha*=arrive;
      rect(xx-28,yy-26,56,52,12,'#fef3e8','#f9ccb4');
      ink(i===0?'▤':'⌕',xx,yy,31,'#cd7767',{weight:710});
      rect(xx+20,yy+8,18,18,9,'#cc6f63','#feebe2');
      ctx.restore();
    }
    ctx.restore();
  }

  function promptContrast(t){
    neon(t);
    const labels=['Generic opener','No specifics','No sources','Another rewrite'];
    const phrase=labels[Math.min(3,Math.floor(t/1.11))];
    const y=h*.57,x=m-Math.min(w*.275,250),ww=2*(m-x);
    for(const a of [x,x+ww])path([[a,h*.11],[a,h*.86]],null,'#ffffff53');
    path([[w*.09,y],[w*.91,y]],null,'#ffffff45');
    label(phrase,x,y-20,ww);
    for(const a of [x,x+ww]) for(const j of [-20,16])rect(a-3,y+j-3,6,6,0,paper);
    for(let i=0;i<4;i++)if(t>i*.85){
      const x0=m+Math.sin(i*5.4+t)*w*.32,y0=h*(.31+i*.12);
      floatingIcon(x0,y0,['?','!','×','↺'][i],45);
    }
  }

  function diagram(t){
    world(t,true,.33+t*.07);
    const shiftX=m-travel(t,.33,1.76)*w*.38;
    glass.capture();const fw=w*.44, y=h*.365;
    glass.panel(shiftX-fw/2,y,fw,h*.30,{radius:34,bend:37,grain,tint:'#e1d3fd81'});
    ink('Draftline',shiftX,y+h*.15,portrait?61:71,'#5d4299',{serif:true,weight:680,maxWidth:fw-20});
    for(let i=0;i<3;i++){
      const start=1+i*.76,xx=w*.67,yy=y+h*.06+i*h*.108;
      const line=travel(t,start,start+.47);
      if(line===0)continue;
      const points=[[shiftX+fw/2,y+h*.13],[shiftX+fw/2+89,y+h*.15],[xx-140,yy],[xx-45,yy]];
      const blend=(a,b)=>[lerp(a[0],b[0],line),lerp(a[1],b[1],line)];
      const first=blend(points[0],points[1]),middle=blend(points[1],points[2]),last=blend(points[2],points[3]);
      const elbow=blend(first,middle),end=blend(elbow,blend(middle,last));
      ctx.beginPath();ctx.moveTo(...points[0]);
      ctx.bezierCurveTo(...first,...elbow,...end);
      ctx.strokeStyle='#fdf5ff';ctx.lineWidth=2;ctx.stroke();
      const vis=arrive(t,start+.34,start+.65);
      ctx.save();ctx.globalAlpha=glide(t,start+.34,start+.59);
      ctx.translate(0,(1-vis)*13);
      floatingIcon(xx,yy,['✦','✓','↗'][i],60,true);
      ink(['A sharper opening','Evidence you can check','A script ready to shoot'][i],xx,yy+57,portrait?22:29,
        '#402f5f',{weight:670,maxWidth:w*.39});
      ctx.restore();
    }
    if(t>5.14){
      title('Less rewriting.',h*.36,portrait?66:93,t-5.14,'#fdf6ff',{weight:760});
      title('More making.',h*.43,portrait?65:91,t-5.36,'#7155b4',{weight:760});
    }
  }
  function closeWorkflow(t){
    background('#18181b');
    const y=centerY+Math.sin(t*.8)*13, span=portrait?184:260;
    const p=t<2.13?t:t<4.5?t-2.13:t-4.5;
    const x=m-span*glide(t,0,.55), x2=m+span*glide(t,0,.55);
    if(t>.18){
      ink('{',x,y,47,paper,{weight:450});
      ink('}',x2,y,47,paper,{weight:450});
    }
    if(t<2.13){
      title('Make the first',y-24,portrait?34:47,p,paper,{weight:560});
      title('draft count.',y+21,portrait?40:52,p-.19,'#d17965',{weight:670});
    } else if(t<4.5) {
      title('GET THE TEMPLATE',y-75,portrait?32:38,p,'#d9816e',{weight:550,spacing:.04});
      label('Draftline',m-span+37,y-22,2*(span-37));
      if(p>.39)title('Build the next one.',y+74,portrait?29:39,p-.39,paper,{weight:560});
    } else label('draftline.studio',m-span+37,y-22,2*(span-37));
    if(t<.5)for(let i=0;i<3;i++){
      const v=glide(t,0,.50);
      rect(m+(i-1)*w*.23*(1+v),y+Math.sin(i*3.2+t)*170,50*(1-v),50*(1-v),1,i===1?coral:'#fff');
    }
  }

  const workflowShots=[workflowHook,cloudBeat,promptBeat,inspectBeat,comments,method,
    process,promptContrast,diagram,closeWorkflow];
  const draw=workflow?workflowShots:launch;

  return {
    dispose(){},
    drawFrame(frame){
      const t=Math.max(0,frame/fps);
      const index=Math.min(draw.length-1,Math.max(0,boundaries.findLastIndex(cut=>cut<=t)));
      ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
      draw[index](t-boundaries[index]);
      out.drawImage(work,0,0,width,height);
    },
  };
}
