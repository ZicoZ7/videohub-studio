import * as T from 'three';
import {shapeTorso,torsoFrame} from './torso-fit.mjs';

export const lightClothingOptions=[['Underwear set','underwear'],['Swimwear','swimwear']];
const palettes={
  underwear:{top:0xe3dfd6,bottom:0x36424e,trim:0x929aa0},
  swimwear:{top:0x244b53,bottom:0x244b53,trim:0x67a89a},
};
const library=new Map();
export function loadLightClothing(base){
  if(!library.has(base)){
    const data=fetch(base+'light-clothing.json').then(response=>{
      if(!response.ok) throw new Error('Could not load fitted clothing mesh');
      return response.json();
    }).catch(error=>{library.delete(base);throw error;});
    library.set(base,data);
  }
  return library.get(base);
}

function sampledSkin(anatomy){
  const map=anatomy.material.map;
  if(!map?.image || typeof document==='undefined') return new T.Color(0xac826d).multiply(anatomy.material.color);
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const size=256;
  canvas.width=canvas.height=size;
  ctx.drawImage(map.image,0,0,size,size);
  const pixels=ctx.getImageData(0,0,size,size).data;
  const {position,uv}=anatomy.geometry.attributes;
  const colors=[];
  for(let i=0;i<position.count;i+=4){
    const x=Math.abs(position.getX(i)), y=position.getY(i);
    if(x<.40||x>.49||y<.92||y>1.12) continue;
    const u=T.MathUtils.clamp(Math.floor(uv.getX(i)*size),0,size-1);
    const v=T.MathUtils.clamp(Math.floor((map.flipY?1-uv.getY(i):uv.getY(i))*size),0,size-1);
    const index=(v*size+u)*4;
    const [r,g,b]=pixels.subarray(index,index+3);
    if(r>65&&r>g*1.08&&g>b*1.015) colors.push([r,g,b]);
  }
  if(!colors.length) return new T.Color(0xac826d);
  colors.sort((a,b)=>a[0]-b[0]);
  return new T.Color().setRGB(...colors[Math.floor(colors.length*.52)].map(value=>value/255),T.SRGBColorSpace)
    .multiply(anatomy.material.color);
}

const surfaceAreas=`
  uniform float neckLine;
  uniform vec4 wrists[2];
  varying vec3 vWardrobePoint;
  bool originalSkin(){
    vec4 p=vec4(vWardrobePoint,1.0);
    bool hand=p.y>.78&&((p.x>.30&&dot(wrists[0],p)>0.0)||(p.x<-.30&&dot(wrists[1],p)>0.0));
    return p.y>neckLine||hand;
  }
`;
function applySkinCut(shader,neckLine,wrists,keepOriginal,chunk,hem=-1){
  shader.uniforms.neckLine={value:neckLine};
  shader.uniforms.wrists={value:wrists};
  shader.uniforms.wardrobeHem={value:hem};
  shader.vertexShader='varying vec3 vWardrobePoint;\n'+shader.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvWardrobePoint=position;');
  const cut=keepOriginal?'!originalSkin()':'originalSkin() || vWardrobePoint.y<wardrobeHem';
  shader.fragmentShader='uniform float wardrobeHem;\n'+surfaceAreas+shader.fragmentShader
    .replace(chunk,chunk+'\nif('+cut+') discard;');
}

