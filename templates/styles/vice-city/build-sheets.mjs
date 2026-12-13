import {mkdir, writeFile} from 'node:fs/promises';
import {cast, character, expressions, outfitNames, poses} from './cast.mjs';
import {animals, animal} from './animals.mjs';
import {crew} from './neighborhood.mjs';

const width = 1600;
const colors = ['#f6c7b1', '#c1ddd9', '#f7daa4', '#d7cbe9'];
const labels = {talk: 'Talking mouth'};
const upper = (value) => value[0].toUpperCase() + value.slice(1);
const text = (x, y, value, {size = 24, color = '#f9e6cc', weight = 500, spacing = 0} = {}) =>
  '<text x="' + x + '" y="' + y + '" fill="' + color + '" font-family="Segoe UI,Arial,sans-serif" font-size="' + size + '" font-weight="' + weight + '" letter-spacing="' + spacing + '">' + value + '</text>';
const rect = (x, y, w, h, fill, radius = 0) =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + radius + '" fill="' + fill + '"/>';
const positioned = (x, y, scale, image) =>
  '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' + image + '</g>';

function sheet(height, subtitle, content) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + width + ' ' + height + '" width="' + width + '" height="' + height + '">' +
    '<title>Vice City · ' + subtitle + '</title>' + rect(0, 0, width, height, '#211e33') +
    '<path d="M1338 0h262v126h-394z" fill="#ae667c"/><path d="M1413 0h187v126h-313z" fill="#e3928c"/>' +
    '<path d="M1481 0h119v126h-243z" fill="#eeba8a"/><path d="M1542 0h58v126h-186z" fill="#f4d8ae"/>' +
    text(62, 94, 'VICE CITY', {size: 79, weight: 800, spacing: 3}) +
    text(66, 145, subtitle, {size: 24, color: '#c4bbd7'}) +
    content + '</svg>';
}

function lineup() {
  return Object.entries(cast).slice(0,4).map(([id, spec], i) => {
    const x = 64 + 374 * i;
    const y = 197;
    const w = 350;
    return rect(x, y, w, 518, colors[i], 12)
      + rect(x + 23, y + 23, w - 46, 410, '#ffffff26', 8)
      + '<path d="M' + (x + 34) + ' ' + (y + 359) + 'H' + (x + 316) + '" stroke="#433657" stroke-opacity=".22"/>'
      + '<ellipse cx="' + (x + 178) + '" cy="' + (y + 366) + '" rx="81" ry="11" fill="#57426d" fill-opacity=".2"/>'
      + positioned(x + 16, y + 23, 1.45, character(id))
      + text(x + 27, y + 465, spec.name, {size: 33, color: '#282136', weight: 750})
      + text(x + 28, y + 496, spec.role, {size: 20, color: '#4b3c55'});
  }).join('');
}

function poseAndFaceSheet() {
  const tiles = poses.slice(0,6).map((pose, i) => {
    const x = 64 + 248 * i;
    return rect(x, 194, 232, 310, colors[i % colors.length], 10)
      + '<ellipse cx="' + (x + 116) + '" cy="432" rx="57" ry="7" fill="#57426d" fill-opacity=".15"/>'
      + positioned(x + 12, 213, 0.96, character('ines', {pose}))
      + text(x + 19, 479, upper(pose), {size: 22, color: '#30263a', weight: 750});
  }).join('');
  const faces = ['neutral','happy','angry','scared','blink','talk'].map((expression, i) => {
    const x = 64 + 248 * i;
    return rect(x, 568, 232, 202, '#e2d1e5', 9)
      + '<svg x="' + (x + 59) + '" y="581" width="116" height="132" viewBox="47 -13 134 151" overflow="hidden">' +
      character('ines', {expression, showProp: false}) + '</svg>'
      + text(x + 19, 744, labels[expression] ?? upper(expression), {size: 20, color: '#30263a', weight: 650});
  }).join('');
  return tiles + text(65, 549, 'Expressions', {size: 24, color: '#eee0ce', weight: 700}) + faces;
}

const destination = new URL('./review/', import.meta.url);
await mkdir(destination, {recursive: true});
await writeFile(new URL('cast-sheet.svg', destination), sheet(763, 'Cast sheet', lineup()));
await writeFile(new URL('ines-pose-sheet.svg', destination), sheet(819, 'Inés Vega · Pose and expression sheet', poseAndFaceSheet()));


