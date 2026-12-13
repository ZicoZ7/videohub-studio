const clamp=value=>Math.max(0,Math.min(1,value));

function interpolate(cues,time,fallback) {
  if(!cues?.length) return fallback;
  let previous;
  for(const cue of cues) {
    if(cue.at>time) {
      if(!previous) return cue.value;
      const t=(time-previous.at)/(cue.at-previous.at);
      return previous.value+(cue.value-previous.value)*t*t*(3-2*t);
    }
    previous=cue;
  }
  return previous.value;
}

export function faceEffects(actor,time=0) {
  const strength=clamp(interpolate(actor.emotionCues,time,actor.emotionIntensity??1));
  const expression=actor.expression;
  const automatic=actor.animate&&actor.pose==='run' ? .92*(1-Math.exp(-Math.max(0,time)*.27)) : 0;
  return {
    anger:['angry','irritated'].includes(expression)?strength:0,
    blush:expression==='embarrassed'?strength:0,
    fear:['scared','worried'].includes(expression)?strength:0,
    tired:expression==='tired'?strength:0,
    exertion:clamp(interpolate(actor.exertionCues,time,actor.exertion??automatic)),
    time,
  };
}
