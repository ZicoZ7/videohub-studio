import {cast as original} from '../vice-city/cast.mjs';
export {animals} from '../vice-city/animals.mjs';
export {personOptions} from '../wojak/cast.mjs';
import {outfitColors as basePalette} from '../wojak/wardrobe.mjs';

const hair = {wave:'waves',fade:'fade',wrap:'wrap',part:'part',braid:'braid',bob:'bob',puff:'puff'};
const signatures = {
  ines:{eyeWidth:8.0,eyeSpacing:1.2,nose:'bridge',bodyType:'lean',height:'average',liner:true},
  dev:{eyeWidth:5.8,nose:'broad',mark:'freckles',bodyType:'muscular',height:'tall'},
  luz:{eyeWidth:6.3,eyeSpacing:1.8,nose:'button',glasses:true,bodyType:'fuller',height:'short'},
  eli:{eyeWidth:7.5,eyeSpacing:-.8,nose:'straight',bodyType:'lean',height:'tall'},
};
export const cast = Object.freeze(Object.fromEntries(Object.entries(original).map(([id,spec])=>[id,Object.freeze({
  ...spec, hair:hair[spec.hair], trim:spec.hairColor, eyeWidth:spec.eyes==='almond'?7.8:6.4,
  nose:({heart:'button',square:'broad',pear:'hooked',long:'straight'})[spec.head],
  liner:spec.eyes==='almond', glasses:spec.detail==='roundFrames',
  mark:spec.detail==='freckles'?'freckles':undefined,
  ...(signatures[id] ?? {}),
})])));

const coast = {
  blazer:['#dc718b','#f4d8a9'], coverall:['#38657c','#fac55a'], overalls:['#52a790','#f09260'],
  windbreaker:['#8079b3','#a9d3cf'], dress:['#de8d89','#f9d99b'], sports:['#5b9eaa','#ffcca0'],
  aloha:['#75ba9f','#f4ba95'], denim:['#637daa','#c1d1e4'], evening:['#6e477d','#e794a7'],
  track:['#645d98','#f1aa85'], bowling:['#cf7884','#f7deac'], cardigan:['#7bb0a1','#f5dcb6'],
};
export function outfitColors(spec,outfit) {
  return outfit===spec.outfit?[spec.primary,spec.secondary]:coast[outfit]??basePalette(spec,outfit);
}

