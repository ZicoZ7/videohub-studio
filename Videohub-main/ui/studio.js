import { initRail, communityLink } from './shell.js';
import { initStyles } from './studio-styles.js';

initRail({ studio: true });
document.getElementById('studio-header-actions').prepend(communityLink());

const element = (id) => document.getElementById(id);
const option = (value,label) => new Option(label,value);
const make = (tag,text,className) => {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  if(className) node.className=className;
  return node;
};
const humanLabel = (value) => value.replace(/([a-z])([A-Z])/g,'$1 $2').replaceAll('-',' ').replace(/^./,c=>c.toUpperCase());
const json = async (url) => {
  const response=await fetch(url);
  if(!response.ok) throw new Error((await response.json().catch(()=>({}))).error || 'VideoHub is unavailable.');
  return response.json();
};
const linuxRenderSetup=element('linux-render-setup');
if(linuxRenderSetup) json('/api/config').then(({capabilities,integrations})=>{
  linuxRenderSetup.hidden = capabilities?.platform !== 'linux' || !!integrations?.browser;
}).catch(()=>{ /* The app is still usable if diagnostics could not load. */ });
const statusPromise=json('/api/studio/status').then(status=>{
  for(const f of status.films) element('film').append(option(f.id,f.title||f.name));
  if(status.edition==='community'&&Array.isArray(status.styles)){
    for(const id of ['cast-style','sets-style']){
      for(const choice of [...element(id).options]) if(!status.styles.includes(choice.value)) choice.remove();
    }
  }
  return status;
}).catch(()=>({films:[],demo:null,sounds:[]}));
async function studioLibrary(style, withScenes = false) {
  const {films}=await statusPromise;
  const project=films.find(f=>f.name===style+'-library');
  if(project){
    try {
      const info=await json('/api/project/'+project.id+'/live');
      const scenes=withScenes?(await json('/api/project/'+project.id+'/scenes')).scenes:[];
      if(info.ok&&(!withScenes||scenes.length)) return {...info,scenes,projectId:project.id};
    } catch { }
  }
  return json('/api/studio/demos/'+encodeURIComponent(style)+'/preview');
}
const events = new EventSource('/api/events');
window.addEventListener('pagehide',()=>events.close());

const pages = new Map();
function showPage() {
  const id=location.hash==='#motions'?'styles':location.hash.slice(1);
  const active=['films','cast','locations','styles'].includes(id)?id:'transcribe';
  for(const tab of document.querySelectorAll('[data-tab]')){
    const selected=tab.dataset.tab===active;
    if(selected) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
    element(tab.dataset.tab).hidden=!selected;
  }
  if(!pages.has(active)){
    const init={cast:initCast,locations:initLocations,films:initFilms,styles:()=>initStyles(statusPromise)}[active];
    if(init) pages.set(active,init());
  }
}
window.addEventListener('hashchange',showPage);
showPage();

const input=element('media');
const drop=element('drop');
const form=element('transcription-form');
const work=element('work');
const meter=element('transcribe-progress');
const runButton=element('transcribe-button');
let file;
let player;
let objectUrl;
let working=false;
let currentResult=null;
let activeWord=-1;

function workStatus(message,error=false) {
  work.textContent=message;
  work.classList.toggle('error',error);
}

function choose(selected){
  if(working||!selected) return;
  file=selected;
  element('picked').textContent=file.name;
  element('result').hidden=true;
  element('empty').hidden=false;
  element('audio-tools').hidden=false;
  element('trim-start').value='0';
  element('trim-end').value='';
  element('trim-gain').value='0';
  element('edited-audio').hidden=element('edited-audio-link').hidden=true;
  currentResult=null;
  for(const media of [element('video'),element('audio')]){
    media.pause();
    media.removeAttribute('src');
    media.load();
    media.hidden=true;
  }
  if(objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl=URL.createObjectURL(file);
  const video=file.type.startsWith('video/')||/[.](mp4|mov|mkv|webm|avi|m4v|mpg|mpeg|3gp)$/i.test(file.name);
  player=element(video?'video':'audio');
  player.onerror=()=>{
    if(!working) workStatus('Browser playback is unavailable for this file. You can still transcribe it.');
  };
  player.src=objectUrl;
  player.hidden=false;
  runButton.disabled=false;
  workStatus('Ready to transcribe on this computer.');
}
input.addEventListener('change',()=>choose(input.files[0]));
for(const type of ['dragenter','dragover']) drop.addEventListener(type,event=>{
  event.preventDefault();
  if(!working) drop.classList.add('drag');
});
drop.addEventListener('dragleave',()=>drop.classList.remove('drag'));
drop.addEventListener('drop',event=>{
  event.preventDefault();
  drop.classList.remove('drag');
  choose(event.dataTransfer.files[0]);
});

function upload(media=file, endpoint='/api/studio/transcribe', extra={}, progress=workStatus, onRead){
  return new Promise((resolve,reject)=>{
    const params=new URLSearchParams({name:media.name,lang:element('language').value,...extra});
    const film=element('film').value;
    if(film&&!extra.effect) params.set('film',film);
    const xhr=new XMLHttpRequest();
    xhr.open('POST',endpoint+'?'+params);
    xhr.setRequestHeader('Content-Type','application/octet-stream');
    xhr.responseType='json';
    xhr.upload.addEventListener('progress',({loaded,total})=>{
      if(total>0 && onRead){
        const pct=Math.min(100,Math.floor(loaded/total*100));
        meter.value=pct;
        meter.setAttribute('aria-label','Reading local file');
      }
      if(total>0) progress('Reading local file · '+Math.floor(loaded/total*100)+'%');
    });
    xhr.upload.addEventListener('load',()=>{
      progress(onRead?'Preparing local transcription.':'Working on the audio.');
      onRead?.();
    });
    xhr.addEventListener('load',()=>{
      if(xhr.status===200&&xhr.response) resolve(xhr.response);
      else reject(new Error(xhr.response?.error||'VideoHub could not transcribe the file.'));
    });
    xhr.addEventListener('error',()=>reject(new Error('Could not reach VideoHub. Reopen the Studio launcher and try again.')));
    xhr.send(media);
  });
}
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!file||working) return;
  working=true;
  runButton.disabled=input.disabled=element('film').disabled=element('language').disabled=true;
  meter.hidden=false;
  meter.removeAttribute('value');
  meter.setAttribute('aria-label','Reading local file');
  workStatus('Reading local file.');
  const job=crypto.randomUUID();
  let done=false, pollTimer;
  const poll=async()=>{
    if(done) return;
    try{
      const state=await json('/api/studio/transcription-progress?job='+job);
      if(done) return;
      if(state?.phase==='download'){
        const pct=Math.floor(100*state.bytes/state.total);
        meter.value=pct;
        meter.setAttribute('aria-label','Downloading the Whisper model');
        workStatus('Downloading Whisper model: '+pct+'% ('+(state.bytes/1e6).toFixed(1)+' of '+(state.total/1e6).toFixed(1)+' MB)');
      }else if(state?.phase==='verify'||state?.phase==='transcribe'){
        meter.removeAttribute('value');
        const label=state.phase==='verify'?'Verifying the downloaded model':'Transcribing locally';
        meter.setAttribute('aria-label',label);
        workStatus(label+'…');
      }
    }catch{}
    if(!done) pollTimer=setTimeout(poll,250);
  };
  try{
    showTranscript(await upload(file,'/api/studio/transcribe',{job},workStatus,()=>{
      meter.removeAttribute('value');
      meter.setAttribute('aria-label','Preparing local transcription');
      poll();
    }));
    workStatus('Transcription finished.');
  }catch(error){
    workStatus(error.message,true);
  }finally{
    done=true;
    clearTimeout(pollTimer);
    meter.hidden=true;
    working=false;
    runButton.disabled=input.disabled=element('film').disabled=element('language').disabled=false;
  }
});

