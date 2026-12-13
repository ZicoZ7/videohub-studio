export const clamp = t => Math.max(0, Math.min(1, t));
export const ramp = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = t => { const x = clamp(t); return x*x*(3-2*x); };
export const glide = (t,a,b) => smooth(ramp(t,a,b));
export const lerp = (a,b,t) => a+(b-a)*t;

// Absolute-time curves keep playback, frame seeking, and export identical.
function cubicAt(t, a, b) {
  const rest = 1 - t;
  return 3 * rest * rest * t * a + 3 * rest * t * t * b + t * t * t;
}

function timingCurve(x1, y1, x2, y2) {
  return (time, start, end) => {
    const progress = ramp(time, start, end);
    if (progress === 0 || progress === 1) return progress;
    let low = 0;
    let high = 1;
    for (let i = 0; i < 14; i++) {
      const middle = (low + high) / 2;
      if (cubicAt(middle, x1, x2) < progress) low = middle;
      else high = middle;
    }
    return cubicAt((low + high) / 2, y1, y2);
  };
}

export const arrive = timingCurve(.18, .70, .28, 1);
export const travel = timingCurve(.44, 0, .22, 1);
export const depart = timingCurve(.42, 0, .76, .44);

export function surface(w,h) {
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c;
}

export function seeded(seed) {
  return () => {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}

const finishTiles=new Map();

// Local detail belongs to the material. Long marks follow metal brushing,
// while paper and skin break up at different scales.
export function reliefTile(kind){
  if(finishTiles.has(kind))return finishTiles.get(kind);
  const size=192, canvas=surface(size,size), ctx=canvas.getContext('2d');
  const texels=ctx.createImageData(size,size);
  const sample=seeded(983+kind.length*37);
  const lines=Array.from({length:size},sample);
  const clouds=Array.from({length:100},sample);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const a=x/size*9,b=y/size*9,i=Math.floor(a),j=Math.floor(b);
    const fx=smooth(a-i),fy=smooth(b-j);
    const surface=lerp(lerp(clouds[j*10+i],clouds[j*10+i+1],fx),lerp(clouds[(j+1)*10+i],clouds[(j+1)*10+i+1],fx),fy)-.5;
    const fine=sample()-.5;
    const mark=kind==='metal'?(lines[y]-.5)*.74+surface*.42+fine*.17:
      kind==='paper'?surface*.48+fine*.38+Math.sin((x*.67+y*.94)*Math.PI)*.16:
      kind==='skin'?surface*.56+(fine<-.28?fine*.54:fine*.12):
        surface*.56+fine*.12;
    const k=(y*size+x)*4, tone=mark>0?255:22;
    texels.data[k]=texels.data[k+1]=texels.data[k+2]=tone;
    texels.data[k+3]=Math.min(62,Math.abs(mark)*(kind==='metal'?110:88));
  }
  ctx.putImageData(texels,0,0);
  finishTiles.set(kind,canvas);
  return canvas;
}

export function paint(c) {
  const ctx=c.getContext('2d');
  function rect(x,y,w,h,r,fill,stroke,lw=1) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}
  }
  function path(pts,fill,stroke,lw=1) {
    ctx.beginPath();
    pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}
  }
  function ink(label,x,y,px,fill='#19181c',{weight=650,align='center',spacing=-0.045,serif=false,maxWidth}={}) {
    ctx.textAlign=align;ctx.textBaseline='middle';
    ctx.font=`${weight} ${px}px ${serif?'Georgia':'"Segoe UI", Arial'}`;
    ctx.letterSpacing=px*spacing+'px';
    ctx.fillStyle=fill;
    if(maxWidth) ctx.fillText(label,x,y,maxWidth);
    else ctx.fillText(label,x,y);
  }
  function linear(x,y,x2,y2,stops) {
    const g=ctx.createLinearGradient(x,y,x2,y2);
    stops.forEach(([f,color])=>g.addColorStop(f,color));
    return g;
  }
  function glow(x,y,rx,ry,hex,opacity=1,angle=0) {
    if(opacity<=0)return;
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(rx,ry);
    ctx.globalAlpha*=opacity;
    const gr=ctx.createRadialGradient(0,0,0,0,0,1);
    gr.addColorStop(0,hex);gr.addColorStop(1,hex.slice(0,7)+'00');
    ctx.fillStyle=gr;ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  return {ctx,rect,path,ink,linear,glow};
}

