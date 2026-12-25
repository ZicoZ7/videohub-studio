import {spawn} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {createInterface} from 'node:readline';
import {constants, createReadStream, createWriteStream} from 'node:fs';
import {access, copyFile, mkdir, mkdtemp, readFile, readdir, realpath, rename, rmdir, stat, unlink, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {isInside, TOOLS} from './util.js';
import {transcript as filmTranscript} from './transcript.js';
import {setupAlternativeStyles} from './alternative-styles.js';
import {readStudioEdition} from './studio-edition.js';
import {demoFolder,setupStudioDemos} from './studio-demos.js';

const modules = new Set(['cast.mjs','animals.mjs','neighborhood.mjs','support.mjs','performance.mjs']);
const downloads = new Set(['transcript.txt','transcript.srt','transcript.vtt','transcript.json','words.json']);
const extensions = new Set(['wav','mp3','m4a','flac','ogg','opus','aac','wma','mp4','mov','mkv','webm','avi','m4v','mpg','mpeg','3gp','aiff']);
const limit = 2 * 1024 * 1024 * 1024;
const fail = (code, message) => Object.assign(new Error(message), {code});
const json = async (file) => JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));

function runLocal(command, args, cwd, onProgress) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd, stdio:['ignore',onProgress?'pipe':'ignore','pipe'], windowsHide:true,
    });
    if(onProgress){
      const lines=createInterface({input:child.stdout,crlfDelay:Infinity});
      lines.on('line',line=>{
        if(!line.startsWith('VIDEOHUB_PROGRESS ')||line.length>180) return;
        try{
          const {phase,bytes,total}=JSON.parse(line.slice(18));
          if(phase==='verify'||phase==='transcribe') onProgress({phase});
          else if(phase==='download'&&Number.isSafeInteger(bytes)&&Number.isSafeInteger(total)&&bytes>=0&&total>0&&bytes<=total) onProgress({phase,bytes,total});
        }catch{}
      });
    }
    let diagnostic = '';
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk) => { diagnostic = (diagnostic + chunk).slice(-8192); });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) return resolve();
      if (/matches no streams|does not contain any stream|Stream map .* matches no streams/i.test(diagnostic)) {
        return reject(fail(422, 'This file has no readable audio track.'));
      }
      if (/Whisper model (?:download|failed verification)|fetch failed|TimeoutError/i.test(diagnostic)) {
        return reject(fail(503, 'Could not download or verify the local Whisper model. Connect to the internet and retry.'));
      }
      console.error('[studio transcription] ' + diagnostic.trim().split('\n').at(-1));
      reject(fail(422, 'Media processing failed. Check that the file opens locally and contains playable audio.'));
    });
  });
}

function streamFile(res, source, type, download) {
  res.writeHead(200, {
    'Content-Type':type, 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff',
    ...(download ? {'Content-Disposition':'attachment; filename="' + download + '"'} : {}),
  });
  createReadStream(source).on('error', () => res.destroy()).pipe(res);
}

