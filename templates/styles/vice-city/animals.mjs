import {INK, VIEWBOX, basicInk} from './cast.mjs';

export const animals = {
  spritz: {name:'Spritz', species:'Terrier', size:0.43, coat:'#edca9f', marks:'#9a5e49', body:'dog'},
  moka: {name:'Moka', species:'Alley cat', size:0.36, coat:'#6e6a9c', marks:'#4b466e', body:'cat'},
  skiff: {name:'Skiff', species:'Brown pelican', size:0.69, coat:'#aaa1ad', marks:'#e0ae68', body:'pelican'},
  pip: {name:'Pip', species:'Parakeet', size:0.19, coat:'#70af8d', marks:'#f0cf71', body:'bird'},
  dot: {name:'Dot', species:'Green iguana', size:0.23, coat:'#80965e', marks:'#bdc783', body:'iguana'},
  coral: {name:'Coral', species:'Flamingo', size:0.95, coat:'#e9949f', marks:'#fbbeab', body:'flamingo'},
};

const path = (d, fill = 'none', stroke = INK, width = 4) => '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
const oval = (x,y,rx,ry,color,stroke=INK) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="4"/>';
const group = (transform, shapes) => '<g transform="' + transform + '">' + shapes + '</g>';

function quadruped({coat,marks,body}, wag, step, eye) {
  const cat = body === 'cat';
  const feet = [0,1,2,3].map((index) => {
    const x = 70 + index * 21;
    return path('M'+x+' 201l'+((index%2 ? -1 : 1)*step)+' 22h8','none',INK,8);
  }).join('');
  return feet + group('rotate('+wag+' 59 193)',path('M64 197Q35 202 27 176Q26 165 36 168Q43 180 61 178Z',coat))
    + oval(102,190,52,24,coat)
    + (cat ? path('M74 170l8 14 M91 166l7 16 M109 170l4 13','none',marks,5) : oval(95,185,15,9,marks,'none'))
    + oval(151,164,32,29,coat)
    + (cat ? path('M126 154L122 125 149 141L174 126 176 152',coat) : path('M136 142Q110 137 112 161Q114 183 128 188Q140 185 139 164Z',marks))
    + eye(154,161)
    + (cat ? path('M173 166l10 3-9 5Z',INK) + path('M168 175l22 8M168 178l18 12','none',INK,2) :
      oval(173,173,17,12,'#f4d9ae') + oval(183,169,6,4,INK,'none'));
}

function wader({coat,marks,body}, step, wing, eye) {
  const flamingo = body === 'flamingo';
  const legs = flamingo ? path('M103 174l'+step+' 49h13M119 176l15 21-12 16','none','#b75d7d',6) :
    path('M109 177l'+step+' 44h17M123 177l12 43h13','none','#a57452',6);
  return legs + oval(105,154,49,30,coat)
    + group('rotate('+wing+' 101 148)',path('M137 146Q106 129 65 154Q76 179 116 171Z',flamingo ? marks : '#e0ced0'))
    + path(flamingo ? 'M135 153Q165 147 144 119Q121 94 140 77Q154 65 169 81' :
      'M132 143Q152 130 146 107Q145 88 162 88Q178 89 180 104','none',INK,24)
    + path(flamingo ? 'M135 153Q165 147 144 119Q121 94 140 77Q154 65 169 81' :
      'M132 143Q152 130 146 107Q145 88 162 88Q178 89 180 104','none',coat,16)
    + (flamingo ? path('M161 77Q185 70 194 91L185 108Q174 102 175 94L163 93Z',marks) + path('M188 87l6 4-9 17-8-10Z',INK) :
      path('M175 94L215 109Q198 133 173 111Z',marks)) + eye(flamingo ? 155 : 168, flamingo ? 80 : 99);
}

export function animal(id, options) {
  const spec = animals[id];
  if (!spec) throw new Error('Unknown animal: ' + id);
  return animalFromSpec(spec, options);
}

export function animalFromSpec(spec, {pose = 'idle', phase = 0, blink = false} = {}) {
  const beat = Math.sin(2 * Math.PI * phase);
  const step = pose === 'move' ? 12 * beat : 0;
  const wing = pose === 'flight' ? 48 * beat : 0;
  const rise = pose === 'flight' ? -37 - 5 * beat : 0;
  const eye = (x,y) => blink ? path('M'+(x-5)+' '+y+'h10','none',INK,3) : oval(x,y,3,4,INK,'none');
  let shapes;
  switch (spec.body) {
    case 'dog':
    case 'cat':
      shapes = quadruped(spec, (pose === 'idle' ? 9 : 21) * beat, step, eye);
      break;
    case 'pelican':
    case 'flamingo':
      shapes = wader(spec, step, wing, eye);
      break;
    case 'bird':
      shapes = path('M109 201l'+step+' 22h13M124 201v22h10','none','#a77658',5)
        + path('M94 176L61 225 96 208 116 174Z',spec.marks) + oval(113,169,38,42,spec.coat)
        + group('rotate('+wing+' 112 158)',path('M120 154Q91 138 86 171Q93 193 113 181Z',spec.marks))
        + oval(132,135,29,25,spec.coat) + path('M152 131q25 0 11 20l-12-9Z','#eb9e66') + eye(140,133);
      break;
    case 'iguana':
      shapes = path('M91 196Q50 214 26 199Q8 184 31 179Q26 192 65 187L99 178Z',spec.coat)
        + path('M86 190l'+(step-10)+' 29h16M135 188l'+(step+9)+' 28h13','none',INK,7)
        + path('M78 181l10-15 14 10 12-16 15 15 13-13 14 16',spec.marks)
        + oval(119,192,48,21,spec.coat) + oval(158,179,31,21,spec.coat)
        + eye(167,175) + path('M166 190h18','none',INK,2);
      break;
  }
  return group('translate(0 '+rise+')',shapes);
}

export function animalSvg(id, options) {
  const drawing=animal(id,options);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+VIEWBOX+'">'+(options?.style==='basic'?basicInk(drawing):drawing)+'</svg>';
}

