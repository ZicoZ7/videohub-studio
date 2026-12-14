// Check once when Windows Settings opens. Downloads still require a click; never runs installers.
let autoChecked = false;
export function appUpdatePanel({h,api}) {
  const version=h('p',{class:'sub'},'Reading the installed version.');
  const folder=h('p',{class:'sub'});
  const publicReleases=h('a',{href:'https://github.com/ZicoZ7/videohub-studio/releases',target:'_blank',rel:'noopener noreferrer',hidden:true},'Open public Windows releases');
  const status=h('p',{class:'sub',role:'status','aria-live':'polite'});
  const meter=h('progress',{max:'100',hidden:true,'aria-label':'Update download progress',style:{width:'100%'}});
  const details=h('div',{},status,meter);
  const checkButton=h('button',{type:'button',class:'ghost'},'Check for updates');
  const downloadButton=h('button',{type:'button',class:'primary',hidden:true},'Download update');
  const showButton=h('button',{type:'button',class:'ghost',hidden:true},'Open download folder');
  const file=h('p',{class:'mono',hidden:true,style:{overflowWrap:'anywhere',userSelect:'text'}});
  let checking=false,poll;
  const inProgress=phase=>['downloading','verifying'].includes(phase);
  function show(info) {
    version.textContent='Installed version: '+info.current;
    folder.textContent=info.onlineDownloads?'Windows updates are checked online.':'Local update folder: '+info.directory;
    const {phase,total,received,error,file:installer} = info.download || {};
    const busy=inProgress(phase);
    const offered=info.state==='available' && info.source==='online' && !!info.onlineDownloads;
    publicReleases.hidden=!(info.onlineDownloads && ['network','invalid'].includes(info.state));
    checkButton.disabled=checking||busy;
    downloadButton.hidden=!offered||phase==='ready';
    downloadButton.disabled=busy;
    downloadButton.textContent=phase==='error'?'Try download again':'Download update'+(info.bytes?' ('+Math.round(info.bytes/1e6)+' MB)':'');
    showButton.hidden=phase!=='ready'||!installer;
    meter.hidden=!busy;
    file.hidden=!(installer||info.file);
    file.textContent=installer||info.file||'';
    if(phase==='downloading'){
      meter.value=total?Math.min(99,Math.floor(received*100/total)):0;
      status.textContent='Downloading update. '+meter.value+'%';
    } else if(phase==='verifying') {
      meter.removeAttribute('value'); status.textContent='Verifying the downloaded installer.';
    } else if(phase==='ready') status.textContent='Download verified. Once your renders are finished, close VideoHub and open the installer from the download folder.';
    else if(phase==='error') status.textContent=error || 'Could not download the update. Try again.';
    else status.textContent=(info.state==='available'?'Version '+info.version+' available. ':'')+(info.message||'');
    clearTimeout(poll);
    if(busy) poll=setTimeout(refresh,650);
  }
  async function refresh() {
    try { show(await api('/api/app-update')); }
    catch { status.textContent='Update status is unavailable. Check for updates again.';checkButton.disabled=false; }
  }
  async function check() {
    if(checking) return;
    autoChecked=true;
    checking=true; checkButton.disabled=true; downloadButton.hidden=true; showButton.hidden=true;
    status.textContent='Checking for updates.';
    try { const info=await api('/api/app-update?check=1'); checking=false;show(info); }
    catch { checking=false;checkButton.disabled=false;status.textContent='Could not check for updates. Try again.'; }
  }
  async function init() {
    checkButton.disabled=true;
    try {
      const info=await api('/api/app-update');
      if(info.onlineConfigured && info.onlineDownloads && !info.state && !autoChecked) await check();
      else if(!checking) show(info);
    } catch { status.textContent='Update status is unavailable. Check for updates again.';checkButton.disabled=false; }
  }
  void init();
  checkButton.addEventListener('click',check);
  downloadButton.addEventListener('click',async ()=>{
    downloadButton.disabled=true;
    try { show(await api('/api/app-update/download',{method:'POST'})); }
    catch { downloadButton.disabled=false;status.textContent='Could not start the download. Check for updates again.'; }
  });
  showButton.addEventListener('click',async ()=>{
    try { await api('/api/app-update/folder',{method:'POST'}); }
    catch { status.textContent='Could not open the folder. Use the file path shown below.'; }
  });
  const actions=h('div',{class:'row',style:{gap:'8px',flexWrap:'wrap'}},checkButton,downloadButton,showButton);
  return h('section',{class:'panel',id:'app-updates',style:{padding:'14px'}},version,actions,details,file,folder,publicReleases);
}
