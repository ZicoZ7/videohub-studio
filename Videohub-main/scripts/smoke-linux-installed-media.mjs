import {verifyCaptionExports} from './smoke-caption-exports.mjs';
// Test the ordinary apt-installed launcher, including the actual app's media HTTP and job APIs.
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';

assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.platform,'linux');
assert.notEqual(process.getuid(),0,'Launch as the regular runner user, not root');
const [executable, fixture, runMode]=process.argv.slice(2);
assert.ok(!process.env.WHISPER_CLI && !process.env.VIDEOHUB_BROWSER,'Use package or native PATH, not test-only tool overrides');
assert.match(executable,/^\/usr\/bin\/videohub-studio(?:-qa)?$/);
assert.ok(fs.realpathSync(executable).startsWith('/opt/'));
assert.ok(fs.statSync(fixture).size>32000);
const stage=fs.realpathSync(process.env.RUNNER_TEMP);
assert.ok(path.isAbsolute(stage));
const folder=fs.mkdtempSync(path.join(stage,'installed-linux-media-'));
const workspace=path.join(folder,'workspace'), data=path.join(folder,'data'), profile=path.join(folder,'profile');
for(const dir of [workspace,data,profile]) fs.mkdirSync(dir);

const socket=net.createServer().listen(0,'127.0.0.1');
await once(socket,'listening');
const port=socket.address().port;
await new Promise(resolve=>socket.close(resolve));
const origin='http://127.0.0.1:'+port;
const app=spawn(executable,['--user-data-dir='+profile,'--disable-gpu'],{
  stdio:['ignore','pipe','pipe'],
  env:{...process.env, VIDEOHUB_PORT:String(port), VIDEOHUB_DATA_DIR:data, VIDEOHUB_BASE_DIR:workspace, VIDEOHUB_GUARD:'off', VIDEOHUB_NO_WINDOW:'1'},
});
let logs='',hubPid;
for (const stream of [app.stdout,app.stderr]) stream.on('data',b=>{logs=(logs+b).slice(-9000);});
async function call(rel,init={},ms=4000) {
  const r=await fetch(origin+rel,{signal:AbortSignal.timeout(ms),...init});
  if(!r.ok) throw new Error(rel+' returned '+r.status+': '+(await r.text()).slice(0,700));
  return r;
}
try {
  for(let i=0;i<100;i++){
    if(app.exitCode!==null||app.signalCode!==null) break;
    try{const v=await (await call('/api/ping',{},1000)).json();if(v.app==='videohub'&&v.pid){hubPid=v.pid;break;}}catch{}
    await delay(220);
  }
  assert.ok(hubPid,'Installed Linux app did not start: '+logs);
  const studio=await (await call('/api/studio/status')).json();
  const bundled = JSON.parse(fs.readFileSync(new URL('../../MEMBER-BUILD.json',import.meta.url),'utf8'));
  assert.equal(studio.styles.length,bundled.styles.length);
  const {integrations}=await (await call('/api/config')).json();
  assert.equal(integrations.ffmpeg,true);
  if(runMode==='--without-browser'){
    assert.equal(integrations.browser,null);
    assert.match(await (await call('/studio.html')).text(),/id="linux-render-setup"/);
  } else {
    assert.match(integrations.browser,/^\/usr\/bin\/(?:google-chrome(?:-stable)?|microsoft-edge(?:-stable)?|chromium(?:-browser)?)$/);
  }
  const update=await (await call('/api/app-update')).json();
  if (process.env.VIDEOHUB_SMOKE_VERSION) assert.equal(update.current,process.env.VIDEOHUB_SMOKE_VERSION);
  assert.match(update.current, executable.endsWith('-qa') ? /^0[.]0[.]0-native-qa$/ : /^[0-9]+[.][0-9]+[.][0-9]+$/);
  console.log('PASS: normal DEB installation and unprivileged packaged desktop launch; no Chromium sandbox bypass.');
  const t=await (await call('/api/studio/transcribe?name=videohub-speech.wav&lang=en',
    {method:'POST',headers:{'content-type':'application/octet-stream',origin},body:fs.readFileSync(fixture)},150000)).json();
  assert.match(t.content,/camera/i);
  assert.match(t.content,/studio|ready/i);
  assert.ok(t.words.length>=5);
  assert.ok(t.words.every(([a,b,w])=>Number.isFinite(a)&&Number.isFinite(b)&&a>=0&&b>a&&typeof w==='string'));
  assert.ok(t.words.every(([a],i,all)=>i===0||a>=all[i-1][0]));
  assert.ok(t.words.some(row=>/camera/i.test(row[2])));
  console.log('PASS: actual Whisper transcription and ordered word timings through the installed Studio.');
  if(runMode!=='--without-browser'){
  await call('/api/example/install',{method:'POST',headers:{origin}});
  const {projects}=await (await call('/api/projects?refresh=1')).json();
  assert.equal(projects.length,1);
  const queued=await (await call('/api/jobs',{method:'POST',headers:{'content-type':'application/json',origin},
    body:JSON.stringify({project:projects[0].id,mode:'full',workers:1,env:{VIDEOHUB_ENCODER:'x264'}})})).json();
  assert.ok(queued.id);
  let job;
  for(let i=0;i<28;i++){
    job=await (await call('/api/jobs/'+encodeURIComponent(queued.id)+'?wait=5',{},8000)).json();
    if(['done','failed','cancelled'].includes(job.state))break;
  }
  assert.equal(job?.state,'done',JSON.stringify({error:job?.error,logs:job?.logs?.slice?.(-24),state:job?.state}));
  const output=fs.realpathSync(job.outputPath);
  assert.ok(output.startsWith(workspace+path.sep));
  assert.match(output,/\.mp4$/i);
  const probe=spawnSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',output],{encoding:'utf8',timeout:15000});
  assert.equal(probe.status,0,probe.stderr);
  const meta=JSON.parse(probe.stdout);
  assert.ok(meta.streams.some(x=>x.codec_type==='video'&&x.codec_name==='h264'&&x.width>0&&x.height>0));
  assert.ok(meta.streams.some(x=>x.codec_type==='audio'));
  assert.ok(+meta.format.duration>=9.5 && +meta.format.duration<=10.5);
  const decode=spawnSync('ffmpeg',['-v','error','-xerror','-i',output,'-f','null','-'],{encoding:'utf8',timeout:20000});
  assert.equal(decode.status,0,decode.stderr);
  const refreshed=await (await call('/api/projects?refresh=1')).json();
  assert.equal(refreshed.projects[0].id,projects[0].id);
  console.log('PASS: real queued render with sandboxed Chrome, H.264 plus audio, complete decode and project reopened.');
  await verifyCaptionExports(origin,workspace);
  } else {
    console.log('PASS: clean Ubuntu first launch, apt-provided FFmpeg and bundled Whisper; native browser not installed or required for transcription.');
  }
} finally {
  if (hubPid) {try{process.kill(hubPid);}catch{}}
  if (app.exitCode===null&&app.signalCode===null){
    const ended=once(app,'exit');app.kill();await Promise.race([ended,delay(3000)]);
    if(app.exitCode===null&&app.signalCode===null) app.kill('SIGKILL');
  }
  app.stdout.destroy();
  app.stderr.destroy();
  app.unref();
}