export function createDisplayType(target, fallback){
  const measure=surface(1,1).getContext('2d');
  const stamps=new Map();
  return (label,x,y,px,fill='#19181c',options={})=>{
    if(px<48||!label||typeof fill!=='string'||!/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(fill)){
      fallback(label,x,y,px,fill,options);
      return;
    }
    const {weight=650,align='center',spacing=-.037,maxWidth}=options;
    const fontSize=Math.round(px), tracking=Math.max(spacing,-.041);
    const font=`${Math.min(weight,720)} ${fontSize}px "Segoe UI Variable Display", "Segoe UI", Arial, sans-serif`;
    const key=JSON.stringify([label,font,tracking,maxWidth,fill]);
    let stamp=stamps.get(key);
    if(!stamp){
      measure.font=font;
      measure.letterSpacing=tracking*fontSize+'px';
      const natural=measure.measureText(label).width;
      const width=Math.min(natural,maxWidth??natural);
      const pad=10, mid=Math.ceil(fontSize*.79);
      const bitmap=surface(Math.ceil(width)+2*pad,2*mid);
      const c=bitmap.getContext('2d');
      c.font=font;c.letterSpacing=measure.letterSpacing;c.textAlign='center';c.textBaseline='middle';
      const hex=fill.length===4?fill.slice(1).split('').map(ch=>ch+ch).join(''):fill.slice(1);
      const rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));
      const tint=(toward,strength)=>'rgb('+rgb.map(v=>Math.round(lerp(v,toward,strength))).join(',')+')';
      const matte=c.createLinearGradient(0,mid-fontSize*.43,bitmap.width*.38,mid+fontSize*.41);
      matte.addColorStop(0,tint(255,.14));
      matte.addColorStop(.47,fill);
      matte.addColorStop(1,tint(12,.17));
      c.fillStyle=matte;
      c.fillText(label,bitmap.width/2,mid,Math.max(1,width));
      c.globalCompositeOperation='source-atop';
      c.fillStyle=c.createPattern(reliefTile('paper'),'repeat');
      c.globalAlpha=.44;
      c.fillRect(0,0,bitmap.width,bitmap.height);
      stamp={bitmap,width,mid};
      if(stamps.size>=80)stamps.delete(stamps.keys().next().value);
      stamps.set(key,stamp);
    }
    const left=align==='left'?x+stamp.width/2:align==='right'?x-stamp.width/2:x;
    target.drawImage(stamp.bitmap,left-stamp.bitmap.width/2,y-stamp.mid);
  };
}

function cameraPoint([x,y,z],cam) {
  const dx=x-cam.x,dy=y-cam.y,dz=z-cam.z;
  const co=Math.cos(cam.yaw),si=Math.sin(cam.yaw);
  const a=dx*co-dz*si,b=dz*co+dx*si;
  const cv=Math.cos(cam.pitch),sv=Math.sin(cam.pitch);
  const v=dy*cv-b*sv, d=b*cv+dy*sv;
  const s=cam.f/Math.max(40,d);
  return [cam.cx+a*s,cam.cy+v*s,d];
}

export function planePose(cam,x,y,z,yaw=0,tilt=0,roll=0) {
  const cos=Math.cos(yaw),sin=Math.sin(yaw);
  const rc=Math.cos(roll),rs=Math.sin(roll);
  return (u,v,d=0)=>{
    const a=u*rc-v*rs,b=v*rc+u*rs;
    return cameraPoint([x+a*cos-d*sin,y+b*Math.cos(tilt),z+a*sin+d*cos+b*Math.sin(tilt)],cam);
  };
}

