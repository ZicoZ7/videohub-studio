import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {agentSetupPanel} from '../ui/agent-setup.js';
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


test('both setup prompts offer a separate, non-overwriting durable guide skill', () => {
  const d = path.resolve('Clean install', 'resources');
  const input = {
    hub:path.join(d,'studio','Videohub-main'), executable:path.join(d,'runtime','node','node.exe'),
    workspace:path.resolve('Customer workspace'), data:path.resolve('Customer settings'), port:7790,
    inherited:{}, exists:()=>true,
  };
  const setup = agentSetup(input);
  for (const [agent, prompt] of Object.entries(setup.prompts)) {
    const [bootstrap, pointer] = prompt.split('Optional, only with my separate approval:');
    assert.ok(bootstrap && pointer);
    assert.match(pointer,/user-level guide skill/);
    assert.match(pointer,/only if the path is unused/);
    assert.match(pointer,/If it exists, leave it unchanged/);
    assert.match(pointer,/name: videohub-studio-guides/);
    assert.match(pointer,/^description: .+camera, and editing guides/m);
    assert.ok(pointer.includes(JSON.stringify(path.join(d,'studio','STYLE-DOCS.json'))));
    assert.match(pointer,/styles keys are the current built-in lanes/);
    assert.match(pointer,/both lanes for a hybrid/);
    assert.match(pointer,/camera, movement, lighting, scene, and editing/);
    assert.match(pointer,/separately installed local catalog/);
    assert.doesNotMatch(prompt,/\(basic, vice-city|animated-shorts-main/);
    assert.match(pointer,agent==='codex'?/CODEX_HOME.*~\/\.codex\/skills/:/CLAUDE_CONFIG_DIR.*~\/\.claude\/skills/);
  }
});

test('the source index locates the shared rules and complete approved built-in guide lanes', () => {
  const root=fileURLToPath(new URL('../../', import.meta.url));
  const indexPath=path.join(root,'STYLE-DOCS.json');
  if (!fs.existsSync(indexPath)) return; // the standalone Hub package can be used without the Studio guide bundle
  const index=JSON.parse(fs.readFileSync(indexPath,'utf8'));
  const files=new Map(index.files.map(x=>[x.path,x.sha256]));
  assert.deepEqual(Object.keys(index.styles).sort(),[
    '3d-film','3d-film-pro','arc-lockin-assets','basic','diagram-motion','explainer-pro','glass-edit','gym-explainer','paper-systems','pixel-explain','ps2','vice-city','vice-city-pro','vox','wojak','wojak-pro',
  ]);
  for(const required of ['SKILL.md','references/VIDEOHUB_WORKFLOW.md','references/PRODUCTION_DETAIL.md','Videohub-main/skill/videohub/SKILL.md']){
    assert.ok(index.shared.includes(required),required);
  }
  assert.ok(index.styles['3d-film-pro'].includes('references/3D_FILM_PRO.md'));
  for(const entries of Object.values(index.styles)) {
    assert.ok(entries.some(x=>x.endsWith('.md')), 'every style has full Markdown, not just example data');
  }
  for(const rel of new Set([...index.shared,...Object.values(index.styles).flat()])){
    const file=path.resolve(root,rel);
    assert.ok(path.relative(root,file)&&!path.relative(root,file).startsWith('..'),rel);
    const data=fs.readFileSync(file);
    assert.ok(data.length>0,rel);
    assert.match(files.get(rel),/^[a-f0-9]{64}$/,rel);
    assert.equal(createHash('sha256').update(data).digest('hex'),files.get(rel),rel);
    if (rel.endsWith('.md')) for (const match of data.toString('utf8').matchAll(/\]\(([^ )#]+\.md)(?:#[^ )]+)?\)/gi)) {
      const target=match[1];
      if (/^[a-z]+:\/\//i.test(target)) continue;
      assert.ok(fs.existsSync(path.resolve(path.dirname(file),decodeURIComponent(target))),rel+' → '+target);
    }
  }
});

test('Settings copy buttons return the correct portable guide prompt and do not write a skill', async () => {
  const d=path.resolve('Standard app install','resources');
  const result=agentSetup({
    hub:path.join(d,'studio','Videohub-main'), data:path.resolve('App data'), workspace:path.resolve('Film space'),
    executable:path.join(d,'runtime','node','node.exe'), port:7790, exists:()=>true, inherited:{},
  });
  const calls=[], copied=[];
  const old=Object.getOwnPropertyDescriptor(globalThis,'navigator');
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{clipboard:{writeText:async value=>copied.push(value)}}});
  try {
    const h=(tag,props={},...children)=>({tag,children,...props});
    const ui=agentSetupPanel({h,api:async (...args)=>{calls.push(args);return result},toast:()=>{}});
    const [codex,claude]=ui.children.find(x=>x.tag==='div').children;
    await codex.onclick();
    await claude.onclick();
    assert.deepEqual(calls,[['/api/agent-setup']]);
    assert.deepEqual(copied,[result.prompts.codex,result.prompts.claude]);
  } finally {
    if(old)Object.defineProperty(globalThis,'navigator',old);
    else delete globalThis.navigator;
  }
});
