// Community first-use setup. Both downloads are opt-in and go directly to the pinned publishers.
const mediaUrl='/api/media-setup';
const lemoUrl='/api/studio/alternative-styles/install';
const license='https://github.com/lemomo-ai/lemo-opuscar/blob/439b98af08b04400f8fd8a8dd19cd773c0c96532/LICENSE';

async function request(url,method='GET'){
  const response=await fetch(url,{method,cache:'no-store',signal:AbortSignal.timeout(12_000)});
  if(!response.ok){
    const data=await response.json().catch(()=>null);
    throw new Error(data?.error||'Could not reach Studio setup.');
  }
  return response.json();
}
function el(type, text, value){
  const node=document.createElement(type);
  if(text) node.textContent=text;
  if(value) node.className=value;
  return node;
}
const stateOf=(status,key)=>key==='media'?(status.ffmpeg&&status.ffprobe?'ready':status.phase):status.state;
const active=new Set(['downloading','verifying','installing']);
function update(row,status){
  const state=stateOf(status,row.key)||'idle';
  row.state=state;
  row.meter.hidden=!active.has(state);
  const n=row.key==='media'?status.received:status.downloaded, t=status.total;
  if(state==='downloading'&&Number.isFinite(n)&&t>0){row.meter.max=t;row.meter.value=n;}
  else row.meter.removeAttribute('value');
  if(state==='ready') row.label.textContent=row.name+': ready';
  else if(state==='error') row.label.textContent=row.name+': '+(status.error||'Setup failed. Try again.');
  else if(state==='idle') row.label.textContent=row.name+': not set up';
  else if(state==='downloading'&&t>0) row.label.textContent=row.name+': downloading '+Math.floor(n/t*100)+'%';
  else row.label.textContent=row.name+': '+state;
}
async function init(){
  const mount=document.getElementById('community-first-run');
  if(!mount) return;
  const info=await request(mediaUrl);
  if(!info.member) return;
  const lemo=await request(lemoUrl);
  if(stateOf(info,'media')==='ready'&&stateOf(lemo,'lemo')==='ready') return;
  const title=el('h2','Set up Studio');
  const intro=el('p','Get the video tools and original Lemo style guides directly from their publishers. Node is already included; the Whisper voice model downloads when you first transcribe.');
  const terms=el('a','Read the Lemo-Opuscar terms');
  terms.href=license;terms.target='_blank';terms.rel='noopener noreferrer';
  const button=el('button','Set up video tools and styles','button accent');
  button.type='button';
  const rows=[{key:'media',url:mediaUrl,name:'Video tools',initial:info},{key:'lemo',url:lemoUrl,name:'Lemo style guides',initial:lemo}].map(row=>{
    row.label=el('p');row.label.setAttribute('role','status');
    row.meter=el('progress',null,'local-progress');row.meter.setAttribute('aria-label',row.name+' progress');
    update(row,row.initial);
    return row;
  });
  mount.append(title,intro,terms,...rows.flatMap(row=>[row.label,row.meter]),button);
  mount.hidden=false;
  document.documentElement.dataset.communitySetup='true';
  let polling=false;
  function controls(){
    const busy=rows.some(row=>active.has(row.state));
    const ready=rows.every(row=>row.state==='ready');
    button.disabled=busy||ready;
    button.textContent=ready?'Setup complete':busy?'Setting up Studio…':rows.some(row=>row.state==='error')?'Retry setup':'Set up video tools and styles';
  }
  async function poll(){
    if(polling) return;
    polling=true;
    try{
      await Promise.all(rows.filter(row=>active.has(row.state)).map(async row=>{
        try{
          const state=await request(row.url);
          update(row,state);
          if(row.key==='lemo'&&row.state==='ready') document.dispatchEvent(new Event('videohub:lemo-ready'));
        }catch(error){
          update(row,{state:'error',phase:'error',error:error.message});
        }
      }));
    }finally{
      controls();pullAgain();polling=false;
    }
  }
  function pullAgain(){if(rows.some(row=>active.has(row.state))) setTimeout(poll,700);}
  button.onclick=async ()=>{
    button.disabled=true;
    await Promise.all(rows.filter(row=>row.state!=='ready'&&!active.has(row.state)).map(async row=>{
      try{
        update(row,await request(row.url,'POST'));
        if(row.key==='lemo'&&row.state==='ready') document.dispatchEvent(new Event('videohub:lemo-ready'));
      }catch(error){update(row,{state:'error',phase:'error',error:error.message});}
    }));
    controls();pullAgain();
  };
  controls();pullAgain();
}
init().catch(()=>{}); // The existing individual setup controls remain available if this panel cannot load.
