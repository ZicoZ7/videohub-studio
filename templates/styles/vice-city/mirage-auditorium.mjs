import * as T from 'three';

const edge={outline:true};
const metal={outline:true,surface:'metal'};
const wood={outline:true,surface:'wood'};
const fabric={outline:true,surface:'vinyl'};
const luminous={glow:.58};
const ink=0x35283e;
const teal=0x598f8d;
const wine=0x88485d;
const brass=0xb08662;

function seat(g,x,y,z){
  return g.group(s=>{
    s.box(0,.364,.05,.602,.117,.52,ink,edge);
    s.box(0,.419,.058,.577,.088,.505,wine,fabric);
    s.box(0,.458,.076,.548,.025,.461,0x9b5668,fabric);
    const back=s.box(0,.772,-.192,.571,.698,.129,ink,edge);
    back.rotation.x=-.13;
    const cushion=s.box(0,.774,-.114,.549,.641,.103,wine,fabric);
    cushion.rotation.x=-.13;
    for(const side of [-1,1]){
      s.box(side*.316,.251,.02,.052,.492,.468,0x48394b,metal);
      s.box(side*.316,.553,.099,.109,.051,.413,teal,edge);
      s.box(side*.316,.044,-.018,.102,.064,.397,brass,metal);
      s.cylinder(side*.316,.582,.256,.043,.011,ink,edge);
      const seam=s.box(side*.192,.782,-.052,.018,.553,.017,0xb26d77,edge);
      seam.rotation.x=-.13;
    }
    s.box(0,.606,-.264,.084,.055,.018,brass,edge);
  },[x,y,z]);
}

export function buildMirageAuditorium(g){
  g.box(0,-.085,.28,11,.17,13.18,0x4e4b68,{surface:'vinyl'});
  g.box(0,3.0,-6.28,10.88,6.0,.23,0x33304d,{surface:'stucco'});
  const back=0x41415f;
  for(let i=0;i<13;i++){
    const x=(i-6)*.799;
    g.box(x,2.61,-6.12,.585,3.22,.104,i%2?back:0x464461,{surface:'stucco',outline:true});
    g.box(x+.31,2.76,-6.05,.022,3.82,.034,brass,metal);
    for(let slat=0;slat<5;slat++) g.box(x,3.32+slat*.085,-6.056,.390,.013,.016,ink);
  }
  g.box(0,2.69,-6.008,1.015,1.69,.087,ink,edge);
  g.box(0,2.876,-5.958,.267,.104,.019,0x4b6679,edge);
  g.box(.38,3.13,-5.950,.047,.026,.021,0xf1bc7b,luminous);
  for(const side of [-1,1]){
    g.box(side*5.48,2.53,-.41,.185,5.09,11.73,0x474760,{surface:'stucco'});
    for(let i=0;i<12;i++){
      const z=-5.84+i*.83;
      g.box(side*5.343,2.79,z,.106,3.54,.588,i%2?0x455767:0x495368,{surface:'vinyl',outline:true});
      if(i%3===0){
        g.box(side*5.253,1.90,z,.113,.345,.132,brass,metal);
        g.box(side*5.180,1.90,z,.038,.235,.074,0xf2af76,luminous);
      }
    }
  }
  const carpet=0x50506d;
  for(let row=0;row<5;row++){
    const y=row*.205,z=-row*1.18;
    g.box(0,y-.15,z,10.67,.30,1.175,row%2?0x4d4966:carpet,{surface:'vinyl'});
    if(row){
      g.box(0,y-.020,z+.589,10.65,.042,.042,0x282538,edge);
      for(const x of [-3.53,1.23,2.15]){
        g.box(x,y-.019,z+.616,.176,.014,.012,0xe4b386,luminous);
      }
    }
    for(const x of [-4.64,-3.88,-2.73,-1.67,-.49,.49,2.44,3.21,4,4.79]){
      const stagger=row%2===0?0:.19;
      seat(g,x+stagger,y,z);
    }
  }
  for(const x of [-.807,2.76]){
    g.cylinder(x,.653,.252,.041,.129,0x996d81,edge);
    g.cylinder(x,.719,.252,.045,.011,0xead1a9,edge);
    g.cylinder(x+.007,.763,.252,.004,.089,0xc2d7c5).rotation.z=-.18;
  }
  g.box(0,2.615,5.02,8.46,4.52,.182,0x302338,edge);
  const screen=g.box(0,2.615,4.917,8.24,4.30,.013,0xe3d0c7);
  screen.material=new T.MeshBasicMaterial({color:0xe8e8f1,toneMapped:false,fog:false});
  screen.castShadow=false;
  screen.receiveShadow=false;
  for(const [x,side] of [[-4.47,-1],[4.47,1]]){
    for(let i=0;i<10;i++) g.cylinder(x+side*i*.064,2.62,4.79+Math.sin(i*.84)*.075,.065,4.44,i%2?0x68465f:0x774c66,fabric);
    for(const [y,wide] of [[.53,.68],[4.72,.89]]) g.box(x,y,4.67,wide,.091,.075,brass,metal);
  }
  return {screen};
}

