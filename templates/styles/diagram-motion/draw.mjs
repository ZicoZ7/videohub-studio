export const W = 720;
export const H = 1280;
export const ink = '#173447';
export const warm = '#bd561a';
export const teal = '#176b76';
export const clamp = x => Math.max(0, Math.min(1, x));
export const lerp = (a,b,t) => a + (b - a) * t;
export const ease = (a,b,t) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function makePen(ctx) {
  const rect = (x,y,w,h,fill,r=0,stroke) => {
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke();}
  };
  const ellipse = (x,y,rx,ry,fill,stroke) => {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke();}
  };
  const path = (points,fill,stroke,width=1) => {
    ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    if (fill) {ctx.closePath();ctx.fillStyle = fill;ctx.fill();}
    if (stroke) {ctx.strokeStyle = stroke;ctx.lineWidth = width;ctx.stroke();}
  };
  const gradient = (x0,y0,x1,y1,stops) => {
    const g = ctx.createLinearGradient(x0,y0,x1,y1);
    stops.forEach(([at,color]) => g.addColorStop(at,color));
    return g;
  };
  const shadow = (x,y,w,h,o=.26) => {
    ctx.save();
    ctx.translate(x,y);ctx.scale(w,h);
    const g = ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,`rgba(42,40,30,${o})`);
    g.addColorStop(.58,`rgba(42,40,30,${o * .55})`);
    g.addColorStop(1,'rgba(42,40,30,0)');
    ellipse(0,0,1,1,g);
    ctx.restore();
  };
  const text = (value,x,y,size,fill=ink,weight=600,align='left',max=620) => {
    ctx.font = `${weight} ${size}px "Segoe UI", Arial, sans-serif`;
    ctx.textAlign = align;
    ctx.fillStyle = fill;
    ctx.fillText(value,x,y,max);
  };
  function caption(lines,x=53,y=163) {
    for (const [i,line] of lines.entries()) {
      text(line[0],x,y+i*53,46,line[1] ?? ink,750);
    }
  }
  function leader(value,ax,ay,x,y,color=ink) {
    ellipse(ax,ay,4,4,'#f8f4e9',color);
    path([[ax,ay],[x,y+9]],null,color,1.6);
    text(value,x,y,25,color);
  }
  function grid(xStep=72,yStep=xStep,base='#eee7d7') {
    rect(-160,-160,1040,1600,gradient(0,0,620,1300,[[0,'#faf5e9'],[1,base]]));
    for(let y=-144;y<1440;y+=yStep) path([[-160,y],[880,y]],null,'#776e5821',1);
    for(let x=-144;x<880;x+=xStep) path([[x,-160],[x,1440]],null,'#776e581e',1);
  }
  function wood(x,y,w,h,vertical=false,seed=58) {
    const rng = random(seed);
    rect(x,y,w,h,gradient(x,y,x+(vertical?w:0),y+(vertical?0:h),[[0,'#e4b476'],[.52,'#c88d4e'],[1,'#a86938']]),2);
    ctx.save();
    ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip();
    if (vertical) {ctx.translate(x+w,y);ctx.rotate(Math.PI/2);[w,h]=[h,w];x=0;y=0;}
    for(let i=0;i<95;i++){
      const xx=x+rng()*w, yy=y+rng()*h, size=13+rng()*w*.7;
      ctx.beginPath();ctx.moveTo(xx,yy);
      ctx.bezierCurveTo(xx+size*.3,yy-3,xx+size*.54,yy+4,xx+size,yy);
      ctx.lineWidth=.6+rng()*.75;
      ctx.strokeStyle=i%3===0?'#fff3bd45':'#78452739';
      ctx.stroke();
    }
    ctx.restore();
  }
  return {ctx,rect,ellipse,path,gradient,shadow,text,caption,leader,grid,wood};
}
