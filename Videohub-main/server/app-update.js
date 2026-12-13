import fs from 'node:fs';
import { link, mkdir, open, lstat, realpath, unlink, writeFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import path from 'node:path';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const manifestFile = 'videohub-release.json';
const maxManifest = 64 * 1024;
const safeFile = /^[\da-z][\da-z._-]{0,119}\.exe$/i;
const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\da-z-]+(?:\.[\da-z-]+)*))?(?:\+[\da-z-]+(?:\.[\da-z-]+)*)?$/i;
function parseVersion(value) {
  const m = typeof value === 'string' && value.length <= 100 && semver.exec(value);
  if (!m) throw Error('The release version is invalid.');
  const pre = m[4] ? m[4].split('.') : [];
  if (pre.some(x => /^0\d+$/.test(x))) throw Error('The release version is invalid.');
  return {main:m.slice(1,4).map(BigInt), pre};
}
export function compareVersion(left,right) {
  const a=parseVersion(left), b=parseVersion(right);
  for(let i=0;i<3;i++) if(a.main[i]!==b.main[i]) return a.main[i]>b.main[i]?1:-1;
  if(!a.pre.length || !b.pre.length) return b.pre.length ? 1 : a.pre.length ? -1 : 0;
  for(let i=0;i<Math.max(a.pre.length,b.pre.length);i++) {
    const x=a.pre[i], y=b.pre[i];
    if(x===y) continue;
    if(x===undefined || y===undefined) return x===undefined?-1:1;
    const xn=/^\d+$/.test(x), yn=/^\d+$/.test(y);
    if(xn && yn) return BigInt(x)>BigInt(y)?1:-1;
    if(xn!==yn) return xn?-1:1;
    return x>y?1:-1;
  }
  return 0;
}
function parseManifest(text) {
  let item;
  try { item=JSON.parse(text); } catch { throw Error('The release manifest is not valid JSON.'); }
  if((!item || typeof item.filename !== 'string' || !safeFile.test(item.filename) || typeof item.sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(item.sha256))) {
    throw Error('The release manifest has an invalid installer name or checksum.');
  }
  parseVersion(item.version);
  if(typeof item.platform!=='string' || typeof item.arch!=='string') throw Error('The release platform or architecture is missing.');
  return {version:item.version,platform:item.platform,arch:item.arch,filename:item.filename,sha256:item.sha256.toLowerCase(),bytes:item.bytes,url:item.url};
}
function trustedHttps(value) {
  try {
    const u=new URL(value);
    if(u.protocol==='https:' && !u.username && !u.password && !u.port && !u.hash && !u.search && u.hostname.includes('.')
      && u.hostname!=='localhost' && !u.hostname.endsWith('.localhost') && !/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname)) return u;
  } catch {}
  return null;
}
// Allow a slow official feed response without changing URL or installer validation.
const manifestTimeoutMs=20_000;
async function readOnline(source, fetcher) {
  const r=await fetcher(source,{signal:AbortSignal.timeout(manifestTimeoutMs),redirect:'error',cache:'no-store',headers:{Accept:'application/json'}});
  if(!r.ok || !r.body) throw Error('The release server did not return a manifest.');
  const reader=r.body.getReader(); const chunks=[]; let size=0, done=false;
  try {
    while(!done) {
      const result=await reader.read(); done=result.done;
      if(result.value) {
        size+=result.value.byteLength;
        if(size>maxManifest) throw Error('The release manifest is too large.');
        chunks.push(result.value);
      }
    }
  } finally { if(!done) await reader.cancel().catch(()=>{}); }
  return Buffer.concat(chunks).toString('utf8');
}
async function localFile(dir,name,readManifest=false) {
  const abs=path.join(dir,name);
  if(!(await lstat(abs)).isFile() || path.relative(dir,await realpath(abs))!==name) throw Error('The release files must be regular files in the same folder.');
  if(!readManifest) return abs;
  const handle=await open(abs,'r');
  try {
    const chunk=Buffer.alloc(maxManifest+1);
    const {bytesRead}=await handle.read(chunk,0,chunk.length,0);
    if(bytesRead>maxManifest) throw Error('The release manifest is too large.');
    return chunk.toString('utf8',0,bytesRead);
  } finally { await handle.close(); }
}
const errorText = error => error.code === 'ENOENT' ? 'The installer listed in the manifest was not found.' : error.message;
export function appUpdateInfo({workspace, current, directory, feed, onlineDownloads}) {
  return {current, directory:path.resolve(directory || path.join(workspace,'updates')), onlineConfigured:!!trustedHttps(feed), onlineDownloads:!!onlineDownloads};
}
export async function checkAppUpdate(options) {
  const info=appUpdateInfo(options);
  const {platform=process.platform,arch=process.arch,feed,fetcher=fetch}=options;
  const dir=info.directory;
  const source=trustedHttps(feed);
  const result=(state,extra={})=>({...info,state,...extra});
  try { parseVersion(info.current); } catch { return result('invalid',{message:'This build did not report a valid installed version.'}); }
  // A deliberately supplied offline release takes priority, even with no internet access.
  let local=null;
  try { if(options.preferLocal || !options.onlineDownloads) { const real=await realpath(dir); local={real,text:await localFile(real,manifestFile,true)}; } }
  catch(error) { if(error.code!=='ENOENT') return result('invalid',{message:errorText(error),source:'local'}); }
  let text=local?.text;
  if(options.preferLocal && !local) return result('unconfigured',{source:'local',message:'No local release manifest was found in the update folder.'});
  if(!local && !source) return result(feed?'invalid':'unconfigured',{
    message:feed?'The configured update source must be an official HTTPS manifest.':'No online release feed is configured. To check a local release, put its manifest and installer in the update folder.',
  });
  if(!local) {
    try { text=await readOnline(source,fetcher); }
    catch { return result('network',{message:'Could not reach the official update source. Try again, or check a local release.',source:'online'}); }
  }
  const from=local?'local':'online';
  try {
    const item=parseManifest(text);
    const {version,filename,sha256}=item;
    if(item.platform!==platform || item.arch!==arch) return result('incompatible',{source:from,version,message:'This release is for another operating system or processor.'});
    const newer=compareVersion(version,info.current);
    if(newer<=0) return result(newer===0?'current':'ahead',{source:from,version,message:newer===0?'You have the version listed by this update source.':'This source lists an older version than the one installed.'});
    if(!local && options.onlineDownloads) {
      const offer=checkedOffer(item);
      return result('available',{source:from,version,bytes:offer.bytes,offer,message:'A newer version is ready to download.'});
    }
    if(!local) return result('available',{source:from,version,link:new URL(filename,source).href,message:'A newer version is listed by the official source. Review it in your browser; nothing was downloaded or installed.'});
    const file=await localFile(local.real,filename);
    const hash=createHash('sha256');
    for await(const bytes of fs.createReadStream(file)) hash.update(bytes);
    if(hash.digest('hex')!==sha256) return result('invalid',{source:from,version,message:'The installer checksum does not match the release manifest. Do not run this file.'});
    return result('available',{source:from,version,file,message:'A newer installer matches its release manifest. Only run it if you trust where it came from. Close VideoHub once renders are finished before installing.'});
  } catch(error) { return result('invalid',{source:from,message:errorText(error)}); }
}

