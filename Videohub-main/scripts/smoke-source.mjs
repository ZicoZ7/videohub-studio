import { verifyCaptionExports } from './smoke-caption-exports.mjs';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, mkdir } from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const hub = fileURLToPath(new URL('../', import.meta.url));
const temp = await mkdtemp(path.join(os.tmpdir(), 'videohub-source-smoke-'));
const base = path.join(temp, 'workspace');
const data = path.join(temp, 'data');
await Promise.all([base, data].map(dir => mkdir(dir)));
const socket = net.createServer().listen(0, '127.0.0.1');
await once(socket, 'listening');
const { port } = socket.address();
await new Promise(resolve => socket.close(resolve));
const child = spawn(process.execPath, ['server/hub.js'], {
  cwd: hub,
  windowsHide: true,
  stdio: ['ignore', 'ignore', 'pipe'],
  env: {
    ...process.env,
    HOME: temp, USERPROFILE: temp, APPDATA: path.join(temp, 'AppData', 'Roaming'),
    LOCALAPPDATA: path.join(temp, 'AppData', 'Local'),
    XDG_CONFIG_HOME: path.join(temp, '.config'), XDG_DATA_HOME: path.join(temp, '.local', 'share'),
    TMP: temp, TEMP: temp, TMPDIR: temp,
    VIDEOHUB_BASE_DIR: base, VIDEOHUB_DATA_DIR: data, VIDEOHUB_PORT: String(port),
    VIDEOHUB_GUARD: 'off', VIDEOHUB_NO_WINDOW: '1',
    ...(process.argv.includes('--release-export-check') && process.platform==='win32' ? Object.fromEntries(['HOME','USERPROFILE','APPDATA','LOCALAPPDATA','TMP','TEMP','TMPDIR'].filter(k=>process.env[k]).map(k=>[k,process.env[k]])) : {}),
  },
});
const exited = once(child, 'exit');
let err = '';
child.stderr.on('data', bytes => { err = (err + bytes).slice(-1800); });
const url = 'http://127.0.0.1:' + port;
const call = async (rel, init) => { const r = await fetch(url + rel, { signal: AbortSignal.timeout(5000), ...init }); if(process.env.VIDEOHUB_DEBUG_SMOKE)console.log(rel,r.status,r.headers.get('content-type')); return r; };
try {
  let config;
  for (let n = 0; n < 70; n++) {
    if (child.exitCode !== null) break;
    try {
      const result = await call('/api/config');
      if (result.ok) { config = await result.json(); break; }
    } catch {}
    await wait(150);
  }
  assert.ok(config, 'The isolated VideoHub server did not start: ' + err);
  assert.equal(path.resolve(config.workspace), path.resolve(base));
  assert.equal((await call('/api/example/install', { method: 'POST' })).status, 200);
  const listed = await call('/api/projects?refresh=1');
  assert.ok(listed.ok);
  const { projects } = await listed.json();
  assert.equal(projects.length, 1, 'Only the supplied synthetic fixture should be visible');
  const example = projects[0];
  assert.match(example.title, /hello/i);
  const result = await call('/api/project/' + encodeURIComponent(example.id) + '/live');
  assert.ok(result.ok);
  const { url: live } = await result.json();
  assert.ok(live.startsWith('/live/'), 'The app did not return a local live preview');
  assert.equal((await call(live)).status, 200);
  const audio = await call('/live/' + encodeURIComponent(example.id) + '/audio/mix.wav');
  assert.equal(audio.status, 200);
  assert.equal((await audio.arrayBuffer()).byteLength, 882044);
  for(const name of ['diagram-motion','gym-explainer','paper-systems']){
    const guides=await call('/api/studio/'+name+'/guide');
    assert.equal(guides.status,200);
    assert.match((await guides.json()).text,/Motion|Gym|Paper/);
  }
  for(const f of ['diagram-motion/built.mjs','diagram-motion/built-sound.mjs','gym-explainer/webgl/bench.html','gym-explainer/webgl/cable.html','gym-explainer/webgl/nordic.html','gym-explainer/webgl/pull-up.html','gym-explainer/webgl/dumbbell-study.html','gym-explainer/webgl/vendor/three.module.js']){
    const r=await call('/api/studio/'+f);assert.equal(r.status,200,f);assert.ok((await r.text()).length>50,f);
  }
  assert.equal((await call('/api/studio/gym-explainer/webgl/absent.html')).status,404);
  if (process.argv.includes('--release-export-check')) await verifyCaptionExports(url,base);
  console.log('Verified isolated source startup, synthetic film, live preview response, audio, and bundled styles.');
} finally {
  // Stop only the child process created by this test, never a running Studio instance.
  if (child.exitCode === null) child.kill();
  await Promise.race([exited, wait(2000, undefined, { ref: false })]);
}
