const ink=0x514457, cream=0xe8d3b4, darkGlass=0x436074, panel=0xbfa397;
const pale=0xf0dfc7;
const line={outline:true};
const metal={outline:true,surface:'metal'};
const glass={surface:'glass'};
const wood={surface:'wood'};
const colored=[0xc96578,0x5fa498,0xd4a66d,0x638aa6,0x897297];

function fixture(g,x,y,z,width=0.46) {
  g.box(x,y,z,width,0.29,0.17,ink,metal);
  g.box(x,y+.005,z+.10,width-.10,.16,.035,0xf3c792,{glow:.72});
  g.box(x,y+.147,z,width+.075,.043,.23,pale,metal);
}

function windowBay(g,x,z,width,height) {
  const y=2.56;
  g.box(x,y,z,width+.30,height+.21,.11,cream,line);
  g.box(x,y,z+.074,width,height,.065,ink,metal);
  g.box(x,y,z+.116,width-.13,height-.13,.024,darkGlass,glass);
  g.box(x,y,z+.137,.046,height-.10,.035,cream,metal);
  g.box(x,y+.18,z+.138,width-.08,.042,.035,cream,metal);
  g.box(x,y-height/2-.083,z+.13,width+.36,.08,.22,pale,line);
}

function awning(g,x,z,width,color) {
  const panels=Math.max(5,Math.round(width/.44));
  for(let i=0;i<panels;i++){
    const px=x-width/2+(i+.5)*width/panels;
    g.box(px,3.42,z+.38,width/panels-.014,.055,.84,i%2?cream:color,{surface:'vinyl'}).rotation.x=.21;
    g.box(px,3.27,z+.78,width/panels-.016,.16,.04,i%2?cream:color);
  }
  for(const offset of [-.37,.37]) g.box(x+offset*width,3.22,z+.38,.038,.041,.79,ink,metal);
}

function paneling(g,x,y,z,span,height,base) {
  g.box(x,y,z,span,height,.08,base,{surface:'wood'});
  for(let offset=-span/2+.065;offset<span/2;offset+=.12)
    g.box(x+offset,y,z+.05,.027,height-.065,.033,cream,{surface:'wood'});
  g.box(x,y-height/2+.048,z+.073,span,.092,.06,ink,metal);
}

function shelf(g,x,z,width,items) {
  g.box(x,1.99,z,width,1.28,.20,ink,wood);
  for(const y of [1.53,1.98,2.40]){
    g.box(x,y,z+.16,width+.09,.09,.42,cream,wood);
    for(let i=0;i<items;i++){
      const px=x-width*.44+i*width*.9/items;
      const c=colored[(i+Math.round(y*10))%colored.length];
      if(i%3===0){
        g.cylinder(px,y+.17,z+.23,.057,.245,c,line);
        g.cylinder(px,y+.307,z+.23,.042,.036,cream);
      }else{
        g.box(px,y+.16,z+.23,.11,.22,.10,c,line);
        g.box(px,y+.14,z+.289,.08,.062,.011,pale);
      }
    }
  }
}

function curb(g,x,z,width) {
  g.box(x,.05,z,width,.11,.27,cream,{surface:'concrete'});
  for(let i=0;i<width;i+=.84) g.box(x-width*.5+i,.108,z,.013,.004,.22,ink);
}

function lampPost(g,x,z,tone=ink) {
  g.cylinder(x,1.37,z,.046,2.74,tone,metal);
  g.box(x,2.72,z+.28,.054,.055,.61,tone,metal);
  g.box(x,2.69,z+.53,.24,.085,.33,0xecc7a0,{glow:.49});
  g.cylinder(x,.09,z,.12,.18,tone,{surface:'concrete'});
}

function coastalLayers(g,key) {
  for(let i=0;i<11;i++){
    const x=-17+i*3.2, z=-12-(i%4)*3;
    const h=1.48+(i*7%9)*.35;
    g.box(x,h*.5-.45,z,2.9,h,1.82,[0x8695a8,0x9ca5a3,0xa5a0ab][i%3],{surface:'stucco'});
    g.box(x,h-.41,z,3.02,.10,1.93,0x858295);
    for(const j of [-.82,.82]) g.box(x+j,.57,z+.93,.39,.61,.025,0x68768b,glass);
  }
  if(key!=='marina'){
    for(const x of [-5.4,4.75]) lampPost(g,x,-2.74);
    curb(g,0,-3.18,14);
  }
}

