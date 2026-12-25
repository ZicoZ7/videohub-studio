import {renderMarkdown} from './markdown.js';

const mainStyles=[
  ['basic','Basic'],['vice-city','Vice City'],['vice-city-pro','Vice City Pro'],['3d-film','3D Film'],['wojak','Wojak Basic'],['wojak-pro','Wojak Pro'],
  ['glass-edit','Glass Edit'],
  ['pixel-explain','Pixel Explain'],
  ['vox','Vox'],
  ['explainer-pro','Explainer Pro'],
  ['diagram-motion','Diagram Motion'],
  ['paper-systems','Paper Systems'],
  ['3d-film-pro','3D Film Pro'],
  ['ps2','PS2'],
  ['gym-explainer','Gym Explainer'],['arc-lockin-assets','arc LockIn Assets'],
];
const gymFilmSlugs={
  'cable-pushdown':'gym-explainer-cable-ratios',
  'bench-split':'gym-explainer-bench-comparison',
  'curl-nordic':'gym-explainer-curl-vs-nordic',
  'pull-up':'gym-explainer-pull-up-compare',
  'dumbbell-press':'gym-explainer-dumbbell-press',
};
function silentClock(seconds){
  const rate=8000,n=Math.ceil(seconds*rate)*2,b=new Uint8Array(n+44),d=new DataView(b.buffer);
  for(const [off,word] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']])for(let i=0;i<word.length;i++)b[off+i]=word.charCodeAt(i);
  for(const [off,value] of [[4,n+36],[16,16],[24,rate],[28,rate*2],[40,n]])d.setUint32(off,value,true);
  for(const [off,value] of [[20,1],[22,1],[32,2],[34,16]])d.setUint16(off,value,true);
  return b;
}
async function gymProjectMotion(study, hair){

  const slug=gymFilmSlugs[study];
  if(!slug)return null;
  let project,live;
  try{
    project=await request('/api/find?q='+encodeURIComponent(slug));
    if(/^[a-f0-9]{12}$/i.test(project?.id||''))live=await request('/api/project/'+project.id+'/live');
  }catch{/* The app includes these films for new installs. */}
  if(!live?.ok||live.page!=='gym-3d/index.html'||!(live.dur>0&&live.fps>0))live=null;
  const bundled={'bench-split':['bench.html',87.87],'cable-pushdown':['cable.html',69],'curl-nordic':['nordic.html',74],'pull-up':['pull-up.html',55],'dumbbell-press':['dumbbell-study.html',51]};
  const [name,full]=bundled[study];
  const duration=live?.dur||full, fps=live?.fps||30;

  const suffix=hair==='on'?'?hair=on':'';
  const source=(live?'/live/'+project.id+'/gym-3d/index.html':'/api/studio/gym-explainer/webgl/'+name)+suffix, settings={study,fps:fps,duration,durationInFrames:Math.round(fps*duration)};
  return {settings,width:720,height:1280,mix:()=>silentClock(duration),create(canvas){
    const frame=element('iframe'),ctx=canvas.getContext('2d');
    frame.hidden=true;frame.title='Local Gym Explainer scene';frame.src=source;
    let child;
    const ready=new Promise((resolve,reject)=>{
      const deadline=Date.now()+20000;
      const timer=setInterval(()=>{
        const win=frame.contentWindow;
        if(win?.READY===true&&typeof win.renderOut==='function'){
          const c=frame.contentDocument?.querySelector('canvas');
          if(c){child={win,c};clearInterval(timer);resolve();}
        }else if(Date.now()>deadline){clearInterval(timer);reject(Error('The 3D Gym Explainer scene did not load.'));}
      },75);
    });
    document.body.append(frame);
    return {ready,dispose(){frame.remove();},drawFrame(i){
      child.win.renderOut(Math.min(duration-1/settings.fps,i/settings.fps));
      ctx.clearRect(0,0,720,1280);
      ctx.drawImage(child.c,0,0,720,1280);
    }};
  }};
}

async function paperSystemsMotion(study) {
  const base='/style-previews/paper-systems/';
  const {paperSystemsMix}=await import('/style-previews/paper-systems/sound.mjs');
  const palette=study==='sky-blue'?study:'orange';
  const settings={study:palette,fps:30,duration:60,durationInFrames:1800};
  return {settings,width:720,height:1280,mix:paperSystemsMix,create(canvas){
    const iframe=element('iframe'), ctx=canvas.getContext('2d');
    iframe.hidden=true;iframe.title='Market Loop';iframe.src=base+'index.html?palette='+palette;
    let child,timer;
    const ready=new Promise((resolve,reject)=>{
      const deadline=Date.now()+15000;
      timer=setInterval(()=>{
        const win=iframe.contentWindow;
        const source=iframe.contentDocument?.querySelector('canvas');
        if(win?.READY===true&&typeof win.renderOut==='function'&&source){
          clearInterval(timer);child={win,source};resolve();
        }else if(Date.now()>deadline){
          clearInterval(timer);reject(Error('Market Loop did not load.'));
        }
      },50);
    });
    document.body.append(iframe);
    return {ready,dispose(){clearInterval(timer);iframe.remove();},drawFrame(i){
      child.win.renderOut(Math.max(0,Math.min(settings.durationInFrames-1,i))/settings.fps);
      ctx.drawImage(child.source,0,0,720,1280);
    }};
  }};
}

async function anatomyMotion(study,presentation,sex='male'){
  const {anatomyStudies,createAnatomyScene}=await import('/api/studio/anatomy-assets/scene.mjs');
  const key=study.slice('anatomy:'.length),preset=anatomyStudies[key];if(!preset)throw Error('Unknown anatomy study.');
  const settings={...preset,study:key,presentation,sex:preset.sexes?.includes(sex)?sex:preset.sexes?.[0]??'male'};return {settings,width:720,height:1280,create:createAnatomyScene,mix:()=>silentClock(settings.duration)};
}

const motionStudies = {
  'arc-lockin-assets': {
    detail:'Opt-in branded spatial UI, native synthetic health charts and Arc mascot',
    defaultStudy:'overview',
    async load(study,{cardMode='glass'}={}) {
      const {arcStudies,createArcAssetsScene}=await import('/api/studio/arc-lockin-assets/scene.mjs');
      const settings={...arcStudies[study],cardMode};
      return {settings,width:720,height:1280,create:createArcAssetsScene,mix:()=>silentClock(settings.duration)};
    },
  },
  'paper-systems': {detail:'Market Loop · 60-second showcase',defaultStudy:'orange',load:paperSystemsMotion},
  'gym-explainer': {
    detail:'3D Pro anatomical rig and 3D Basic full exercise films',defaultStudy:'bench-split',
    async load(study,{hair,gymMode='pro',sex='male'}={}){
      if(gymMode==='pro'){
        const {gymProStudies,createGymProScene}=await import('/api/studio/gym-explainer-pro/scene.mjs');
        const selected=gymProStudies[study];if(!selected)throw Error('Choose a 3D Pro study.');
        const settings={...selected,study,sex};return {settings,width:720,height:1280,create:createGymProScene,mix:()=>silentClock(settings.duration)};
      }
      const film=await gymProjectMotion(study,hair);
      if(!film)throw Error('This Basic film is unavailable. Check its Live code button in Films.');
      return film;
    },
  },
  '3d-film-pro': {
    detail:'3D Film cinematography with Microsoft Rocketbox cast and performance',defaultStudy:'cast',
    async load(){
      const {createFilmProScene,filmProSettings,filmProSilence}=await import('/style-previews/3d-film-pro-preview.js');
      return {settings:filmProSettings,width:960,height:540,create:createFilmProScene,mix:filmProSilence};
    },
  },
  ps2: {
    detail:'Retro 3D cutscenes & location montages',
    defaultStudy:'montage',
    async load(study) {
      const {ps2Studies,createPS2Scene,ps2Mix,preparePS2Cast}=await import('/style-previews/ps2-preview.js');
      await preparePS2Cast('/style-previews/ps2-cast/');
      const settings=ps2Studies[study];
      return {settings,width:settings.width,height:settings.height,create:createPS2Scene,mix:ps2Mix};
    },
  },

  'explainer-pro': {
    detail:'Object-led cinematic explainers',
    defaultStudy:'flask',
    async load(study,{sex}={}) {
      if(study.startsWith('anatomy:'))return anatomyMotion(study,'explainer',sex);
      const [scene,sound] = await Promise.all([
        import('/api/studio/explainer-pro/scene.mjs'),import('/api/studio/explainer-pro/sound.mjs'),
      ]);
      return {settings:scene.explainerProStudies[study].settings,width:720,height:1280,
        create:scene.createExplainerProScene,mix:sound.explainerProMix};
    },
  },
  'diagram-motion': {
    detail:'Six original scene builds and optional anatomy',
    defaultStudy:'bedding',
    async load(study,{sex}={}) {
      if(study.startsWith('anatomy:'))return anatomyMotion(study,'diagram',sex);
      const [scene,sound] = await Promise.all([
        import('/api/studio/diagram-motion/built.mjs'),import('/api/studio/diagram-motion/built-sound.mjs'),
      ]);
      return {settings:scene.builtStudies[study],width:720,height:1280,
        create:scene.createDiagramMotionBuild,mix:sound.builtStudyMix};
    },
  },
  'glass-edit': {
    detail:'Product demos & tech explainers',
    defaultStudy:'launch',
    async load(study) {
      const [scene, sound] = await Promise.all([
        import('/api/studio/glass-edit/scene.mjs'),
        import('/api/studio/glass-edit/sound.mjs'),
      ]);
      const vertical = study === 'workflow';
      return {
        settings: vertical ? scene.glassEditWorkflow : scene.glassEditDemo,
        width: vertical ? 720 : 1280, height: vertical ? 1280 : 720,
        create: scene.createGlassEditScene, mix: sound.glassEditMix,
      };
    },
  },
  'pixel-explain': {
    detail:'Pixel characters & paper-cut explainers',
    defaultStudy:'market',
    async load(study) {
      const [scene, sound] = await Promise.all([
        import('/api/studio/pixel-explain/scene.mjs'),
        import('/api/studio/pixel-explain/sound.mjs'),
      ]);
      return {settings: study === 'layout' ? scene.pixelExplainLayout : scene.pixelExplainDemo, width: 540, height: 960,
        create: scene.createPixelExplainScene, mix: sound.pixelExplainMix};
    },
  },
  'vox': {
    detail:'Editorial collage and animated evidence',
    defaultStudy:'collage',
    async load(study) {
      const [scene, sound] = await Promise.all([
        import('/api/studio/vox/scene.mjs'),
        import('/api/studio/vox/sound.mjs'),
      ]);
      const settings = {collage:scene.voxCollage, cyanotype:scene.voxCyanotype, funicular:scene.voxFunicular, files:scene.voxFiles, greenwich:scene.voxGreenwich, people:scene.voxPeople}[study];
      return {settings, width: 540, height: 960,
        create: scene.createVoxScene, mix: sound.voxMix};
    },
  },
};
const byId=id=>document.getElementById(id);
const element=(type,text)=>{
  const node=document.createElement(type);
  if(text) node.textContent=text;
  return node;
};

async function request(url,body) {
  const response=await fetch(url,body&&{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await response.json();
  if(!response.ok) throw new Error(result.error||'Style library is unavailable.');
  return result;
}

function image(url,name='') {
  const img=element('img');
  img.alt=name;img.src=url;img.decoding='async';img.loading='lazy';
  return img;
}

function motionPreview(id, name, studyPreview){
  const get=part=>byId(id+'-'+part);
  const dialog=get('preview'),canvas=get('canvas'),play=get('play'),seek=get('seek');
  const guide=get('guide'),doc=get('document'),feedback=get('feedback');
  const choose=get('study'),hairSelect=id==='gym-explainer'?get('hair'):null,cardModeSelect=id==='arc-lockin-assets'?get('card-mode'):null,mute=get('mute'),audio=new Audio();
  const gymModeSelect=id==='gym-explainer'?get('model'):null,gymSexSelect=id==='gym-explainer'?get('sex'):null;
  const anatomySexSelect=['explainer-pro','diagram-motion'].includes(id)?get('anatomy-sex'):null;
  let localAnatomyStudies={};
  const basicGymOptions=gymModeSelect?[...choose.options].map(o=>[o.value,o.textContent]):[];
  let selectedGymMode=null,basicChoice='bench-split',proChoice=null;
  let scene,config,animation,soundUrl;
  function pause(){
    cancelAnimationFrame(animation);
    animation=undefined;
    audio.pause();
    play.textContent='Play';
  }
  function tick(){
    const frame=Math.min(seek.max,Math.floor(audio.currentTime*config.fps));
    if(frame!==seek.valueAsNumber){
      seek.value=frame;
      scene.drawFrame(frame);
    }
    if(audio.ended) pause();
    else animation=requestAnimationFrame(tick);
  }
  seek.oninput=()=>{
    pause();
    audio.currentTime=seek.valueAsNumber/config.fps;
    scene.drawFrame(seek.valueAsNumber);
  };
  play.onclick=async()=>{
    if(animation!==undefined){pause();return;}
    if(audio.ended||seek.valueAsNumber===Number(seek.max)){audio.currentTime=0;seek.value=0;scene.drawFrame(0);}
    try{
      await audio.play();
      if(!dialog.open){pause();return;}
      play.textContent='Pause';
      animation=requestAnimationFrame(tick);
    }catch(error){feedback.textContent='Could not play the motion study. '+error.message;}
  };
  mute.onclick=()=>{
    audio.muted=!audio.muted;
    mute.textContent=audio.muted?'Unmute':'Mute';
    mute.setAttribute('aria-pressed',String(audio.muted));
  };
  get('close').onclick=()=>dialog.close();
  dialog.onclose=pause;
  guide.onclick=async()=>{
    doc.hidden=!doc.hidden;
    guide.setAttribute('aria-expanded',String(!doc.hidden));
    if(doc.hidden||doc.childElementCount)return;
    doc.textContent='Loading style guide…';
    try{
      const {text}=await request(['ps2','3d-film-pro','paper-systems'].includes(id)?'/style-previews/'+id+'-guide.json':'/api/studio/'+id+'/guide');
      doc.replaceChildren(renderMarkdown(text));
    }catch(error){doc.textContent=error.message;}
  };

  function setOptions(entries, value){choose.replaceChildren(...entries.map(([key,label])=>{const o=element('option',label);o.value=key;return o;}));if(entries.some(([key])=>key===value))choose.value=value;}
  async function configureGymStudies(){
    if(!gymModeSelect)return;
    const mode=gymModeSelect.value;if(mode===selectedGymMode)return;
    if(selectedGymMode==='basic')basicChoice=choose.value;
    if(selectedGymMode==='pro')proChoice=choose.value;
    hairSelect.hidden=mode==='pro';gymSexSelect.hidden=mode!=='pro';
    if(mode==='basic'){setOptions(basicGymOptions,basicChoice);selectedGymMode=mode;return;}
    const {gymProStudies}=await import('/api/studio/gym-explainer-pro/scene.mjs');
    const options=Object.entries(gymProStudies).map(([key,v])=>[key,v.label??key]);if(!options.length)throw Error('3D Pro studies are unavailable.');
    setOptions(options,proChoice);selectedGymMode=mode;
  }
  async function appendAnatomyStudies(){
    if(!['explainer-pro','diagram-motion'].includes(id)||choose.dataset.anatomyCatalog)return;
    try{
      const {anatomyStudies}=await import('/api/studio/anatomy-assets/scene.mjs');
      localAnatomyStudies=anatomyStudies;
      const group=element('optgroup');group.label='Optional Anatomy Assets';
      for(const [key,preset] of Object.entries(anatomyStudies)){const item=element('option',preset.label??key);item.value='anatomy:'+key;group.append(item);}
      if(group.childElementCount){choose.append(group);choose.dataset.anatomyCatalog='ready';}
    }catch{ /* Preserve existing study options if the optional library is unavailable. */ }
  }

  async function load(){
    pause();
    feedback.textContent='';
    if(gymModeSelect){gymModeSelect.disabled=gymSexSelect.disabled=choose.disabled=true;try{await configureGymStudies();}catch(error){feedback.textContent='3D Pro could not load: '+error.message;gymModeSelect.disabled=gymSexSelect.disabled=choose.disabled=false;return;}}
    const study=choose?.value ?? studyPreview.defaultStudy;
    const hair=hairSelect?.value??'off',cardMode=cardModeSelect?.value??(id==='arc-lockin-assets'?'glass':'solid');
    const currentAnatomy=study.startsWith('anatomy:')?localAnatomyStudies[study.slice(8)]:null;
    if(anatomySexSelect){anatomySexSelect.hidden=(currentAnatomy?.sexes?.length??0)<2;for(const op of anatomySexSelect.options)op.disabled=!!currentAnatomy&&!currentAnatomy.sexes?.includes(op.value);if(currentAnatomy&&!currentAnatomy.sexes?.includes(anatomySexSelect.value))anatomySexSelect.value=currentAnatomy.sexes[0];}
    const gymMode=gymModeSelect?.value??'',sex=gymSexSelect?.value??(currentAnatomy?anatomySexSelect?.value:'male')??'male';
    if(config?.uiStudy===study && config.hair===hair && config.cardMode===cardMode && config.gymMode===gymMode && config.sex===sex && scene){if(gymModeSelect)gymModeSelect.disabled=gymSexSelect.disabled=choose.disabled=false;return;}
    const frameToRestore=config&&(config.uiStudy===study||id==='paper-systems')&&config.gymMode===gymMode?seek.valueAsNumber:0;
    play.disabled=seek.disabled=mute.disabled=true;if(anatomySexSelect)anatomySexSelect.disabled=true;
    if(choose) choose.disabled=true; if(hairSelect) hairSelect.disabled=true; if(cardModeSelect) cardModeSelect.disabled=true;
    try{
      const {settings, width, height, create, mix}=await studyPreview.load(study,{hair,cardMode,gymMode,sex});
      canvas.width=width;
      canvas.height=height;
      scene?.dispose?.();
      const nextScene=create(canvas,{...settings,width,height});
      try{await nextScene.ready;}catch(error){nextScene.dispose?.();throw error;}
      const nextUrl=URL.createObjectURL(new Blob([mix(study)],{type:'audio/wav'}));
      if(soundUrl)URL.revokeObjectURL(soundUrl);
      soundUrl=nextUrl;
      audio.src=soundUrl;
      scene=nextScene;
      config={...settings,uiStudy:study,hair,cardMode,gymMode,sex};
      seek.max=config.durationInFrames-1;
      seek.value=Math.min(frameToRestore,+seek.max);
      scene.drawFrame(seek.valueAsNumber);
      if(seek.valueAsNumber>0){const pos=seek.valueAsNumber/config.fps; audio.addEventListener('loadedmetadata',()=>{if(audio.src===nextUrl) audio.currentTime=pos;},{once:true});}
      play.disabled=seek.disabled=mute.disabled=false;
    }catch(error){
      scene=null;
      feedback.textContent='Could not open the '+name+' preview. '+error.message;
    }finally{if(choose) choose.disabled=false;if(hairSelect) hairSelect.disabled=false;if(cardModeSelect) cardModeSelect.disabled=false;if(gymModeSelect)gymModeSelect.disabled=gymSexSelect.disabled=false;if(anatomySexSelect)anatomySexSelect.disabled=false;}
  }
  if(anatomySexSelect)anatomySexSelect.onchange=load;
  if(gymModeSelect)gymModeSelect.onchange=load;if(gymSexSelect)gymSexSelect.onchange=load;
  if(choose) choose.onchange=load; if(hairSelect) hairSelect.onchange=load; if(cardModeSelect) cardModeSelect.onchange=load;
  return async()=>{
    dialog.showModal();
    await appendAnatomyStudies();
    if(id==='arc-lockin-assets'&&!choose.dataset.arcCatalog){
      try {
        const {arcGroups}=await import('/api/studio/arc-lockin-assets/scene.mjs');
        const prior=choose.value;
        choose.replaceChildren(...arcGroups.map(group=>{
          const items=element('optgroup');items.label=group.label;
          for(const [value,label] of group.options){const op=element('option',label);op.value=value;items.append(op)}
          return items;
        }));
        choose.value=prior||studyPreview.defaultStudy;choose.dataset.arcCatalog='ready';
      }catch(error){feedback.textContent='Could not load Arc asset library: '+error.message;return}
    }
    await load();
  };
}

export async function initStyles(statusPromise){
  const get=id=>byId('alternative-style-'+id);
  const main=byId('main-style-cards'),cards=get('cards'),dialog=get('preview'),media=get('media');
  const search=get('search'),category=get('category'),more=get('more'),film=get('film'),save=get('save'),feedback=get('feedback');
  const viewer=get('document'),demoNotes=element('button','Demo notes');
  demoNotes.type='button';demoNotes.setAttribute('aria-controls','alternative-style-document');demoNotes.setAttribute('aria-expanded','false');
  get('copy').before(demoNotes);
  const documentButtons={guide:get('guide'),skill:get('skill'),notes:demoNotes};
  const pageSize=18;
  let entries=[],limit=pageSize,selected=null,openDocument=null;
  const documents=new Map();
  const styleCover=(style, name='')=>style.poster?image(style.poster,name):Object.assign(element('span',style.category),{className:'alt-style-cover'});

  function loadDocument(style,kind){
    const base='/api/studio/alternative-styles/';
    const url=kind==='skill'?base+'skill':base+encodeURIComponent(style.id)+'/'+kind;
    if(!documents.has(url)){
      const pending=request(url);
      documents.set(url,pending);
      pending.catch(()=>documents.delete(url));
    }
    return documents.get(url);
  }
  function closeDocument(){
    openDocument=null;
    viewer.hidden=true;
    viewer.replaceChildren();
    for(const button of Object.values(documentButtons)) button.setAttribute('aria-expanded','false');
  }
  async function showDocument(kind){
    if(openDocument===kind){closeDocument();return;}
    const style=selected;
    if(!style) return;
    openDocument=kind;
    for(const [name,button] of Object.entries(documentButtons)) button.setAttribute('aria-expanded',String(name===kind));
    viewer.hidden=false;viewer.textContent='Loading local document…';
    try{
      const doc=await loadDocument(style,kind);
      if(selected===style&&openDocument===kind){
        viewer.replaceChildren(renderMarkdown(doc.text));
        viewer.scrollTop=0;
      }
    }catch(error){if(selected===style&&openDocument===kind) viewer.textContent=error.message;}
  }
  for(const [kind,button] of Object.entries(documentButtons)) button.onclick=()=>showDocument(kind);
  const copy=get('copy');
  copy.onclick=async ()=>{
    const style=selected;
    if(!style) return;
    copy.disabled=true;
    try{
      const doc=await loadDocument(style,'guide');
      await navigator.clipboard.writeText(doc.text);
      if(selected===style) feedback.textContent='Style prompt copied.';
    }catch(error){if(selected===style) feedback.textContent=error.message;}
    finally{copy.disabled=false;}
  };

  const status=await statusPromise;
  for(const [id,name] of mainStyles.filter(([id])=>status.edition!=='community'||status.styles?.includes(id))){
    const studyPreview=motionStudies[id];
    const card=element(studyPreview?'button':'a');
    card.className='button style-card';
    card.append(image('/style-previews/'+id+'.jpg'+(id==='gym-explainer'?'?cover=current-films-1':'')),element('strong',name));
    if(studyPreview){
      card.type='button';
      card.onclick=motionPreview(id,name,studyPreview);
      card.append(element('small',studyPreview.detail));
    }else{
      card.href='#locations';
      card.onclick=()=>{byId('sets-style').value=id;byId('sets-style').dispatchEvent(new Event('change'));};
    }
    main.append(card);
  }
  function showStyles(reset=false){
    if(reset){limit=pageSize;cards.replaceChildren();}
    const query=search.value.toLowerCase().trim();
    const matches=entries.filter(style=>(!category.value||style.category===category.value)&&
      [style.name,style.category,style.film].some(text=>String(text??'').toLowerCase().includes(query)));
    for(const style of matches.slice(cards.childElementCount,limit)){
      const card=element('button');
      card.type='button';card.className='style-card';
      card.append(styleCover(style),element('strong',style.name),element('small',style.category));
      card.onclick=()=>preview(style);
      cards.append(card);
    }
    more.hidden=limit>=matches.length;
    get('status').textContent=matches.length?matches.length+' styles':'No styles match that search.';
  }
  function preview(style){
    selected=style;feedback.textContent='';
    closeDocument();
    get('title').textContent=style.name;
    const visual=style.video?element('video'):styleCover(style,style.name);
    if(style.video){
      visual.controls=true;visual.disablePictureInPicture=true;visual.playsInline=true;visual.preload='metadata';
      visual.setAttribute('controlslist','nodownload');
      visual.poster=style.poster;visual.src=style.video;
      visual.addEventListener('error',()=>{if(selected===style) media.replaceChildren(styleCover(style,style.name),element('p','Preview is temporarily unavailable. The style guide and demo notes are still available.'));},{once:true});
    }
    media.replaceChildren(visual);

    save.disabled=!film.value;
    dialog.showModal();
  }
  get('close').onclick=()=>dialog.close();
  dialog.onclose=()=>{media.replaceChildren();selected=null;closeDocument();};
  search.oninput=()=>showStyles(true);category.onchange=()=>showStyles(true);
  more.onclick=()=>{limit+=pageSize;showStyles();};
  film.onchange=()=>{save.disabled=!film.value;feedback.textContent='';};
  get('form').onsubmit=async event=>{
    event.preventDefault();
    if(!selected||!film.value||save.disabled) return;
    const style=selected;save.disabled=true;
    try{
      const {name}=await request('/api/studio/film/'+encodeURIComponent(film.value)+'/alternative-style',{style:style.id});
      if(selected===style) feedback.textContent=name+' saved as the film’s style reference.';
    }catch(error){if(selected===style) feedback.textContent=error.message;}
    finally{save.disabled=!film.value;}
  };
  let refreshing=null,pollTimer=null,polling=false;
  const installApi='/api/studio/alternative-styles/install';
  const statusLine=get('status');
  const installPanel=element('div');
  installPanel.className='actions alt-style-install';installPanel.hidden=true;
  statusLine.after(installPanel);
  const installButton=element('button','Install Alternative Styles');
  installButton.type='button';installButton.className='button accent';
  const license=element('a','Lemo-Opuscar license');
  license.target='_blank';license.rel='noopener noreferrer';
  const progress=element('progress');
  progress.hidden=true;progress.setAttribute('aria-label','Alternative Styles installation progress');
  installPanel.append(installButton,license,progress);
  let credit=null;
  async function installStatus(state){
    window.clearTimeout(pollTimer);
    if(state.state==='ready'){
      progress.hidden=true;installButton.disabled=false;
      await refreshCatalog();
      return;
    }
    const working=state.state==='downloading';
    progress.hidden=!working;
    installButton.disabled=working;
    installButton.textContent=state.state==='error'?'Retry install':'Install Alternative Styles';
    if(working){
      if(state.total){progress.max=state.total;progress.value=state.downloaded;}
      else progress.removeAttribute('value');
      statusLine.textContent=state.total?'Downloading original Lemo guides: '+state.downloaded+' of '+state.total:'Preparing the original Lemo guides…';
      pollTimer=window.setTimeout(poll,800);
    }else if(state.state==='error'){statusLine.textContent=state.error;}
  }
  async function poll(){
    if(polling)return;
    polling=true;
    try{await installStatus(await request(installApi));}
    catch(error){installButton.disabled=false;progress.hidden=true;statusLine.textContent=error.message;}
    finally{polling=false;}
  }
  installButton.onclick=async()=>{
    installButton.disabled=true;progress.hidden=false;progress.removeAttribute('value');
    try{await installStatus(await request(installApi,{}));}
    catch(error){installButton.disabled=false;progress.hidden=true;statusLine.textContent=error.message;}
  };
  function refreshCatalog(){
    if(refreshing)return refreshing;
    refreshing=(async()=>{
      try{
        const [catalog,{films}]=await Promise.all([request('/api/studio/alternative-styles'),statusPromise]);
        entries=catalog.entries;
        if(catalog.message&&!entries.length){
          statusLine.classList.remove('error');statusLine.textContent=catalog.message;
          search.disabled=category.disabled=true;more.hidden=true;
          installPanel.hidden=!catalog.install;
          if(catalog.install){
            license.href=catalog.install.licenseUrl;
            const state=await request(installApi);
            if(state.state!=='ready')await installStatus(state);
          }
          return;
        }
        installPanel.hidden=true;search.disabled=category.disabled=false;statusLine.classList.remove('error');
        category.replaceChildren(new Option('All categories',''),...[...new Set(entries.map(style=>style.category))].sort().map(name=>new Option(name,name)));
        film.replaceChildren(new Option('Choose a film',''),...films.map(item=>new Option(item.title||item.name,item.id)));
        get('form').hidden=!films.length;
        showStyles(true);
        if(catalog.attribution&&!credit){
          credit=element('small',catalog.attribution);credit.className='alt-style-credit';installPanel.after(credit);
        }
      }catch(error){statusLine.textContent=error.message;statusLine.classList.add('error');}
    })().finally(()=>{refreshing=null;});
    return refreshing;
  }
  document.addEventListener('videohub:lemo-ready',()=>refreshCatalog());
  await refreshCatalog();
}
