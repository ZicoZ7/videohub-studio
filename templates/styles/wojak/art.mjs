import {ink, pen} from './ink.mjs';
import {drawArm, drawLeg, fitArm} from './limbs.mjs';
import {bodyBuilds, heightScales, propShapes, stance} from '../vice-city/cast.mjs';
import {outfitColors, signatureDetails, wardrobe as garments} from './wardrobe.mjs';

export const originalCast = {
  micah: {name: 'Micah Vale', role: 'Lead', head: 'long', hair: 'beanie', top: '#38464a', trim: '#303135', trousers: '#505b69'},
  leon: {name: 'Leon Reed', role: 'Best friend', head: 'square', hair: 'crop', top: '#9b6047', trim: '#4d3931', trousers: '#53554e'},
  rina: {name: 'Rina Park', role: 'Partner', head: 'heart', hair: 'bob', top: '#6d586c', trim: '#373037', trousers: '#444b58'},
  tess: {name: 'Tess Mora', role: 'Friend', head: 'round', hair: 'bun', top: '#a48848', trim: '#45342c', trousers: '#52594d'},
  priya: {name: 'Priya Shah', role: 'Coworker', head: 'long', hair: 'part', top: '#486861', trim: '#292b29', trousers: '#57525b', glasses: true},
  ellis: {name: 'Ellis Finch', role: 'Supervisor', head: 'square', hair: 'temples', top: '#818b98', trim: '#66605c', trousers: '#454b50', glasses: true},
};

export const originalAnimals = {
  moss: {name: 'Moss', species: 'dog', coat: '#bc9365'},
  staple: {name: 'Staple', species: 'cat', coat: '#8f929b'},
  parcel: {name: 'Parcel', species: 'pigeon', coat: '#8e9b9f'},
};

