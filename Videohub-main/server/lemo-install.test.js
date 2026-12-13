import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import test from 'node:test';
import {createLemoInstaller,lemoLibraryFolder,managedLemoRevision,validateLemoManifest} from './lemo-install.js';

const revision='439b98af08b04400f8fd8a8dd19cd773c0c96532';
const values={
  LICENSE:'Original licenses',
  'styleboard/catalog.json':'[{"slug":"caption-news","en":"Caption News","cat_en":"Documentary"}]',
  'styleboard/films_repo.json':'{"films":{"caption-news":{}}}',
  'plugin/skills/lemo-opuscar/SKILL.md':'# Skill',
  'styles/caption-news/STYLE.md':'# Original guide',
  'styles/caption-news/DEMO.md':'# Original demo',
};
const entry=(path,text)=>({path,bytes:Buffer.byteLength(text),sha256:createHash('sha256').update(text).digest('hex')});
const manifest={schema:1,revision,styles:1,files:Object.entries(values).map(([path,text])=>entry(path,text))};
const fetcher=async(url,options)=>{
  assert.equal(options.redirect,'error');
  const base='https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/'+revision+'/';
  assert.ok(url.startsWith(base));
  return new Response(values[url.slice(base.length)]);
};
async function fixture(t){
  const temp=await fs.realpath(os.tmpdir());
  const workspace=await fs.mkdtemp(path.join(temp,'vh-lemo-install-'));
  t.after(async()=>{
    if(path.dirname(workspace)===temp&&path.basename(workspace).startsWith('vh-lemo-install-'))await fs.rm(workspace,{recursive:true,force:true});
  });
  return workspace;
}
async function final(installer,workspace){
  for(let i=0;i<200;i++){
    const s=installer.status(workspace);
    if(s.state!=='downloading')return s;
    await delay(10);
  }
  throw Error('Alternative Styles fixture timed out');
}
test('Lemo manifest rejects scripts, path escapes and Windows case-folded duplicate files',()=>{
  for(const unsafe of ['styles/../../secret.md','styles/a/DEMO.js','con.md','styles/a/Foo.','C:/private.md','license']){
    assert.throws(()=>validateLemoManifest({...manifest,files:[...manifest.files,entry(unsafe,'bad')]}),/manifest/);
  }
});
test('Lemo install publishes the checked library atomically without Git or executing third-party scripts',async t=>{
  const workspace=await fixture(t);
  const installer=createLemoInstaller({fetcher,readManifest:async()=>manifest});
  assert.equal(installer.start(workspace).state,'downloading');
  assert.deepEqual(await final(installer,workspace),{state:'ready',downloaded:6,total:6});
  const folder=lemoLibraryFolder(workspace);
  assert.equal(await managedLemoRevision(folder),revision);
  assert.equal(await fs.readFile(path.join(folder,'styles/caption-news/STYLE.md'),'utf8'),'# Original guide');
});
test('Lemo install rejects altered content and keeps an existing user checkout untouched',async t=>{
  const workspace=await fixture(t),folder=lemoLibraryFolder(workspace);
  const installer=createLemoInstaller({fetcher:async()=>new Response('unexpected data'),readManifest:async()=>manifest});
  installer.start(workspace);
  assert.match((await final(installer,workspace)).error,/integrity/);
  await assert.rejects(fs.stat(folder),{code:'ENOENT'});
  await fs.mkdir(folder,{recursive:true});
  await fs.writeFile(path.join(folder,'keep.txt'),'Existing user checkout');
  installer.start(workspace);
  assert.match((await final(installer,workspace)).error,/already exists/);
  assert.equal(await fs.readFile(path.join(folder,'keep.txt'),'utf8'),'Existing user checkout');
});