// Narrow overlapping strips follow the projected plane without diagonal raster seams.
export function texturedPlane(ctx,img,pose,x,y,w,h,{depth=0,steps=12}={}){
  const strip=img.width/steps;
  for(let col=0;col<steps;col++){
    const u=col/steps,v=(col+1)/steps;
    const a=pose(x+u*w,y,depth),b=pose(x+v*w,y,depth),d=pose(x+u*w,y+h,depth);
    const xx=(b[0]-a[0])/strip,yx=(b[1]-a[1])/strip;
    const xy=(d[0]-a[0])/img.height,yy=(d[1]-a[1])/img.height;
    const bleed=Math.min(strip*.27,1.9/Math.max(.035,Math.hypot(xx,yx)));
    const first=Math.max(0,col*strip-bleed),last=Math.min(img.width,(col+1)*strip+bleed);
    ctx.save();
    ctx.transform(xx,yx,xy,yy,a[0],a[1]);
    ctx.drawImage(img,first,0,last-first,img.height,first-col*strip,0,last-first,img.height);
    ctx.restore();
  }
}

function outline(pose,x,y,w,h,r,d=0) {
  const points=[];
  const corners=[[x+w-r,y+r,-Math.PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,Math.PI/2],[x+r,y+r,Math.PI]];
  for(const [cx,cy,start] of corners)
    for(let i=0;i<=7;i++){
      const a=start+i*Math.PI/14;
      points.push(pose(cx+Math.cos(a)*r,cy+Math.sin(a)*r,d));
    }
  return points;
}

