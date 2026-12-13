import {animals,cast,personOptions} from '../wojak/cast.mjs';
import {createCharacterRenderer} from './volume.mjs';
import {gaitRates} from './gait.mjs';

export {animals, cast, outfitColors} from '../wojak/cast.mjs';

export const heightMultiplier = 1.45;
export const cycleRate=pose=>gaitRates[pose];

let renderer;

export function prepareCast() {
  renderer??=createCharacterRenderer(64);
}

export function paintCharacter(canvas, id, options) {
  prepareCast();
  const preview=options.thumbnail?160:960;
  if (canvas.width!==preview||canvas.height!==preview) {
    canvas.width=preview;
    canvas.height=preview;
  }
  const ctx=canvas.getContext('2d');
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,preview,preview);
  renderer.paint(ctx,cast[id]??animals[id],personOptions({...options,fit:preview}),heightMultiplier,1);
}
