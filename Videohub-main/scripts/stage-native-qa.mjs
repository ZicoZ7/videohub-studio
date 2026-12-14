// Hosted runner only. Copies the reviewed tracked public payload, not a working user's files.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const platform = process.platform;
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
git(['diff', '--quiet', 'HEAD', '--']);
const rootFile = /^(?:README\.md|SKILL\.md|STYLE-DOCS\.json|MEMBER-BUILD\.json|LICENSE|THIRD-PARTY-NOTICES\.md)$/;
const rootDir = /^(?:references|templates|studio-demos|LICENSES|scripts)\//;
const hubDir = /^Videohub-main\/(?:claude|docs|engine-hooks|examples|scripts|server|skill|templates|ui)\//;
const hubFile = /^Videohub-main\/(?:README\.md|package\.json|package-lock\.json|LICENSE)$/;
for (const name of git(['ls-files','-z']).split('\0').filter(Boolean)) {
  if (!rootFile.test(name) && !rootDir.test(name) && !hubDir.test(name) && !hubFile.test(name)) continue;
  assert.ok(!/\\|(^|\/)\.\.(\/|$)/.test(name));
  if (/(^|\/)\.(?!well-known\/)|(?:\.test\.js|\.ps1|\.exe|\.cmd|\.pem|\.pfx|\.p12)$/i.test(name)) continue;
  const from = path.join(root,name);
  assert.ok(fs.lstatSync(from).isFile(), 'Tracked symlink/special file rejected: '+name);
  assert.ok(fs.realpathSync(from).startsWith(path.resolve(root)+path.sep),'Escaped public checkout: '+name);
  const to = path.join(studio,name);
  fs.mkdirSync(path.dirname(to),{recursive:true});
  fs.copyFileSync(from,to);
}

const docs = JSON.parse(fs.readFileSync(path.join(studio,'STYLE-DOCS.json'),'utf8'));
assert.equal(Object.keys(docs.styles).length,12);
for (const name of [...docs.shared,...Object.values(docs.styles).flat()]) {
  assert.ok(typeof name==='string' && !path.isAbsolute(name) && !name.split('/').includes('..'));
  assert.ok(fs.statSync(path.join(studio,name)).isFile(),'Installed style guide missing: '+name);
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
const version='0.0.0-native-qa';
const folder=path.join(studio,'Videohub-main');
fs.writeFileSync(path.join(studio,'VIDEOHUB-RELEASE-VERSION.txt'),version+'\n');
const dev = JSON.parse(fs.readFileSync(path.join(root,'Videohub-main','desktop','package.json'),'utf8'));
assert.match(dev.devDependencies.electron,/^\d+\.\d+\.\d+$/);
fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({
  name:'videohub-native-qa',version,private:true,author:'arc LockIn Crew',description:'VideoHub Studio native installer smoke',license:'MIT',type:'module',main:'main.js',
},null,2));
const config={
  appId:'com.arclockin.videohub.nativeqa',
  productName:'VideoHub Studio QA',
  electronVersion:dev.devDependencies.electron,
  directories:{output:path.join(stage,'out')},
  files:['main.js','installed-runtime.js','hub-link.js','package.json'],
  extraResources:[{from:studio,to:'studio'},{from:path.dirname(runtime),to:'runtime'}],
  mac:{target:['dmg'],identity:null,hardenedRuntime:false},
  linux:{target:['AppImage'],category:'AudioVideo',executableName:'videohub-studio-qa'},
};
fs.writeFileSync(path.join(stage,'electron-builder.json'),JSON.stringify(config,null,2));
const npm = spawnSync('npm',['ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund'],{cwd:folder,stdio:'inherit'});
assert.equal(npm.status,0,'Installed Studio dependency setup failed');
fs.appendFileSync(process.env.GITHUB_ENV,'VIDEOHUB_NATIVE_STAGE='+stage+'\n');
console.log('Staged reviewed public guides and runtime for '+platform+' '+process.arch+' (QA only).');
