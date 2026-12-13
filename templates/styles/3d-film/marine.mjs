import * as T from 'three';
import {material,mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const hide=texturedMaterial(0x171f24,'rubber',{roughness:.34,bumpScale:.005});
const eye=material(0x080a0c,{roughness:.19});
const eyeGlint=material(0x87b9c3,{roughness:.26});
const bodySections=[
  [-3.36,-.04,.105,.130],[-2.9,-.015,.16,.199],[-2.39,.02,.309,.35],
  [-1.87,.044,.43,.51],[-1.19,.079,.604,.68],[-.45,.095,.76,.803],
  [.21,.105,.81,.865],[.91,.044,.76,.818],[1.52,-.076,.60,.698],
  [2.02,-.141,.45,.565],[2.36,-.152,.32,.405],[2.57,-.153,.12,.189],[2.65,-.151,0,0],
];
function bodyGeometry(){
  const positions=[],uvs=[],indices=[];
  const radial=64,rows=78;
  for(let i=0;i<=rows;i++){
    const fractional=i/rows*(bodySections.length-1);
    const k=Math.min(bodySections.length-2,Math.floor(fractional));
    const t=fractional-k;
    const section=bodySections[k].map((value,j)=>{
      const next=bodySections[k+1][j];
      const before=bodySections[Math.max(k-1,0)][j];
      const after=bodySections[Math.min(k+2,bodySections.length-1)][j];
      const a=.5*(next-before),b=.5*(after-value);
      return value+t*(a+t*(3*(next-value)-2*a-b+t*(2*(value-next)+a+b)));
    });
    const [x,center,height,width]=section;
    for(let r=0;r<=radial;r++){
      const a=r/radial*2*Math.PI;
      positions.push(x,center+height*Math.sin(a),width*Math.cos(a));
      uvs.push(i/rows,r/radial);
      if(i===rows||r===radial)continue;
      const first=i*(radial+1)+r;
      const next=first+radial+1;
      indices.push(first,next,first+1,first+1,next,next+1);
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
const body=bodyGeometry();
function markings(time){
  const surface=hide.clone();
  surface.customProgramCacheKey=()=> 'built-orca-markings';
  surface.onBeforeCompile=shader=>{
    shader.uniforms.swimTime=time;
    shader.vertexShader='uniform float swimTime; varying vec3 vOrca;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vOrca=position;
        transformed.y+=smoothstep(1.1,3.36,-position.x)*.22*sin(swimTime*2.9);
      `);
    shader.fragmentShader='varying vec3 vOrca;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 p=vOrca;
        float side=smoothstep(.31,.50,abs(p.z));
        float eyePatch=length(vec2((p.x-1.38)/.47,(p.y-.14-(p.x-1.38)*.07)/.17));
        float belly=1.0-smoothstep(-.42,-.39,p.y+.09*sin(p.x*1.44));
        float eyeMarking=(1.0-smoothstep(.90,1.0,eyePatch))*side;
        float chin=(1.0-smoothstep(-.25,-.20,p.y))*smoothstep(1.85,2.55,p.x);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.78),max(max(eyeMarking,belly),chin));
      `);
  };
  return surface;
}
function fin(g,outline,x,y,z,angle=0){
  const shape=new T.Shape();
  shape.moveTo(...outline[0]);
  for(const curve of outline.slice(1))shape.bezierCurveTo(...curve);
  shape.closePath();
  const geometry=new T.ExtrudeGeometry(shape,{depth:.07,bevelEnabled:true,bevelSize:.055,bevelThickness:.042,bevelSegments:3,curveSegments:14});
  const blade=mesh(g,geometry,hide,x,y,z,1,1,1);
  blade.rotation.x=angle;
  return blade;
}
export function stageOrca(group,{position=[0,0,0],yaw=0,length=7.16}={}){
  const anchor=new T.Group(),model=new T.Group(),tail=new T.Group();
  const time={value:0};
  const skin=mesh(model,body,markings(time),0,0,0,1,1,1);
  skin.material.side=T.DoubleSide;
  fin(model,[[.46,0],[.11,.35,-.23,1.09,-.70,1.25],[-.59,.91,-.67,.36,-1.01,0]],-.35,.67,-.027);
  for(const side of [-1,1]){
    fin(model,[[.37,.13],[.12,-.11,-.30,-.83,-.77,-.81],[-1.03,-.67,-.60,-.16,-.46,.04]],.62,-.29,side*.50,-side*.92);
    mesh(model,'sphere',eye,1.934,.018,side*.554,.061,.032,.018);
    mesh(model,'sphere',eyeGlint,1.952,.028,side*.569,.012,.009,.004);
  }
  tail.position.set(-3.17,-.05,0);
  for(const side of [-1,1]){
    const fluke=fin(tail,[[.22,0],[.08,.37,-.16,.98,-.61,1.23],[-.76,.90,-.70,.35,-.88,0]],0,0,-.031,side*Math.PI/2);
    fluke.rotation.z=side*.06;
  }
  model.add(tail);
  const bounds=new T.Box3().setFromObject(model,true);
  const factor=length/(bounds.max.x-bounds.min.x);
  model.scale.setScalar(factor);
  model.position.set(-(bounds.min.x+bounds.max.x)*.5*factor,-bounds.min.y*factor,0);
  anchor.position.fromArray(position);
  anchor.rotation.y=yaw;
  anchor.add(model);
  group.add(anchor);
  return seconds=>{
    time.value=seconds;
    tail.position.y=-.05+.196*Math.sin(seconds*2.9);
    tail.rotation.z=.155*Math.sin(seconds*2.9-.42);
    anchor.position.y=position[1]+.046*Math.sin(seconds*2);
    anchor.rotation.y=yaw+.085*Math.sin(seconds*.98);
    anchor.rotation.z=.023*Math.sin(seconds*2.9);
  };
}
