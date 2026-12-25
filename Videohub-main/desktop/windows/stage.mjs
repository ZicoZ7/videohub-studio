// Files are copied from the exact public commit, never from the working tree.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

assert.ok(process.platform==='win32' && process.arch==='x64' && process.env.GITHUB_ACTIONS==='true','Only stage on hosted Windows x64.');
const root = fileURLToPath(new URL('../../../', import.meta.url));
const [requestedStage,requestedVersion]=process.argv.slice(2);
const stage=fs.realpathSync(requestedStage);
assert.deepEqual(fs.readdirSync(stage),[],'Staging directory must be empty');
const version=requestedVersion;
assert.match(version,/^\d+\.\d+\.\d+$/,'Invalid Windows release version.');
const studio=path.join(stage,'studio');
const git = args => {
  const r = spawnSync('git', args, { cwd: root, encoding:'utf8', maxBuffer:2*1024*1024 });
  assert.equal(r.status,0,r.stderr);
  return r.stdout;
};
const revision = git(['rev-parse', 'HEAD']).trim();
assert.equal(version,git(['show',revision+':VIDEOHUB-RELEASE-VERSION.txt']).trim(),'Requested release version must match committed release version.');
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
const member=JSON.parse(fs.readFileSync(path.join(studio,'MEMBER-BUILD.json'),'utf8'));
assert.equal(member.edition,'community','Windows release must be the public community edition.');
assert.ok(Array.isArray(member.styles) && member.styles.every(id=>typeof id==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)), 'Invalid declared style list.');
assert.equal(new Set(member.styles).size,member.styles.length,'Duplicate public style identifiers.');
assert.deepEqual(Object.keys(docs.styles).sort(),Array.from(member.styles).sort(),'Public style guide index does not match the published community catalog.');
const hashes = new Map(docs.files.map(row=>[row.path,row.sha256]));
for (const name of new Set([...hashes.keys(),...docs.shared,...Object.values(docs.styles).flat()])) {
  assert.ok(typeof name==='string' && !path.isAbsolute(name) && !name.split('/').includes('..'));
  assert.ok(fs.statSync(path.join(studio,name)).isFile(),'Installed style guide missing: '+name);
  assert.match(hashes.get(name)||'', /^[a-f0-9]{64}$/, 'Style guide has no SHA-256: '+name);
  const actual = createHash('sha256').update(fs.readFileSync(path.join(studio,name))).digest('hex');
  assert.equal(actual,hashes.get(name),'Installed style guide hash mismatch: '+name);
}
const [nodeDist,whisperExe,whisperLicense]=process.argv.slice(4);
const bundle=path.join(stage,'runtime'),app=path.join(stage,'app'),nodeDir=path.join(bundle,'node'),whisperDir=path.join(bundle,'whisper');
fs.mkdirSync(app);fs.mkdirSync(nodeDir,{recursive:true});fs.mkdirSync(whisperDir);
for(const name of ['node.exe','LICENSE','npm.cmd','npx.cmd'])fs.copyFileSync(path.join(nodeDist,name),path.join(nodeDir,name));
const npmDir=path.join(nodeDir,'node_modules','npm');
fs.cpSync(path.join(nodeDist,'node_modules','npm'),npmDir,{recursive:true,filter:p=>{assert.ok(!fs.lstatSync(p).isSymbolicLink());return true;}});
fs.copyFileSync(whisperExe,path.join(whisperDir,'whisper-cli.exe'));
fs.copyFileSync(whisperLicense,path.join(whisperDir,'LICENSE'));
fs.writeFileSync(path.join(bundle,'setup-on-demand'),'');
fs.writeFileSync(path.join(bundle,'NOTICE.txt'),'Node.js and npm: see node/LICENSE and node/node_modules/npm/LICENSE.\nwhisper.cpp: see whisper/LICENSE.\nFFmpeg and FFprobe are downloaded on request.\n');
for(const name of ['main.js','installed-runtime.js','hub-link.js'])fs.writeFileSync(path.join(app,name),git(['show',revision+':Videohub-main/desktop/'+name]));
fs.writeFileSync(path.join(studio,'VIDEOHUB-RELEASE-VERSION.txt'),version+'\n');
const dev=JSON.parse(git(['show',revision+':Videohub-main/desktop/package.json']));
assert.equal(dev.version,version,'Desktop package version must equal the committed release version.');
assert.match(dev.devDependencies.electron,/^\d+\.\d+\.\d+$/);
const productName='VideoHub Studio',appId='com.arclockin.videohub.studio.community';
fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({name:'videohub-studio-community',productName,version,description:'Local video production with editable source files.',author:'arc LockIn Crew',license:'MIT',type:'module',main:'main.js'}));
const builder=path.join(stage,'..','out');
const config={
 appId,productName,electronVersion:dev.devDependencies.electron,npmRebuild:false,
 directories:{output:builder},files:['main.js','installed-runtime.js','hub-link.js','package.json'],
 extraResources:[{from:studio,to:'studio'},{from:bundle,to:'runtime'}],
 win:{icon:path.join(studio,'Videohub-main','ui','icon-win.png'),artifactName:'VideoHub-Studio-Setup-'+version+'.exe'},
 nsis:{oneClick:false,perMachine:false,allowElevation:false,allowToChangeInstallationDirectory:true,createDesktopShortcut:true,createStartMenuShortcut:true,deleteAppDataOnUninstall:false},
};
fs.writeFileSync(path.join(stage,'electron-builder.json'),JSON.stringify(config,null,2));
const npm=spawnSync(path.join(nodeDir,'node.exe'),[path.join(npmDir,'bin','npm-cli.js'),'ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund'],{cwd:path.join(studio,'Videohub-main'),stdio:'inherit',windowsHide:true});
assert.equal(npm.status,0,'Installed Studio dependency setup failed');
console.log('Staged exact public commit '+revision+'; checked '+hashes.size+' documented file hashes.');
