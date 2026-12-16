import {spawnSync} from 'node:child_process';
import {existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {captionCues} from './src/captions.js';

const root = fileURLToPath(new URL('.', import.meta.url));
const [mode, ...args] = process.argv.slice(2);
const temp = join(root, 'tmp', 'remotion');
mkdirSync(temp, {recursive: true});
const browser = process.env.VIDEOHUB_BROWSER;
const cliArgs = [join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js'), mode, 'src/index.jsx'];
let exportPath;
let staging;

if (mode === 'still') {
  const [frame, ...options] = args;
  if (!frame || !/^\d+$/.test(frame)) throw new Error('Usage: npm run still -- <zero-based frame>');
  mkdirSync(join(root, 'qa'), {recursive: true});
  cliArgs.push('Film', `qa/frame-${frame}.png`, `--frame=${frame}`, ...options);
} else if (mode === 'render') {
  const [output, ...options] = args;
  if (!output || !/^(?:render\/)?[a-zA-Z0-9_-]+\.mp4$/.test(output) && output !== 'render/chunks/c_000.mp4') {
    throw new Error('Usage: npm run export -- <new film-local MP4 path>');
  }
  exportPath = resolve(root, output);
  if (existsSync(exportPath)) throw new Error(`Choose a new version filename: ${output} already exists`);
  mkdirSync(dirname(exportPath), {recursive: true});
  staging = join(mkdtempSync(join(temp, 'export-')), 'master.tmp.mp4');
  const concurrency = options.some(option=>/^--concurrency(?:=|$)/.test(option)) ? [] : ['--concurrency=2'];
  cliArgs.push('Film', staging, '--codec=h264', '--crf=16', ...concurrency, ...options);
} else if (mode === 'studio') {
  cliArgs.push(...args);
} else {
  throw new Error('Expected studio, still or render');
}

if (browser && mode !== 'studio') cliArgs.push(`--browser-executable=${browser}`);
let captionInputs;
if (mode !== 'studio') {
  const settingsFile = join(root,'.videohub','project.json');
  const transcript = existsSync(settingsFile) ? JSON.parse(readFileSync(settingsFile,'utf8'))?.transcript : null;
  if (process.env.VIDEOHUB_MANAGED_CC !== '1' && transcript?.burnIn === true) {
    const content = JSON.parse(readFileSync(join(root,'voice','words.json'),'utf8').replace(/^\uFEFF/,''));
    const offset = Number(transcript.offset) || 0;
    const words = (Array.isArray(content) ? content : content.words).map(word => {
      const [start,end,text] = Array.isArray(word) ? word : [word.s ?? word.start,word.e ?? word.end,word.w ?? word.word ?? word.text];
      return [+(Number(start)+offset).toFixed(3),+(Number(end)+offset).toFixed(3),String(text ?? '')];
    }).filter(([start,end,text])=>Number.isFinite(start)&&Number.isFinite(end)&&text.trim());
    captionInputs = join(mkdtempSync(join(temp,'captions-')),'props.json');
    writeFileSync(captionInputs,JSON.stringify({captions:captionCues(words)}));
    cliArgs.push(`--props=${captionInputs}`);
  }
}
const result = spawnSync(process.execPath, cliArgs, {
  cwd: root,
  env: {...process.env, TEMP: temp, TMP: temp, TMPDIR: temp},
  stdio: 'inherit',
});
if (captionInputs) {
  unlinkSync(captionInputs);
  rmdirSync(dirname(captionInputs));
}
if (result.error) throw result.error;
if (result.status === 0 && staging) {
  linkSync(staging, exportPath);
  unlinkSync(staging);
  rmdirSync(dirname(staging));
  console.log(exportPath);
}
process.exitCode = result.status ?? 1;
