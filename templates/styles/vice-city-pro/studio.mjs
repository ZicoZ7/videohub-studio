import {animals,cast,personOptions} from './cast.mjs';
import {createCharacterRenderer} from './volume.mjs';
import {gaitRates} from '../wojak-pro/gait.mjs';

export {animals,cast,outfitColors} from './cast.mjs';
export const heightMultiplier=1.45;
export const cycleRate=pose=>gaitRates[pose];
let renderer;

export function prepareCast(){ renderer??=createCharacterRenderer(26); }

export function withWardrobe(spec, options){
  const outfit=options.parts?.outfit||(options.wardrobe==='gym'?'sports':options.wardrobe==='home'?'cardigan':spec.outfit);
  const colors=spec.species?[]:palette(spec,outfit);
  return personOptions({...options,parts:{outfit,primary:colors[0],secondary:colors[1],...options.parts}});
}
import {outfitColors as palette} from './cast.mjs';

export function paintCharacter(canvas,id,options){
  prepareCast();
  const preview=options.thumbnail?160:960;
  if(canvas.width!==preview||canvas.height!==preview) canvas.width=canvas.height=preview;
  const ctx=canvas.getContext('2d');
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,preview,preview);
  const spec=cast[id]??animals[id];
  renderer.paint(ctx,spec,withWardrobe(spec,{...options,fit:preview}),heightMultiplier,1);
}

