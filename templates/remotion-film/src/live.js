import film from '../film.json';
import {filmSettings} from '../profiles.mjs';
import {createScene} from './scene.js';

const settings = filmSettings(film);
if (settings.style === '3d-film') settings.assetsBase = new URL('./film3d/', document.baseURI).href;
if (settings.style === '3d-film-pro') settings.assetsBase = new URL('./film3dpro/',document.baseURI).href;
const scene = createScene(document.querySelector('canvas'), settings);
const frameAt = (seconds) => Math.min(settings.durationInFrames - 1, Math.max(0, Math.floor(seconds * settings.fps + 1e-6)));
window.renderOut = (seconds) => scene.drawFrame(frameAt(seconds));
if (scene.setLook) window.VH_SET_LOOK = (preset, seconds) => scene.setLook(preset, frameAt(seconds));
if (scene.setEnvironment) window.VH_SET_ENVIRONMENT = (options, seconds) => scene.setEnvironment(options, frameAt(seconds));
Promise.resolve(scene.ready).then(() => {
  window.renderOut(0);
  window.READY = true;
}).catch((error) => {
  console.error(error);
  document.body.textContent = 'Preview could not load: ' + error.message;
});