export function buildCinemaPopcorn(g){
  return g.group(p=>{
    const paper=document.createElement('canvas');
    paper.width=512;paper.height=256;
    const pen=paper.getContext('2d');
    pen.fillStyle='#f5d2a2';pen.fillRect(0,0,512,256);
    for(let i=0;i<12;i++){
      const x=i*512/12;
      pen.fillStyle=i%2?'#a94e60':'#ba626c';
      pen.fillRect(x,0,22,256);
    }
    for(let i=0;i<570;i++){
      pen.fillStyle=i%2?'#3a0e2435':'#ffe2bc58';
      pen.fillRect(i*371%512,i*77%256,2+i%3,1);
    }
    const shell=p.cylinder(0,.139,0,.152,.277,0xffddbc);
    shell.geometry.dispose();
    shell.geometry=new T.CylinderGeometry(.155,.114,.277,44,1,true);
    const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    shell.material=new T.MeshStandardMaterial({map,color:0xffffff,roughness:.85,side:T.DoubleSide});
    // The rolled paper lip reads against the individual kernels.
    const lip=p.cylinder(0,.28,0,.157,.013,0xd9ac83);
    lip.geometry.dispose();
    lip.geometry=new T.TorusGeometry(.154,.006,9,48);
    lip.rotation.x=Math.PI*.5;
    p.cylinder(0,.018,0,.116,.025,0xc38f7b,edge);
    const shades=[0xe6b36f,0xffce88,0xf0bf79,0xffdea4];
    for(let i=0;i<56;i++){
      const a=i*2.39996,r=.142*Math.sqrt((i+.46)/56);
      const x=Math.cos(a)*r,z=Math.sin(a)*r,y=.284+.045*(1-r/.144)+(i%4)*.004;
      const kernel=p.sphere(x,y,z,.016,shades[i%4]);
      kernel.scale.set(1.15,.76,1+i%3*.10);
      kernel.rotation.set(i*.31,i*.81,i*.67);
      if(i%2===0) p.sphere(x+.013,y+.007,z-.005,.012,shades[(i+2)%4]);
    }
  });
}

export function buildProjectedHall(g){
  const trim=0x59424b;
  g.box(0,-.075,.79,7,.15,7.1,0x787260,wood);
  g.box(0,1.62,-1.06,7.1,3.24,.16,0x557f87,{surface:'stucco'});
  for(const x of [-3.52,3.52]) g.box(x,1.55,.71,.15,3.1,3.59,0x486873,{surface:'stucco'});
  g.box(0,.091,-.955,7,.18,.07,trim,wood);
  g.box(0,2.48,-.952,7,.036,.053,0xb79b82,edge);
  for(let i=0;i<14;i++){
    const x=-3.28+i*.494;
    g.box(x,.49,-.946,.027,.681,.026,0x45646f,edge);
  }
  const portal=-1.29;
  g.box(portal,1.097,-.947,1.07,2.194,.038,0x253142,edge);
  for(const x of [portal-.566,portal+.566]) g.box(x,1.127,-.891,.099,2.254,.108,trim,wood);
  g.box(portal,2.26,-.885,1.22,.102,.10,trim,wood);
  const door=g.group(d=>{
    d.box(.503,1.060,0,1.006,2.12,.055,0x886051,wood);
    for(const [y,height] of [[.51,.72],[1.55,.86]]){
      d.box(.503,y,.034,.734,height,.023,trim,wood);
      d.box(.503,y,.051,.66,height-.07,.018,0x97705b,wood);
    }
    for(const y of [.34,1.74]) d.box(.027,y,-.023,.031,.092,.043,brass,metal);
    d.sphere(.865,1.035,.053,.026,brass,edge);
  },[portal-.511,0,-.865]);
  let drawer;
  const dresser=g.group(d=>{
    d.box(0,.478,-.055,1.041,.771,.477,0x705043,wood);
    d.box(0,.873,-.041,1.123,.076,.561,0xb88359,wood);
    d.box(0,.824,-.041,1.086,.025,.539,0x523848,wood);
    for(const x of [-.45,.45]) for(const z of [-.217,.155]) d.box(x,.077,z,.074,.154,.083,trim,wood);
    for(const y of [.344,.525]){
      d.box(0,y,.209,.905,.148,.045,0x8d624c,wood);
      d.box(0,y,.240,.111,.019,.024,brass,metal);
    }
    drawer=d.group(m=>{
      m.box(0,0,0,.903,.154,.045,0xa77553,wood);
      m.box(0,-.064,-.216,.862,.022,.419,0x684a48,wood);
      for(const x of [-.415,.415]){
        m.box(x,.013,-.202,.024,.118,.425,0x805943,wood);
        m.box(x,-.037,-.224,.023,.016,.389,brass);
      }
      m.box(0,.012,-.419,.856,.118,.023,0x7b5648,wood);
      m.box(0,0,.042,.121,.022,.031,brass,metal);
      m.box(.118,-.046,-.218,.234,.012,.142,0xdfbf98,edge).rotation.y=-.16;
      for(let j=0;j<3;j++) m.box(.100,-.039,-.257+j*.019,.096,.001,.003,0x7b625b);
    },[0,.712,.218]);
    d.cylinder(.326,.935,-.14,.086,.062,brass,edge);
    d.cylinder(.326,1.043,-.14,.014,.176,brass);
    const shade=d.cylinder(.326,1.155,-.14,.133,.153,0xffc287,luminous);
    shade.geometry.dispose();
    shade.geometry=new T.CylinderGeometry(.078,.133,.153,24);
  },[.68,0,-.355]);
  return {drawer,door,dresser};
}

