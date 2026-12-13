import {spawnSync} from 'node:child_process';
import {access, copyFile, mkdir, mkdtemp, readFile, unlink, writeFile} from 'node:fs/promises';
import {constants} from 'node:fs';
import {basename, extname, join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';

import {ensureWhisperModel} from './whisper-model.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const workspace=join(root,'.video-workspace');
const tool=join(workspace,'tools','whisper');

function spawn(command,args,options={}){
  const result=spawnSync(command,args,{windowsHide:true,stdio:'inherit',...options});
  if(result.error) throw result.error;
  if(result.status!==0) throw new Error(basename(command)+' exited with status '+(result.status??result.signal));
  return result.stdout;
}

function picker(folder=false){
  if(process.platform!=='win32') throw new Error('Pass a local file path on this platform.');
  const dialog=folder
    ? "$d=New-Object Windows.Forms.FolderBrowserDialog; $d.Description='Choose a film folder, or cancel to save a standalone transcript'; if($d.ShowDialog() -eq 'OK'){[Console]::Write($d.SelectedPath)}"
    : "$d=New-Object Windows.Forms.OpenFileDialog; $d.Title='Choose a local video or audio file'; $d.Filter='Audio and video|*.wav;*.mp3;*.m4a;*.flac;*.ogg;*.opus;*.aac;*.wma;*.mp4;*.mov;*.mkv;*.webm;*.avi;*.m4v|All files|*.*'; if($d.ShowDialog() -eq 'OK'){[Console]::Write($d.FileName)}";
  return spawn('powershell.exe',['-NoProfile','-STA','-Command',
    '[Console]::OutputEncoding=New-Object System.Text.UTF8Encoding($false); Add-Type -AssemblyName System.Windows.Forms; '+dialog],
    {stdio:['ignore','pipe','inherit'],encoding:'utf8'}).trim();
}

async function readJson(file,fallback){
  try {return JSON.parse((await readFile(file,'utf8')).replace(/^\uFEFF/,''));}
  catch(error){if(error.code==='ENOENT') return fallback;throw error;}
}

function wordTimeline(segments,locale){
  const tokenizer=new Intl.Segmenter(locale==='auto'?undefined:locale,{granularity:'word'});
  return segments.flatMap((segment)=>{
    const chunks=segment.tokens.filter(({text})=>text&&!/^\[_.*\]$/.test(text));
    const text=chunks.map((token)=>token.text).join('');
    if(!text.trim()) return [];
    let offset=0;
    const coordinates=chunks.map((token)=>{
      const row={index:offset,until:offset+token.text.length,from:token.offsets.from,to:token.offsets.to};
      offset=row.until;
      return row;
    });
    const words=[];
    for(const item of tokenizer.segment(text)){
      const {segment:word,index,isWordLike}=item;
      if(!isWordLike){
        if(word.trim()&&words.length) words[words.length-1][2]+=word.trim();
        continue;
      }
      const current=coordinates.filter((row)=>row.index<index+word.length&&row.until>index&&row.from>=0&&row.to>=0);
      if(!current.length) continue;
      const previous=words.at(-1);
      // Prefer measured token offsets. A zero-length token gets a short editable hold.
      const from=Math.max(previous?.[1]??0,segment.offsets.from,...current.slice(0,1).map((row)=>row.from));
      const to=Math.max(from+30,Math.min(segment.offsets.to,current.at(-1).to));
      words.push([from/1000,to/1000,word]);
    }
    return words;
  }).sort((a,b)=>a[0]-b[0]);
}

async function attachFilm(film, source){
  const metadata=join(film,'.videohub','project.json');
  const current=await readJson(metadata,{});
  if(current.transcript?.file || await readJson(join(film,'words.json'),null)){
    console.log('Kept the transcript already linked in VideoHub.');
    return false;
  }
  const canonical=join(film,'voice','words.json');
  try {
    await copyFile(source,canonical,constants.COPYFILE_EXCL);
  } catch(error){
    if(error.code!=='EEXIST') throw error;
    console.log('Kept the existing voice/words.json.');
    return false;
  }
  await mkdir(join(film,'.videohub'),{recursive:true});
  await writeFile(metadata,JSON.stringify({...current,transcript:{...current.transcript,file:'voice/words.json'}},null,2)+'\n');
  console.log('Linked the draft word timing to the VideoHub timeline.');
  return true;
}

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  pick:{type:'boolean'},'choose-film':{type:'boolean'},'output-dir':{type:'string'},progress:{type:'boolean'},film:{type:'string'},lang:{type:'string',default:'auto'},
  device:{type:'string',default:'cpu'},report:{type:'string'},help:{type:'boolean'},
}});
if(values.help || (!values.pick&&!positionals.length)){
  console.log('node scripts/transcribe.mjs <video-or-audio> [--film <film folder>] [--lang en|auto] [--device cpu|gpu]');
  console.log('On Windows, use TRANSCRIBE.cmd to pick a local file.');
  process.exit(0);
}
if(positionals.length>1||!['cpu','gpu'].includes(values.device)) throw new Error('Choose one media file and use --device cpu or gpu.');
const input=positionals[0]??picker();
if(!input) process.exit(0);
await access(input);
const selectedFilm=values.film||(values['choose-film']?picker(true):null);
const film=selectedFilm?resolve(selectedFilm):null;
if(film){
  const config=await readJson(join(film,'film.json'),null);
  if(!config) throw new Error('Choose a film folder containing film.json.');
}

