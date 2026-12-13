import {cpSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {proRenderer} from './adapt.mjs';
const here=fileURLToPath(new URL('./',import.meta.url)), base=join(here,'..','3d-film'), vice=join(here,'..','vice-city');
export function stageFilmPro(dest, assets){
 const castOnly=/^(actions|body|cast-preview|catalog|dress|face|garment-details|human|identity|light-clothing|physique|sport-shoes|torso-fit)\.mjs$/;
 mkdirSync(join(dest,'shared-vice'),{recursive:true});
 for(const f of readdirSync(base))if(f.endsWith('.mjs')&&f!=='scene.mjs'&&!castOnly.test(f))cpSync(join(base,f),join(dest,f));
 for(const f of ['sets','districts','surfaces','dressing','weather','home','jazz-age','boardwalk','luggage','deco-hotel','river-bridge','hiring-suite','mirage-auditorium'])cpSync(join(vice,f+'.mjs'),join(dest,'shared-vice',f+'.mjs'));
 cpSync(join(vice,'performance.mjs'),join(dest,'shared-performance.mjs'));
 for(const f of ['rocketbox.mjs','study.mjs'])cpSync(join(here,f),join(dest,f));
 writeFileSync(join(dest,'scene.mjs'),proRenderer(readFileSync(join(base,'scene.mjs'),'utf8')));
 cpSync(join(here,'assets'),assets,{recursive:true});
}