export function device(p,cam,screen,{x=0,y=0,z=0,w,h,yaw=0,tilt=0,roll=0,laptop=false,light=0}) {
  const {ctx,path,linear,glow}=p;
  const pose=planePose(cam,x,y,z,yaw,tilt,roll);
  const bezel=laptop?16:11, radius=laptop?22:38;
  const outer=outline(pose,-w/2,-h/2,w,h,radius,5);
  const center=pose(0,0), floor=pose(0,h/2);
  const ratio=w*cam.f/center[2];
  glow(floor[0],floor[1]+30,ratio*0.68,ratio*.135,'#27282b72',.30,roll);
  glow(floor[0],floor[1]+11,ratio*.35,ratio*.040,'#17192380',.34,roll);
  for(let i=0;i<10;i++){
    const d=19-i*1.6;
    path(outline(pose,-w/2,-h/2,w,h,radius,d),i<5?'#7d7d82':'#27282d');
  }
  const metal=linear(outer[0][0],outer[0][1],outer[19][0],outer[19][1],[[0,'#4c4d53'],[.18,'#e5e6e9'],[.26,'#64676e'],[.57,'#adafb6'],[.75,'#fafafb'],[1,'#54545f']]);
  path(outer,metal,'#f2f2f68f',1.2);
  ctx.save();
  path(outer,null,'#b3b7c8');
  ctx.clip();
  texturedPlane(ctx,reliefTile('metal'),pose,-w/2,-h/2,w,h,{depth:4,steps:9});
  ctx.restore();
  const rail=outline(pose,-w/2+1.3,-h/2+1.3,w-2.6,h-2.6,radius-1,4);
  path([...rail,rail[0]],null,'#24293359',.8);
  const inner=outline(pose,-w/2+3,-h/2+3,w-6,h-6,radius-2,2);
  path(inner,'#101014','#33343d',1);
  const screenOutline=outline(pose,-w/2+bezel,-h/2+bezel,w-2*bezel,h-2*bezel,radius-10);
  ctx.save();path(screenOutline,'#0b0a0d');ctx.clip();
  texturedPlane(ctx,screen,pose,-w/2+bezel,-h/2+bezel,w-2*bezel,h-2*bezel);
  const sheen=linear(center[0]-ratio*.56,center[1]-ratio*.4,center[0]+ratio*.40,center[1]+ratio*.15,
    [[0,'#ffffff20'],[.21,'#ffffff07'],[.48,'#ffffff00'],[.63,'#def2ff00'],
      [.71,light?'#def6fe4f':'#d9e9fe24'],[.745,'#ffffff2b'],[.87,'#ffffff00'],[1,'#ffffff00']]);
  ctx.fillStyle=sheen;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
  ctx.restore();
  if(laptop){
    const left=pose(-w/2,h/2,10),right=pose(w/2,h/2,10);
    const l=pose(-w*.58,h/2+119,-74),r=pose(w*.58,h/2+119,-74);
    path([left,right,r,l],linear(left[0],left[1],r[0],r[1],[[0,'#676e77'],[.48,'#c4c8cd'],[1,'#f4f3f2']]),'#eff0f4',1.2);
    const deck=(u,v)=>pose(u*(1+v*.0018),h/2+v,-v*.62);
    ctx.save();path([left,right,r,l],null,'#d9dce1');ctx.clip();
    texturedPlane(ctx,reliefTile('metal'),deck,-w/2,0,w,119,{steps:12});
    ctx.restore();
    for(let row=0;row<22;row++){
      const d=row/21, y=h/2+8+d*103, edge=w*(.46+d*.08);
      path([pose(-edge,y,-d*64),pose(edge,y,-d*64)],null,row%3?'#f9fbff28':'#42495523',.55);
    }
    for(let row=0;row<4;row++)for(let col=0;col<14;col++){
      const kx=-w*.426+col*w*.063,ky=h/2+15+row*11,d=-8-row*8;
      path([pose(kx,ky,d),pose(kx+w*.049,ky,d),pose(kx+w*.049,ky+7,d-3),pose(kx,ky+7,d-3)],'#2d3038');
    }
    path([pose(-w*.17,h/2+63,-44),pose(w*.17,h/2+63,-44),pose(w*.18,h/2+99,-63),pose(-w*.18,h/2+99,-63)],'#aeb0b8','#757781',1);
    path([l,r,[r[0],r[1]+9],[l[0],l[1]+9]],'#777c84','#d0d3d8',1);
  } else {
    const lens=pose(0,-h/2+bezel+13,-1);
    const length=26*cam.f/lens[2];
    p.rect(lens[0]-length/2,lens[1]-3,length,6,3,'#141419');
    const s1=pose(w/2-1,-h*.12,14),s2=pose(w/2-1,h*.02,14);
    path([s1,s2],null,'#fafbff98',2.4);
    const socket=pose(w*.5-2,-h*.12-9,14);
    p.rect(socket[0]-1.2,socket[1]-1.2,2.4,2.4,1.2,'#414550');
  }
}