const heads = {
  long: 'M-34 -228 Q-28 -255 -2 -255 Q28 -254 34 -229 L32 -193 Q27 -176 10 -165 Q-3 -158 -18 -170 Q-35 -179 -37 -202Z',
  square: 'M-37 -226 Q-33 -253 -2 -255 Q30 -255 37 -233 L38 -200 Q35 -178 18 -168 L-17 -168 Q-33 -175 -39 -199Z',
  heart: 'M-38 -231 Q-32 -255 -1 -256 Q32 -254 36 -229 Q38 -209 26 -187 Q15 -167 2 -163 Q-10 -164 -24 -182 Q-38 -201 -38 -231Z',
  round: 'M-40 -222 Q-36 -253 -4 -256 Q29 -257 39 -232 Q47 -201 28 -181 Q16 -167 -3 -167 Q-24 -168 -36 -184 Q-46 -198 -40 -222Z',
  narrow:'M-30 -232 Q-25 -256 0 -257 Q23 -257 30 -234 L29 -202 Q26 -181 12 -166 Q2 -155 -9 -164 Q-28 -177 -31 -200Z',
  broad:'M-40 -227 Q-36 -255 0 -257 Q36 -255 42 -227 L43 -201 Q40 -179 22 -171 L-20 -171 Q-43 -181 -43 -205Z',
  pear:'M-32 -232 Q-29 -253 -2 -255 Q25 -253 32 -231 Q32 -212 43 -198 Q45 -180 28 -172 Q5 -161 -21 -172 Q-43 -181 -43 -199 Q-34 -212 -32 -232Z',
  angular:'M-38 -224 L-32 -246 -8 -257 19 -253 36 -236 40 -207 29 -177 8 -163 -14 -168 -34 -184 -42 -207Z',
  oval:'M-36 -221 Q-35 -254 -6 -258 Q20 -263 34 -236 Q47 -204 29 -180 Q9 -159 -12 -170 Q-34 -179 -39 -205Z',
  chin:'M-36 -224 Q-32 -254 -2 -255 Q33 -253 36 -226 Q38 -198 26 -181 L17 -167 Q9 -157 -3 -160 Q-25 -168 -34 -189Z',
  soft:'M-39 -226 Q-35 -247 -16 -253 Q11 -263 31 -243 Q45 -226 42 -201 Q38 -183 18 -173 Q-4 -163 -24 -174 Q-44 -188 -39 -226Z',
};
const hair = {
  beanie: 'M-39 -224 Q-38 -260 -8 -267 Q24 -272 37 -245 L41 -224 Q4 -236 -39 -224Z M-37 -231 Q2 -242 39 -231',
  crop: 'M-38 -224 Q-37 -252 -13 -260 L8 -263 29 -251 37 -231 19 -238 5 -241 -4 -236 -19 -240Z',
  bob: 'M-39 -198 Q-55 -239 -32 -256 Q-12 -271 14 -263 Q47 -257 45 -214 L38 -185 28 -204 Q31 -228 23 -242 Q-1 -220 -33 -219Z',
  bun: 'M-43 -216 Q-51 -256 -18 -261 Q-26 -285 -4 -286 Q18 -283 12 -262 Q35 -262 43 -228 L30 -219 23 -242 Q-12 -225 -38 -224Z',
  part: 'M-38 -215 Q-49 -246 -29 -258 Q-9 -271 13 -258 Q31 -262 39 -243 L38 -216 29 -234 Q15 -237 9 -246 Q-11 -231 -33 -227Z',
  temples: 'M-39 -205 Q-49 -232 -32 -241 L-27 -230 -31 -209Z M32 -234 Q48 -227 38 -202 L31 -213Z',
  curls:'M-38 -215 Q-50 -220 -44 -232 Q-50 -246 -34 -250 Q-28 -263 -16 -259 Q-6 -272 7 -263 Q23 -271 31 -257 Q47 -255 46 -240 Q53 -229 39 -217 L31 -232 Q23 -227 17 -238 Q10 -226 1 -235 Q-12 -227 -18 -238 Q-26 -229 -36 -231Z',
  fringe:'M-38 -218 Q-47 -252 -22 -262 Q5 -278 29 -254 Q43 -247 42 -220 L31 -215 27 -232 15 -217 7 -231 -4 -221 -12 -239 -27 -222Z',
  swept:'M-40 -222 Q-44 -251 -21 -261 Q2 -267 24 -256 L42 -264 36 -247 Q43 -235 37 -219 L29 -231 Q18 -240 6 -242 Q-12 -228 -36 -229Z',
  braid:'M-37 -219 Q-49 -251 -19 -263 Q8 -271 31 -253 Q44 -243 38 -221 L29 -235 Q8 -247 1 -247 Q-13 -231 -32 -227 L-28 -198 -33 -190 -32 -176 -41 -169 -47 -181 -43 -199Z',
  shaved:'M-37 -221 Q-39 -251 -10 -260 Q17 -266 36 -243 L39 -229 Q15 -246 -18 -237 L-34 -226Z',
  pony:'M-38 -216 Q-51 -249 -22 -260 Q5 -270 30 -255 L40 -245 Q55 -249 56 -230 L53 -197 42 -186 44 -228 32 -234 Q23 -242 14 -246 Q-3 -232 -32 -226Z',
  waves:'M-41 -216 Q-51 -239 -37 -249 Q-25 -273 1 -262 Q23 -274 39 -250 Q51 -231 43 -204 L32 -211 31 -234 Q17 -229 10 -244 Q1 -231 -17 -233 Q-26 -223 -38 -225Z',
  flat:'M-41 -221 L-42 -241 Q-38 -254 -20 -255 H19 Q35 -255 41 -240 L40 -220 32 -225 27 -238 H-24 L-31 -225Z',
  scarf:'M-41 -217 Q-47 -248 -23 -262 Q7 -274 32 -254 Q46 -239 43 -207 L38 -179 21 -165 32 -195 37 -220 Q19 -245 2 -243 Q-17 -239 -32 -224 L-35 -204 -28 -176 -43 -186Z',
  bald:'M-36 -231 Q-38 -241 -33 -246 M33 -245 Q39 -237 36 -230',
};
const identityLines = {
  hooked:'M0 -214 Q-4 -209 -4 -201 L5 -199 8 -201',
  button:'M-2 -207 Q-9 -200 0 -198 Q7 -199 5 -202',
  bridge:'M3 -215 L-3 -202 L-1 -199 6 -200',
  broad:'M-4 -210 L-8 -201 Q-5 -197 4 -199 L8 -201',
  straight:'M-1 -213 L-5 -200 L4 -199',
  deep:'M2 -215 Q0 -207 -5 -203 L-5 -199 8 -200',
};
const faceMarks = {
  stubble:'M-17 -181 l1 2 m3 3 1 2 m4 2 1 2 m5 0 1 2 m4 -3 1 2 m5 -3 1 1 m4 -4 1 1 m1 -5 1 1',
  mature:'M-20 -199 l-4 8 M20 -199 l4 8 M-14 -177 Q0 -172 14 -177 M-8 -228 h16',
  freckles:'M-23 -198 h1 m3 3 h1 m2 -5 h1 m32 2 h1 m3 3 h1 m2 -4 h1',
  dimple:'M-15 -187 l-2 4 M16 -187 l2 4',
  scar:'M22 -206 l5 6 m-4 -5 -3 2',
};
const faceHair = {
  moustache:'M-17 -187 Q-11 -197 -1 -191 Q7 -197 16 -187 Q8 -185 0 -189 Q-8 -185 -17 -187Z',
  beard:'M-24 -187 Q-18 -181 -16 -180 Q0 -172 17 -179 L26 -187 Q20 -171 7 -164 Q-6 -160 -19 -171Z',
  goatee:'M-10 -178 Q0 -174 10 -178 Q9 -169 1 -165 Q-7 -169 -10 -178Z',
};
const faces = {
  neutral: {brows: [-1, -1], eyes: 3.2, mouth: 'M-9 -186 Q2 -183 11 -187'},
  deadpan: {brows: [0, 0], eyes: 2, mouth: 'M-9 -185 L11 -185'},
  tired: {brows: [2, -2], eyes: 1.7, mouth: 'M-10 -183 Q1 -189 10 -184'},
  worried: {brows: [-5, 4], eyes: 4, mouth: 'M-10 -181 Q1 -192 12 -183'},
  skeptical: {brows: [-5, 2], eyes: 2, mouth: 'M-10 -184 L11 -187'},
  smug: {brows: [-3, 0], eyes: 2, mouth: 'M-11 -187 Q1 -180 12 -192'},
  confused: {brows: [-6, -3], eyes: 3, mouth: 'M-9 -184 Q-2 -178 5 -186 L10 -185'},
  irritated: {brows: [5, -5], eyes: 2, mouth: 'M-12 -181 Q0 -189 10 -186'},
  surprised: {brows: [-5, 5], eyes: 5, mouth: 'M-6 -187 Q2 -194 8 -186 Q12 -174 0 -175 Q-8 -176 -6 -187Z', open: true},
  determined: {brows: [4, -4], eyes: 3, mouth: 'M-11 -185 Q0 -188 11 -185'},
  relieved: {brows: [-3, 3], eyes: 2, mouth: 'M-12 -188 Q0 -172 12 -188'},
  amused: {brows: [-3, -2], eyes: 3, mouth: 'M-13 -189 Q0 -184 14 -190 Q2 -173 -8 -180Z', open: true},
  sad: {brows: [-4, 3], eyes: 2, mouth: 'M-10 -181 Q0 -192 11 -181'},
  embarrassed: {brows:[-4,-2],eyes:2,mouth:'M-9 -186 Q-1 -182 8 -187'},
};
const seatedPoses = new Set(['read', 'write', 'phone', 'think', 'rest', 'tap']);