export const OFFICIAL_UPDATE_FEED='https://crew.arclockin.com/videohub-release.json';
const artifactOrigin='https://assets-2-prod.whop.com';
const artifactPath=/^\/public\/uploads\/\d{4}-\d{2}-\d{2}\/[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\/application\.exe$/i;
const maxInstaller=900 * 1024 * 1024;
function checkedOffer(item) {
  const file='VideoHub-Studio-Setup-'+item.version+'.exe';
  let url;
  try { url=new URL(item.url); } catch {}
  if(!url || typeof item.url!=='string' || url.origin!==artifactOrigin || url.username || url.password
    || url.search || url.hash || !artifactPath.test(url.pathname)
    || item.filename!==file || !/^[a-f0-9]{64}$/.test(item.sha256 || '') || !Number.isSafeInteger(item.bytes) || item.bytes<3 || item.bytes>maxInstaller) {
    throw Error('The official release has an invalid download address, filename or size.');
  }
  return {version:item.version,filename:file,sha256:item.sha256,bytes:item.bytes,url:url.href};
}

async function verifiedExisting(file,offer) {
  let info;
  try { info=await lstat(file); }
  catch(err) { if(err.code==='ENOENT') return false; throw err; }
  if(!info.isFile() || info.size!==offer.bytes) throw Error('A different file already uses this update name. Move it out of the downloads folder and try again.');
  const hash=createHash('sha256');
  for await(const chunk of fs.createReadStream(file)) hash.update(chunk);
  if(hash.digest('hex')!==offer.sha256) throw Error('A different file already uses this update name. Move it out of the downloads folder and try again.');
  return true;
}

async function markInternetDownload(file,url) {
  if(process.platform==='win32') {
    try { await writeFile(file+':Zone.Identifier','[ZoneTransfer]\r\nZoneId=3\r\nHostUrl='+url+'\r\n'); }
    catch { throw Error('The update download could not be marked as an Internet file. Nothing was published.'); }
  }
}

export async function downloadVerifiedUpdate({data,offer,fetcher=fetch,mark=markInternetDownload,onProgress=()=>{}}) {
  const release=checkedOffer(offer);
  await mkdir(data,{recursive:true});
  const root=await realpath(data);
  const dir=path.join(root,'app-updates');
  await mkdir(dir,{recursive:true});
  if(path.relative(root,await realpath(dir))!=='app-updates') throw Error('The update download folder is not safe.');
  const file=path.join(dir,release.filename);
  if(await verifiedExisting(file,release)) { await mark(file,release.url); return {file,folder:dir}; }
  const temp=path.join(dir,'.'+randomUUID()+'.download');
  let owned=false;
  try {
    const response=await fetcher(release.url,{redirect:'error',signal:AbortSignal.timeout(20*60_000),cache:'no-store'});
    if(!response.ok || !response.body) throw Error('The update server could not deliver the installer. Try again.');
    const length=Number(response.headers.get('content-length'));
    if(length && length!==release.bytes) {
      await response.body.cancel().catch(()=>{});
      throw Error('The installer size did not match. Nothing was saved.');
    }
    let received=0;
    const hash=createHash('sha256');
    const count=new Transform({transform(chunk,_encoding,callback){
      received+=chunk.length;
      if(received>release.bytes) return callback(Error('The installer exceeded the expected size. Nothing was saved.'));
      hash.update(chunk);
      onProgress({phase:'downloading',received,total:release.bytes});
      callback(null,chunk);
    }});
    const destination=await open(temp,'wx');
    owned=true;
    await pipeline(Readable.fromWeb(response.body),count,destination.createWriteStream());
    onProgress({phase:'verifying',received,total:release.bytes});
    if(received!==release.bytes || hash.digest('hex')!==release.sha256) throw Error('The installer did not pass verification. Nothing was saved.');
    await mark(temp,release.url);
    // A hard link publishes the complete file and Windows zone marker without replacing an existing name.
    try { await link(temp,file); }
    catch(err) { if(err.code!=='EEXIST' || !await verifiedExisting(file,release)) throw err; }
    return {file,folder:dir};
  } finally { if(owned) await unlink(temp).catch(()=>{}); }
}

export function createAppUpdater({getOptions,download=downloadVerifiedUpdate}) {
  let currentCheck=null,last=null,offer=null,active=null,saved=null;
  let progress={phase:'idle',received:0,total:0,error:null};
  function status() {
    const {offer:_internal,...checked}=last || {};
    return {...appUpdateInfo(getOptions()), ...checked, download:{
      ...progress, ...(saved ? {file:saved.file}:{}),
    }};
  }
  async function check(preferLocal=false) {
    if(active) return status();
    if(!currentCheck) {
      offer=null;
      currentCheck=Promise.resolve().then(()=>checkAppUpdate({...getOptions(),preferLocal})).then(value=>{
        last=value;
        offer=last.offer || null;
        if(!saved || saved.version!==offer?.version) { saved=null; progress={phase:'idle',received:0,total:0,error:null}; }
      }).finally(()=>{currentCheck=null;});
    }
    await currentCheck;
    return status();
  }
  function start() {
    if(active) return status();
    if(!offer || currentCheck) throw Object.assign(Error('Check for an online update before downloading.'),{code:409});
    if(saved) return status();
    const selected=offer, options=getOptions();
    progress={phase:'downloading',received:0,total:selected.bytes,error:null};
    active=Promise.resolve().then(()=>download({data:options.data,offer:selected,fetcher:options.fetcher,
      onProgress:info=>{progress={...progress,...info};}})).then(value=>{
      saved={...value,version:selected.version};
      progress={phase:'ready',received:selected.bytes,total:selected.bytes,error:null};
    }).catch(err=>{
      const message=String(err?.message || '');
      const known=/^(A different file|The installer|The update (server|download))/.test(message);
      progress={...progress,phase:'error',error:known?message:err?.code==='ENOSPC'?
        'Not enough free space to download the update.':'The download failed. Check your connection or available disk space and try again.'};
    }).finally(()=>{active=null;});
    return status();
  }
  function folder() {
    if(!saved || progress.phase!=='ready') throw Object.assign(Error('Download and verify an update first.'),{code:409});
    return saved.folder;
  }
  return {status,check,start,folder,busy:()=>!!active};
}
