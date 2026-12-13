import {extraHair, handProps, hats, support, wardrobe} from './support.mjs';
import {crew, neighbors, streetWardrobe} from './neighborhood.mjs';
import {movement, poseMoods} from './performance.mjs';

export const INK = '#242039';
export const VIEWBOX = '0 0 220 280';
export const CHARACTER_FRAME = Object.freeze({left:-108,top:-60,width:368,height:358,sole:234});
export const BASIC_CHARACTER_FRAME = Object.freeze({...CHARACTER_FRAME,top:-78,height:376});
export const poses = Object.freeze(['stand', 'walk', 'run', 'point', 'shrug', 'surprised', ...Object.keys(movement)]);
export const moods = Object.freeze(['neutral', 'happy', 'angry', 'scared', 'smug', 'shocked', 'sad', 'determined', 'skeptical', 'tired', 'confused', 'laugh']);
export const expressions = Object.freeze([...moods, 'blink', 'talk']);

const bodyBuilds = {
  lean: {torso:.82, shoulders:.83, hips:.83, arms:.82, legs:.82},
  medium: {torso:1, shoulders:1, hips:1, arms:1, legs:1},
  stocky: {torso:1.23, shoulders:1.28, hips:1.18, arms:1.16, legs:1.24},
  muscular: {torso:1.24, shoulders:1.49, hips:1.02, arms:1.53, legs:1.15},
  fuller: {torso:1.58, shoulders:1.28, hips:1.49, arms:1.24, legs:1.37},
};
const heightScales = {short:.82, average:1, tall:1.19};
export const bodyTypes = Object.freeze(Object.keys(bodyBuilds));
export const heightOptions = Object.freeze(Object.keys(heightScales));

const leads = {
  ines: {name: 'Inés Vega', role: 'Field reporter', skin: '#bd744e', hair: 'wave', hairColor: '#30223b',
    head: 'heart', outfit: 'blazer', primary: '#e97987', secondary: '#f5dcad', trousers: '#544775', shoes: '#fff0cf',
    prop: 'recorder', eyes: 'almond', detail: 'earrings'},
  dev: {name: 'Dev Mercer', role: 'Marina electrician', skin: '#75462e', hair: 'fade', hairColor: '#261e31',
    head: 'square', outfit: 'coverall', primary: '#38657c', secondary: '#fac55a', trousers: '#38657c', shoes: '#41364e',
    prop: 'meter', eyes: 'dotted', detail: 'freckles'},
  luz: {name: 'Luz Calder', role: 'Sign painter', skin: '#a86148', hair: 'wrap', hairColor: '#30253c',
    head: 'pear', outfit: 'overalls', primary: '#52a790', secondary: '#f09260', trousers: '#535684', shoes: '#f6d89b',
    prop: 'brush', eyes: 'dotted', detail: 'roundFrames'},
  eli: {name: 'Eli Park', role: 'Photo lab technician', skin: '#e5a779', hair: 'part', hairColor: '#342943',
    head: 'long', outfit: 'windbreaker', primary: '#8079b3', secondary: '#a9d3cf', trousers: '#474160', shoes: '#f9dade',
    prop: 'film', eyes: 'almond', detail: 'beautyMark'},
};

export const cast = Object.freeze({...leads, ...Object.fromEntries(Object.entries({...support,...crew,...neighbors}).map(([id, spec]) => [id, {
  hairColor:'#342638', trousers:'#544962', shoes:'#f2d9b0', eyes:'dotted', ...spec,
}]))});

export const basicCast = Object.freeze({
  ...cast,
  elsie: {...leads.ines,name:'Elsie Vale',role:'Village schoolkeeper',outfit:'woolShawl',primary:'#84775c',secondary:'#a9514f',prop:null,detail:null},
  isaac: {...leads.dev,name:'Isaac Ward',role:'Stone mason',outfit:'workCoat',primary:'#526d57',secondary:'#cca977',prop:null,bodyType:'stocky'},
  nellie: {...leads.eli,name:'Nellie Reed',role:'Market apprentice',outfit:'workCoat',primary:'#826854',secondary:'#a79566',height:'short',prop:null},
});

