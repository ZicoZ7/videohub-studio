import {INK, VIEWBOX, poses, moods, outfitNames, bodyTypes, heightOptions} from '../vice-city/cast.mjs';
import {drawPerson, drawAnimal, originalCast, originalAnimals} from './art.mjs';
import {animalFromSpec} from '../vice-city/animals.mjs';

export {poses, moods, outfitNames, bodyTypes, heightOptions};
export {outfitColors} from './wardrobe.mjs';

const faceProfiles = {
  sharp:{nose:'bridge',eyeSpacing:2,eyeHeight:.4,eyeWidth:6},
  soft:{nose:'button',eyeSpacing:2,eyeHeight:2,mark:'dimple'},
  weathered:{nose:'hooked',eyeHeight:.2,mark:'mature',glasses:'square'},
  sturdy:{nose:'broad',eyeHeight:1.1,eyeWidth:8,mark:'stubble'},
  warm:{nose:'button',eyeWidth:8,eyeHeight:1.7,mark:'freckles'},
  striking:{nose:'straight',eyeSpacing:3,eyeWidth:6,glasses:'catEye'},
  close:{nose:'deep',eyeSpacing:-2,eyeHeight:1.1,eyeWidth:6},
  bearded:{nose:'broad',eyeWidth:8,eyeSpacing:1,beard:'beard'},
  moustache:{nose:'hooked',eyeSpacing:1,beard:'moustache',mark:'mature'},
  studious:{nose:'straight',eyeHeight:.7,glasses:'square'},
  gentle:{nose:'button',eyeWidth:6,eyeHeight:2,glasses:true},
  wiry:{nose:'deep',eyeSpacing:1,eyeWidth:6,beard:'goatee'},
  stern:{nose:'bridge',eyeWidth:8,eyeHeight:.4,mark:'scar'},
};

