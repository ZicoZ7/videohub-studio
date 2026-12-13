const cream = 0xf3d9ae;
const walnut = 0x815644;
const brass = 0xd8a55b;
const mint = 0x69aa9e;
const peach = 0xd88178;
const plum = 0x564462;
const glass = 0x739ab4;
const wood = {surface:'wood'};
const fabric = {surface:'vinyl',outline:true};
const ceramic = {surface:'terrazzo',outline:true};
const metal = {surface:'metal'};

export const homeProps = {
  homeCouch(g,x,z,color=peach) {
    if(g.furniture?.('homeCouch',x,z,3.08)) return;
    g.box(x,.26,z,3.08,.31,.99,walnut,wood);
    for (const dx of [-1.29,1.29]) {
      for (const dz of [-.38,.38]) g.box(x+dx,.09,z+dz,.13,.18,.13,walnut,wood);
      g.box(x+dx,.59,z,.34,.51,.99,color,fabric);
    }
    g.box(x,.80,z-.42,2.92,.70,.24,color,fabric);
    for (const dx of [-.75,0,.75]) {
      g.box(x+dx,.48,z+.05,.72,.19,.76,color,fabric);
      g.box(x+dx,.83,z-.29,.72,.54,.19,color,fabric);
    }
    for (const [dx,color,angle] of [[-.86,cream,-.22],[.76,mint,.27]]) {
      g.box(x+dx,.76,z-.13,.44,.42,.20,color,fabric).rotation.z=angle;
    }
  },
  homeBed(g,x,z) {
    g.box(x,.25,z,2.16,.36,2.57,walnut,wood);
    g.box(x,.84,z-1.30,2.26,1.43,.18,walnut,wood);
    for(let i=-5;i<=5;i++) g.box(x+i*.18,1.08,z-1.19,.12,.59,.045,brass,wood);
    g.box(x,.51,z,2.03,.24,2.38,cream,fabric);
    g.box(x,.65,z+.36,2.07,.13,1.69,mint,fabric);
    g.box(x,.53,z+1.15,2.09,.25,.11,mint,fabric);
    g.box(x,.73,z-.40,2.08,.06,.24,cream,fabric);
    for(const dx of [-.48,.48]) g.box(x+dx,.70,z-.86,.78,.16,.47,cream,fabric);
    for(const dz of [.62,.85,1.08]) g.box(x,.723,z+dz,1.9,.008,.019,0x55877e);
  },
  homeTable(g,x,z,w=1.7,d=.8,h=.48) {
    for(const dx of [-w/2+.12,w/2-.12]) {
      for(const dz of [-d/2+.11,d/2-.11]) g.box(x+dx,h/2,z+dz,.09,h,.09,walnut,wood);
    }
    g.box(x,h,z,w,.12,d,walnut,{surface:'wood',outline:true});
    g.box(x,h+.061,z,w-.14,.016,d-.14,brass,wood);
  },
  homeLamp(g,x,z,base=0) {
    g.cylinder(x,base+.04,z,.20,.08,brass,metal);
    g.cylinder(x,base+.36,z,.022,.66,walnut,metal);
    g.cylinder(x,base+.69,z,.24,.28,cream,{glow:.27});
    g.cylinder(x,base+.55,z,.246,.034,brass,metal);
  },
  homeTub(g,x,z) {
    g.box(x,.27,z,2.13,.54,1.04,cream,ceramic);
    for(const dx of [-1.01,1.01]) g.box(x+dx,.57,z,.14,.13,1.10,cream,ceramic);
    for(const dz of [-.49,.49]) g.box(x,.57,z+dz,1.93,.13,.14,cream,ceramic);
    g.box(x,.545,z,1.89,.025,.81,0xb4cdcc,{surface:'glass'});
    g.box(x+.76,.72,z-.32,.18,.23,.07,brass,metal);
    g.box(x+.76,.82,z-.20,.10,.06,.27,brass,metal);
    g.box(x-.58,.65,z+.47,.40,.09,.24,peach,fabric);
  },
};

