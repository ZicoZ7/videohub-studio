import * as T from 'three';
import {smooth} from './motion.mjs';

// Shared motion rigs carry individual neutral sculpts. Dimensions are in bind
// metres so they stay independent of outfit, expression, and actor height.
const identities={
  ellis:{jaw:.015,cheek:.009,nose:.011,chin:-.010,brow:-.004,skin:0xd9ad91,hair:0x634334,stubble:.83},
  maren:{jaw:.009,cheek:.017,nose:-.003,chin:.010,brow:.004,skin:0xe9c4b2,hair:0xc1bdb5,tuck:.78},
  rivas:{jaw:-.013,cheek:-.005,nose:.013,chin:-.010,brow:-.004,skin:0xe4ba9a,hair:0x756559},
  casey:{jaw:.012,cheek:.008,nose:-.009,chin:.009,brow:.006,skin:0xf9dac4,hair:0xa78a60,frames:0x4f4036},
  remy:{jaw:-.008,cheek:-.013,nose:.008,chin:-.008,brow:.004,skin:0xbb8e71,hair:0x5d4033,tuck:.22},
  chen:{jaw:-.014,cheek:.008,nose:-.009,chin:.008,brow:.007,skin:0xf1d8c1,hair:0x3e4340,frames:0x263537},
  rowan:{jaw:.018,cheek:.009,nose:.009,chin:-.011,brow:.001,skin:0xf3cbb4,hair:0xb87b50},
  avery:{jaw:.017,cheek:.012,nose:-.006,chin:.010,brow:-.004,skin:0xb78364,hair:0x9a8c78,stubble:.54},
  jordan:{jaw:.014,cheek:.012,nose:-.008,chin:.005,brow:-.003,skin:0xb8876a,hair:0x2b201b,stubble:.14},
};
const band=(value,center,range)=>smooth(1-Math.abs(value-center)/range);

function eyeAxis(mesh){
  const p=mesh.geometry.attributes.position;
  const center=new T.Vector3();
  const point=new T.Vector3();
  function vertex(i){
    point.fromBufferAttribute(p,i);
    return mesh.isSkinnedMesh?mesh.applyBoneTransform(i,point):point;
  }
  for(let i=0;i<p.count;i++) center.add(vertex(i));
  center.divideScalar(p.count);
  let xx=0,xz=0,zz=0;
  for(let i=0;i<p.count;i++){
    const {x:px,z:pz}=vertex(i);
    const x=px-center.x, z=pz-center.z;
    xx+=x*x;
    xz+=x*z;
    zz+=z*z;
  }
  return {center,yaw:-.5*Math.atan2(2*xz,xx-zz),size:Math.sqrt((xx+zz)/p.count)};
}

export function straightenTaylor(character) {
  const eyes=character.getObjectByName('eyelashes01');
  const {center,yaw}=eyeAxis(eyes);
  // The authored Taylor figure faces 24° at the torso and nearly a full
  // profile at the head. Her shoes already face forward.
  const torsoYaw=T.MathUtils.degToRad(24);
  const up=new T.Vector3(0,1,0);
  const nape=center.clone().add(new T.Vector3(0,-.104,-.094).applyAxisAngle(up,yaw));
  const point=new T.Vector3(), headPoint=new T.Vector3();
  const owned=[];
  character.traverse(mesh=>{
    if(!mesh.isMesh||!/bob|eyebrow|eyelash|teeth|anatomical|low.?poly|casualsuit/i.test(mesh.name)) return;
    const geometry=mesh.geometry.clone();
    const {position:positions,normal:normals}=geometry.attributes;
    const isSkin=/anatomical/i.test(mesh.name);
    const isGarment=/casualsuit/i.test(mesh.name);
    for(let i=0;i<positions.count;i++){
      point.fromBufferAttribute(positions,i);
      const headWeight=isSkin?T.MathUtils.smoothstep(point.y,center.y-.139,center.y-.066):Number(!isGarment);
      let torsoWeight=T.MathUtils.smoothstep(point.y,.59,1.02);
      if(isSkin&&point.y<1.05){
        torsoWeight=Math.max(torsoWeight,T.MathUtils.smoothstep(Math.abs(point.x),.149,.213));
      }
      if(headWeight) headPoint.copy(point).sub(nape).applyAxisAngle(up,-yaw).add(nape);
      point.applyAxisAngle(up,-torsoYaw*torsoWeight);
      if(headWeight) point.lerp(headPoint,headWeight);
      positions.setXYZ(i,point.x,point.y,point.z);
      if(normals){
        point.fromBufferAttribute(normals,i).applyAxisAngle(up,-T.MathUtils.lerp(torsoYaw*torsoWeight,yaw,headWeight));
        normals.setXYZ(i,point.x,point.y,point.z);
      }
    }
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    mesh.geometry=geometry;
    owned.push(geometry);
  });
  return ()=>owned.forEach(geometry=>geometry.dispose());
}

