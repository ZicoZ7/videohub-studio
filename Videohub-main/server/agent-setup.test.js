import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {agentSetup} from './agent-setup.js';

test('installed connection targets only the private runtime, active data and bundled guides', () => {
  const d = path.resolve('VideoHub example', 'resources');
  const input = {
    hub:path.join(d,'studio','Videohub-main'),
    executable:path.join(d,'runtime','node','node.exe'),
    workspace:path.resolve('VideoHub fake projects'),
    port:7798, data:path.resolve('VideoHub fake settings'),
    exists:() => true, inherited:{SECRET:'not shared'},
  };
  const r = agentSetup(input);
  assert.equal(r.installed,true);
  assert.ok(r.prompts.codex.includes('[mcp_servers.videohub-studio]'));
  assert.ok(r.prompts.codex.includes('tool_timeout_sec = 600'));
  assert.ok(r.prompts.claude.includes('Server name: videohub-studio'));
  const config = JSON.parse(r.prompts.claude.split('\n\n')[1].split('\n').slice(1).join('\n'));
  assert.equal(config.command,input.executable);
  assert.deepEqual(config.args,[path.join(input.hub,'server','studio-agent.mjs')]);
  assert.deepEqual(config.env,{VIDEOHUB_PORT:'7798',VIDEOHUB_DATA_DIR:input.data,VIDEOHUB_BASE_DIR:input.workspace});
  for (const p of Object.values(r.prompts)) {
    assert.ok(p.includes(JSON.stringify(path.join(d,'studio','STYLE-DOCS.json'))));
    assert.match(p,/full original files listed in shared.*under styles/);
    assert.match(p,/selected slug/);
    assert.match(p,/recorded measurements/);
    assert.match(p,/do not improvise/i);
    assert.match(p,/do not render until I ask/);
    assert.doesNotMatch(p,/not shared/);
  }
});

test('a checkout has its own name; missing required files do not give a broken connection', () => {
  const input = {hub:path.resolve('source','Videohub-main'), executable:process.execPath,
    workspace:path.resolve('songs'), port:7788, data:path.resolve('data'), inherited:{}};
  const r = agentSetup({...input,exists:file => !file.endsWith('VIDEOHUB_WORKFLOW.md') && !file.endsWith('STYLE-DOCS.json')});
  assert.equal(r.installed,false);
  assert.match(r.prompts.codex,/\[mcp_servers\.videohub\]/);
  assert.doesNotMatch(r.prompts.codex,/VIDEOHUB_WORKFLOW.md/);
  assert.deepEqual(agentSetup({...input,exists:() => false}),{available:false});
});

test('an older Windows preview still connects but does not guess missing bundled styles', () => {
  const d = path.resolve('VideoHub example', 'resources');
  const result = agentSetup({
    hub:path.join(d,'studio','Videohub-main'),
    executable:path.join(d,'runtime','node','node.exe'),
    workspace:path.resolve('VideoHub fake projects'), port:7798, data:path.resolve('VideoHub fake settings'),
    exists:file => !file.endsWith('STYLE-DOCS.json'), inherited:{},
  });
  assert.equal(result.available,true);
  assert.equal(result.installed,true);
  for (const prompt of Object.values(result.prompts)) {
    assert.match(prompt,/index is missing/);
    assert.match(prompt,/hub_workspace/);
    assert.match(prompt,/do not plan, author, or render a new styled film/);
  }
});


test('the Community agent connection does not overwrite owner and carries its own runtime settings', () => {
  const d = path.resolve('VideoHub Community fixture','resources');
  const input = {hub:path.join(d,'studio','Videohub-main'), executable:path.join(d,'runtime','node','node.exe'),
    workspace:path.resolve('Community workspace'), port:7791, data:path.resolve('Community data'),
    exists:()=>true, inherited:{VIDEOHUB_MEDIA_SETUP:'member',VIDEOHUB_FFMPEG_DIR:path.resolve('FFmpeg test bin')}};
  const r=agentSetup(input);
  assert.equal(r.member,true);
  assert.match(r.prompts.codex,/\[mcp_servers\.videohub-studio-community\]/);
  const config=JSON.parse(r.prompts.claude.split('\n\n')[1].split('\n').slice(1).join('\n'));
  assert.deepEqual(config.env,{VIDEOHUB_PORT:'7791',VIDEOHUB_DATA_DIR:input.data,VIDEOHUB_BASE_DIR:input.workspace,
    VIDEOHUB_MEDIA_SETUP:'member', VIDEOHUB_FFMPEG_DIR:input.inherited.VIDEOHUB_FFMPEG_DIR});
});
