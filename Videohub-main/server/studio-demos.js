import fs from 'node:fs';
import path from 'node:path';
import {clean} from './scenes.js';
import {isInside} from './util.js';

const styles = new Set(['basic','vice-city','3d-film','wojak','wojak-pro','vice-city-pro']);
const entry = new Set(['index.html','scene.js','data.json','cast.html','cast.js','wojak-cast.js']);
const folders = new Set(['film3d']);
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.json':'application/json', '.png':'image/png', '.glb':'model/gltf-binary',
};
const miss = () => Object.assign(new Error('This bundled preview is not installed.'), {code:404});

export function demoFolder(repo, style) {
  return styles.has(style) ? path.join(repo,'studio-demos',style+'-library') : null;
}

export function demoAsset(root, input) {
  let parts;
  try { parts = decodeURIComponent(input).split('/'); } catch { return null; }
  if (parts.some(s=>!s || s==='.' || s==='..' || !/^[a-z0-9_.-]+$/i.test(s))) return null;
  if (parts.length === 1 ? !entry.has(parts[0]) : !folders.has(parts[0])) return null;
  const type=types[path.extname(parts.at(-1)).toLowerCase()];
  if (!type) return null;
  const file=path.join(root,'live',...parts);
  try {
    if (!isInside(file, path.join(root,'live')) || !fs.statSync(file).isFile()) return null;
  } catch { return null; }
  return {file,type};
}

export function setupStudioDemos(route, repo) {
  route('GET','/api/studio/demos/:style/preview',(_req,_url,{style})=>{
    const root=demoFolder(repo,style);
    if (!root || !demoAsset(root,'index.html') || !demoAsset(root,'scene.js')) throw miss();
    let scenes;
    try { scenes=clean(JSON.parse(fs.readFileSync(path.join(root,'shots.json'),'utf8'))); } catch { throw miss(); }
    if (!scenes.length) throw miss();
    return {ok:true,url:'/studio-demo/'+style+'/index.html',w:1920,h:1080,scenes};
  });
  route('GET','/studio-demo/:style/(?<file>.+)',(_req,_url,{style,file},res)=>{
    const root=demoFolder(repo,style);
    const item=root&&demoAsset(root,file);
    if (!item) throw miss();
    res.writeHead(200,{'Content-Type':item.type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
    fs.createReadStream(item.file).on('error',()=>res.destroy()).pipe(res);
  });
}