function bodySurface(skin,style,neckLine,wrists){
  const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.69,side:T.DoubleSide});
  mat.customProgramCacheKey=()=> 'light-clothing-v1';
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      bodyColor:{value:skin},topColor:{value:new T.Color(style.top)},
      bottomColor:{value:new T.Color(style.bottom)},trimColor:{value:new T.Color(style.trim)},
      swim:{value:style===palettes.swimwear?1:0},
    });
    applySkinCut(shader,neckLine,wrists,false,'#include <color_fragment>');
    shader.vertexShader='attribute vec3 tailoring; varying vec3 vTailoring;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvTailoring=tailoring;');
    shader.fragmentShader=`varying vec3 vTailoring;
      uniform vec3 bodyColor,topColor,bottomColor,trimColor;
      uniform float swim;
      `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec3 p=vTailoring;
        float a=abs(p.x);
        float legHem=mix(-.184,-.245,swim)+.035*smoothstep(.10,.22,a);
        float shorts=smoothstep(legHem-.003,legHem+.003,p.y)*(1.0-smoothstep(.206,.209,p.y))*(1.0-smoothstep(.26,.28,a));
        float neck=.526+.053*smoothstep(.029,.098,a);
        float side=.226-.099*smoothstep(.331,.518,p.y);
        float tank=smoothstep(.183,.190,p.y)*(1.0-smoothstep(side-.002,side+.002,a))*(1.0-smoothstep(neck-.003,neck+.003,p.y));
        float hem=(1.0-smoothstep(.003,.007,abs(p.y-legHem)))*shorts;
        float belt=(1.0-smoothstep(.015,.020,abs(p.y-.185)))*shorts*(1.0-swim);
        float piping=(1.0-smoothstep(.004,.008,abs(a-side)))*tank;
        float grain=sin(p.y*1450.0+p.z*694.0)*sin(p.x*880.0-p.y*770.0);
        vec3 fabric=mix(bottomColor,topColor,tank)*(1.0+.034*grain);
        fabric=mix(fabric,trimColor,max(max(hem*.42,belt),piping*.48));
        diffuseColor.rgb*=mix(bodyColor,fabric,max(tank,shorts));
      `);
  };
  return mat;
}

function armholeLining(){
  const material=new T.MeshStandardMaterial({roughness:.87,side:T.DoubleSide});
  material.customProgramCacheKey=()=> 'armhole-lining';
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 tailoring; varying vec3 vLining;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvLining=tailoring;\ntransformed.x*=.78;');
    shader.fragmentShader='varying vec3 vLining;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      vec3 p=vLining;
      float x=abs(p.x);
      // Retain the lining under the native armhole and below the neckline.
      if(p.y<.422 || p.y>.552 || x>.122 || p.z<.016) discard;
      `);
  };
  return material;
}

function neckSection(vertices,height){
  const bounds=new T.Box3();
  const point=new T.Vector3();
  for(let i=0;i<vertices.count;i++){
    point.fromBufferAttribute(vertices,i);
    if(Math.abs(point.y-height)<.022&&Math.abs(point.x)<.105) bounds.expandByPoint(point);
  }
  if(bounds.isEmpty()) return null;
  return {center:bounds.getCenter(new T.Vector3()),size:bounds.getSize(new T.Vector3())};
}

function seamWeights(anatomy,positions,joints,weights,neckLine){
  const {position,skinIndex,skinWeight}=anatomy.geometry.attributes;
  const candidates=[];
  const p=new T.Vector3();
  for(let i=0;i<position.count;i++){
    if(Math.abs(position.getY(i)-neckLine)>.062||Math.abs(position.getX(i))>.095) continue;
    candidates.push({index:i,point:new T.Vector3().fromBufferAttribute(position,i)});
  }
  for(let i=0;i<positions.length/3&&candidates.length;i++){
    const y=positions[i*3+1];
    if(y<neckLine-.045||Math.abs(positions[i*3])>.11) continue;
    p.fromArray(positions,i*3);
    let match=candidates[0],minimum=Infinity;
    for(const candidate of candidates){
      const distance=p.distanceToSquared(candidate.point);
      if(distance<minimum){match=candidate;minimum=distance;}
    }
    if(minimum>.0025) continue;
    for(let k=0;k<4;k++){
      joints[i*4+k]=skinIndex.getComponent(match.index,k);
      weights[i*4+k]=skinWeight.getComponent(match.index,k);
    }
  }
}

function matchWrist(positions,indices,weights,original,wrist,normal,scale){
  const across=new T.Vector3().crossVectors(normal,new T.Vector3(0,1,0)).normalize();
  const along=new T.Vector3().crossVectors(normal,across);
  const point=new T.Vector3();
  const limit=.028*scale;
  const usePlane=new T.Vector3().copy(wrist).addScaledVector(normal,.010*scale);
  function measure(count,read){
    const bounds=new T.Box2();
    for(let i=0;i<count;i++){
      read(i,point).sub(usePlane);
      if(point.lengthSq()>.005||Math.abs(point.dot(normal))>limit) continue;
      bounds.expandByPoint(new T.Vector2(point.dot(across),point.dot(along)));
    }
    if(bounds.isEmpty()) return null;
    return {center:bounds.getCenter(new T.Vector2()),size:bounds.getSize(new T.Vector2())};
  }
  const body=measure(positions.length/3,(i,p)=>p.fromArray(positions,i*3));
  const hand=measure(original.position.count,(i,p)=>p.fromBufferAttribute(original.position,i));
  if(!body||!hand) return;
  const near=[];
  for(let i=0;i<original.position.count;i++){
    point.fromBufferAttribute(original.position,i);
    if(point.distanceToSquared(usePlane)<.0045) near.push([i,point.clone()]);
  }
  const correction=new T.Vector3();
  for(let i=0;i<positions.length;i+=3){
    point.fromArray(positions,i).sub(usePlane);
    if(point.lengthSq()>.012) continue;
    const axial=point.dot(normal);
    const control=(1-T.MathUtils.smoothstep(Math.abs(axial),.012,.091));
    const u=point.dot(across),v=point.dot(along);
    const nextU=hand.center.x+(u-body.center.x)*T.MathUtils.clamp(hand.size.x/Math.max(.012,body.size.x),.70,1.40);
    const nextV=hand.center.y+(v-body.center.y)*T.MathUtils.clamp(hand.size.y/Math.max(.012,body.size.y),.70,1.40);
    correction.set(0,0,0).addScaledVector(across,(nextU-u)*control).addScaledVector(along,(nextV-v)*control);
    positions[i]+=correction.x;
    positions[i+1]+=correction.y;
    positions[i+2]+=correction.z;
    if(Math.abs(axial)>.040) continue;
    point.fromArray(positions,i);
    let nearest,distance=.0016;
    for(const [j,vertex] of near){
      const gap=point.distanceToSquared(vertex);
      if(gap<distance){distance=gap;nearest=j;}
    }
    if(nearest===undefined) continue;
    for(let k=0;k<4;k++){
      indices[i/3*4+k]=original.skinIndex.getComponent(nearest,k);
      weights[i/3*4+k]=original.skinWeight.getComponent(nearest,k);
    }
  }
}

