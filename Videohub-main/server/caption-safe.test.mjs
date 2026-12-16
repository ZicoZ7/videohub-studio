import test from 'node:test';
import assert from 'node:assert/strict';
import {captionSafeTop,placeAboveCaptions,graphicClearsCaptions} from '../templates/new-film/caption-safe.mjs';
test('portrait cards reserve space for entrance travel and stroke',()=>{
 const fit=placeAboveCaptions({x:190,y:985,w:387,h:116},720,1280,{padding:15,travelBelow:22});
 assert.equal(captionSafeTop(1280),883);
 assert.equal(fit.y,730);
 assert.equal(graphicClearsCaptions(fit,1280,{padding:15,travelBelow:22}),true);
});
test('same contract works on landscape and the whole graphic must fit',()=>{
 assert.equal(captionSafeTop(1080),745);
 assert.equal(placeAboveCaptions({x:0,y:800,w:130,h:744},1920,1080),null);
 assert.equal(graphicClearsCaptions({y:705,h:31},1080),false);
});
test('keeps a safe placement and does not move text along with CC',()=>{
 const r={x:50,y:480,w:270,h:84};
 assert.deepEqual(placeAboveCaptions(r,720,1280),r);
 assert.throws(()=>captionSafeTop(0),RangeError);
});
