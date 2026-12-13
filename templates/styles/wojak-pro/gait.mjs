import {Vector3} from 'three';

const wrap=t=>((t%1)+1)%1;
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);

export const gaitRates={walk:1.05,run:1.54};

export function sampleGait(pose,phase,rigHeight=1) {
  const run=pose==='run';
  const p=wrap(phase);
  const contact=run?.397:.624;
  const stride=(run?171:100)*rigHeight;
  const amplitude=(run?26:12)*rigHeight;
  const feet=[0,.5].map(shift=>{
    const t=wrap(p+shift);
    const front=stride*contact*.5;
    const planted=t<contact;
    let z,lift,pitch;
    if(planted) {
      const stance=t/contact;
      z=lerp(front,-front,stance);
      lift=0;
      const heel=(1-ease(Math.min(1,stance/.22)))*(run?.16:.23);
      const push=ease(Math.max(0,(stance-.61)/.39))*(run?.6:.38);
      pitch=push-heel;
    } else {
      const swing=(t-contact)/(1-contact);
      z=lerp(-front,front,ease(swing))-Math.sin(Math.PI*swing)*(run?10:3)*rigHeight;
      lift=(Math.sin(Math.PI*swing)**1.16)*amplitude;
      const retraction=Math.sin(Math.PI*Math.min(1,swing/.73))*(run?.66:.34);
      pitch=lerp(run?.6:.38,run?-.16:-.23,ease(swing))+retraction;
    }
    return {z,lift,pitch,planted};
  });

  const cycle=p*2*Math.PI;
  const flight=run?Math.max(0,Math.min(...feet.map(foot=>foot.lift))):0;
  const bob=run?flight*.75+Math.sin(cycle*2-.6)*1.35:Math.sin(cycle*2-.7)*1.55;
  return {feet,run,bob,twist:Math.cos(cycle)*(run?.055:.047),
    sway:Math.sin(cycle)*(run?.9:2.7),roll:Math.sin(cycle)*(run?.015:.029),phase:p};
}

export function solveKnee(hip,ankle,rigHeight) {
  const axis=ankle.clone().sub(hip);
  const distance=axis.length();
  axis.normalize();
  let thigh=43.9*rigHeight, shin=41.4*rigHeight;
  const stretch=Math.max(1,distance/(thigh+shin-.3));
  thigh*=stretch; shin*=stretch;
  const along=(thigh*thigh+distance*distance-shin*shin)/(2*Math.max(distance,.001));
  const forward=new Vector3(0,0,1).addScaledVector(axis,-axis.z).normalize();
  const flex=Math.sqrt(Math.max(0,thigh*thigh-along*along));
  return hip.clone().addScaledVector(axis,along).addScaledVector(forward,flex);
}
