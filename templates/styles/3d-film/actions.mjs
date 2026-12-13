import {smooth} from './motion.mjs';

// Body coordinates in metres for the neutral 1.70 m rig, facing positive Z.
export const stagedActions={
  recordsDesk:{label:'Braced at a records desk',sample:.60,seconds:1.83,hipBack:.055,keys:[
    [0,[[-.21,.80,.41],[.22,.80,.43]],.44,.63],
    [.46,[[-.18,1.09,.41],[.22,.80,.43]],.44,.52],
    [.55,[[-.17,1.065,.39],[.22,.80,.43]],.44,.55],
    [.59,[[-.21,.80,.42],[.22,.80,.43]],.44,.67],
    [1.06,[[-.21,.80,.42],[.22,.80,.43]],.44,.62],
    [1.38,[[-.24,.86,.34],[.24,.87,.36]],.265,.28],
    [1.83,[[-.29,.95,.09],[.28,.96,.13]],.013,.03]]},
  cinemaSeated:{label:'Sit in an auditorium seat',sample:.58,seconds:1.12,hipBack:.045,keys:[
    [0,[[-.13,.72,.37],[.14,.72,.37]],.425,.035],
    [1.12,[[-.13,.72,.37],[.14,.72,.37]],.425,.035]]},
  interviewSeated:{label:'Sit at a conference table',sample:.7,seconds:1.2,hipBack:.07,keys:[
    [0,[[-.23,.81,.35],[.24,.81,.36]],.44,.055],
    [1.2,[[-.23,.81,.35],[.24,.81,.36]],.44,.055]]},
  riseFromChair:{label:'Rise from a conference chair',sample:.32,seconds:.86,hipBack:.07,keys:[
    [0,[[-.23,.81,.35],[.24,.81,.36]],.44,.055],
    [.18,[[-.25,.86,.36],[.25,.86,.36]],.43,.33],
    [.41,[[-.30,.95,.27],[.31,.95,.27]],.22,.28],
    [.86,[[-.28,.98,.14],[.27,.98,.14]],.012,0]]},
  bodyweightSquat:{label:'Bodyweight squat',sample:.40,seconds:.96,hipBack:.19,keys:[
    [0,[[-.23,.98,.15],[.23,.98,.15]],.01,0],
    [.15,[[-.30,1.11,.25],[.28,1.10,.27]],.105,.18],
    [.42,[[-.19,.97,.405],[.18,.97,.41]],.40,.44],
    [.52,[[-.18,.97,.42],[.16,.97,.42]],.385,.42],
    [.78,[[-.26,1.10,.27],[.24,1.11,.29]],.075,.12],
    [.96,[[-.23,.98,.15],[.23,.98,.15]],.01,0]]},
  claspedSquat:{label:'Squat with hands in front',sample:.42,seconds:.96,hipBack:.19,keys:[
    [0,[[-.26,.98,.10],[.26,.98,.10]],.01,0],
    [.15,[[-.17,1.13,.24],[.16,1.13,.24]],.105,.18],
    [.42,[[-.065,1.03,.36],[.064,1.045,.37]],.40,.42],
    [.52,[[-.064,1.04,.36],[.064,1.045,.37]],.385,.40],
    [.78,[[-.15,1.08,.24],[.15,1.08,.24]],.075,.12],
    [.96,[[-.26,.98,.10],[.26,.98,.10]],.01,0]]},
  phoneCall:{label:'Answer a phone',sample:.94,seconds:2.4,prop:'phone',keys:[
    [0,[null,null],0,0],[2.4,[null,null],0,0]]},
  writeNotes:{label:'Write on a clipboard',sample:.92,seconds:2.4,prop:'clipboard',keys:[
    [0,[[-.23,1.02,.12],[.18,1.00,.18]],0,0],[.45,[[-.14,1.18,.30],[.07,1.27,.37]],0,.05],
    [.85,[[-.14,1.18,.30],[.05,1.25,.38]],0,.06],[1.3,[[-.14,1.18,.30],[-.01,1.23,.39]],0,.05],
    [1.76,[[-.14,1.18,.30],[.08,1.25,.37]],0,.06],[2.4,[[-.14,1.18,.30],[.05,1.24,.38]],0,.05]]},
  openDoor:{label:'Open a door',sample:1.18,seconds:1.9,keys:[
    [0,[[-.24,1.05,.10],null],0,0],[.7,[[-.20,1.02,.53],null],.025,.14],[1.2,[[-.46,1.01,.33],null],.035,.02],[1.9,[[-.32,1.00,.20],null],0,0]]},
  reachLow:{label:'Pick up a case',sample:.77,seconds:2.2,prop:'fieldCase',lift:.87,keys:[
    [0,[[-.24,.96,.09],null],0,0],[.72,[[-.18,.33,.38],[.27,.73,.16]],.31,.44],[1.10,[[-.18,.38,.31],[.25,.78,.19]],.26,.31],[1.94,[[-.31,.91,.14],null],0,0]]},
  handOff:{label:'Hand an item over',sample:1.13,seconds:2,prop:'clipboard',keys:[
    [0,[[-.23,1.07,.20],[.21,1.01,.19]],0,0],[.97,[[-.09,1.21,.57],[.12,1.11,.36]],.035,.14],[1.42,[[-.09,1.21,.57],[.19,1.01,.17]],.025,.09],[2,[[-.24,.96,.11],null],0,0]]},
  pushCart:{label:'Push a cart',sample:.82,seconds:2,keys:[
    [0,[[-.25,1.02,.28],[.25,1.02,.28]],.02,.11],[.75,[[-.26,1.13,.57],[.26,1.13,.57]],.08,.24],[1.46,[[-.27,1.12,.54],[.27,1.12,.54]],.07,.20],[2,[[-.24,1.08,.44],[.24,1.08,.44]],.04,.15]]},
  typeDesk:{label:'Type at a counter',sample:.89,seconds:2.1,keys:[
    [0,[[-.18,1.04,.37],[.16,1.04,.37]],.025,.10],[.56,[[-.14,1.05,.42],[.11,1.035,.39]],.035,.13],
    [1.05,[[-.11,1.035,.39],[.15,1.06,.42]],.035,.13],[1.54,[[-.17,1.058,.41],[.11,1.035,.42]],.035,.13],[2.1,[[-.18,1.04,.37],[.16,1.04,.37]],.025,.10]]},
  shieldEyes:{label:'Shield eyes from glare',sample:.86,seconds:1.75,keys:[
    [0,[null,[.23,1.02,.20]],0,0],[.68,[null,[.08,1.60,.21]],0,-.08],[1.75,[null,[.08,1.60,.21]],0,-.08]]},
  duck:{label:'Duck under an obstacle',sample:.80,seconds:1.8,keys:[
    [0,[null,null],0,0],[.68,[[-.31,.90,.23],[.26,.91,.15]],.28,.38],[1.15,[[-.29,.90,.40],[.23,.91,.30]],.27,.31],[1.8,[null,null],0,0]]},
};
export function stagedPose(action,time,rest){
  const keys=Object.hasOwn(stagedActions,action)?stagedActions[action].keys:null;
  if(!keys) return;
  const next=keys.findIndex(([t])=>t>time);
  if(next<=0){
    const [,hands,lower,lean]=keys[next===0?0:keys.length-1];
    return {hands,lower,lean};
  }
  const [a,first,h0,p0]=keys[next-1], [b,last,h1,p1]=keys[next];
  const ease=smooth((time-a)/(b-a));
  const hands=first.map((value,index)=>{
    const from=value??rest[index];
    const to=last[index]??rest[index];
    return from.map((x,i)=>x+(to[i]-x)*ease);
  });
  return {hands,lower:h0+(h1-h0)*ease,lean:p0+(p1-p0)*ease};
}