async function post(url,body){
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(result.error||'VideoHub could not save the change.');
  return result;
}
function setDownloads(files){
  const bar=element('downloads');
  bar.replaceChildren();
  for(const [name,url] of Object.entries(files)){
    const label={'transcript.txt':'Text','transcript.srt':'SRT','transcript.vtt':'VTT','transcript.json':'Whisper JSON','words.json':'Word timing JSON'}[name];
    if(!label||!url.startsWith('/api/studio/result/')) continue;
    const link=make('a',label,'button');
    link.href=url;
    link.download=name;
    bar.append(link);
  }
}
function setWord(index){
  activeWord=index;
  const current=currentResult.words[index];
  const last=currentResult.words.at(-1);
  element('word-editor').hidden=index<0;
  element('update-word').hidden=index<0;
  element('remove-word').hidden=!current;
  element('edit-word').value=current?.[2]||'';
  element('edit-start').value=current?.[0]??last?.[1]??0;
  element('edit-end').value=current?.[1]??Number(((last?.[1]??0)+.25).toFixed(3));
  for(const [i,button] of [...element('timeline').children].entries()) button.setAttribute('aria-pressed',String(i===index));
}
function renderTimeline(){
  const words=document.createDocumentFragment();
  for(const [index,[start,_end,word]] of currentResult.words.entries()){
    const button=make('button');
    button.type='button';
    const minutes=Math.floor(start/60);
    const seconds=(start%60).toFixed(2).padStart(5,'0');
    button.append(make('time',minutes+':'+seconds),document.createTextNode(word));
    button.addEventListener('click',()=>{
      setWord(index);
      if(player?.readyState>0) player.currentTime=start;
    });
    words.append(button);
  }
  element('timeline').replaceChildren(words);
}
function showTranscript(result){
  currentResult=result;
  element('empty').hidden=true;
  element('result').hidden=false;
  element('edit-status').textContent='';
  element('transcript-text').value=result.content.trim();
  setDownloads(result.files);
  const attach=element('attachment');
  attach.hidden=!result.film;
  attach.textContent=result.linked?'Word timings linked to the film.':'Draft saved with the film.';
  element('apply-label').hidden=!result.film;
  element('apply-timing').checked=false;
  if(result.film&&/^[0-9a-f]{12}$/.test(result.film)){
    const link=make('a',' Open film review');
    link.href='/studio.html#films';
    link.addEventListener('click',()=>{sessionStorage.setItem('vh-studio-film',result.film);});
    attach.append(link);
  }
  renderTimeline();
  setWord(-1);
}
element('new-word').addEventListener('click',()=>{
  setWord(currentResult.words.length);
  element('edit-word').focus();
});
element('update-word').addEventListener('click',()=>{
  const startInput=element('edit-start');
  const endInput=element('edit-end');
  const start=startInput.valueAsNumber;
  const end=endInput.valueAsNumber;
  const word=element('edit-word').value.trim();
  if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start||!word||/\s/.test(word)){
    element('edit-status').textContent='Enter one word and a valid start and end time.';
    return;
  }
  currentResult.words[activeWord]=[start,end,word];
  currentResult.words.sort((a,b)=>a[0]-b[0]);
  renderTimeline();
  setWord(-1);
  element('edit-status').textContent='Word updated. Save edits when you’re ready.';
});
element('remove-word').addEventListener('click',()=>{
  currentResult.words.splice(activeWord,1);
  renderTimeline();
  setWord(-1);
  element('edit-status').textContent='Word removed. Save edits when you’re ready.';
});
element('save-transcript').addEventListener('click',async()=>{
  const save=element('save-transcript');
  const status=element('edit-status');
  save.disabled=true;
  try{
    const data=await post('/api/studio/result/'+currentResult.id+'/edit',{
      script:element('transcript-text').value,words:currentResult.words,apply:element('apply-timing').checked,
    });
    setDownloads(data.files);
    status.textContent=data.applied?'Saved. The edited timing is now linked to the film.':'Saved as a new transcript revision.';
  }catch(error){status.textContent=error.message;}
  finally{save.disabled=false;}
});
element('film').addEventListener('change',()=>{
  element('load-transcript').disabled=!element('film').value;
});
element('load-transcript').addEventListener('click',async()=>{
  const button=element('load-transcript');
  button.disabled=true;
  try{
    const data=await post('/api/studio/film/'+element('film').value+'/transcript',{});
    showTranscript(data);
  }catch(error){workStatus(error.message,true);}
  finally{button.disabled=!element('film').value;}
});
element('export-sound').addEventListener('click',async()=>{
  if(!file||working) return;
  const button=element('export-sound');
  button.disabled=true;
  try{
    const result=await upload(file,'/api/studio/audio',{
      start:element('trim-start').value,end:element('trim-end').value,gain:element('trim-gain').value,
    });
    const url=result.files['audio-edit.wav'];
    const link=element('edited-audio-link');
    const audio=element('edited-audio');
    audio.src=link.href=url;
    link.download='audio-edit.wav';
    audio.hidden=link.hidden=false;
    workStatus('Edited WAV saved. You can play or download it.');
  }catch(error){workStatus(error.message,true);}
  finally{button.disabled=false;}
});