const heads = {
  heart: 'M58 82 Q58 45 84 36 Q120 21 145 43 Q166 61 161 88 Q155 112 134 128 Q114 144 94 131 Q66 119 58 82Z',
  square: 'M58 81 Q55 44 81 36 Q111 28 140 35 Q163 40 166 74 L163 108 Q160 127 143 133 Q110 142 83 132 Q65 125 60 110Z',
  pear: 'M66 78 Q65 44 88 36 Q115 25 140 39 Q157 50 157 74 Q157 86 168 101 Q173 121 153 132 Q116 147 81 133 Q53 123 57 102Z',
  long: 'M68 79 Q65 45 86 34 Q110 20 137 36 Q157 48 156 75 L151 111 Q144 136 121 140 Q94 143 80 123 Q71 110 68 79Z',
};

const basicHeads = {
  heart:'M52 83C52 52 73 29 109 28C144 27 170 47 170 80C171 118 145 143 111 141C77 140 52 119 52 83Z',
  square:'M52 82C52 51 75 29 108 28C142 26 168 46 169 79C171 115 148 140 112 141C76 142 52 119 52 82Z',
  pear:'M57 80C57 53 78 30 110 29C141 28 161 49 162 78C164 95 172 105 161 121C150 137 130 145 108 143C76 141 50 119 54 96Z',
  long:'M59 84C59 52 80 28 110 26C141 25 163 48 163 83C163 118 145 143 113 145C81 146 59 122 59 84Z',
};
const basicBody = 'M86 139Q91 132 104 130H120Q137 131 142 145Q150 164 145 175Q139 184 112 184Q84 185 78 174Q74 162 86 139Z';

export function basicInk(markup) {
  return markup.replaceAll(INK,'#241726').replace(/#[0-9a-f]{6}\b/gi, color => {
    if (color === '#241726' || color === '#fffefa' || color === '#cec7db') return color;
    const rgb=[1,3,5].map(at=>Number.parseInt(color.slice(at,at+2),16));
    const gray=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
    const warmth=[7,3,-3];
    return '#'+rgb.map((value,i)=>Math.min(255,Math.max(0,Math.round(value*.74+gray*.26+warmth[i]))).toString(16).padStart(2,'0')).join('');
  });
}

const hairstyles = {
  ...extraHair,
  wave: {back: 'M61 78 Q45 48 71 32 Q68 13 93 13 Q110 5 124 19 Q146 9 161 29 Q179 42 165 69 Q179 85 164 113 L148 118 Q155 70 140 51 L76 53 L71 108 Q47 104 49 86Z',
    front: 'M55 75 Q46 52 70 40 Q73 26 94 29 Q112 13 134 27 Q153 19 165 39 Q173 53 161 72 Q148 67 143 48 Q126 64 96 55 Q91 76 71 84 L69 68Z',
    accent: 'M63 57 Q74 43 93 45 Q111 30 132 38'},
  fade: {front: 'M58 83 L56 53 Q58 26 81 24 L142 21 Q165 22 166 48 L166 77 L155 67 L151 51 Q121 57 73 51 L70 71Z',
    accent: 'M67 43 Q87 38 106 42 L144 38'},
  wrap: {front: 'M61 75 Q57 54 72 38 Q59 25 80 19 L91 29 Q113 10 128 23 L131 31 Q160 37 161 68 Q148 57 133 56 Q99 49 68 79Z',
    accent: 'M72 60 Q103 39 148 54', color: '#ec996e'},
  part: {front: 'M67 79 Q54 51 78 33 Q104 13 136 27 Q165 37 162 66 L146 72 Q132 69 119 48 Q103 65 81 67 L77 85Z',
    accent: 'M78 52 Q96 35 115 35 M131 39 L147 53'},
};

