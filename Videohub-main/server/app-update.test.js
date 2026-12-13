import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { appUpdateInfo, checkAppUpdate, compareVersion, createAppUpdater, downloadVerifiedUpdate, OFFICIAL_UPDATE_FEED } from './app-update.js';

const installer='Setup.exe';
const manifest='videohub-release.json';
const contents='fixture installer';
const digest=createHash('sha256').update(contents).digest('hex');
const version='0.1.3';
const release={version,platform:'win32',arch:'x64',filename:installer,sha256:digest};

async function fixture(overrides, file=contents) {
  const directory=await fs.mkdtemp(path.resolve('.test-tmp','updates-'));
  if(overrides!==null) await fs.writeFile(path.join(directory,manifest),JSON.stringify({...release,...overrides}));
  if(file!==null) await fs.writeFile(path.join(directory,installer),file);
  return {directory,workspace:directory,current:'0.1.2',platform:'win32',arch:'x64'};
}
test('compares releases, prereleases and build metadata numerically',()=>{
  assert.equal(compareVersion('0.10.1','0.9.10'),1);
  assert.equal(compareVersion('1.0.0-rc.2','1.0.0-rc.10'),-1);
  assert.equal(compareVersion('1.0.0','1.0.0-rc.10'),1);
  assert.equal(compareVersion('1.0.0+abc','1.0.0+def'),0);
  assert.throws(()=>compareVersion('1.0','1.0.0'));
});
test('no manifest or official feed is disclosed as unconfigured and does no network I/O',async()=>{
  const opts=await fixture(null,null);
  let fetched=false;
  const r=await checkAppUpdate({...opts,fetcher:()=>{fetched=true;}});
  assert.equal(r.state,'unconfigured');
  assert.equal(fetched,false);
  assert.equal(appUpdateInfo(opts).onlineConfigured,false);
});
test('a newer matching local installer is verified, and no executable is launched',async()=>{
  const opts=await fixture({});
  const r=await checkAppUpdate(opts);
  assert.equal(r.version,version);
  assert.equal(r.state,'available');
  assert.equal(r.file,path.join(opts.directory,installer));
});
test('same and older builds are distinguished',async()=>{
  assert.equal((await checkAppUpdate(await fixture({version:'0.1.2'}))).state,'current');
  assert.equal((await checkAppUpdate(await fixture({version:'0.1.1'}))).state,'ahead');
});
test('wrong architecture, missing files, altered checksums, and path traversal never offer a file',async()=>{
  const checks=[[{arch:'arm64'},contents,'incompatible'],[{},null,'invalid'],[{},'modified','invalid'],[{filename:'../Setup.exe'},contents,'invalid']];
  for(const [data,bytes,status] of checks){
    const r=await checkAppUpdate(await fixture(data,bytes));
    assert.equal(r.state,status);
    assert.equal(r.file,undefined);
  }
});
test('HTTPS is opt-in; network failure, untrusted URLs and official same-origin link are distinguished',async()=>{
  const opts=await fixture(null,null);
  const feed='https://updates.example.com/windows/latest.json';
  const failed=await checkAppUpdate({...opts,feed,fetcher:async()=>{throw new Error('offline');}});
  assert.equal(failed.state,'network');
  const rejected=await checkAppUpdate({...opts,feed:'http://example.com/latest.json',fetcher:async()=>{assert.fail('must not fetch');}});
  assert.equal(rejected.state,'invalid');
  const found=await checkAppUpdate({...opts,feed,fetcher:async (url,request)=>{
    assert.equal(String(url),feed); assert.equal(request.redirect,'error');
    return new Response(JSON.stringify(release));
  }});
  assert.equal(found.state,'available');
  assert.equal(found.link,'https://updates.example.com/windows/Setup.exe');
  assert.equal(found.file,undefined);
});

test('the manifest check allows a slow DNS or server response without accepting redirects', async t=>{
  const opts=await fixture(null,null);
  const c=new AbortController();
  const timeout=t.mock.method(AbortSignal,'timeout',()=>c.signal);
  const r=await checkAppUpdate({...opts,feed:OFFICIAL_UPDATE_FEED,fetcher:async (_url,request)=>{
    assert.equal(request.signal,c.signal);
    assert.equal(request.redirect,'error');
    return new Response(JSON.stringify({...release,version:opts.current}));
  }});
  assert.equal(r.state,'current');
  assert.deepEqual(timeout.mock.calls.map(call=>call.arguments),[[20_000]]);
});