// The posed source provides only the haircut. Align it by the eye line to the
// neutral skinned rig, then attach it to the head so it follows every action.
function fitHair(character,lashes,source,name,owned){
  const sample=source?.getObjectByName(name);
  const sourceEyes=source?.getObjectByName('eyelashes01');
  const head=character.getObjectByName('head');
  if(!sample||!sourceEyes||!head) return;
  character.updateMatrixWorld(true);
  const before=eyeAxis(sourceEyes);
  const after=eyeAxis(lashes);
  const ratio=after.size/before.size;
  const fit=new T.Matrix4().makeTranslation(...after.center.toArray())
    .multiply(new T.Matrix4().makeRotationY(after.yaw-before.yaw))
    .scale(new T.Vector3(ratio,ratio,ratio))
    .multiply(new T.Matrix4().makeTranslation(...before.center.negate().toArray()));
  const geometry=sample.geometry.clone().applyMatrix4(fit);
  owned.push(geometry);
  const hair=new T.Mesh(geometry,sample.material);
  hair.name='Fitted '+name;
  hair.castShadow=true;
  lashes.parent.add(hair);
  character.updateMatrixWorld(true);
  head.attach(hair);
  character.traverse(item=>{
    if(item.isSkinnedMesh&&/hairline|short01|ponytail/i.test(item.name)) item.visible=false;
  });
}

function glasses(character,eye,color,owned){
  const head=character.getObjectByName('head');
  if(!head) return;
  const root=new T.Group();
  const material=new T.MeshStandardMaterial({color,roughness:.44,metalness:.28});
  owned.push(material);
  const y=(eye.min.y+eye.max.y)/2;
  const z=eye.max.z+.019;
  function wire(points,radius){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const geometry=new T.TubeGeometry(path,24,radius,7);
    owned.push(geometry);
    const frame=new T.Mesh(geometry,material);
    frame.castShadow=true;
    root.add(frame);
  }
  const centers=eye.max.x*.58;
  for(const sign of [-1,1]){
    const x=centers*sign;
    const points=[[-.022,.011],[-.017,.018],[.017,.017],[.023,.010],[.021,-.013],[.014,-.018],[-.015,-.018],[-.021,-.010],[-.022,.011]];
    wire(points.map(([u,v])=>[x+u,y+v,z-Math.abs(x+u)*.13]),.0019);
    wire([[sign*(centers+.021),y+.008,z-.006],[sign*(eye.max.x+.017),y+.009,z-.039],
      [sign*(eye.max.x+.013),y+.009,z-.119],[sign*(eye.max.x+.015),y-.004,z-.148]],.0018);
  }
  wire([[-.010,y+.006,z-.003],[0,y+.010,z+.002],[.010,y+.006,z-.003]],.00185);
  character.add(root);
  character.updateMatrixWorld(true);
  head.attach(root);
}