const outfits = {
  ...wardrobe,
  ...streetWardrobe,
  blazer: {shell: 'M86 137 L97 130 L124 130 L137 138 L145 174 Q124 184 80 173Z',
    trim: 'M98 133 L111 147 L124 133 L122 174 L103 175Z', detail: 'M94 143 L100 153 L93 161 M130 143 L124 153 L132 161 M132 164 L137 162'},
  coverall: {shell: 'M84 140 L97 131 L127 131 L140 139 L145 173 Q115 184 79 174Z',
    trim: 'M87 140 L137 139 L140 149 L82 151Z', detail: 'M110 152 L110 174 M119 155 H134 V164 H119Z'},
  overalls: {shell: 'M87 138 L96 129 L128 129 L138 138 L143 172 Q114 180 81 173Z',
    trim: 'M94 132 L101 131 L102 150 H122 L123 131 L130 132 L132 174 H91Z', detail: 'M101 155 H123 V166 H101Z'},
  windbreaker: {shell: 'M85 138 L96 130 H128 L141 138 L147 171 Q141 180 82 175Z',
    trim: 'M88 137 L109 153 L136 135 L142 142 L110 162 L84 145Z', detail: 'M111 159 L112 174 M91 167 L102 163 M132 166 L122 163'},
};

export const outfitNames = Object.freeze(Object.keys(outfits));

const basicOutfits = {
  ...outfits,
  workCoat: {shell:'M87 137L95 130H126L139 138L151 185Q115 190 77 184Z',
    trim:'M97 132L111 150L125 132L119 154L109 157L101 151Z',
    detail:'M110 153L108 183M96 167H88V176H99M122 167H136V176H124M115 160v1m-1 8v1m-1 8v1'},
  woolShawl: {shell:'M89 137L98 130H123L136 137L148 193Q116 198 75 193Z',
    trim:'M94 130Q110 143 129 130L140 148Q114 164 84 149Z',
    detail:'M86 150L82 158M94 154L91 161M101 157L99 165M133 151L137 158M128 155L131 163M101 177L100 190M123 178L124 191'},
};
export const basicOutfitNames = Object.freeze(Object.keys(basicOutfits));

const propShapes = {
  ...handProps,
  telephone: '<rect x="-6" y="-17" width="13" height="25" rx="3" fill="#363049"/><path d="M-3 -13H4M-2 4H3" fill="none" stroke="#bfacbd"/>',
  recorder: '<rect x="-10" y="-22" width="19" height="28" rx="3" fill="#edd694"/><rect x="-6" y="-16" width="11" height="8" rx="1" fill="#655980"/><path d="M-5 -3H4M-5 1H4" fill="none"/>',
  meter: '<rect x="-12" y="-20" width="23" height="27" rx="4" fill="#f5bc54"/><path d="M-7 -12H6V-4H-7Z" fill="#add4bc"/><circle cy="1" r="2" fill="#473953"/>',
  brush: '<path d="M-2 9 L-5 -14 L4 -15 L3 9Z" fill="#e6bb77"/><path d="M-8 -12 L-9 -24 L6 -26 L7 -14Z" fill="#68c1b2"/><path d="M-8 -16L6 -18" fill="none"/>',
  film: '<rect x="-8" y="-20" width="16" height="24" rx="3" fill="#ead299"/><path d="M-8 -13H8 M-8 -1H8" fill="none"/><rect x="-4" y="-10" width="8" height="7" fill="#8f80b9"/>',
};

const stance = {
  ...movement,
  stand: {tilt: 0, lift: 0, arms: [[72, 159, 67, 176], [149, 157, 154, 165]], legs: [[95, 205, 92, 228], [126, 204, 130, 228]]},
  walk: {tilt: 3, lift: 1, arms: [[76, 160, 65, 171], [157, 146, 170, 144]], legs: [[75, 200, 63, 228], [137, 202, 155, 226]]},
  run: {tilt: 13, lift: 8, arms: [[72, 157, 57, 147], [157, 148, 173, 125]], legs: [[76, 197, 58, 181], [148, 185, 155, 213]]},
  point: {tilt: 4, lift: 0, arms: [[73, 156, 63, 147], [155, 137, 185, 119]], legs: [[90, 202, 83, 228], [133, 201, 141, 228]]},
  shrug: {tilt: -4, lift: 3, arms: [[65, 153, 53, 130], [156, 152, 171, 128]], legs: [[95, 207, 91, 228], [127, 205, 131, 228]]},
  surprised: {tilt: -7, lift: 9, arms: [[65, 142, 53, 110], [158, 141, 176, 112]], legs: [[83, 199, 72, 220], [139, 197, 152, 219]]},
};

