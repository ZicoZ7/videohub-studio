export function proRenderer(original){
 const anchor="import {createHuman, humanFile, loadHuman} from './human.mjs';\nimport {leadActor} from './catalog.mjs';";
 if(!original.replace(/\r/g,'').includes(anchor))throw Error('3D Film cast interface changed; review the Pro adapter.');
 return "// 3D Film Pro renderer, derived from original 3D Film with the Rocketbox cast adapter.\n" +
  original.replace(/\r/g,'').replace(anchor,"import {createHuman, humanFile, loadHuman, leadActor} from './rocketbox.mjs';")
  .replace('export function createFilmScene(', 'export function createFilmProScene(')
  .replace("const baseURL=settings.assetsBase.endsWith('/')?settings.assetsBase:settings.assetsBase+'/';",
   "const assetRoot=settings.assetsBase??new URL('/style-previews/3d-film-pro-cast/',location.href).href;\n  const baseURL=assetRoot.endsWith('/')?assetRoot:assetRoot+'/';");
}