async function initFilms(){
  const films=element('library-film');
  const versions=element('library-version');
  const message=element('film-status');
  const review=element('film-review');
  const full=element('full-review');
  const catalog=new Map();
  let current;
  let request=0;
  function openSelected(){
    if(!current||!versions.value) return;
    const uri='/#/review/'+current.id+'/'+encodeURIComponent(versions.value);
    review.src=uri;
    review.hidden=false;
    full.href=uri;
    full.hidden=false;
  }
  async function selectFilm(){
    const pending=++request;
    const id=films.value;
    if(!id) return;
    try{
      message.textContent='Loading film…';
      const detail=await json('/api/project/'+id+'?lite=1');
      if(pending!==request) return;
      current={...detail,live:catalog.get(id)?.live};
      sessionStorage.setItem('vh-studio-film',id);
      versions.replaceChildren();
      if(current.live) versions.append(option('~live','Live build'));
      for(const output of detail.outputs||[]){
        if(output.role!=='broken') versions.append(option(output.rel,output.rel));
      }
      if(detail.latest&&!current.live) versions.value=detail.latest;
      message.textContent=versions.options.length?'':'This film has no preview or saved video yet.';
      review.hidden=full.hidden=!versions.options.length;
      openSelected();
    }catch(error){if(pending===request) message.textContent=error.message;}
  }
  try{
    const {projects}=await json('/api/projects');
    for(const film of projects){catalog.set(film.id,film);films.append(option(film.id,film.title||film.name));}
    const wanted=sessionStorage.getItem('vh-studio-film');
    if(projects.some(p=>p.id===wanted)) films.value=wanted;
    films.addEventListener('change',selectFilm);
    versions.addEventListener('change',openSelected);
    if(!projects.length){message.textContent='There are no films in the watched folders yet.';return;}
    await selectFilm();
    window.addEventListener('hashchange',()=>{
      const next=sessionStorage.getItem('vh-studio-film');
      if(location.hash==='#films'&&next&&films.value!==next&&projects.some(p=>p.id===next)){
        films.value=next;void selectFilm();
      }
    });
  }catch(error){message.textContent=error.message;}
}

