import {W,H,ink,warm,teal,random,lerp,ease,clamp} from './draw.mjs';
export {ink,warm,teal,random,lerp,ease,clamp};
export function transform(p,x,y,s,draw,angle=0){
  p.ctx.save();p.ctx.translate(x,y);p.ctx.scale(s,s);p.ctx.rotate(angle);draw();p.ctx.restore();
}
export function mask(p,x,y,w,h,r,draw){
  const c=p.ctx;c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();draw();c.restore();
}
export function camera(p,x,y,zoom,draw){
  transform(p,360-x*zoom,640-y*zoom,zoom,draw);
}
export function cue(p,words,x=52,y=145,color=ink,size=37){
  words.split('|').forEach((word,i)=>p.text(word,x,y+i*(size+7),size,i?color:ink,730,'left',620));
}
export function badge(p,value,x,y,color=ink){
  const {ctx}=p;ctx.font='650 23px "Segoe UI",Arial,sans-serif';
  const w=ctx.measureText(value).width+31;
  p.rect(x,y-27,w,37,'#fffdf6',14,'#b1bdba');p.text(value,x+15,y,23,color,650);
}
export function floor(p,y=0,perspective=false){
  const end=1370, g=p.gradient(0,y,450,end,[[0,'#d89a49'],[.48,'#e9b65d'],[1,'#c08a3d']]);
  p.rect(-180,y,1080,end-y,g);
  const r=random(718);
  for(let i=-3;i<=13;i++){
    const x=i*69;
    if(perspective){
      p.path([[300+(x-330)*.29,y],[x,end]],null,'#a777426c',1.5);
      p.path([[301+(x-330)*.29,y],[x+3,end]],null,'#ffe5a466',1);
    } else {
      p.path([[x,y],[x,end]],null,'#9e6f38a1',1.5);
      p.path([[x+2,y],[x+2,end]],null,'#ffdd947a',1.2);
      for(let j=0;j<5;j++){
        const yy=y+j*282+r()*104;
        p.path([[x,yy],[x+69,yy]],null,'#a577476e',1.65);
      }
    }
  }
  for(let i=0;i<205;i++){
    const x=-75+r()*860, yy=y+r()*(end-y);
    p.path([[x,yy],[x+1+r()*5,yy+3+r()*86]],null,i%3?'#ad7b392b':'#ffe0a356',.85);
  }
}
export function bench(p,y=710,{blue=true,depth=221}={}){
  p.grid(80,78,'#e6e0cf');p.wood(-150,y,1020,depth,false,132);
  const yy=y+depth;
  p.rect(-150,yy,1020,22,'#a16c32');p.rect(-150,yy-8,1020,9,'#e7b470');
  p.rect(-150,yy+21,1020,620,blue?'#1c455f':'#bf8642');
  for(let x=-140;x<910;x+=225){
    p.rect(x,yy+30,221,599,p.gradient(x,0,x+221,0,[[0,blue?'#244f68':'#ca914b'],[1,blue?'#18384e':'#ad763b']]),3);
    if(blue){p.rect(x+82,yy+57,55,6,'#b6ccd1',3);p.rect(x+84,yy+58,50,2,'#eeefdf',1);}
    else for(let i=8;i<221;i+=34)p.path([[x+i,yy+34],[x+i,1320]],null,'#7b522943',1.1);
  }
}
export function metal(p,y,h){
  return p.gradient(0,y,0,y+h,[[0,'#f2f8f8'],[.14,'#bbcbd1'],[.33,'#879da9'],[.52,'#ecf2f0'],[.78,'#99aeb7'],[1,'#607b8b']]);
}
export function clock(p,x,y,r,angle){
  p.shadow(x+4,y+4,r*1.2,r*1.2,.19);
  p.ellipse(x,y,r,r,'#173447','#0b2937');p.ellipse(x,y,r-4,r-4,'#f8f4e7','#b8c3c5');
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    p.path([[x+Math.sin(a)*(r-8),y-Math.cos(a)*(r-8)],[x+Math.sin(a)*(r-12),y-Math.cos(a)*(r-12)]],null,ink,1.4);
  }
  p.path([[x-r*.23,y+r*.26],[x,y],[x+Math.sin(angle)*(r-12),y-Math.cos(angle)*(r-12)]],null,ink,2.8);
  p.ellipse(x,y,3.2,3.2,warm);
}
export function outlineCircle(p,x,y,r,draw){
  p.shadow(x+4,y+6,r*1.14,r*1.1,.26);p.ellipse(x,y,r,r,'#f7f2e8');
  const c=p.ctx;c.save();c.beginPath();c.arc(x,y,r-2,0,Math.PI*2);c.clip();draw();c.restore();
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.lineWidth=3.5;c.strokeStyle=ink;c.stroke();
}
export function tint(p,color,alpha){
  const c=p.ctx;c.save();c.globalAlpha=alpha;p.rect(0,0,W,H,color);c.restore();
}