// The palm sits behind the case and the visible fingertips wrap its side rails.
export function phoneGrip(p,cam,{x,y,z,yaw,tilt,roll},front=false){
  const {ctx,path,linear}=p;
  const pose=planePose(cam,x,y,z,yaw,tilt,roll);
  function shape(points,stops,edge){
    ctx.beginPath();
    const [start,...curves]=points;
    const surface=[start,...curves.flat()];
    const left=Math.min(...surface.map(point=>point[0]));
    const right=Math.max(...surface.map(point=>point[0]));
    const top=Math.min(...surface.map(point=>point[1]));
    const bottom=Math.max(...surface.map(point=>point[1]));
    const origin=pose(left,top),far=pose(right,bottom);
    ctx.moveTo(...pose(...start).slice(0,2));
    for(const [a,b,c] of curves){
      ctx.bezierCurveTo(...pose(...a).slice(0,2),...pose(...b).slice(0,2),...pose(...c).slice(0,2));
    }
    ctx.closePath();
    ctx.fillStyle=linear(origin[0],origin[1],far[0],far[1],stops);
    ctx.fill();
    const corners=[pose(left,top),pose(right,top),pose(left,bottom),pose(right,bottom)];
    const x=Math.min(...corners.map(p=>p[0])), y=Math.min(...corners.map(p=>p[1]));
    const w=Math.max(...corners.map(p=>p[0]))-x,h=Math.max(...corners.map(p=>p[1]))-y;
    if(w>0&&h>0){
      ctx.save();ctx.clip();
      ctx.globalAlpha*=.80;
      ctx.drawImage(reliefTile('skin'),x,y,w,h);
      ctx.restore();
    }
    ctx.strokeStyle=edge;ctx.lineWidth=1.25;ctx.stroke();
  }
  const lit=[[0,'#d39d7d'],[.24,'#ac765d'],[.56,'#6f4632'],[.77,'#4b2b22'],[1,'#211620']];
  if(!front){
    shape([[-144,330,22],
      [[-151,267,28],[-151,215,20],[-115,168,23]],
      [[-74,114,29],[-104,77,29],[-82,30,29]],
      [[-53,-22,31],[28,-5,35],[78,55,33]],
      [[145,137,23],[153,216,19],[121,287,38]],
      [[116,309,39],[114,350,41],[109,385,42]],
      [[15,407,35],[-83,385,23],[-144,330,22]],
    ],lit,'#b17d664d');
    return;
  }
  for(let i=0;i<3;i++){
    const h=-86+i*67,k=123-i*6;
    shape([[k-3,h-12,14],
      [[k+32,h-35,16],[k+56,h-26,14],[k+52,h+5,9]],
      [[k+48,h+23,3],[k+23,h+38,-4],[k-1,h+25,-7]],
      [[k-9,h+15,-8],[k-6,h+1,-2],[k-3,h-12,14]],
    ],[[0,'#dba887'],[.28,'#bf8a6b'],[.62,'#80513f'],[1,'#47271f']],'#e6b59b63');
    path([pose(k+15,h+19,-8),pose(k+29,h+21,-7),pose(k+36,h+15,-6)],null,'#f3c0ac68',1.15);
    path([pose(k+31,h+9,-7),pose(k+39,h+6,-6),pose(k+44,h+1,-5)],null,'#50352d5f',.8);
    const nail=[pose(k+7,h+15,-7),pose(k+17,h+17,-8),pose(k+23,h+10,-7),pose(k+20,h+3,-7),pose(k+10,h+4,-7)];
    path(nail,'#e7ac9664','#74463f46',.62);
  }
  shape([[-162,192,5],
    [[-163,144,4],[-144,113,0],[-128,84,-8]],
    [[-110,53,-9],[-86,73,-12],[-99,100,-12]],
    [[-119,132,-8],[-111,175,-4],[-130,205,0]],
    [[-139,216,4],[-159,214,6],[-162,192,5]],
  ],[[0,'#d8aa8b'],[.33,'#b27b60'],[.73,'#7e523e'],[1,'#503125']],'#ebbf9e6d');
}

export function floatingCard(p,cam,image,{x,y,z,w,h,yaw,tilt,roll,light=1}){
  const {ctx,path,linear,glow}=p;
  const pose=planePose(cam,x,y,z,yaw,tilt,roll);
  const center=pose(0,0), base=pose(0,h*.5);
  const s=cam.f/center[2];
  glow(base[0]+w*s*.16,base[1]+10,w*s*.69,h*s*.31,'#42465958',light*.47);
  const edge=linear(center[0]-w*s*.64,center[1]+h*s*.48,center[0]+w*s*.45,center[1]-h*s*.55,
    [[0,'#695ac3'],[.20,'#7570d5'],[.43,'#c45493'],[.63,'#d88169'],[.82,'#eba095'],[1,'#a59cec']]);
  ctx.save();
  ctx.shadowColor='#3a3d6362';ctx.shadowBlur=15*light;ctx.shadowOffsetY=8;
  path(outline(pose,-w/2,-h/2,w,h,28,11),edge);
  ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  path(outline(pose,-w/2,-h/2,w,h,28,1),edge,'#fff1f9a9',1.3);
  const inset=11;
  path(outline(pose,-w/2+inset,-h/2+inset,w-2*inset,h-2*inset,22),'#fff');
  ctx.clip();
  texturedPlane(ctx,image,pose,-w/2+inset,-h/2+inset,w-2*inset,h-2*inset);
  ctx.restore();
}