function face(p, spec, expression, blink, mouth, view) {
  const {path, oval} = p;
  const shape = faces[expression] ?? faces.neutral;
  const skin = '#eeeae3';
  if (!p.surfaceInk) path(heads[spec.head], skin);
  if (view === 'back') {
    if (!p.surfaceInk) {
      path(heads[spec.head], spec.trim);
      if (spec.hair === 'beanie') path(hair.beanie, '#303135');
    }
    return;
  }

  const profile = view === 'profile';
  const spread = spec.eyeSpacing ?? 0;
  const nearEye = (profile ? -11 : -16)-spread;
  const farEye = (profile ? 17 : 15)+spread;
  if (!p.surfaceInk) path(hair[spec.hair],spec.trim);
  if (spec.hair === 'beanie') {
    path('M-29 -237 l-1 8 M-19 -238 l-1 8 M-9 -240 v8 M1 -241 v8 M11 -240 l1 8 M21 -239 l1 8 M31 -237 l2 8', null, '#737276', 1);
  }
  const eye = (x, slope, widthScale = 1) => {
    path(`M${x-7*widthScale} -222 q${7*widthScale} ${slope-4} ${14*widthScale} ${slope}`, null, ink, 1.7);
    if (blink) path(`M${x-6*widthScale} -213 q${6*widthScale} 3 ${12*widthScale} 0`, null, ink, 1.5);
    else {
      const halfHeight = shape.eyes + (spec.eyeHeight ?? 1.1);
      const width = (spec.eyeWidth ?? 7)*widthScale;
      path(`M${x-width} -213 Q${x-1} ${-213-halfHeight*2} ${x+width} -213 Q${x} ${-213+halfHeight*1.5} ${x-width} -213Z`, '#fffdf8', ink, 1.35);
      const gaze=expression==='embarrassed'?3.1:profile?1.5:1;
      oval(x+gaze, -213.2, 1.7*widthScale, Math.min(shape.eyes / 1.55, 2.5), ink, null);
    }
    if (expression === 'tired' || expression === 'worried') path(`M${x-5} -206 q4 3 10 1`, null, '#817870', 1);
  };
  eye(nearEye,shape.brows[0]);
  eye(farEye,shape.brows[1],profile?.73:1);
  path(profile ? 'M5 -212 Q5 -207 9 -204 Q11 -201 5 -200' : identityLines[spec.nose] ?? 'M1 -212 l-4 12 7 1', null, ink, 1.5);
  if (spec.beard) path(faceHair[spec.beard],spec.trim,ink,1);
  if (mouth === 'closed') {
    path(faces.neutral.mouth,null,ink,1.8);
  } else if (mouth === 'oo' || mouth === 'ee') {
    oval(profile?3:0,-185,mouth==='oo'?3.5:7.5,mouth==='oo'?4.5:2.7,'#4c3531',ink,1.5);
  } else if (mouth === 'open' || mouth === 'wide') {
    oval(profile?3:0, -185, mouth === 'wide' ? 10 : 5, 4, '#4c3531', ink, 1.6);
  } else {
    path(shape.mouth, shape.open ? '#54403c' : null, ink, 1.8);
  }
  path('M-13 -174 q11 4 22 0 M-26 -207 l2 3 M22 -205 l3 -2', null, '#91877e', 1);
  if (spec.hair === 'beanie') {
    for (const [x,y] of [[-24,-192],[-22,-188],[-21,-194],[-19,-190],[20,-192],[22,-189],[24,-195]]) {
      oval(x,y,0.65,0.65,'#91877e',null);
    }
  }
  if (profile && spec.glasses) {
    if (spec.glasses === 'square') {
      path(`M${nearEye-10} -219 h20 l-2 15 h-16Z M${farEye-8} -219 h16 l-2 15 h-12Z`,null,ink,1.5);
    } else if (spec.glasses === 'catEye') {
      path(`M${nearEye-11} -220 l21 2 q-2 13 -11 13 q-8 0 -10 -15Z M${farEye+8} -220 l-16 2 q1 13 8 13 q6 0 8 -15Z`,null,ink,1.5);
    } else {
      oval(nearEye,-212,10,8,null,ink,1.4);
      oval(farEye,-212,7.5,8,null,ink,1.4);
    }
    path(`M${nearEye+10} -215 Q4 -219 ${farEye-8} -215`,null,ink,1.2);
  } else if (spec.glasses === 'square') {
    path('M-27 -219 h21 l-2 15 h-17Z M6 -219 h21 l-2 15 h-17Z M-6 -217 q6 -3 12 0',null,ink,1.55);
  } else if (spec.glasses === 'catEye') {
    path('M-29 -220 l22 3 q0 11 -10 12 q-10 0 -12 -15Z M29 -220 l-22 3 q0 11 10 12 q10 0 12 -15Z M-8 -217 q8 -4 16 0',null,ink,1.6);
  } else if (spec.glasses) {
    oval(-16, -212, 10, 8, null, ink, 1.4);
    oval(15, -212, 10, 8, null, ink, 1.4);
    path('M-6 -212 Q0 -219 5 -212', null, ink, 1.35);
  }
  if (spec.mark) path(faceMarks[spec.mark],null,'#81766d',1.2);
}

