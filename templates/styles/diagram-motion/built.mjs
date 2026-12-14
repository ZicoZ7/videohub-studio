import {makePen,W,H} from './draw.mjs';
import {referenceStudies} from './references.mjs';
import {bedding} from './bedding.mjs';
import {boards} from './boards.mjs';
import {containers,thawing} from './kitchen.mjs';
import {highway} from './highway.mjs';
import {potatoes} from './potatoes.mjs';

const scenes={bedding,thawing,boards,microwave:containers,highway,potatoes};

export const builtStudies=Object.fromEntries(Object.entries(referenceStudies).map(([id,{fps,durationInFrames,shots,title}])=>[
  id,{study:id,fps,durationInFrames,title,shots:shots.map(({frame,end,name})=>({name,frames:end-frame}))},
]));

export function createDiagramMotionBuild(canvas,settings){
  const {study, fps: outputFps}=settings;
  if (!Object.hasOwn(referenceStudies,study)) throw new Error('Unknown Diagram Motion study: '+study);
  if (!Number.isFinite(outputFps) || outputFps<=0) throw new Error('Diagram Motion needs a positive output frame rate.');
  const {fps,durationInFrames,shots}=referenceStudies[study];
  const ctx=canvas.getContext('2d',{alpha:false});
  const p=makePen(ctx);
  function drawFrame(frame){
    const index=Math.max(0,Math.min(durationInFrames-1,Math.round(frame*fps/settings.fps)));
    const beat=shots.findIndex(({end})=>index<end);
    ctx.reset();
    ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    ctx.lineCap='round';ctx.lineJoin='round';
    scenes[study](p,index,beat);
  }
  return {drawFrame,dispose(){}};
}
