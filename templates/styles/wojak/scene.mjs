import {animals, cast} from './cast.mjs';
import {drawActor} from './stage-cast.mjs';
import {pen} from './ink.mjs';
import {drawProp, paper, props, sets} from './sets.mjs';

const cameras = {
  wide: {zoom: 1, x: 0, y: 0},
  medium: {zoom: 1.23, x: 0, y: -13},
  reaction: {zoom: 1.76, x: 0, y: -49},
  insert: {zoom: 1.46, x: 30, y: 4},
};

const showcase = [
  {name:'Study desk',frames:120,set:'study',camera:'medium', window:'day'},
  {name:'Tabletop insert',frames:90,set:'tabletop',camera:'insert'},
  {name:'Bedroom',frames:105,set:'bedroom'},
  {name:'Hallway threshold',frames:105,set:'threshold'},
  {name:'Gym bench',frames:105,set:'bench'},
  {name:'Demo · Phone distraction',frames:90,set:'study',camera:'reaction', actors:[{id:'micah',pose:'phone',expression:'tired'}]},
  {name:'Demo · Friends at the desk',frames:120,set:'study', actors:[{id:'micah',x:-91,pose:'think',expression:'worried'},{id:'leon',x:83,facing:-1,pose:'listen',expression:'amused',seated:true}]},
  {name:'Demo · Micah, Rina and their pets',frames:120,set:'diagram', actors:[{id:'micah',x:-82,pose:'listen',expression:'relieved'},{id:'rina',x:82,facing:-1,pose:'present',expression:'skeptical'},{id:'moss',x:-164,scale:0.9},{id:'staple',x:168,facing:-1,scale:0.87}]},
  {name:'Demo · Supporting cast',frames:120,set:'diagram', actors:[{id:'tess',x:-160,pose:'point',expression:'amused'},{id:'priya',x:15,pose:'listen',expression:'skeptical'},{id:'ellis',x:162,pose:'stand',expression:'irritated'},{id:'parcel',x:230,y:130}]},
  {name:'Open field',frames:90,set:'diagram', actors:[{id:'micah',x:-98,y:126,pose:'point',expression:'relieved'}], props:[{id:'calendar',x:120,y:-38}]},
  {name:'Chapter card',frames:45,set:'chapter',text:{value:'Make room for the work'}},
  {name:'Study desk over the shoulder',frames:120,set:'studyRear'},
  ...Object.keys(props).map(id => ({name:'Prop · ' + id[0].toUpperCase() + id.slice(1),frames:60,set:'diagram',props:[{id,scale:id === 'timer' ? 4 : 1.5}]})),
];

export const defaultShot = {...showcase[0],frames:90};
export {showcase};

export function createWojakScene(canvas, settings, artwork = {}) {
  const ctx = canvas.getContext('2d');
  const {width, height, fps, durationInFrames} = settings;
  const base = width / 720;
  const pencil = pen(ctx);
  const hasActor = artwork.hasActor ?? (id=>Object.hasOwn(cast,id) || Object.hasOwn(animals,id));
  const paintActor = artwork.drawActor ?? drawActor;
  const list = settings.shots?.length ? settings.shots : [{...(artwork.defaultShot ?? defaultShot), frames:durationInFrames}];
  let end = 0;
  const timeline = list.map(shot => {
    const set = artwork.resolveSet?.(shot) ?? sets[shot.set ?? 'study'];
    if (!set) throw new Error(`Unknown Wojak set: ${shot.set}`);
    if (!Number.isSafeInteger(shot.frames) || shot.frames < 1) throw new Error('Wojak shot frames must be a positive integer');
    const shotActors = shot.actors ?? set.actors;
    for (const {id} of shotActors) {
      if (!hasActor(id)) throw new Error(`Unknown Wojak actor: ${id}`);
    }
    const shotProps = shot.props ?? set.props;
    for (const {id} of shotProps) {
      if (!Object.hasOwn(props,id)) throw new Error(`Unknown Wojak prop: ${id}`);
    }
    const start = end;
    end += shot.frames;
    return {shot, set, start, end, shotActors, shotProps};
  });
  if (end !== durationInFrames) throw new Error('Wojak shot frames must add up to durationInFrames');

  function drawFrame(frame) {
    const {shot, set, start, shotActors, shotProps} = timeline.find(entry => frame < entry.end) ?? timeline.at(-1);
    const camera = {...(cameras[shot.camera] ?? cameras.wide)};
    if (artwork.headroom && shotActors.some(({id})=>Object.hasOwn(cast,id))) camera.y -= artwork.headroom;
    artwork.fitCamera?.(camera,shot,shotActors);
    Object.assign(camera,shot.framing);
    const at = Math.max(0, Math.min(shot.frames - 1, frame - start));
    const progress = at / Math.max(1, shot.frames - 1);
    const zoom = camera.zoom + (shot.push ?? 0) * progress;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = shot.background ?? paper;
    ctx.fillRect(0, 0, width, height);
    if (!artwork.drawStage?.(ctx,{shot,actors:shotActors,props:shotProps,camera:{...camera,zoom},frame:at,fps})) {
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(base * zoom, base * zoom);
    ctx.translate(-camera.x, -camera.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    set.back?.(pencil, shot);
    if (!set.propsInFront) for (const item of shotProps) drawProp(ctx, item);
    for (const actor of shotActors) {
      paintActor(ctx, actor, at, fps, settings.castBody?.[actor.id], artwork.heightMultiplier);
    }
    if (set.propsInFront) for (const item of shotProps) drawProp(ctx, item);
    set.front?.(pencil);
    ctx.restore();
    }

    if (shot.text) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(base, base);
      const {value, x = 0, y = shot.set === 'chapter' ? 0 : -155, size = 22, align = 'center', color} = shot.text;
      pencil.label(value, x, y, size, align, color);
      ctx.restore();
    }
  }

  return {drawFrame, ready:artwork.ready, dispose() {}};
}
