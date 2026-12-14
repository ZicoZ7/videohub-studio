export const profiles = {
  youtube: {width: 1920, height: 1080},
  reels: {width: 1080, height: 1920},
  shorts: {width: 1080, height: 1920},
};

export const styles = Object.freeze({basic: 'Basic', 'vice-city': 'Vice City', '3d-film': '3D Film', '3d-film-pro': '3D Film Pro', wojak: 'Wojak Basic', 'wojak-pro': 'Wojak Pro', 'vice-city-pro': 'Vice City Pro', 'glass-edit': 'Glass Edit', 'glass-edit-workflow': 'Glass Edit Workflow', 'pixel-explain': 'Pixel Explain', 'pixel-explain-layout': 'Pixel Explain · Props & Diagrams', 'explainer-pro': 'Explainer Pro', 'diagram-motion': 'Diagram Motion · Bedding', 'diagram-motion-thawing': 'Diagram Motion · Thawing', 'diagram-motion-overhead': 'Diagram Motion · Cutting Boards', 'diagram-motion-microwave': 'Diagram Motion · Microwave', 'diagram-motion-tracking': 'Diagram Motion · Highway', 'diagram-motion-potatoes': 'Diagram Motion · Potatoes',vox: 'Vox', 'vox-greenwich': 'Vox · Geography', 'vox-people': 'Vox · Pixel People'});

export const customStyleId = style => typeof style === 'string' ? /^custom:([a-z0-9]+(?:-[a-z0-9]+)*)$/i.exec(style)?.[1]?.toLowerCase() ?? null : null;

export function filmSettings(film) {
  const style = film.style ?? 'basic';
  if (!Object.hasOwn(styles, style) && (!customStyleId(style) || style.length > 64)) throw new Error(`Unknown style: ${style}`);
  if (!Object.hasOwn(profiles, film.profile)) throw new Error(`Unknown profile: ${film.profile}`);
  const {width, height} = film.size ?? profiles[film.profile];
  for (const [name, value] of Object.entries({width, height, fps: film.fps, durationInFrames: film.durationInFrames})) {
    if (!Number.isSafeInteger(value) || value < 1) throw new Error(`${name} must be a positive integer`);
  }
  if (style === 'explainer-pro' && width * 16 !== height * 9) throw new Error('Explainer Pro needs a 9:16 canvas.');
  if (width % 2 || height % 2) throw new Error('H.264 requires even dimensions');
  return {...film, style, width, height};
}
