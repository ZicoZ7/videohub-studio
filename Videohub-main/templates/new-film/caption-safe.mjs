
/**
 * Layout reserve for VideoHub CC. Film art/picture may fill the whole canvas;
 * non-caption text and graphics must settle AND travel above the reserve.
 * Keep the reserve even when the viewer has CC toggled off.
 */
export const CAPTION_SAFE_TOP_RATIO = .69;
export function captionSafeTop(height) {
  if (!(Number.isFinite(height) && height > 0)) throw new RangeError('Invalid film height');
  return Math.floor(height * CAPTION_SAFE_TOP_RATIO);
}
export function placeAboveCaptions({x,y,w,h},frameW,frameH,{padding=12,travelBelow=0}={}) {
  if (![x,y,w,h,frameW,padding,travelBelow].every(Number.isFinite) || w<=0 || h<=0 || padding<0 || travelBelow<0) throw new RangeError('Invalid graphic bounds');
  const max=captionSafeTop(frameH)-padding-travelBelow;
  if (h>max-padding || w>frameW-padding*2) return null; // Reflow, scale or omit; never chop content.
  return {x:Math.max(padding,Math.min(frameW-padding-w,x)),y:Math.max(padding,Math.min(max-h,y)),w,h};
}
export function graphicClearsCaptions({y,h},frameH,{padding=12,travelBelow=0}={}) {
  return Number.isFinite(y)&&Number.isFinite(h)&&y>=0&&h>=0&&y+h+padding+travelBelow<=captionSafeTop(frameH);
}
