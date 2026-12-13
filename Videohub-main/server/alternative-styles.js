import {execFile} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {access,readFile} from 'node:fs/promises';
import path from 'node:path';
import {Readable} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {isInside,writeJson} from './util.js';
import {createLemoInstaller,lemoLibraryFolder,managedLemoRevision,lemoLicenseUrl} from './lemo-install.js';

const run=promisify(execFile);
const publisher='https://lemomo-ai.github.io/lemo-opuscar/';
const filmsBase='https://lemomo-ai.github.io/lemo-opuscar-films/';
const slugPattern=/^[a-z0-9][a-z0-9-]{0,70}$/;
const catalogs=new Map();
const fail=(code,message)=>Object.assign(new Error(message),{code});
const bundledFile=new URL('./resources/lemo-opuscar/catalog.json',import.meta.url);
const packagedLibrary=fileURLToPath(new URL('./resources/lemo-opuscar/local/',import.meta.url));
const styleRoute='/api/studio/alternative-styles/';
const attributed='Lemo-Opuscar by Lemomo (LemoLab)';

function entriesFrom(items, revision, playable) {
  if(!/^[a-f0-9]{40}$/.test(revision)||!Array.isArray(items)) throw new Error('Invalid source catalog');
  return items.filter(item=>item&&slugPattern.test(item.slug)&&typeof item.en==='string'&&typeof item.cat_en==='string').map(item=>({
    id:item.slug,name:item.en,category:item.cat_en,film:item.film,
    poster:styleRoute+item.slug+'/poster',
    video:playable&&Object.hasOwn(playable,item.slug)?styleRoute+item.slug+'/video':null,
  }));
}

function resultWithLibrary(revision, entries, library) {
  const result={revision,entries,localGuides:Boolean(library),attribution:attributed};
  // Filesystem paths are used only by the server, not by the Studio API response.
  return Object.defineProperty(result,'library',{value:library});
}

export async function bundledAlternativeStyles({library=packagedLibrary,read=readFile}={}) {
  try {
    const [revisionText,raw,films]=await Promise.all([
      read(path.join(library,'revision.txt'),'utf8'),
      read(path.join(library,'styleboard','catalog.json'),'utf8'),
      read(path.join(library,'styleboard','films_repo.json'),'utf8'),
    ]);
    const revision=revisionText.trim(), entries=entriesFrom(JSON.parse(raw),revision,JSON.parse(films).films);
    return resultWithLibrary(revision,entries,library);
  } catch(error) {
    if(error.code!=='ENOENT') throw error;
    const {revision,entries}=JSON.parse(await read(bundledFile,'utf8'));
    return resultWithLibrary(revision,entriesFrom(entries,revision,null),null);
  }
}

async function styles(workspace, fallback=()=>bundledAlternativeStyles()) {
  const library=lemoLibraryFolder(workspace);
  if(!isInside(library,workspace)) return fallback();
  if(!catalogs.has(library)){
    const result=(async()=>{
      try{
        const [raw,films]=await Promise.all([
          readFile(path.join(library,'styleboard','catalog.json'),'utf8'),
          readFile(path.join(library,'styleboard','films_repo.json'),'utf8'),
        ]);
        const revision=await managedLemoRevision(library) || (await run('git',['-C',library,'rev-parse','HEAD'],{timeout:5000,windowsHide:true})).stdout.trim();
        const entries=entriesFrom(JSON.parse(raw),revision,JSON.parse(films).films);
        return resultWithLibrary(revision,entries,library);
      }catch{return fallback();}
    })();
    catalogs.set(library,result);
    result.then(value=>{if(value.library!==library) catalogs.delete(library);},()=>catalogs.delete(library));
  }
  return catalogs.get(library);
}

async function streamPreview(req,res,url,type) {
  const range=type==='video/mp4'?req.headers.range:null;
  if(range&&!/^bytes=(?:\d+-\d*|-\d+)$/.test(range)) throw fail(416,'This preview range is unavailable.');
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),15000);
  const abort=()=>controller.abort();
  res.once('close',abort);
  try{
    const upstream=await fetch(url,{signal:controller.signal,redirect:'error',headers:range?{Range:range}:{}});
    clearTimeout(timer);
    const params={};
    const contentRange=upstream.headers.get('content-range');
    if(contentRange) params['Content-Range']=contentRange;
    if(upstream.status===416){
      res.writeHead(416,params);res.end();return;
    }
    if(![200,206].includes(upstream.status)||upstream.headers.get('content-type')?.split(';')[0]!==type||!upstream.body)
      throw fail(502,'The style preview is temporarily unavailable.');
    const length=upstream.headers.get('content-length');
    if(length) params['Content-Length']=length;
    if(type==='video/mp4') params['Accept-Ranges']='bytes';
    res.writeHead(upstream.status,{'Content-Type':type,'Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff',...params});
    await pipeline(Readable.fromWeb(upstream.body),res);
  }catch(error){
    if(!res.destroyed&&!res.headersSent) throw fail(error.code===416?416:502,'The style preview is temporarily unavailable.');
    if(!res.destroyed) res.destroy();
  }finally{
    res.removeListener('close',abort);
    clearTimeout(timer);
    controller.abort();
  }
}