const shoes = {
  trainer: {fill:'#626977', sole:'#e2ddd0', shape:'M-11 -15 L7 -16 Q11 -12 13 -10 L23 -8 Q29 -6 29 -2 L27 0 H-12 Q-15 -6 -11 -15Z', details:'M4 -13 l5 2 M5 -10 l6 2 M16 -7 l6 1'},
  lace: {fill:'#55525a', sole:'#29282e', shape:'M-11 -15 Q0 -18 8 -13 L14 -9 23 -8 Q30 -6 29 -2 L26 0 H-12 Q-14 -5 -11 -15Z', details:'M-1 -13 l8 3 M2 -9 l8 3 M16 -8 l3 7'},
  flat: {fill:'#4d5057', sole:'#b9a992', shape:'M-11 -13 L-3 -14 Q-1 -7 8 -7 Q10 -12 16 -10 L23 -8 Q29 -6 27 -1 L23 0 H-12 Q-14 -5 -11 -13Z', details:'M-1 -9 Q6 -4 13 -8 M15 -7 q4 -2 8 1'},
  boot: {fill:'#5b514c', sole:'#332e2a', shape:'M-11 -24 L9 -25 L10 -14 16 -9 25 -8 Q29 -6 29 -2 L28 0 H-13 L-14 -7Z', details:'M-10 -17 h18 M-7 -13 h10 M-7 -9 h14 M14 -9 l-2 6'},
  work: {fill:'#685748', sole:'#373431', shape:'M-12 -21 L8 -22 L11 -13 16 -10 25 -8 Q31 -5 30 -2 L27 0 H-13 L-15 -6Z', details:'M-9 -16 h15 M-5 -14 l11 3 M-4 -10 l12 3 M15 -10 l2 6'},
};