const path = (d, fill = 'none', stroke = INK, width = 4) =>
  '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse = (x, y, rx, ry, fill, stroke = 'none', width = 0) =>
  '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>';
const group = (transform, body) => '<g transform="' + transform + '">' + body + '</g>';

const mouths = {
  neutral: 'M105 109 Q111 112 119 109', happy: 'M101 106 Q111 111 122 105 Q119 117 111 117 Q104 117 101 106Z',
  angry: 'M103 115 Q111 108 120 115', scared: 'M106 112 Q105 105 112 104 Q121 105 118 113 Q111 117 106 112Z',
  blink: 'M105 109 Q111 113 119 109', talk: 'M104 107 Q110 103 119 106 Q122 114 112 116 Q103 116 104 107Z',
  smug: 'M103 112Q116 115 121 106',
  shocked: 'M106 107 Q111 102 116 107 Q122 118 111 119 Q103 118 106 107Z',
  sad: 'M104 116 Q111 106 119 115',
  determined: 'M104 111 L119 109',
  skeptical: 'M104 111Q114 106 120 111',
  tired: 'M106 112L117 112',
  confused: 'M105 112q5 4 8-1t7 0',
  laugh: 'M99 104 Q112 108 124 104 Q121 122 111 120 Q103 119 99 104Z',
  ee: 'M102 108Q112 105 122 107L120 112Q110 115 104 112Z',
  oo: 'M107 106Q112 102 116 107Q121 116 112 117Q105 117 107 106Z',
  closed: 'M104 110L119 110',
  flat: 'M104 111 L119 111',
  flatTalk: 'M104 110 Q111 107 119 110 L118 114 Q111 113 105 114Z',
  flatWide: 'M102 110 Q111 107 121 110 L119 115 Q111 113 104 115Z',
  tenseTalk: 'M103 112 Q111 106 120 111 L118 115 Q112 113 106 116Z',
  wide: 'M103 105 Q111 101 120 105 L119 113 Q111 122 103 113Z',
};

const filledMouths = ['happy', 'talk', 'scared', 'shocked', 'wide', 'laugh', 'oo', 'ee', 'flatTalk', 'flatWide', 'tenseTalk'];