function initFilmCast(){
  const stage=element('film-cast-stage');
  const character=element('film-cast-character'), outfit=element('film-cast-outfit');
  const action=element('film-cast-action'), expression=element('film-cast-expression');
  const gaze=element('film-cast-gaze'), angle=element('film-cast-angle');
  const mouth=element('film-cast-mouth'), blink=element('film-cast-blink'), handProp=element('film-cast-hand-prop');
  const accessory=element('film-cast-accessory');
  const build=element('film-cast-build'), height=element('film-cast-height');
  const play=element('film-cast-play'), save=element('film-cast-save');
  const roleAlternative=element('film-cast-role-alternative');
  const grid=element('film-cast-grid');
  const controls=[character,outfit,action,expression,gaze,angle,mouth,blink,handProp,accessory,build,height,play,save];
  let viewer, pending, animation=0, time=0;

  const settings=()=>({action:action.value,expression:expression.value,look:gaze.value,mouth:mouth.value,blink:blink.checked,showProp:handProp.checked,handProp:accessory.value==='auto'?undefined:accessory.value});
  const draw=()=>viewer.draw(time,settings(),angle.value);
  function stop(){
    cancelAnimationFrame(animation);
    animation=0;
    play.textContent='Animate';
    play.setAttribute('aria-pressed','false');
  }
  function selectPose(){
    stop();
    time=viewer.actions[action.value].sample;
    for(const button of grid.querySelectorAll('button')){
      button.setAttribute('aria-pressed',String(button.dataset.action===action.value));
    }
    draw();
  }
  function gallery(){
    const cards=[...action.options].map(({value:key,label})=>{
      const {sample}=viewer.actions[key];
      const card=make('button');
      const image=make('img');
      image.alt='';
      image.src=viewer.snapshot(sample,{...settings(),action:key},angle.value==='face'?0:angle.value);
      card.type='button';
      card.dataset.action=key;
      card.append(image,make('span',label));
      card.onclick=()=>{action.value=key;selectPose();};
      return card;
    });
    grid.replaceChildren(...cards);
    selectPose();
  }
  async function chooseCharacter(resetOutfit){
    stop();
    const person=viewer.cast[character.value];
    element('film-cast-name').textContent=person.name;
    element('film-cast-role').textContent=person.role+(person.posed?' · static model for background shots':'');
    roleAlternative.hidden=!person.animatedRole;
    roleAlternative.textContent=person.animatedRole?'Use '+viewer.cast[person.animatedRole].name+' for motion':'';
    if(resetOutfit){
      outfit.replaceChildren(...person.outfits.map(([label],index)=>option(index,label)));
      build.value='';
      height.value='';
      const previousAction=action.value;
      const available=person.posed?[['stand',{label:'Standing pose'}]]:Object.entries(viewer.actions);
      action.replaceChildren(...available.map(([key,{label}])=>option(key,label)));
      if(available.some(([key])=>key===previousAction)) action.value=previousAction;
    }
    for(const control of controls) control.disabled=true;
    try{
      await viewer.select(character.value,Number(outfit.value),{bodyType:build.value||undefined,height:height.value||undefined});
      gallery();
      element('cast-error').textContent='';
    }catch(error){
      element('cast-error').textContent='Could not load this 3D character. '+error.message;
    }finally{
      for(const control of controls) control.disabled=false;
      if(person.posed) for(const control of [action,expression,gaze,mouth,blink,handProp,accessory,build,play]) control.disabled=true;
      outfit.disabled=person.outfits.length<2;
    }
  }
  async function mount(){
    stage.textContent='Loading 3D Film cast…';
    const {ok,url}=await studioLibrary('3d-film');
    if(!ok) throw new Error('The 3D Film library preview is unavailable.');
    const frame=make('iframe');
    frame.title='3D Film character viewer';
    frame.src=new URL('cast.html',new URL(url,location.origin));
    await new Promise((resolve,reject)=>{
      frame.onload=()=>frame.contentWindow.VH_CAST ? resolve() : reject(new Error('The 3D cast viewer could not start.'));
      frame.onerror=()=>reject(new Error('The 3D cast viewer could not load.'));
      stage.replaceChildren(frame);
    });
    viewer=frame.contentWindow.VH_CAST;
    const animated=make('optgroup'), posed=make('optgroup');
    animated.label='Animated cast';
    posed.label='Standing extras';
    for(const [key,person] of Object.entries(viewer.cast)) (person.posed?posed:animated).append(option(key,person.name+' · '+person.role));
    character.replaceChildren(animated,posed);
    build.replaceChildren(option('','Character default'),...Object.entries(viewer.bodyBuilds).map(([id,spec])=>option(id,spec.label)));
    height.replaceChildren(option('','Character default'),...Object.keys(viewer.heights).map(id=>option(id,humanLabel(id))));
    for(const [select,entries] of [[action,viewer.actions],[expression,viewer.expressions],[gaze,viewer.headLooks]]){
      select.replaceChildren(...Object.entries(entries).map(([key,value])=>option(key,value.label ?? value.name ?? value)));
    }
    accessory.replaceChildren(option('auto','Follow action'),...Object.entries(viewer.accessories).map(([key,name])=>option(key,name)),option('','Empty hands'));
    await chooseCharacter(true);
  }
  character.onchange=()=>chooseCharacter(true);
  roleAlternative.onclick=()=>{
    character.value=viewer.cast[character.value].animatedRole;
    chooseCharacter(true);
  };
  outfit.onchange=build.onchange=height.onchange=()=>chooseCharacter(false);
  action.onchange=selectPose;
  expression.onchange=gaze.onchange=angle.onchange=mouth.onchange=blink.onchange=handProp.onchange=accessory.onchange=gallery;
  play.onclick=()=>{
    if(animation){stop();return;}
    const started=performance.now(), {seconds}=viewer.actions[action.value];
    play.textContent='Pause';
    play.setAttribute('aria-pressed','true');
    const tick=(now)=>{
      time=((now-started)/1000)%seconds;
      draw();
      animation=requestAnimationFrame(tick);
    };
    animation=requestAnimationFrame(tick);
  };
  save.onclick=()=>{
    const link=make('a');
    link.href=viewer.save();
    link.download='3d-film-'+character.value+'-'+action.value+'.png';
    link.click();
  };
  window.addEventListener('hashchange',()=>{if(location.hash!=='#cast') stop();});
  window.addEventListener('pagehide',stop,{once:true});
  return {show(){
    pending??=mount().catch(error=>{stage.textContent=error.message;pending=null;});
  },stop};
}