function shoe(ctx, p, x, y, direction, style) {
  const selected = shoes[style] ?? shoes.trainer;
  if (ctx.shoe) return ctx.shoe(x,y,direction,style,selected);
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(direction,1);
  p.path(selected.shape,selected.fill,ink,2);
  p.path('M-13 -3 H28 L26 0 H-12Z',selected.sole,ink,1.3);
  p.path(selected.details,null,'#ded4c6',1);
  ctx.restore();
}

const legacyHands = {
  read:[[-31,-100],[30,-101]],
  write:[[-28,-93],[28,-112,'pen']],
  phone:[[-29,-93],[27,-147,'phone']],
  rest:[[-32,-92],[29,-92]],
  present:[[-53,-91],[68,-124]],
  tap:[[-26,-90],[61,-90]],
  lift:[[-46,-70],[47,-70]],
};
const openHands = new Set(['wave','shrug','salute','surprised','cower','reach','interviewReach','interviewGesture','present','fall']);
const busyHands = new Set(['carry','hold','raise','mysteryCall','cinemaPopcorn','dragLuggage']);
const sideMotion = new Set(['stand','walk','run','lean','recline','listen']);
const chairPoses = new Set(['sit','interviewSit','interviewGesture','interviewReach','cinemaSit','cinemaPopcorn','cinemaWhisper']);

function handShape(pose, i, held, prop) {
  if (held || prop || busyHands.has(pose)) return 'grip';
  if (pose==='point' && i===1) return 'point';
  if (pose==='cheer' || pose==='brace') return 'fist';
  if (openHands.has(pose) && (i===1 || ['shrug','surprised','cower','fall'].includes(pose))) return 'open';
  return 'rest';
}

function heldMarker(p, kind, x, y) {
  if (kind==='phone') {
    p.path(`M${x-5} ${y+8} l-3 -30 19 -2 4 30Z`,'#49515b',ink,1.65);
    p.path(`M${x-5} ${y-18} l13 -1 3 21 -13 2Z`,'#b8afd0',ink,1.05);
  } else if (kind==='pen') {
    p.path(`M${x-8} ${y+13} l20 -22`,null,'#425879',3.4);
  }
}

