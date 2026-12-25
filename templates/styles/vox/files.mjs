import {voxFiles} from './timing.mjs';

const width = 540;
const height = 960;
const ink = '#24201c';
const orange = '#a02f3b';
const muted = '#6d6154';
const sheet = '#f3ede0';
const entries = [
  {name: 'Cover image', size: 1, type: 'JPG'},
  {name: 'Credits', size: 1, type: 'PDF'},
  {name: 'Clip', size: 8, type: 'MP4'},
];
const cuts = voxFiles.shots.reduce((out, shot) => [...out, (out.at(-1) ?? 0) + shot.frames], []);
const norm = x => Math.max(0, Math.min(1, x));
const arrive = (t, a, b) => 1 - (1 - norm((t - a) / (b - a))) ** 3;

export function createFilesScene(canvas, settings) {
  const ctx = canvas.getContext('2d');
  const scale = Math.min(settings.width / width, settings.height / height);
  const ox = (settings.width - width * scale) / 2, oy = (settings.height - height * scale) / 2;
  const grain = document.createElement('canvas');
  grain.width = grain.height = 192;
  const fibers = grain.getContext('2d');
  let seed = 913;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 10500; i++) {
    fibers.fillStyle = i % 3 ? '#554632' : '#fffdf1';
    fibers.globalAlpha = random() * .15;
    fibers.fillRect(random() * 192, random() * 192, .45 + random() * 1.4, .55);
  }
  const texture = ctx.createPattern(grain, 'repeat');

  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }
  function line(x, y, tx, ty, color = muted, size = 1) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty);
    ctx.strokeStyle = color; ctx.lineWidth = size; ctx.stroke();
  }
  function text(copy, x, y, size, {color = ink, align = 'left', mono = false, strong = false, max = 480} = {}) {
    ctx.font = `${strong ? 'bold ' : ''}${size}px ${mono ? 'Consolas, monospace' : 'Georgia, serif'}`;
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillText(copy, x, y, max);
  }
  function paper(x, y, w, h, fill = sheet) {
    ctx.save(); ctx.shadowColor = '#382c2259'; ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 5;
    ctx.beginPath();ctx.moveTo(x,y+1);ctx.lineTo(x+w*.32,y-1.4);ctx.lineTo(x+w,y+.6);ctx.lineTo(x+w-1,y+h-1.1);ctx.lineTo(x+w*.68,y+h+1.8);ctx.lineTo(x+1,y+h);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= .62; rect(x, y, w, h, texture); ctx.restore();
    line(x, y + 1, x + w, y + 1, '#fff3dca1');
    line(x, y + h, x + w, y + h, '#8b7861', .8);
  }

  function background() {
    rect(-ox / scale, -oy / scale, settings.width / scale, settings.height / scale, '#e6dfd2');
    const shade = ctx.createRadialGradient(227, 345, 125, 263, 488, 570);
    shade.addColorStop(0, '#37566b'); shade.addColorStop(1, '#14293c');
    rect(0, 0, width, height, shade);
    for (let i = 34; i < width; i += 22) line(i, 0, i, height, '#75664b18');
    for (let i = 30; i < height; i += 22) line(0, i, width, i, '#75664b18');
    rect(0, 0, width, height, texture);
    for(let y=625;y<height;y+=31) line(0,y,width,y+72,'#aec9cd1f',1.2);
    ctx.save();ctx.translate(32,806);ctx.rotate(-.17);paper(-92,-17,281,184,'#c1aa81');
    for(let y=11;y<166;y+=10)line(-54,y,155-(y%5)*12,y,'#6753467d');ctx.restore();
    ctx.save();ctx.translate(493,750);ctx.rotate(.4);paper(-34,-15,124,250,'#43413b');line(0,0,3,222,'#e2b97578',3);ctx.restore();
  }

  function label(copy, x, y, w) {
    paper(x, y, w, 20, orange);
    text(copy, x + 7, y + 10, 12, {color: '#fff0d4', mono: true, strong: true, max: w - 13});
  }

  function note(tag, words, t, y = 102) {
    const u = arrive(t, -.1, .41);
    ctx.save(); ctx.translate(45 - (1 - u) * 30, y); ctx.rotate(-.052 + .027*u);
    paper(0, 0, 345, 100);
    label(tag, -2, -10, Math.min(170,tag.length*7.6+14));
    const count = Math.max(0, Math.floor((t + .11) * 45));
    const [a, b] = words;
    text(a.slice(0, count), 15, 34, 28, {max: 312});
    text(b.slice(0, Math.max(0, count - a.length)), 15, 71, 28, {max: 312});
    ctx.restore();
  }

  function check(x, y, t, size = 1) {
    const a = arrive(t, 0, .29);
    if (!a) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size); ctx.globalAlpha = a;
    line(-10, 1, -3, 9, orange, 3.5); line(-3, 9, 12 * a, -10 * a, orange, 3.5);
    ctx.restore();
  }

  function fileCard(file, x, y, angle, t, complete) {
    const a = arrive(t, -.05, .43);
    if (!a) return;
    ctx.save();
    ctx.globalAlpha = a; ctx.translate(x, y + 44 * (1 - a)); ctx.rotate(angle + .20 * (1 - a));
    paper(0, 0, 119, 150);
    rect(11, 12, 26, 23, ink);
    text(file.type, 24, 24, 11, {color: sheet, mono: true, align: 'center'});
    for (let i = 0; i < 6; i++) line(12, 87 + i * 5, 104 - i % 3 * 13, 87 + i * 5, '#695a4665');
    text(file.name, 12, 55, 18, {strong: true, max: 98});
    if(file.type==='JPG'){rect(58,14,40,21,'#93a4a1');line(61,31,72,20,'#293d42',2);line(72,20,92,32,'#293d42',2);}
    if(file.type==='PDF')for(let j=0;j<4;j++) line(63,16+j*5,99-j*4,16+j*5,'#79634f',1.1);
    if(file.type==='MP4'){rect(58,14,41,22,'#514a42');ctx.beginPath();ctx.moveTo(74,18);ctx.lineTo(86,25);ctx.lineTo(74,32);ctx.fillStyle='#f3ddad';ctx.fill();}
    text(file.size + ' MB', 12, 132, 15, {mono: true});
    check(102, 19, complete, .82);
    ctx.restore();
  }

  function transfer(t) {
    background();
    note('THE TRANSFER', ['Three files go in.', 'Two finish quickly.'], t);
    // Paper slips introduce the three different file weights before either metric is shown.
    for (const [i, file] of entries.entries()) {
      fileCard(file, 72 + i * 138, 368 + i % 2 * 17, [-.102, .044, .079][i],
        t - .45 - i * .27, i === 2 ? -1 : t - (2.40 + i * .92));
    }
    const a = arrive(t, 3.30, 3.70);
    if (a) {
      ctx.save(); ctx.globalAlpha = a;
      line(84, 572, 311, 572, orange, 2.6);
      line(84, 559, 84, 572, orange, 2.6); line(311, 559, 311, 572, orange, 2.6);
      label('COMPLETE', 154, 563, 93);
      ctx.restore();
    }
  }

  function count(t) {
    background();
    note('COUNT THE FILES', ['Two are done.', 'That’s two out of three.'], t);
    for (let i = 0; i < 3; i++) {
      const a = arrive(t, .13 + i * .23, .58 + i * .23);
      if (!a) continue;
      const x = 93 + i * 123, y = 365 + 25 * (1 - a);
      ctx.save(); ctx.translate(x, y); ctx.rotate((i - 1) * .06);
      paper(-4, 0, 102, 103, i < 2 ? orange : '#e5dac6');
      text(String(i + 1), 45, 50, 64, {strong: true, align: 'center', color: i < 2 ? '#fbf0d8' : ink});
      ctx.restore();
    }
    const a = arrive(t, 2.27, 2.64);
    if (a) {
      ctx.save(); ctx.globalAlpha = a;
      paper(135, 549, 269, 70);
      text('67% of the files', 269, 587, 31, {align: 'center', strong: true});
      ctx.restore();
    }
  }

  function bytes(t) {
    background();
    note('COUNT THE BYTES', ['But the third file holds', 'eight of the ten megabytes.'], t);
    const a = arrive(t, -.05, .55);
    ctx.save(); ctx.translate(0, 23 * (1 - a));
    paper(55, 339, 430, 242);
    text('10 MB total', 75, 378, 25, {strong: true});
    for (let i = 0; i < 10; i++) {
      const u = arrive(t, .52 + i * .12, .90 + i * .12);
      const x = 76 + i * 39;
      rect(x, 436, 35, 82, '#d8cbbb');
      if (!u) continue;
      const color = i < 2 ? orange : '#918475';
      rect(x, 436, 35, 82 * u, color);
      ctx.save();
      ctx.beginPath(); ctx.rect(x, 436, 35, 82 * u); ctx.clip();
      for (let y = 438; y < 550; y += 6) line(x, y, x + 35, y - 23, '#2f241b39', .8);
      ctx.restore();
      text(String(i + 1), x + 18, 534, 12, {mono: true, align: 'center'});
    }
    ctx.restore();
    const u = arrive(t, 2.72, 3.08);
    if (u) {
      ctx.save(); ctx.globalAlpha = u; ctx.translate(68, 605); ctx.rotate(-.063);
      label('20% OF THE DATA', 0, 0, 145);
      ctx.restore();
    }
  }

  function readout(t) {
    background();
    note('THE READOUT', ['One transfer.', 'Two useful measures.'], t);
    const a = arrive(t, .07, .58);
    ctx.save(); ctx.translate(0, 30 * (1 - a));
    paper(59, 354, 422, 302);
    rect(59, 354, 422, 39, '#39322c');
    text('FILE TRANSFER', 77, 374, 14, {mono: true, color: '#f4e9d1'});
    const rows = [['Files complete', '2 of 3', 2 / 3], ['Data copied', '2 of 10 MB', .2]];
    for (const [i, [name, total, proportion]] of rows.entries()) {
      const start = .60 + i * .83;
      const y = 430 + i * 105;
      text(name, 80, y, 20);
      text(total, 459, y, 18, {mono: true, align: 'right'});
      rect(80, y + 25, 379, 16, '#d5c9b6');
      rect(80, y + 25, 379 * proportion * arrive(t, start, start + .53), 16, i ? orange : ink);
    }
    ctx.restore();
    const pop = arrive(t, 2.33, 2.62);
    if (pop) {
      ctx.save(); ctx.globalAlpha = pop;
      label('NAME WHAT YOU COUNT', 262, 675 + 12 * (1 - pop), 167);
      ctx.restore();
    }
  }

  return {
    drawFrame(frame) {
      const f = Math.max(0, Math.min(voxFiles.durationInFrames - 1, frame));
      const i = cuts.findIndex(cut => f < cut);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      [transfer, count, bytes, readout][i]((f - (cuts[i - 1] ?? 0)) / settings.fps);
    },
  };
}
