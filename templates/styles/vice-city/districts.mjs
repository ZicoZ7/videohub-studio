import {dressLocation} from './dressing.mjs';

const peach=0xe2a485;
const rose=0xc97589;
const mint=0x6eb6a4;
const amber=0xf4bf6b;
const blue=0x527b99;
const plum=0x625078;
const cream=0xf4d9ad;
const asphalt=0x65677c;
const edged={outline:true};
const lit={glow:0.75};

function propKit(g,x,z,type,color=rose) {
  if(g.furniture?.(type,x,z)) return;
  switch(type){
    case 'booth':
      g.box(x,.43,z,1.67,.19,.64,color,{outline:true,surface:'vinyl'});
      g.box(x,.81,z-.22,1.59,.73,.27,color,{outline:true,surface:'vinyl'});
      g.box(x,.17,z,1.51,.34,.52,plum,{surface:'wood'});
      for(let i=0;i<6;i++) g.box(x+(i-2.5)*.248,.81,z-.078,.018,.66,.028,cream,{surface:'vinyl'});
      g.box(x,.383,z+.329,1.58,.023,.017,cream);
      g.box(x,.20,z+.265,1.54,.055,.028,cream,{surface:'metal'});
      break;
    case 'cabinet':
      g.box(x,.85,z,.74,1.67,.52,color,{outline:true,surface:'metal'});
      g.box(x,.72,z+.28,.65,1.30,.071,plum,{outline:true,surface:'metal'});
      g.box(x,1.575,z+.301,.63,.165,.058,cream,lit);
      g.box(x,1.19,z+.328,.584,.50,.044,0x303b53,edged);
      g.box(x,1.19,z+.354,.50,.40,.013,0x50808c,{glow:.48,surface:'glass'});
      for(let i=0;i<4;i++){
        g.box(x+(i-1.5)*.092,1.22+Math.sin(i)*.074,z+.366,.064,.044,.008,[rose,mint,amber,cream][i],lit);
        g.box(x+(i-1.5)*.087,.38,z+.326,.039,.019,.010,0x80788d);
      }
      g.box(x,.837,z+.35,.64,.102,.24,plum,{outline:true,surface:'metal'}).rotation.x=-.15;
      g.cylinder(x-.18,.916,z+.41,.028,.105,amber);
      g.sphere(x-.18,.974,z+.41,.047,rose,edged);
      for(const ox of [.02,.125,.225]) g.cylinder(x+ox,.893,z+.408,.035,.032,ox>.1?rose:mint,edged);
      g.box(x,.58,z+.324,.09,.132,.02,cream,{surface:'metal'});
      g.box(x,.60,z+.337,.038,.015,.009,plum);
      break;
    case 'washer':
      g.box(x,0.56,z,0.77,1.1,0.70,cream,edged);
      g.cylinder(x,0.58,z+0.36,0.24,0.064,color,edged).rotation.x=Math.PI/2;
      g.cylinder(x,0.58,z+0.395,0.17,0.024,blue).rotation.x=Math.PI/2;
      break;
    case 'telephone':
      g.box(x,0.87,z,0.096,1.73,0.08,plum);
      g.box(x,1.57,z,0.45,0.62,0.27,color,edged);
      g.box(x+0.12,1.57,z+0.15,0.058,0.30,0.045,plum);
      break;
    case 'cart':
      g.box(x,0.71,z,1.23,0.60,0.75,color,edged);
      g.box(x,1.05,z,1.34,0.11,0.83,cream);
      for(const dx of [-0.43,0.43]) g.cylinder(x+dx,0.22,z+0.41,0.20,0.12,plum).rotation.x=Math.PI/2;
      break;
    case 'table':
      g.box(x,0.37,z,0.13,0.74,0.16,plum);
      g.box(x,0.77,z,1.1,0.12,0.78,color,edged);
      break;
    case 'speaker':
      g.box(x,0.67,z,0.66,1.34,0.47,plum,edged);
      for(const y of [0.49,0.90]) g.cylinder(x,y,z+0.241,0.20,0.04,color).rotation.x=Math.PI/2;
      break;
    case 'pinRack':
      g.box(x,0.25,z,1.32,0.19,0.49,blue,edged);
      for(let i=0;i<5;i++) {
        g.cylinder(x+(i-2)*0.23,0.55,z,0.07,0.37,cream);
        g.cylinder(x+(i-2)*0.23,0.69,z,0.05,0.05,color);
      }
      break;
    case 'busStop':
      for(const dx of [-1.1,1.1]) g.box(x+dx,1.44,z,0.11,2.88,0.12,plum);
      g.box(x,2.85,z+0.18,2.47,0.18,0.9,color,edged);
      g.box(x,0.49,z,1.8,0.12,0.46,cream,edged);
      break;
    case 'tower':
      for(const dx of [-0.56,0.56]) for(const dz of [-0.43,0.43]) g.box(x+dx,0.64,z+dz,0.105,1.29,0.105,blue);
      g.box(x,1.60,z,1.65,0.73,1.38,color,edged);
      g.box(x,2.14,z,1.93,0.16,1.70,cream,edged);
      break;
    case 'basket':
      g.box(x,1.54,z,0.09,3.08,0.09,plum);
      g.box(x,3.14,z,0.92,0.54,0.12,cream,edged);
      g.cylinder(x,2.85,z+0.30,0.18,0.055,color,edged);
      break;
    case 'gasPump':
      g.box(x,0.72,z,0.47,1.44,0.37,color,edged);
      g.box(x,1.05,z+0.192,0.32,0.24,0.025,cream,lit);
      g.box(x,1.55,z,0.42,0.17,0.36,cream,edged);
      break;
    case 'shelf':
      g.box(x,0.98,z,1.51,1.96,0.47,color,edged);
      for(const y of [0.50,0.91,1.32,1.69]){
        g.box(x,y,z+0.26,1.46,0.054,0.12,cream);
        for(let i=0;i<5;i++) g.box(x+(i-2)*0.24,y+0.125,z+0.245,0.14,0.22,0.10,[rose,mint,amber,plum,cream][i]);
      }
      break;
    case 'bench':
      g.box(x,0.52,z,1.4,0.13,0.43,color,edged);
      g.box(x,0.82,z-0.16,1.4,0.37,0.10,color,edged);
      for(const dx of [-0.52,0.52]) g.box(x+dx,0.23,z,0.095,0.46,0.31,plum);
      break;
    case 'car':
      g.box(x,.49,z,2.51,.39,1.13,color,{outline:true,surface:'metal'});
      g.box(x+.13,.68,z,2.31,.15,1.11,color,{surface:'metal'});
      g.box(x-.21,.91,z,1.16,.38,.92,blue,{outline:true,surface:'glass'});
      g.box(x-.23,1.113,z,1.06,.085,.91,color,{surface:'metal'});
      g.box(x-.18,.91,z+.473,.044,.34,.021,color);
      for(const edge of [-1,1]){
        const px=x+edge*1.28;
        g.box(px,.365,z,.055,.082,1.01,cream,{surface:'metal'});
        g.box(px,.52,z,.060,.13,.32,plum,edged);
        for(const oz of [-.39,.39]) g.box(px,.57,z+oz,.045,.12,.17,edge<0?rose:cream,{glow:.24});
      }
      for(const dx of [-.79,.78]) for(const dz of [-.56,.56]){
        g.cylinder(x+dx,.28,z+dz,.24,.15,plum).rotation.x=Math.PI/2;
        g.cylinder(x+dx,.28,z+1.13*dz,.13,.064,cream,{surface:'metal'}).rotation.x=Math.PI/2;
      }
      break;
    case 'crate':
      g.box(x,0.28,z,0.64,0.56,0.53,color,edged);
      for(let i=0;i<3;i++) g.box(x,0.12+i*0.15,z+0.27,0.57,0.035,0.027,cream);
      break;
    case 'umbrella':
      g.cylinder(x,1.26,z,0.052,2.52,plum);
      g.cylinder(x,2.40,z,0.91,0.17,color,edged);
      g.cylinder(x,2.54,z,0.42,0.14,cream);
      break;
    case 'board':
      g.box(x,0.91,z,0.32,1.82,0.12,color,edged).rotation.z=-0.14;
      g.box(x,0.91,z+0.068,0.067,1.66,0.012,cream).rotation.z=-0.14;
      break;
  }
}

