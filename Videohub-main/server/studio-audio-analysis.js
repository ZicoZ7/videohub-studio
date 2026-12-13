import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {access,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {TOOLS,isInside} from './util.js';

const run=promisify(execFile);
const opts={windowsHide:true,timeout:90000,maxBuffer:1024*1024};
const script=fileURLToPath(new URL('./studio-audio-analysis.py',import.meta.url));
const analyses=new Map();
let queued=Promise.resolve();
const fail=(code,message)=>Object.assign(new Error(message),{code});
const pythonFor=workspace=>path.join(workspace,'asset-library','github','.librosa',process.platform==='win32'?'Scripts/python.exe':'bin/python');

export async function analyzeStudioAudio(workspace,file,mode,trim,length) {
  if(!['attack','beats'].includes(mode)) throw fail(400,'Choose an audio analysis mode.');
  const stats=await stat(file);
  if(!stats.isFile()) throw fail(400,'Choose an available audio file.');
  const key=JSON.stringify([file,stats.size,stats.mtimeMs,mode,trim,length]);
  if(analyses.has(key)) return analyses.get(key);
  const task=queued.catch(()=>{}).then(async ()=>{
    const python=pythonFor(workspace);
    if(!isInside(python,workspace)||!(await access(python).then(()=>true,()=>false))) throw fail(503,'The Studio librosa runtime is unavailable.');
    const duration=Math.min(mode==='attack'?3:1200,length??Infinity);
    const result=await run(python,[script,TOOLS.ffmpeg,file,mode,String(trim),String(duration)],opts);
    return JSON.parse(result.stdout);
  });
  queued=task;
  if(analyses.size>=48) analyses.delete(analyses.keys().next().value);
  analyses.set(key,task);
  try{return await task;}
  catch(error){analyses.delete(key);if(error.code===503) throw error;throw fail(422,'Audio analysis could not read or process this clip.');}
}
