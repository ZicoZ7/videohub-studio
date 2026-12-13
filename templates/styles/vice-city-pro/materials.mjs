import * as T from 'three';

const TAU=Math.PI*2;
const mod=(x,n)=>(x%n+n)%n;
const clamp=x=>Math.min(1,Math.max(0,x));
const hash=(i,j,s)=>{let n=Math.imul(i+37,374761393)+Math.imul(j+59,668265263)+Math.imul(s,1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;};
const fade=x=>x*x*(3-2*x);
const mix=(a,b,t)=>a+(b-a)*t;
function noise(x,y,n,m,seed){
  const ix=Math.floor(x),iy=Math.floor(y),fx=fade(x-ix),fy=fade(y-iy);
  const h=(dx,dy)=>hash(mod(ix+dx,n),mod(iy+dy,m),seed);
  return mix(mix(h(0,0),h(1,0),fx),mix(h(0,1),h(1,1),fx),fy);
}
const papers={stucco:[.94,.048,.86],concrete:[.91,.042,.79],terrazzo:[.96,.016,.55],
  wood:[.89,.048,.64],asphalt:[.83,.039,.88],metal:[.96,.008,.39],vinyl:[.94,.009,.57],
  glass:[.99,.0,.19],water:[.94,.017,.29],paint:[.967,.018,.66],paper:[.97,.004,.92],
  fabric:[.92,.011,.84],rubber:[.91,.012,.83],terra:[.92,.035,.72],enamel:[.97,.009,.36]};
function texel(kind,u,v,i,j){
  const fine=hash(i,j,19)-.5;
  const patch=noise(u*5,v*7,5,7,1)-.5;
  const coarse=noise(u*19,v*23,19,23,6)-.5;
  const sand=noise(u*92,v*92,92,92,9)-.5;
  let h=.5, shade=0;
  if(kind==='wood'){
    const warp=noise(u*3,v*8,3,8,25)-.5;
    const edge=Math.sin((24*v+warp*2.8+.22*Math.sin(u*TAU))*TAU);
    const streak=noise(u*6,v*69,6,69,8)-.5;
    const knotX=Math.sin((u-.34)*Math.PI)/.32,knotY=Math.sin((v-.53)*Math.PI)/.113;
    const r=Math.hypot(knotX,knotY);
    const knot=r<1.6?Math.cos(r*21)*Math.exp(-r*r*2.8)*.12:0;
    h+=edge*.10+streak*.40+knot+fine*.025;
    shade=streak*.28-.086*Math.pow(.5+edge*.5,6)+knot*.74+patch*.15;
  }else if(kind==='terrazzo'||kind==='asphalt'||kind==='stucco'||kind==='concrete'||kind==='terra'){
    let d=2,k=0;
    const grains=kind==='terrazzo'?23:kind==='asphalt'?59:kind==='stucco'?43:48;
    const ax=u*grains,ay=v*grains,ix=Math.floor(ax),iy=Math.floor(ay);
    if(kind==='terrazzo'||kind==='asphalt'){
      for(let oy=-1;oy<2;oy++)for(let ox=-1;ox<2;ox++){
        const cx=ix+ox,cy=iy+oy,p=mod(cx,grains),q=mod(cy,grains);
        const rx=ax-cx-hash(p,q,6),ry=ay-cy-hash(p,q,8);
        const dist=Math.max(Math.abs(rx+ry*.32),Math.abs(ry-rx*.45))+.16*Math.abs(rx);
        if(dist<d){d=dist;k=hash(p,q,11);}
      }
    }
    const chip=kind==='terrazzo'?clamp((.29-d)*12):kind==='asphalt'?clamp((.38-d)*7):0;
    const pores=Math.pow(clamp(.5+sand),4);
    h+=fine*.11+sand*.16+coarse*.21-pores*.34+chip*.12;
    shade=patch*.071+coarse*.065+fine*.040-pores*.15-chip*(k>.72?-.035:.055+k*.24);
  }else if(kind==='metal'||kind==='enamel'){
    const brush=noise(u*13,v*139,13,139,9)-.5;
    const abrasion=patch<-.14?Math.pow(Math.max(0,brush+.3),3)*.1:0;
    h+=.075*brush+.04*coarse;
    shade=brush*.09-abrasion+(kind==='metal'?.075:.045)*patch;
  }else if(kind==='fabric'||kind==='rubber'){
    const cross=Math.cos(v*146*TAU)*Math.cos(u*140*TAU+Math.cos(v*146*TAU)*.25);
    h+=cross*.16+fine*.055+coarse*.05;
    shade=cross*.035+patch*.08+sand*.029;
  }else if(kind==='water'){
    const ripples=Math.sin((v*14+noise(u*3,v*6,3,6,10)*.98)*TAU);
    h+=ripples*.112+coarse*.035;
    shade=ripples*.027+patch*.042;
  }else if(kind==='glass'){
    shade=.032*Math.sin((u*.68+v*.25)*TAU)+.016*patch;
  }else{
    h+=sand*.068+coarse*.121+fine*.035;
    shade=patch*.075+sand*.027+fine*.029;
  }
  return [shade,h];
}
function image(n){
  const canvas=Object.assign(document.createElement('canvas'),{width:n,height:n});
  const ctx=canvas.getContext('2d');
  return {canvas,ctx,data:ctx.createImageData(n,n)};
}
export function createProSurfaces(){
  const atlas=new Map();
  function getFinish(kind){
    if(!Object.hasOwn(papers,kind)) kind='paint';
    if(atlas.has(kind)) return atlas.get(kind);
    const n=512, [tone,scale,roughness]=papers[kind], albedo=image(n), relief=image(n);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const [shade,h]=texel(kind,i/n,j/n,i,j),p=(j*n+i)*4;
      const hue=kind==='terrazzo'?Math.min(0,shade)*.095:0;
      albedo.data.data.set([255*clamp(tone+shade+hue),255*clamp(tone+shade),255*clamp(tone+shade-hue),255],p);
      const value=255*clamp(h);
      relief.data.data.set([value,value,value,255],p);
    }
    const texture=(item,colorSpace)=>{
      item.ctx.putImageData(item.data,0,0);
      const map=new T.CanvasTexture(item.canvas);
      map.name='Vice City Pro '+kind;map.wrapS=map.wrapT=T.RepeatWrapping;
      map.colorSpace=colorSpace;map.anisotropy=8;
      return map;
    };
    const value={map:texture(albedo,T.SRGBColorSpace),bump:scale?texture(relief,T.NoColorSpace):null,scale,roughness,kind};
    atlas.set(kind,value);return value;
  }
  return {
    get:kind=>getFinish(kind).map,getFinish,
    dispose(){for(const {map,bump} of atlas.values()){map.dispose();bump?.dispose();}}
  };
}

