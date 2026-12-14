import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { installedRuntime, assertInstalledRuntime } from './installed-runtime.js';

const resources=path.resolve('package','resources'), state=path.resolve('profile'), hub=path.join(state,'hub');
const node=path.join(resources,'runtime','node','node');
const whisper=path.join(resources,'runtime','whisper','whisper-cli');
test('Ubuntu uses bundled media runtime and puts mutable model files outside installation',()=>{
  const files=f=>[node,whisper].includes(f);
  const r=installedRuntime(resources,state,{PATH:'/usr/bin',VIDEOHUB_MEDIA_SETUP:'member'},files,'linux');
  assert.deepEqual(r.required,[node,whisper]);
  assert.equal(r.env.WHISPER_CLI,whisper);
  assert.equal(r.env.VIDEOHUB_WHISPER_CACHE,path.join(hub,'models'));
  assert.equal(r.env.VIDEOHUB_DATA_DIR,hub);
  assert.equal(r.env.VIDEOHUB_MEDIA_SETUP,undefined);
  assert.equal(r.env.VIDEOHUB_SHARED_RELEASE,'1');
  assert.doesNotThrow(()=>assertInstalledRuntime(r,files));
  assert.throws(()=>assertInstalledRuntime(r,f=>f===node),/missing whisper-cli/);
});
test('Ubuntu preserves an explicit tool override and data folder',()=>{
  const r=installedRuntime(resources,state,{WHISPER_CLI:'/usr/bin/whisper-cli',VIDEOHUB_DATA_DIR:'/custom/data',VIDEOHUB_PORT:'8899'},()=>true,'linux');
  assert.equal(r.env.WHISPER_CLI,'/usr/bin/whisper-cli');
  assert.equal(r.env.VIDEOHUB_PORT,'8899');
  assert.equal(r.env.VIDEOHUB_WHISPER_CACHE,path.join('/custom/data','models'));
});