function initRocketboxCast(){
  const el=name=>element('rocket-cast-'+name);
  const select=el('character'),action=el('action'),play=el('play'),seek=el('seek'),save=el('save'),grid=el('grid');
  const view=el('view'),face=el('expression'),mouth=el('mouth'),gaze=el('gaze'),blink=el('blink'),inPlace=el('in-place');
  const busy=state=>{for(const c of [select,action,view,face,mouth,gaze,blink,inPlace,seek,play,save])c.disabled=state;};
  const saved=new Map();
  let module,scene,style,metadata,time=0,animation=0,epoch=0;
  const title=id=>id.split('_').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
  function stop(){
    cancelAnimationFrame(animation);animation=0;play.textContent='Animate';play.setAttribute('aria-pressed','false');
  }
  function draw(){
    if(!metadata)return;
    seek.value=time;el('time').textContent=time.toFixed(2)+' s';
    scene.draw(time,{action:action.value,angle:view.value,expression:face.value,mouth:mouth.value,gaze:gaze.value,blink:blink.checked,inPlace:inPlace.checked});
  }
  function selectAction(reposition=true){
    if(!metadata)return;
    stop();
    const duration=metadata.clips[action.value].seconds;
    seek.max=duration;
    time=reposition?(action.value==='idle'?0:duration*.43):0;
    for(const button of grid.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.action===action.value));
    draw();
  }
  function makeActions(){
    const options=[],tiles=[];
    for(const [category,ids] of Object.entries(module.actions)){
      const group=make('optgroup');group.label=category;
      for(const id of ids){
        if(!metadata.clips[id])continue;
        const label=title(id),o=option(id,label);group.append(o);
        const b=make('button',label,'button');b.type='button';b.dataset.action=id;
        b.title=category+' · '+metadata.clips[id].seconds.toFixed(2)+' s';
        b.onclick=()=>{action.value=id;selectAction();};tiles.push(b);
      }
      options.push(group);
    }
    const previous=action.value;action.replaceChildren(...options);if([...action.options].some(o=>o.value===previous))action.value=previous;
    grid.replaceChildren(...tiles);selectAction(false);
  }
  async function load(){
    stop();metadata=null;busy(true);
    const mine=++epoch,id=select.value,which=style;
    el('role').textContent='Loading the rig…';
    try{
      const current=await scene.select(which,id);if(mine!==epoch||!current)return;
      metadata=current;saved.set(which,id);
      el('name').textContent=title(id);
      el('role').textContent=current.label+' · '+(which==='ps2'?'Low detail':'Mid detail')+' · '+current.fingers+' finger bones · '+current.faceShapes+' facial shapes';
      element('cast-error').textContent='';makeActions();busy(false);
    }catch(e){if(mine!==epoch)return;el('role').textContent='';element('cast-error').textContent='Could not open the Rocketbox character. '+e.message;select.disabled=false;}
  }
  select.onchange=load;action.onchange=()=>selectAction();
  for(const c of [view,face,mouth,gaze,blink,inPlace])c.onchange=draw;
  seek.oninput=()=>{stop();time=Number(seek.value);draw();};
  play.onclick=()=>{
    if(animation){stop();return;}
    const duration=metadata?.clips[action.value]?.seconds??1;
    const started=performance.now(),offset=time>=duration-.03?0:time;
    play.textContent='Pause';play.setAttribute('aria-pressed','true');
    const pulse=now=>{
      if(element('cast').hidden||element('rocket-cast-preview').hidden){stop();return;}
      time=(offset+(now-started)*.001)%duration;draw();animation=requestAnimationFrame(pulse);
    };
    animation=requestAnimationFrame(pulse);
  };
  save.onclick=()=>{
    const a=make('a');a.href=scene.save();a.download=style+'-'+select.value+'-'+action.value+'.png';a.click();
  };
  window.addEventListener('hashchange',()=>{if(location.hash!=='#cast')stop();});
  window.addEventListener('pagehide',()=>{stop();scene?.dispose();},{once:true});
  return {stop,async show(next){
    const mine=++epoch;
    stop();busy(true);el('name').textContent='Rocketbox cast';el('role').textContent='Loading the rig…';
    try{
      module??=await import('/style-previews/rocketbox-cast-inspector.js');
      if(mine!==epoch)return;
      scene??=module.createInspector(el('canvas'));style=next;
      select.replaceChildren(...Object.entries(module.roster[next]).map(([id,outfit])=>option(id,title(id)+' · '+outfit)));
      select.value=saved.get(next)??'Business_Male_02';await load();
    }catch(e){if(mine===epoch)element('cast-error').textContent='Could not start the Rocketbox preview. '+e.message;}
  }};
}

