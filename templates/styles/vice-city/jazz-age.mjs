export const jazzColors = {
  ink:0x241e33, cream:0xf0d4a6, brass:0xb98b49, wood:0x633f3b,
  red:0x963f51, teal:0x347c76, tile:0x4a6266, glass:0x8db9b4,
};
const {ink,cream,brass,wood,red,teal,tile,glass}=jazzColors;
const timber={surface:'wood',outline:true};
const metal={surface:'metal'};
const porcelain={surface:'terrazzo'};

export function jazzBottle(g,x,y,z,color=0x40765d) {
  g.cylinder(x,y+.134,z,.074,.268,color,{surface:'glass'});
  g.cylinder(x,y+.271,z,.052,.045,color);
  g.cylinder(x,y+.324,z,.034,.088,color,{surface:'glass'});
  g.cylinder(x,y+.37,z,.042,.026,cream,metal);
  g.box(x,y+.125,z+.066,.108,.096,.026,cream);
  g.box(x,y+.126,z+.081,.057,.019,.012,red);
}

export function jazzCup(g,x,y,z,kind='coffee') {
  const isGlass=kind==='glass';
  const body=isGlass?glass:cream;
  g.cylinder(x,y+.052,z,.065,.105,body,isGlass?{surface:'glass'}:porcelain);
  g.cylinder(x,y+.109,z,.057,.012,isGlass?0xc4ded2:0x755044);
  if(!isGlass){
    g.cylinder(x,y+.009,z,.099,.015,cream);
    g.box(x+.073,y+.066,z,.045,.053,.034,cream);
    g.box(x+.09,y+.066,z+.02,.019,.022,.01,wood);
  }
}

export function jazzDoor(g,x,z,{color=teal,slot=true}={}) {
  g.box(x,1.26,z,1.30,2.52,.17,wood,timber);
  g.box(x,.55,z+.106,1.06,1.10,.10,color,timber);
  g.box(x,.54,z+.162,.82,.77,.045,color,timber);
  if(slot){
    g.box(x,1.96,z+.106,1.06,1.12,.10,color,timber);
    g.box(x-.437,1.422,z+.11,.186,.33,.10,color,timber);
    g.box(x+.437,1.422,z+.11,.186,.33,.10,color,timber);
    g.box(x,1.42,z+.14,.72,.31,.07,ink,timber);
    g.box(x,1.58,z+.186,.79,.033,.028,brass,metal);
    g.box(x,1.25,z+.186,.79,.033,.028,brass,metal);
  }else{
    g.box(x,1.83,z+.106,1.06,1.46,.10,color,timber);
    g.box(x,1.83,z+.162,.82,1.08,.045,color,timber);
  }
  g.cylinder(x+.39,1.07,z+.22,.051,.08,brass,metal).rotation.x=Math.PI/2;
}

function decoTrim(g,x,y,z,w) {
  for(let i=0;i<3;i++) g.box(x,y+i*.055,z,w-i*.17,.033,.072,i===1?cream:brass,metal);
}

export function jazzLamp(g,x,y,z,color=cream) {
  g.cylinder(x,y+.41,z,.019,.75,brass,metal);
  g.cylinder(x,y,z,.22,.16,color,{glow:.75});
  g.cylinder(x,y+.088,z,.233,.035,brass,metal);
}

function room(g,wall,floor=tile,checker=false) {
  g.box(0,-.12,.4,12,.24,14,floor,{surface:checker?'terrazzo':'wood'});
  if(checker){
    for(let i=-6;i<=6;i++) for(let j=-3;j<=7;j++){
      g.box(i*.54,.002,j*.54,.531,.008,.531,(i+j)%2?0xe9cba2:0x516966,porcelain);
    }
  }else{
    for(let i=-11;i<=11;i++) g.box(i*.49,.001,.4,.017,.005,14,0x493139);
  }
  g.box(0,1.86,-3.46,12,3.72,.26,wall,{surface:'stucco'});
  g.box(0,.45,-3.29,12,.90,.13,wood,timber);
  g.box(0,.93,-3.18,12,.071,.13,brass,metal);
  g.box(0,3.42,-3.23,12,.09,.15,cream);
  g.box(0,3.75,-.32,12,.22,6.2,wall,{surface:'stucco'}).castShadow=false;
}

export function periodKitchen(g,{counter=true}={}) {
  room(g,0xa78e76,0x8a6153);
  for(let x=-3;x<=3;x+=.37) for(let i=0;i<3;i++){
    g.box(x,1.12+i*.28,-3.15,.357,.269,.049,i===2?0x668f83:0xe5caa8,porcelain);
  }
  g.box(-2.25,.54,-2.76,2.15,1.08,1.03,teal,timber);
  g.box(-2.25,1.073,-2.76,2.2,.12,1.11,cream,porcelain);
  for(const x of [-2.90,-2.24,-1.57]){
    g.box(x,.55,-2.231,.58,.73,.06,teal,timber);
    g.box(x,.73,-2.189,.17,.031,.044,brass,metal);
  }
  jazzDoor(g,1.35,-3.09,{slot:false});
  g.box(-1.57,2.42,-3.12,1.76,1.11,.12,wood,timber);
  g.box(-1.57,2.42,-3.041,1.58,.94,.09,0x4f777e,{surface:'glass'});
  for(const dx of [-.36,.36]) g.box(-1.57+dx,2.42,-2.976,.042,.95,.07,cream,timber);
  g.box(-1.57,2.33,-2.968,1.58,.056,.07,cream,timber);
  jazzLamp(g,.13,2.74,-.61);
  if(!counter) return [];
  const counterMeshes = [
    g.box(-.22,.47,.35,1.74,.89,.65,teal,timber),
    g.box(-.22,.94,.35,1.86,.13,.78,wood,timber),
    g.box(-.22,.68,.69,1.74,.06,.044,brass,metal),
  ];
  jazzCup(g,-.53,1.015,.31,'glass');
  jazzCup(g,.23,1.015,.27,'glass');
  return counterMeshes;
}

