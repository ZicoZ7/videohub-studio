import {marketSounds, pixelExplainDemo, pixelExplainLayout, layoutSounds} from './timing.mjs';

const rate = 48000;
const lengths = {paper: .23, land: .22, step: .11, stamp: .23, bell: .42};

export function pixelExplainMix(study = 'market') {
  const settings = study === 'layout' ? pixelExplainLayout : pixelExplainDemo;
  const cues = study === 'layout' ? layoutSounds : marketSounds;
  const count = settings.durationInFrames * rate / settings.fps;
  const output = new Uint8Array(44 + count * 4);
  const wav = new DataView(output.buffer);
  const label = (offset, word) => output.set(Array.from(word, letter => letter.charCodeAt(0)), offset);
  label(0, 'RIFF'); label(8, 'WAVEfmt '); label(36, 'data');
  for (const [offset, value] of [[4, output.length - 8], [16, 16], [24, rate], [28, rate * 4], [40, count * 4]]) {
    wav.setUint32(offset, value, true);
  }
  for (const [offset, value] of [[20, 1], [22, 2], [32, 4], [34, 16]]) wav.setUint16(offset, value, true);

  const stereo = new Float32Array(count * 2);
  for (const [index, [at, kind]] of cues.entries()) {
    let seed = 6133 + index * 37;
    let low = 0;
    const span = lengths[kind];
    const pan = Math.sin(index * 1.7) * .21;
    const first = Math.round(at * rate);
    for (let j = 0; j < Math.round(span * rate) && first + j < count; j++) {
      const t = j / rate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      low = .86 * low + .14 * noise;
      const tone = hz => Math.sin(2 * Math.PI * hz * t);
      let v;
      switch (kind) {
        case 'paper': v = (noise - low) * Math.sin(Math.PI * t / span) ** 2 * .23; break;
        case 'bell': v = (tone(987.77) + .37 * tone(1480)) * Math.exp(-t * 17) * .19; break;
        case 'stamp': v = (.5 * tone(104) + low + .24 * noise) * Math.exp(-t * 27) * .44; break;
        case 'land': v = (tone(142) + .24 * tone(295) + low) * Math.exp(-t * 25) * .27; break;
        case 'step': v = (.33 * tone(176) + low) * Math.exp(-t * 44) * .29; break;
      }
      v *= Math.min(1, t * 1000, (span - t) * 65);
      const sample = (first + j) * 2;
      stereo[sample] += v * (1 - pan);
      stereo[sample + 1] += v * (1 + pan);
    }
  }
  for (let i = 0; i < stereo.length; i++) {
    wav.setInt16(44 + 2 * i, Math.round(Math.max(-1, Math.min(1, stereo[i])) * 32767), true);
  }
  return output;
}
