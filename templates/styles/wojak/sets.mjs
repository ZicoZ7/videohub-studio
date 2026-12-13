import {ink, pen} from './ink.mjs';

export const paper = '#f5f7d5';
const oak = '#d3a062';
const green = '#568265';
const page = '#f0eee8';
const glass = '#b7afd0';

export const props = {
  book(p) {
    p.path('M-75 -28 Q-31 -35 0 -17 Q32 -36 75 -28 L91 20 Q34 18 0 30 Q-32 18 -91 20Z', green);
    p.path('M-72 -33 Q-31 -39 0 -22 Q39 -39 71 -33 L85 15 Q40 11 0 24 Q-37 11 -85 15Z', page);
    p.path('M0 -22 L0 24 M-59 -24 Q-31 -27 -8 -16 M-63 -13 Q-29 -17 -8 -6 M-67 -2 Q-30 -7 -8 6 M10 -16 Q33 -26 59 -24 M9 -5 Q32 -16 65 -13 M9 6 Q33 -5 66 -3', null, ink, 1.6);
  },
  notepad(p, text) {
    p.path('M-70 -51 L56 -63 75 48 -60 55Z', page);
    if (text) p.label(text, 0, -3, 14);
    else p.path('M-52 -22 l91 -8 M-51 -9 l87 -8 M-49 6 l91 -8 M-47 21 l91 -8', null, '#807e74', 1.2);
  },
  phone(p, text, cue) {
    p.path('M-38 -69 Q-43 -67 -43 -57 L-43 67 Q-43 78 -34 80 L33 80 Q44 79 44 67 L44 -58 Q44 -69 36 -71Z', '#545761', ink, 3);
    p.path('M-33 -63 L32 -64 Q38 -64 38 -56 L38 65 Q38 73 30 73 L-31 73 Q-37 73 -37 65 L-37 -55 Q-37 -63 -33 -63Z', glass, ink, 2);
    p.path('M-13 -59 L13 -59 M-10 67 L10 67', null, ink, 3);
    if (text) p.label(text, 0, 7, 12);
    if (cue === 'buzz') p.path('M-57 -23 q-8 13 -3 30 M-65 -19 q-7 12 -3 22 M57 -23 q8 13 3 30 M65 -19 q7 12 3 22',null,ink,2);
  },
  timer(p, text) {
    p.path('M-29 18 L-22 -11 Q-17 -18 21 -14 L29 18Z', '#4a5550');
    p.oval(0, -14, 13, 5, green);
    p.path('M-16 -7 L17 -8 21 10 -21 11Z', page, ink, 1.7);
    p.label(text ?? '08:00', 0, 2, 9);
  },
  laptop(p, text) {
    p.path('M-88 -91 L83 -94 96 10 -76 13Z', '#45484c');
    p.path('M-80 -83 L76 -86 86 1 -68 4Z', page);
    p.path('M-76 13 L96 10 116 39 -109 41Z', '#727576');
    p.path('M-81 25 L85 24 M-90 33 L91 32', null, ink, 1.8);
    if (text) p.label(text, 0, -40, 16);
  },
  calendar(p) {
    p.path('M-63 -58 L63 -58 63 54 -63 54Z', page);
    p.path('M-63 -58 L63 -58 63 -39 -63 -39Z', '#a85748');
    for (let i = 0; i < 28; i++) {
      const x = -53 + i % 7 * 16;
      const y = -30 + Math.floor(i / 7) * 19;
      p.path(`M${x} ${y} h12 v12 h-12Z`, '#e8e7dc', ink, 1);
      if (i < 11) p.path(`M${x+2} ${y+5} l3 4 6 -7`, null, green, 2);
    }
  },
  barbell(p) {
    p.path('M-111 -12 H111', null, ink, 10);
    p.path('M-111 -12 H111', null, '#acaaa1', 5);
    for (const x of [-106,106]) {
      p.oval(x,-12,14,32,'#555653');
      p.oval(x+4,-12,8,27,'#737672',ink,1.4);
    }
  },
};

function floor(p) {
  p.path('M-360 154 H360 V206 H-360Z', '#e3d7b8', null);
  p.path('M-360 154 H360', null, '#938568', 1.7);
}

function desk(p) {
  p.path('M-187 79 L-176 79 -177 152 -188 148Z M172 78 L185 78 185 149 175 155Z', '#9a6b45');
  p.path('M-151 100 L-147 151 M149 96 L150 147', null, '#735845', 4);
  p.path('M-166 53 L165 53 198 87 -198 87Z', oak);
}

function window(p, night) {
  p.path('M140 -149 L265 -146 265 -40 140 -40Z', '#956d50');
  p.path('M147 -141 L257 -139 257 -48 147 -48Z', night ? '#667994' : '#d7e6e1');
  if (night) {
    p.oval(229,-116,10,10,'#f2e7af',null);
    p.path('M147 -66 Q187 -88 219 -58 L257 -69 V-48 H147Z','#d9dfe3',null);
  } else {
    p.path('M148 -54 L175 -73 186 -60 208 -75 239 -57 257 -69 V-48 H147Z', '#939b76', null);
  }
  p.path('M200 -141 V-48 M148 -96 H257', null, '#77563f', 5);
}

