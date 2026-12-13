import {access, cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {build} from 'esbuild';
import {filmSettings} from './profiles.mjs';

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));
const writeJson = (file, value) => writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
const {width, height, fps, durationInFrames, title, style, shots} = filmSettings(await readJson('film.json'));
await build({entryPoints: ['src/live.js'], bundle: true, outfile: 'live/scene.js', format: 'esm'});
await writeFile('live/index.html', `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Film preview</title>
<style>body { margin: 0; } canvas { display: block; }</style>
<canvas width="${width}" height="${height}"></canvas>
<script type="module" src="./scene.js"></script>
</html>\n`);
await writeJson('live/data.json', {width, height});
if (style === 'wojak') {
  await build({entryPoints:['src/style/cast.mjs'],bundle:true,outfile:'live/wojak-cast.js',format:'esm'});
}
if (['wojak-pro','vice-city-pro'].includes(style)) {
  await build({entryPoints:['src/'+style+'/studio.mjs'],bundle:true,outfile:'live/wojak-cast.js',format:'esm'});
}
if (style === '3d-film') {
  await cp('public/film3d', 'live/film3d', {recursive:true});
  await build({entryPoints:['src/style/cast-preview.mjs'], bundle:true, outfile:'live/cast.js', format:'esm'});
  await writeFile('live/cast.html', `<!doctype html>
<html lang="en"><meta charset="utf-8"><title>3D Film cast preview</title>
<style>html,body{margin:0;height:100%;background:#3c4854}canvas{display:block;width:100%;height:100%;object-fit:contain}</style>
<canvas width="640" height="480"></canvas><script type="module" src="./cast.js"></script></html>\n`);
}
if (style==='3d-film-pro') await cp('public/film3dpro','live/film3dpro',{recursive:true});
if (['3d-film','3d-film-pro','wojak','wojak-pro','vice-city-pro','glass-edit','glass-edit-workflow','pixel-explain','pixel-explain-layout','vox','vox-greenwich','vox-people'].includes(style)) {
  let frame = 0;
  const shotList = shots?.length ? shots : [{name:title,frames:durationInFrames}];
  await writeJson('shots.json', shotList.map(({name, frames}, index) => {
    const t0 = frame / fps;
    frame += frames;
    return {name:name || 'Shot ' + (index + 1), t0, t1:frame / fps};
  }));
}

await mkdir('.videohub', {recursive: true});
const projectFile = '.videohub/project.json';
const existing = await readJson(projectFile).catch((error) => {
  if (error.code === 'ENOENT') return {};
  throw error;
});
const supportsCaptions = (!existing.transcript?.file || existing.transcript.file === 'voice/words.json') &&
  await access('voice/words.json').then(() => true, () => false);
await writeJson(projectFile, {
  title,
  ...existing,
  live: {audio: 'public/audio/mix.wav', ...existing.live, page: 'live/index.html', fps, dur: durationInFrames / fps},
  render: {script:'render.js',workers:1,...existing.render,fps,env:{...existing.render?.env,DUR:String(durationInFrames/fps)}},
  ...(supportsCaptions && {transcript:{file:'voice/words.json',burnIn:false,...existing.transcript}}),
});
