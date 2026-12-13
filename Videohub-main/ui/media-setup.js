// User-initiated Windows dependency setup. Files live in this install's app data.
const notice = document.querySelector('#ffmpeg-setup');
if (notice) {
  const button=notice.querySelector('button');
  const meter=notice.querySelector('progress');
  const detail=notice.querySelector('[role=status]');
  let tick, active=false;
  const query = async options => {
    const r=await fetch('/api/media-setup',{signal:AbortSignal.timeout(6000),...options});
    if(!r.ok) throw new Error('Could not reach VideoHub setup.');
    return r.json();
  };
  const inProgress = phase => ['downloading','verifying','installing'].includes(phase);
  function show(info) {
    if(!info.member) return;
    if(info.ffmpeg && info.ffprobe){
      if(active || !notice.hidden) {
        notice.hidden=false;
        meter.hidden=false; meter.value=meter.max;
        detail.textContent='Video and audio tools are ready. You can transcribe and render now.';
        button.hidden=true;
      }
      return;
    }
    notice.hidden=false;
    button.disabled=!info.canInstall || inProgress(info.phase);
    button.textContent=info.phase==='error'?'Try download again':'Set up video and audio tools';
    meter.hidden=!inProgress(info.phase);
    if(info.phase==='downloading' && info.total) {
      meter.value=Math.min(99,Math.floor(info.received*100/info.total));
      detail.textContent='Downloading FFmpeg… '+meter.value+'%';
    } else if(info.phase==='verifying' || info.phase==='installing') {
      meter.removeAttribute('value');
      detail.textContent=info.phase==='verifying'?'Verifying the download…':'Setting up private media tools…';
    } else if(info.phase==='error') detail.textContent=info.error;
    else if(!info.canInstall) detail.textContent='Automatic setup requires Windows x64 with the built-in archive tool available.';
    else detail.textContent='One-time download: about 37 MB from the FFmpeg project’s Windows build provider.';
    clearTimeout(tick);
    if(inProgress(info.phase)) tick=setTimeout(refresh,650);
  }
  async function refresh() {
    try { show(await query()); }
    catch { if(active) { button.disabled=false; meter.hidden=true;detail.textContent='Setup status is unavailable. Try again.'; } }
  }
  button.addEventListener('click',async ()=>{
    button.disabled=true;active=true;
    try { show(await query({method:'POST'})); }
    catch { button.disabled=false;meter.hidden=true;detail.textContent='Could not start setup. Try again.'; }
  });
  refresh();
}
