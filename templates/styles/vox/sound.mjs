import {collageCues, cyanotypeCues, funicularCues, voxCollage, voxCyanotype, voxFunicular, fileCues, greenwichCues, peopleCues, voxFiles, voxGreenwich, voxPeople} from './timing.mjs';

export function voxMix(study = 'files') {
  const [settings, cues] = {
    collage: [voxCollage, collageCues],
    cyanotype: [voxCyanotype, cyanotypeCues],
    funicular: [voxFunicular, funicularCues],
    files: [voxFiles, fileCues],
    greenwich: [voxGreenwich, greenwichCues],
    people: [voxPeople, peopleCues],
  }[study] ?? [voxFiles, fileCues];
  const rate = 48000;
  const samples = settings.durationInFrames * rate / settings.fps;
  const wave = new Uint8Array(44 + samples * 4);
  const data = new DataView(wave.buffer);
  const write = (offset, value) => data.setUint32(offset, value, true);
  for (const [offset, label] of [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']]) {
    wave.set([...label].map(character => character.charCodeAt(0)), offset);
  }
  write(4, wave.length - 8); write(16, 16); write(24, rate); write(28, 4 * rate); write(40, samples * 4);
  for (const [offset, value] of [[20, 1], [22, 2], [32, 4], [34, 16]]) data.setUint16(offset, value, true);
  const mix = new Float32Array(samples * 2);
  for (const [index, [at, kind]] of cues.entries()) {
    const start = Math.round(at * rate);
    const duration = {paper: .34, mark: .24, press: .21, step: .12, key: .23}[kind];
    const pan = Math.sin(index * 1.72) * .23;
    let seed = 839 + index * 19;
    let body = 0;
    for (let i = 0; i < Math.round(duration * rate) && start + i < samples; i++) {
      const t = i / rate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      body = body * .91 + .09 * noise;
      const tone = hz => Math.sin(2 * Math.PI * hz * t);
      let hit;
      if (kind === 'paper') hit = (noise - body) * .22 * Math.sin(Math.PI * t / duration) ** 2;
      else if (kind === 'mark') hit = (.13 * tone(590) + .45 * body) * Math.exp(-t * 22);
      else if (kind === 'step') hit = (.17 * tone(143) + .39 * body) * Math.exp(-t * 35);
      else if (kind === 'key') hit = (.16 * tone(1397) + .07 * tone(2162) + .11 * body) * Math.exp(-t * 22);
      else hit = (.28 * tone(113) + .12 * tone(269) + .55 * body) * Math.exp(-t * 28);
      hit *= Math.min(1, t * 950, (duration - t) * 120);
      mix[(start + i) * 2] += hit * (1 - pan);
      mix[(start + i) * 2 + 1] += hit * (1 + pan);
    }
  }
  for (let i = 0; i < mix.length; i++) data.setInt16(44 + i * 2, Math.round(32767 * Math.max(-1, Math.min(1, mix[i]))), true);
  return wave;
}
