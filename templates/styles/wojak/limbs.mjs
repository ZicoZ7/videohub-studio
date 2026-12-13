import {ink} from './ink.mjs';

const mix = (a,b,f) => [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
const direction = (a,b) => {
  const x=b[0]-a[0], y=b[1]-a[1];
  const length=Math.hypot(x,y);
  return length>.01 ? [x/length,y/length] : [0,1];
};
const normal = ([x,y]) => [y,-x];
const shift = ([x,y],[dx,dy],amount) => [x+dx*amount,y+dy*amount];
const point = p => p.map(n=>n.toFixed(2)).join(' ');
const clampReach = (origin,target,max) => {
  const distance=Math.hypot(target[0]-origin[0],target[1]-origin[1]);
  return distance>max ? mix(origin,target,max/distance) : target;
};

export function fitArm(shoulder, elbow, wrist, pinWrist = false) {
  const upper=43, lower=39;
  const reaches=(a,b,max)=>Math.hypot(b[0]-a[0],b[1]-a[1])<=max;
  if (reaches(shoulder,elbow,upper) && reaches(elbow,wrist,lower)) return [shoulder,elbow,wrist];
  const end=pinWrist?wrist:clampReach(shoulder,wrist,upper+lower-1);
  const axis=direction(shoulder,end);
  const lateral=normal(axis);
  const distance=Math.hypot(end[0]-shoulder[0],end[1]-shoulder[1]);
  if (distance<.01) return [shoulder,clampReach(shoulder,elbow,lower),end];
  const wantedUpper=Math.hypot(elbow[0]-shoulder[0],elbow[1]-shoulder[1]);
  const upperLength=Math.min(upper,distance+lower,Math.max(Math.abs(distance-lower),wantedUpper));
  const lowerLength=Math.min(lower,distance+upperLength);
  const along=Math.min(upperLength,(upperLength*upperLength-lowerLength*lowerLength+distance*distance)/(2*distance));
  const bend=Math.sqrt(Math.max(0,upperLength*upperLength-along*along));
  const outward=(elbow[0]-shoulder[0])*lateral[0]+(elbow[1]-shoulder[1])*lateral[1];
  return [shoulder,shift(shift(shoulder,axis,along),lateral,outward<0?-bend:bend),end];
}

const handShapes = {
  rest:'Q4 4 3.8 8 Q3 12 -.2 11 Q-3 10 -3.6 7 Q-6 7 -5.3 4 L-3.6 1',
  open:'Q5 2 5 6 Q4.8 9 3 8 L2.6 11 Q1.4 13 .1 11 L-.4 12 Q-2 13 -2.6 10 L-3.2 8 Q-6.8 8 -5.7 5 L-3.6 1',
  point:'Q4.6 3 4 6 Q4 10 1 9 L-.7 9 L-1.3 4 L-3.1 12 Q-4.2 14.1 -5.1 12 L-4.7 4 -3.6 1',
  grip:'Q5.8 1.8 5.8 6 Q5.2 10 1 10 L-2 9.5 Q-6 8 -6.2 5 Q-5.9 2.8 -3.6 1',
  fist:'Q5.2 1.5 5.9 5 Q5.3 9 1.6 10 Q-2.2 10.6 -5 8 Q-7 5 -4.6 2 L-3.6 1',
  lap:'Q4.8 2.6 4.2 5.5 Q3.8 9 .3 9 Q-3.9 8.7 -4.2 5.6 Q-6.2 5.4 -5.3 3.3 L-3.6 1',
};
const handDetails = {
  rest:'M-3.1 3.2 Q-1 5.6 -2 7.7',
  open:'M-2 2.8 Q.1 4.1 -.6 6 M2.2 5.8 L2.6 8',
  point:'M-.7 8 L.1 5 M2.1 8 Q2.8 6.6 2.8 5.1',
  grip:'M-3.5 4 Q-.4 2.3 2.3 5 L1.4 7.5',
  fist:'M-1.4 3.2 L-2 5.2 M1 3 L.6 5.1 M3.4 3.1 L2.9 5.2',
  lap:'M-3.8 3.2 Q-1.3 4.4 -2.2 6 M.5 6.4 L.5 8',
};

export function drawArm(ctx,{path},joints,{build,garment,top,accent,side,shape,handAngle,drawItem}) {
  const [shoulder,elbow,wrist]=joints;
  const upper=direction(shoulder,elbow);
  const lower=direction(elbow,wrist);
  const upperSide=normal(upper), lowerSide=normal(lower);
  const mid=direction([0,0],[upperSide[0]+lowerSide[0],upperSide[1]+lowerSide[1]]);
  const outer=8.8*build.arms;
  const bend=6.8*build.arms;
  const cuff=4.5*Math.min(1.23,build.arms);
  const back=shift(shoulder,upper,-3);
  const shoulderCap=shift(back,upper,-5);
  const cross=(p,n,w)=>[shift(p,n,w),shift(p,n,-w)];
  const [a,b]=cross(back,upperSide,outer);
  const [c,d]=cross(elbow,mid,bend);
  const [e,f]=cross(wrist,lowerSide,cuff);
  const jointCurve=(a,b,c)=>`L${point(mix(a,b,.72))} Q${point(b)} ${point(mix(b,c,.28))} L${point(c)}`;
  const coverage=garment?.sleeve ?? 1;
  const folded=upper[0]*lower[0]+upper[1]*lower[1]<-.68;
  if (folded) {
    const upperLine=`M${point(shoulder)} L${point(elbow)}`;
    const wrists=`M${point(elbow)} L${point(wrist)}`;
    const sleeve=garment?.underSleeve ?? top;
    path(upperLine,null,ink,2*outer);
    path(upperLine,null,coverage?sleeve:'#eeeae3',2*outer-2.4);
    if (coverage>0 && coverage<.56) {
      const finish=mix(shoulder,elbow,coverage/.56);
      path(`M${point(finish)} L${point(elbow)}`,null,'#eeeae3',2*outer-2.4);
      path(`M${point(shift(finish,upperSide,outer-1.6))} L${point(shift(finish,upperSide,-outer+1.6))}`,null,accent,1.4);
    }
    path(wrists,null,ink,2*bend);
    path(wrists,null,coverage===1?sleeve:'#eeeae3',2*bend-2.2);
  } else {
    path(`M${point(a)} ${jointCurve(a,c,e)} L${point(f)} ${jointCurve(f,d,b)} Q${point(shoulderCap)} ${point(a)}Z`,'#eeeae3',ink,1.85);
  }
  if(coverage>0 && !folded){
    const fromElbow=coverage>=.56;
    const finish=fromElbow ? mix(elbow,wrist,(coverage-.56)/.44) : mix(shoulder,elbow,coverage/.56);
    const finishSide=fromElbow?lowerSide:upperSide;
    const width=coverage===1?cuff+1:(fromElbow?bend-1:outer-1);
    const [g,h]=cross(finish,finishSide,width);
    const out=fromElbow?jointCurve(a,c,g):`L${point(g)}`;
    const inner=fromElbow?jointCurve(h,d,b):`L${point(b)}`;
    path(`M${point(a)} ${out} Q${point(shift(finish,fromElbow?lower:upper,1.5))} ${point(h)} ${inner} Q${point(shoulderCap)} ${point(a)}Z`,garment?.underSleeve??top,ink,1.75);
    if (garment?.stripe) path(`M${point(shift(shoulder,upperSide,2))} Q${point(shift(elbow,mid,2))} ${point(shift(finish,finishSide,2))}`,null,accent,1.5);
    if (garment?.cuff || coverage<1) {
      const tangent=fromElbow?lower:upper;
      path(`M${point(shift(g,tangent,-3))} L${point(shift(h,tangent,-3))}`,null,accent,1.45);
    }
  }

  ctx.save();
  ctx.translate(...wrist);
  ctx.rotate(handAngle ?? Math.atan2(lower[1],lower[0])-Math.PI/2);
  // The finger side follows the forearm so that a raised wrist turns the hand with it.
  ctx.scale(side*Math.min(1.17,Math.max(.84,build.arms)),1);
  path(`M3.8 -1.7 ${handShapes[shape]} L-3.8 -1.7Z`,'#eeeae3',null);
  path(`M3.8 -.7 ${handShapes[shape]}`,null,ink,1.6);
  path(handDetails[shape],null,'#817970',.9);
  ctx.restore();
  drawItem?.(wrist);
}

export function drawLeg({path},hip,knee,ankle,build,color,groundedKnee=false) {
  const upper=normal(direction(hip,knee)), lower=normal(direction(knee,ankle));
  const kneeSide=direction([0,0],[upper[0]+lower[0],upper[1]+lower[1]]);
  const thigh=13*build.legs, kneeWidth=11.2*build.legs, cuff=Math.min(11,8.4*build.legs);
  const outside=[shift(hip,upper,thigh),shift(knee,kneeSide,kneeWidth),shift(ankle,lower,cuff)];
  const inside=[shift(hip,upper,-thigh),shift(knee,kneeSide,-kneeWidth),shift(ankle,lower,-cuff)];
  if (groundedKnee) (outside[1][1]>inside[1][1] ? outside : inside)[1][1]=-.95;
  const edge=([start,bend,end])=>`L${point(mix(start,bend,.73))} Q${point(bend)} ${point(mix(bend,end,.35))} L${point(end)}`;
  const contact=([start,bend,end])=>bend[1]===-.95
    ? `Q${point(mix(start,bend,.74))} ${point(bend)} L${point([bend[0]+4*Math.sign(end[0]-bend[0]),bend[1]])} Q${point(mix(bend,end,.43))} ${point(end)}`
    : edge([start,bend,end]);
  path(`M${point(outside[0])} ${contact(outside)}
    Q${point([ankle[0],ankle[1]+2])} ${point(inside[2])} ${contact([...inside].reverse())}Z`,color,ink,1.9);
  if (color!=='#eeeae3') path(`M${point(mix(outside[2],outside[1],.12))} Q${point([ankle[0],ankle[1]-2])} ${point(mix(inside[2],inside[1],.12))}`,null,ink,.85);
}
