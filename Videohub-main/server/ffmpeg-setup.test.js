import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createFfmpegSetup, FFMPEG_RELEASE, fetchPublisherArchive, ffmpegCache, installFfmpeg } from './ffmpeg-setup.js';

const scratch = () => fs.mkdtemp(path.resolve('.test-tmp','media-setup-'));
const bytes = Buffer.from('signed off fixture');
const cfg = {url:'https://official.invalid/ffmpeg.zip',bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),prefix:'official/bin/'};
const good = () => new Response(bytes);
const makeExe = async (_tar,zip,entry,dest) => {
  assert.deepEqual(await fs.readFile(zip),bytes);
  assert.match(entry,/^official\/bin\/(?:ffmpeg|ffprobe)\.exe$/);
  await fs.writeFile(dest,'MZtest binary',{flag:'wx'});
};
test('verified release writes only fixed executables and reports transfer stages',async()=>{
  const dir=await scratch();
  const phases=[];
  const result=await installFfmpeg(dir,{release:cfg,fetcher:good,extract:makeExe,report:p=>phases.push(p)});
  assert.equal(result,ffmpegCache(dir));
  assert.deepEqual((await fs.readdir(result)).sort(),['ffmpeg.exe','ffprobe.exe']);
  assert.deepEqual(await fs.readdir(path.dirname(result)),['ffmpeg']);
  assert.deepEqual(phases.map(p=>p.phase),['downloading','verifying','installing']);
  assert.equal(phases[0].total,bytes.length);
  assert.equal(await installFfmpeg(dir,{release:cfg,fetcher:()=>assert.fail('cached release does not redownload')}),result);
});
test('wrong, truncated and oversized upstream bytes cannot reach extraction or leave temporary files',async()=>{
  for(const b of [Buffer.alloc(bytes.length),bytes.subarray(0,3),Buffer.alloc(bytes.length+1)]) {
    const dir=await scratch();
    await assert.rejects(installFfmpeg(dir,{release:cfg,fetcher:()=>new Response(b),
      extract:()=>assert.fail('unverified archive must not be extracted')}),/verified|expected size/);
    assert.deepEqual(await fs.readdir(path.dirname(ffmpegCache(dir))),[]);
  }
});
test('an extraction failure cannot install either partial binary and leaves no package behind',async()=>{
  const dir=await scratch();
  await assert.rejects(installFfmpeg(dir,{release:cfg,fetcher:good,extract:async (...args)=>{
    if(args[2].endsWith('ffprobe.exe')) throw new Error('bad zip');
    return makeExe(...args);
  }}),/bad zip/);
  assert.deepEqual(await fs.readdir(path.dirname(ffmpegCache(dir))),[]);
});
test('member setup coalesces concurrent clicks, retries an error, then activates current tools only',async()=>{
  const data=await scratch(), dir=ffmpegCache(data), tools={ffmpeg:'ffmpeg',ffprobe:'ffprobe'}, env={VIDEOHUB_MEDIA_SETUP:'member',Path:'SYSTEM'};
  let calls=0;
  const setup=createFfmpegSetup({platform:'win32',arch:'x64',data,tools,env,isFile:()=>true,install:async ()=>{
    if(++calls===1) throw Error('offline');
    return dir;
  }});
  assert.equal(setup.status().phase,'idle');
  assert.equal(setup.start().phase,'downloading');
  setup.start();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(calls,1);
  assert.equal(setup.status().phase,'error');
  setup.start();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(setup.status().phase,'ready');
  assert.equal(calls,2);
  assert.equal(tools.ffmpeg,path.join(dir,'ffmpeg.exe'));
  assert.equal(env.Path.split(path.delimiter)[0],dir);
  assert.equal(env.VIDEOHUB_FFMPEG_DIR,dir);
});
test('owner builds and unsupported Community platforms never start a download',async()=>{
  const data=await scratch(), tools={ffmpeg:'ffmpeg',ffprobe:'ffprobe'};
  for(const [platform,env] of [['win32',{}],['linux',{VIDEOHUB_MEDIA_SETUP:'member'}]]) {
    const setup=createFfmpegSetup({platform,arch:'x64',data,tools,env,isFile:()=>true,install:()=>assert.fail('do not install')});
    assert.equal(setup.start().canInstall,false);
    assert.equal(setup.busy(),false);
  }
});

test('publisher follows one redirect to the exact HTTPS GitHub release asset only',async()=>{
  const asset='https://release-assets.githubusercontent.com/github-production-release-asset/306803927/3f39cadc-a4c1-424f-87f5-a3407a8e0600?token=fixture';
  const got=[];
  const ok=await fetchPublisherArchive(FFMPEG_RELEASE.url,async (url,options)=>{
    got.push([url,options.redirect]);
    return got.length===1 ? new Response(null,{status:302,headers:{Location:asset}}) : new Response('fixture');
  });
  assert.equal(await ok.text(),'fixture');
  assert.deepEqual(got,[[FFMPEG_RELEASE.url,'manual'],[asset,'error']]);
  for(const location of [
    asset.replace('https:','http:'), asset.replace('githubusercontent.com','githubusercontent.com.example'),
    asset.replace('https://','https://name@'), asset.replace('/306803927/','/1/'),
    asset.replace('githubusercontent.com/','githubusercontent.com:8000/'), '/a-relative-url',
  ]) {
    let calls=0;
    await assert.rejects(fetchPublisherArchive(FFMPEG_RELEASE.url,async ()=>{
      if(++calls>1) assert.fail('untrusted redirect got a network request');
      return new Response(null,{status:302,headers:{Location:location}});
    }),/verified/);
    assert.equal(calls,1);
  }
});
