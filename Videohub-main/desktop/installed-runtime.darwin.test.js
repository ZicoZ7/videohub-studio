import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { installedRuntime } from './installed-runtime.js';

const resources=path.resolve('test-mac','VideoHub Studio.app','Contents','Resources');
const state=path.resolve('test-mac','user-state');
const node=path.join(resources,'runtime','node','node');
const whisper=path.join(resources,'runtime','whisper','whisper-cli');

test('Darwin uses the native bundled binaries, recognizes Homebrew and writes model state outside the app',()=>{
 const rt=installedRuntime(resources,state,{PATH:'/runner/bin',VIDEOHUB_MEDIA_SETUP:'windows',VIDEOHUB_LEGACY_WORKSPACE:'old'},f=>f===whisper,'darwin');
 assert.equal(rt.node,node);
 assert.equal(rt.hubDir,path.join(resources,'studio','Videohub-main'));
 assert.equal(rt.env.WHISPER_CLI,whisper);
 assert.equal(rt.env.VIDEOHUB_DATA_DIR,path.join(state,'hub'));
 assert.equal(rt.env.VIDEOHUB_WHISPER_CACHE,path.join(state,'hub','models'));
 assert.equal(rt.env.VIDEOHUB_MEDIA_SETUP,undefined);
 assert.equal(rt.env.VIDEOHUB_LEGACY_WORKSPACE,undefined);
 assert.ok(rt.env.PATH.includes('/opt/homebrew/bin'));
 assert.ok(rt.env.PATH.includes('/usr/local/bin'));
 assert.deepEqual(rt.required,[node]);
});

test('Darwin can open without Whisper or external tools and respects explicit overrides',()=>{
 const fallback=installedRuntime(resources,state,{},()=>false,'darwin');
 assert.equal(fallback.env.WHISPER_CLI,undefined);
 assert.deepEqual(fallback.required,[node]);
 const data=path.resolve('isolated-state');
 const rt=installedRuntime(resources,state,{WHISPER_CLI:'/other/whisper-cli',VIDEOHUB_DATA_DIR:data,VIDEOHUB_PORT:'45012'},()=>true,'darwin');
 assert.equal(rt.env.WHISPER_CLI,'/other/whisper-cli');
 assert.equal(rt.env.VIDEOHUB_PORT,'45012');
 assert.equal(rt.env.VIDEOHUB_WHISPER_CACHE,path.join(data,'models'));
});