async function readStyleDocument(library,relative) {
  if(!library) throw fail(404,'Local style guides are missing from this installation.');
  const file=path.join(library,relative);
  if(!isInside(file,library)) throw fail(403,'This document is outside the style library.');
  try{return {text:await readFile(file,'utf8')};}
  catch(error){if(error.code==='ENOENT') throw fail(404,'This document is missing from the local style library.');throw error;}
}

export function setupAlternativeStyles(route,{workspace,eligible,readBody,bundle=packagedLibrary,community=false,installer=createLemoInstaller()}) {
  const catalogFor=root=>styles(root,()=>community ? {
    entries:[],localGuides:false,attribution:attributed,install:{licenseUrl:lemoLicenseUrl},
    message:'Install the Alternative Styles library to read 99 original style guides and watch demos in Studio.',
  } : bundledAlternativeStyles({library:bundle}));
  if(community){
    const status=async()=>{
      const root=workspace(),state=installer.status(root);
      if(state.state==='downloading'||state.state==='error')return state;
      const catalog=await catalogFor(root);
      return catalog.localGuides?{...state,state:'ready'}:state;
    };
    route('GET','/api/studio/alternative-styles/install',status);
    route('POST','/api/studio/alternative-styles/install',async()=>{
      const root=workspace(),state=await status();
      if(state.state==='ready'||state.state==='downloading')return state;
      return installer.start(root);
    });
  }
  route('GET','/api/studio/alternative-styles',()=>catalogFor(workspace()));
  route('GET','/api/studio/alternative-styles/skill',async()=>{
    const catalog=await catalogFor(workspace());
    return readStyleDocument(catalog.library,'plugin/skills/lemo-opuscar/SKILL.md');
  });
  for(const [routeName,file] of Object.entries({guide:'STYLE.md',notes:'DEMO.md'})){
    route('GET','/api/studio/alternative-styles/:slug/'+routeName,async(_req,_url,{slug})=>{
      const catalog=await catalogFor(workspace());
      if(!catalog.entries.some(item=>item.id===slug)) throw fail(404,'Style guide is unavailable.');
      return readStyleDocument(catalog.library,'styles/'+slug+'/'+file);
    });
  }
  route('GET','/api/studio/alternative-styles/:slug/poster',async(req,_url,{slug},res)=>{
    const root=workspace(),{revision,entries}=await catalogFor(root);
    if(!entries.some(entry=>entry.id===slug&&entry.poster)) throw fail(404,'Style preview is unavailable.');
    const url=publisher+'media/films/'+slug+'/poster-1920.webp';
    const filename=createHash('sha256').update(url).digest('hex').slice(0,24)+'.webp';
    const cached=path.join(root,'asset-library','github','.cache','posters','lemo-opuscar',revision);
    const packaged=path.join(bundle,'posters');
    for(const dir of [cached,packaged]){
      const file=path.join(dir,filename),allowed=dir===cached?root:bundle;
      if(!isInside(file,allowed)||!await access(file).then(()=>true,()=>false)) continue;
      res.writeHead(200,{'Content-Type':'image/webp','Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff'});
      createReadStream(file).on('error',()=>res.destroy()).pipe(res);
      return;
    }
    await streamPreview(req,res,url,'image/webp');
  });
  route('GET','/api/studio/alternative-styles/:slug/video',async(req,_url,{slug},res)=>{
    const {entries}=await catalogFor(workspace());
    if(!entries.some(entry=>entry.id===slug&&entry.video)) throw fail(404,'Style video is unavailable.');
    await streamPreview(req,res,filmsBase+slug+'.mp4','video/mp4');
  });
  route('POST','/api/studio/film/:id/alternative-style',async(req,_url,{id})=>{
    const {style}=await readBody(req);
    const film=await eligible(id);
    if(!film) throw fail(404,'Film is unavailable.');
    const catalog=await catalogFor(workspace()),entry=catalog.entries.find(item=>item.id===style);
    if(!entry) throw fail(404,'Choose an available alternative style.');
    const file=path.join(film.path,'alternative-style.json');
    if(!isInside(file,film.path)) throw fail(403,'The style reference must stay inside the film.');
    const {name}=entry;
    writeJson(file,{source:'lemo-opuscar',style,name,revision:catalog.revision});
    return {name};
  });
}
