import * as T from 'three';
import {movement} from './shared-performance.mjs';
import {smooth} from './motion.mjs';
import {stagedActions, stagedPose} from './actions.mjs';

const armPoses={
  point:[[-.26,.92,.06],[.36,1.31,.55]], shrug:[[-.40,1.29,.21],[.40,1.29,.21]],
  surprised:[[-.38,1.47,.22],[.38,1.47,.22]],
};
const torsoLow={kneel:.37,brace:.12,cower:.23,fall:.22};
const armDepth={wave:.13,think:.16,hold:.29,salute:.18,kneel:.15,raise:.17,brace:.24,reach:.31,cheer:.10,cower:.13,fall:.14,dance:.19,lean:.11,listen:.14};
const cycles={
  walk:{period:1.08,stance:.63,speed:1.22,lift:.073},
  brisk:{period:.91,stance:.60,speed:1.55,lift:.083},
  balance:{period:1.34,stance:.72,speed:.65,lift:.043},
  carry:{period:1.18,stance:.65,speed:1.03,lift:.062},
  jog:{period:.71,stance:.47,speed:2.12,lift:.122},
  run:{period:.62,stance:.42,speed:2.8,lift:.177},
};
export function gaitFor(action){return cycles[action];}
const pos=(bone)=>bone.getWorldPosition(new T.Vector3());
const basis=(x,y,z)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
function setWorldRotation(bone,rotation){
  bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(rotation));
}
function aimBone(bone,child,target,localAxis){
  const point=pos(bone);
  const rotation=bone.getWorldQuaternion(new T.Quaternion());
  const original=localAxis?localAxis.clone().applyQuaternion(rotation):pos(child).sub(point).normalize();
  const direction=target.clone().sub(point).normalize();
  setWorldRotation(bone,new T.Quaternion().setFromUnitVectors(original,direction).multiply(rotation));
}
function solve(upper,joint,end,target,guide,lowerAxis,lengths){
  const a=pos(upper), b=pos(joint), c=pos(end);
  const [first,second]=lengths ?? [a.distanceTo(b),b.distanceTo(c)];
  const ray=target.clone().sub(a);
  const distance=T.MathUtils.clamp(ray.length(),Math.abs(first-second)+.0001,first+second-.0001);
  ray.normalize();
  const bend=guide.clone().sub(a);
  bend.addScaledVector(ray,-bend.dot(ray)).normalize();
  const along=(first*first+distance*distance-second*second)/(2*distance);
  const middle=a.clone().addScaledVector(ray,along).addScaledVector(bend,Math.sqrt(Math.max(0,first*first-along*along)));
  aimBone(upper,joint,middle);
  const endpoint=a.addScaledVector(ray,distance);
  aimBone(joint,end,endpoint,lowerAxis);
  return endpoint;
}
function trackFoot(time,gait,offset,speed){
  const cycles=time/gait.period+offset;
  const p=cycles-Math.floor(cycles);
  const stride=speed*gait.period*gait.stance;
  if(p<gait.stance) return {z:stride*(.5-p/gait.stance),y:0};
  const swing=(p-gait.stance)/(1-gait.stance);
  return {z:stride*(smooth(swing)-.5),y:gait.lift*Math.sin(Math.PI*swing)**2};
}
function handTarget(action,index,time,height){
  if(armPoses[action]){
    return new T.Vector3(...armPoses[action][index]).multiplyScalar(height);
  }
  const coordinates=movement[action]?.arms[index];
  if(!coordinates || action==='carry' || action==='sit' || action==='balance') return null;
  const [, , x, y]=coordinates;
  const z=armDepth[action]??.18;
  const target=new T.Vector3((x-110)*.0087,1.43+(123-y)*.010,z).multiplyScalar(height);
  if(action==='wave' && index===1) target.x+=.08*Math.sin(time*11);
  if(action==='dance') target.y+=.07*Math.sin(time*9+index*Math.PI);
  return target;
}
export function bodyControls(root,character){
  const pelvis=character.getObjectByName('pelvis');
  const spine=character.getObjectByName('spine_03');
  const legs=['r','l'].map(side=>['thigh','calf','foot'].map(part=>character.getObjectByName(part+'_'+side)));
  const arms=['r','l'].map(side=>['upperarm','lowerarm','hand'].map(part=>character.getObjectByName(part+'_'+side)));
  const knuckles=['r','l'].map(side=>character.getObjectByName('middle_01_'+side));
  const fingers=['r','l'].map(side=>['index','middle','ring','pinky'].flatMap(finger=>['01','02','03'].map(joint=>character.getObjectByName(finger+'_'+joint+'_'+side))).filter(Boolean));
  const rightHand=arms[0][2];
  const rightDigits=['index','middle','ring','pinky'].map(finger=>
    ['01','02','03'].map(joint=>character.getObjectByName(finger+'_'+joint+'_r')));
  const localJoint=joint=>rightHand.worldToLocal(pos(joint));
  const handAlong=localJoint(knuckles[0]);
  const palmLength=root.worldToLocal(pos(knuckles[0])).distanceTo(root.worldToLocal(pos(rightHand)));
  handAlong.normalize();
  const handAcross=localJoint(rightDigits[0][0]).sub(localJoint(rightDigits[3][0]));
  handAcross.addScaledVector(handAlong,-handAcross.dot(handAlong)).normalize();
  const handIn=handAcross.clone().cross(handAlong);
  const bindPalm=basis(handAcross,handAlong,handIn).invert();
  const thumb=character.getObjectByName('thumb_01_r');
  const thumbJoint=character.getObjectByName('thumb_02_r');
  const thumbTip=character.getObjectByName('thumb_03_r');
  const phoneCurl=[.28,.72,.42];
  const torchCurl=[.65,.88,.57];
  const fingerAxis=new T.Vector3(1,0,0);
  const states=[pelvis,spine,...legs.flat(),...arms.flat(),...fingers.flat(),thumb,thumbJoint]
    .map(joint=>[joint,joint.position.clone(),joint.quaternion.clone()]);
  const ankle=legs.map(chain=>root.worldToLocal(pos(chain[2])));
  const wrist=arms.map(chain=>root.worldToLocal(pos(chain[2])));
  const sole=legs.map(chain=>chain[2].getWorldQuaternion(new T.Quaternion()));
  const lowerAxes=legs.map(([,calf,foot])=>pos(foot).sub(pos(calf)).normalize().applyQuaternion(calf.getWorldQuaternion(new T.Quaternion()).invert()));
  const legLengths=legs.map(([thigh,calf,foot])=>[pos(thigh).distanceTo(pos(calf)),pos(calf).distanceTo(pos(foot))]);
  function restore(){
    for(const [joint,p,q] of states){joint.position.copy(p);joint.quaternion.copy(q);}
  }
  function record(){
    for(const [joint,p,q] of states){p.copy(joint.position);q.copy(joint.quaternion);}
  }
  const world=(point)=>root.localToWorld(point);
  function handheldGrip(item,screenRotation){
    const torch=item==='torch';
    const wristPoint=pos(rightHand);
    const across=torch?new T.Vector3(0,.30,1):null;
    const along=screenRotation?new T.Vector3(-.92,.39,0).applyQuaternion(screenRotation)
      :torch?new T.Vector3(0,-1,0):new T.Vector3(.13,.26,1);
    const inward=screenRotation?new T.Vector3(0,0,1).applyQuaternion(screenRotation)
      :torch?null:new T.Vector3(.62,1,0);
    if(torch){
      across.normalize();
      along.addScaledVector(across,-along.dot(across)).normalize();
    }else{
      along.normalize();
      inward.addScaledVector(along,-inward.dot(along)).normalize();
    }
    const width=across??along.clone().cross(inward);
    const palm= inward??width.clone().cross(along);
    const rootRotation=root.getWorldQuaternion(new T.Quaternion());
    setWorldRotation(rightHand,rootRotation.clone().multiply(basis(width,along,palm)).multiply(bindPalm));
    const flexDirection=palm.clone().applyQuaternion(rootRotation);
    const curls=torch?torchCurl:phoneCurl;
    for(const chain of rightDigits){
      const flex=pos(chain[1]).sub(pos(chain[0])).normalize().cross(flexDirection).normalize();
      for(const [index,joint] of chain.entries()){
        const rotation=joint.getWorldQuaternion(new T.Quaternion());
        setWorldRotation(joint,rotation.premultiply(new T.Quaternion().setFromAxisAngle(flex,curls[index])));
      }
    }
    const position=root.worldToLocal(wristPoint)
      .addScaledVector(along,palmLength*(screenRotation?.82:torch?.84:.55))
      .addScaledVector(palm,palmLength*(screenRotation?.28:torch?.32:.17));
    const thumbTarget=position.clone()
      .addScaledVector(width,palmLength*(torch?.40:.43))
      .addScaledVector(along,palmLength*(torch?-.23:-.14))
      .addScaledVector(palm,palmLength*(torch?-.10:.16));
    const thumbRest=thumb.quaternion.clone();
    aimBone(thumb,thumbJoint,world(thumbTarget));
    thumb.quaternion.slerp(thumbRest,torch?.64:.45);
    if(!torch){
      const thumbBend=thumbJoint.quaternion.clone();
      thumbTarget.addScaledVector(along,palmLength*.31).addScaledVector(width,-palmLength*.12);
      aimBone(thumbJoint,thumbTip,world(thumbTarget));
      thumbJoint.quaternion.slerp(thumbBend,.38);
    }
    const rotation=screenRotation??(torch?basis(along,width,palm.clone().negate()):basis(palm,width,along));
    return {position,rotation};
  }
  function answerPhone(time,scale,headPosition,headTurn){
    const [upper,elbow,hand]=arms[0];
    const up=new T.Vector3(0,1,-.12).applyQuaternion(headTurn);
    const outward=new T.Vector3(-1,0,0).applyQuaternion(headTurn);
    const raised=smooth((time-.12)/.66);
    const ear=headPosition.clone()
      .add(new T.Vector3(-.115,-.012,-.016).multiplyScalar(scale).applyQuaternion(headTurn));
    const palm=ear.clone().addScaledVector(outward,.022*scale);
    const destination=palm.clone().addScaledVector(up,-.078*scale);
    const start=wrist[0].clone().add(new T.Vector3(-.025,.045,.15).multiplyScalar(scale));
    const target=start.lerp(destination,raised);
    solve(upper,elbow,hand,world(target),world(new T.Vector3(-.49*scale,1.07*scale,.22*scale)));
    const point=root.worldToLocal(pos(hand));
    const fingerDirection=new T.Vector3(0,.78,.63).lerp(up,raised).normalize();
    aimBone(hand,knuckles[0],world(point.clone().add(fingerDirection)));
    const curl=new T.Quaternion().setFromAxisAngle(fingerAxis,.39);
    for(const finger of fingers[0]) finger.quaternion.multiply(curl);
    return {position:point.addScaledVector(fingerDirection,.079*scale).addScaledVector(outward,-.022*scale),headTurn};
  }
  function apply(time,{action,scale,facing,speed,gaitTime,handProp,handTargets,footTargets}){
    const gait=gaitFor(action);
    const running=action==='run'||action==='jog';
    const phase=gait?gaitTime/gait.period*Math.PI*2:0;
    const ease=smooth(time/.28);
    const stepDown=gait?(action==='run'||action==='jog'?.056:.038)+.014*Math.cos(phase*2):0;
    const stage=Object.hasOwn(stagedActions,action)?stagedPose(action,time,wrist.map(target=>target.toArray().map(v=>v/scale))):undefined;
    let lowered=(stage?.lower??(torsoLow[action]??0)*ease)*scale+stepDown;
    const steps=gait?legs.map((_,index)=>trackFoot(gaitTime,gait,index*.5,speed)):null;
    if(steps){
      for(const [index,step] of steps.entries()){
        if(step.y>0) continue;
        const hip=pos(legs[index][0]);
        const foot=world(ankle[index].clone().add(new T.Vector3(0,0,step.z)));
        const reach=legLengths[index][0]+legLengths[index][1]-.005;
        const span=Math.hypot(hip.x-foot.x,hip.z-foot.z);
        const allowed=Math.sqrt(Math.max(.01,reach*reach-span*span));
        lowered=Math.max(lowered,hip.y-foot.y-allowed);
      }
    }
    if(lowered){
      const parent=pelvis.parent;
      const desired=pos(pelvis);
      desired.y-=lowered;
      const hipBack=stagedActions[action]?.hipBack;
      if(hipBack) {
        const setback=hipBack*Math.min(1,lowered/(.40*scale))*scale;
        desired.x-=Math.sin(facing)*setback;
        desired.z-=Math.cos(facing)*setback;
      }
      pelvis.position.copy(parent.worldToLocal(desired));
    }
    if(running||stage?.lean){
      const shoulderRotation=spine.getWorldQuaternion(new T.Quaternion());
      const lateral=new T.Vector3(Math.cos(facing),0,-Math.sin(facing));
      setWorldRotation(spine,shoulderRotation.premultiply(new T.Quaternion().setFromAxisAngle(lateral,stage?.lean??(action==='run'?.26:.17))));
    }
    const yaw=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),facing);
    if(gait || lowered || action==='dance' || footTargets){
      legs.forEach((chain,index)=>{
        const foot=ankle[index].clone();
        const side=index===0?-1:1;
        if(footTargets?.[index]){
          foot.fromArray(footTargets[index]);
        }else if(gait){
          const step=steps[index];
          foot.z+=step.z;
          foot.y+=step.y;
        }else if(action==='kneel'){
          foot.z+=index===0?-.30:.27;
        }else if(action==='dance'){
          foot.x+=side*.13;foot.y+=Math.max(0,Math.sin(time*9+index*Math.PI))*.10;
        }else{
          foot.x+=side*.105*ease;
          foot.z+=side*.125*ease;
        }
        const endpoint=solve(...chain,world(foot),world(new T.Vector3(ankle[index].x,.53,1)),lowerAxes[index],legLengths[index]);
        // The exported foot controller is a sibling of the leg, so IK must move it explicitly.
        chain[2].position.copy(chain[2].parent.worldToLocal(endpoint));
        setWorldRotation(chain[2],yaw.clone().multiply(sole[index]));
      });
    }
    arms.forEach((chain,index)=>{
      let goal=handTarget(action,index,time,scale);
      if(stage?.hands[index]) goal=new T.Vector3(...stage.hands[index]).multiplyScalar(scale);
      const pinned=handTargets?.[index];
      if(pinned) goal=new T.Vector3(...pinned);
      const side=index===0?-1:1;
      if(gait&&!pinned){
        const otherFoot=-Math.cos(phase+index*Math.PI);
        goal=wrist[index].clone();
        goal.x=side*(Math.abs(goal.x)*.90);
        goal.z+=otherFoot*(action==='balance'?.075:.135);
        if(action==='balance') goal.x+=side*.11;
        if(action==='carry' && index===0){
          goal.x=-Math.abs(wrist[index].x)-.040*scale;
          goal.z=wrist[index].z+.04*otherFoot;
          if(handProp && handProp!=='fieldCase'){
            goal.y+=(handProp==='torch'?.10:.21)*scale;
            goal.z+=(handProp==='torch'?.17:.20)*scale;
          }
        }
        if(running){
          const [upper,elbow,hand]=chain;
          const shoulder=root.worldToLocal(pos(upper));
          const upperLength=pos(upper).distanceTo(pos(elbow));
          const lowerLength=pos(elbow).distanceTo(pos(hand));
          const swing=otherFoot*(action==='run'?.77:.57)-.19;
          const bend=new T.Vector3(shoulder.x+side*.035*scale,shoulder.y-Math.cos(swing)*upperLength,shoulder.z+Math.sin(swing)*upperLength);
          const flex=1.42+.14*otherFoot;
          goal=bend.clone().add(new T.Vector3(-side*.032*scale,-Math.cos(swing+flex)*lowerLength,Math.sin(swing+flex)*lowerLength));
          aimBone(upper,elbow,world(bend));
          aimBone(elbow,hand,world(goal));
          const wristPoint=pos(hand);
          const forearm=wristPoint.clone().sub(pos(elbow)).normalize();
          if(knuckles[index]) aimBone(hand,knuckles[index],wristPoint.addScaledVector(forearm,.10));
          const curl=new T.Quaternion().setFromAxisAngle(fingerAxis,.56);
          for(const finger of fingers[index]) finger.quaternion.multiply(curl);
          return;
        }
      }
      if(!goal) return;
      const start=wrist[index].clone();
      if(!gait&&!stage&&!pinned) goal=start.lerp(goal,ease);
      solve(...chain,world(goal),world(new T.Vector3(side*.57,.92,-.23)));
      if(action==='recordsDesk' && knuckles[index]){
        const [,,hand]=chain;
        aimBone(hand,knuckles[index],pos(hand).add(new T.Vector3(0,.012,.08).applyQuaternion(yaw)));
        const curl=new T.Quaternion().setFromAxisAngle(fingerAxis,.97*(1-smooth((time-1.12)/.55)));
        for(const finger of fingers[index]) finger.quaternion.multiply(curl);
      }
      if(action==='bodyweightSquat'&&knuckles[index]){
        const [,,hand]=chain;
        const forward=new T.Vector3(side*.035,-.037,.12).applyQuaternion(yaw);
        aimBone(hand,knuckles[index],pos(hand).add(forward));
      }
      if(action==='claspedSquat'&&knuckles[index]){
        const [,,hand]=chain;
        const clasp=smooth(time/.2)*(1-smooth((time-.76)/.20));
        const direction=new T.Vector3(-side*.085*clasp,-.079+.10*clasp,.05).applyQuaternion(yaw);
        aimBone(hand,knuckles[index],pos(hand).add(direction));
        const curl=new T.Quaternion().setFromAxisAngle(fingerAxis,.47*clasp);
        for(const finger of fingers[index]) finger.quaternion.multiply(curl);
      }
    });
  }
  return {restore,record,apply,answerPhone,handheldGrip};
}