export const sets = {
  study: {
    name: 'Study desk',
    actors: [{id:'micah', x:-6, y:118, pose:'write', expression:'determined'}],
    props: [{id:'book', x:-6, y:66, scale:0.58}, {id:'timer', x:120, y:67, scale:0.8}],
    propsInFront: true,
    back(p, shot) {
      if (shot.window) window(p, shot.window === 'night');
      p.path('M-57 12 Q-48 -2 37 -1 L52 100 -59 95Z', '#bf8751');
      desk(p);
    },
    front(p) {
      p.path('M-198 87 L198 87 196 100 -198 100Z', '#ae784a');
    },
  },
  studyRear: {
    name: 'Study desk over the shoulder',
    actors: [{id:'micah',x:-113,y:196,scale:1.32,pose:'write',view:'back',hands:[[-43,-87],[103,-153,'pen']]}],
    props: [{id:'book',x:96,y:38,scale:1.05,angle:0.14}, {id:'timer',x:206,y:29,scale:0.9}],
    back(p) {
      p.path('M-211 -42 L272 -2 318 171 -265 134Z','#d3a062');
      p.path('M-265 134 L318 171 315 190 -262 150Z','#ae784a');
    },
    front(p) {
      p.path('M-213 121 Q-156 114 -78 145 L-63 215 -202 205Z','#bc834f');
      p.path('M-200 132 Q-147 132 -89 154',null,'#e0ac72',3);
    },
  },
  bedroom: {
    name: 'Bedroom',
    actors: [{id:'micah', x:-126, y:34, scale:0.8, rotation:1.54, pose:'rest', seated:false, expression:'neutral', blink:true}],
    props: [{id:'phone', x:175, y:103, scale:0.32, angle:-1.17}],
    back(p, shot) {
      window(p, shot.window !== 'day');
      p.path('M-194 55 L-194 146 -180 152 -180 52Z M138 46 L138 146 151 143 151 45Z', '#805e4c');
      p.path('M-195 55 L-168 -22 138 -23 154 54 142 105 -184 105Z', '#8f674f');
      p.path('M-175 51 L-155 12 122 11 140 52 135 93 -172 92Z', '#ddd9d1');
      p.path('M-10 19 Q22 -6 91 11 L113 40 Q74 64 17 49Z', '#f7f4ed');
      p.path('M151 99 L195 96 207 111 151 114Z M163 112 v35 h-6 v-33 M204 112 v35 h-6 v-35', oak);
    },
    front(p) {
      p.path('M-175 46 L-155 3 Q-70 -4 -4 10 Q10 37 21 53 Q78 58 138 52 L134 92 Q-3 108 -173 95Z', '#babcb6');
      p.path('M-146 68 Q-83 77 -21 68 M44 61 Q79 66 105 62', null, '#72776f', 1.4);
    },
  },
  threshold: {
    name: 'Hallway threshold',
    actors: [{id:'micah', x:-30, y:153, pose:'stand', expression:'determined'}, {id:'moss', x:61, y:153}],
    props: [{id:'phone', x:142, y:102, scale:0.29, angle:-1.16}],
    back(p) {
      floor(p);
      p.path('M-261 155 V-132 H-123 V153', '#d9c699');
      p.path('M-248 155 V-117 H-140 V149Z', '#ede3c7');
      p.path('M-237 92 H-159 M-219 92 v58 M-176 92 v57', null, '#9d7959', 6);
      p.path('M102 103 L175 101 181 116 104 121Z M108 120 v32 h-6 v-32 M172 117 v32 h-6 v-32', oak);
    },
  },
  bench: {
    name: 'Gym bench',
    actors: [{id:'micah', x:-72, y:149, pose:'think', expression:'worried', wardrobe:'gym'}],
    props: [],
    back(p) {
      p.path('M-220 104 L138 104 156 127 -218 127Z', '#7c807b');
      p.path('M-205 128 v26 M128 128 v26', null, '#444744', 9);
      p.path('M-201 103 Q-208 61 -192 63 L-169 63 Q-164 65 -161 103Z', null, ink, 3);
      p.path('M-207 104 L-211 80 Q-184 75 -152 80 L-142 105Z', '#545e69');
    },
  },
  diagram: {name:'Open field', actors:[], props:[]},
  chapter: {
    name:'Chapter card',
    actors:[],
    props:[],
    back(p) {
      p.path('M-231 -72 Q-2 -84 231 -74 L231 72 Q17 60 -232 73Z', '#ecebe6');
    },
  },
  tabletop: {
    name:'Tabletop insert',
    actors:[],
    props:[{id:'phone', x:59, y:15, scale:1.25, angle:0.55, cue:'buzz'}, {id:'book', x:-137, y:-83, scale:1.35, angle:-0.16}],
    back(p) {
      p.path('M-410 -139 L328 -116 397 208 H-410Z', oak);
      p.path('M-350 169 L340 181 M-350 183 L341 198', null, '#9f744d', 2);
    },
  },
};

export function drawProp(ctx, item) {
  const {id, x = 0, y = 0, scale = 1, angle = 0, text, cue} = item;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  props[id](pen(ctx), text, cue);
  ctx.restore();
}