export function periodEntry(g) {
  g.box(0,-.10,1,18,.20,15,0x58505e,{surface:'concrete'});
  for(let i=-8;i<9;i++){
    g.box(i*.82,.006,.33,.021,.014,5.8,0x777081);
    g.box(i*.82,.006,3.20,.77,.014,.032,0x938793);
  }
  g.box(0,2.55,-.98,12,5.1,.48,0x815761,{surface:'stucco'});
  for(let j=0;j<12;j++) for(let i=-8;i<9;i++){
    const x=i*.61+(j%2)*.31;
    if(Math.abs(x)<.74&&j<7) continue;
    g.box(x,j*.324+.18,-.721,.591,.307,.061,(j+i)%3?0x885761:0x79515a,{surface:'stucco'});
  }
  jazzDoor(g,0,-.69);
  decoTrim(g,0,2.64,-.491,1.85);
  for(const x of [-1.18,1.18]){
    g.box(x,1.99,-.52,.06,.33,.15,ink,metal);
    g.cylinder(x,2.04,-.39,.106,.18,0xffb46e,{glow:1});
  }
  return [g.box(0,.084,-.29,1.52,.17,1.18,0x75626e,{surface:'concrete'})];
}

export function periodSoda(g) {
  room(g,0x879b88,0xa48162,true);
  jazzDoor(g,.58,-3.1,{color:red,slot:false});
  for(const x of [-2.55,2.47]){
    g.box(x,2.08,-3.13,1.70,1.77,.15,wood,timber);
    g.box(x,2.08,-3.032,1.49,1.56,.05,0xc4ac87,{surface:'glass'});
    for(const dx of [-.5,0,.5]) g.box(x+dx,2.08,-2.988,.046,1.57,.044,cream);
    g.box(x,2.08,-2.986,1.50,.06,.044,cream);
  }
  for(const x of [-1.45,1.43]) jazzLamp(g,x,2.83,-.73);
  g.box(-1.54,.53,-.73,2.40,1.04,.76,teal,timber);
  g.box(-1.54,1.08,-.74,2.51,.13,.88,cream,porcelain);
  for(let i=-9;i<=9;i++) g.box(-1.54+i*.12,.51,-.331,.037,.96,.045,brass,metal);
  for(const x of [-2.44,-1.62,-.80]){
    g.cylinder(x,.32,-.03,.052,.63,ink,metal);
    g.cylinder(x,.68,-.03,.211,.13,red,{surface:'vinyl'});
  }
  for(const x of [-1.83,-1.44]){
    g.cylinder(x,1.29,-.76,.088,.31,brass,metal);
    g.box(x,1.45,-.64,.065,.059,.25,brass,metal);
  }
  jazzCup(g,-.93,1.15,-.62);
}

export function periodClub(g) {
  room(g,0x674556,0x654244);
  for(let i=-22;i<=22;i++){
    const x=i*.24;
    g.box(x,1.75,-3.28-i%2*.035,.21,3.40,.11,i%2?0x66364a:0x78415b,{surface:'vinyl'});
  }
  g.box(.55,.18,-2.10,3.93,.36,1.85,wood,timber);
  decoTrim(g,.55,.28,-1.14,3.95);
  g.box(-1.63,.49,.36,2.02,.98,.71,red,timber);
  g.box(-1.63,1.00,.36,2.20,.13,.85,wood,timber);
  for(let i=-8;i<=8;i++) g.box(-1.63+i*.111,.49,.722,.034,.91,.045,brass,metal);
  for(const x of [-1.85,1.70]) jazzLamp(g,x,2.83,-.73,0xe8ac67);
  for(const x of [-1.92,1.84]){
    g.cylinder(x,.40,-.57,.026,.80,brass,metal);
    g.cylinder(x,.79,-.57,.28,.07,wood,timber);
    jazzCup(g,x,.832,-.57);
  }
  g.box(.84,.008,.12,2.19,.016,1.83,0x7c4358,{surface:'vinyl'});
}

export const jazzLocations = {
  periodKitchen:{name:'Jazz Age · Kitchen',type:'workroom',preset:'golden',actor:'ines',animal:'moka',mark:[.65,0,.75],camera:[1.35,2.45,6.6],aim:[0,1.25,-1.1],build:periodKitchen},
  periodEntry:{name:'Jazz Age · Brick Entry',type:'yard',preset:'night',actor:'eli',animal:'moka',mark:[.82,0,.42],camera:[1.25,2.23,6.4],aim:[0,1.25,-.65],build:periodEntry},
  periodSoda:{name:'Jazz Age · Soda Fountain',type:'counter',preset:'golden',actor:'luz',animal:'moka',mark:[.80,0,.60],camera:[1.35,2.4,6.6],aim:[0,1.25,-1.1],build:periodSoda},
  periodClub:{name:'Jazz Age · Basement Club',type:'stage',preset:'night',actor:'dev',animal:'moka',mark:[.65,0,.62],camera:[1.35,2.32,6.5],aim:[0,1.25,-1.2],build:periodClub},
};
