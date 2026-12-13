import path from 'node:path';
import fs from 'node:fs';

const existsFile = file => { try { return fs.statSync(file).isFile(); } catch { return false; } };
const ffmpegFiles = dir => ['ffmpeg.exe', 'ffprobe.exe'].map(name => path.join(dir, name));

// All mutable state is outside the versioned installation, so replacing it never changes films or settings.
export function installedRuntime(resources, state, inherited = process.env, isFile = existsFile) {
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

export function assertInstalledRuntime(plan) {
  for (const file of plan.required) {
    if (!existsFile(file)) throw new Error('VideoHub is missing ' + path.basename(file) + '. Reinstall VideoHub.');
  }
}
