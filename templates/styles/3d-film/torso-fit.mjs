import {MathUtils,Matrix4,Vector3} from 'three';

// Back and front depths in neutral bind space, from the upper hip through
// the chest. Measurements are relative to the respective neck joint in Z.
const rows=[-.18,0,.15,.30,.45,.55,.65,.75,.85,.94];
const silhouettes={
  sam:[
    [-.113,.116],[-.111,.123],[-.097,.125],[-.087,.130],[-.087,.136],
    [-.092,.141],[-.097,.141],[-.094,.126],[-.082,.102],[-.059,.074],
  ],
  maya:[
    [-.148,.115],[-.096,.132],[-.079,.135],[-.060,.137],[-.058,.141],
    [-.061,.147],[-.070,.151],[-.075,.135],[-.071,.110],[-.057,.080],
  ],
  harper:[
    [-.129,.112],[-.103,.125],[-.085,.128],[-.070,.133],[-.067,.139],
    [-.069,.145],[-.073,.146],[-.074,.135],[-.069,.110],[-.057,.086],
  ],
};

export function torsoFrame(skeleton,file,profile){
  const hips=skeleton.bones.findIndex(bone=>bone.name==='pelvis');
  const collar=skeleton.bones.findIndex(bone=>bone.name==='neck_01');
  const matrix=new Matrix4();
  const position=index=>new Vector3().setFromMatrixPosition(matrix.copy(skeleton.boneInverses[index]).invert());
  const pelvis=position(hips),neck=position(collar);
  const shape=silhouettes[file]??silhouettes.harper;
  return {pelvis,neck,span:neck.y-pelvis.y,shape,depth:profile.depth,file};
}

function fitCorrections(surfaces,{pelvis,neck,span,shape,depth},mode){
  const shell=mode==='original';
  const pairs=rows.map((row,i)=>{
    const height=pelvis.y+span*row;
    let back=Infinity,front=-Infinity;
    for(const vertices of surfaces){
      for(let j=0;j<vertices.count;j++){
        if(Math.abs(vertices.getX(j))>.083||Math.abs(vertices.getY(j)-height)>.021) continue;
        const z=vertices.getZ(j);
        back=Math.min(back,z);
        front=Math.max(front,z);
      }
    }
    if(!Number.isFinite(back)||front-back<.025) return [0,0,neck.z];
    const [targetBack,targetFront]=shape[i].map(offset=>neck.z+offset*depth);
    const fit=(target,actual,edge)=>shell
      ? MathUtils.clamp((target+edge-actual)*.62,-.026,.026)
      : MathUtils.clamp(target-actual,-.066,.112);
    return [fit(targetBack,back,-.008),fit(targetFront,front,.014),(back+front)/2];
  });
  return pairs.map((pair,i)=>pair.map((value,k)=>
    value*.78+.11*(pairs[i-1]?.[k]??value)+.11*(pairs[i+1]?.[k]??value)));
}

export function shapeTorso(surfaces,frame,mode){
  const profile=fitCorrections(surfaces,frame,mode);
  const {pelvis,neck,span,shape,depth,file}=frame;
  const lightweight=mode==='lightweight';
  for(const vertices of surfaces){
    for(let i=0;i<vertices.count;i++){
      const x=vertices.getX(i), y=vertices.getY(i), z=vertices.getZ(i);
      const row=(y-pelvis.y)/span;
      if(row<-.26||row>.93||Math.abs(x)>.19) continue;
      const upper=rows.findIndex(value=>value>row);
      const next=Math.max(1,upper);
      const previous=next-1;
      const amount=MathUtils.smoothstep(row,rows[previous],rows[next]);
      const [back,front,center]=profile[previous].map((value,k)=>MathUtils.lerp(value,profile[next][k],amount));
      const frontBlend=MathUtils.smoothstep(z,center-.026,center+.033);
      const hipFade=lightweight?MathUtils.smoothstep(row,-.16,.19):MathUtils.smoothstep(row,-.26,-.10);
      const region=(1-MathUtils.smoothstep(Math.abs(x),.102,.19))*hipFade*
        (1-MathUtils.smoothstep(row,.81,.93));
      let fitted=z+MathUtils.lerp(back,front,frontBlend)*region;
      if(lightweight&&file==='sam'){
        // Fit the front of the tank to one rib-cage arc rather than preserving
        // separate lobe profiles from the donor's chest.
        const section=neck.z+MathUtils.lerp(shape[previous][1],shape[next][1],amount)*depth;
        const ribCage=section-1.43*x*x;
        const chest=MathUtils.smoothstep(row,.26,.43)*(1-MathUtils.smoothstep(row,.73,.89))*
          (1-MathUtils.smoothstep(Math.abs(x),.109,.176))*MathUtils.smoothstep(z,center+.018,center+.073);
        fitted=MathUtils.lerp(fitted,ribCage,chest);
      }
      vertices.setZ(i,fitted);
    }
    vertices.needsUpdate=true;
  }
}
