import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.platform,'darwin');
assert.notEqual(process.getuid(),0,'Launch as the regular runner user');
const stage=fs.realpathSync(process.env.VIDEOHUB_NATIVE_STAGE);
assert.ok(stage.startsWith(fs.realpathSync(process.env.RUNNER_TEMP)+path.sep));
const [executable] = process.argv.slice(2);
assert.ok(path.isAbsolute(executable));
const fixture = fs.mkdtempSync(path.join(stage,'native-fixture-'));
const workspace=path.join(fixture,'workspace'), data=path.join(fixture,'data'), profile=path.join(fixture,'profile');
for(const dir of [workspace,data,profile]) fs.mkdirSync(dir);
const socket=net.createServer().listen(0,'127.0.0.1');
await once(socket,'listening');
const port=socket.address().port;
await new Promise(resolve=>socket.close(resolve));
const app=spawn(executable,['--user-data-dir='+profile,'--disable-gpu'],{
  stdio:['ignore','pipe','pipe'],
  env:{...process.env,VIDEOHUB_PORT:String(port),VIDEOHUB_DATA_DIR:data,VIDEOHUB_BASE_DIR:workspace,VIDEOHUB_GUARD:'off',VIDEOHUB_NO_WINDOW:'1'},
});
let logs='', hubPid;
for(const stream of [app.stdout,app.stderr]) stream.on('data', b => {logs=(logs+b).slice(-6000);});
const get=async (rel,init)=>{
  const r=await fetch('http://127.0.0.1:'+port+rel,{signal:AbortSignal.timeout(2000),...init});
  assert.ok(r.ok,rel+' returned '+r.status);
  return r;
};
try {
  for(let i=0;i<100;i++){
    if(app.exitCode!==null) break;
    try {
      const info=await (await get('/api/ping')).json();
      if(info.app==='videohub' && info.pid) {hubPid=info.pid;break;}
    } catch {}
    await delay(250);
  }
  assert.ok(hubPid,'Native desktop failed to start its bundled engine:\n'+logs);
  const config=await (await get('/api/config')).json();
  assert.equal(path.resolve(config.workspace),workspace);
  const status=await (await get('/api/app-update')).json();
  assert.equal(status.current,'0.1.12');
  const studio=await (await get('/api/studio/status')).json();
  const index=JSON.parse(fs.readFileSync(path.resolve(path.dirname(executable),'../Resources/studio/STYLE-DOCS.json'),'utf8'));
  assert.equal(studio.styles.length,Object.keys(index.styles).length);
  assert.match(JSON.stringify(studio.styles),/diagram.motion/i);
  assert.match(JSON.stringify(studio.styles),/gym.explainer/i);
  assert.match(JSON.stringify(studio.styles),/ps2/i);
  assert.match(JSON.stringify(studio.styles),/3d.film.pro/i);
  const setup=await (await get('/api/agent-setup')).json();
  assert.equal(setup.installed,true);
  assert.match(setup.prompts.codex,/STYLE-DOCS\.json/);
  assert.match(setup.prompts.claude,/STYLE-DOCS\.json/);
  await get('/api/example/install',{method:'POST'});
  const list=await (await get('/api/projects?refresh=1')).json();
  assert.equal(list.projects.length,1);
  const {url}=await (await get('/api/project/'+encodeURIComponent(list.projects[0].id)+'/live')).json();
  assert.ok(url.startsWith('/live/'));
  await get(url);
  assert.equal((await (await get('/live/'+encodeURIComponent(list.projects[0].id)+'/audio/mix.wav')).arrayBuffer()).byteLength,882044);
  console.log('Packaged app startup, all style listings, Codex/Claude guide pointers, and synthetic live preview verified.');
} finally {
  if (hubPid) {try {process.kill(hubPid);} catch {}}
  if (app.exitCode===null) {
    const ended=once(app,'exit');
    app.kill();
    await Promise.race([ended,delay(3000)]);
    if(app.exitCode===null && app.signalCode===null) app.kill('SIGKILL');
  }
  // Chromium child processes may inherit these pipes even after the desktop process exits.
  app.stdout.destroy();
  app.stderr.destroy();
  app.unref();
}