export function dressLocation(g,key,type='yard',color=0xba8391) {
  if(type==='yard'||type==='road'){
    coastalLayers(g,key);
    if(type==='road'){
      for(const x of [-4.8,0,4.8]){
        awning(g,x,-4.41,3.35,color);
        for(const dx of [-2.14,2.14]) g.box(x+dx,1.83,-4.42,.12,3.65,.17,cream,line);
      }
      g.box(-4.2,.012,1.5,.49,.020,.35,ink,metal);
      for(let i=0;i<6;i++) g.box(-4.39+i*.075,.025,1.5,.020,.005,.28,0x8b7d7a);
    }
    if(key==='marina'){
      windowBay(g,1.12,-1.61,1.08,.68);
      fixture(g,4.19,2.81,-1.57);
      for(const z of [-2.8,.30,2.9]){
        g.cylinder(-3.88,-.21,z,.17,.85,0x9a6b59,wood);
        g.box(-3.83,.26,z,.22,.10,.20,cream,metal);
      }
      for(const x of [-2.68,2.82]) for(let i=0;i<15;i++){
        g.cylinder(x,.006,3.84-i*.49,.016,.014,ink,metal);
      }
    }
    if(key==='garage'){
      for(const x of [-3.6,3.9]) g.cylinder(x,.24,-2.95,.21,.48,0x8a797a,{surface:'concrete'});
      for(const x of [-4.65,-3.32,-2.0]) g.box(x,.03,-2.13,1.0,.060,.16,0x9b7d79,metal);
    }
    return;
  }

  const wall=key==='photoLab'?-3.51:key==='signShop'?-3.30:-3.39;
  // Offset the side returns and mullions to frame the shot while keeping the character lane clear.
  // Thin light fixtures and depth at the set edges give the camera surfaces to travel past.
  for(const x of [-5.55,5.55]){
    g.box(x,2.11,wall+.84,.18,4.15,1.70,key==='arcade'?0x49516e:color,{surface:'stucco'});
    g.box(x,1.95,wall+1.70,.24,3.84,.077,cream,{surface:'wood'});
    g.box(x,.15,wall+.88,.23,.20,1.78,ink,metal);
  }
  for(const x of [-3.65,2.85]) fixture(g,x,3.32,wall+.11);
  if(key!=='photoLab'&&key!=='signShop'){
    g.box(0,3.94,wall+.56,11.1,.10,1.39,0x9b8fa0,{surface:'metal'});
    for(const x of [-3.8,-1.9,0,1.9,3.8]) g.box(x,3.872,wall+.66,.072,.044,1.45,cream,metal);
  }
  if(type==='counter'){
    paneling(g,-.6,.52,-.843,3.9,.97,color);
    shelf(g,-.80,wall+.13,2.55,9);
    if(key==='diner'){
      windowBay(g,-3.59,wall+.09,1.60,1.31);
      windowBay(g,2.00,wall+.14,1.76,1.20);
      g.box(-1.22,1.11,-.98,.42,.065,.27,pale,line);
      for(const dx of [-.09,.08]) g.cylinder(-1.22+dx,1.168,-.98,.037,.09,0xa7615f);
      g.box(.62,1.185,-1.12,.40,.22,.27,0xa1b29a,metal);
    }
  }else if(type==='stage'){
    if(key==='arcade'){
      for(const x of [-3.96,-2.95,2.78]) {
        g.box(x,2.55,wall+.10,.74,.75,.06,ink,metal);
        for(let j=0;j<4;j++) g.box(x+(j-1.5)*.12,2.61+Math.sin(j*2)*.12,wall+.141,.083,.14,.02,colored[j],{glow:.26});
      }
      g.box(-.3,.31,-.714,4.89,.07,.045,0xb78db4,metal);
      g.box(-.48,.015,-.52,2.36,.025,.18,0x8c7f9e,{surface:'vinyl'});
    }else{
      for(const x of [-2.8,-1.38,1.38,2.8]) g.box(x,2.1,wall+.11,.62,2.15,.07,key==='club'?0x805986:color,{surface:'vinyl'});
    }
  }else if(key==='photoLab'){
    paneling(g,.30,.49,-1.103,3.40,.86,0x6a948d);
    g.box(1.9,2.244,wall+.38,3.75,.08,.08,pale,metal);
    for(let i=0;i<8;i++){
      const x=.40+i*.43;
      g.box(x,2.06,wall+.405,.28,.35,.026,colored[i%5],line).rotation.z=i%2?.055:-.041;
    }
  }else if(key==='signShop'){
    shelf(g,-4.12,wall+.22,1.00,5);
    g.box(-1.58,.19,-.67,2.77,.11,.68,0x9d7873,wood);
    for(let i=0;i<4;i++) g.box(-2.35+i*.39,.30,-.53,.26,.14,.29,colored[i],{surface:'metal'});
  }else{
    windowBay(g,-4.29,wall+.10,1.28,1.03);
    g.box(.36,.018,-.79,2.73,.021,1.14,color,{surface:'vinyl'});
  }
}

