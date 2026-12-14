import {cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync} from 'node:fs';
import {isAbsolute, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {customStyleId, profiles, styles} from '../templates/remotion-film/profiles.mjs';
import {glassEditDemo,glassEditWorkflow} from '../templates/styles/glass-edit/timing.mjs';
import {glassEditMix} from '../templates/styles/glass-edit/sound.mjs';
import {pixelExplainDemo,pixelExplainLayout} from '../templates/styles/pixel-explain/timing.mjs';
import {pixelExplainMix} from '../templates/styles/pixel-explain/sound.mjs';
import {voxFiles,voxGreenwich,voxPeople} from '../templates/styles/vox/timing.mjs';
import {voxMix} from '../templates/styles/vox/sound.mjs';
import {explainerProDemo} from '../templates/styles/explainer-pro/timing.mjs';
import {explainerProMix} from '../templates/styles/explainer-pro/sound.mjs';

import {stageFilmPro} from '../templates/styles/3d-film-pro/stage.mjs';
import {filmProShots,filmProSilence,filmProSettings} from '../templates/styles/3d-film-pro/study.mjs';

const args = process.argv.slice(2);
const [filmsDirectory, slug, profile, style = 'basic'] = args;
const custom = style.length <= 64 ? customStyleId(style) : null;
if (args.length > 4 || !filmsDirectory || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? '') || !Object.hasOwn(profiles, profile) || (!Object.hasOwn(styles, style) && !custom)) {
  throw new Error(`Usage: node scripts/new-film.mjs <VideoHub films directory> <film-slug> <${Object.keys(profiles).join('|')}> [${Object.keys(styles).join('|')}|custom:<workspace-style-id>]`);
}

const template = fileURLToPath(new URL('../templates/remotion-film/', import.meta.url));
const filmDirectory = resolve(filmsDirectory, slug);
const proSource = new URL('../templates/styles/wojak-pro/',import.meta.url);
let customDirectory;
if (custom) {
  const workspace = realpathSync(resolve(process.env.VIDEOHUB_BASE_DIR || resolve(filmsDirectory,'..')));
  const candidate = join(workspace,'asset-library','styles',custom);
  const check = source => {
    const entry = lstatSync(source);
    const inside = relative(workspace, realpathSync(source));
    if (entry.isSymbolicLink() || inside === '..' || inside.startsWith('..'+sep) || isAbsolute(inside)) {
      throw new Error('A custom style cannot link outside the workspace or contain symbolic links.');
    }
    if (!entry.isDirectory() && !entry.isFile()) throw new Error('Unsupported file in custom style.');
    return entry;
  };
  function validateTree(dir) {
    if(check(dir).isDirectory()) for(const child of readdirSync(dir)) validateTree(join(dir,child));
  }
  for (const folder of [join(workspace,'asset-library'),join(workspace,'asset-library','styles'),candidate]) {
    if (!check(folder).isDirectory()) throw new Error('Custom style folder is not a directory: '+folder);
  }
  if (!check(join(candidate,'src','scene.js')).isFile()) throw new Error('Custom styles must contain src/scene.js.');
  validateTree(join(candidate,'src'));
  try { statSync(join(candidate,'public')); validateTree(join(candidate,'public')); }
  catch(error) { if(error.code !== 'ENOENT') throw error; }
  customDirectory = candidate;
}
if (style === 'explainer-pro' && profile === 'youtube') throw new Error('Explainer Pro is vertical; use shorts or reels.');
const diagramStudy = {
  'diagram-motion':'bedding',
  'diagram-motion-thawing':'thawing',
  'diagram-motion-overhead':'boards',
  'diagram-motion-microwave':'microwave',
  'diagram-motion-tracking':'highway',
  'diagram-motion-potatoes':'potatoes',
}[style];
if (diagramStudy && profile === 'youtube') throw new Error('Diagram Motion is vertical; use shorts or reels.');
let diagramStarter;
if (diagramStudy) {
  const [{builtStudies}, {builtStudyMix}] = await Promise.all([
    import('../templates/styles/diagram-motion/built.mjs'),
    import('../templates/styles/diagram-motion/built-sound.mjs'),
  ]);
  diagramStarter = {id:'diagram-motion',module:'built.mjs',entry:'createDiagramMotionBuild',settings:builtStudies[diagramStudy],mix:builtStudyMix};
}
// An existing film has its own edits and review history. mkdir fails if the name is taken.
mkdirSync(filmDirectory);
const templateFiles = new Set(['src', 'film.json', 'package.json', 'package-lock.json', 'preview.mjs', 'profiles.mjs', 'remotion.mjs', 'render.js']);
cpSync(template, filmDirectory, {recursive: true, filter: (source) => {
  const entry = relative(template, source);
  return !entry || templateFiles.has(entry.split(/[\\/]/)[0]);
}});
for (const asset of ['captions.js','captions.css']) {
  cpSync(new URL('../Videohub-main/ui/review/' + asset, import.meta.url), join(filmDirectory, 'src', asset));
}
const styleDirectory = join(filmDirectory, 'src', 'style');
const glassDefaults = {'glass-edit':glassEditDemo,'glass-edit-workflow':glassEditWorkflow}[style];
const pixelDefaults = {'pixel-explain':pixelExplainDemo,'pixel-explain-layout':pixelExplainLayout}[style];
const voxDefaults = {vox:voxFiles,'vox-greenwich':voxGreenwich,'vox-people':voxPeople}[style];
const motionStarter = diagramStarter ?? (style === 'explainer-pro' ? {id:'explainer-pro',entry:'createExplainerProScene',settings:explainerProDemo,mix:explainerProMix} : glassDefaults ? {id:'glass-edit', entry:'createGlassEditScene', settings:glassDefaults, mix:glassEditMix} :
  pixelDefaults ? {id:'pixel-explain', entry:'createPixelExplainScene', settings:pixelDefaults, mix:pixelExplainMix} :
  voxDefaults ? {id:'vox', entry:'createVoxScene', settings:voxDefaults, mix:voxMix} : null);
