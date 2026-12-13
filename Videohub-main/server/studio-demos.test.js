import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import test from 'node:test';
import {demoAsset,demoFolder,setupStudioDemos} from './studio-demos.js';

test('bundled demo is read-only, separate from the project index, and narrowly served',()=>{
  const scratch=fileURLToPath(new URL('../.test-tmp/',import.meta.url));
  mkdirSync(scratch,{recursive:true});
  const repo=mkdtempSync(path.join(scratch,'studio-demos-'));
  const root=demoFolder(repo,'3d-film');
  const live=path.join(root,'live');
  mkdirSync(path.join(live,'film3d'),{recursive:true});
  for(const f of ['index.html','scene.js','film3d/person.json','film3d/private.mp4','not-allowed.js'])writeFileSync(path.join(live,f),'test');
  writeFileSync(path.join(root,'shots.json'),JSON.stringify([{name:'Study desk',t0:0,t1:4}]));
  assert.equal(demoFolder(repo,'../wojak'),null);
  assert.equal(demoAsset(root,'film3d/person.json').type,'application/json');
  for(const f of ['not-allowed.js','../shots.json','film3d/%2e%2e/scene.js','film3d/%5Cperson.json','film3d/private.mp4']){
    assert.equal(demoAsset(root,f),null,f);
  }
  const routes=[];
  setupStudioDemos((method,pattern,handler)=>routes.push({method,pattern,handler}),repo);
  assert.ok(routes.every(r=>r.method==='GET'));
  const preview=routes[0].handler(null,null,{style:'3d-film'});
  assert.equal(preview.url,'/studio-demo/3d-film/index.html');
  assert.deepEqual(preview.scenes,[{name:'Study desk',t0:0,t1:4}]);
  assert.throws(()=>routes[0].handler(null,null,{style:'basic'}),{code:404});
});