const override=process.env.WHISPER_CLI;
if(values.device==='gpu'&&!override) throw new Error('This install uses CPU. Set WHISPER_CLI to a GPU-enabled whisper-cli for GPU mode.');
const cli=override||join(tool,'Release','whisper-cli.exe');
await access(cli);
const cache=process.env.VIDEOHUB_WHISPER_CACHE;
let lastProgress=0;
function progress(data){
  if(!values.progress) return;
  const now=Date.now();
  if(data.phase==='download'&&data.bytes>0&&data.bytes<data.total&&now-lastProgress<180) return;
  lastProgress=now;
  process.stdout.write('VIDEOHUB_PROGRESS '+JSON.stringify(data)+'\n');
}
const model=process.env.WHISPER_MODEL||(cache?await ensureWhisperModel(cache,{onProgress:progress}):join(tool,'ggml-base-q5_1.bin'));
await access(model);
const parent=film?join(film,'voice'):(values['output-dir']||join(workspace,'transcripts'));
await mkdir(parent,{recursive:true});
const stem=basename(input,extname(input)).replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,40)||'media';
const out=await mkdtemp(join(parent,(film?'asr-':'')+stem+'-'));
const audio=join(out,'working.wav');
const prefix=join(out,'transcript');
try{
  spawn('ffmpeg',['-hide_banner','-loglevel','error','-nostdin','-protocol_whitelist','file,pipe','-i',resolve(input),'-map','0:a:0','-ac','1','-ar','16000','-c:a','pcm_s16le',audio]);
  const device=values.device==='cpu'?['-ng']:[];
  progress({phase:'transcribe'});
  spawn(cli,['-m',model,'-f',audio,'-l',values.lang,...device,'-ojf','-otxt','-osrt','-ovtt','-of',prefix]);
  const result=await readJson(prefix+'.json',null);
  if(!result?.transcription) throw new Error('Whisper did not return a transcription.');
  const timeline=wordTimeline(result.transcription,result.result?.language??values.lang);
  const timingFile=join(out,'words.json');
  await writeFile(timingFile,JSON.stringify(timeline,null,2)+'\n');
  const linked = Boolean(film && timeline.length && await attachFilm(film,timingFile));
  if(values.report) await writeFile(resolve(values.report), JSON.stringify({folder:out,linked}), {flag:'wx'});
  console.log('Transcript and timing files: '+out);
  if(film) console.log('Reload the VideoHub review tab to see the timeline.');
} finally {
  await unlink(audio).catch((error)=>{if(error.code!=='ENOENT') throw error;});
}

