import * as T from 'three';

const edge={outline:true};
const wood={outline:true,surface:'wood'};
const brass={outline:true,surface:'metal'};
const plaster={outline:true,surface:'stucco'};
const mint=0x79b3a5, jade=0x395d60, sand=0xe6c5a3, gold=0xbc9673, plum=0x675b78;

function chair(g,x,z,heading){
  return g.group(c=>{
    c.box(0,.389,0,.465,.095,.46,edgeVinyl, {outline:true,surface:'vinyl'});
    c.box(0,.444,0,.446,.033,.442,mint,{outline:true,surface:'vinyl'});
    c.box(0,.712,-.233,.468,.361,.053,edgeVinyl,{outline:true,surface:'vinyl'}).rotation.x=-.12;
    c.box(0,.71,-.203,.438,.321,.033,mint,{outline:true,surface:'vinyl'}).rotation.x=-.12;
    for(const side of [-1,1]){
      c.box(side*.211,.035,.011,.035,.042,.49,gold,brass);
      c.box(side*.211,.210,.204,.035,.367,.053,gold,brass).rotation.x=-.11;
      c.box(side*.197,.56,-.224,.035,.38,.038,gold,brass).rotation.x=-.09;
      c.box(side*.228,.583,.016,.037,.031,.301,jade,edge);
    }
  },[x,0,z],heading);
}
const edgeVinyl=0x466d6c;

function skyline(g){
  for(const [layer,shade] of [0x7596a9,0x9ab4bf,0xb5c4d1].entries()){
    for(let i=0;i<10;i++){
      const x=(i-5)*(1.34+layer*.29)+layer*.477;
      const z=-6.55-layer*2.82;
      const height=1.23+(((i*43+layer*61)%19)/19)*2.74;
      const width=.68+((i*3+layer)%5)*.113;
      g.box(x,height/2-1.47,z,width,height,.45,shade,{surface:'stucco',glow:.13});
      if(i%3===0) g.box(x-.06,height-1.40,z,width*.60,.19,.39,shade,{glow:.19});
      if(layer===0) {
        for(let level=.28;level<height-.2;level+=.293){
          for(const offset of [-.23,0,.23]) g.box(x+offset*width,level-1.48,z+.231,width*.13,.070,.012,0xb4c7cd,{glow:.13});
        }
      }
    }
  }
  g.box(0,-.34,-8.8,24,.029,10,0x5b9cae,{surface:'water',glow:.12});
  for(let i=0;i<17;i++){
    const x=-8+i*.96;
    g.box(x,-.317,-5.4-((i*19)%8)*.31,.28+(i%4)*.14,.006,.034,0xb5d4d9,{glow:.23});
  }
}

function desk(g){
  let envelope;
  g.group(t=>{
    const finish=0x966850;
    t.box(0,.718,0,1.23,.112,1.54,finish,wood);
    t.box(0,.789,0,1.21,.034,1.54,0xad7654,wood);
    t.box(0,.773,0,1.226,.017,1.56,gold,brass);
    for(const z of [-.76,.76]){
      t.cylinder(0,.717,z,.614,.111,finish,wood);
      t.cylinder(0,.787,z,.604,.037,0xad7654,wood);
      t.cylinder(0,.772,z,.614,.018,gold,brass);
      t.box(0,.36,z*.72,.28,.71,.28,jade,edge);
      for(let i=-2;i<3;i++) t.box(i*.049,.36,z*.72+.143,.020,.675,.017,0x537b76);
      t.box(0,.052,z*.72,.78,.068,.33,jade,edge);
    }
    // Linework and staples read as stationery from the table insert.
    t.group(p=>{
      p.box(0,0,0,.26,.016,.33,0x51465c,edge);
      p.box(0,.013,.013,.212,.010,.285,0xe9d4ab);
      p.box(0,.023,-.12,.10,.014,.025,gold,brass);
      for(let i=0;i<7;i++) p.box(-.015,.019,-.071+i*.026,i%3===0?.123:.151,.0018,.003,0x918581);
      p.box(.124,.022,.038,.012,.012,.148,0x344b5e,edge).rotation.y=-.21;
    },[.37,.815,-.34],.16);
    for(const [x,z] of [[-.37,-.73],[.40,.52]]){
      t.cylinder(x,.815,z,.073,.012,0x6b596c,edge);
      t.cylinder(x,.864,z,.045,.084,0xeac6a7,{outline:true});
      for(let band=0;band<3;band++) t.cylinder(x,.839+.021*band,z,.046,.003,0x9c7174);
      t.cylinder(x,.907,z,.041,.007,0x5a3f42);
      t.group(c=>{
        c.box(.054,.037,0,.036,.009,.012,0xeac6a7,edge);
        c.box(.070,.017,0,.009,.043,.012,0xeac6a7,edge);
        c.box(.054,-.002,0,.037,.009,.012,0xeac6a7,edge);
      },[x,.857,z],0);
    }
    envelope=t.group(p=>{
      p.box(0,.002,0,.228,.008,.135,0xc58176,edge);
      p.box(-.045,.009,.008,.135,.004,.105,0xeed5a3);
      p.box(-.046,.012,.031,.085,.0018,.002,0x98807e);
      p.box(.045,.010,-.036,.084,.003,.003,0xbd7469);
    },[.08,.816,-.023],-.12);
  });
  return envelope;
}

