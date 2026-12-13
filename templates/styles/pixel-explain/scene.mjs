import {pixelExplainDemo, pixelExplainLayout} from './timing.mjs';
export {pixelExplainDemo, pixelExplainLayout} from './timing.mjs';

const ink = '#271f18';
const umber = '#684b34';
const rust = '#a8462e';
const cream = '#f6eddb';
const teal = '#356759';
const gold = '#e6bb69';
const width = 540;
const height = 960;
const progress = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (t, a, b) => {
  const u = progress(t, a, b);
  return u * u * (3 - 2 * u);
};
const seat = (t, a, b) => 1 - (1 - progress(t, a, b)) ** 3;
const mix = (a, b, t) => a + (b - a) * t;

function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function surface(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function grain(kind) {
  const canvas = surface(360, 320);
  const ctx = canvas.getContext('2d');
  const rng = random(kind === 'stock' ? 179 : 431);
  for (let i = 0; i < 26000; i++) {
    const x = rng() * canvas.width;
    const y = rng() * canvas.height;
    ctx.fillStyle = rng() > .48 ? '#715239' : '#fffdf1';
    ctx.globalAlpha = rng() * (kind === 'stock' ? .14 : .20);
    ctx.fillRect(x, y, 1 + rng(), .55 + rng());
  }
  for (let i = 0; i < 130; i++) {
    ctx.globalAlpha = .14 * rng();
    ctx.fillStyle = '#6a4e36';
    ctx.fillRect(rng() * 360, rng() * 320, 1 + rng() * 3, .7);
  }
  return canvas;
}

const people = [
  {skin: '#a96946', light: '#df9d65', hair: '#402b24', color: '#378377', shade: '#275e54', shoes: '#482e26', hat: 'cap'},
  {skin: '#cc8f61', light: '#f3bc87', hair: '#69412b', color: '#ba5138', shade: '#803524', shoes: '#45302b', hat: 'bob'},
  {skin: '#89583f', light: '#bc8862', hair: '#36282a', color: '#d7a44f', shade: '#976431', shoes: '#43352e', hat: 'high'},
  {skin: '#e0a070', light: '#ffd19a', hair: '#282528', color: '#62738c', shade: '#444f67', shoes: '#39343e', hat: 'cap'},
  {skin: '#aa704e', light: '#e3a77c', hair: '#542c26', color: '#95665b', shade: '#674940', shoes: '#3e2c28', hat: 'bob'},
  {skin: '#b97955', light: '#ebb285', hair: '#53362d', color: '#888b58', shade: '#5b623c', shoes: '#4a361d', hat: 'high'},
];

// Foot coordinates are the sprite origin. Legs and arms are keyed on whole cells.
function person(ctx, who, x, y, scale, {stride = 0, face = 1, blink = false, ticket = false} = {}) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(face * scale, scale);
  ctx.fillStyle = '#533b2850';
  ctx.beginPath();
  ctx.ellipse(0, .3, 8 + Math.abs(stride), 1.45, 0, 0, 2 * Math.PI);
  ctx.fill();
  const px = (color, sx, sy, w, h) => { ctx.fillStyle = color; ctx.fillRect(sx, sy, w, h); };
  const pose = Math.sign(stride);
  px(who.shade, -5 + pose, -9, 4, 7 - Math.max(0, pose));
  px(who.shoes, -6 + pose, -2 - Math.max(0, pose), 6, 2);
  px(who.shade, 1 - pose, -9, 4, 7 + Math.min(0, pose));
  px(who.shoes, 1 - pose, -2 + Math.min(0, pose), 6, 2);
  px(who.shade, -6, -18, 12, 10);
  px(who.color, -5, -18, 9, 8);
  px('#f7d6a755', -4, -17, 2, 6);
  px(who.shade, -8, -16 + pose, 3, 4);
  px(who.light, -8, -12 + pose, 2, 2);
  px(who.color, 5, -16 - pose, 3, 4);
  px(who.skin, 6, -12 - pose, 2, 2);
  px(who.skin, -5, -27, 11, 9);
  px(who.light, -4, -25, 8, 6);
  px(who.hair, -6, -27, 3, 5);
  px(who.hair, -5, -29, 11, 3);
  if (who.hat === 'cap') {
    px(who.shade, -7, -29, 12, 3);
    px(who.color, -6, -30, 10, 2);
    px(who.color, 2, -27, 7, 1);
  } else if (who.hat === 'bob') {
    px(who.hair, -7, -27, 3, 10);
    px(who.hair, 5, -25, 2, 7);
  } else {
    px(who.hair, -4, -31, 7, 3);
    px('#fff0b341', -3, -30, 4, 1);
  }
  px(ink, -1, -24, 1, blink ? 1 : 2);
  px(ink, 3, -24, 1, blink ? 1 : 2);
  px(who.skin, 0, -20, 3, 1);
  px('#ebc48b', -2, -16, 2, 1);
  if (ticket) {
    px(umber, 7, -14, 5, 4);
    px('#fbedd0', 7, -15, 5, 4);
    px(rust, 8, -14, 3, 1);
  }
  ctx.restore();
}

