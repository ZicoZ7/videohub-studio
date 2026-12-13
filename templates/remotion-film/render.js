import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

// VideoHub assembles and muxes the film, so give its native queue one silent master.
const workers = Number(process.argv[2] ?? 1);
if (!Number.isInteger(workers) || workers < 1 || workers > 8) throw new Error('Invalid render worker count');
const gl = process.env.REMOTION_GL ?? (process.platform==='win32' ? 'angle' : 'swangle');
if (!['angle','swangle'].includes(gl)) throw new Error('REMOTION_GL must be angle or swangle');
const runner = fileURLToPath(new URL('./remotion.mjs', import.meta.url));
const result = spawnSync(process.execPath, [
  runner, 'render', 'render/chunks/c_000.mp4', '--muted', '--gl='+gl, '--concurrency='+workers,
], {stdio:'inherit',windowsHide:true});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
