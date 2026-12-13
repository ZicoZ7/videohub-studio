import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { lstat, mkdir, mkdtemp, realpath, rename, rmdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// Windows x64 Essentials publisher linked by https://ffmpeg.org/download.html#build-windows.
// Fetch directly, never from our repository. The fixed 7z and upstream SHA-256 were
// verified at https://github.com/GyanD/codexffmpeg/releases/expanded_assets/9.1.
export const FFMPEG_RELEASE = Object.freeze({
  url:'https://github.com/GyanD/codexffmpeg/releases/download/9.1/ffmpeg-9.1-essentials_build.7z',
  bytes:36671021, sha256:'835b9a733445ba7a56a37a26cf7bde84e2f3ce7da2a8ec984276bb2abb1b922c',
  prefix:'ffmpeg-9.1-essentials_build/bin/', version:'9.1',
});
const releaseAssetPath='/github-production-release-asset/306803927/3f39cadc-a4c1-424f-87f5-a3407a8e0600';
export async function fetchPublisherArchive(url,fetcher,signal) {
  const plain={redirect:'error',signal,cache:'no-store'};
  if(url!==FFMPEG_RELEASE.url) return fetcher(url,plain);
  const initial=await fetcher(url,{...plain,redirect:'manual'});
  if(initial.ok) return initial;
  if(initial.status!==302) throw new Error('The official FFmpeg download is unavailable.');
  let asset;
  try { asset=new URL(initial.headers.get('location')); }
  catch { throw new Error('The official package redirect could not be verified. Nothing was installed.'); }
  if(asset.protocol!=='https:' || asset.hostname!=='release-assets.githubusercontent.com' || asset.port
    || asset.username || asset.password || asset.hash || asset.pathname!==releaseAssetPath) {
    throw new Error('The official package redirect could not be verified. Nothing was installed.');
  }
  return fetcher(asset.href,plain);
}

const binaries = ['ffmpeg.exe','ffprobe.exe'];
const maxBinary = 200 * 1024 * 1024;
const fileExists = file => { try { return fs.statSync(file).isFile(); } catch { return false; } };
const safeBinary = file => {
  try { const info=fs.lstatSync(file); return info.isFile() && info.size>2 && info.size<=maxBinary; }
  catch { return false; }
};
export const ffmpegCache = data => path.join(data,'media-runtime','ffmpeg');
export const cachedMediaReady = dir => binaries.every(name => safeBinary(path.join(dir,name)));

function bounded(max,onChunk) {
  let size=0;
  return new Transform({transform(chunk,_enc,cb) {
    size+=chunk.length;
    if (size>max) return cb(new Error('Download or extraction exceeded the expected size.'));
    onChunk?.(chunk,size);
    cb(null,chunk);
  }});
}

export async function extractWindowsEntry(tar,zip,entry,target) {
  // System tar streams one fixed archive entry to stdout; it cannot write archive paths.
  const child=spawn(tar,['-xOf',zip,entry],{windowsHide:true,stdio:['ignore','pipe','ignore'],signal:AbortSignal.timeout(120_000)});
  const finished=once(child,'close').then(([code])=>{if(code!==0) throw new Error('Could not extract the verified FFmpeg package.');});
  try {
    await Promise.all([pipeline(child.stdout,bounded(maxBinary),fs.createWriteStream(target,{flags:'wx'})),finished]);
  } catch(error) { if(child.exitCode===null) child.kill(); await finished.catch(()=>{}); throw error; }
}

export async function installFfmpeg(data,{tar,fetcher=fetch,release=FFMPEG_RELEASE,extract=extractWindowsEntry,report=()=>{}}={}) {
  const dest=ffmpegCache(data);
  if (cachedMediaReady(dest)) return dest;
  await mkdir(data,{recursive:true});
  const parent=path.dirname(dest);
  await mkdir(parent,{recursive:true});
  // Don't follow a redirected subdirectory (junction or symlink) inside app data.
  if(path.relative(await realpath(data),await realpath(parent))!=='media-runtime') throw new Error('The app media folder is not safe.');
  const stage=await mkdtemp(path.join(parent,'.ffmpeg-setup-'));
  const zip=path.join(stage,'upstream.7z');
  const fixed=path.join(stage,'bin');
  try {
    const response=await fetchPublisherArchive(release.url,fetcher,AbortSignal.timeout(15 * 60_000));
    if(!response.ok||!response.body) throw new Error('The official FFmpeg download is unavailable.');
    const length=Number(response.headers.get('content-length'));
    if(length && length!==release.bytes) throw new Error('The official package size did not match. Nothing was installed.');
    const hash=createHash('sha256'); let count=0;
    await pipeline(Readable.fromWeb(response.body),bounded(release.bytes,(chunk,size)=>{
      count=size; hash.update(chunk); report({phase:'downloading',received:size,total:release.bytes});
    }),fs.createWriteStream(zip,{flags:'wx'}));
    report({phase:'verifying',received:count,total:release.bytes});
    if(count!==release.bytes || hash.digest('hex')!==release.sha256) throw new Error('The FFmpeg package could not be verified. Nothing was installed.');
    report({phase:'installing',received:count,total:release.bytes});
    await mkdir(fixed);
    for(const name of binaries) {
      const target=path.join(fixed,name);
      await extract(tar,zip,release.prefix+name,target);
      if(!safeBinary(target)) throw new Error('The verified package did not provide the expected media tools.');
    }
    try { await rename(fixed,dest); }
    catch(error) { if(!cachedMediaReady(dest)) throw error; }
    return dest;
  } finally {
    // Only paths we created, with fixed names. Never recursively delete a user path.
    for(const name of binaries) await unlink(path.join(fixed,name)).catch(()=>{});
    await unlink(zip).catch(()=>{});
    await rmdir(fixed).catch(()=>{});
    await rmdir(stage).catch(()=>{});
  }
}

export function createFfmpegSetup({data, tools, env=process.env, platform=process.platform, arch=process.arch,
  install=installFfmpeg, isFile=fileExists}={}) {
  const member = env.VIDEOHUB_MEDIA_SETUP==='member';
  const tar=path.join(env.SystemRoot||env.WINDIR||'C:\\Windows','System32','tar.exe');
  const canInstall = member && platform==='win32' && arch==='x64' && isFile(tar);
  let pending=null;
  let progress={phase:'idle',received:0,total:FFMPEG_RELEASE.bytes,error:null};
  const ready = name => toPath(name) && isFile(tools[name]);
  const toPath = name => typeof tools[name]==='string' && path.isAbsolute(tools[name]);
  function activate(dir) {
    const key=Object.keys(env).find(key=>key.toUpperCase()==='PATH')||'Path';
    env[key]=[dir,env[key]].filter(Boolean).join(path.delimiter);
    env.VIDEOHUB_FFMPEG_DIR=dir;
    for(const name of ['ffmpeg','ffprobe']) tools[name]=path.join(dir,name+'.exe');
  }
  const cache=ffmpegCache(data);
  if(member && !(ready('ffmpeg') && ready('ffprobe')) && cachedMediaReady(cache)) activate(cache);
  function status() {
    const ffmpeg=!!ready('ffmpeg'),ffprobe=!!ready('ffprobe');
    return {...progress,member,ffmpeg,ffprobe,canInstall,version:FFMPEG_RELEASE.version,phase:ffmpeg&&ffprobe?'ready':progress.phase};
  }
  function start() {
    if(!canInstall || pending || status().phase==='ready') return status();
    progress={phase:'downloading',received:0,total:FFMPEG_RELEASE.bytes,error:null};
    pending=Promise.resolve().then(()=>install(data,{tar,report:info=>{progress={...progress,...info};}}))
      .then(dir=>{activate(dir);})
      .catch(error=>{
        const failed=String(error?.message||'');
        const hint=/could not be verified|did not match|unavailable|expected media|safe/i.test(failed) ? failed
          : (error?.code==='ENOSPC'?'Not enough free disk space for the FFmpeg download.':'Could not download or set up FFmpeg. Check your connection and available disk space, then try again.');
        progress={...progress,phase:'error',error:hint};
      })
      .finally(()=>{pending=null;});
    return status();
  }
  return {status,start,busy:()=>!!pending};
}