async function initCast(){
  await statusPromise;
  try{
    const [{cast,basicCast,poses,moods,outfitNames,basicOutfitNames,bodyTypes,heightOptions,characterSvg},{animals,animalSvg}]=await Promise.all([
      import('/api/studio/library/cast.mjs'),import('/api/studio/library/animals.mjs'),
    ]);
    const id=element('character');
    const style=element('cast-style');
    const figure=element('art');
    const pose=element('pose');
    const mood=element('mood');
    const emotion=element('wojak-emotion');
    const exertion=element('wojak-exertion');
    const outfit=element('outfit');
    const bodyBuild=element('body-build');
    const bodyHeight=element('body-height');
    const mouth=element('mouth');
    const view=element('wojak-view');
    const primary=element('primary');
    const secondary=element('secondary');
    const blink=element('blink');
    const prop=element('prop');
    const animate=element('animate');
    const filmCast=initFilmCast();
    const rocketCast=initRocketboxCast();
    const referenceStyles=new Map();
    const usesLocalCast=value=>['wojak','wojak-pro','vice-city-pro'].includes(value);
    const isPro=value=>['wojak-pro','vice-city-pro'].includes(value);
    const localArt=()=>referenceStyles.get(style.value);
    let lastToonStyle;
    const roster=()=>localArt()?.cast??(style.value==='basic'?basicCast:cast);
    const animalRoster=()=>localArt()?.animals??animals;
    for(const value of moods) mood.append(option(value,humanLabel(value)));
    const embarrassed=option('embarrassed','Embarrassed');
    for(const [select,values] of [[bodyBuild,bodyTypes],[bodyHeight,heightOptions]]){
      select.append(option('','Character default'),...values.map(value=>option(value,humanLabel(value))));
    }
    for(const value of ['','closed','talk','wide','ee','oo']) mouth.append(option(value,value?humanLabel(value):'Follow expression'));
    let animation=0;
    let svg='';
    let phase=0;
    let effectTime=0;
    let outfitPalette=[];
    function renderPose(target,value,cycle){
      const {value:key}=id;
      const art=localArt()??{characterSvg,animalSvg};
      const isAnimal=Object.hasOwn(animalRoster(),key);
      if(isAnimal&&!art.paintCharacter){
        target.innerHTML=art.animalSvg(key,{pose:value,phase:cycle,blink:blink.checked,style:style.value});
        return;
      }
      const options={
        pose:value,mood:mood.value,mouth:mouth.value||undefined,blink:blink.checked,showProp:prop.checked,stride:cycle,style:style.value,
        emotionIntensity:emotion.valueAsNumber/100,exertion:exertion.valueAsNumber/100,effectTime,
        parts:{
          outfit:outfit.value,primary:primary.value,secondary:secondary.value,
          ...(bodyBuild.value && {bodyType:bodyBuild.value}),
          ...(bodyHeight.value && {height:bodyHeight.value}),
        },
      };
      if(art.paintCharacter){
        const canvas=target.firstElementChild?.localName==='canvas'?target.firstElementChild:make('canvas');
        if(canvas.parentElement!==target) target.replaceChildren(canvas);
        canvas.setAttribute('aria-label',(roster()[key]??animalRoster()[key]).name+' in '+humanLabel(value)+' pose');
        const thumbnail=target!==figure;
        const angle=thumbnail?'0.32':view.value;
        const closeUp=angle==='face'&&!isAnimal;
        const yaw=angle==='back'?Math.PI:angle==='side'?Math.PI/2:angle==='face'?.32:Number(angle);
        art.paintCharacter(canvas,key,{...options,thumbnail,yaw,closeUp});
      }else target.innerHTML=art.characterSvg(key,options);
    }
    function draw(){
      element('wojak-view-control').hidden=!localArt()?.paintCharacter;
      element('wojak-effects').hidden=!isPro(style.value);
      element('wojak-emotion-value').value=emotion.value+'%';
      element('wojak-exertion-value').value=exertion.value+'%';
      renderPose(figure,pose.value,phase);
      const isCanvas=figure.firstElementChild?.localName==='canvas';
      svg=isCanvas?'':figure.innerHTML;
      element('save-character').textContent=isCanvas?'Save PNG':'Save SVG';
    }
    function selectPose(){
      const moving=['walk','run','dance','wave','move','flight'].includes(pose.value);
      if(!moving&&animation) setAnimating(false);
      animate.disabled=!moving;
      animate.title=moving?'Animate the selected pose':'Choose a moving pose to animate';
      phase=0;
      effectTime=0;
      for(const card of element('pose-grid').querySelectorAll('button')){
        card.setAttribute('aria-pressed',String(card.dataset.pose===pose.value));
      }
      draw();
    }
    function gallery(){
      const cards=[...pose.options].map(({value,label})=>{
        const card=make('button');
        const thumb=make('span');
        renderPose(thumb,value,0);
        card.type='button';
        card.dataset.pose=value;
        card.append(thumb,make('span',label));
        card.addEventListener('click',()=>{pose.value=value;selectPose();});
        return card;
      });
      element('pose-grid').replaceChildren(...cards);
      selectPose();
    }
    function defaults(){
      const spec=roster()[id.value];
      if(spec){
        outfit.value=spec.outfit??'reference';
        bodyBuild.value='';
        bodyHeight.value='';
        if(spec.primary) primary.value=spec.primary;
        if(spec.secondary) secondary.value=spec.secondary;
        outfitPalette=[spec.primary,spec.secondary];
        prop.checked=true;
        emotion.value='100';
        exertion.value='0';
      }
      gallery();
    }
    function chooseCharacter(){
      const spec=roster()[id.value]||animalRoster()[id.value];
      const isAnimal=Object.hasOwn(animalRoster(),id.value);
      const closeUp=view.querySelector('[value="face"]');
      closeUp.disabled=isAnimal;
      if(isAnimal&&view.value==='face') view.value='0.32';
      element('character-name').textContent=spec.name;
      element('character-role').textContent=spec.role||spec.species;
      element('human-controls').hidden=isAnimal;
      const available=isAnimal?['idle','move',...(['bird','pelican','flamingo'].includes(spec.body)?['flight']:[])]:poses;
      pose.replaceChildren(...available.map(value=>option(value,humanLabel(value))));
      phase=0;
      blink.checked=false;
      mood.value='neutral';
      mouth.value='';
      defaults();
    }
    async function applyStyle(){
      const film=style.value==='3d-film',rocket=['ps2','3d-film-pro'].includes(style.value);
      for(const name of ['preview','controls','poses']){
        element('toon-cast-'+name).hidden=film||rocket;
        element('film-cast-'+name).hidden=!film;
        element('rocket-cast-'+name).hidden=!rocket;
      }
      element('cast-error').textContent='';
      if(rocket){setAnimating(false);filmCast.stop();await rocketCast.show(style.value);return;}
      rocketCast.stop();
      if(film){setAnimating(false);filmCast.show();return;}
      filmCast.stop();
      setAnimating(false);
      const selectedStyle=style.value;
      if(isPro(selectedStyle)) mood.append(embarrassed);
      else {
        if(mood.value==='embarrassed') mood.value='neutral';
        embarrassed.remove();
      }
      if(usesLocalCast(selectedStyle)&&!localArt()){
        style.disabled=true;
        element('toon-cast-controls').inert=true;
        element('toon-cast-poses').inert=true;
        try {
          const {ok,url}=await studioLibrary(selectedStyle);
          if(!ok) throw new Error('The library preview is unavailable.');
          const art=await import(new URL('wojak-cast.js',new URL(url,location.origin)));
          await art.prepareCast?.();
          referenceStyles.set(selectedStyle,art);
        } catch(error) {
          style.value='vice-city';
          await applyStyle();
          element('cast-error').textContent='Could not load the selected cast library. '+error.message;
          return;
        } finally {
          style.disabled=false;
          element('toon-cast-controls').inert=false;
          element('toon-cast-poses').inert=false;
        }
      }
      const selected=id.value, clothes=outfit.value;
      const rosterFamily=style=>['wojak','wojak-pro'].includes(style)?'wojak':style==='basic'?'basic':'vice';
      const changedRoster=rosterFamily(lastToonStyle)!==rosterFamily(style.value);
      const priorStyle=lastToonStyle;
      lastToonStyle=style.value;
      const humans=make('optgroup');
      const people=Object.entries(roster());
      humans.label='People · '+people.length;
      for(const [key,spec] of people){
        humans.append(option(key,spec.name+' · '+spec.role));
      }
      const critters=make('optgroup');
      const animalsForStyle=Object.entries(animalRoster());
      critters.label='Animals · '+animalsForStyle.length;
      for(const [key,spec] of animalsForStyle) critters.append(option(key,spec.name+' · '+spec.species));
      id.replaceChildren(humans,critters);
      const options=style.value==='basic'?basicOutfitNames:outfitNames;
      outfit.replaceChildren(...options.map(value=>option(value,humanLabel(value))));
      if(!changedRoster&&(Object.hasOwn(roster(),selected)||Object.hasOwn(animalRoster(),selected))){
        id.value=selected;
        outfit.value=options.includes(clothes)?clothes:roster()[selected]?.outfit??'';
        if(selectedStyle==='vice-city-pro'||priorStyle==='vice-city-pro') chooseCharacter();else gallery();
      }else chooseCharacter();
    }
    id.addEventListener('change',chooseCharacter);
    style.addEventListener('change',applyStyle);
    pose.addEventListener('input',selectPose);
    view.addEventListener('input',draw);
    for(const slider of [emotion,exertion]) {
      slider.addEventListener('input',draw);
      slider.addEventListener('change',gallery);
    }
    for(const node of [mood,bodyBuild,bodyHeight,mouth,blink,prop]){
      node.addEventListener('input',gallery);
    }
    outfit.addEventListener('input',()=>{
      if(usesLocalCast(style.value)){
        const next=localArt().outfitColors(roster()[id.value],outfit.value);
        for(const [i,color] of [primary,secondary].entries()){
          if(color.value===outfitPalette[i]) color.value=next[i];
        }
        outfitPalette=next;
      }
      gallery();
    });
    for(const node of [primary,secondary]){
      node.addEventListener('input',draw);
      node.addEventListener('change',gallery);
    }
    element('reset').addEventListener('click',defaults);
    function setAnimating(on) {
      if(!on&&animation) clearInterval(animation);
      const clocked=isPro(style.value);
      let last=performance.now();
      animation=on?setInterval(()=>{
        const now=performance.now();
        const elapsed=(now-last)/1000;
        last=now;
        if(element('cast').hidden) return;
        const rate=localArt()?.cycleRate?.(pose.value)??1.5;
        phase=(phase+rate*(clocked?elapsed:.05))%1;
        effectTime+=elapsed;
        draw();
      },clocked?33:50):0;
      animate.textContent=on?'Pause':'Animate';
      animate.setAttribute('aria-pressed',String(on));
    }
    animate.addEventListener('click',()=>setAnimating(!animation));
    window.addEventListener('pagehide',()=>setAnimating(false),{once:true});
    element('save-character').addEventListener('click',()=>{
      const canvas=figure.querySelector('canvas');
      const url=canvas?canvas.toDataURL('image/png'):URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
      const link=make('a');
      link.href=url;
      link.download=style.value+'-'+id.value+'-'+pose.value+(canvas?'.png':'.svg');
      link.click();
      if(!canvas) setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
    const requested=new URLSearchParams(location.search).get('style');
    if([...style.options].some(item=>item.value===requested)) style.value=requested;
    await applyStyle();
  }catch(error){
    element('cast-error').textContent='Could not load the character library. Reload VideoHub and try again.';
    console.error(error);
  }
}

async function initLocations(){
  await statusPromise;
  const status=element('location-status');
  const target=element('set-view');
  const location=element('location');
  const browse=element('sets-browse');
  const prop=element('location-prop');
  const style=element('sets-style');
  const look=element('set-look');
  const background=element('set-background');
  const color=element('set-color');
  const weather=element('set-weather');
  const review=element('review');
  const play=element('play-set');
  const list=element('sound-library');
  const player=element('sound-preview');
  const soundStatus=element('sound-status');
  const search=element('sound-search');
  const download=element('download-effect');
  let sounds=[];
  function renderSounds(){
    list.replaceChildren();
    const needle=search.value.trim().toLowerCase();
    for(const sound of sounds.filter(item=>item.name.includes(needle)||item.group.toLowerCase().includes(needle))){
      const button=make('button',humanLabel(sound.name.slice(0,-4)));
      button.type='button';
      button.title=sound.group;
      button.addEventListener('click',()=>{
        const path='/api/studio/sound/'+encodeURIComponent(sound.id);
        player.src=download.href=path;
        download.download=sound.name;
        player.hidden=download.hidden=false;
        player.play().catch(()=>{});
      });
      list.append(button);
    }
    if(!list.childElementCount) list.append(make('p','No sounds to show.','muted'));
  }
  async function refreshSounds(){
    try{
      const items=await json('/api/studio/sounds');
      // Prefer the shared copy when an older showcase still supplies the same built-in sound.
      sounds=[...new Map(items.map(item=>[item.name,item])).values()];
      renderSounds();
    }
    catch(error){soundStatus.textContent=error.message;}
  }
  search.addEventListener('input',renderSounds);
  element('add-effect').addEventListener('click',async()=>{
    const media=element('new-effect-file').files[0];
    const field=element('new-effect-name');
    const effect=field.value.trim().toLowerCase().replace(/\s+/g,'-');
    if(!media||!effect){soundStatus.textContent='Choose a file and give the reusable sound a name.';return;}
    const button=element('add-effect');
    button.disabled=true;
    try{
      await upload(media,'/api/studio/audio',{effect},message=>{soundStatus.textContent=message;});
      field.value='';
      element('new-effect-file').value='';
      search.value='';
      await refreshSounds();
      soundStatus.textContent='Sound added to the shared library.';
    }catch(error){soundStatus.textContent=error.message;}
    finally{button.disabled=false;}
  });
  void refreshSounds();
  let libraryRequest=0;
  let raf=0;
  let lastLocation=new URLSearchParams(window.location.search).get('location') ?? '';
  let lastProp='';
  function fitSetPreview(){
    const frame=target.querySelector('iframe');
    if(!frame) return;
    const scale=Math.min(target.clientWidth/Number(frame.width),target.clientHeight/Number(frame.height));
    frame.style.setProperty('--set-scale',scale);
  }
  const setResize=new ResizeObserver(fitSetPreview);
  setResize.observe(target);
  async function loadSets(){
    const ticket=++libraryRequest;
    const title=style.options[style.selectedIndex].text;
    const hasProps=['3d-film','wojak','wojak-pro','vice-city-pro'].includes(style.value);
    element('sets-browse-label').hidden=!hasProps;
    cancelAnimationFrame(raf);
    play.disabled=look.disabled=location.disabled=prop.disabled=browse.disabled=true;
    for(const name of ['background','color','weather']) element('set-'+name+'-label').hidden=true;
    play.textContent='Play shot';
    review.hidden=true;
    location.replaceChildren();
    prop.replaceChildren();
    target.replaceChildren(make('p','Loading the '+title+' set library…'));
    status.textContent='';
    try{
      const info=await studioLibrary(style.value,true);
      const {projectId,scenes}=info;
      if(ticket!==libraryRequest) return;
      if(!info.ok||!scenes.length) throw new Error('The live preview is unavailable.');
      if(projectId){
        review.href='/studio.html#films';
        review.onclick=()=>sessionStorage.setItem('vh-studio-film',projectId);
        review.hidden=false;
      }
      for(const [i,scene] of scenes.entries()){
        if(hasProps&&scene.name.startsWith('Prop · ')) prop.append(option(i,scene.name.slice('Prop · '.length)));
        else if(!hasProps||!scene.name.startsWith('Demo · ')) location.append(option(i,scene.name));
      }
      const restore=(select,name)=>{
        const match=[...select.options].find(item=>scenes[Number(item.value)].name===name);
        if(match) select.value=match.value;
      };
      restore(location,lastLocation);
      restore(prop,lastProp);
      if(!prop.options.length) browse.value='location';
      const propsMode=()=>hasProps&&browse.value==='prop';
      const showPicker=()=>{
        element('location-label').hidden=propsMode();
        element('prop-label').hidden=!propsMode();
      };
      showPicker();
      const frame=document.createElement('iframe');
      frame.title=title+' set preview';
      frame.width=info.w;
      frame.height=info.h;
      frame.dataset.loading='';
      frame.src=info.url;
      const find=()=>scenes[Number(propsMode()?prop.value:location.value)];
      let lookRequest=0;
      function still(){
        cancelAnimationFrame(raf);
        play.textContent='Play shot';
        const shot=find();
        frame.contentWindow.renderOut(Math.min(shot.t0+0.65,shot.t1-0.01));
      }
      async function applyLook(){
        const revision=++lookRequest;
        const shot=find();
        if(propsMode()) lastProp=shot.name;
        else lastLocation=shot.name;
        cancelAnimationFrame(raf);
        const nativeLocation=style.value==='wojak-pro'&&!propsMode()&&
          typeof frame.contentWindow.VH_SET_ENVIRONMENT==='function';
        const hasRoom=/Study|Bedroom|Hallway|Gym/.test(shot.name);
        const hasWindow=/Study|Bedroom|Hallway/.test(shot.name);
        const bold=(background.value||(!hasRoom||/Bold cream$/.test(shot.name)?'bold':'room'))==='bold';
        element('set-background-label').hidden=!nativeLocation;
        element('set-color-label').hidden=!(nativeLocation&&bold);
        element('set-weather-label').hidden=!(nativeLocation&&hasWindow&&!bold);
        status.textContent=look.value?'Loading '+look.options[look.selectedIndex].text.toLowerCase()+' lighting…':'';
        play.disabled=true;
        try{
          if(nativeLocation) await frame.contentWindow.VH_SET_ENVIRONMENT({
            lighting:look.value||undefined,backgroundMode:background.value||undefined,
            weather:weather.value||undefined,background:bold?color.value:undefined,
          },shot.t0);
          else if(frame.contentWindow.VH_SET_LOOK) await frame.contentWindow.VH_SET_LOOK(look.value,shot.t0);
          if(ticket===libraryRequest&&revision===lookRequest){
            still();
            delete frame.dataset.loading;
            target.querySelector('p')?.remove();
            status.textContent='';
            play.disabled=false;
          }
        }catch(error){
          if(ticket===libraryRequest&&revision===lookRequest){
            const loading=target.querySelector('p');
            if(loading) loading.textContent='The set preview could not draw this shot.';
            status.textContent=error.message;
            play.disabled=frame.hasAttribute('data-loading');
          }
        }
      }
      frame.addEventListener('load',async ()=>{
        const ready=()=>frame.contentWindow?.READY===true&&typeof frame.contentWindow.renderOut==='function';
        for(let i=0;i<240&&ticket===libraryRequest&&!ready();i++) await new Promise(resolve=>setTimeout(resolve,250));
        if(ticket!==libraryRequest) return;
        if(!ready()){
          target.querySelector('p').textContent='The set preview could not load.';
          return;
        }
        location.disabled=prop.disabled=false;
        browse.disabled=!prop.options.length;
        look.disabled=typeof frame.contentWindow.VH_SET_LOOK!=='function';
        location.onchange=prop.onchange=applyLook;
        browse.onchange=()=>{showPicker();void applyLook();};
        look.onchange=applyLook;
        background.onchange=color.onchange=weather.onchange=applyLook;
        void applyLook();
        play.onclick=()=>{
          if(play.textContent==='Pause'){still();return;}
          const shot=find();
          const start=performance.now();
          play.textContent='Pause';
          const draw=(now)=>{
            const time=shot.t0+(now-start)/1000;
            if(time>=shot.t1||element('locations').hidden){still();return;}
            frame.contentWindow.renderOut(time);
            raf=requestAnimationFrame(draw);
          };
          raf=requestAnimationFrame(draw);
        };
      },{once:true});
      target.append(frame);
      fitSetPreview();
    }catch(error){
      if(ticket===libraryRequest) target.replaceChildren(make('p',error.message));
    }
  }
  style.addEventListener('change',loadSets);
  const requested=new URLSearchParams(window.location.search).get('style');
  if([...style.options].some(item=>item.value===requested)) style.value=requested;
  await loadSets();
}