export function face(spec, expression = 'neutral', mouth = expression, blink = expression === 'blink' ? 1 : 0, basic = false, gaze = 0) {
  const brows = {
    neutral: ['M83 77 Q89 74 97 77', 'M125 77 Q132 74 138 77'],
    happy: ['M83 75 Q90 70 97 75', 'M125 75 Q132 70 138 75'],
    angry: ['M83 74 L98 80', 'M124 80 L139 74'],
    scared: ['M83 75 L98 70', 'M124 70 L139 75'],
    smug: ['M83 79 L96 76', 'M124 74 Q132 68 139 72'],
    shocked: ['M82 73 Q90 65 98 71', 'M123 71 Q132 65 140 73'],
    sad: ['M82 78 Q91 78 98 72', 'M124 72 Q132 78 140 78'],
    determined: ['M83 77 L98 81', 'M124 81 L139 77'],
    skeptical: ['M83 78 Q91 75 98 79', 'M124 72 Q131 65 139 71'],
    tired: ['M83 79 L98 79', 'M125 79 L138 79'],
    confused: ['M83 74 Q88 68 97 73', 'M125 79 L139 76'],
    laugh: ['M83 75 Q90 70 97 75', 'M125 75 Q132 70 138 75'],
  };
  const eyebrows = (brows[expression] || brows.neutral).map((d) => path(d, 'none', INK, 3.2)).join('');
  const eyes = [91, 131].map((x) => {
    if (blink) return path('M' + (x - 5) + ' 88 h10', 'none', INK, 3);
    if (['happy', 'laugh'].includes(expression)) return path('M' + (x - 5) + ' 88 q5 -8 10 0', 'none', INK, 2.8);
    if (expression === 'smug' || expression === 'tired') {
      return ellipse(x+gaze, 89, 4.8, 3, INK) + path('M' + (x - 6) + ' 86 h12', 'none', INK, 2);
    }
    const wide = ['scared', 'shocked'].includes(expression);
    return ellipse(x+(wide?0:gaze), 88, wide ? 6 : 4.7, wide ? 8 : 5.5, wide ? '#fff0dc' : INK, wide ? INK : 'none', 1.6)
      + (wide ? ellipse(x+gaze*.65, 89, 2.7, 3.7, INK) : spec.eyes === 'almond' ? path('M' + (x+gaze - 6) + ' 85 q6 -4 12 0', 'none', INK, 1.6) : '');
  }).join('');
  const details = {
    earrings: ellipse(68, 105, 4.4, 7, '#fac55a', INK, 2.2) + ellipse(152, 100, 3.3, 6, '#fac55a', INK, 2),
    freckles: [80, 84, 88, 134, 138, 142].map((x) => ellipse(x, x % 3 + 99, 1.3, 1.3, '#d38b59')).join(''),
    roundFrames: ellipse(91, 88, 13, 10, 'none', '#744056', 2.4) + ellipse(131, 88, 13, 10, 'none', '#744056', 2.4) + path('M105 87Q111 83 117 87', 'none', '#744056', 2.4),
    beautyMark: ellipse(133, 105, 1.9, 1.9, INK),
  };
  return eyebrows + eyes + (basic?'':path('M111 91 L108 100 L113 101', 'none', '#744056', 2)) +
    path(mouths[mouth] || mouths.neutral, filledMouths.includes(mouth) ? INK : 'none', INK, 2.4) +
    (['happy', 'laugh', 'ee'].includes(mouth) ? path('M105 108 Q111 111 118 108', 'none', '#fff0d5', 1.6) : '') + (details[spec.detail] ?? '');
}

function profileHead(spec,expression,blink){
  const soft='M72 83Q63 56 82 38Q107 21 135 34Q151 41 153 63L155 77L166 92Q169 97 160 101L154 101L154 111Q150 131 130 135Q111 140 95 130Q79 122 74 103Z';
  const profileHair=spec.hair==='fade'
    ? 'M73 88L68 56Q69 38 82 34Q107 24 135 31Q150 34 154 53L153 68L145 60Q123 61 102 70L96 88L85 92Z'
    : 'M73 91Q59 68 70 48Q80 27 107 24Q136 19 152 41Q164 52 154 68Q141 64 132 49Q121 64 95 66L92 86L83 96Z';
  const tense=expression==='tired'||expression==='determined';
  return path(soft,spec.skin,INK,4.5)
    + path('M76 91Q81 87 92 88Q87 99 99 116Q109 130 130 133Q108 140 94 130Q77 117 76 91Z','#84455a','none',0)
      .replace('/>',' opacity=".27"/>')
    + ellipse(98,98,9,12,spec.skin,INK,2.6)
    + path('M96 101Q101 94 104 100','none','#91546a',2.4)
    + path(profileHair,spec.hairColor,INK,3)
    + path(spec.hair==='fade'?'M80 47Q108 32 142 40':'M81 49Q107 31 132 38','none','#996c92',2.9)
    + path(tense?'M130 79L143 82':'M129 78Q137 72 146 76','none',INK,3.1)
    + (blink?path('M134 88L145 91','none',INK,2.4):ellipse(141,89,3.7,4.8,INK))
    + path(tense?'M143 113L151 112':'M143 111Q148 114 153 111','none',INK,2.3);
}

