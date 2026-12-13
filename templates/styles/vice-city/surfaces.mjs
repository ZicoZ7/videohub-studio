import * as THREE from 'three';

function random(seed) {
  return () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 0x100000000);
}

// Neutral painted textures preserve the set's palette under each lighting preset.
export function createSurfaces() {
  const maps=new Map();
  return {
    get(kind) {
      if(maps.has(kind)) return maps.get(kind);
      const canvas=document.createElement('canvas');
      const n=256;
      canvas.width=canvas.height=n;
      const ctx=canvas.getContext('2d');
      const pick=random(7819+kind.length*169);
      ctx.fillStyle='#f7f7f7'; ctx.fillRect(0,0,n,n);
      const grit={stucco:0.07,concrete:0.12,terrazzo:0.18,wood:0.09,asphalt:0.23,metal:0.035,vinyl:0.035,glass:0.045,water:0.06}[kind] ?? 0.03;
      for(let i=0;i<2200;i++){
        const x=pick()*n,y=pick()*n;
        ctx.fillStyle='rgba('+(i%5===0?'255,255,255':'61,53,66')+','+(grit*(.30+pick()*.70))+')';
        const size=kind==='terrazzo'?0.8+pick()*2.6:0.5+pick()*1.9;
        ctx.fillRect(x,y,size,size*(.55+pick()*.55));
      }
      if(kind==='wood'||kind==='metal'||kind==='water'){
        const count=kind==='wood'?37:27;
        for(let i=0;i<count;i++){
          const y=pick()*n;
          ctx.lineWidth=.4+pick()*1.25;
          ctx.strokeStyle='rgba(67,58,69,'+(.025+pick()*(kind==='wood'?.18:.08))+')';
          ctx.beginPath();ctx.moveTo(-2,y);
          const wave=kind==='wood'?3.5:kind==='water'?6:0.23;
          ctx.bezierCurveTo(65,y+wave,180,y-wave,258,y);
          ctx.stroke();
        }
        if(kind==='wood'){
          ctx.strokeStyle='rgba(52,41,53,.15)';ctx.lineWidth=.9;
          for(const size of [3,6,10]){
            ctx.beginPath();ctx.ellipse(111,107,size*2.7,size,0,0,Math.PI*2);ctx.stroke();
          }
        }
      }
      if(kind==='glass'||kind==='vinyl'){
        const sheen=ctx.createLinearGradient(0,n,n,0);
        for(const [at,alpha] of [[0,0],[.34,0],[.45,.21],[.55,.01],[.57,.14],[.69,0],[1,0]]) sheen.addColorStop(at,'rgba(125,137,157,'+alpha+')');
        ctx.fillStyle=sheen;ctx.fillRect(0,0,n,n);
      }
      const map=new THREE.CanvasTexture(canvas);
      map.colorSpace=THREE.SRGBColorSpace;
      map.wrapS=map.wrapT=THREE.RepeatWrapping;
      map.anisotropy=4;
      maps.set(kind,map);
      return map;
    },
    dispose(){for(const map of maps.values()) map.dispose();},
  };
}

export function tileGeometry(geometry,kind) {
  if(geometry.type!=='BoxGeometry') return;
  const p=geometry.attributes.position,n=geometry.attributes.normal,uv=geometry.attributes.uv;
  if(kind==='glass'||kind==='vinyl') return;
  for(let i=0;i<p.count;i++){
    const top=Math.abs(n.getY(i))>.5, side=Math.abs(n.getX(i))>.5;
    const a=side?p.getZ(i):p.getX(i);
    const b=top?p.getZ(i):p.getY(i);
    uv.setXY(i,a*(kind==='wood'?.48:.75)+.5,b*(kind==='wood'?1.65:.75)+.5);
  }
}

