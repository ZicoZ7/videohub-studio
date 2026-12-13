import {animalSvg, animals, cast, personOptions} from './cast.mjs';
import {drawPerson, drawAnimal, originalAnimals} from './art.mjs';
import {performanceAt} from '../vice-city/performance.mjs';

let parser;
const cache = new Map();

function compile(node, inherited = {fill:'#000',stroke:'none',line:1}) {
  const attr = name => node.getAttribute(name);
  const number = name => Number(attr(name) ?? 0);
  const transform = node.transform?.baseVal.consolidate()?.matrix;
  const paint = {
    fill:attr('fill') ?? inherited.fill,
    stroke:attr('stroke') ?? inherited.stroke,
    line:Number(attr('stroke-width') ?? inherited.line),
  };
  let shape;
  switch (node.localName) {
    case 'path':
      shape = new Path2D(attr('d'));
      break;
    case 'ellipse':
    case 'circle':
      shape = new Path2D();
      shape.ellipse(number('cx'),number('cy'),number(node.localName==='circle'?'r':'rx'),
        number(node.localName==='circle'?'r':'ry'),0,0,Math.PI*2);
      break;
    case 'rect':
      shape = new Path2D();
      shape.roundRect(number('x'),number('y'),number('width'),number('height'),number('rx'));
      break;
    case 'svg':
    case 'g':
      break;
    default:
      throw new Error('Unexpected cast drawing element: '+node.localName);
  }
  const children = Array.from(node.children, child => compile(child,paint));
  return ctx => {
    ctx.save();
    if (transform) ctx.transform(transform.a,transform.b,transform.c,transform.d,transform.e,transform.f);
    if (shape && paint.fill !== 'none') {
      ctx.fillStyle = paint.fill;
      ctx.fill(shape);
    }
    if (shape && paint.stroke !== 'none' && paint.line > 0) {
      ctx.strokeStyle = paint.stroke;
      ctx.lineWidth = paint.line;
      ctx.lineCap = attr('stroke-linecap') ?? 'butt';
      ctx.lineJoin = attr('stroke-linejoin') ?? 'miter';
      ctx.stroke(shape);
    }
    for (const draw of children) draw(ctx);
    ctx.restore();
  };
}

export function cachedDrawing(key, markup) {
  let draw = cache.get(key);
  if (!draw) {
    parser ??= new DOMParser();
    draw = compile(parser.parseFromString(markup(),'image/svg+xml').documentElement);
    if (cache.size >= 300) cache.delete(cache.keys().next().value);
    cache.set(key,draw);
  }
  return draw;
}

export function drawHandProp(ctx,markup) {
  const draw=cachedDrawing(markup,()=>`<svg xmlns="http://www.w3.org/2000/svg"><g stroke="#24221f" stroke-width="1.7">${markup}</g></svg>`);
  draw(ctx);
}

export function drawActor(ctx, actor, frame, fps, defaults = {}, heightMultiplier = 1, drawHuman = drawPerson, drawPet) {
  const {id, x=0, y=128, rotation=0, scale=1, facing=1, animate=false} = actor;
  const pose = actor.pose;
  const time = frame + Math.round((actor.timeOffset ?? 0)*fps);
  const motion = animate || actor.blinkFrames || actor.mouthCues || actor.autoBlink ? performanceAt(time,fps,actor) : {};
  const stride = actor.stride ?? actor.phase ?? (animate ? motion.stride : 0);
  const blink = actor.blink ?? (actor.blinkFrames || actor.autoBlink ? motion.blink : false);
  if (Object.hasOwn(cast,id)) {
    const drawHeldProp = (markup,x,y) => {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(1.4,1.4);
      drawHandProp(ctx,markup);
      ctx.restore();
    };
    drawHuman(ctx,cast[id],personOptions({...actor,stride,blink,drawHeldProp,mouth:actor.mouth ?? motion.mouth,
      parts:{...defaults,...(actor.outfit && {outfit:actor.outfit}),...actor.parts}}),0,heightMultiplier);
    return;
  }
  if (drawPet) {
    drawPet(ctx,animals[id],{...actor,phase:stride,blink,y,
      x:x+(animate?(actor.travel??0)*time/fps*facing:0)});
    return;
  }
  if (Object.hasOwn(originalAnimals,id)) {
    const animalPose = pose === 'flight' && id === 'parcel' ? 'move' : pose;
    drawAnimal(ctx,originalAnimals[id],{...actor,pose:animalPose,phase:stride},0);
    return;
  }
  const options = {pose:pose==='walk'?'move':pose,phase:stride,blink};
  const draw = cachedDrawing(JSON.stringify([id,options]),()=>animalSvg(id,options));
  ctx.save();
  ctx.translate(x + (animate ? (actor.travel ?? 0)*time/fps*facing : 0),y);
  ctx.rotate(rotation);
  const factor = scale*0.83*animals[id].size;
  ctx.scale(factor*facing,factor);
  ctx.translate(-110,-226);
  draw(ctx);
  ctx.restore();
}
