import {readFileSync} from 'node:fs';
import path from 'node:path';

const styles=new Set(['basic','vice-city','3d-film','wojak','wojak-pro','vice-city-pro','glass-edit','pixel-explain','vox','explainer-pro','ps2','3d-film-pro','diagram-motion','gym-explainer','paper-systems','arc-lockin-assets']);

export function readStudioEdition(repo) {
  try {
    const value=JSON.parse(readFileSync(path.join(repo,'MEMBER-BUILD.json'),'utf8'));
    if(value.edition==='community'){
      const supported=Array.isArray(value.styles)?[...new Set(value.styles.filter(style=>styles.has(style)))]:[];
      return {edition:'community',styles:supported};
    }
  }catch{}
  return {edition:'owner',styles:null};
}
