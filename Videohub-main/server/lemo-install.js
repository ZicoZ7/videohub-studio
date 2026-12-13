import {createHash} from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {isInside} from './util.js';

const manifestLocation=fileURLToPath(new URL('./resources/lemo-opuscar/install-manifest.json',import.meta.url));
const revisionPattern=/^[a-f0-9]{40}$/;
const maxFile=1024*1024, maxPack=8*1024*1024, workers=8;
const officialBase='https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/';
const resourcePattern=/^(?:[a-z0-9_+-][a-z0-9_+.\-]*\/)*[a-z0-9_+-][a-z0-9_+.\-]*$/i;
const guidePath=rel=>rel==='LICENSE'||rel==='REUSE.toml'||rel==='styleboard/catalog.json'||rel==='styleboard/films_repo.json'||
  /^LICENSES\/[a-z0-9_+.\-]+\.txt$/i.test(rel)||/\.md$/i.test(rel)||/^styles\/[a-z0-9-]+\/demo\/CREDITS$/i.test(rel)||
  rel==='styles/desktop-flythrough/desktop-flythrough.srt';
export const managedLemoName='.videohub-managed-lemo.json';
export const lemoLibraryFolder=workspace=>path.join(workspace,'asset-library','github','lemo-opuscar');
export const lemoLicenseUrl='https://github.com/lemomo-ai/lemo-opuscar/blob/439b98af08b04400f8fd8a8dd19cd773c0c96532/LICENSE';

export function validateLemoManifest(candidate) {
  if(candidate?.schema!==1||!revisionPattern.test(candidate.revision)||!Number.isInteger(candidate.styles)||
    !Array.isArray(candidate.files)||!candidate.files.length||candidate.files.length>600) throw Error('The Alternative Styles manifest is invalid.');
  let bytes=0;const keys=new Set();
  for(const file of candidate.files){
    if(!file||typeof file.path!=='string'||!resourcePattern.test(file.path)||!guidePath(file.path)||
      file.path.split('/').some(part=>part==='.'||part==='..'||/\.$/.test(part)||/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))||
      keys.has(file.path.toLowerCase())||!Number.isSafeInteger(file.bytes)||file.bytes<0||file.bytes>maxFile||
      !/^[a-f0-9]{64}$/.test(file.sha256)) throw Error('The Alternative Styles download manifest is invalid.');
    bytes+=file.bytes;keys.add(file.path.toLowerCase());
  }
  if(bytes>maxPack||!['license','styleboard/catalog.json','styleboard/films_repo.json','plugin/skills/lemo-opuscar/skill.md'].every(key=>keys.has(key)))
    throw Error('The Alternative Styles download manifest is incomplete.');
  return candidate;
}

export async function managedLemoRevision(library) {
  try{
    const marker=path.join(library,managedLemoName);
    if(!isInside(marker,library))return null;
    const doc=JSON.parse(await fs.readFile(marker,'utf8'));
    return doc?.schema===1&&revisionPattern.test(doc.revision)?doc.revision:null;
  }catch{return null;}
}

async function verifyDownload(manifest,file,fetcher,signal){
  const url=officialBase+manifest.revision+'/'+file.path.split('/').map(encodeURIComponent).join('/');
  const reply=await fetcher(url,{redirect:'error',signal:AbortSignal.any([signal,AbortSignal.timeout(25_000)])});
  if(!reply.ok||!reply.body) throw Error('Publisher unavailable. Try again when you are online.');
  const hash=createHash('sha256'), chunks=[];let total=0;
  for await(const part of reply.body){
    total+=part.length;if(total>file.bytes) throw Error('Publisher resource failed its integrity check.');
    hash.update(part);chunks.push(part);
  }
  if(total!==file.bytes||hash.digest('hex')!==file.sha256) throw Error('Publisher resource failed its integrity check.');
  return Buffer.concat(chunks,total);
}

