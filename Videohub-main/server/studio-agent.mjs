// Stdio entry for the app's copyable connection prompts. Reuse bundled tools
// if launched from an installer, even when the coding client filters PATH.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hub = fileURLToPath(new URL('../', import.meta.url));
const runtime = path.resolve(hub, '..', '..', 'runtime');
const bundledNode = path.join(runtime, 'node', 'node.exe');
if (process.platform === 'win32' && path.resolve(process.execPath).toLowerCase() === bundledNode.toLowerCase() && fs.existsSync(bundledNode)) {
  const pathKey = Object.keys(process.env).find(key => key.toUpperCase() === 'PATH') || 'Path';
  const shared = fs.existsSync(path.join(runtime,'setup-on-demand'));
  const member = shared || fs.existsSync(path.join(runtime,'member-no-ffmpeg'));
  if (shared) process.env.VIDEOHUB_SHARED_RELEASE = '1';
  const candidates = [process.env.VIDEOHUB_FFMPEG_DIR,
    process.env.VIDEOHUB_DATA_DIR && path.join(process.env.VIDEOHUB_DATA_DIR,'media-runtime','ffmpeg')];
  const media = candidates.find(dir => dir && path.isAbsolute(dir) && ['ffmpeg.exe','ffprobe.exe'].every(name => {
    try { return fs.statSync(path.join(dir,name)).isFile(); } catch { return false; }
  }));
  if (member) process.env.VIDEOHUB_MEDIA_SETUP = 'member';
  process.env[pathKey] = [path.dirname(bundledNode), member ? media : path.join(runtime,'ffmpeg'), process.env[pathKey]].filter(Boolean).join(path.delimiter);
  process.env.WHISPER_CLI ||= path.join(runtime,'whisper','whisper-cli.exe');
  if (process.env.VIDEOHUB_DATA_DIR) process.env.VIDEOHUB_WHISPER_CACHE ||= path.join(process.env.VIDEOHUB_DATA_DIR,'models');
}
await import('./mcp.js');