const supporting = [
  ['ada','Ada Finch','Librarian','narrow','swept','weathered','cardigan','#756383','#d0b792','lean','tall','#777267'],
  ['omar','Omar Bell','Neighbor','pear','shaved','moustache','aloha','#637861','#d7b47d','stocky','short','#443830'],
  ['bea','Bea Sloane','Bookshop owner','soft','braid','gentle','apron','#a05f55','#e1c799','medium','average','#764f42'],
  ['noel','Noel Tran','Barista','chin','fringe','sharp','apron','#617882','#b9c5a2','lean','average','#383e42'],
  ['mara','Mara Holt','Personal trainer','angular','pony','stern','sports','#bf6458','#e9cfad','muscular','tall','#5b4d3d'],
  ['jules','Jules Ash','Roommate','round','curls','warm','bowling','#70648a','#d6af69','fuller','short','#815c44'],
  ['cal','Cal Nash','Delivery rider','broad','flat','close','windbreaker','#586d83','#db985a','stocky','average','#493b34'],
  ['devon','Devon Lin','Night-shift nurse','oval','part','studious','uniform','#688d82','#e0cabb','lean','tall','#303239'],
  ['gail','Gail Cobb','Office manager','square','waves','striking','blazer','#7d4a61','#dec6a2','fuller','average','#46383a'],
  ['kit','Kit Lowell','College tutor','long','fringe','gentle','denim','#7791a6','#cbb18d','lean','short','#725348'],
  ['imani','Imani Shaw','Lab partner','heart','braid','sharp','vest','#6b657d','#d5b377','medium','tall','#41362f'],
  ['bram','Bram Cole','Building caretaker','broad','bald','bearded','coverall','#727c65','#c9ba86','stocky','tall','#655f54'],
  ['val','Val Soto','Bus driver','pear','flat','sturdy','uniform','#516683','#bf9063','fuller','average','#6f5950'],
  ['nisha','Nisha Roy','Designer','narrow','scarf','striking','longcoat','#a1694a','#e4c3a0','lean','tall','#34615e'],
  ['faye','Faye Cross','Freelancer','chin','waves','soft','evening','#8d5d72','#d6a796','medium','short','#7c513d'],
  ['hugo','Hugo King','Shift lead','angular','shaved','wiry','biker','#655d60','#c59567','muscular','average','#463d34'],
  ['mei','Mei Fox','Intern','heart','pony','warm','cardigan','#94775e','#e2c7ad','lean','short','#3c3239'],
  ['dex','Dex Boyd','Mechanic','square','swept','sturdy','coverall','#526c72','#bd9f6a','muscular','average','#76563d'],
  ['june','June Frost','Florist','soft','bun','gentle','dress','#988d60','#d9ac8b','fuller','short','#916152'],
  ['art','Art Cain','Retired teacher','long','temples','moustache','vest','#857457','#d6c5ac','lean','tall','#777371'],
  ['lane','Lane Torres','Grad student','narrow','shaved','close','track','#5d7d78','#d6aa74','lean','average','#483930'],
  ['nell','Nell Ho','Museum attendant','angular','bob','striking','evening','#69617d','#d8a7a1','medium','tall','#323139'],
  ['vince','Vince Marsh','Gym regular','broad','curls','bearded','sports','#79604f','#d5bd7d','muscular','tall','#593e33'],
  ['ella','Ella Lin','Front desk clerk','oval','pony','studious','blazer','#536f74','#e4c6a8','medium','short','#312c31'],
  ['avi','Avi West','Cook','square','scarf','wiry','apron','#9a6951','#d6bf8b','stocky','average','#9b7c68'],
  ['hollis','Hollis Wynn','Baker','round','bun','soft','overalls','#7e6773','#dac8a2','fuller','average','#70503a'],
  ['cass','Cass Rook','Book club host','chin','swept','stern','longcoat','#6c5766','#c3a581','lean','tall','#544954'],
  ['tariq','Tariq Moss','Electrician','broad','crop','bearded','coverall','#79734f','#db9d65','stocky','short','#463c32'],
  ['pep','Pep Rye','Grocery clerk','pear','fringe','gentle','apron','#71845c','#e0c0a4','stocky','short','#8a5942'],
  ['mina','Mina Sol','Shift worker','oval','scarf','sharp','uniform','#66718d','#cfab77','medium','tall','#7a533f'],
  ['arden','Arden Bell','Busker','angular','waves','wiry','denim','#69808c','#c6ad7a','lean','tall','#8a6c50'],
  ['leo','Leo Chan','Bike courier','chin','shaved','close','biker','#6b5760','#ca8f6f','muscular','average','#3b3940'],
  ['lena','Lena Baird','Photographer','heart','waves','striking','longcoat','#8e6957','#d9b982','lean','short','#866043'],
  ['samir','Samir Wade','Accountant','long','part','studious','vest','#597382','#d6ae74','medium','tall','#4b3d43'],
  ['joy','Joy Pike','Counselor','soft','curls','gentle','cardigan','#8b6d83','#d9bf98','fuller','tall','#83746b'],
  ['rory','Rory Vale',"Micah's sibling",'angular','swept','sharp','track','#605a77','#db9d6d','lean','average','#453640'],
  ['wren','Wren Vale',"Micah's cousin",'pear','waves','warm','overalls','#7b844f','#dac491','stocky','short','#634936'],
  ['gabe','Gabe Brook','Running partner','broad','flat','sturdy','track','#546c85','#d5a16b','muscular','tall','#4e4038'],
  ['anya','Anya Hill','Team captain','heart','braid','stern','sports','#8b5968','#e4b17b','muscular','average','#413539'],
  ['alba','Alba Reese',"Tess's roommate",'soft','fringe','soft','aloha','#898455','#dfa68e','medium','short','#83574b'],
  ['skye','Skye Moon','Student','narrow','bob','close','dress','#657e77','#cba9ad','lean','short','#5c4f68'],
  ['milo','Milo Berg','New hire','round','curls','warm','bowling','#936b55','#d8bf83','fuller','average','#7b5e4b'],
  ['sana','Sana Noor','Project lead','oval','scarf','studious','blazer','#716885','#e3c09c','medium','tall','#56577a'],
  ['gris','Gris Rowe','Security attendant','square','bald','stern','uniform','#676874','#c5a677','stocky','tall','#777273'],
  ['benji','Benji Stone','Building porter','pear','crop','moustache','overalls','#7b735a','#d2a989','fuller','short','#774f36'],
  ['opal','Opal Page','Copy editor','chin','bun','weathered','evening','#95647c','#debd9d','lean','average','#8c7770'],
];
const roleProps = {ada:'ledger',bea:'ledger',cal:'parcel',bram:'keys',dex:'wrench',june:'flowers',lena:'camera',tariq:'meter',gris:'radio'};
const supportingCast = Object.fromEntries(supporting.map(([id,name,role,head,hair,features,outfit,primary,secondary,bodyType,height,trim]) => [
  id,{name,role,head,hair,outfit,top:primary,primary,secondary,trim,trousers:'#56565c',bodyType,height,prop:roleProps[id],...faceProfiles[features]},
]));