// Geometry-based repeat scale keeps texture density stable between a set and a prop insert.
export function tileSurface(geometry,kind){
  if(!geometry.attributes.uv||!['BoxGeometry','RoundedBoxGeometry'].includes(geometry.type)) return;
  const p=geometry.attributes.position,n=geometry.attributes.normal,uv=geometry.attributes.uv;
  const scales={wood:[.56,2.22],terrazzo:[1.66,1.66],stucco:[1.09,1.09],metal:[1.8,3],
    paper:[2.4,2.4],fabric:[2.4,2.4],paint:[1.28,1.28],asphalt:[2.7,2.7],water:[.48,.48]};
  if(kind==='glass')return;
  const [a,b]=scales[kind]??[1.28,1.28];
  for(let i=0;i<p.count;i++){
    const top=Math.abs(n.getY(i))>=Math.max(Math.abs(n.getX(i)),Math.abs(n.getZ(i)));
    const side=!top&&Math.abs(n.getX(i))>Math.abs(n.getZ(i));
    uv.setXY(i,(side?p.getZ(i):p.getX(i))*a+.45,(top?p.getZ(i):p.getY(i))*b+.65);
  }
  uv.needsUpdate=true;
}
export function attachFinish(material,surfaces,kind,wet=false){
  const finish=surfaces.getFinish(kind);
  material.map=finish.map;
  material.bumpMap=finish.bump;
  material.bumpScale=finish.scale;
  material.roughness=wet&&['asphalt','concrete','wood','terrazzo'].includes(kind)?Math.min(.45,finish.roughness):finish.roughness;
  material.metalness=kind==='metal'?.42:kind==='enamel'?.16:kind==='water'?.18:kind==='glass'?.12:material.metalness;
  material.userData.sharedSurface=true;
  material.needsUpdate=true;
}

export function refineFixtures(root,surfaces,{wet=false,props=false}={}){
  const tinted=new Map();
  root.traverse(mesh=>{
    const m=mesh.material,g=mesh.geometry;
    if(!mesh.isMesh||!m?.isMeshStandardMaterial||m.transparent||m.userData.proFinish||m.emissiveIntensity&&m.emissive.getHex()!==0) return;
    const known=m.map?.name?.replace('Vice City Pro ','');
    if(m.map&&!known) return;
    const d=g.parameters??{};
    const kind=known??(d.width>6&&d.height<.3?'concrete':d.width>=4&&d.height>1&&d.depth>.15?'stucco':
      g.type==='CylinderGeometry'?'enamel':'paint');
    if(!tinted.has(m.uuid+'|'+kind)){
      const next=m.clone();
      attachFinish(next,surfaces,kind,wet);
      if(m.userData.sharedSurface) m.dispose();
      else if(!m.map) m.dispose();
      tinted.set(m.uuid+'|'+kind,next);
    }
    mesh.material=tinted.get(m.uuid+'|'+kind);
    if(props&&g.type==='BoxGeometry'&&g.index&&d.width>.07&&d.height>.05&&d.depth>.06) mesh.userData.bevelCandidate=true;
    tileSurface(g,kind);
  });
}

