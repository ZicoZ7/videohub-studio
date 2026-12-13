// Local-only connection guide. Do not change configuration from the UI.
export function agentSetupPanel({h, api, toast}) {
  const hint = h('p', {class:'sub'}, 'Copy a setup prompt into a local agent that can access this computer’s files.');
  const output = h('textarea', {readonly:true, rows:'8', 'aria-label':'VideoHub setup prompt', hidden:true,
    style:{display:'none',width:'100%',boxSizing:'border-box',fontFamily:'monospace',resize:'vertical',marginTop:'10px'}});
  const status = h('p', {class:'sub',role:'status'});
  const uninstall = h('p', {class:'sub',hidden:true}, 'To uninstall on Windows, go to Settings → Apps → Installed apps → VideoHub Studio → Uninstall. Your projects and settings are kept.');
  let pending;
  const load = () => pending ||= api('/api/agent-setup').catch(err => { pending = null; throw err; });
  load().then(info => { if (info?.installed) { uninstall.hidden = false; if (info.member) uninstall.textContent = uninstall.textContent.replace('VideoHub Studio', 'VideoHub Studio Community'); } }).catch(() => {});
  async function copy(agent) {
    try {
      const info = await load();
      if (!info?.available || !info.prompts?.[agent]) throw new Error('The connection files are missing from this installation.');
      output.value = info.prompts[agent];
      output.hidden = false; output.style.display = 'block';
      try {
        await navigator.clipboard.writeText(output.value);
        status.textContent = 'Copied. Paste this prompt into ' + (agent === 'codex' ? 'Codex' : 'Claude Code') + ' on this computer.';
        toast('Setup prompt copied.');
      } catch {
        output.focus(); output.select();
        status.textContent = 'The prompt is selected. Press Ctrl+C or Command+C to copy it.';
      }
    } catch (err) {
      status.textContent = err.message;
      toast('Could not get the setup prompt.', true);
    }
  }
  return h('section', {class:'panel',id:'connect-agent',style:{padding:'14px'}}, hint,
    h('div', {class:'row',style:{gap:'8px',flexWrap:'wrap'}},
      h('button',{type:'button',class:'primary',onclick:()=>copy('codex')},'Copy Codex setup prompt'),
      h('button',{type:'button',onclick:()=>copy('claude')},'Copy Claude Code setup prompt')),
    output, status, uninstall);
}
