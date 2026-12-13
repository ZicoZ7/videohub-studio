function join(text, word) {
  return text && !/^['’,.!?;:)]/.test(word) ? text + ' ' + word : text + word;
}

// Keep spoken phrases small enough to read at phone size.
export function captionCues(words, phrases = []) {
  if (!words.length) return phrases;
  const cues = [];
  let cue;
  let count = 0;
  const finish = () => {
    if (cue) cues.push(cue);
    cue = null;
    count = 0;
  };
  for (const [start, end, raw] of words) {
    const word = raw.trim();
    if (!word) continue;
    if (cue && (start - cue[1] > .28 || count === 3 || join(cue[2], word).length > 20)) finish();
    cue = cue ? [cue[0], end, join(cue[2], word)] : [start, end, word];
    count++;
    if (/[.!?…,:;][”"’)]*$/.test(word)) finish();
  }
  finish();
  return cues.map(([start, end, text], i) => [
    start, Math.min(Math.max(start + .34, end + .10), cues[i + 1]?.[0] ?? Infinity), text,
  ]);
}

export function captionAt(cues, time) {
  let lo = 0, hi = cues.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cues[mid][0] <= time) lo = mid + 1;
    else hi = mid;
  }
  const cue = cues[lo - 1];
  return cue && time < cue[1] ? cue[2] : '';
}
