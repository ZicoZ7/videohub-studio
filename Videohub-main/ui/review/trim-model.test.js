import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyEdit,splitAt,removeInterval,restoreInterval,segments,editDuration,keptTimes,outputToSource,sourceToOutput,normalizeEdit} from './trim-model.js';
test('split at 4 and 7, delete middle, then remove last four seconds',()=>{
 let e=emptyEdit(24,12);e=splitAt(splitAt(e,96),168);
 assert.deepEqual(segments(e).map(s=>[s.a,s.b]),[[0,96],[96,168],[168,288]]);
 e=removeInterval(e,96,168);e=removeInterval(e,192,288);
 assert.deepEqual(keptTimes(e),[[0,4],[7,8]]);
 assert.equal(editDuration(e),5);assert.equal(outputToSource(e,4.5),7.5);assert.equal(sourceToOutput(e,7.5),4.5);
 const restored=restoreInterval(e,96,168);assert.deepEqual(keptTimes(restored),[[0,8]]);
 assert.equal(editDuration(restored),8);
});
test('merge adjacent removals, restore part and reject deleting everything',()=>{
 const e=emptyEdit(30,10);let x=removeInterval(removeInterval(e,60,90),90,150);
 assert.deepEqual(x.removed,[[60,150]]);
 x=restoreInterval(x,90,120);assert.deepEqual(x.removed,[[60,90],[120,150]]);
 assert.throws(()=>removeInterval(e,0,300),/Keep at least/);assert.throws(()=>normalizeEdit({...e,removed:[[0,301]]}),/outside/);
});
test('last fractional audio tail is retained when final video segment stays',()=>{
 const e=emptyEdit(24,153.668);assert.equal(editDuration(e),153.668);assert.equal(e.frames,3688);
 const x=removeInterval(e,0,24);assert.equal(editDuration(x),152.668);
});

import {sourceTranscriptForCuts} from './captions.js';
test('ripple caption phrases do not carry deleted words across a cut',()=>{
 const e=removeInterval(emptyEdit(24,10),24*4,24*7);
 const tr=sourceTranscriptForCuts(e,[[3.4,3.9,'keep'],[4.1,4.5,'REMOVE'],[6.7,6.9,'DELETE'],[7.1,7.5,'final']],[]);
 assert.deepEqual(tr.words.map(x=>x[2]),['keep','final']);
 assert.equal(tr.cues.some(x=>/REMOVE|DELETE/.test(x[2])),false);
 assert.ok(tr.cues.every(x=>x[1]<=4||x[0]>=7));
});
