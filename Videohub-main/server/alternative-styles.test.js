import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {bundledAlternativeStyles,setupAlternativeStyles} from './alternative-styles.js';

const revision='439b98af08b04400f8fd8a8dd19cd773c0c96532';
const style={slug:'caption-news',en:'Caption News',cat_en:'Edit & Documentary',film:'The Bee Ledger'};
async function scratch(t){
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'vh-local-style-test-'));
  const files=[];
  const put=async(relative,text)=>{
    const f=path.join(root,relative);
    await fs.mkdir(path.dirname(f),{recursive:true});
    await fs.writeFile(f,text);
    files.push(f);
  };
  t.after(async()=>{
    const doors=new Set();
    for(const f of files){
      await fs.unlink(f).catch(err=>{if(err.code!=='ENOENT') throw err;});
      for(let cursor=path.dirname(f);cursor!==root;cursor=path.dirname(cursor)) doors.add(cursor);
    }
    for(const d of [...doors].sort((a,b)=>b.length-a.length)) await fs.rmdir(d);
    await fs.rmdir(root);
  });
  return {root,put};
}

test('packaged library uses inline resources; Web content receives no filesystem or publisher URLs',async t=>{
  const {root,put}=await scratch(t);
  await put('styleboard/catalog.json',JSON.stringify([style]));
  await put('styleboard/films_repo.json',JSON.stringify({films:{'caption-news':{}}}));
  await put('revision.txt',revision);
  const catalog=JSON.parse(JSON.stringify(await bundledAlternativeStyles({library:root})));
  assert.equal(catalog.localGuides,true);
  assert.equal(catalog.revision,revision);
  assert.match(catalog.attribution,/Lemomo/);
  assert.deepEqual(catalog.entries,[{id:'caption-news',name:'Caption News',category:'Edit & Documentary',film:'The Bee Ledger',
    poster:'/api/studio/alternative-styles/caption-news/poster',video:'/api/studio/alternative-styles/caption-news/video'}]);
  assert.equal(catalog.library,undefined);
  assert.doesNotMatch(JSON.stringify(catalog),/https?:\/\//);
});

test('fresh workspace loads the package guide, notes, and skill without Git, and saves the chosen style',async t=>{
  const workspace=await scratch(t), library=await scratch(t);
  await library.put('styleboard/catalog.json',JSON.stringify([style]));
  await library.put('styleboard/films_repo.json',JSON.stringify({films:{'caption-news':{}}}));
  await library.put('revision.txt',revision);
  await library.put('styles/caption-news/STYLE.md','# Direction');
  await library.put('styles/caption-news/DEMO.md','# Demo production');
  await library.put('plugin/skills/lemo-opuscar/SKILL.md','# Direct it');
  await workspace.put('alternative-style.json','{}');
  const routes={};
  setupAlternativeStyles((method,url,route)=>{routes[method+' '+url]=route;},{
    workspace:()=>workspace.root,bundle:library.root,eligible:async()=>({path:workspace.root}),readBody:async()=>({style:'caption-news'}),
  });
  const catalog=await routes['GET /api/studio/alternative-styles']();
  assert.equal(catalog.localGuides,true);
  const getGuide=routes['GET /api/studio/alternative-styles/:slug/guide'];
  assert.deepEqual(await getGuide(null,null,{slug:style.slug}),{text:'# Direction'});
  await assert.rejects(getGuide(null,null,{slug:'../escape'}),err=>err.code===404);
  assert.deepEqual(await routes['GET /api/studio/alternative-styles/:slug/notes'](null,null,{slug:style.slug}),{text:'# Demo production'});
  assert.deepEqual(await routes['GET /api/studio/alternative-styles/skill'](),{text:'# Direct it'});
  assert.deepEqual(await routes['POST /api/studio/film/:id/alternative-style'](null,null,{id:'film'}),{name:style.en});
  const saved=JSON.parse(await fs.readFile(path.join(workspace.root,'alternative-style.json'),'utf8'));
  assert.deepEqual(saved,{source:'lemo-opuscar',style:style.slug,name:style.en,revision});
});