export function drawPerson(ctx, spec, actor, time, heightMultiplier = 1) {
  const {x = 0, y = 128, scale = 1, facing = 1, pose = 'stand', expression = 'neutral',
    view = 'front', wardrobe, blink, autoBlink = false, mouth, phase = 0, travel = 0, rotation = 0, hands} = actor;
  const {path, oval} = ctx.path ? ctx : pen(ctx);
  const paintLeg=ctx.leg ?? ((...args)=>drawLeg({path},...args));
  const shared = stance[pose] ?? stance.stand;
  const cycle = (time * 1.25 + phase) * 2 * Math.PI;
  const step = Math.sin(cycle);
  const locomotion = ['walk','run','dragLuggage'].includes(pose);
  const seat = actor.seated ?? (seatedPoses.has(pose) || chairPoses.has(pose));
  const profile = view==='profile';
  const bodyDrop = pose==='kneel' ? 40 : chairPoses.has(pose) ? 37 : seat ? 30 : -shared.lift*1.35;
  const torsoTilt = ['stand','rest','write','phone'].includes(pose) ? 0 : shared.tilt*Math.PI/215;
  const bodyRotation = rotation+(pose==='fall' ? shared.rotation*Math.PI/180 : 0);
  const offset = locomotion ? travel*time*facing : 0;
  const parts = actor.parts ?? {};
  const build = bodyBuilds[parts.bodyType ?? spec.bodyType] ?? bodyBuilds.medium;
  const height = (heightScales[parts.height ?? spec.height] ?? 1) * heightMultiplier;
  const outfit = parts.outfit ?? (wardrobe === 'gym' ? 'sports' : wardrobe === 'home' ? 'cardigan' : spec.outfit);
  const signature = spec.signature && outfit === spec.outfit;
  const selectedGarment = signature ? undefined : garments[outfit];
  const bent = seat || (shared?.lift ?? 0) <= -10;
  const garment = bent && selectedGarment?.bent ? {...selectedGarment,...selectedGarment.bent} : selectedGarment;
  const [primary,secondary] = outfitColors(spec,outfit);
  const top = parts.primary ?? (wardrobe === 'gym' ? '#a4aa9f' : wardrobe === 'home' ? '#666f73' : primary);
  const accent = parts.secondary ?? secondary;
  ctx.save();
  ctx.translate(x + offset, y);
  ctx.rotate(bodyRotation);
  ctx.scale(scale*facing,scale*height);
  if (!bodyRotation && pose!=='rest') oval(0,0,50,4/heightMultiplier,'#625d4827',null);
  const hips = (profile ? 15 : 19) * build.hips;
  const shoulderWidth = (profile?22:29)*build.torso;
  const legList = shared.legs;
  const support = Math.max(...legList.map(leg=>leg[3]));
  const shoesStyle = garment?.shoes ?? spec.shoes;
  for (const [i,[kneeX,kneeY,footX,footY]] of legList.entries()) {
    ctx.part?.('leg', i);
    const side = i ? 1 : -1;
    const hip = [side*hips,-89+bodyDrop];
    if (pose==='kneel') {
      const plantedKnee = !i;
      const toe = plantedKnee ? (profile?-62:-56) : (profile?46:39);
      const knee = plantedKnee ? [profile?-14:-18,-11] : [profile?44:34,-48];
      paintLeg(hip,knee,[toe,plantedKnee?-10:-12],build,garment?.bottom ?? spec.trousers,plantedKnee);
      shoe(ctx,{path},toe,0,side,shoesStyle);
      continue;
    }
    if (chairPoses.has(pose)) {
      const foot = profile ? (i?37:27) : side*24*build.hips;
      const knee = profile ? [foot+4,-46] : [foot+side*2,-46];
      const seatedHip = profile ? [i?-13:-20,-51] : [side*17*build.hips,-53];
      const cuff = shoesStyle==='boot'||shoesStyle==='work'?17:11;
      paintLeg(seatedHip,knee,[foot,-cuff],build,garment?.bottom ?? spec.trousers);
      shoe(ctx,{path},foot,0,profile?1:side,shoesStyle);
      continue;
    }
    const spacing = profile ? .76 : 1;
    const standingX = pose==='stand' ? side*24*build.hips : (footX-110)*1.4;
    const stride = locomotion ? side*step*(pose==='run'?25:20) : 0;
    const foot = (locomotion ? side*18*build.hips+stride : standingX)*spacing;
    const clearance = locomotion ? Math.max(0,side*Math.cos(cycle))*(pose==='run'?24:13) : (support-footY)*1.26;
    const knee = [
      (locomotion ? side*(hips+3)+stride*.65 : (kneeX-110)*1.38)*spacing,
      Math.max(hip[1]+(seat?8:19),(kneeY-support)*1.6-clearance*.34),
    ];
    const ankle = [foot,-(shoesStyle==='boot'||shoesStyle==='work'?17:11)-clearance];
    paintLeg(hip,knee,ankle,build,garment?.bottom ?? spec.trousers);
    shoe(ctx,{path},foot,-clearance,profile||locomotion?1:side,shoesStyle);
  }

  ctx.translate(0,bodyDrop);
  ctx.translate(0,-88);
  ctx.rotate(torsoTilt);
  ctx.translate(0,88);
  const prop = parts.prop ?? spec.prop;
  const artArms = shared.arms.map(([elbowX,elbowY,wristX,wristY],i)=>{
    const side = i ? 1 : -1;
    const shoulder = [profile?(i?-19:13):side*shoulderWidth,-153];
    const target = hands?.[i] ?? legacyHands[pose]?.[i];
    const swing = locomotion ? step*side : 0;
    let seatedHand = false;
    let handAngle;
    let elbow = [(elbowX-110)*1.33*build.shoulders,-150+(elbowY-144)*1.39];
    let wrist = target ? [target[0],target[1]] : [(wristX-110)*1.38,-150+(wristY-144)*1.37];
    if (pose==='stand'){
      elbow=[side*(shoulderWidth+8),-115];
      wrist=[side*(shoulderWidth+11),-76];
    } else if (locomotion && !target) {
      elbow=[side*(shoulderWidth+12)+swing*9,-119-(pose==='run'?10:0)];
      wrist=[side*(shoulderWidth+13)+swing*17,-85-Math.max(0,swing)*(pose==='run'?26:10)];
    } else if (pose==='wave'&&i===1 && !target){
      wrist=[wrist[0]+4*step,wrist[1]+3*step];
    }
    if (pose==='think' && !target) {
      elbow = i ? [profile?7:shoulderWidth+12,-132] : [side*(shoulderWidth+9),-116];
      wrist = i ? [profile?20:29,-168] : [side*(shoulderWidth+12),-86];
    }
    const interview = pose.startsWith('interview');
    if ((interview || pose==='sit' || pose==='cinemaSit') && !target) {
      seatedHand = i===0 || !['interviewGesture','interviewReach'].includes(pose);
      elbow=[profile?(i?-2:10):side*(shoulderWidth+7),profile?-110:-117];
      wrist=[profile?(i?32:10):side*(24*build.hips+3),-91];
      handAngle = profile ? -0.52 : side*.15;
      if (!seatedHand && pose==='interviewGesture') {
        elbow=[profile?10:shoulderWidth+12,-113];
        wrist=[profile?39:shoulderWidth+19,-127];
        handAngle=-.92;
      } else if (!seatedHand && pose==='interviewReach') {
        elbow=[profile?17:shoulderWidth+18,-124];
        wrist=[profile?55:shoulderWidth+42,-111];
        handAngle=-1.25;
      }
    }
    if (pose==='kneel' && !target) {
      seatedHand = i===1;
      elbow = i ? [profile?10:shoulderWidth+10,-115] : [profile?-13:-shoulderWidth-7,-118];
      wrist = i ? [profile?40:29,-91] : [profile?-21:-shoulderWidth-10,-88];
      handAngle = i && profile ? -0.45 : 0;
    }
    if (profile && sideMotion.has(pose) && !target) {
      const edge=(i?-1:1)*(31+5*(build.torso-1));
      elbow=[edge*.82+swing*4,-116];
      wrist=[edge+swing*7,-79];
    }
    const held = i===1 && actor.showProp!==false && (target?.[2] ?? (pose==='mysteryCall'&&'phone'));
    const sharedProp = i===1 && actor.showProp!==false && !held && (shared.carry || sideMotion.has(pose)) && Object.hasOwn(propShapes,prop);
    const joints=fitArm(shoulder,elbow,wrist,Boolean(hands?.[i]));
    const depthSide=view === 'back' || (profile && i === 0) ? -1 : 1;
    const drawItem=([x,y])=>{
      if (ctx.item && (held || sharedProp)) return ctx.item(held||prop,x,y);
      if (held) heldMarker({path},held,x,y);
      if (sharedProp) actor.drawHeldProp?.(propShapes[prop],x,y);
    };
    const shape = seatedHand && !held && !sharedProp ? 'lap' : handShape(pose,i,held,sharedProp);
    return ()=>{
      ctx.part?.('arm', i, depthSide);
      const details={build,garment,top,accent,side,shape,handAngle,held,itemKind:held||(sharedProp&&prop),drawItem};
      if (ctx.arm) ctx.arm(joints,details);
      else drawArm(ctx,{path},joints,details);
    };
  });
  if (profile || view==='back') artArms[0]();
  if (view==='back') artArms[1]();
  ctx.part?.('torso');
  ctx.save();
  ctx.scale(build.torso*(profile?.78:1),1);
  ctx.torso?.(top,accent,outfit,bent);
  if (!ctx.torso) path(garment?.shell ?? 'M-47 -126 Q-43 -163 -21 -173 L20 -173 Q43 -166 47 -139 L39 -84 Q4 -73 -39 -84Z', top);
  if (view === 'back') {
    if (garment?.sleeve === 0) {
      path('M-16 -166 Q0 -153 16 -166 M-15 -146 Q0 -140 15 -146',null,accent,2);
    } else {
      path('M-25 -162 Q0 -149 25 -162 M0 -150 V-99 M-20 -104 l-4 10 M20 -104 l4 10',null,ink,1.25);
    }
  } else if (garment) {
    path(garment.panels,accent,ink,1.25);
    path(garment.seams,null,ink,1.35);
    path(garment.trim,null,accent,1.7);
  } else {
    path('M-24 -164 Q-2 -147 24 -165',null,ink,1.35);
    if (!(ctx.torso&&spec.signature==='micah')) path(signatureDetails[spec.signature],null,ink,1.4);
    if (accent !== spec.secondary) path('M-13 -163 Q0 -155 13 -163',null,accent,2.2);
  }
  ctx.restore();
  if (!profile && view!=='back') artArms[0]();
  if (view!=='back') artArms[1]();
  ctx.save();
  if (pose === 'rest') ctx.translate(2,33);
  if (height !== 1) {
    ctx.translate(0,-168);
    ctx.scale(1,1/height);
    ctx.translate(0,168);
  }
  if (expression === 'skeptical') ctx.rotate(-0.035);
  ctx.part?.('head');
  const blinkCycle = ((time + 0.67 + phase) % 4 + 4) % 4;
  face({path,oval,surfaceInk:Boolean(ctx.torso)}, spec, expression, blink ?? (autoBlink && blinkCycle > 3.88), mouth, view);
  ctx.restore();
  ctx.restore();
}