async function pathExists(p){try{await fs.lstat(p);return true;}catch(e){if(e.code==='ENOENT')return false;throw e;}}
async function discardStage(stage,parent){
  if(path.dirname(stage)!==parent||!path.basename(stage).startsWith('.videohub-lemo-')||!isInside(stage,parent)) return;
  const entry=await fs.lstat(stage).catch(()=>null);
  if(entry?.isDirectory()&&!entry.isSymbolicLink())await fs.rm(stage,{recursive:true,force:true});
}

export function createLemoInstaller({fetcher=fetch,readManifest=async()=>JSON.parse(await fs.readFile(manifestLocation,'utf8'))}={}){
  const jobs=new Map();
  const view=job=>({state:job.state,downloaded:job.downloaded,total:job.total,...(job.error?{error:job.error}:{})});
  const idle={state:'idle',downloaded:0,total:0};
  async function execute(workspace,job){
    const abort=new AbortController();
    const library=lemoLibraryFolder(workspace),parent=path.dirname(library);
    let stage;
    try{
      const manifest=validateLemoManifest(await readManifest());
      job.total=manifest.files.length;
      if(!isInside(library,workspace)) throw Error('The Alternative Styles folder must stay inside this workspace.');
      await fs.mkdir(parent,{recursive:true});
      if(!isInside(parent,workspace)) throw Error('The Alternative Styles folder must stay inside this workspace.');
      if(await pathExists(library)) throw Error('An Alternative Styles folder already exists. It was not changed.');
      stage=await fs.mkdtemp(path.join(parent,'.videohub-lemo-'));
      const remaining=[...manifest.files];let error;
      const next=async()=>{
        while(remaining.length&&!abort.signal.aborted){
          const file=remaining.pop();
          try{
            const bytes=await verifyDownload(manifest,file,fetcher,abort.signal);
            const out=path.join(stage,file.path);
            await fs.mkdir(path.dirname(out),{recursive:true});
            await fs.writeFile(out,bytes,{flag:'wx'});
            job.downloaded++;
          }catch(e){if(!error){error=e;abort.abort();}}
        }
      };
      await Promise.all(Array.from({length:workers},next));
      if(error) throw error;
      const stagedCatalog=JSON.parse(await fs.readFile(path.join(stage,'styleboard','catalog.json'),'utf8'));
      const stagedPreviews=JSON.parse(await fs.readFile(path.join(stage,'styleboard','films_repo.json'),'utf8'));
      if(stagedCatalog.length!==manifest.styles||stagedCatalog.some(({slug})=>!/^[a-z0-9][a-z0-9-]{0,70}$/.test(slug)||
        !manifest.files.some(f=>f.path==='styles/'+slug+'/STYLE.md')||!manifest.files.some(f=>f.path==='styles/'+slug+'/DEMO.md'))||!stagedPreviews.films)
        throw Error('The Alternative Styles catalog is incomplete.');
      await fs.writeFile(path.join(stage,managedLemoName),JSON.stringify({schema:1,revision:manifest.revision})+'\n',{flag:'wx'});
      if(!isInside(library,workspace)||await pathExists(library)) throw Error('The existing Alternative Styles folder was not changed.');
      await fs.rename(stage,library);stage=null;
      job.state='ready';
    }catch(error){
      job.state='error';
      job.error=/^(?:The Alternative Styles|An Alternative Styles|The existing Alternative Styles|Publisher )/.test(error.message)?
        error.message:'Download failed. Check your internet connection and workspace permissions, then try again.';
    }finally{if(stage)await discardStage(stage,parent).catch(()=>{});}
  }
  return {
    status(workspace){return view(jobs.get(workspace)||idle);},
    start(workspace){
      const current=jobs.get(workspace);
      if(current?.state==='downloading'||current?.state==='ready')return view(current);
      const job={state:'downloading',downloaded:0,total:0};jobs.set(workspace,job);
      void execute(workspace,job);
      return view(job);
    }
  };
}
