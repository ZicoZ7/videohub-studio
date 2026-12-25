import {voxPeople} from './timing.mjs';

const W = 540, H = 960;
const black = '#26211b', orange = '#ad4e2e', paperTone = '#f0e9da';
const cuts = voxPeople.shots.reduce((out, shot) => [...out, (out.at(-1) ?? 0) + shot.frames], []);
const lerp = (a, b, u) => a + (b - a) * u;
const move = (t, a, b) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const mina = {skin:'#bb7a52', light:'#df9e73', hair:'#33251d', jacket:'#9d4e36', shade:'#663723', seam:'#cb7952', pants:'#4c4339', bob:true};
const jules = {skin:'#946442', light:'#c38e60', hair:'#302421', jacket:'#626a53', shade:'#40483b', seam:'#a6a275', pants:'#46443b', bob:false};

export function createPeopleScene(canvas, settings) {
  const ctx = canvas.getContext('2d');
  const scale = Math.min(settings.width / W, settings.height / H);
  const ox = (settings.width - W * scale) / 2, oy = (settings.height - H * scale) / 2;
  const grain = document.createElement('canvas');
  grain.width = grain.height = 200;
  const fibers = grain.getContext('2d');
  let seed = 159;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 13000; i++) {
    fibers.globalAlpha = .16 * random();
    fibers.fillStyle = i % 3 ? '#685344' : '#fffbeb';
    fibers.fillRect(random() * 200, random() * 200, .7 + random() * 2, .6);
  }
  const texture = ctx.createPattern(grain, 'repeat');

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
  }
  function line(x, y, a, b, color, width = 1) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(a, b);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }
  function type(value, x, y, size, {color = black, mono = false, bold = false, align = 'left', max = 450} = {}) {
    ctx.font = `${bold ? 'bold ' : ''}${size}px ${mono ? 'Consolas, monospace' : 'Georgia'}`;
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y, max);
  }
  function stock(x, y, w, h, color = paperTone) {
    ctx.save(); ctx.shadowColor = '#392b2259'; ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 6; ctx.shadowOffsetX = 4;
    ctx.beginPath();ctx.moveTo(x,y+1);ctx.lineTo(x+w*.40,y-1.2);ctx.lineTo(x+w,y+.6);ctx.lineTo(x+w-1,y+h);ctx.lineTo(x+w*.7,y+h+1.8);ctx.lineTo(x,y+h);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.restore();
    rect(x, y, w, h, texture);
    line(x, y + 1, x + w, y + 1, '#fff8e296');
    line(x, y + h, x + w, y + h, '#8d7457');
  }
  function tag(value, x, y, w) {
    stock(x, y, w, 21, orange);
    type(value, x + 7, y + 11, 12, {mono:true, bold:true, color:'#fff0d8', max:w - 14});
  }
  function note(tagText, [one, two], t) {
    const n = Math.floor(t * 44) + 3;
    ctx.save(); ctx.translate(42 - 12 * (1 - move(t, 0, .36)), 113); ctx.rotate(-.025);
    stock(0, 0, 356, 96);
    tag(tagText, 0, -10, 108);
    type(one.slice(0, n), 15, 33, 28, {max:326});
    type(two.slice(0, Math.max(0, n - one.length)), 15, 68, 28, {max:326});
    ctx.restore();
  }
  function stage(room) {
    rect(-ox / scale, -oy / scale, settings.width / scale, settings.height / scale, '#e4ddd0');
    const grad = ctx.createRadialGradient(225, 410, 58, 276, 494, 560);
    grad.addColorStop(0, room?'#d4ba8d':'#71918a'); grad.addColorStop(1, room?'#8b6953':'#23494c');
    rect(0, 0, W, H, grad);
    for (let i = 12; i < W; i += 18) line(i, 0, i, H, '#7160491b');
    for (let i = 18; i < H; i += 18) line(0, i, W, i, '#7160491b');
    if (room) {
      const light=ctx.createLinearGradient(0,240,0,630);light.addColorStop(0,'#f8db9da8');light.addColorStop(1,'#f8db9d00');
      ctx.save();ctx.beginPath();ctx.moveTo(-23,219);ctx.lineTo(111,225);ctx.lineTo(395,620);ctx.lineTo(202,620);ctx.closePath();ctx.fillStyle=light;ctx.fill();ctx.restore();
      rect(27,265,130,171,'#776345');rect(33,272,116,153,'#597b79');
      for(let x=62;x<147;x+=39)line(x,272,x,424,'#cbb486',4);for(let y=311;y<425;y+=51)line(34,y,149,y,'#cbb486',4);rect(21,425,142,8,'#e0bc8f');
      rect(466,296,61,323,'#594738');rect(477,303,43,316,'#826a50');for(let y=330;y<597;y+=45)line(477,y,520,y,'#463c32',1.4);
      rect(0, 620, W, 10, '#987d6055');
      line(0, 619, W, 619, '#5442308c', 1.6);
      for (let i = -1; i <= 8; i++) line(i * 74, 624, (i - 3) * 130 + 270, H, '#765c4437');
      for (const y of [645, 678, 723, 782, 864]) line(0, y, W, y, '#765c4434');
    }else{
      ctx.save();ctx.translate(505,720);ctx.rotate(.24);stock(-69,-30,116,220,'#ad8763');for(let y=0;y<165;y+=12)line(-55,y,21,y,'#665141a2');ctx.restore();
      ctx.save();ctx.translate(57,742);ctx.rotate(-.38);rect(-8,-53,17,254,'#b07d3d');rect(-9,-52,19,32,'#89403e');ctx.restore();
    }
    rect(0, 0, W, H, texture);
  }

  function key(x, y, s, turn = 0) {
    ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(turn); ctx.scale(s, s);
    rect(-6, -4, 9, 9, '#664527'); rect(-5, -4, 8, 7, '#d6aa63');
    rect(-4, -2, 3, 3, '#6d5233'); rect(2, -1, 12, 3, '#c39249');
    rect(10, 1, 3, 3, '#9a6334'); rect(6, 1, 2, 2, '#a67039');
    line(2, -1, 13, -1, '#efd591', .75);
    ctx.restore();
  }

  // The return value is the hand's world position so the key stays in contact.
  function sprite(who, x, floor, s, {face = 1, stride = 0, reach = 0, blink = false} = {}) {
    const step = Math.round(stride * 2);
    const reachCells = Math.round(reach * 6);
    const armY = -16 - Math.round(reach * 4);
    ctx.save(); ctx.translate(Math.round(x), Math.round(floor)); ctx.scale(face * s, s);
    ctx.fillStyle = '#47342542'; ctx.beginPath(); ctx.ellipse(1, 1, 10, 1.7, 0, 0, Math.PI * 2); ctx.fill();
    rect(-6 - step, -10, 5, 8, who.pants);
    rect(1 + step, -10, 5, 8 - Math.max(0, step), '#332f2a');
    rect(-7 - step, -2, 7, 2, black);
    rect(1 + step, -2 - Math.max(0, step), 7, 2, black);
    rect(-6, -23, 13, 13, who.shade);
    rect(-5, -23, 10, 11, who.jacket);
    rect(-5, -22, 1, 8, who.seam); rect(1, -21, 1, 8, who.seam);
    rect(-2, -16, 4, 3, who.shade); rect(-2, -16, 4, 1, who.seam);
    rect(-9, -21 + step, 4, 7, who.shade); rect(-9, -15 + step, 3, 3, who.light);
    rect(5, armY, 5 + reachCells, 4, who.jacket);
    rect(7, armY + 3, 3 + reachCells, 1, who.shade);
    rect(9 + reachCells, armY, 3, 3, who.skin);
    rect(9 + reachCells, armY, 2, 1, who.light);
    rect(-4, -33, 11, 10, who.skin); rect(-3, -31, 8, 6, who.light);
    rect(-6, -34, 12, 4, who.hair); rect(-7, -32, 4, who.bob ? 10 : 5, who.hair);
    rect(-4, -35, who.bob ? 8 : 10, 2, '#48352a');
    if (who.bob) rect(6, -31, 2, 8, who.hair);
    else { rect(0, -32, 8, 1, '#4a382c'); rect(5, -34, 3, 2, who.hair); }
    rect(1, -29, 1, blink ? 1 : 2, black);
    rect(5, -29, 1, blink ? 1 : 2, black);
    rect(3, -25, 3, 1, '#794c37');
    ctx.restore();
    return [Math.round(x) + face * (10 + reachCells) * s, Math.round(floor) + (armY + 2) * s];
  }

  function pegboard() {
    stock(306, 350, 144, 183, '#ad9273');
    for (let y = 361; y < 526; y += 12) {
      for (let x = 315; x < 446; x += 12) {
        rect(x, y, 4, 4, '#785f47'); rect(x + 1, y + 3, 3, 1, '#c3a987');
      }
    }
    tag('SPARE KEY', 322, 380, 95);
    line(368, 441, 368, 459, '#392d24', 3);
    line(368, 459, 376, 464, '#392d24', 3);
    line(376, 464, 381, 458, '#392d24', 3);
  }

  function ledger(holder, y, t) {
    const down = 24 * (1 - move(t, 0, .43));
    const settled = holder === 'Mina' || move(t, 1.05, 1.36) < .30 ? 'Mina' : 'Jules';
    ctx.save(); ctx.translate(0, y + down);
    stock(67, 0, 407, 215);
    rect(67, 0, 407, 36, '#44382f');
    type('STUDIO KEY LOG', 82, 19, 15, {color:paperTone, mono:true});
    type('ITEM', 87, 62, 13, {mono:true});
    type('CURRENT HOLDER', 234, 62, 13, {mono:true});
    line(84, 80, 456, 80, '#8a7361');
    key(99, 119, 1.5, -.18);
    type('Spare key', 132, 119, 19);
    type(settled, 237, 119, 24, {bold:true});
    // This inset follows the ledger entry. It identifies the holder without taking over the shot.
    rect(386, 89, 60, 59, '#e2d5bb');
    rect(386, 89, 60, 59, texture);
    for (let row = 95; row < 147; row += 5) line(387, row, 445, row - 4, '#71594324', .8);
    line(386, 89, 446, 89, '#b29e7a');
    line(386, 147, 446, 147, '#8e775b');
    ctx.save();
    ctx.beginPath(); ctx.rect(386, 89, 60, 59); ctx.clip();
    sprite(settled === 'Mina' ? mina : jules, 416, 144, 1.42, {face:-1});
    ctx.restore();
    line(85, 154, 456, 154, '#9d8872');
    if (t > .9) tag(settled === 'Mina' ? 'SIGNED OUT' : 'HANDOFF RECORDED', 87, 171, 153);
    ctx.restore();
  }

  function emptyHook(t) {
    stage(true);
    pegboard();
    const u = move(t, .39, 1.22);
    sprite(jules, lerp(132, 280, u), 650, 6, {stride: u > 0 && u < 1 ? Math.sin(t * 21) : 0, blink:t > 1.74 && t < 1.86});
    const mark = move(t, 2.18, 2.53);
    if (mark) {
      ctx.save(); ctx.globalAlpha = mark;
      ctx.beginPath(); ctx.ellipse(374, 458, 30, 33, -.18, 0, Math.PI * 2 * mark);
      ctx.strokeStyle = orange; ctx.lineWidth = 2.3; ctx.stroke();
      ctx.restore();
    }
    note('THE EMPTY HOOK', ['Jules needs the key.', 'The hook is empty.'], t);
  }

  function identify(t) {
    stage(false);
    ledger('Mina', 324, t);
    const u = move(t, 2.0, 2.39);
    if (u) {
      ctx.save(); ctx.globalAlpha = u;
      line(275, 456, 326, 457, orange, 3);
      tag('CHECK THE LOG', 306, 574, 124);
      ctx.restore();
    }
    note('THE RECORD', ['The log says Mina', 'has the spare key.'], t);
  }

  function handoff(t) {
    stage(true);
    const approaching = move(t, .70, 1.82);
    const reach = move(t, 1.87, 2.81) * (1 - move(t, 2.92, 3.58));
    const pace = approaching > 0 && approaching < 1 ? Math.sin(t * 23) : 0;
    const handA = sprite(mina, 162, 650, 6, {reach, blink:t > 1.12 && t < 1.24});
    const julesX = lerp(424, 355, approaching);
    const handB = sprite(jules, julesX, 650, 6, {face:-1, stride:pace, reach});
    const u = move(t, 2.81, 2.95);
    key(lerp(handA[0], handB[0], u), lerp(handA[1], handB[1], u), 1.58, -.13 + .30 * u);
    if(t<1.83){tag('MINA',114,388,63);tag('JULES',julesX-25,388,72);}
    const mark = move(t, 4.01, 4.38);
    if (mark) {
      ctx.save(); ctx.globalAlpha = mark; tag('KEY RECEIVED', 211, 550, 121); ctx.restore();
    }
    note('THE HANDOFF', ['Mina hands it over.', 'Jules takes the key.'], t);
  }

  function recorded(t) {
    stage(false);
    ledger('Jules', 334, t);
    const t2 = move(t, 2.27, 2.59);
    if (t2) {
      ctx.save(); ctx.globalAlpha = t2; ctx.translate(298, 559); ctx.rotate(-.071);
      tag('JULES HAS THE KEY', 0, 0, 154);
      ctx.restore();
    }
    note('CLOSE THE LOOP', ['Record the handoff.', 'Now the log points to Jules.'], t);
  }

  const shots = [emptyHook, identify, handoff, recorded];
  return {
    drawFrame(frame) {
      const f = Math.max(0, Math.min(voxPeople.durationInFrames - 1, frame));
      const i = cuts.findIndex(cut => f < cut);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      shots[i]((f - (cuts[i - 1] ?? 0)) / settings.fps);
    },
  };
}