export function buildHiringSuite(g){
  skyline(g);
  g.box(0,-.073,.11,8.63,.146,7.11,0x91a694,{surface:'terrazzo'});
  g.box(0,.006,.05,4.57,.013,4.22,0xb6a0ab,{surface:'vinyl'});
  for(const x of [-2.25,2.25]) g.box(x,.013,.05,.038,.003,4.18,0x806e8e);
  for(const z of [-2.02,2.12]) g.box(0,.013,z,4.51,.003,.036,0x806e8e);
  g.box(0,3.41,0,8.72,.14,7.14,0xe8ded0,plaster);
  g.box(-4.3,1.68,0,.19,3.36,7.13,0xd9bda8,plaster);
  g.box(4.3,1.68,0,.19,3.36,7.13,0x7f98a0,plaster);
  g.box(0,.38,-3.46,8.6,.76,.235,0xc99b8b,plaster);
  g.box(0,.77,-3.43,8.6,.074,.285,gold,brass);
  g.box(0,3.26,-3.43,8.61,.29,.238,jade,edge);
  for(let i=-3;i<=3;i++){
    const x=i*1.32;
    g.box(x,1.96,-3.47,.069,2.44,.094,jade,edge);
    g.box(x+.038,1.96,-3.4,.011,2.44,.012,0xc29179,{glow:.22});
    g.box(x,.35,-3.32,.91,.40,.038,0xddb1a0,plaster);
    if(i===3) continue;
    const pane=g.box(x+.661,1.97,-3.51,1.26,2.36,.01,0x94adc2,{surface:'glass'});
    pane.material=pane.material.clone();
    pane.material.opacity=.13;
    pane.material.transparent=true;
    pane.material.depthWrite=false;
    pane.castShadow=false;
  }
  for(const y of [1.03,2.71]) g.box(0,y,-3.43,8.58,.033,.07,jade,edge);

  for(let i=0;i<9;i++){
    const z=-3.08+.78*i;
    g.box(-4.192,1.7,z,.047,2.82,.696,0xd3aa9b,plaster);
    g.box(-4.164,1.69,z,.035,2.54,.53,0xb98783,plaster);
    g.box(-4.139,1.69,z,.012,2.42,.028,0xe6b78f,brass);
  }
  for(const z of [-1.84,1.53]){
    g.box(-4.09,1.94,z,.11,.36,.129,0xa67d67,brass);
    g.sphere(-3.99,2.01,z,.113,0xf1d9be,{glow:.23});
  }
  for(const z of [-.84,.87]){
    g.box(0,3.053,z,1.50,.054,.19,0xa68070,brass);
    g.box(0,3.011,z,1.40,.034,.116,0xf4dfcc,{glow:.28});
    for(const x of [-.56,.56]) g.box(x,3.216,z,.015,.36,.015,gold,brass);
  }
  const envelope=desk(g);
  const candidateSeat=chair(g,-.99,.25,1.18);
  chair(g,1.08,.30,-1.18);
  chair(g,.43,-1.15,-.78);
  for(const [x,z] of [[-2.74,-2.62],[2.78,-2.55]]){
    g.cylinder(x,.23,z,.28,.46,0x638d84,{surface:'terrazzo',outline:true});
    g.cylinder(x,.46,z,.286,.041,gold,brass);
    g.cylinder(x,.475,z,.245,.035,0x64514f);
    for(let i=0;i<11;i++){
      const a=i*2.39996;
      const h=.39+i*.101;
      const stem=g.box(x+Math.sin(a)*.14,.47+h*.37,z+Math.cos(a)*.14,.017,h*.93,.015,0x496b57);
      stem.rotation.set(Math.cos(a)*.49,0,-Math.sin(a)*.49);
      const leaf=g.sphere(x+Math.sin(a)*.31,.46+h,z+Math.cos(a)*.31,.14,[0x6e9572,0x527f63,0x98a879][i%3],edge);
      leaf.scale.set(.70,.165,2.12);
      leaf.rotation.set(-.35,a,0);
    }
  }
  return {candidateSeat,envelope};
}

export const hiringSuite={
  name:'Seabreeze Hiring Suite',type:'workroom',preset:'day',actor:'dev',mark:[-1.57,0,1.13],
  camera:[-.12,2.21,6.26],aim:[0,1.18,-.36],
  build(g){buildHiringSuite(g);},
};
