import {voxGreenwich} from './timing.mjs';
import {atlanticLand} from './land.mjs';
export {voxGreenwich} from './timing.mjs';

const W = 600;
const H = 1066;
const ink = '#1e1c19';
const rust = '#ae4e2b';
const water = '#e2ded3';
const linen = '#f0ebe0';
const moss = '#494a42';
const draft = '#77796b';
const clamp = n => Math.max(0, Math.min(1, n));
const mix = (a, b, u) => a + (b - a) * u;
const rise = (t, a, b) => 1 - (1 - clamp((t - a) / (b - a))) ** 3;
const ease = (t, a, b) => {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const cuts = voxGreenwich.shots.reduce((out, shot) => [...out, (out.at(-1) ?? 0) + shot.frames], []);
const london = [0, 51.48];
const paris = [2.34, 48.84];
const washington = [-77.04, 38.90];
const lisbon = [-9.14, 38.72];
const berlin = [13.4, 52.52];

function fiberTile() {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 256;
  const ctx = tile.getContext('2d');
  let state = 716;
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  for (let i = 0; i < 13500; i++) {
    ctx.fillStyle = i % 3 ? '#5c5442' : '#fffaf0';
    ctx.globalAlpha = random() * .14;
    ctx.fillRect(random() * 256, random() * 256, .5 + random() * 1.7, .5 + random() * .65);
  }
  return tile;
}

export function createGreenwichScene(canvas, settings) {
  const ctx = canvas.getContext('2d');
  const scale = Math.min(settings.width / W, settings.height / H);
  const ox = (settings.width - W * scale) / 2;
  const oy = (settings.height - H * scale) / 2;
  const fiber = ctx.createPattern(fiberTile(), 'repeat');

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function line(x, y, tx, ty, color, size = 1) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty);
    ctx.strokeStyle = color; ctx.lineWidth = size; ctx.stroke();
  }

  function circle(x, y, r, fill, stroke, width = 1) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function text(word, x, y, size, {color = ink, family = 'serif', align = 'left', max = 550} = {}) {
    const type = {serif: `${size}px Georgia`, bold: `bold ${size}px Georgia`,
      mono: `600 ${size}px Consolas, monospace`, italic: `italic ${size}px Georgia`};
    ctx.font = type[family];
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(word, x, y, max);
  }

  function paper(x, y, w, h, color = linen, elevation = 1) {
    ctx.save();
    ctx.shadowColor = '#3b322747';
    ctx.shadowBlur = 10 * elevation;
    ctx.shadowOffsetX = 3 * elevation;
    ctx.shadowOffsetY = 6 * elevation;
    rect(x, y, w, h, color);
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= .57;
    rect(x, y, w, h, fiber);
    ctx.restore();
    line(x, y + .6, x + w, y + .6, '#fffdf1', 1.2);
    line(x + .6, y + h - .5, x + w, y + h - .5, '#a79c85', .8);
  }

  function strip(word, x, y, {color = rust, max = 270} = {}) {
    const w = Math.min(max, Math.max(62, word.length * 8.55 + 26));
    paper(x, y, w, 24, color, .45);
    text(word, x + 12, y + 12, 13, {family: 'mono', color: '#fff1d8', max: w - 19});
  }

  function headline(label, lines, t, scale = 34) {
    const u = ease(t, 0, .34);
    const visible = Math.max(0, Math.floor((t - .08) * 41));
    const height = 40 + lines.length * 37;
    ctx.save(); ctx.translate(46 - (1 - rise(t, -.12, .55)) * 12, 116);
    ctx.rotate(-.014);
    paper(0, 0, 410, height);
    strip(label, 0, -12);
    ctx.globalAlpha = Math.max(.28, u);
    let taken = 0;
    for (const [i, words] of lines.entries()) {
      text(words.slice(0, Math.max(0, visible - taken)), 16, 34 + i * 37, scale, {max: 378});
      taken += words.length;
    }
    ctx.restore();
  }

  function compass() {
    const x = 519, y = 935;
    ctx.save();
    circle(x, y, 33, '#eee8d79c', '#635e4f8a', 1);
    circle(x, y, 24, null, '#635e4f64');
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(i * Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(0, -26 + (i % 2) * 10); ctx.lineTo(6, 0); ctx.closePath();
      ctx.fillStyle = i === 0 ? rust : i % 2 ? '#9d9680' : '#41443a';
      ctx.fill();
      ctx.restore();
    }
    circle(x, y, 4, linen, ink);
    text('N', x, y - 43, 12, {family: 'mono', align: 'center'});
    ctx.restore();
  }

  function outlines(rings) {
    const path = new Path2D();
    for (const ring of rings) {
      ring.forEach(([lon, lat], i) => i ? path.lineTo(lon, -lat) : path.moveTo(lon, -lat));
      path.closePath();
    }
    return path;
  }

  function contains(ring, x, y) {
    let inside = false;
    for (let i = 1; i < ring.length; i++) {
      const [ax, ay] = ring[i - 1], [bx, by] = ring[i];
      if ((ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay)) inside = !inside;
    }
    return inside;
  }

  const mapOutline = outlines(atlanticLand);
  const greatBritain = outlines(atlanticLand.filter(ring => contains(ring, -2, 54)));

  function islandInk(project, zoom, {coverage = 0, edge = -8} = {}) {
    if (coverage <= 0) return;
    ctx.save();
    const [left, top] = project(-8, 60);
    const [right, bottom] = project(3, 48);
    const [, ridge] = project(0, mix(48, 60, coverage));
    const [boundary] = project(edge, 0);
    ctx.translate(...project(0, 0)); ctx.scale(zoom, zoom * 1.12);
    ctx.clip(greatBritain);
    ctx.scale(1 / zoom, 1 / (zoom * 1.12));
    ctx.translate(-project(0, 0)[0], -project(0, 0)[1]);
    ctx.beginPath();
    const first = Math.max(left, boundary);
    ctx.moveTo(first, top);
    ctx.lineTo(first, ridge + Math.sin(first * .10) * 3);
    for (let x = first + 4; x < right; x += 4) ctx.lineTo(x, ridge + Math.sin(x * .10) * 3);
    ctx.lineTo(right, ridge + Math.sin(right * .10) * 3);
    ctx.lineTo(right, bottom); ctx.lineTo(first, bottom); ctx.closePath();
    ctx.fillStyle = '#b4552f'; ctx.fill();
    ctx.restore();
  }

  function map(lon, lat, z, highlight) {
    const p = (x, y) => [W * .52 + (x - lon) * z, H * .49 + (lat - y) * z * 1.12];
    rect(-ox / scale, -oy / scale, settings.width / scale, settings.height / scale, water);
    const shading = ctx.createRadialGradient(218, 428, 80, 320, 580, 665);
    shading.addColorStop(0, '#ede9df');
    shading.addColorStop(.63, '#e8e3d8');
    shading.addColorStop(1, '#ccc5b5');
    rect(0, 0, W, H, shading);
    for (let x = 12; x < W; x += 12) line(x, 0, x, H, '#635a471c');
    for (let y = -12; y < H; y += z > 21 ? 9 : 12) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 7) {
        const ly = y + Math.sin(x / 15 + p(0, 0)[0] / 43 + y / 67) * (z > 21 ? 1.9 : .76);
        if (x === 0) ctx.moveTo(x, ly); else ctx.lineTo(x, ly);
      }
      ctx.strokeStyle = z > 21 ? '#60574632' : '#60574623';
      ctx.lineWidth = .85; ctx.stroke();
    }

    ctx.save();
    ctx.translate(...p(0, 0));
    ctx.scale(z, z * 1.12);
    ctx.lineJoin = 'round';
    if (z > 24) {
      for (const [weight, color] of [[18, '#77695624'], [11, '#eee9dd'], [7, '#77695640']]) {
        ctx.lineWidth = weight / z;
        ctx.strokeStyle = color;
        ctx.stroke(greatBritain);
      }
    }
    ctx.fillStyle = '#d8d3c8'; ctx.fill(mapOutline);
    ctx.restore();
    islandInk(p, z, highlight);
    // Apply etched hatch and the color mask in screen space so print size stays stable.
    ctx.save();
    ctx.translate(...p(0, 0));
    ctx.scale(z, z * 1.12);
    ctx.clip(mapOutline);
    ctx.scale(1 / z, 1 / (z * 1.12));
    ctx.translate(-p(0, 0)[0], -p(0, 0)[1]);
    for (let x = -H; x < W; x += z > 21 ? 5 : 7) line(x, H, x + H, 0, z > 21 ? '#42392c59' : '#42392c36', .86);
    ctx.restore();
    ctx.save();
    ctx.translate(...p(0, 0)); ctx.scale(z, z * 1.12);
    ctx.lineJoin = 'round';
    ctx.lineWidth = (z > 21 ? 3.25 : 2.05) / z; ctx.strokeStyle = '#34312a'; ctx.stroke(mapOutline);
    ctx.restore();
    ctx.save();
    ctx.setLineDash([3, 7]);
    for (let x = -140; x <= 65; x += z > 25 ? 5 : 15) {
      const [px] = p(x, lat);
      if (px >= 0 && px <= W) line(px, 0, px, H, '#66706039');
    }
    for (let y = -50; y <= 80; y += z > 25 ? 5 : 15) {
      const [, py] = p(lon, y);
      if (py >= 0 && py <= H) line(0, py, W, py, '#66706039');
    }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = .58; rect(0, 0, W, H, fiber); ctx.restore();
    const mid = p(-36, 31);
    if (mid[0] > 68 && mid[0] < W - 68 && mid[1] > 270 && mid[1] < H - 140) {
      text('A T L A N T I C', mid[0], mid[1], 17, {color: '#667267', family: 'italic', align: 'center'});
    }
    compass();
    return p;
  }

  function point(pos, label, t, {left = false, color = rust} = {}) {
    const u = rise(t, 0, .32);
    if (!u) return;
    const [x, y] = pos;
    ctx.save(); ctx.globalAlpha = u;
    circle(x, y, 13 + (1 - u) * 13, '#f8eed38c', color, 1.1);
    circle(x, y, 4.8, color, '#f8f0dc', 1.2);
    const width = Math.max(76, label.length * 8.65 + 25);
    const tagX = Math.max(11, Math.min(W - width - 11, left ? x - width - 11 : x + 11));
    strip(label, tagX, y + 13, {color});
    ctx.restore();
  }

  function meridian(x, t, {color = ink, width = 3.1, start = 245, end = 977} = {}) {
    const u = ease(t, 0, 1.08);
    if (!u) return;
    ctx.save(); ctx.setLineDash([9, 6]);
    line(x, start, x, mix(start, end, u), color, width);
    ctx.restore();
  }

  function arrows(x, y, t) {
    const a = ease(t, 0, .55);
    if (!a) return;
    ctx.save(); ctx.globalAlpha = a;
    for (const [direction, label] of [[-1, 'WEST'], [1, 'EAST']]) {
      const end = x + direction * (22 + a * 65);
      line(x + direction * 16, y, end, y, ink, 2);
      line(end, y, end - direction * 11, y - 6, ink, 2);
      line(end, y, end - direction * 11, y + 6, ink, 2);
      text(label, end, y + 21, 14, {family: 'mono', align: 'center'});
    }
    ctx.restore();
  }

  function dateTiles(word, x, y, t) {
    const gap = 48;
    for (const [index, char] of [...word].entries()) {
      const u = rise(t, .06 + index * .12, .49 + index * .12);
      if (u === 0) continue;
      ctx.save();
      ctx.translate(x + (index - (word.length - 1) / 2) * gap, y - 29 * (1 - u));
      ctx.rotate((index % 2 ? .055 : -.075) + (1 - u) * (index % 2 ? .24 : -.20));
      ctx.globalAlpha = u;
      const fill = [ink, '#ece0c5', rust, ink][index % 4];
      paper(-20, -25, 40, 50, fill, .75);
      text(char, 0, 0, 36, {color: index % 4 === 1 ? ink : linen, family: 'bold', align: 'center'});
      ctx.restore();
    }
  }

  function route(a, b, t) {
    const u = ease(t, 0, 1.45);
    if (!u) return a;
    const middleX = (a[0] + b[0]) / 2;
    const middleY = Math.min(a[1], b[1]) - 103;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(...a);
    let tip = a;
    for (let i = 1; i <= 64; i++) {
      const k = i / 64 * u;
      const part = (x, y, z) => (1 - k) ** 2 * x + 2 * k * (1 - k) * y + k * k * z;
      tip = [part(a[0], middleX, b[0]), part(a[1], middleY, b[1])];
      ctx.lineTo(...tip);
    }
    ctx.setLineDash([5, 7]);
    ctx.strokeStyle = rust; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
    return tip;
  }

  function ship(x, y, t, primary) {
    const u = rise(t, 0, .45);
    if (!u) return;
    ctx.save(); ctx.translate(x, y + 19 * (1 - u)); ctx.globalAlpha = u;
    paper(-59, -61, 118, 114, '#f3ead5', .82);
    const color = primary ? rust : moss;
    ctx.beginPath(); ctx.moveTo(-37, 19); ctx.lineTo(37, 19); ctx.lineTo(23, 34);
    ctx.lineTo(-24, 34); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
    for (const [at, height, width] of [[-21, 36, 17], [2, 56, 27], [23, 42, 19]]) {
      line(at, 19, at, 19 - height, ink, 1.4);
      ctx.beginPath(); ctx.moveTo(at, 21 - height);
      ctx.quadraticCurveTo(at + width, 27 - height / 2, at, 13);
      ctx.closePath(); ctx.fillStyle = primary ? '#c0825c' : '#9eaaa0'; ctx.fill();
      line(at, 23 - height, at + width - 3, 8 - height / 2, '#5d493e82', .8);
    }
    for (const y of [37, 43]) line(-44, y, 44, y, '#6170678a', .8);
    ctx.restore();
  }

  function opening(t) {
    const zoom = ease(t, .42, 3.9);
    const p = map(mix(-3.9, -6.5, zoom), mix(53, 47, zoom), mix(50, 24, zoom),
      {coverage: mix(.15, 1, ease(t, .01, .94))});
    meridian(p(...london)[0], t + .37);
    point(p(...london), 'GREENWICH', t - .83, {left: true});
    const pop = rise(t, 2.51, 2.91);
    if (pop) {
      ctx.save(); ctx.globalAlpha = pop;
      const x = p(...london)[0];
      const y = 676 + 16 * (1 - pop);
      line(x - 49, y + 34, x, y + 34, ink, 1.4);
      paper(x - 126, y, 78, 68);
      text('0°', x - 87, y + 36, 47, {color: rust, family: 'bold', align: 'center'});
      ctx.restore();
    }
    headline('THE PRIME MERIDIAN', ['Why does zero longitude', 'run through Greenwich?'], t);
  }

  function differentCharts(t) {
    const u = ease(t, 0, 1.25);
    const p = map(mix(-6.5, -36, u), mix(47, 37, u), mix(24, 6.45, u),
      {coverage: 1 - ease(t, .65, 2.28)});
    const guides = [[washington, 'WASHINGTON', .68], [london, 'GREENWICH', 1.29], [paris, 'PARIS', 1.94]];
    for (const [i, [place, name, at]] of guides.entries()) {
      const [x, y] = p(...place);
      meridian(x, t - at, {start: 317 + i * 124, end: 827, color: i === 1 ? rust : moss, width: 1.8});
      if (i === 2) {
        if (t > at) {
          line(x, y, x + 38, y + 102, moss, 1.15);
          point([x + 38, y + 102], name, t - at, {left: true, color: moss});
          circle(x, y, 3, moss);
        }
      } else point([x, y], name, t - at, {left: i === 1, color: i === 1 ? rust : moss});
    }
    headline('THE PROBLEM', ['Different maps started', 'from different meridians.'], t);
  }

  function shipping(t) {
    map(-36 + ease(t, 0, 4) * 4, 37.5, 6.45);
    const a = rise(t, 0, .36);
    ctx.save(); ctx.translate(0, 24 * (1 - a));
    paper(63, 413, 472, 327, '#eee4cc');
    text('CHARTS IN USE', 87, 446, 17, {family: 'mono'});
    line(86, 473, 511, 473, '#7d725c');
    for (let i = 0; i < 3; i++) ship(154 + i * 145, 565, t - .77 - i * .41, i < 2);
    const show = rise(t, 2.90, 3.25);
    ctx.globalAlpha *= show;
    line(97, 647, 359, 647, rust, 1.7);
    line(97, 638, 97, 647, rust, 1.7); line(359, 638, 359, 647, rust, 1.7);
    strip('GREENWICH CHARTS', 139, 654);
    text('Share shown approximately', 87, 711, 15, {family: 'italic', color: draft});
    ctx.restore();
    headline('AT SEA', ['Nearly two-thirds of ships', 'already used Greenwich charts.'], t, 31);
  }

  function conference(t) {
    const u = ease(t, 0, .9);
    const p = map(mix(-32, -35, u), 37.5, 6.45);
    const usa = p(...washington), uk = p(...london);
    dateTiles('1884', 297, 353, t - .38);
    point(usa, 'WASHINGTON', t - 1.47, {color: moss});
    const stage = t - 1.70;
    const tip = route(uk, usa, stage);
    if (stage > 0 && stage < 1.45) {
      ctx.save(); ctx.translate(...tip); ctx.rotate(-.14);
      paper(-13, -10, 26, 19, linen, .65);
      line(-10, -8, 0, 0, ink, 1.1); line(0, 0, 10, -8, ink, 1.1);
      ctx.restore();
    }
    if (stage >= 1.45) {
      circle(...usa, 20, null, ink, 1.6);
      line(usa[0] - 18, usa[1] - 17, usa[0] - 12, usa[1] - 12, ink, 2);
    }
    point(uk, 'GREENWICH', t - 3.15, {left: true});
    headline('THE AGREEMENT', ['Delegates met in Washington', 'to choose a shared zero.'], t, 31);
  }

  function adopted(t) {
    const u = ease(t, .02, 1.45);
    const p = map(mix(-35, -3.8, u), mix(37.5, 52.6, u), mix(6.45, 36, u),
      {coverage: ease(t, 1.49, 2.65), edge: mix(0, -8, ease(t, 2.66, 3.49))});
    const [x, y] = p(...london);
    meridian(x, t - 1.10, {start: 275, end: 926});
    point([x, y], 'ROYAL OBSERVATORY', t - 1.55, {left: true});
    const appear = rise(t, 2.32, 2.85);
    if (appear) {
      ctx.save(); ctx.globalAlpha = appear;
      ctx.translate(83, 674 + (1 - appear) * 32); ctx.rotate(-.035);
      paper(0, 0, 424, 127, '#f8edd5', 1.4);
      strip('1884 CONFERENCE DECISION', 13, -11, {max: 270});
      text('Greenwich adopted as the', 24, 48, 26);
      text('starting point for longitude.', 24, 86, 27, {family: 'bold'});
      ctx.restore();
    }
    headline('THE REFERENCE LINE', ['The chosen line ran through', 'the observatory at Greenwich.'], t, 31);
  }

  function takeaway(t) {
    const u = ease(t, 0, 1.03);
    const p = map(mix(-3.8, 2, u), mix(52.6, 44, u), mix(36, 17, u), {coverage: 1});
    const [x] = p(...london);
    meridian(x, 1.5, {start: 287, end: 916});
    arrows(x, 657, t - 2.08);
    point(p(...lisbon), 'LISBON · 9° W', t - .77, {left: false, color: moss});
    point(p(...berlin), 'BERLIN · 13° E', t - 1.42, {left: true});
    const note = rise(t, 3.07, 3.62);
    if (note) {
      ctx.save(); ctx.globalAlpha = note;
      paper(123, 740 + 18 * (1 - note), 354, 120);
      text('One shared longitude', 300, 770 + 18 * (1 - note), 22, {align: 'center'});
      dateTiles('ZERO', 300, 822, t - 3.16);
      ctx.restore();
    }
    headline('READING LONGITUDE', ['Measure west or east', 'from the same reference line.'], t, 32);
  }

  const shots = [opening, differentCharts, shipping, conference, adopted, takeaway];
  return {
    drawFrame(frame) {
      const safe = Math.max(0, Math.min(voxGreenwich.durationInFrames - 1, frame));
      const index = cuts.findIndex(cut => safe < cut);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      shots[index]((safe - (cuts[index - 1] ?? 0)) / settings.fps);
    },
  };
}