export function buildProjectedBungalow(g){
  g.box(0,-.068,.5,18,.136,19,0x47525b,{surface:'concrete'});
  for(const x of [-3.62,3.62]) g.box(x,.008,.47,5.9,.027,5.28,0x4d7269,{surface:'stucco'});
  for(let i=0;i<9;i++){
    const z=.23+i*.519;
    g.box(0,.027,z,1.12,.054,.487,i%2?0x8a8e98:0x78838b,{surface:'concrete',outline:true});
    if(i%2===0) g.box(.121,.056,z,.37,.004,.090,0x899ba5,{surface:'glass'});
  }
  g.box(0,1.325,-1.34,5.79,2.65,2.43,0x659f9f,{surface:'planks',outline:true});
  for(let i=0;i<19;i++) g.box(0,.111+i*.135,-.110,5.72,.018,.022,0x4e7d86);
  for(const sign of [-1,1]){
    const roof=g.box(sign*1.49,3.070,-1.36,3.38,.122,2.86,0x474060,{surface:'concrete',outline:true});
    roof.rotation.z=-sign*.315;
    g.box(sign*1.48,3.05,.083,3.38,.105,.090,0x6f4e65,edge).rotation.z=-sign*.315;
    const x=sign*1.82;
    g.box(x,1.51,-.046,1.219,1.078,.100,0x725963,wood);
    g.box(x,1.51,.010,1.052,.903,.024,0xf2b47d,luminous);
    g.box(x,1.51,.026,.045,.948,.032,0x654453,edge);
    g.box(x,1.51,.028,1.062,.037,.030,0x654453,edge);
    g.box(x,1.003,.044,1.271,.049,.222,0x88706e,edge);
  }
  const shape=new T.Shape();shape.moveTo(-2.87,2.61);shape.lineTo(2.87,2.61);shape.lineTo(0,3.59);shape.closePath();
  const gable=g.box(0,0,-.124,1,1,1,0x659f9f);gable.geometry.dispose();gable.geometry=new T.ShapeGeometry(shape);
  g.box(0,1.051,-.035,1.07,2.13,.096,0x555270,edge);
  g.box(0,1.055,.018,.907,2.01,.035,0x476879,wood);
  for(const y of [.59,1.53]) g.box(0,y,.044,.646,.681,.024,0x537d86,edge);
  g.sphere(.331,1.011,.074,.027,brass,edge);
  g.box(0,.096,.291,1.64,.193,.55,0x7d7b89,{surface:'concrete',outline:true});
  g.box(.83,1.761,.045,.151,.255,.145,brass,metal);
  g.box(.83,1.761,.138,.107,.181,.029,0xf7b278,luminous);
  for(let i=0;i<14;i++){
    const side=i%2?1:-1,j=Math.floor(i/2);
    const sprig=g.sphere(side*(2.28+j*.33),.225+(j%3)*.064,.32+(j%3)*.16,.31,j%2?0x38665d:0x548276,edge);
    sprig.scale.set(1.14,.76,.88);
  }
}

export const mirageAuditorium={
  name:'Mirage Cinema Auditorium',type:'stage',preset:'night',actor:'eli',
  mark:[-.49,0,.47],camera:[.77,1.67,4.09],aim:[.05,1.22,-.25],
  build(g){buildMirageAuditorium(g);},
};
