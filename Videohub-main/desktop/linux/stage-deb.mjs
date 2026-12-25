// Files are copied from the exact public commit, never from the working tree.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

assert.ok(process.platform==='linux' && process.arch==='x64','Only build the Ubuntu x86-64 DEB here');
const root = fileURLToPath(new URL('../../../', import.meta.url));
const [requestedStage,requestedVersion]=process.argv.slice(2);
const stage=fs.realpathSync(requestedStage);
assert.deepEqual(fs.readdirSync(stage),[],'Staging directory must be empty');
const qa=requestedVersion==='--qa';
const version=qa?'0.0.0-native-qa':requestedVersion;
assert.match(version,/^\d+\.\d+\.\d+(-native-qa)?$/);
const packageName=qa?'videohub-studio-qa':'videohub-studio';
const toolchain=JSON.parse(fs.readFileSync(new URL('toolchain.json',import.meta.url),'utf8'));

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
  if (/(^|\/)\.(?!well-known\/)|(?:\.test\.js|\.ps1|\.exe|\.cmd|\.pem|\.pfx|\.p12)$/i.test(name)) continue;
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
const member = JSON.parse(fs.readFileSync(path.join(studio,'MEMBER-BUILD.json'),'utf8'));
assert.ok(Array.isArray(member.styles) && member.styles.length > 0, 'Member style list missing');
assert.equal(new Set(member.styles).size,member.styles.length,'Duplicate member styles');
assert.deepEqual(Object.keys(docs.styles).sort(),[...member.styles].sort(),'Member and style guide index differ');
const hashes = new Map(docs.files.map(row=>[row.path,row.sha256]));
for (const name of new Set([...hashes.keys(),...docs.shared,...Object.values(docs.styles).flat()])) {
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
  fs.writeFileSync(path.join(app,name),git(['show',revision+':Videohub-main/desktop/'+name]));
}
const folder=path.join(studio,'Videohub-main');
fs.writeFileSync(path.join(studio,'VIDEOHUB-RELEASE-VERSION.txt'),version+'\n');
const readCommitFile=name=>git(['show',revision+':'+name]);
const dev=JSON.parse(readCommitFile('Videohub-main/desktop/package.json'));
assert.match(dev.devDependencies.electron,/^\d+\.\d+\.\d+$/);
fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({
  name:packageName,version,private:true,
  author:'VideoHub Studio <184011584+ZicoZ7@users.noreply.github.com>',
  homepage:'https://github.com/ZicoZ7/videohub-studio',
  description:'Local-first video studio',license:'MIT',type:'module',main:'main.js',
},null,2));
const config={
  appId:qa?'com.arclockin.videohub.nativeqa':'com.arclockin.videohub',
  productName:qa?'VideoHub Studio QA':'VideoHub Studio',
  artifactName:packageName+'-'+version+'-linux-x64.deb',
  electronVersion:dev.devDependencies.electron,
  directories:{output:path.join(stage,'out')},
  files:['main.js','installed-runtime.js','hub-link.js','package.json'],
  extraResources:[{from:studio,to:'studio'},{from:path.dirname(runtime),to:'runtime'}],
  linux:{target:['deb'],category:'AudioVideo',executableName:packageName},
  deb:{packageName,depends:toolchain.debDepends},
};
fs.writeFileSync(path.join(stage,'electron-builder.json'),JSON.stringify(config,null,2));
const npm=spawnSync('npm',['ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund'],{cwd:folder,stdio:'inherit'});
assert.equal(npm.status,0,'Installed Studio dependency setup failed');
console.log('Staged '+revision+' with all indexed documentation hashes verified.');
