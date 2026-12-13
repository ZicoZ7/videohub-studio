import * as T from 'three';

const sampler=new T.MeshBasicMaterial({side:T.DoubleSide});
const layouts={
  coat:[
    {x:0,y:.52,w:.017,h:.83,color:0x26373c},
    {x:0,y:.78,w:.016,h:.044,color:0x808782},
    {x:-.095,y:.27,w:.079,h:.021,color:0x26373c},
    {x:.095,y:.27,w:.079,h:.021,color:0x26373c},
  ],
  apron:[
    {x:0,y:.43,w:.255,h:.74,color:0x593f31,taper:.63},
    {x:0,y:.26,w:.156,h:.19,color:0x684b3a,lift:.009},
    {x:0,y:.34,w:.157,h:.018,color:0x896b51,lift:.011},
  ],
  patrol:[
    {x:-.084,y:.54,w:.081,h:.135,color:0x222d37},
    {x:.084,y:.54,w:.081,h:.135,color:0x222d37},
    {x:-.084,y:.60,w:.088,h:.041,color:0x2a3944,lift:.009},
    {x:.084,y:.60,w:.088,h:.041,color:0x2a3944,lift:.009},
    {x:.084,y:.72,w:.026,h:.080,color:0xa88b54,taper:1.45},
  ],
  kitchen:[.41,.52,.63,.74].flatMap(y=>[-.043,.043].map(x=>({x,y,w:.010,h:.025,color:0x313d3b,lift:.008}))),
  clinic:[
    {x:.085,y:.57,w:.088,h:.13,color:0xd3d4c8},
    {x:-.092,y:.28,w:.092,h:.12,color:0xd3d4c8},
    {x:.092,y:.28,w:.092,h:.12,color:0xd3d4c8},
    {x:.085,y:.63,w:.041,h:.056,color:0x738f91,lift:.010},
  ],
};

function fittedPatch(original,proxy,{x,y,w,h,color,taper=1,lift=.005},hem,collar){
  const {position,skinIndex,skinWeight}=original.geometry.attributes;
  const ray=new T.Raycaster();
  const direction=new T.Vector3(0,0,-1);
  const vertices=[], uv=[], joints=[], weights=[], indices=[];
  const cells=6;
  const height=collar-hem;
  const grid=[];
  for(let row=0;row<=cells;row++){
    for(let col=0;col<=cells;col++){
      const u=col/cells,v=row/cells;
      ray.set(new T.Vector3(x+(u-.5)*w*T.MathUtils.lerp(1,taper,v),hem+(y+h*(v-.5))*height,1),direction);
      const surface=ray.intersectObject(proxy,false)[0];
      if(!surface){grid.push(-1);continue;}
      const face=[surface.face.a,surface.face.b,surface.face.c];
      const points=face.map(id=>new T.Vector3().fromBufferAttribute(position,id));
      const balance=T.Triangle.getBarycoord(surface.point,...points,new T.Vector3());
      const weight=new Map();
      for(const [i,id] of face.entries()){
        for(let k=0;k<4;k++){
          const joint=skinIndex.getComponent(id,k);
          weight.set(joint,(weight.get(joint)??0)+skinWeight.getComponent(id,k)*balance.getComponent(i));
        }
      }
      const influences=[...weight].sort((a,b)=>b[1]-a[1]).slice(0,4);
      const total=influences.reduce((sum,[,value])=>sum+value,0);
      grid.push(vertices.length/3);
      const rolledEdge=Math.min(u,1-u,v,1-v);
      vertices.push(surface.point.x,surface.point.y,surface.point.z+lift*(.55+.45*T.MathUtils.smoothstep(rolledEdge,0,.17)));
      uv.push(u,v);
      for(let k=0;k<4;k++){
        joints.push(influences[k]?.[0]??0);
        weights.push((influences[k]?.[1]??0)/total);
      }
    }
  }
  const add=(...face)=>{if(face.every(index=>index>=0)) indices.push(...face);};
  for(let row=0;row<cells;row++){
    for(let col=0;col<cells;col++){
      const a=row*(cells+1)+col,b=a+cells+1;
      add(grid[a],grid[a+1],grid[b]);
      add(grid[b],grid[a+1],grid[b+1]);
    }
  }
  if(!indices.length) return null;
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
  geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const surface=new T.MeshStandardMaterial({color,roughness:.77,side:T.DoubleSide});
  surface.customProgramCacheKey=()=> 'garment-topstitch';
  surface.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 vSeamUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSeamUV=uv;');
    shader.fragmentShader='varying vec2 vSeamUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 edge=min(vSeamUV,1.0-vSeamUV);
      float seam=smoothstep(.07,.10,min(edge.x,edge.y))*(1.0-smoothstep(.13,.16,min(edge.x,edge.y)));
      float stitch=step(.39,fract(vSeamUV.x*24.0+vSeamUV.y*20.0));
      diffuseColor.rgb*=.85+.15*smoothstep(0.0,.10,min(edge.x,edge.y))+.19*seam*stitch;
    `);
  };
  const detail=new T.SkinnedMesh(geometry,surface);
  detail.name='Skinned garment detail';
  detail.bindMode=original.bindMode;
  detail.bind(original.skeleton,original.bindMatrix);
  detail.frustumCulled=false;
  original.parent.add(detail);
  return detail;
}

export function fittedDetails(original,outfit,neckHeight){
  if(!original||!layouts[outfit]) return [];
  const proxy=new T.Mesh(original.geometry,sampler);
  const hem=Math.max(original.geometry.boundingBox.min.y+.014,neckHeight*.685);
  const collar=Math.min(neckHeight*.96,original.geometry.boundingBox.max.y-.026);
  return layouts[outfit].map(patch=>fittedPatch(original,proxy,patch,hem,collar)).filter(Boolean);
}