const grid = (values, columns, height, makeTile) => values.map((value,i)=>{
  const margin=64;
  const gap=16;
  const width=(1600-2*margin-(columns-1)*gap)/columns;
  return makeTile(value,margin+i%columns*(width+gap),196+Math.floor(i/columns)*(height+gap),width,height,i);
}).join('');
const card = (x,y,w,h,i,label,secondary,artwork,scale) => rect(x,y,w,h,colors[i%colors.length],10)
  + positioned(x+w/2-110*scale,y+6,scale,artwork)
  + text(x+14,y+h-(secondary?38:17),label,{size:20,color:'#30263a',weight:750})
  + (secondary?text(x+14,y+h-15,secondary,{size:16,color:'#544463'}):'');

const extras=Object.entries(cast).slice(4,20);
await writeFile(new URL('supporting-cast.svg', destination),sheet(1170,'Supporting cast and background characters',
  grid(extras,4,222,([id,spec],x,y,w,h,i)=>card(x,y,w,h,i,spec.name,spec.role,character(id),0.72))));

const animalCards = Object.entries(animals);
await writeFile(new URL('animal-cast.svg',destination),sheet(548,'Animal cast',
  grid(animalCards,6,292,([id,spec],x,y,w,h,i)=>{
    const top={dog:118,cat:115,bird:99,flamingo:65,pelican:61,iguana:143}[spec.body];
    const scale=Math.min(0.89,171/(235-top));
    return rect(x,y,w,h,colors[i%colors.length],10)
      + positioned(x+w/2-110*scale,y+200-234*scale,animal(id))
      + text(x+15,y+242,spec.name,{size:24,color:'#30263a',weight:750})
      + text(x+15,y+269,spec.species,{size:17,color:'#544463'});
  })));

await writeFile(new URL('pose-library.svg',destination),sheet(950,'Pose library · Any human character',
  grid(poses,8,220,(pose,x,y,w,h,i)=>card(x,y,w,h,i,upper(pose),'',pose==='fall'
    ? positioned(69,22,.81,character(['dev','eli','luz','sal','niko','ines'][i%6],{pose}))
    : character(['dev','eli','luz','sal','niko','ines'][i%6],{pose}),0.70))));
const wardrobeColors=[
  {primary:'#232f59',secondary:'#c7d3e3'},{primary:'#b43b26',secondary:'#f3dbaa'},
  {primary:'#ca9826',secondary:'#423d46'},{primary:'#77549a',secondary:'#f9a8b4'},
  {primary:'#68743d',secondary:'#f1dc96'},{primary:'#307ba3',secondary:'#e44a40'},
  {primary:'#252830',secondary:'#e34458'},{primary:'#245a89',secondary:'#efc949'},
  {primary:'#453d85',secondary:'#db7040'},{primary:'#d6a269',secondary:'#423454'},
  {primary:'#156e66',secondary:'#f3a77b'},{primary:'#ebd08f',secondary:'#285f69'},
  {primary:'#c45a66',secondary:'#eec095'},{primary:'#4c8158',secondary:'#eabe4e'},
  {primary:'#77528b',secondary:'#9bc9cc'},{primary:'#398b82',secondary:'#ea8a70'},
  {primary:'#b73747',secondary:'#e5cdbd'},
];
await writeFile(new URL('faces-and-outfits.svg',destination),sheet(1510,'Face and outfit library',
  grid(expressions,7,166,(expression,x,y,w,h,i)=>rect(x,y,w,h,colors[i%colors.length],10)
    + '<svg x="'+(x+w/2-53)+'" y="'+(y+9)+'" width="106" height="112" viewBox="47 -13 134 151" overflow="hidden">'
    + character(['ines','dev','eli','luz','sal','dix','niko'][i%7],{expression,showProp:false})+'</svg>'
    + text(x+12,y+h-16,labels[expression]??upper(expression),{size:19,color:'#30263a',weight:750}))
  + groupOutfits()));

function groupOutfits(){
  const items=grid(outfitNames,6,260,(outfit,x,y,w,h,i)=>card(x,y,w,h,i,upper(outfit),'',character(['eli','rosa','dev','vivian','amit','june','niko','brick','tobi','dix','lottie','ruth','luz','sal','marta','tess','noah'][i],{parts:{outfit,...wardrobeColors[i]},showProp:false}),0.82));
  return text(64,596,'Outfits',{size:26,weight:750}) + '<g transform="translate(0 424)">'+items+'</g>';
}

await writeFile(new URL('breakwater-crew.svg',destination),sheet(586,'Breakwater Crew',
  grid(Object.entries(crew),4,346,([id,spec],x,y,w,h,i)=>card(x,y,w,h,i,spec.name,spec.role.split(' · ')[1],character(id,{pose:['lean','listen','think','brace'][i]}),1.2))));
const locals=Object.entries(cast).slice(24);
await writeFile(new URL('city-residents.svg',destination),sheet(1940,'City residents',
  grid(locals,4,222,([id,spec],x,y,w,h,i)=>card(x,y,w,h,i,spec.name,spec.role,character(id),0.72))));