const entry = motionStarter?.entry ??
  {basic: 'createBasicScene', 'vice-city': 'createViceScene', '3d-film': 'createFilmScene', '3d-film-pro': 'createFilmProScene', wojak: 'createWojakScene', 'wojak-pro': 'createWojakProScene', 'vice-city-pro':'createViceProScene'}[style];
if (customDirectory) {
  cpSync(join(customDirectory,'src'),join(filmDirectory,'src'),{recursive:true,verbatimSymlinks:true});
  const assets=join(customDirectory,'public');
  try { statSync(assets); cpSync(assets,join(filmDirectory,'public'),{recursive:true,verbatimSymlinks:true}); }
  catch(error) { if(error.code !== 'ENOENT') throw error; }
} else if (motionStarter) {
  cpSync(new URL('../templates/styles/' + motionStarter.id + '/', import.meta.url), styleDirectory, {recursive:true});
  const audio=join(filmDirectory,'public','audio');
  mkdirSync(audio,{recursive:true});
  writeFileSync(join(audio,'mix.wav'),motionStarter.mix(motionStarter.settings.study));
} else if (style === '3d-film-pro') {
  stageFilmPro(styleDirectory,join(filmDirectory,'public','film3dpro'));
  mkdirSync(join(filmDirectory,'public','audio'),{recursive:true});
  writeFileSync(join(filmDirectory,'public','audio','mix.wav'),filmProSilence());
} else if (style === '3d-film') {
  cpSync(new URL('../templates/styles/3d-film/', import.meta.url), styleDirectory, {recursive: true, filter: source => !/[\\/]assets$/.test(source)});
  for(const asset of ['sets.mjs','districts.mjs','surfaces.mjs','dressing.mjs','weather.mjs','home.mjs','jazz-age.mjs','boardwalk.mjs','luggage.mjs','deco-hotel.mjs','river-bridge.mjs','hiring-suite.mjs','mirage-auditorium.mjs']){
    cpSync(new URL('../templates/styles/vice-city/'+asset, import.meta.url),join(styleDirectory,'shared-vice',asset));
  }
  cpSync(new URL('../templates/styles/vice-city/performance.mjs', import.meta.url), join(styleDirectory, 'shared-performance.mjs'));
  cpSync(new URL('../templates/styles/3d-film/assets/', import.meta.url), join(filmDirectory, 'public', 'film3d'), {recursive: true});
} else if (style === 'vice-city-pro') {
  const styleSrc = new URL('../templates/styles/',import.meta.url);
  for (const [folder,files] of Object.entries({
    'vice-city-pro':['animal.mjs','architecture.mjs','cast.mjs','detail.mjs','materials.mjs','scene.mjs','studio.mjs','volume.mjs'],
    'wojak-pro':['animal-rig.mjs','face-effects.mjs','finish.mjs','gait.mjs'],
    wojak:['art.mjs','cast.mjs','ink.mjs','limbs.mjs','wardrobe.mjs'],
    'vice-city':['animals.mjs','boardwalk.mjs','cast.mjs','deco-hotel.mjs','districts.mjs','dressing.mjs','hiring-suite.mjs','home.mjs','jazz-age.mjs','luggage.mjs','mirage-auditorium.mjs','neighborhood.mjs','performance.mjs','river-bridge.mjs','sets.mjs','support.mjs','surfaces.mjs','weather.mjs'],
  })) for (const file of files) cpSync(new URL(folder+'/'+file,styleSrc),join(filmDirectory,'src',folder,file));
} else if (style === 'wojak' || style === 'wojak-pro') {
  const sharedWojak = style === 'wojak-pro' ? join(filmDirectory,'src','wojak') : styleDirectory;
  cpSync(new URL('../templates/styles/wojak/', import.meta.url), sharedWojak, {recursive: true});
  for (const asset of ['cast.mjs','animals.mjs','support.mjs','neighborhood.mjs','performance.mjs']) {
    cpSync(new URL('../templates/styles/vice-city/' + asset, import.meta.url), join(filmDirectory, 'src', 'vice-city', asset));
  }
  if (style === 'wojak-pro') {
    cpSync(proSource,join(filmDirectory,'src','wojak-pro'),{recursive:true});
  }
} else {
  mkdirSync(styleDirectory);
  for (const asset of ['cast.mjs','support.mjs','performance.mjs','animals.mjs','sets.mjs','scene.mjs','sfx.mjs','neighborhood.mjs','districts.mjs','surfaces.mjs','dressing.mjs','weather.mjs','home.mjs','jazz-age.mjs','boardwalk.mjs','luggage.mjs','deco-hotel.mjs','blocking.mjs','basic-world.mjs','jazz_foley.py','river-bridge.mjs','hiring-suite.mjs','mirage-auditorium.mjs','portrait-sprites.mjs']) {
    cpSync(new URL('../templates/styles/vice-city/' + asset, import.meta.url), join(styleDirectory, asset));
  }
}
if (!custom) writeFileSync(join(filmDirectory, 'src', 'scene.js'), `export {${entry} as createScene} from './${['wojak-pro','vice-city-pro'].includes(style)?style:'style'}/${motionStarter?.module ?? 'scene.mjs'}';\n`);
const configPath = join(filmDirectory, 'film.json');
const film = JSON.parse(readFileSync(configPath, 'utf8'));
const styleDefaults = motionStarter?.settings ?? (style==='3d-film-pro'?{shots:filmProShots,durationInFrames:filmProSettings.durationInFrames}:{});
writeFileSync(configPath, `${JSON.stringify({...film, ...styleDefaults, title: slug, profile, style}, null, 2)}\n`);
console.log(filmDirectory);
