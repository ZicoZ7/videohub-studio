const sand=0xdab09a, peach=0xe79580, cream=0xf6d6a7, teal=0x6dafaa;
const ink=0x413454, blue=0x475879, light={glow:.64}, edge={outline:true};

export const curbZ=-.82;
export const stairFront=-1.65;
export const stairRun=.43;
export const curbRise=.16;
export const stairRise=.165;
export const stairCount=5;
export function boardwalkLevel(z) {
  if(z>curbZ) return 0;
  return curbRise+stairRise*Math.max(0,Math.min(stairCount,1+Math.floor((stairFront-z)/stairRun)));
}

export function buildBoardwalk(g,props,{stairs=true,detail=false}={}) {
  g.box(0,-.19,0,65,.38,36,stairs?0x6b6481:sand,{surface:stairs?'asphalt':'terrazzo'});
  if(stairs){
    for(let i=-5;i<=4;i++) g.box(i*.43,.001,.38,.22,.005,1.34,cream);
    g.box(0,curbRise/2,(curbZ+stairFront)/2,15,curbRise,curbZ-stairFront,sand,{surface:'terrazzo'});
    g.box(0,curbRise-.019,curbZ+.012,15,.035,.027,cream);
    for(let i=0;i<stairCount;i++){
      const h=curbRise+stairRise*(i+1);
      const z=stairFront-i*stairRun;
      const d=i===stairCount-1?13:stairRun;
      g.box(0,h/2,z-d/2,15,h,d,sand,{surface:'terrazzo'});
      g.box(0,h-.019,z+.009,15,.036,.024,cream);
      if(detail){
        g.box(0,h+.002,z-.065,8,.004,.025,0x94928c,{surface:'metal'});
        for(let x=-4;x<=4;x++) g.box(x+.11*(i%2),h+.002,z-.26,.009,.005,.30,0xab9c92);
      }
    }
    for(const x of [-2.6,2.6]){
      g.box(x,.87,-1.88,.066,.98,.066,ink);
      g.box(x,1.38,-3.31,.066,.94,.066,ink);
      g.box(x,1.37,-2.60,.099,.065,1.65,teal,edge).rotation.x=.32;
    }
  }else{
    for(let i=-10;i<=10;i++) g.box(i*1.17,.003,0,.024,.007,14,0xb48187);
    for(let i=-6;i<=5;i++) g.box(0,.004,i*1.17,24,.008,.023,0xb48187);
    g.box(0,.05,-5.1,26,.085,.082,teal);
    props.bench(g,-4.1,-3.2,teal);
    props.umbrella(g,3.9,-3.9,peach);
  }
  const high=stairs?boardwalkLevel(-5):0;
  for(const [x,z,h] of [[-4.5,-5.3,4.8],[4.1,-5.4,5.3],[-8,-8,6.2],[7.8,-8,6.1],[-5.8,2.7,5.8]]){
    const ground=z<0?high:0;
    props.palm(g,x,z,h+ground);
    g.cylinder(x,ground+.15,z,.57,.3,peach,edge);
    g.cylinder(x,ground+.30,z,.6,.09,cream,edge);
  }
  for(const [x,h,w,color] of [[-15,7,6,teal],[-9,5.2,4.8,peach],[-3.9,5.6,5,0xc0839d],[2.7,4.6,5.4,teal],[9,6.4,5.1,peach],[15,8.6,5.5,0xc68b91]]){
    const z=-15-.34*Math.abs(x);
    g.box(x,h/2,z,w,h,4.1,color,{surface:'stucco'});
    for(const y of [h-.10,h+.20]) g.box(x,y,z,w+(y>h?-.45:.33),.19,4.3,cream);
    g.box(x,h*.88,z+2.11,w,.075,.07,color===teal?0xf39fb1:0x7ee0d0,light);
    for(let y=1.1;y<h-.8;y+=1.05) for(const dx of [-.33,0,.33]){
      g.box(x+w*dx,y,z+2.071,w*.17,.46,.052,cream);
      g.box(x+w*dx,y+.025,z+2.105,w*.143,.35,.052,blue,{surface:'glass'});
      g.box(x+w*dx,y-.18,z+2.114,w*.20,.06,.105,cream);
      if(detail){
        g.box(x+w*dx,y+.025,z+2.136,.026,.365,.035,0x393e52,{surface:'metal'});
        g.box(x+w*dx,y+.019,z+2.137,w*.144,.024,.034,0x464659,{surface:'metal'});
        g.box(x+w*dx,y-.20,z+2.142,w*.22,.060,.174,0xb6a594,{surface:'concrete'});
        g.box(x+w*dx,y+.237,z+2.092,w*.193,.051,.138,cream,{surface:'concrete'});
      }
    }
    if(detail){
      for(const dx of [-.42,.42]){
        g.box(x+dx*w,h*.43,z+2.098,.124,h*.81,.124,cream,{surface:'stucco'});
        g.box(x+dx*w,h*.43,z+2.178,.028,h*.72,.033,0xc29482,{surface:'metal'});
      }
      g.box(x,h*.13,z+2.13,w+.19,.083,.36,color,{surface:'concrete'});
      g.box(x,h*.095,z+2.10,w-.21,.084,.127,cream,{surface:'stucco'});
    }
  }
  for(const x of [-5,5]){
    g.cylinder(x,1.8+high,-6.2,.06,3.6,ink);
    g.box(x,3.62+high,-6.2,.40,.165,.36,cream,light);
    g.box(x,3.74+high,-6.2,.52,.075,.45,teal);
  }
}

export function boardwalkLocation(props) {
  return {name:'Sunset Boardwalk Steps',type:'road',preset:'golden',actor:'eli',animal:'coral',
    mark:[.54,0,.40],camera:[3.2,2.1,6.5],aim:[0,1.4,-1.4],build:g=>buildBoardwalk(g,props)};
}