export const districtProps = Object.fromEntries([
  'booth','cabinet','washer','telephone','cart','table','speaker','pinRack','busStop','tower','basket','gasPump','shelf','bench','car','crate','umbrella','board',
].map((type)=>[type,(g,x,z,color)=>propKit(g,x,z,type,color)]));

const blocks = [
  ['diner','Mercury Diner','counter','bea','spritz','golden',rose,[['booth',-3,-0.4],['table',-2,0.2],['stool',2.1,-0.6]]],
  ['bakery','Bayside Bakehouse','counter','theo','moka','day',peach,[['shelf',-3,-1.6],['cart',-1.5,-0.5],['crate',2.8,-0.6]]],
  ['grocer','Gardenia Grocer','counter','ramon','pip','day',mint,[['shelf',-3.6,-1.4],['shelf',2.9,-1.4],['crate',1.9,-0.35]]],
  ['laundry','Tidewash Laundromat','workroom','deena','moka','day',plum,[['washer',-3,-1.35],['washer',-2.15,-1.35],['washer',-1.3,-1.35],['bench',2.4,-0.8]]],
  ['arcade','Meteor Arcade','stage','eman','pip','night',blue,[['cabinet',-3.2,-0.95],['cabinet',-2.15,-0.95],['cabinet',2.6,-0.8]]],
  ['club','Blue Current Club','stage','june','moka','night',plum,[['speaker',-3.1,-0.6],['speaker',3.1,-0.6],['stool',1.9,0.18]]],
  ['radio','WAVE Radio Booth','workroom','qiao','pip','night',blue,[['speaker',-3.2,-1.2],['speaker',2.8,-1.2],['stool',1.9,-0.4]]],
  ['recordStore','Needle Drop Records','workroom','tobi','moka','golden',rose,[['shelf',-3.3,-1.5],['crate',-1.5,-0.4],['shelf',2.9,-1.7]]],
  ['lobby','Glasswing Hotel Lobby','workroom','sylvia','coral','golden',amber,[['bench',-2.8,-0.6],['planter',1.8,-0.2],['table',3,-0.7]]],
  ['bowling','Sunspoke Bowling Lanes','stage','drew','spritz','night',amber,[['pinRack',-2.6,-0.8],['pinRack',2.6,-0.8],['bench',-3.5,0.3]]],
  ['cinema','Mirage Cinema Entrance','workroom','ruth','moka','night',rose,[['telephone',-3,-1.8],['bench',2.5,-0.9],['lightBox',0,-3.17,3.7]]],
  ['studio','Kite Portrait Studio','workroom','zia','pip','day',mint,[['stool',-2,-0.5],['table',2.4,-0.7],['crate',-3.1,-1.3]]],
  ['busStop','Seabright Bus Stop','road','mo','spritz','day',blue,[['busStop',-2.8,-1.0],['telephone',2.5,-1.1],['car',3.9,-2.4]]],
  ['boulevard','Citrus Boulevard','road','nell','coral','day',peach,[['palm',-3.6,-2.1],['palm',3.7,-3.0],['cart',2.0,-0.6],['bench',-2.6,-0.4]]],
  ['causeway','Whitecap Causeway','road','marta','skiff','golden',mint,[['bollard',-3,-1.5],['bollard',2.1,-1.65],['car',-2.5,-2.6]]],
  ['station','Beacon Service Station','road','reed','spritz','night',rose,[['gasPump',-2.4,-1.1],['gasPump',-3.2,-1.1],['car',2.3,-2.4]]],
  ['breakwater','Breakwater Yard','yard','sal','dot','night',blue,[['crate',-2.7,-0.4],['crate',-2.0,-0.75],['reel',2.7,-0.8],['car',3.5,-2.2]]],
  ['pool','Seaglass Pool Deck','yard','lily','coral','day',mint,[['umbrella',-2.6,-0.8],['bench',-2.1,0.2],['stool',2.4,-0.6]]],
  ['lifeguard','Saltline Lifeguard Post','yard','noah','skiff','day',amber,[['tower',-2.7,-1.45],['board',2.45,-0.4],['crate',2.9,-0.85]]],
  ['pier','Cypress Fishing Pier','yard','fin','skiff','golden',peach,[['bollard',-2.9,-1.1],['bollard',2.9,-1.1],['reel',3.1,0.05],['bench',-2.8,-0.5]]],
  ['court','Osprey Beach Court','yard','remy','dot','golden',rose,[['basket',-2.7,-1.8],['bench',2.4,-0.95],['palm',3.8,-2.5]]],
  ['surfShop','Riptide Board Shop','workroom','kai','spritz','day',mint,[['board',-3.1,-0.9],['board',-2.6,-1.0],['board',2.8,-1.1],['crate',2.1,-0.6]]],
];

