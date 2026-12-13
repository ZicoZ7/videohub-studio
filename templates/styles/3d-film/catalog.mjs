import {movement} from './shared-performance.mjs';
import {faceExpressions} from './face.mjs';
import {wardrobeOptions} from './dress.mjs';
import {stagedActions} from './actions.mjs';
const roleWardrobe=(label,id)=>[[label,id],...wardrobeOptions.filter(([,outfit])=>outfit!==id)];
export const leadActor='dev';
export const cast = {
  dev: {name:'Dev', role:'Signal operator', partner:'taylor', bestFriend:'jordan', file:'sam', tall:1.80, outfits:wardrobeOptions, sportShoes:true},
  nora: {name:'Nora', role:'Field technician', file:'maya', tall:1.64, outfits:wardrobeOptions},
  ines: {name:'Ines', role:'Survey office lead', file:'harper', tall:1.72, outfits:wardrobeOptions},
  rivas: {name:'Officer Rivas',role:'Patrol officer',file:'harper',tall:1.69,bodyType:'stocky',outfits:[wardrobeOptions[4],...wardrobeOptions.filter((_,i)=>i!==4)]},
  ellis: {name:'Ellis',role:'Courier',file:'sam',tall:1.86,bodyType:'lean',outfits:[wardrobeOptions[2],...wardrobeOptions.filter((_,i)=>i!==2)]},
  maren: {name:'Maren',role:'Kitchen lead',file:'maya',tall:1.58,bodyType:'fuller',outfits:[wardrobeOptions[5],...wardrobeOptions.filter((_,i)=>i!==5)]},
  casey:{name:'Casey',role:'Site supervisor',file:'harper',tall:1.76,bodyType:'muscular',outfits:roleWardrobe('Reflective field vest','vest')},
  remy:{name:'Remy',role:'Visitor',file:'maya',tall:1.68,bodyType:'lean',outfits:roleWardrobe('Travel knit','visitor')},
  chen:{name:'Dr. Chen',role:'Physician',file:'sam',tall:1.75,bodyType:'medium',outfits:roleWardrobe('Clinical scrubs','clinical')},
  rowan:{name:'Rowan',role:'Firefighter',file:'harper',tall:1.85,bodyType:'muscular',outfits:roleWardrobe('Turnout gear and helmet','turnout')},
  avery:{name:'Avery',role:'Custodian',file:'sam',tall:1.70,bodyType:'stocky',outfits:roleWardrobe('Service uniform','service')},
  quinn: {name:'Quinn', role:'Site supervisor', file:'quinn', tall:1.71, posed:true, animatedRole:'casey', outfits:[['Field jacket and jeans']]},
  taylor: {name:'Taylor', role:'Dev’s partner', partner:'dev', file:'taylor', posed:true, faceForward:true, tall:1.69,
    outfits:[['Original forest tee and charcoal trousers']]},
  jordan: {name:'Jordan', role:'Physician and Dev’s best friend', bestFriend:'dev', file:'sam', hairModel:'afro01', tall:1.85, bodyType:'lean', sportShoes:true,
    outfits:[['Blue pullover, slate trousers and sport sneakers','jordanCasual'],['Clinic coat and scrubs','clinic'],...wardrobeOptions.filter(([,id])=>id!=='original')]},
  drew: {name:'Drew',role:'Police officer',file:'drew',tall:1.81,posed:true,animatedRole:'rivas',outfits:[['Navy duty uniform']]},
  finley: {name:'Finley',role:'Firefighter',file:'finley',tall:1.89,posed:true,animatedRole:'rowan',outfits:[['Turnout gear and helmet']]},
  owen: {name:'Owen',role:'Delivery courier',file:'owen',tall:1.785,posed:true,animatedRole:'ellis',outfits:[['Delivery workwear']]},
  morgan: {name:'Morgan',role:'Custodian',file:'morgan',tall:1.722,posed:true,animatedRole:'avery',outfits:[['Service uniform']]},
};

export const actions = {
  stand:{label:'Stand', sample:0, seconds:6}, walk:{label:'Walk', sample:.34, seconds:1.08}, run:{label:'Run', sample:.08, seconds:.62},
  ...Object.fromEntries(['point','shrug','surprised',...Object.keys(movement)].map(key=>[key,{
    label:key[0].toUpperCase()+key.slice(1),sample:.74,seconds:1.65,
  }])),
  brisk:{label:'Brisk walk', sample:.42, seconds:.91}, balance:{label:'Careful walk', sample:.83, seconds:1.34},
  jog:{label:'Jog', sample:.44, seconds:.71},
  carry:{label:'Carry with prop', sample:.34, seconds:1.18}, sit:{label:'Sit and stand', sample:2.2, seconds:6},
  turn:{label:'Turn', sample:1.1, seconds:1.6}, inspect:{label:'Inspect', sample:.9, seconds:1.6}, react:{label:'React', sample:.68, seconds:1.5},
  ...Object.fromEntries(Object.entries(stagedActions).map(([id,{label,sample,seconds}])=>[id,{label,sample,seconds}])),
};

export const expressions = Object.fromEntries(Object.keys(faceExpressions).map(key=>[key,key[0].toUpperCase()+key.slice(1)]));
export const headLooks = {forward:'Forward', left:'Left', right:'Right', down:'Down', up:'Up'};