function windowFrame(g,x,y,z,w=2.3,h=1.44) {
  g.box(x,y,z,w+.20,h+.20,.14,walnut,wood);
  g.box(x,y,z+.09,w,h,.052,glass,{surface:'glass'});
  g.box(x,y-h*.27,z+.121,w,.35,.019,0xa3c4c5);
  g.box(x,y,z+.15,.058,h,.047,cream,wood);
  g.box(x,y,z+.15,w,.055,.047,cream,wood);
  g.box(x,y-h/2-.075,z+.19,w+.26,.11,.37,cream,wood);
  for(const dx of [-w/2-.17,w/2+.17]) {
    g.box(x+dx,y,z+.18,.25,h+.30,.11,mint,fabric);
    g.box(x+dx,y-.16,z+.245,.25,.07,.022,brass);
  }
  g.box(x,y+h/2+.18,z+.18,w+.77,.056,.055,brass,metal);
}

function wallArt(g,x,y,z,w,h,color) {
  g.box(x,y,z,w,h,.08,walnut,wood);
  g.box(x,y,z+.044,w-.11,h-.11,.02,cream);
  g.box(x,y,z+.06,w-.28,h-.28,.017,color);
  g.box(x,y-.10,z+.075,w*.49,.062,.013,brass).rotation.z=.15;
}

function doorway(g,x,z) {
  g.box(x,1.16,z,1.14,2.32,.18,walnut,wood);
  g.box(x,1.15,z+.103,.98,2.14,.06,cream,wood);
  for(const y of [.71,1.64]) g.box(x,y,z+.14,.74,.72,.035,0xd4b38d,wood);
  g.cylinder(x+.33,1.07,z+.19,.055,.11,brass,metal).rotation.x=Math.PI/2;
}

function rug(g,x,z,w,d,color) {
  g.box(x,.01,z,w,.02,d,color,fabric);
  for(const dz of [-d/2+.13,d/2-.13]) g.box(x,.025,z+dz,w-.08,.008,.071,cream);
}

function room(g,{wall,floor='wood'}) {
  g.box(0,-.10,1.5,8.4,.2,11,floor==='wood'?0xcb9b75:0xd3bdaf,{surface:floor});
  if(floor==='wood') {
    for(let x=-4;x<4.1;x+=.32) g.box(x,.001,1.5,.013,.004,11,0xb38c70);
  }else{
    for(let x=-4;x<=4;x+=.52) g.box(x,.002,1.5,.012,.004,11,0xb7a4a0);
    for(let z=-3.7;z<7;z+=.52) g.box(0,.002,z,8.4,.004,.012,0xb7a4a0);
  }
  g.box(0,1.57,-3.55,8.4,3.14,.20,wall,{surface:'stucco'});
  for(const x of [-4.16,4.16]) {
    g.box(x,1.57,.74,.19,3.14,8.7,wall,{surface:'stucco'}).castShadow=false;
    g.box(x*.963,.095,.74,.14,.19,8.43,cream,wood);
  }
  // The room stays enclosed in camera while the existing lighting rigs reach the furniture.
  g.box(0,3.18,.74,8.4,.14,8.7,0xe9d7c3,{surface:'stucco'}).castShadow=false;
  g.box(0,.095,-3.40,8.31,.19,.14,cream,wood);
  g.box(0,2.98,-3.38,8.38,.16,.14,cream,wood);
}

function cabinets(g,x,z,width) {
  g.box(x,.47,z,width,.94,.67,mint,wood);
  g.box(x,.97,z,width+.10,.13,.78,cream,ceramic);
  const count=Math.round(width/.6);
  for(let i=0;i<count;i++){
    const doorWidth=width/count;
    const dx=-width/2+(i+.5)*doorWidth;
    g.box(x+dx,.46,z+.359,doorWidth-.035,.73,.07,mint,{surface:'wood',outline:true});
    g.box(x+dx,.68,z+.416,.15,.037,.043,brass,metal);
  }
}