export function character(id, {pose = 'stand', blendFrom, poseMix = 1, expression, mood, blink, mouth, gaze = 0, view = 'front', parts = {}, showProp = true, stride = 0, style = 'vice-city'} = {}) {
  const basic = style === 'basic';
  const roster = basic ? basicCast : cast;
  if (!Object.hasOwn(roster, id) || !Object.hasOwn(stance, pose)) throw new Error('Unknown character or pose');
  const spec = {...roster[id], ...parts};
  const target=stance[pose];
  const source=blendFrom&&stance[blendFrom];
  const mix=(a,b)=>a+(b-a)*poseMix;
  const limbs=(a,b)=>b.map((points,i)=>points.map((value,j)=>mix(a[i][j],value)));
  const {arms, legs, tilt, lift, rotation = 0, carry, walkCycle} = source ? {
    ...target,
    arms:limbs(source.arms,target.arms),legs:limbs(source.legs,target.legs),
    tilt:mix(source.tilt,target.tilt),lift:mix(source.lift,target.lift),
    rotation:mix(source.rotation??0,target.rotation??0),
  } : target;
  if(spec.bodyType && !Object.hasOwn(bodyBuilds,spec.bodyType)) throw new Error('Unknown body build: '+spec.bodyType);
  if(spec.height && !Object.hasOwn(heightScales,spec.height)) throw new Error('Unknown cast height: '+spec.height);
  const build = bodyBuilds[spec.bodyType] ?? bodyBuilds.medium;
  const height = heightScales[spec.height] ?? 1;
  const legacyWidth = spec.bodyType ? 1 : spec.physique ?? 1;
  const widthFromCenter = (x,scale) => 110+(x-110)*scale;
  const torsoScale = spec.torsoScale ?? 1.33;
  const shoulderLift = 30 * (torsoScale - 1);
  const headLift = 44 * (torsoScale - 1);
  const basicLift = basic ? 17 : 0;
  const angle = 2 * Math.PI * stride;
  const locomotion = walkCycle || ['walk','run','dance'].includes(pose);
  const phase = locomotion ? Math.cos(angle) : 1;
  const hipXs = [97, 124];
  const shoulderXs = [87, 135];
  const trouserLegs = legs.map(([kneeX, kneeY, footX, footY], i) => {
    const hip = hipXs[i];
    const hipX = widthFromCenter(hip,build.hips);
    if (locomotion) {
      const step = (i ? -1 : 1) * Math.sin(angle);
      const liftOff = Math.max(0, step) * (pose === 'run' ? 17 : 8);
      footY -= liftOff;
      kneeY -= liftOff * 0.55;
    }
    const knee = hipX + (kneeX - hip) * phase;
    const foot = hipX + (footX - hip) * phase;
    const limb = 'M' + hipX + ' ' + (170 - lift - basicLift) + ' L' + knee + ' ' + kneeY + ' L' + foot + ' ' + footY;
    if(basic) return path(limb+' l'+(i===0?-7:8)+' 2','none',INK,5.2*build.legs);
    return path(limb, 'none', INK, 6+6*build.legs) + path(limb, 'none', spec.trousers, 6*build.legs)
      + path('M' + (foot - 6) + ' ' + (footY - 3) + ' q6 -3 12 -1 q8 2 8 6 q0 4 -6 4 h-13 q-3 -4 -1 -9Z', spec.shoes, INK, 3.2);
  }).join('');
  const armShapes = arms.map(([elbowX, elbowY, handX, handY], i) => {
    const base = shoulderXs[i];
    const shoulder = widthFromCenter(base,build.shoulders);
    const armPhase = walkCycle && i === 1 ? 1 : phase;
    const elbow = shoulder + (elbowX - base) * armPhase;
    const hand = shoulder + (handX - base) * armPhase;
    elbowY -= shoulderLift * 0.55 + basicLift*.55;
    handY -= shoulderLift * (['salute','think','cower','listen'].includes(pose) ? 1.05 : 0.4) + basicLift*.32;
    if (pose === 'wave' && i === 1) handY += 8 * Math.sin(angle);
    const limb = 'M' + shoulder + ' ' + (144 - lift - shoulderLift - basicLift) + ' Q' + elbow + ' ' + elbowY + ' ' + hand + ' ' + handY;
    return (basic ? path(limb,'none',INK,5.4*build.arms) : path(limb, 'none', INK, 4.2+5.8*build.arms) + path(limb, 'none', spec.primary, 5.8*build.arms))
      + (i === 1 && pose === 'point' ? path('M' + (hand - 3) + ' ' + handY + ' q6 -6 16 -4 q4 1 -1 4 l-7 2 q0 8 -8 4Z', basic?INK:spec.skin, INK, 2.4)
        : ellipse(hand, handY, basic?4.9:5.6, basic?5.1:6, basic?INK:spec.skin, INK, basic?0:2.6))
      + (i === 1 && showProp && spec.prop && (carry || ['stand', 'walk', 'run', 'listen'].includes(pose))
        ? group('translate(' + (hand + 2) + ' ' + (handY - 4) + ') rotate(' + (pose === 'run' ? 22 : -11) + ')', '<g stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + propShapes[spec.prop] + '</g>') : '');
  }).join('');
  const clothing = (basic?basicOutfits:outfits)[spec.outfit];
  const hair = hairstyles[spec.hair];
  const capsule = basic && !['dress','woolShawl','workCoat'].includes(spec.outfit);
  const back=view==='back';
  const feeling = mood ?? (expression === 'blink' || expression === 'talk' ? 'neutral' : expression) ?? poseMoods[pose] ?? 'neutral';
  const profile=view==='profile'&&!basic;
  const body = group('translate(0 ' + (-lift-basicLift) + ')',
    group('translate(110 174) '+(profile?'rotate(7) ':'')+'scale(' + build.torso + ' ' + torsoScale + ') translate(-110 -174)',
      path(capsule?basicBody:clothing.shell, spec.primary) + (back
        ? path('M91 146Q109 154 134 146','none',spec.secondary,2.3)
        : path(clothing.trim, spec.secondary, INK, 2.1) + path(clothing.detail, 'none', INK, 2.3)))
    + group('translate(0 ' + -headLift + ') translate(0 136) scale(1 ' + 1/height + ') translate(0 -136) rotate(' + tilt + ' 111 136)',
      profile?profileHead(spec,feeling,blink):
      (hair.back ? path(hair.back, spec.hairColor) : '') + path((basic?basicHeads:heads)[spec.head], back?spec.hairColor:basic?'#fffefa':spec.skin, INK, basic?4.9:4.5)
      + (basic&&!back ? '<path d="M65 88Q74 116 111 126Q139 134 154 112Q142 134 116 137Q78 136 65 109Z" fill="#cec7db" opacity=".52"/>' : '')
      + path(hair.front, hair.color || spec.hairColor) + path(hair.accent, 'none', hair.color ? '#ffcf90' : '#9e6989', 2.6)
      + (back?'':face(spec, feeling, mouth ?? (expression === 'talk' ? 'talk' : feeling), blink ?? expression === 'blink',basic,gaze))
      + (spec.hat ? '<g stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + hats[spec.hat] + '</g>' : '')));
  const handsInFront=pose==='bodyweightSquat'||pose.startsWith('archive');
  const drawing = group('translate(0 234) scale(1 ' + height + ') translate(0 -234) rotate(' + rotation + ' 110 225) translate(110 0) scale(' + legacyWidth + ' 1) translate(-110 0)',
    trouserLegs + (handsInFront ? body+armShapes : armShapes+body));
  return basic ? basicInk(drawing) : drawing;
}

export function characterSvg(id, options) {
  const {left,top,width,height} = options?.style==='basic' ? BASIC_CHARACTER_FRAME : CHARACTER_FRAME;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [left,top,width,height].join(' ') + '">' + character(id, options) + '</svg>';
}


const npcClothes = [
  ['cardigan','#7b9e9a','#f0b981'], ['aloha','#ca8775','#e6d19f'], ['vest','#697891','#e8a891'],
  ['sports','#ad849b','#e9d6a3'], ['apron','#729887','#f1bf8c'], ['windbreaker','#b8807a','#a6c8bc'],
];

export function npcVariant(index) {
  if (!Number.isSafeInteger(index) || index < 0) throw new Error('NPC index must be a non-negative integer');
  const roles = Object.keys({...support,...crew,...neighbors});
  const [outfit,primary,secondary] = npcClothes[Math.floor(index / roles.length) % npcClothes.length];
  return {id:roles[index % roles.length],parts:{outfit,primary,secondary,prop:null,hat:null}};
}
export {bodyBuilds, heightScales, outfits, propShapes, stance};