export function setupStudio(route, {repo, workspace, projects, readBody}) {
  const tool = path.join(repo, 'scripts', 'transcribe.mjs');
  const assets = path.join(repo, 'templates', 'styles', 'vice-city');
  const results = new Map();
  let active = false;
  let transcriptionProgress = null;
  route('GET','/api/studio/transcription-progress',(_req,url)=>{
    const job=url.searchParams.get('job');
    return transcriptionProgress&&transcriptionProgress.job===job?transcriptionProgress.state:null;
  });

  async function eligible(id) {
    const p = projects().find((candidate) => candidate.id === id);
    if (!p || p.group || p.rootType === 'media') return null;
    try {
      const root = await realpath(p.root);
      const film = await realpath(p.path);
      if (!isInside(film, root)) return null;
      await Promise.all(['voice','.videohub'].map(async dir => {
        try {
          if (!isInside(await realpath(path.join(film,dir)),film)) throw new Error('Film path escapes its folder');
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
        }
      }));
      const marker = await realpath(path.join(film,'film.json'));
      return isInside(marker, film) && (await stat(marker)).isFile() ? {...p,path:film} : null;
    } catch { return null; }
  }

  const studioEdition=readStudioEdition(repo);
  setupAlternativeStyles(route,{workspace,eligible,readBody,community:studioEdition.edition==='community'});
  setupStudioDemos(route,repo);
  const motionStyles = {
    'arc-lockin-assets': ['ARC_LOCKIN_ASSETS.md', ['scene.mjs','assets.mjs','app-art.mjs','chart-catalog.mjs','VT323-Regular.ttf','gps-studies.mjs','home-focus-studies.mjs','arena-studies.mjs']],
    'diagram-motion': ['DIAGRAM_MOTION.md', ["bedding.mjs","boards.mjs","built-sound.mjs","built.mjs","draw.mjs","highway.mjs","kitchen.mjs","potatoes.mjs","references.mjs","stage.mjs"]],
    'gym-explainer': ['GYM_EXPLAINER.md', []],
    'paper-systems': ['PAPER_SYSTEMS.md', []],
    'glass-edit': ['GLASS_EDIT.md', ['scene.mjs','timing.mjs','optics.mjs','materials.mjs','sound.mjs']],
    'pixel-explain': ['PIXEL_EXPLAIN.md', ['scene.mjs','timing.mjs','sound.mjs']],
    'explainer-pro': ['EXPLAINER_PRO.md', ['scene.mjs','timing.mjs','sound.mjs']],
    'vox': ['VOX.md', ['scene.mjs','files.mjs','greenwich.mjs','people.mjs','timing.mjs','sound.mjs','land.mjs']],
  };
  for (const [id, [guideFile, modules]] of Object.entries(motionStyles)) {
    if (studioEdition.edition === 'community' && !studioEdition.styles.includes(id)) continue;
    const source = path.join(repo,'templates','styles',id);
    const guide = path.join(repo,'references',guideFile);
    route('GET','/api/studio/'+id+'/guide',async ()=>({text:await readFile(guide,'utf8')}));
    route('GET','/api/studio/'+id+'/:name',async (_req,_url,{name},res)=>{
      if(!modules.includes(name) && !(id==='arc-lockin-assets' && /^chart-[a-z0-9-]+[.]png$/.test(name))) throw fail(404,'Unknown motion study module.');
      const file=path.join(source,name);
      try { await access(file); } catch { throw fail(404,'Motion study preview is unavailable.'); }
      streamFile(res,file,name.endsWith('.ttf')?'font/ttf':name.endsWith('.png')?'image/png':'text/javascript; charset=utf-8');
    });
  }

  if (studioEdition.edition !== 'community' || studioEdition.styles.includes('gym-explainer')) {
    const directory = path.join(repo,'templates','styles','gym-explainer','webgl');
    const types = {'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
    const bundled = async (res,dir,name) => {
      const type=types[path.extname(name)];
      if(!type||!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$/.test(name))throw fail(404,'Unknown Gym resource.');
      const file=await realpath(path.join(directory,dir,name)).catch(()=>null);
      if(!file||!isInside(file,directory)||!(await stat(file)).isFile())throw fail(404,'Gym resource is unavailable.');
      streamFile(res,file,type);
    };
    route('GET','/api/studio/gym-explainer/webgl/:name',(_req,_url,{name},res)=>bundled(res,'',name));
    route('GET','/api/studio/gym-explainer/webgl/vendor/:name',(_req,_url,{name},res)=>bundled(res,'vendor',name));
  }

  // Approved reusable asset libraries; gate and contain files below bundled roots.
  {
    const anatomyTypes={'.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.glb':'model/gltf-binary','.json':'application/json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'};
    const libraries={'gym-explainer-pro':path.join(repo,'templates','styles','gym-explainer','pro'),'anatomy-assets':path.join(repo,'templates','styles','anatomy-assets')};
    for(const [id,dir] of Object.entries(libraries)){
      if(studioEdition.edition==='community' && !(id==='gym-explainer-pro'?studioEdition.styles.includes('gym-explainer'):['gym-explainer','explainer-pro','diagram-motion','3d-film','3d-film-pro','ps2'].some(style=>studioEdition.styles.includes(style))))continue;
      route('GET','/api/studio/'+id+'/(?<file>.+)',async (_req,_url,{file},res)=>{
        let parts;try{parts=decodeURIComponent(file).split('/')}catch{throw fail(404,'Unknown anatomy asset.');}
        if(parts.some(p=>!p||p==='.'||p==='..'||p.startsWith('.')||!/^[a-z0-9_.-]+$/i.test(p)))throw fail(404,'Unknown anatomy asset.');
        const type=anatomyTypes[path.extname(parts.at(-1)).toLowerCase()];if(!type)throw fail(404,'Unknown anatomy asset.');
        let source;try{const root=await realpath(dir);source=await realpath(path.join(root,...parts));if(!isInside(source,root)||!(await stat(source)).isFile())throw Error('Invalid asset');}catch{throw fail(404,'Anatomy asset is unavailable.');}
        streamFile(res,source,type);
      });
    }
  }

  async function soundFiles() {
    const library = new Map();
    const demo = projects().find(p => p.name === 'vice-city-library');
    const film = demo && await eligible(demo.id);
    const entries = [
      [demoFolder(repo,'vice-city'), 'sfx-library', 'Built-in'],
      ...(film ? [[film.path, 'sfx-library', 'Built-in']] : []),
      [workspace(), path.join('sounds','studio'), 'Shared library'],
    ];
    for (const [root, sub, group] of entries) {
      try {
        const directory = await realpath(path.join(root,sub));
        if (!isInside(directory,root)) continue;
        for (const entry of await readdir(directory,{withFileTypes:true})) {
          if (entry.isFile() && /^[a-z0-9-]+[.]wav$/.test(entry.name)) {
            const key=(group==='Built-in'?'original-':'shared-')+entry.name;
            library.set(key,{id:key,name:entry.name,group,file:path.join(directory,entry.name)});
          }
        }
      } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    return library;
  }

  route('GET', '/api/studio/sounds', async () =>
    [...(await soundFiles()).values()].map(({id,name,group})=>({id,name,group})));

  route('GET', '/api/studio/sound/:name', async (_req, _url, {name}, res) => {
    const sound = (await soundFiles()).get(name);
    if (!sound) throw fail(404, 'Sound effect is unavailable.');
    streamFile(res,sound.file,'audio/wav');
  });

  route('GET', '/api/studio/status', async () => {
    const options = await Promise.all(projects().map(p => eligible(p.id)));
    const films = options.filter(Boolean).map(({id, name, title}) => ({id,name,title}));
    return {films, demo:films.find(p => p.name === 'vice-city-library')?.id ?? null, ...studioEdition};
  });

  route('GET', '/api/studio/library/:name', async (_req, _url, {name}, res) => {
    if (!modules.has(name)) throw fail(404, 'Unknown library module.');
    const source = path.join(assets,name);
    try { await access(source); } catch { throw fail(503, 'The Vice City library is missing from this installation.'); }
    streamFile(res, source, 'text/javascript; charset=utf-8');
  });

  function remember(folder, film, format) {
    const id = randomUUID();
    results.set(id,{folder,film,format});
    if(results.size > 32) results.delete(results.keys().next().value);
    return id;
  }

  function links(id, format) {
    const names = format==='audio' ? ['audio-edit.wav'] : downloads;
    return Object.fromEntries([...names].map(file => [file,'/api/studio/result/' + id + '/' + file]));
  }

  route('GET', '/api/studio/result/:id/:name', async (_req, _url, {id,name}, res) => {
    const result = results.get(id);
    const allowed = result?.format==='audio' ? name==='audio-edit.wav' : downloads.has(name);
    if (!result || !allowed) throw fail(404, 'This download is unavailable. The original files remain in your workspace.');
    const folder = result.edited && name !== 'transcript.json' ? result.edited : result.folder;
    const source = path.join(folder,name);
    try { await access(source); } catch { throw fail(404, 'This file is missing.'); }
    if(result.format==='audio') streamFile(res,source,'audio/wav');
    else streamFile(res, source, 'application/octet-stream', name);
  });

  const stamp = (seconds, mark) => new Date(Math.round(seconds*1000)).toISOString().slice(11,23).replace('.',mark);
  function subtitles(words, web) {
    let current;
    const phrases=[];
    for(const [from,to,word] of words){
      if(!current || from-current[1]>0.65 || current[2].length>52){
        current=[from,to,''];
        phrases.push(current);
      }
      current[1]=to;
      current[2]+=(current[2]?' ':'')+word;
    }
    const body=phrases.map(([from,to,phrase],i)=>
      (web?'':(i+1)+'\n') + stamp(from,web?'.':',')+' --> '+stamp(to,web?'.':',')+'\n'+phrase).join('\n\n');
    return (web?'WEBVTT\n\n':'')+body+'\n';
  }

  route('POST', '/api/studio/result/:id/edit', async (req,_url,{id}) => {
    const result=results.get(id);
    if(!result || result.format!=='transcript') throw fail(404,'This transcription session is unavailable.');
    const {script, words, apply}=await readBody(req)||{};
    if(typeof script!=='string' || script.length>1e6 || !Array.isArray(words) || words.length>100000 || typeof apply!=='boolean'){
      throw fail(400,'Provide a script and valid word timing.');
    }
    let previous=0;
    for(const entry of words){
      if(!Array.isArray(entry) || entry.length!==3) throw fail(400,'Each word needs a start, end, and text.');
      const [from,to,word]=entry;
      if(!Number.isFinite(from)||!Number.isFinite(to)||from<previous||to<=from||to>=86400||
        typeof word!=='string'||!word.trim()||word.length>160||/\s/.test(word.trim())){
        throw fail(400,'Use one word per row and keep times in order. Each end must be after its start.');
      }
      previous=from;
      entry[2]=word.trim();
    }
    const film=apply && result.film ? await eligible(result.film.id) : null;
    if(apply && (!film || !words.length)) throw fail(400,'An attached film and word timing are required.');
    const revision=await mkdtemp(path.join(result.folder,'revision-'));
    const draft=path.join(revision,'words.json');
    const saved=JSON.stringify(words,null,2)+'\n';
    await Promise.all([
      writeFile(path.join(revision,'transcript.txt'),script),
      writeFile(draft,saved),
      writeFile(path.join(revision,'transcript.srt'),subtitles(words,false)),
      writeFile(path.join(revision,'transcript.vtt'),subtitles(words,true)),
    ]);
    result.edited=revision;
    if(film){
      const relative=path.relative(film.path,draft);
      if(!isInside(draft,film.path)) throw fail(400,'The edited timing is outside the film.');
      const target=path.join(film.path,'.videohub','project.json');
      await mkdir(path.dirname(target),{recursive:true});
      const previous=await json(target).catch(error => { if(error.code==='ENOENT') return {}; throw error; });
      const writing=path.join(path.dirname(target),'studio-'+randomUUID()+'.tmp');
      try{
        await writeFile(writing,JSON.stringify({...previous,transcript:{...previous.transcript,file:relative.split(path.sep).join('/')}},null,2)+'\n',{flag:'wx'});
        await rename(writing,target);
      }finally{await unlink(writing).catch(error=>{if(error.code!=='ENOENT') throw error;});}
    }
    return {applied:Boolean(film), files:links(id,'transcript')};
  });

  route('POST', '/api/studio/film/:id/transcript', async (_req,_url,{id}) => {
    const film=await eligible(id);
    if(!film) throw fail(404,'That film folder is unavailable.');
    const metadata=await json(path.join(film.path,'.videohub','project.json')).catch(error=>{
      if(error.code==='ENOENT') return {};
      throw error;
    });
    if(metadata.transcript?.file&&!isInside(path.resolve(film.path,metadata.transcript.file),film.path)){
      throw fail(400,'The existing transcript is outside the film.');
    }
    const existing=filmTranscript(film);
    if(!existing.ok) throw fail(404,'This film has no saved transcript yet.');
    if(!isInside(path.resolve(film.path,existing.source),film.path)) throw fail(400,'The existing transcript is outside the film.');
    const words=existing.words.map(([a,b,w])=>[Math.max(0,a-existing.offset),Math.max(0,b-existing.offset),w]).filter(([a,b])=>b>a);
    const source=path.resolve(film.path,existing.source);
    const scriptPath=path.join(path.dirname(source),'transcript.txt');
    const savedScript=isInside(scriptPath,film.path) ? await readFile(scriptPath,'utf8').catch(()=>null) : null;
    const content=savedScript??(existing.phrases.length?existing.phrases.map(row=>row[2]).join('\n'):words.map(row=>row[2]).join(' '));
    const parent=path.join(film.path,'voice');
    await mkdir(parent,{recursive:true});
    const folder=await mkdtemp(path.join(parent,'asr-review-'));
    await Promise.all([
      writeFile(path.join(folder,'transcript.txt'),content),
      writeFile(path.join(folder,'words.json'),JSON.stringify(words,null,2)+'\n'),
      writeFile(path.join(folder,'transcript.srt'),subtitles(words,false)),
      writeFile(path.join(folder,'transcript.vtt'),subtitles(words,true)),
      writeFile(path.join(folder,'transcript.json'),JSON.stringify({source:existing.source,words},null,2)+'\n'),
    ]);
    const resultId=remember(folder,film,'transcript');
    return {id:resultId,content,words,linked:false,film:id,files:links(resultId,'transcript')};
  });

  async function withFile(req,url,processMedia){
    if (active) throw fail(409, 'A media job is already running. Try again when it finishes.');
    if (req.headers['content-type'] !== 'application/octet-stream') throw fail(415, 'Choose a local audio or video file.');
    const size = Number(req.headers['content-length']);
    if (!Number.isSafeInteger(size) || size < 1) throw fail(400, 'Choose a nonempty media file.');
    if (size > limit) throw fail(413, 'This file is larger than 2 GB.');
    const name = url.searchParams.get('name') || '';
    const ext = path.extname(name).slice(1).toLowerCase();
    if (!extensions.has(ext) || name.length > 250 || /[\\/:\u0000-\u001f]/.test(name)) throw fail(415, 'Choose a supported video or audio file.');
    const requested = url.searchParams.get('film');
    active = true;
    let staging;
    let input;
    try {
      const film = requested ? await eligible(requested) : null;
      if (requested && !film) throw fail(404, 'That film folder is unavailable. Reload the page and choose it again.');
      const drop = path.join(workspace(),'tmp','studio');
      if(!isInside(drop,workspace())) throw fail(400,'Studio storage must be inside the VideoHub workspace.');
      await mkdir(drop,{recursive:true});
      staging=await mkdtemp(path.join(drop,'media-'));
      const stem=path.basename(name,path.extname(name)).replace(/[^\p{L}\p{N}_-]/gu,'-').slice(0,40)||'media';
      input=path.join(staging,'upload-'+stem+'.'+ext);
      let received=0;
      const measure=new Transform({transform(buffer,_encoding,callback){
        received+=buffer.length;
        callback(received>limit?fail(413,'This file is larger than 2 GB.'):null,buffer);
      }});
      await pipeline(req,measure,createWriteStream(input,{flags:'wx'}));
      return await processMedia({input,staging,film,stem});
    }finally{
      try{
        for(const temporary of [input, staging&&path.join(staging,'result.json'),staging&&path.join(staging,'sound.wav')]){
          if(temporary) await unlink(temporary).catch(error=>{if(error.code!=='ENOENT') throw error;});
        }
        if(staging) await rmdir(staging);
      }catch(error){console.error('[studio cleanup] '+error.code);}
      active=false;
    }
  }

  const requireMediaTools = () => {
    if (process.env.VIDEOHUB_MEDIA_SETUP === 'member' && (TOOLS.ffmpeg === 'ffmpeg' || TOOLS.ffprobe === 'ffprobe')) {
      throw fail(503, 'FFmpeg and FFprobe are required. Click Set up video and audio tools at the top of Studio to install them automatically.');
    }
  };
  route('POST', '/api/studio/transcribe', (req,url)=>{
    requireMediaTools();
    const lang=url.searchParams.get('lang')||'auto';
    if(!['auto','en'].includes(lang)) throw fail(400,'Choose Auto-detect or English.');
    return withFile(req,url,async ({input,staging,film})=>{
      try{await access(tool);}catch{throw fail(503,'Local Whisper is unavailable from this installation.');}
      const job=url.searchParams.get('job');
      const track=typeof job==='string'&&/^[a-f0-9-]{36}$/i.test(job);
      const report=state=>{if(track) transcriptionProgress={job,state};};
      report({phase:'prepare'});
      const manifest=path.join(staging,'result.json');
      const output=path.join(workspace(),'transcripts');
      if (!isInside(output,workspace())) throw fail(400,'Transcript output must stay inside your workspace.');
      try{
        await runLocal(process.execPath,[tool,input,'--lang',lang,'--report',manifest,...(track?['--progress']:[]),...(film?['--film',film.path]:['--output-dir',output])],path.dirname(tool),track?report:undefined);
      }finally{if(transcriptionProgress?.job===job) transcriptionProgress=null;}
      const {folder,linked}=await json(manifest);
      const [content,words]=await Promise.all([readFile(path.join(folder,'transcript.txt'),'utf8'),json(path.join(folder,'words.json'))]);
      const id=remember(folder,film,'transcript');
      return {id,content,words,linked,film:film?.id??null,files:links(id,'transcript')};
    });
  });

  route('POST', '/api/studio/audio', (req,url)=>{
    requireMediaTools();
    const start=Number(url.searchParams.get('start')||'0');
    const end=url.searchParams.get('end') ? Number(url.searchParams.get('end')) : null;
    const gain=Number(url.searchParams.get('gain')||'0');
    const effect=url.searchParams.get('effect');
    if(!Number.isFinite(start)||start<0||start>86400||(end!==null&&(!Number.isFinite(end)||end<=start||end>86400))||
      !Number.isFinite(gain)||gain<-36||gain>12) throw fail(400,'Choose a valid trim range and a gain from −36 to +12 dB.');
    if(effect&&!/^[a-z0-9][a-z0-9-]{0,69}$/.test(effect)) throw fail(400,'Use a name with letters, numbers, and hyphens.');
    return withFile(req,url,async ({input,staging,film,stem})=>{
      const temp=path.join(staging,'sound.wav');
      await runLocal(TOOLS.ffmpeg,[
        '-hide_banner','-loglevel','error','-nostdin','-protocol_whitelist','file,pipe',
        '-ss',String(start),'-i',input,'-map','0:a:0',...(end===null?[]:['-t',String(end-start)]),
        '-af','volume='+gain+'dB','-ar','48000','-c:a','pcm_s16le',temp,
      ],staging);
      if((await stat(temp)).size<100) throw fail(422,'The trim range contains no audio.');
      if(effect){
        const library=path.join(workspace(),'sounds','studio');
        if(!isInside(library,workspace())) throw fail(400,'The shared sound folder must be inside the workspace.');
        await mkdir(library,{recursive:true});
        try{await copyFile(temp,path.join(library,effect+'.wav'),constants.COPYFILE_EXCL);}
        catch(error){if(error.code==='EEXIST') throw fail(409,'That sound name is already in the library. Choose a new name.');throw error;}
        return {added:true};
      }
      const parent=film?path.join(film.path,'voice'):path.join(workspace(),'transcripts');
      if(!isInside(parent,film?.path??workspace())) throw fail(400,'The audio output must stay inside your workspace.');
      await mkdir(parent,{recursive:true});
      const folder=await mkdtemp(path.join(parent,'sound-'+stem+'-'));
      await copyFile(temp,path.join(folder,'audio-edit.wav'),constants.COPYFILE_EXCL);
      return {files:links(remember(folder,film,'audio'),'audio')};
    });
  });

  return {busy:() => active};
}
