// Coordinate space matches the SVG rig. Hands and soles remain editable anchors.
export const movement = {
  wave: {tilt:3,lift:1,arms:[[75,158,68,178],[161,143,163,104]],legs:[[93,203,89,228],[127,203,132,228]]},
  think: {tilt:-9,lift:0,arms:[[71,155,90,167],[148,155,121,122]],legs:[[96,205,91,228],[127,205,129,228]]},
  hold: {tilt:0,lift:0,arms:[[75,160,103,154],[147,160,124,155]],legs:[[96,204,91,228],[125,204,132,228]],carry:true},
  carry: {tilt:5,lift:0,arms:[[75,162,95,167],[149,161,127,166]],legs:[[92,201,82,228],[134,203,143,228]],carry:true},
  salute: {tilt:2,lift:0,arms:[[74,157,67,177],[164,129,137,79]],legs:[[96,203,95,228],[125,203,127,228]]},
  kneel: {tilt:5,lift:-19,arms:[[75,173,79,191],[153,176,145,187]],legs:[[85,218,68,228],[145,223,119,228]]},
  raise: {tilt:3,lift:2,arms:[[61,131,59,99],[166,125,164,90]],legs:[[93,205,85,228],[129,203,138,228]],carry:true},
  brace: {tilt:-7,lift:-6,arms:[[75,154,90,139],[149,156,143,133]],legs:[[84,204,70,228],[137,206,153,228]]},
  reach: {tilt:9,lift:-4,arms:[[74,160,63,163],[162,143,184,129]],legs:[[89,200,73,228],[141,200,154,228]]},
  sit: {tilt:0,lift:-20,arms:[[76,174,82,188],[148,173,141,188]],legs:[[80,194,78,228],[145,194,149,228]]},
  interviewSit: {tilt:0,lift:-12,arms:[[74,174,77,170],[148,176,151,170]],legs:[[80,201,81,227],[145,201,145,227]]},
  interviewGesture: {tilt:4,lift:-12,arms:[[74,175,77,169],[150,159,168,145]],legs:[[80,201,81,227],[145,201,145,227]]},
  interviewReach: {tilt:11,lift:-12,arms:[[77,176,78,170],[160,176,194,163]],legs:[[80,201,81,227],[145,201,145,227]]},
  cinemaSit: {tilt:0,lift:-18,arms:[[73,175,89,179],[148,175,133,179]],legs:[[82,202,83,227],[143,202,143,227]]},
  cinemaPopcorn: {tilt:0,lift:-18,arms:[[72,173,93,162],[151,173,129,163]],legs:[[82,202,83,227],[143,202,143,227]]},
  cinemaWhisper: {tilt:12,lift:-18,arms:[[74,174,89,175],[153,153,147,115]],legs:[[82,202,83,227],[143,202,143,227]]},
  mysteryCall: {tilt:-3,lift:0,arms:[[75,156,68,174],[178,137,151,102]],legs:[[95,205,92,228],[126,204,130,228]],carry:true},
  squatReady: {tilt:0,lift:0,arms:[[75,162,72,175],[147,162,149,175]],legs:[[86,205,82,227],[138,205,141,227]]},
  bodyweightSquat: {tilt:9,lift:-37,arms:[[72,187,92,174],[151,187,130,174]],legs:[[76,212,82,227],[150,212,141,227]]},
  archiveDesk: {tilt:17,lift:-22,arms:[[77,168,105,181],[147,161,158,156]],legs:[[81,198,83,227],[143,198,143,227]]},
  archiveStrike: {tilt:20,lift:-22,arms:[[77,168,105,181],[151,149,151,119]],legs:[[81,198,83,227],[143,198,143,227]]},
  archiveDoor: {tilt:5,lift:0,arms:[[76,161,73,175],[158,151,180,146]],legs:[[89,205,87,228],[140,205,140,228]]},
  archivePocket: {tilt:13,lift:0,arms:[[75,157,80,175],[155,153,140,174]],legs:[[88,206,86,228],[134,205,141,228]]},
  archivePhone: {tilt:8,lift:0,arms:[[75,158,85,177],[153,166,150,133]],legs:[[88,206,86,228],[134,205,141,228]]},
  cheer: {tilt:-4,lift:7,arms:[[61,125,56,94],[156,123,162,91]],legs:[[92,196,85,222],[136,197,145,217]]},
  cower: {tilt:-10,lift:-13,arms:[[70,154,76,107],[150,150,145,110]],legs:[[89,207,83,228],[136,207,141,228]]},
  fall: {tilt:-10,lift:-9,arms:[[68,146,51,124],[152,152,168,126]],legs:[[100,194,87,213],[143,200,154,220]],rotation:-32},
  dance: {tilt:9,lift:2,arms:[[65,150,57,116],[156,142,169,154]],legs:[[91,195,104,227],[135,190,151,206]]},
  lean: {tilt:-13,lift:-2,arms:[[67,159,58,156],[143,154,145,174]],legs:[[106,201,99,228],[133,208,126,228]],rotation:7},
  listen: {tilt:7,lift:0,arms:[[75,160,73,174],[151,139,151,95]],legs:[[95,205,93,228],[128,204,136,228]]},
  dragLuggage: {tilt:-9,lift:-1,walkCycle:true,arms:[[70,151,67,167],[158,124,173,95]],legs:[[85,198,74,228],[133,208,149,228]]},
  recline: {tilt:-13,lift:-2,arms:[[77,129,62,103],[147,150,151,169]],legs:[[101,204,98,228],[132,208,136,228]]},
};

export const poseMoods = {surprised:'shocked', cower:'scared', fall:'shocked', cheer:'happy', dance:'happy', think:'skeptical', salute:'determined', brace:'determined'};

export function performanceAt(frame, fps, {pose = 'stand', mood = 'neutral', blinkFrames = [], mouthCues = [], seed = 0} = {}) {
  const phase = frame / fps * (pose === 'run' ? 2.5 : pose === 'dance' ? 1.6 : 1.35);
  const blink = blinkFrames.some((start) => frame >= start && frame < start + 3) ||
    ((frame + 11 * seed) % Math.max(1, Math.round(3.7 * fps))) < 2;
  const mouth = mouthCues.find(({from, to}) => frame >= from && frame < to)?.shape;
  return {pose, mood, blink, mouth, stride:phase};
}


export function cameraMotionAt(frame, duration) {
  const progress = Math.min(1, Math.max(0, frame / Math.max(1,duration-1)));
  const eased = progress*progress*(3-2*progress);
  return {progress, truck:-0.62*eased, push:-0.36*eased};
}

export function beatEffectsAt(frame, cues = []) {
  let shake=0;
  let flash=0;
  for (const {at, kind, frames, strength=1} of cues) {
    const elapsed=frame-at;
    if(elapsed<0 || frames<=0 || elapsed>=frames) continue;
    const envelope=(1-elapsed/frames)**2;
    if(kind==='impact') shake+=(elapsed%2===0?1:-1)*0.12*strength*envelope;
    if(kind==='flash') flash=Math.max(flash,0.44*strength*envelope);
  }
  return {shake,flash};
}