export function createGlass(p,w,h) {
  const plate=surface(w,h);
  const b=plate.getContext('2d');
  const {ctx,rect,linear,glow}=p;
  function capture(){
    b.clearRect(0,0,w,h);
    b.filter='blur(4px)';
    b.drawImage(ctx.canvas,0,0);
    b.filter='none';
  }
  function panel(x,y,width,height,{radius=27,bright=true,bend=18,grain,tint,lift=0}={}) {
    const edge=linear(x,y,x+width,y+height,[[0,'#fffffff5'],[.18,'#fff9ffc7'],[.44,'#ffffff3d'],[.69,'#ffffff88'],[.87,'#e1e5feba'],[1,'#fff0f7e3']]);
    ctx.save();
    ctx.shadowColor=bright?'#30283152':'#1a161b73';
    ctx.shadowBlur=26;ctx.shadowOffsetY=12;
    if(lift)rect(x+lift*.44,y+lift,width,height,radius,linear(x,y,x+width,y+height,
      [[0,'#fff8f3b0'],[.34,'#dfaab955'],[.71,'#9a4e654d'],[1,'#fff4fb99']]));
    rect(x,y,width,height,radius,bright?'#f7ecfa65':'#301c236b');
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    ctx.clip();
    for(let i=0;i<34;i++){
      const fraction=(i+.5)/34, edgeDistance=Math.abs(fraction-.5)*2;
      const offset=Math.sin(fraction*Math.PI*2)*bend+edgeDistance**5*bend*2*Math.sign(fraction-.5);
      const sy=Math.max(0,Math.min(h-1,y-offset*.55));
      const sx=Math.max(0,Math.min(w-1,x+i*width/34-offset));
      const cropW=Math.max(1,Math.min(w-sx,width/34+1.6));
      const cropH=Math.max(1,Math.min(h-sy,height));
      ctx.drawImage(plate,sx,sy,cropW,cropH,x+i*width/34-.8,y-4,width/34+1.6,height+8);
    }
    const frosted=linear(x,y,x+width*.9,y+height,
      bright?[[0,'#ffffff8d'],[.44,tint||'#fff5f548'],[1,'#ffffff30']]:
        [[0,'#2e1a286a'],[.45,tint||'#28192582'],[1,'#190f1cb8']]);
    rect(x,y,width,height,radius,frosted);
    glow(x+width*.17,y,width*.62,height*.30,'#ffffffb2',bright?.7:.5);
    const bevel=linear(x,y,x,y+height,[[0,'#ffffff45'],[.08,'#ffffff09'],[.64,'#ffffff00'],[.94,'#2b1e3031'],[1,'#210e2c47']]);
    rect(x,y,width,height,radius,bevel);
    ctx.save();
    ctx.globalAlpha*=bright?.55:.37;
    ctx.drawImage(reliefTile('glass'),x,y,width,height);
    ctx.restore();
    if(grain){
      ctx.globalAlpha*=.20;
      ctx.fillStyle=grain;ctx.fillRect(x,y,width,height);
    }
    ctx.restore();
    rect(x,y,width,height,radius,null,edge,2.3);
    rect(x+3,y+3,width-6,height-6,Math.max(1,radius-3),null,bright?'#ffffff4f':'#f8beb544',1);
  }
  return {capture,panel};
}