export function sculptIdentity(character,id,hairSource,hairName){
  const design=identities[id];
  const owned=[];
  if(!design) return ()=>{};
  const lashes=character.getObjectByName('eyelashes01');
  const teeth=character.getObjectByName('teeth_base');
  if(!lashes||!teeth) return ()=>{};
  lashes.geometry.computeBoundingBox();
  teeth.geometry.computeBoundingBox();
  const eye=lashes.geometry.boundingBox;
  const mouth=teeth.geometry.boundingBox;
  const eyeY=(eye.min.y+eye.max.y)/2;
  const lipY=mouth.max.y-.020;
  const faceFront=mouth.max.z-.062;
  character.traverse(mesh=>{
    if(!mesh.isSkinnedMesh) return;
    const skin=/anatomical/i.test(mesh.name);
    const hair=/hairline|short01|ponytail/i.test(mesh.name);
    const brows=/eyebrow/i.test(mesh.name);
    if(skin||hair||brows){
      const mat=mesh.material.clone();
      owned.push(mat);
      if(skin) mat.color.setHex(design.skin);
      else if(hair){
        // A neutral pigment is needed to show grey hair over a dark source map.
        mat.color.setHex(design.hair);
        if(design.tuck>.6){
          mat.onBeforeCompile=shader=>{
            shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment
              .replace('diffuseColor *= sampledDiffuseColor;','diffuseColor *= vec4(mix(sampledDiffuseColor.rgb,vec3(.83),.73),sampledDiffuseColor.a);'));
          };
        }
      }
      mesh.material=mat;
    }
    if(!skin&&!brows&&!(hair&&design.tuck)) return;
    const geometry=mesh.geometry.clone();
    owned.push(geometry);
    const vertices=geometry.attributes.position;
    for(let i=0;i<vertices.count;i++){
      const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i);
      if(hair){
        const tail=mesh.name.toLowerCase().includes('ponytail')?smooth((eyeY+.016-y)/.24):0;
        vertices.setXYZ(i,x*(1-tail*design.tuck*.32),y+tail*design.tuck*.23,z*(1-tail*design.tuck*.43));
        continue;
      }
      const front=smooth((z-faceFront)/.035);
      const jaw=band(y,lipY-.026,.067)*band(Math.abs(x),.057,.046)*front;
      const cheek=band(y,eyeY-.031,.046)*band(Math.abs(x),.053,.052)*front;
      const nose=band(y,eyeY-.030,.047)*band(x,0,.027)*smooth((z-faceFront-.033)/.028);
      const chin=band(y,lipY-.045,.036)*band(x,0,.056)*front;
      const brow=band(y,eyeY+.024,.023)*band(Math.abs(x),.033,.047)*front;
      vertices.setXYZ(i,x+Math.sign(x)*(design.jaw*jaw+design.cheek*cheek),
        y+design.chin*chin+design.brow*brow,z+design.nose*nose+.35*design.cheek*cheek);
    }
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    mesh.geometry=geometry;
    if(skin&&design.stubble){
      mesh.material.onBeforeCompile=shader=>{
        shader.uniforms.stubbleAmount={value:design.stubble};
        shader.uniforms.stubbleOrigin={value:new T.Vector2(lipY,faceFront)};
        shader.vertexShader='varying vec3 vStubble;\n'+shader.vertexShader
          .replace('#include <begin_vertex>','#include <begin_vertex>\nvStubble=position;');
        shader.fragmentShader='uniform vec2 stubbleOrigin; uniform float stubbleAmount; varying vec3 vStubble;\n'+shader.fragmentShader
          .replace('#include <color_fragment>',`#include <color_fragment>
            float jawBand=smoothstep(-.085,-.056,vStubble.y-stubbleOrigin.x)*(1.0-smoothstep(-.019,-.005,vStubble.y-stubbleOrigin.x));
            float front=smoothstep(-.011,.035,vStubble.z-stubbleOrigin.y);
            float grain=fract(sin(dot(floor(vStubble*2630.0),vec3(71.1,193.7,19.6)))*4123.2);
            diffuseColor.rgb*=1.0-jawBand*front*stubbleAmount*(.25+.20*grain);
          `);
      };
      mesh.material.customProgramCacheKey=()=> 'cast-stubble-v1';
    }
  });
  if(design.frames) glasses(character,eye,design.frames,owned);
  if(hairSource) fitHair(character,lashes,hairSource,hairName,owned);
  return ()=>owned.forEach(part=>part.dispose());
}