export function districtLocations({tiled,facade,doorway,props}){
  return Object.fromEntries(blocks.map(([key,name,type,actor,animal,preset,color,items],i)=>[key,{
    name,type,actor,animal,preset,mark:[0.38,0,0.78],
    camera:[i%2===0?2.65:-2.65,2.55,7.8],
    aim:[0,1.55,-0.8],
    build(g){
      tiled(g,15,15,type==='road'?asphalt:type==='stage'?0x755b81:type==='yard'?0xd6a989:0xe1b9a0);
      if(type==='road'){
        g.box(0,0.09,-3.8,15,0.22,3.8,cream,{outline:true,surface:'concrete'});
        for(const x of [-5,-2.4,0.2,2.8,5.4]) g.box(x,0.019,0.08,1.47,0.013,0.08,amber);
        for(const x of [-4.8,0,4.8]){
          g.box(x,2.08,-4.7,4.4,4.1,0.32,x===0?color:peach,{outline:true,surface:'stucco'});
          props.louvers(g,x,2.75,-4.49,2.7);
          if(key!=='causeway') doorway(g,x,-4.44,plum);
        }
      }else if(type==='yard'){
        g.box(0,-0.15,-8,22,0.18,9,key==='court'?mint:blue);
        for(const x of [-5,-2.5,0,2.5,5]){
          g.box(x,0.51,-3.5,0.14,1.03,0.17,color,edged);
        }
        g.box(0,0.91,-3.5,13,0.10,0.085,cream);
        if(key==='pool') g.box(-0.27,0.013,-2.2,6.3,0.03,1.91,0x539fab,edged);
        if(key==='court') for(const x of [-2,2]) g.box(x,0.012,-0.7,0.055,0.02,4.2,cream);
      }else{
        facade(g,-3.53,color,plum);
        doorway(g,3.9,-3.3,plum);
        props.lightBox(g,-0.5,3.56,-3.29,key==='cinema'?5.0:3.2);
        if(type==='counter'){
          g.box(-0.6,0.53,-1.24,4.0,1.06,0.71,color,edged);
          g.box(-0.6,1.075,-1.24,4.15,0.1,0.82,cream,edged);
        }else if(type==='stage'){
          g.box(-0.4,0.15,-1.6,4.8,0.30,1.8,plum,edged);
          for(const x of [-2.25,-1.25,-0.25,0.75,1.75]) g.box(x,2.20,-3.31,0.055,1.7,0.06,amber,lit);
        }else{
          props.louvers(g,-2.3,2.15,-3.3,1.5);
          props.louvers(g,0.3,2.15,-3.3,1.5);
        }
      }
      dressLocation(g,key,type,color);
      for(const [prop,x,z,extra] of items) {
        if(prop==='lightBox') props.lightBox(g,x,3.25,z,extra);
        else if(districtProps[prop]) districtProps[prop](g,x,z,color);
        else props[prop](g,x,z,extra);
      }
    },
  }]));
}