function croppedDepth(neckLine,wrists,keepOriginal,hem){
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  depth.customProgramCacheKey=()=> 'light-clothing-depth-'+keepOriginal;
  depth.onBeforeCompile=shader=>applySkinCut(shader,neckLine,wrists,keepOriginal,'#include <alphatest_fragment>',hem);
  return depth;
}

export function fitLightClothing(anatomy,body,profile,originalMaterial,file,ground){
  const skeleton=anatomy.skeleton;
  const jointIndex=new Map(skeleton.bones.map((bone,index)=>[bone.name,index]));
  const joints=body.names.map(name=>jointIndex.get(name));
  const anchors=joints.map(index=>new T.Vector3().setFromMatrixPosition(skeleton.boneInverses[index].clone().invert()));
  const height=anchors[body.names.indexOf('neck_01')].y;
  const scale=height/1.40;
  const neckLine=height-.032*scale;
  const wristsInfo=['l','r'].map(side=>{
    const wrist=anchors[body.names.indexOf('hand_'+side)];
    const elbow=anchors[body.names.indexOf('lowerarm_'+side)];
    const normal=wrist.clone().sub(elbow).normalize();
    const plane=new T.Vector4(normal.x,normal.y,normal.z,-normal.dot(wrist)-.018*scale);
    return {plane,wrist,normal};
  });
  const wrists=wristsInfo.map(({plane})=>plane);
  const offsets=anchors.map((anchor,index)=>anchor.clone().sub(new T.Vector3(...body.anchors[index]).multiplyScalar(scale)));
  let donorSole=Infinity;
  for(let i=1;i<body.positions.length;i+=3) donorSole=Math.min(donorSole,body.positions[i]);
  const feet=['r','l'].map(side=>{
    const foot=body.names.indexOf('foot_'+side),ball=body.names.indexOf('ball_'+side);
    const from=new T.Vector3(...body.anchors[foot]),to=anchors[foot];
    const length=(anchors[ball].z-to.z)/(body.anchors[ball][2]-from.z);
    const rise=(to.y-ground)/(from.y-donorSole);
    return {from,to,length,rise};
  });
  const positions=new Float32Array(body.positions.length);
  const indices=new Uint16Array(body.joints.length);
  const weights=new Float32Array(body.weights.length);
  const rest=new T.Vector3();
  const point=new T.Vector3();
  const fittedFoot=new T.Vector3();
  for(let i=0;i<positions.length/3;i++){
    rest.fromArray(body.positions,i*3);
    point.copy(rest).multiplyScalar(scale);
    for(let k=0;k<4;k++){
      const index=i*4+k;
      const joint=body.joints[index];
      weights[index]=body.weights[index];
      indices[index]=joints[joint];
      point.addScaledVector(offsets[joint],weights[index]);
    }
    const foot=feet[rest.x>0?1:0];
    const footFit=1-T.MathUtils.smoothstep(rest.y,foot.from.y-.013,foot.from.y+.072);
    if(footFit){
      // Retarget the whole foot as a continuous surface. Applying different
      // bind offsets to the heel and the toes tears the sole at the ball.
      fittedFoot.set(
        foot.to.x+(rest.x-foot.from.x)*scale,
        ground+(rest.y-donorSole)*foot.rise,
        foot.to.z+(rest.z-foot.from.z)*foot.length,
      );
      point.lerp(fittedFoot,footFit);
    }
    const torso=1-T.MathUtils.smoothstep(Math.abs(rest.x),.17,.27);
    const shaping=torso*T.MathUtils.smoothstep(rest.y,-.35,.10)*(1-T.MathUtils.smoothstep(rest.y,.39,.57));
    point.x*=1+(profile.width-1)*shaping;
    point.z=.036+(point.z-.036)*(1+(profile.depth-1)*shaping);
    point.toArray(positions,i*3);
  }
  for(const {wrist,normal} of wristsInfo) matchWrist(positions,indices,weights,anatomy.geometry.attributes,wrist,normal,scale);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(positions,3));
  const frame=torsoFrame(skeleton,file,profile);
  shapeTorso([geometry.attributes.position],frame,'lightweight');
  const donorNeck=neckSection(geometry.attributes.position,neckLine);
  const actorNeck=neckSection(anatomy.geometry.attributes.position,neckLine);
  if(donorNeck&&actorNeck){
    for(let i=0;i<positions.length;i+=3){
      const blend=T.MathUtils.smoothstep(positions[i+1],neckLine-.09,neckLine);
      for(const [axis,offset] of [['x',0],['z',2]]){
        const ratio=T.MathUtils.clamp(actorNeck.size[axis]/Math.max(.025,donorNeck.size[axis]),.70,1.30);
        const joined=actorNeck.center[axis]+(positions[i+offset]-donorNeck.center[axis])*ratio;
        positions[i+offset]+=(joined-positions[i+offset])*blend;
      }
    }
  }
  seamWeights(anatomy,positions,indices,weights,neckLine);
  geometry.setAttribute('tailoring',new T.Float32BufferAttribute(body.positions,3));
  geometry.setAttribute('skinIndex',new T.BufferAttribute(indices,4));
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4));
  geometry.setIndex(body.indices);
  geometry.computeVertexNormals();
  const color=sampledSkin(anatomy);
  const materials=new Map(Object.entries(palettes).map(([id,style])=>[id,bodySurface(color,style,neckLine,wrists)]));
  let lining;
  const mesh=new T.SkinnedMesh(geometry,materials.get('underwear'));
  mesh.name='Fitted lightweight wardrobe';
  mesh.bindMode=anatomy.bindMode;
  mesh.bind(skeleton,anatomy.bindMatrix);
  mesh.frustumCulled=false;
  mesh.castShadow=mesh.receiveShadow=true;
  const lightDepth=croppedDepth(neckLine,wrists,false);
  mesh.customDepthMaterial=lightDepth;
  mesh.visible=false;
  anatomy.parent.add(mesh);

  const head=originalMaterial.clone();
  const overlap=neckLine-.016*scale;
  const wristOverlap=wrists.map(plane=>plane.clone().setW(plane.w+.052*scale));
  const headDepth=croppedDepth(overlap,wristOverlap,true);
  const originalDepth=anatomy.customDepthMaterial;
  head.customProgramCacheKey=()=> 'light-clothing-original-'+originalMaterial.customProgramCacheKey();
  head.onBeforeCompile=shader=>{
    originalMaterial.onBeforeCompile(shader);
    applySkinCut(shader,overlap,wristOverlap,true,'#include <color_fragment>');
  };
  geometry.computeBoundingSphere();
  return {
    select(id,liningColor){
      mesh.visible=materials.has(id);
      if(mesh.visible) mesh.material=materials.get(id);
      anatomy.material=mesh.visible?head:originalMaterial;
      anatomy.customDepthMaterial=mesh.visible?headDepth:originalDepth;
      if(liningColor&&!lining){
        lining=new T.SkinnedMesh(geometry,armholeLining());
        lining.name='Skinned armhole lining';
        lining.bindMode=anatomy.bindMode;
        lining.bind(skeleton,anatomy.bindMatrix);
        lining.frustumCulled=false;
        lining.receiveShadow=true;
        anatomy.parent.add(lining);
      }
      if(lining){
        lining.visible=Boolean(liningColor);
        if(lining.visible) lining.material.color.setHex(liningColor);
      }
    },
    dispose(){
      anatomy.material=originalMaterial;
      anatomy.customDepthMaterial=originalDepth;
      mesh.removeFromParent();
      head.dispose();
      headDepth.dispose();
      lightDepth.dispose();
      lining?.material.dispose();
      lining?.removeFromParent();
      geometry.dispose();
      for(const mat of materials.values()) mat.dispose();
    },
  };
}
