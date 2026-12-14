// Hosted runner only. Copies the reviewed tracked public payload, not a working user's files.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const platform = process.platform;
const preview = process.env.VIDEOHUB_MAC_PREVIEW === '1';
assert.ok(!preview || platform === 'darwin');
const product = preview ? 'VideoHub Studio' : 'VideoHub Studio QA';
assert.ok(['linux', 'darwin'].includes(platform), 'Run only on the matching macOS/Linux runner');
assert.equal(process.env.GITHUB_ACTIONS, 'true', 'This script must run on a disposable runner');
const temp = fs.realpathSync(process.env.RUNNER_TEMP);
const stage = fs.mkdtempSync(path.join(temp, 'videohub-native-qa-'));
const app = path.join(stage, 'app');
const studio = path.join(stage, 'studio');
const runtime = path.join(stage, 'runtime', 'node');
const git = args => {
  const r = spawnSync('git', args, { cwd: root, encoding:'utf8', maxBuffer:2*1024*1024 });
  assert.equal(r.status,0,r.stderr);
  return r.stdout;
};
const revision = git(['rev-parse', 'HEAD']).trim();
const rootFile = /^(?:README\.md|SKILL\.md|STYLE-DOCS\.json|MEMBER-BUILD\.json|LICENSE|THIRD-PARTY-NOTICES\.md)$/;
const rootDir = /^(?:references|templates|studio-demos|LICENSES|scripts)\//;
const hubDir = /^Videohub-main\/(?:claude|docs|engine-hooks|examples|scripts|server|skill|templates|ui)\//;
const hubFile = /^Videohub-main\/(?:README\.md|package\.json|package-lock\.json|LICENSE)$/;
for (const row of git(['ls-tree','-rz','--full-tree',revision]).split('\0').filter(Boolean)) {
  const entry = /^([0-9]+) (\S+) ([a-f0-9]{40})\t([\s\S]+)$/.exec(row);
  assert.ok(entry,'Malformed committed tree entry');
  const [,mode,type,oid,name] = entry;
  if (!rootFile.test(name) && !rootDir.test(name) && !hubDir.test(name) && !hubFile.test(name)) continue;
  assert.ok(!/\\|(^|\/)\.\.(\/|$)/.test(name));
  if (/(^|\/)\.(?!well-known\/)|(?:\.test\.m?js|\.ps1|\.exe|\.cmd|\.pem|\.pfx|\.p12)$/i.test(name)) continue;
  assert.ok(type==='blob' && ['100644','100755'].includes(mode), 'Tracked symlink/special file rejected: '+name);
  const to = path.join(studio,name);
  fs.mkdirSync(path.dirname(to),{recursive:true});
  const out = fs.openSync(to,'wx');
  try {
    const blob = spawnSync('git',['cat-file','blob',oid],{cwd:root,stdio:['ignore',out,'inherit']});
    assert.equal(blob.status,0,'Cannot read exact committed blob '+name);
  } finally { fs.closeSync(out); }
}

const docs = JSON.parse(fs.readFileSync(path.join(studio,'STYLE-DOCS.json'),'utf8'));
assert.equal(Object.keys(docs.styles).length,12);
const hashes = new Map(docs.files.map(row=>[row.path,row.sha256]));
for (const name of [...new Set([...docs.shared,...Object.values(docs.styles).flat()])]) {
  assert.ok(typeof name==='string' && !path.isAbsolute(name) && !name.split('/').includes('..'));
  assert.ok(fs.statSync(path.join(studio,name)).isFile(),'Installed style guide missing: '+name);
  assert.match(hashes.get(name)||'', /^[a-f0-9]{64}$/, 'Style guide has no SHA-256: '+name);
  const actual = createHash('sha256').update(fs.readFileSync(path.join(studio,name))).digest('hex');
  assert.equal(actual,hashes.get(name),'Installed style guide hash mismatch: '+name);
}
fs.mkdirSync(app);
fs.mkdirSync(runtime,{recursive:true});
const nodePath = path.join(runtime,'node');
fs.copyFileSync(process.execPath,nodePath);
fs.chmodSync(nodePath,0o755);
fs.copyFileSync(path.resolve(process.execPath,'../../LICENSE'),path.join(runtime,'LICENSE'));
for(const name of ['main.js','installed-runtime.js','hub-link.js']){
  fs.copyFileSync(path.join(root,'Videohub-main','desktop',name),path.join(app,name));
}
const version=preview ? '0.1.11-macos-preview.1' : '0.0.0-native-qa';
const folder=path.join(studio,'Videohub-main');
fs.writeFileSync(path.join(studio,'VIDEOHUB-RELEASE-VERSION.txt'),version+'\n');
const dev = JSON.parse(fs.readFileSync(path.join(root,'Videohub-main','desktop','package.json'),'utf8'));
assert.match(dev.devDependencies.electron,/^\d+\.\d+\.\d+$/);
fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({
  name:preview?'videohub-studio':'videohub-native-qa',version,private:true,author:'arc LockIn Crew',description:preview?'VideoHub Studio macOS preview':'VideoHub Studio native installer smoke',license:'MIT',type:'module',main:'main.js',
},null,2));
const config={
  appId:preview?'com.arclockin.videohub.preview':'com.arclockin.videohub.nativeqa',
  productName:product,
  electronVersion:dev.devDependencies.electron,
  directories:{output:path.join(stage,'out')},
  files:['main.js','installed-runtime.js','hub-link.js','package.json'],
  extraResources:[{from:studio,to:'studio'},{from:path.dirname(runtime),to:'runtime'}],
  mac:{target:['dmg'],identity:preview?'-':null,hardenedRuntime:false,
    ...(preview ? {artifactName:'VideoHub-Studio-${version}-${arch}.dmg'} : {})},
  linux:{target:['AppImage'],category:'AudioVideo',executableName:'videohub-studio-qa'},
};
fs.writeFileSync(path.join(stage,'electron-builder.json'),JSON.stringify(config,null,2));
const npm = spawnSync('npm',['ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund'],{cwd:folder,stdio:'inherit'});
assert.equal(npm.status,0,'Installed Studio dependency setup failed');
fs.appendFileSync(process.env.GITHUB_ENV,'VIDEOHUB_NATIVE_STAGE='+stage+'\n');
console.log('Staged reviewed public guides and runtime for '+platform+' '+process.arch+' ('+(preview?'unnotarized macOS preview candidate':'QA only')+').');