const cdn='https://assets-2-prod.whop.com/public/uploads/2026-12-08/e7d81741-acbd-4452-b457-dc2ffedf43ab/application.exe';
const packagedRelease={...release,filename:'VideoHub-Studio-Setup-0.1.3.exe',url:cdn,bytes:Buffer.byteLength(contents)};
test('packaged check accepts strict official asset metadata and does not download anything',async()=>{
  const opts=await fixture({},'unrelated local installer');
  const r=await checkAppUpdate({...opts,onlineDownloads:true,feed:OFFICIAL_UPDATE_FEED,fetcher:async (url,request)=>{
    assert.equal(String(url),OFFICIAL_UPDATE_FEED);
    assert.equal(request.redirect,'error');
    return new Response(JSON.stringify(packagedRelease));
  }});
  assert.equal(r.offer.url,cdn);
  assert.equal(r.state,'available');
  for (const bad of [{url:cdn.replace('https:','http:')},{url:cdn.replace('assets-2-prod','assets-3-prod')},
    {url:cdn.replace('application.exe','another.exe')},{url:cdn+'?signed=1'},{url:cdn.replace('https://','https://name@')},
    {bytes:-2},{bytes:1e13},{filename:'Setup.exe'},{arch:'arm64'}]) {
    const answer=await checkAppUpdate({...opts,onlineDownloads:true,feed:OFFICIAL_UPDATE_FEED,
      fetcher:async()=>new Response(JSON.stringify({...packagedRelease,...bad}))});
    assert.ok(['invalid','incompatible'].includes(answer.state),JSON.stringify(bad));
    assert.equal(answer.offer,undefined);
  }
});
test('Windows installer bytes are verified and saved without overwriting a different file',async()=>{
  const {directory:data}=await fixture(null,null), states=[];
  const output=await downloadVerifiedUpdate({data,offer:packagedRelease,fetcher:async(url,request)=>{
    assert.equal(url,cdn); assert.equal(request.redirect,'error');
    return new Response(contents);
  },onProgress:p=>states.push(p.phase)});
  assert.deepEqual(states,['downloading','verifying']);
  assert.equal(await fs.readFile(output.file,'utf8'),contents);
  if(process.platform==='win32') assert.match(await fs.readFile(output.file+':Zone.Identifier','utf8'),/ZoneId=3/);
  assert.equal((await downloadVerifiedUpdate({data,offer:packagedRelease,fetcher:()=>assert.fail('reused valid file')})).file,output.file);
  await fs.writeFile(output.file,contents.replace('fixture','altered'));
  await assert.rejects(downloadVerifiedUpdate({data,offer:packagedRelease,fetcher:()=>assert.fail('never replace existing file')}),/different file/);
});
test('a corrupt, truncated or oversized installer never becomes executable output',async()=>{
  for(const bad of ['short','same length bogus!','larger than the expected download']) {
    const {directory:data}=await fixture(null,null);
    await assert.rejects(downloadVerifiedUpdate({data,offer:packagedRelease,fetcher:async()=>new Response(bad)}),/verification|expected size/);
    assert.deepEqual(await fs.readdir(path.join(data,'app-updates')),[]);
  }
});
test('downloader requires a checked offer, coalesces clicks and reports retry then ready',async()=>{
  const opts=await fixture(null,null);
  let pulls=0;
  const u=createAppUpdater({
    getOptions:()=>({...opts,data:opts.directory,onlineDownloads:true,feed:OFFICIAL_UPDATE_FEED,fetcher:async()=>new Response(JSON.stringify(packagedRelease))}),
    download:async({onProgress})=>{
      if(++pulls===1) throw Error('offline');
      onProgress({phase:'downloading',received:2,total:packagedRelease.bytes});
      return {file:path.join(opts.directory,packagedRelease.filename),folder:opts.directory};
    },
  });
  assert.throws(()=>u.start(),/Check for an online update/);
  assert.throws(()=>u.folder(),/verify an update/);
  assert.equal((await u.check()).offer,undefined);
  assert.equal(u.start().download.phase,'downloading');
  u.start();
  await new Promise(r=>setImmediate(r));
  assert.equal(pulls,1);
  assert.equal(u.status().download.phase,'error');
  u.start();
  await new Promise(r=>setImmediate(r));
  assert.equal(u.status().download.phase,'ready');
  assert.equal(u.folder(),opts.directory);
});