export function createPixelExplainScene(output, settings) {
  const ctx = output.getContext('2d');
  const paper = ctx.createPattern(grain('stock'), 'repeat');
  const pigment = ctx.createPattern(grain('ink'), 'repeat');
  const scale = Math.min(settings.width / width, settings.height / height);
  const offX = (settings.width - width * scale) / 2;
  const offY = (settings.height - height * scale) / 2;
  const city = random(683);
  const skyline = Array.from({length: 28}, (_, i) => ({
    x: i * 21 - 15, w: 17 + city() * 25, h: 25 + city() * 125,
  }));

  function box(x, y, w, h, radius, fill, border, lw = 1.4) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (border) { ctx.lineWidth = lw; ctx.strokeStyle = border; ctx.stroke(); }
  }

  function line(x, y, x2, y2, color, lw = 1) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2);
    ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.stroke();
  }

  function fillGrain(x, y, w, h, radius, alpha = .7) {
    ctx.save();
    box(x, y, w, h, radius);
    ctx.clip();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = pigment;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function lamp(x, y, radius, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, '#d0845000');
    ctx.fillStyle = light;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function type(text, x, y, px, {color = ink, font = 'bold', align = 'left', max = 480} = {}) {
    const family = font === 'italic' ? 'italic Georgia' :
      font === 'mono' ? '600 "Cascadia Mono", Consolas, monospace' : '800 "Segoe UI", sans-serif';
    ctx.font = font === 'italic' ? `italic ${px}px Georgia` : family.replace(' ', ` ${px}px `);
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, max);
  }

  function stage(t, market = false) {
    ctx.fillStyle = '#f2e9d9';
    ctx.fillRect(-offX / scale, -offY / scale, settings.width / scale, settings.height / scale);
    lamp(138, 301, 470, '#fff9e6');
    lamp(335, 533, 275, market ? '#d29a6570' : '#d59f6b27');
    if (market) {
      const pan = Math.round(7 * Math.sin(t * .37));
      for (const b of skyline) box(b.x + pan, 564 - b.h, b.w, b.h, 0, '#79462b12');
      line(50, 567, 490, 567, '#7e503138');
      for (let i = 0; i < 12; i++) line(45 + i * 43, 572, -56 + i * 60, 695, '#78482716');
      for (const y of [591, 620, 654, 691]) line(25, y, 514, y, '#7848271b');
    }
    ctx.save();
    ctx.globalAlpha = .43;
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  function headline(top, bottom, t, y = 210) {
    const arrive = seat(t, .02, .38);
    ctx.save();
    ctx.globalAlpha *= ease(t, .01, .26);
    ctx.translate(0, (1 - arrive) * 14);
    type(top, 270, y, 48, {align: 'center', max: 450});
    type(bottom, 270, y + 51, 43, {color: rust, font: 'italic', align: 'center', max: 450});
    ctx.restore();
  }

  function stock(x, y, w, h, color, {radius = 13, depth = 7, light = '#fff8de'} = {}) {
    ctx.save();
    ctx.shadowOffsetX = depth * .5;
    ctx.shadowOffsetY = depth * 1.6;
    ctx.shadowColor = '#432c2253';
    ctx.shadowBlur = depth * 2;
    box(x + 1.4, y + depth, w, h, radius, '#71523c');
    ctx.restore();
    box(x + 1.4, y + depth, w, h, radius, '#a7886b', ink, 1.8);
    box(x, y, w, h, radius, color, ink, 1.8);
    box(x + 3, y + 3, w - 6, h - 6, Math.max(1, radius - 3), null, light, 1.25);
    fillGrain(x + 1, y + 1, w - 2, h - 2, radius - 1, .83);
  }

  function chalkArrow(x, y, x2, y2, t, color) {
    const u = seat(t, 0, .5);
    if (!u) return;
    const angle = Math.atan2(y2 - y, x2 - x);
    const endX = mix(x, x2, u);
    const endY = mix(y, y2, u);
    ctx.save();
    ctx.setLineDash([4, 5]);
    line(x, y, endX, endY, color, 2);
    ctx.setLineDash([]);
    for (const offset of [-.5, .5]) {
      line(endX, endY, endX - 11 * Math.cos(angle + offset), endY - 11 * Math.sin(angle + offset), color, 2);
    }
    ctx.restore();
  }

  function badge(text, x, y, color) {
    const w = 31 + text.length * 11;
    stock(x - w / 2, y - 17, w, 34, cream, {radius: 7, depth: 3});
    type(text, x, y, 15, {color, font: 'mono', align: 'center', max: w - 10});
  }

  function stamped(text, x, y, t, color) {
    const u = seat(t, 0, .23);
    if (!u) return;
    ctx.save();
    ctx.globalAlpha *= u;
    ctx.translate(x, y);
    ctx.rotate(-.12 + (1 - u) * .17);
    ctx.scale(1 + (1 - u) * .22, 1 + (1 - u) * .22);
    const w = 29 + text.length * 14;
    box(-w / 2, -22, w, 44, 4, null, color, 3.7);
    box(-w / 2 + 4, -18, w - 8, 36, 2, null, color, .6);
    type(text, 0, 1, 23, {color, font: 'mono', align: 'center'});
    ctx.restore();
  }

  function ticket(x, y, turn, number, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(x, y);
    ctx.rotate(turn);
    stock(-129, -66, 258, 132, color, {radius: 11});
    const edge = 78;
    ctx.save();
    ctx.setLineDash([2, 4]);
    line(edge, -56, edge, 56, '#654229b1', 1.5);
    ctx.restore();
    for (const sy of [-65, 65]) box(edge - 6, sy - 5, 12, 10, 5, cream, ink, 1.1);
    type('LANTERN MARKET', -107, -40, 14, {font: 'mono'});
    type(number, -108, 12, 49);
    for (let i = 0; i < 12; i++) box(88 + i * 2.8, -30, i % 3 === 0 ? 2 : 1, 34 + i % 3 * 4, 0, ink);
    for (let i = 0; i < 3; i++) line(-107, 46 + i * 3, 41 - i * 14, 46 + i * 3, '#7657397a');
    ctx.restore();
  }

  function stall(x, y, w, label, color, t, flashAt, staffed = false) {
    const lit = Number.isFinite(flashAt) ? 1 - ease(t, flashAt, flashAt + .52) : 0;
    stock(x, y, w, 218, '#c9a579', {radius: 9, depth: 9});
    box(x + 7, y + 43, w - 14, 124, 5, '#61432f', '#472e25', 2.3);
    const interior = ctx.createLinearGradient(x, y + 48, x, y + 168);
    interior.addColorStop(0, '#463128'); interior.addColorStop(1, '#bb8a54');
    box(x + 12, y + 49, w - 24, 114, 2, interior);
    lamp(x + w * .53, y + 88, 67, '#f7c8796d');
    for (const h of [75, 111, 146]) {
      line(x + 13, y + h, x + w - 13, y + h, '#331f23a4', 3);
      for (let j = 0; j < 3; j++) {
        const jarX = x + 17 + j * 13;
        const fill = j % 2 ? '#98663f' : '#b9844d';
        box(jarX, y + h - 15, 8, 14, 2, fill, '#553824', .7);
        box(jarX - .5, y + h - 17, 9, 3, 1, '#d7aa64');
        line(jarX + 1.8, y + h - 12, jarX + 1.8, y + h - 5, '#f7c57574', 1.2);
      }
    }
    const lampX = x + w - 30;
    line(lampX, y + 47, lampX, y + 65, '#211c16', 1.5);
    box(lampX - 11, y + 62, 22, 11, 4, '#735138', '#302620');
    line(lampX - 8, y + 72, lampX + 8, y + 72, '#ffe1a1', 2.3);
    if (staffed) person(ctx, people[1], x + w * .63, y + 166, 2.5, {blink: t % 3.5 > 3.35, face: -1});
    box(x - 4, y + 160, w + 8, 16, 2, '#754830', ink, 1.6);
    line(x - 1, y + 162, x + w, y + 162, '#e8b379', 1.75);
    for (let i = 14; i < w; i += 15) line(x + i, y + 178, x + i, y + 214, '#65402363');
    fillGrain(x, y + 176, w, 41, 4);
    stock(x - 3, y - 3, w + 6, 48, color, {radius: 6, depth: 3, light: '#fff4d77c'});
    type(label, x + w / 2, y + 20, 19, {align: 'center', color: cream, max: w - 24});
    for (const dx of [6, w - 6]) box(x + dx - 2, y + 18, 4, 4, 2, '#e8ba73', ink, .65);
    if (Number.isFinite(flashAt) && t >= flashAt) {
      lamp(x + w - 25, y + 142, 40 + lit * 26, '#ffd07e91');
      box(x + w - 32, y + 145, 17, 5, 2, '#947047', ink);
      box(x + w - 29, y + 135, 11, 11, 4, '#f4bf60', umber);
      line(x + w - 27, y + 137, x + w - 21, y + 137, '#fff4b9');
    }
  }

  function opening(t) {
    stage(t);
    headline('The line is stuck.', 'The kitchen isn’t.', t);
    for (let i = 0; i < 3; i++) {
      const a = seat(t, -.15 + i * .21, .50 + i * .18);
      ticket(270 + (i - 1) * 55 + (i - 1) * (1 - a) * 112, 458 + 16 * i + (1 - a) * 100,
        (i - 1) * .12 + (1 - a) * .34, ['№ 24', '№ 25', '№ 26'][i], [gold, '#c2cdb2', '#f5dec1'][i], a);
    }
    for (let i = 0; i < 3; i++) {
      const a = seat(t, 1.04 + i * .12, 1.40 + i * .12);
      if (!a) continue;
      ctx.save(); ctx.globalAlpha = a;
      badge(['ORDER IN', 'QUEUE', 'PICKUP'][i], 130 + i * 140, 638 + 19 * (1 - a), i === 2 ? teal : rust);
      ctx.restore();
    }
  }

  function oneCounter(t) {
    stage(t, true);
    headline('One counter.', 'Two different jobs.', t);
    const a = seat(t, 0, .42);
    stall(65, 383 - 24 * (1 - a), 226, 'ORDER + PICKUP', rust, t, 2.22, true);
    for (let i = 0; i < 5; i++) {
      const stop = ease(t, .48 + .19 * i, 1.05 + .19 * i);
      const nudge = ease(t, 2.25 + .10 * i, 2.75 + .1 * i);
      person(ctx, people[(i + 2) % people.length], 160 + i * 69 + (1 - stop) * 110 - 23 * nudge,
        623 + 8 * i, 2.6 - i * .1, {face: -1, stride: stop < 1 || (nudge > 0 && nudge < 1) ? (Math.floor(t * 11) % 3) - 1 : 0, ticket: i === 0});
    }
    const pop = seat(t, 1.26, 1.52);
    ctx.save(); ctx.globalAlpha = pop;
    badge('WAIT FOR FOOD', 366, 429 - 10 * (1 - pop), rust);
    ctx.restore();
  }

  function handoff(t) {
    stage(t);
    headline('Give each order', 'its own ticket.', t);
    for (let i = 0; i < 3; i++) {
      const a = seat(t, i * .14, .47 + i * .14);
      ticket(257 - 18 * (2 - i) + (1 - a) * 86, 437 + i * 20 - (1 - a) * 20,
        -.12 + i * .095, ['№ 25', '№ 26', '№ 27'][i], i === 2 ? '#f6d89e' : '#ddbc87', a);
    }
    stamped('ORDER IN', 345, 521, t - .95, rust);
    const reach = ease(t, 1.56, 2.00);
    const walk = ease(t, 2.00, 3.0);
    chalkArrow(279, 563, 339, 644, t - 1.54, rust);
    if (reach > 0) {
      const stubX = mix(328, 318, reach) + walk * 45;
      const stubY = mix(488, 670, reach) - Math.sin(reach * Math.PI) * 26;
      ctx.save(); ctx.translate(stubX, stubY); ctx.rotate((1 - reach) * .5);
      stock(-26, -18, 52, 36, '#fbedd0', {radius: 4, depth: 3});
      type('27', 0, 0, 19, {align: 'center', color: rust, font: 'mono'});
      ctx.restore();
    }
    const pop = seat(t, 2.58, 2.91);
    ctx.save(); ctx.globalAlpha = pop;
    badge('COLLECT #27', 391, 595 + 12 * (1 - pop), teal);
    ctx.restore();
  }

  function twoWindows(t) {
    stage(t, true);
    headline('Open a second window.', 'Give pickup its own line.', t);
    const slide = seat(t, 0, .64);
    stall(48, 386, 194, 'PLACE ORDERS', rust, t, 1.58);
    stall(298 + (1 - slide) * 265, 386, 194, 'PICKUP', teal, t, 2.52);
    chalkArrow(228, 654, 341, 654, t - .90, teal);
    for (let i = 0; i < 4; i++) {
      const cross = ease(t, .83 + i * .48, 1.91 + i * .48);
      const leave = ease(t, 2.56 + i * .32, 3.55 + i * .32);
      const x = 111 + i * 50 + cross * (238 - i * 39) + leave * 218;
      const y = 639 + i * 23 - cross * (20 + i * 14) + leave * (i * 10 + 31);
      stock(x - 16, y - 11, 32, 22, i % 2 ? '#edcca2' : '#e9dbc0', {radius: 4, depth: 3});
      type(String(27 + i), x, y, 13, {align: 'center', font: 'mono'});
    }
    const ready = seat(t, 2.52, 2.78);
    ctx.save(); ctx.globalAlpha = ready;
    badge('#27 READY', 390, 356 + 13 * (1 - ready), teal);
    ctx.restore();
  }

  function proof(t) {
    stage(t);
    headline('Who’s still waiting?', 'Same four customers.', t);
    const a = seat(t, 0, .44);
    ctx.save();
    ctx.translate(0, 27 * (1 - a));
    stock(44, 350, 452, 329, '#f8ecd5', {depth: 8});
    type('ONE WINDOW', 70, 390, 17, {font: 'mono', color: rust});
    type('TWO WINDOWS', 70, 530, 17, {font: 'mono', color: teal});
    line(70, 493, 470, 493, '#8e664d70', 1.5);
    for (let i = 0; i < 4; i++) {
      const u = ease(t, .69 + i * .27, 1.18 + i * .27);
      const out = ease(t, 1.57 + i * .4, 2.09 + i * .4);
      const x = 73 + i * 72;
      stock(x, 429, 43, 29, '#ead1b2', {radius: 4, depth: 3});
      type(String(27 + i), x + 21, 444, 16, {align: 'center', font: 'mono', color: rust});
      ctx.save(); ctx.globalAlpha *= 1 - out * .84;
      const pos = x + (1 - u) * 18;
      const ty = 583 - out * 13;
      stock(pos, ty, 43, 29, '#d6deca', {radius: 4, depth: 3});
      type(String(27 + i), pos + 21, ty + 14, 16, {align: 'center', font: 'mono', color: teal});
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= ease(t, 1.76 + i * .4, 2.06 + i * .4);
      box(104 + i * 72, 588, 22, 22, 11, teal);
      line(110 + i * 72, 599, 114 + i * 72, 603, cream, 2);
      line(114 + i * 72, 603, 121 + i * 72, 595, cream, 2);
      ctx.restore();
    }
    type('WAIT', 460, 436, 14, {font: 'mono', color: rust, align: 'right'});
    type('READY', 460, 580, 14, {font: 'mono', color: teal, align: 'right'});
    ctx.restore();
  }

  function end(t) {
    stage(t);
    headline('Split the work.', 'Keep the line moving.', t);
    const a = seat(t, 0, .58);
    const y = 401 + (1 - a) * 42;
    stock(78, y, 384, 172, '#f9e8c7', {depth: 9});
    type('LANTERN MARKET', 270, y + 33, 17, {font: 'mono', align: 'center', color: umber});
    type('Order', 171, y + 101, 38, {align: 'center'});
    type('Pickup', 366, y + 101, 38, {align: 'center'});
    chalkArrow(225, y + 104, 294, y + 104, t - .42, rust);
    person(ctx, people[0], 268, 710, 3.5, {ticket: true, blink: t > 1.6 && t < 1.75});
    stamped('OPEN', 422, 586, t - .82, teal);
  }

  const layout = [
    {x: 34, y: 38, w: 71, h: 49, color: '#c66b4d'},
    {x: 122, y: 38, w: 71, h: 49, color: '#628b79'},
    {x: 35, y: 139, w: 57, h: 47, color: '#ae8050'},
    {x: 135, y: 139, w: 57, h: 47, color: '#73867a'},
  ];

  function planSheet(x, y, size, t, markup) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size);
    box(1, 1, 220, 220, 2, '#f8f1e2', '#927c6554');
    for (let i = 10; i < 220; i += 10) {
      line(i, 1, i, 220, '#7267551c');
      line(1, i, 220, i, '#7267551c');
    }
    box(12, 19, 197, 182, 0, null, '#675440', 3);
    for (let i = 0; i < layout.length; i++) {
      const lot = layout[i];
      const traced = ease(t, .38 + i * .31, .89 + i * .31);
      box(lot.x, lot.y, lot.w, lot.h, 0, '#8e7e5b13', '#574d42', 1.5);
      for (let j = 7; j < lot.w; j += 7) line(lot.x + j, lot.y + 2, lot.x + j, lot.y + lot.h - 2, '#604f3834');
      if (markup && traced) {
        ctx.save(); ctx.globalAlpha = traced;
        box(lot.x, lot.y, lot.w, lot.h, 0, null, lot.color, 2);
        type(i < 2 ? ['ORDER', 'PICKUP'][i] : 'STALL', lot.x + lot.w / 2, lot.y + lot.h / 2,
          9, {align: 'center', font: 'mono', color: ink});
        ctx.restore();
      }
    }
    line(112, 200, 112, 218, '#f8f1e2', 15);
    if (markup) chalkArrow(112, 208, 112, 96, t - 1.32, teal);
    ctx.restore();
  }

  function incomingPlan(t) {
    stage(t);
    headline('Start with a sketch.', 'Four stalls, one shared lane.', t);
    const a = seat(t, -.10, .44);
    ctx.save(); ctx.translate(0, (1 - a) * 37);
    stock(52, 342, 436, 325, '#fbf3e1', {radius: 12, depth: 8});
    box(54, 344, 432, 34, 8, '#dbccaf');
    type('NIGHT MARKET / SITE PLAN', 79, 362, 14, {font: 'mono'});
    const attach = seat(t, .71, 1.48);
    ctx.save(); ctx.globalAlpha = attach;
    planSheet(76 + (1 - attach) * 42, 405, 1, t, false);
    ctx.restore();
    type('Stall sketch', 318, 423, 22);
    type('4 stalls', 319, 459, 14, {font: 'mono', color: umber});
    type('1 entrance', 319, 484, 14, {font: 'mono', color: umber});
    box(315, 580, 143, 45, 8, t < 2.49 ? rust : teal);
    type(t < 2.49 ? 'Use this plan' : 'Plan loaded', 387, 603, 14, {color: cream, align: 'center'});
    ctx.restore();
  }

  function annotatedPlan(t) {
    stage(t);
    headline('Trace the stalls.', 'Leave a clear path.', t - .17, 740);
    const a = seat(t, 0, .43);
    ctx.save(); ctx.translate(0, -22 * (1 - a)); ctx.rotate(-.035 * (1 - a));
    stock(100, 339, 340, 340, '#fcf2dd', {radius: 6});
    planSheet(111, 350, 1.45, t, true);
    ctx.restore();
    stamped('PATH CLEAR', 384, 665, t - 2.65, teal);
  }

  function polygon(vertices, fill, edge) {
    ctx.beginPath();
    for (const [i, [x, y]] of vertices.entries()) i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = edge; ctx.lineWidth = 1.1; ctx.stroke();
  }

  function model(t, {flatTime = false, route = 0} = {}) {
    const lift = flatTime ? 1 : ease(t, .15, 1.95);
    const project = (x, y, z = 0) => [270 + (x - y) * .81, 391 + (x + y) * .47 - z];
    const quad = (x, y, w, h, z = 0) => [
      project(x, y, z), project(x + w, y, z), project(x + w, y + h, z), project(x, y + h, z),
    ];
    polygon(quad(-9, -9, 238, 238, -8), '#a98562', '#6b4a38');
    polygon(quad(-9, -9, 238, 238), '#dfc5a0', '#886646');
    for (let i = 0; i <= 220; i += 10) {
      line(...project(i, 0), ...project(i, 220), '#88654540');
      line(...project(0, i), ...project(220, i), '#88654540');
    }
    polygon(quad(102, 22, 25, 198, .4), '#efd7a6', '#9b825f');
    for (const [i, lot] of layout.entries()) {
      const {x, y, w, h, color} = lot;
      const z = 17 + (i % 2 ? 28 : 37) * lift;
      polygon(quad(x + 10, y + 11, w, h), '#66472c52', '#4c2c1618');
      polygon([project(x + w, y, z), project(x + w, y + h, z), project(x + w, y + h), project(x + w, y)], '#8a623e', '#50382b');
      polygon([project(x, y + h, z), project(x + w, y + h, z), project(x + w, y + h), project(x, y + h)], '#bd9366', '#50382b');
      polygon(quad(x - 3, y - 3, w + 6, h + 6, z), color, '#50382b');
      for (let j = 8; j < w; j += 8) {
        line(...project(x + j, y - 2, z), ...project(x + j, y + h + 2, z), '#f9e5bc76');
        line(...project(x + j, y + h, z - 3), ...project(x + j, y + h), '#6046357d');
      }
      const face = [project(x + 7, y + h, z - 8), project(x + w - 7, y + h, z - 8),
        project(x + w - 7, y + h, 9), project(x + 7, y + h, 9)];
      polygon(face, '#483529', '#50382b');
      line(...project(x + 4, y + h, 9), ...project(x + w - 4, y + h, 9), '#edb979', 2.5);
    }
    if (route > 0) {
      const start = project(113, 211, 1);
      const turn = project(113, 102, 1);
      const finish = project(157, 93, 1);
      if (route < .67) chalkArrow(...start, ...turn, route / .67 * .5, teal);
      else {
        line(...start, ...turn, teal, 2.4);
        chalkArrow(...turn, ...finish, (route - .67) / .33 * .5, teal);
      }
    }
  }

  function raisedLayout(t) {
    stage(t);
    headline('Raise the stalls.', 'Now you can see the lane.', t - .32, 746);
    const a = seat(t, -.02, .55);
    ctx.save(); ctx.translate(0, 18 + (1 - a) * 38);
    stock(43, 327, 454, 354, '#f4e4c7', {radius: 12, depth: 9});
    box(58, 343, 424, 321, 7, '#ddc7a1');
    fillGrain(58, 343, 424, 321, 7, .52);
    model(t);
    ctx.restore();
    const appear = seat(t, 1.95, 2.31);
    ctx.save(); ctx.globalAlpha = appear;
    badge('WALKTHROUGH', 380, 363 - (1 - appear) * 15, teal);
    ctx.restore();
  }

  function phoneProof(t) {
    stage(t);
    headline('Open the preview.', 'Check the route on site.', t);
    const a = seat(t, -.08, .62);
    ctx.save(); ctx.translate(270 + (1 - a) * 34, 522 + (1 - a) * 38); ctx.rotate(-.035 + (1 - a) * .20);
    stock(-110, -186, 220, 373, '#29251f', {radius: 28, depth: 8, light: '#766552'});
    box(-100, -176, 200, 350, 21, '#ead4b2', '#302822');
    box(-31, -168, 62, 11, 6, '#322a20');
    type('Market preview', 0, -133, 19, {align: 'center'});
    ctx.save();
    box(-92, -102, 184, 178, 7); ctx.clip();
    box(-92, -102, 184, 178, 7, '#cfb38b');
    const zoom = .47 + .014 * ease(t, .6, 2.45);
    ctx.translate(-270 * zoom, -245); ctx.scale(zoom, zoom);
    model(t, {flatTime: true, route: ease(t, 1.41, 2.16)});
    ctx.restore();
    box(-81, 103, 162, 34, 6, teal);
    type(t < 1.41 ? 'Show route' : 'Entrance → Pickup', 0, 120, 14, {align: 'center', color: cream});
    ctx.restore();
    stamped('READY', 411, 676, t - 2.42, teal);
  }

  const diagramStudy = settings.study === 'layout';
  const study = diagramStudy ? pixelExplainLayout : pixelExplainDemo;
  const endOfShot = study.shots.reduce((ends, shot) =>
    [...ends, (ends.at(-1) ?? 0) + shot.frames], []);
  const scenes = diagramStudy ? [incomingPlan, annotatedPlan, raisedLayout, phoneProof] :
    [opening, oneCounter, handoff, twoWindows, proof, end];
  return {
    drawFrame(frame) {
      const clamped = Math.max(0, Math.min(study.durationInFrames - 1, frame));
      const index = endOfShot.findIndex(bound => clamped < bound);
      const local = (clamped - (endOfShot[index - 1] ?? 0)) / settings.fps;
      ctx.setTransform(scale, 0, 0, scale, offX, offY);
      scenes[index](local);
    },
  };
}