export function drawAnimal(ctx, spec, actor, time) {
  const {x = 0, y = 128, scale = 1, facing = 1, pose = 'idle', phase = 0} = actor;
  const {species, coat} = spec;
  const {path, oval} = ctx.path ? ctx : pen(ctx);
  const step = pose === 'walk' || pose === 'move' ? Math.sin((time * 2 + phase) * 2 * Math.PI) * 8 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  oval(0, 0, 32, 3, '#625d4827', null);
  if (species === 'pigeon') {
    path(`M-5 -14 l${step-4} 12 m17 -12 l${-step+3} 12`, null, '#965e55', 2.4);
    path('M-24 -17 Q-34 -29 -12 -32 Q0 -33 8 -44 L21 -42 Q28 -30 15 -17 Q-7 -5 -24 -17Z', coat);
    path('M24 -41 l12 5 -12 3Z', '#c49a61');
    path('M-21 -23 Q-2 -37 10 -25 Q-1 -15 -21 -23Z', '#687778', ink, 1.5);
    oval(20,-38,2,2,ink,null);
  } else {
    for (const side of [-1,1]) path(`M${side*18} -22 l${side*step} 21 h7`, null, ink, 5);
    path(species === 'cat' ? 'M-23 -24 Q-53 -36 -42 -53' : 'M-22 -24 Q-44 -30 -47 -37', null, ink, 6);
    oval(-5,-22,25,13,coat);
    path(species === 'cat' ? 'M7 -33 l0 -20 12 8 13 -8 3 19 Q39 -22 24 -20 Q8 -20 7 -33Z' : 'M7 -36 Q13 -50 30 -42 L35 -33 44 -31 Q43 -19 25 -20 Q9 -20 7 -36Z',coat);
    if (species === 'dog') path('M16 -46 Q5 -51 8 -33 Q9 -24 17 -31Z','#7b5c44');
    else path('M26 -28 l14 -2 M26 -25 l14 2',null,ink,1.3);
    oval(29,-34,2,2,ink,null);
  }
  ctx.restore();
}