export const cast = {
  ...Object.fromEntries(Object.entries(originalCast).map(([id,spec],i)=>[
    id,{...spec,signature:id,outfit:['windbreaker','cardigan','cardigan','vest','blazer','blazer'][i],shoes:['trainer','boot','flat','trainer','lace','lace'][i],primary:spec.top,secondary:spec.trim},
  ])),
  ...supportingCast,
};

export const relationships = [
  {from: 'micah', to: 'leon', kind: 'bestFriend'},
  {from: 'micah', to: 'rina', kind: 'partner'},
  {from: 'micah', to: 'tess', kind: 'friend'},
  {from: 'micah', to: 'priya', kind: 'coworker'},
  {from: 'ellis', to: 'micah', kind: 'supervises'},
  {from: 'micah', to: 'moss', kind: 'guardian'},
  {from: 'rina', to: 'staple', kind: 'guardian'},
];

export const animals = {
  moss:{name:'Moss',species:'Dog',body:'dog',coat:'#bc9365',marks:'#7b5c44',size:0.43},
  staple:{name:'Staple',species:'Cat',body:'cat',coat:'#8f929b',marks:'#616773',size:0.36},
  parcel:{name:'Parcel',species:'Pigeon',body:'bird',coat:'#8e9b9f',marks:'#687778',size:0.23},
  static:{name:'Static',species:'Parakeet',body:'bird',coat:'#a2b16e',marks:'#68825b',size:0.19},
  pebble:{name:'Pebble',species:'Iguana',body:'iguana',coat:'#85936b',marks:'#a6ae77',size:0.23},
  chalk:{name:'Chalk',species:'Pelican',body:'pelican',coat:'#b0b1ae',marks:'#a49778',size:0.69},
};


const moodExpressions = {
  happy:'relieved',angry:'irritated',scared:'worried',shocked:'surprised',laugh:'amused',
};

export function personOptions(options = {}) {
  const {mood,expression, mouth, stride, ...rest} = options;
  return {...rest,expression:moodExpressions[mood] ?? mood ?? expression,
    mouth:['talk','flatTalk','tenseTalk'].includes(mouth)?'open':mouth,
    phase:stride ?? options.phase};
}


function svgContext() {
  const parts = [];
  const groups = [];
  const transform = value => {parts.push('<g transform="'+value+'">'); groups[groups.length-1]++;};
  const shape = (attributes, fill, stroke, width) => `${attributes} fill="${fill ?? 'none'}" stroke="${stroke ?? 'none'}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return {
    save(){groups.push(0);},
    restore(){parts.push('</g>'.repeat(groups.pop()));},
    translate(x,y){transform('translate('+x+' '+y+')');},
    rotate(radians){transform('rotate('+(radians*180/Math.PI)+')');},
    scale(x,y){transform('scale('+x+' '+y+')');},
    path(d,fill,stroke='#24221f',width=2.3){parts.push(shape('<path d="'+d+'"',fill,stroke,width));},
    oval(x,y,rx,ry,fill,stroke='#24221f',width=2.3){parts.push(shape(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`,fill,stroke,width));},
    held(markup,x,y){parts.push(`<g transform="translate(${x} ${y}) scale(1.4)" stroke="#24221f" stroke-width="1.7">${markup}</g>`);},
    markup(){return parts.join('');},
  };
}

export function characterSvg(id, options, heightMultiplier = 1) {
  if (!Object.hasOwn(cast,id)) throw new Error('Unknown Wojak character: ' + id);
  const ctx = svgContext();
  drawPerson(ctx,cast[id],{...personOptions(options),y:0,drawHeldProp:ctx.held},0,heightMultiplier);
  const top = Math.ceil(320 * heightMultiplier);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-170 ${-top} 340 ${top+40}">${ctx.markup()}</svg>`;
}

export function animalSvg(id, options) {
  if (!Object.hasOwn(animals,id)) throw new Error('Unknown Wojak animal: ' + id);
  if (Object.hasOwn(originalAnimals,id)) {
    const ctx = svgContext();
    drawAnimal(ctx,originalAnimals[id],{...options,id,y:0},0);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-62 -70 124 87">${ctx.markup()}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">${animalFromSpec(animals[id],options).replaceAll(INK,'#24221f')}</svg>`;
}