function homeLocation(name,{actor,animal,wall,floor,preset='day',camera=[2.1,2.42,7.1],aim=[0,1.38,-1.15],mark=[-.15,0,1.12]},dress) {
  return {type:'home',name:'Seabreeze Home · '+name,actor,animal,preset,camera,aim,mark,build(g){
    room(g,{wall,floor});
    dress(g);
  }};
}

export const homeLocations = {
  homeHall:homeLocation('Entry Hall',{actor:'ines',animal:'moka',wall:0xe4b79c,mark:[.20,0,.70]},g=>{
    doorway(g,-1.70,-3.40);
    doorway(g,2.31,-3.40);
    rug(g,.03,.32,1.18,4.60,plum);
    homeProps.homeTable(g,0,-2.90,1.26,.51,.82);
    homeProps.homeLamp(g,.34,-2.99,.90);
    wallArt(g,-.28,1.90,-3.38,.72,.90,mint);
    g.box(-2.84,1.85,-3.37,.63,.34,.07,walnut,wood);
    for(const x of [-3.02,-2.83,-2.65]) g.box(x,1.79,-3.31,.045,.15,.13,brass,metal);
    g.box(-2.83,1.46,-3.27,.48,.55,.13,mint,fabric);
  }),
  homeLiving:homeLocation('Living Room',{actor:'eli',animal:'moka',wall:0xe9c3a9,preset:'golden',mark:[-.44,0,1.10]},g=>{
    windowFrame(g,-1.03,2.03,-3.34,2.84,1.27);
    homeProps.homeCouch(g,-1.03,-2.28);
    rug(g,-.88,-.81,3.83,2.42,mint);
    homeProps.homeTable(g,-.91,-.61);
    for(let i=0;i<3;i++) g.box(-1.01,.56+i*.034,-.59,.37,.031,.23,[plum,peach,cream][i]);
    homeProps.homeLamp(g,-3.10,-2.29,.49);
    homeProps.homeTable(g,-3.10,-2.29,.49,.47,.44);
    g.box(2.65,.32,-2.67,1.36,.64,.60,walnut,wood);
    g.box(2.65,.95,-2.66,1.01,.66,.47,plum,{surface:'vinyl',outline:true});
    g.box(2.57,.95,-2.41,.71,.51,.065,0x455965,{surface:'glass'});
    for(const y of [.81,.98]) g.cylinder(3.00,y,-2.40,.039,.037,brass,metal).rotation.x=Math.PI/2;
    wallArt(g,2.55,2.15,-3.38,.91,1.08,mint);
  }),
  homeBedroom:homeLocation('Bedroom',{actor:'ines',animal:'moka',wall:0xc0aac8,preset:'golden',mark:[.47,0,1.23]},g=>{
    homeProps.homeBed(g,-1.00,-1.92);
    rug(g,-1.00,.16,2.79,.84,cream);
    homeProps.homeTable(g,-2.62,-2.70,.70,.63,.58);
    homeProps.homeLamp(g,-2.62,-2.71,.66);
    windowFrame(g,2.00,2.03,-3.34,1.92,1.36);
    wallArt(g,-1.00,2.29,-3.38,1.14,.54,mint);
    g.box(2.12,.52,-2.90,1.54,1.04,.62,walnut,wood);
    for(const y of [.25,.51,.77]) {
      g.box(2.12,y,-2.565,1.39,.23,.055,cream,wood);
      g.box(2.12,y,-2.521,.20,.032,.043,brass,metal);
    }
    g.box(2.36,1.12,-2.81,.30,.13,.16,plum,metal);
    g.box(2.36,1.12,-2.718,.22,.060,.025,peach,{glow:.48});
  }),
  homeBathroom:homeLocation('Bathroom',{actor:'luz',animal:'moka',wall:0xb8c9c3,floor:'terrazzo',mark:[.20,0,.85]},g=>{
    for(let i=0;i<18;i++){
      for(let j=0;j<4;j++) g.box(-3.91+i*.46,.24+j*.34,-3.43,.445,.325,.056,j===3?mint:cream,ceramic);
    }
    homeProps.homeTub(g,-1.90,-2.23);
    windowFrame(g,-1.90,2.24,-3.33,1.42,.80);
    cabinets(g,1.52,-2.79,1.47);
    g.box(1.52,1.05,-2.74,.73,.055,.46,0xa7c1bb,ceramic);
    g.box(1.52,1.14,-2.98,.07,.22,.08,brass,metal);
    g.box(1.52,1.23,-2.87,.07,.05,.27,brass,metal);
    g.box(1.52,1.92,-3.35,1.23,1.15,.12,brass,metal);
    g.box(1.52,1.92,-3.275,1.11,1.01,.04,0xaac3cd,{surface:'glass'});
    g.box(1.70,1.92,-3.247,.045,.98,.013,0xd2ddda).rotation.z=-.32;
    g.box(3.14,.62,-2.91,.44,.59,.24,cream,ceramic);
    g.cylinder(3.14,.21,-2.53,.16,.42,cream,ceramic);
    g.cylinder(3.14,.39,-2.50,.25,.24,cream,ceramic).scale.z=1.27;
    g.cylinder(3.14,.523,-2.50,.23,.045,0xf7ead3,ceramic).scale.z=1.13;
    g.box(3.26,.82,-2.774,.065,.04,.04,brass,metal);
    rug(g,-1.71,-1.03,1.47,.63,peach);
  }),
  homeKitchen:homeLocation('Kitchen',{actor:'luz',animal:'moka',wall:0xeac99b,floor:'terrazzo',mark:[.40,0,1.53]},g=>{
    cabinets(g,-.54,-2.96,3.72);
    for(const x of [-1.85,-.99,.74]) {
      g.box(x,2.45,-3.18,.78,.62,.39,cream,wood);
      g.box(x+.23,2.43,-2.95,.04,.17,.052,brass,metal);
    }
    windowFrame(g,-.10,1.64,-3.33,1.18,.76);
    g.box(-3.04,1.02,-2.88,1.01,2.04,.91,peach,{surface:'metal',outline:true});
    g.box(-3.04,1.39,-2.41,.96,.033,.034,plum);
    for(const y of [.95,1.68]) g.box(-3.33,y,-2.365,.04,.22,.075,brass,metal);
    for(const x of [.37,.83]) for(const z of [-3.14,-2.84]) g.cylinder(x,1.047,z,.12,.022,plum,metal);
    g.box(2.04,.93,-1.22,1.61,.12,.88,cream,ceramic);
    g.box(2.04,.43,-1.22,1.39,.86,.71,peach,wood);
    g.box(2.02,1.012,-1.21,.43,.025,.31,walnut,wood);
    g.sphere(2.02,1.08,-1.21,.079,mint);
  }),
  homeDining:homeLocation('Dining Room',{actor:'dev',animal:'moka',wall:0xe1b0a8,preset:'golden',mark:[1.01,0,1.32]},g=>{
    windowFrame(g,.82,2.02,-3.34,2.55,1.41);
    doorway(g,-2.45,-3.38);
    rug(g,-.16,-.96,3.39,2.29,plum);
    homeProps.homeTable(g,-.16,-1.03,1.98,1.05,.86);
    for(const x of [-.76,.47]){
      homeProps.homeTable(g,x,-1.88,.43,.46,.43);
      g.box(x,.70,-2.10,.43,.52,.07,walnut,wood);
      g.box(x,.50,-1.88,.42,.07,.42,peach,fabric);
    }
    for(const x of [-.77,.47]) g.cylinder(x,.94,-1.21,.17,.034,cream,ceramic);
    g.cylinder(-.16,1.06,-1.05,.11,.29,mint,ceramic);
    g.sphere(-.16,1.27,-1.05,.13,peach);
    g.cylinder(-.16,2.74,-1.05,.023,.54,brass,metal);
    g.cylinder(-.16,2.42,-1.05,.32,.23,cream,{glow:.22});
  }),
};
