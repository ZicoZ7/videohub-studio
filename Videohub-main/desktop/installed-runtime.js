import path from 'node:path';
import fs from 'node:fs';

const existsFile = file => { try { return fs.statSync(file).isFile(); } catch { return false; } };
const ffmpegFiles = dir => ['ffmpeg.exe', 'ffprobe.exe'].map(name => path.join(dir, name));

function linuxRuntime(resources,state,inherited) {
  const root=path.resolve(resources,'studio');
  const runtime=path.join(resources,'runtime');
  const node=path.join(runtime,'node','node');
  const whisper=path.join(runtime,'whisper','whisper-cli');
  const data=inherited.VIDEOHUB_DATA_DIR || path.join(state,'hub');
  const oldPath=Object.entries(inherited).find(([k])=>k.toUpperCase()==='PATH')?.[1] || '';
  const env=Object.fromEntries(Object.entries(inherited).filter(([k])=>
    !['PATH','VIDEOHUB_MEDIA_SETUP','VIDEOHUB_FFMPEG_DIR','VIDEOHUB_LEGACY_WORKSPACE'].includes(k.toUpperCase())));
  Object.assign(env,{
    PATH:[...new Set([path.dirname(node),...oldPath.split(path.delimiter).filter(Boolean),'/usr/local/bin','/usr/bin','/bin'])].join(path.delimiter),
    VIDEOHUB_DATA_DIR:data,
    VIDEOHUB_PORT:inherited.VIDEOHUB_PORT || '7790',
    VIDEOHUB_WHISPER_CACHE:path.join(data,'models'),
    WHISPER_CLI:inherited.WHISPER_CLI || whisper,
    VIDEOHUB_SHARED_RELEASE:'1',
  });
  return {hubDir:path.join(root,'Videohub-main'),node,env,profile:state,member:false,shared:true,required:[node,whisper]};
}



// All mutable state is outside the versioned installation, so replacing it never changes films or settings.
function macRuntime(resources, state, inherited, isFile) {
  const root = path.resolve(resources, 'studio');
  const runtime = path.join(resources, 'runtime');
  const node = path.join(runtime, 'node', 'node');
  const whisper = path.join(runtime, 'whisper', 'whisper-cli');
  const data = inherited.VIDEOHUB_DATA_DIR || path.join(state, 'hub');
  const oldPath = Object.entries(inherited).find(([key]) => key.toUpperCase() === 'PATH')?.[1] || '';
  const candidates = ['/opt/homebrew/bin', '/usr/local/bin', '/usr/bin', '/bin'];
  const env = Object.fromEntries(Object.entries(inherited).filter(([key]) => !['PATH', 'VIDEOHUB_MEDIA_SETUP', 'VIDEOHUB_LEGACY_WORKSPACE'].includes(key.toUpperCase())));
  Object.assign(env, {
    PATH: [...new Set([path.dirname(node), ...oldPath.split(path.delimiter).filter(Boolean), ...candidates])].join(path.delimiter),
    VIDEOHUB_DATA_DIR: data,
    VIDEOHUB_PORT: inherited.VIDEOHUB_PORT || '7790',
    VIDEOHUB_WHISPER_CACHE: path.join(data, 'models'),
    VIDEOHUB_SHARED_RELEASE: '1',
  });
  if (!env.WHISPER_CLI && isFile(whisper)) env.WHISPER_CLI = whisper;
  return {hubDir:path.join(root,'Videohub-main'), node, env, profile:state, member:false, shared:true, required:[node]};
}

export function installedRuntime(resources, state, inherited = process.env, isFile = existsFile, platform = process.platform) {
  if (platform === 'darwin') return macRuntime(resources,state,inherited,isFile);
  if (platform === 'linux') return linuxRuntime(resources,state,inherited);
  const root = path.resolve(resources, 'studio');
  const runtime = path.join(resources, 'runtime');
  const nodeDir = path.join(runtime, 'node');
  const mediaDir = path.join(runtime, 'ffmpeg');
  const whisper = path.join(runtime, 'whisper', 'whisper-cli.exe');
  const node = path.join(nodeDir, 'node.exe');
  const shared = isFile(path.join(runtime, 'setup-on-demand'));
  const member = shared || isFile(path.join(runtime, 'member-no-ffmpeg'));
  const legacyProfile = state + ' Community';
  // Do not move, merge, or rewrite existing data. Honor either legacy profile.
  const legacy = shared && !isFile(path.join(state,'hub','config.json'))
    && isFile(path.join(legacyProfile,'hub','config.json'));
  const profile = member && (!shared || legacy) ? legacyProfile : state;
  const data = inherited.VIDEOHUB_DATA_DIR || path.join(profile, 'hub');
  const entries = Object.entries(inherited);
  const oldPath = entries.find(([key]) => key.toUpperCase() === 'PATH')?.[1] || '';
  const installedSystemMedia = member
    ? [inherited.VIDEOHUB_FFMPEG_DIR, path.join(data,'media-runtime','ffmpeg'), ...oldPath.split(path.delimiter), 'C:\\ffmpeg\\bin']
      .filter(Boolean).map(dir => dir.trim().replace(/^"(.*)"$/, '$1'))
      .find(dir => path.isAbsolute(dir) && ffmpegFiles(dir).every(isFile))
    : null;
  const env = Object.fromEntries(entries.filter(([key]) => !['PATH', 'VIDEOHUB_MEDIA_SETUP', 'VIDEOHUB_FFMPEG_DIR'].includes(key.toUpperCase())));
  Object.assign(env, {
    PATH: [nodeDir, member ? installedSystemMedia : mediaDir, oldPath].filter(Boolean).join(path.delimiter),
    VIDEOHUB_DATA_DIR: data,
    VIDEOHUB_PORT: inherited.VIDEOHUB_PORT || ((legacy || (member && !shared)) ? '7791' : '7790'),
    VIDEOHUB_WHISPER_CACHE: path.join(data, 'models'),
    WHISPER_CLI: whisper,
  });
  if (member) env.VIDEOHUB_MEDIA_SETUP = 'member';
  if (shared) env.VIDEOHUB_SHARED_RELEASE = '1';
  if (legacy) env.VIDEOHUB_LEGACY_WORKSPACE = '1';
  if (installedSystemMedia) env.VIDEOHUB_FFMPEG_DIR = installedSystemMedia;
  return {hubDir:path.join(root, 'Videohub-main'), node, env, profile, member, shared,
    required:[node, whisper, ...(member ? [] : ffmpegFiles(mediaDir))]};
}

export function assertInstalledRuntime(plan, isFile = existsFile) {
  for (const file of plan.required) {
    if (!isFile(file)) throw new Error('VideoHub is missing ' + path.basename(file) + '. Reinstall VideoHub.');
  }
}
