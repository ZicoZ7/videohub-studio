import {explainerProStudies} from './timing.mjs';
export function explainerProMix(study='flask'){
  const {settings,cues}=Object.hasOwn(explainerProStudies,study)?explainerProStudies[study]:explainerProStudies.flask;
  const rate=48000,length=Math.ceil(settings.durationInFrames*rate/settings.fps);
  const l=new Float32Array(length),r=new Float32Array(length);
  const dur={room:2,pour:1.83,tap:.24,ratchet:.89,seal:.22,slide:.44,air:.65,soft:.48,ping:.52,tick:.11,zip:1.27,clap:.26};
  cues.forEach(([at,id,level],k)=>{
    let seed=(k+1)*3224561,lo=0,hi=0;
    const start=Math.round(at*rate),d=dur[id],end=Math.min(length,start+Math.round(d*rate));
    for(let i=start;i<end;i++){
      const t=(i-start)/rate,u=t/d;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1;
      lo=lo*.97+n*.03;hi=hi*.71+n*.29;
      const bump=(f,k)=>Math.sin(Math.PI*2*f*t)*Math.exp(-k*t);
      const env=Math.min(1,t*500)*Math.min(1,(1-u)*24);
      let v=0;
      if(id==='pour')v=(.14*(hi-lo)+.045*Math.sin(2*Math.PI*(132*t+12*Math.sin(23*t))))*Math.sin(Math.PI*u)**.45;
      else if(id==='clap'){
        const burst=.36*(hi-lo)+.10*n+.11*bump(316,35)+.045*bump(920,49);
        v=burst*Math.exp(-t*26)*(1+.35*Math.exp(-(((t-.031)/.009)**2)));
      }
      else if(id==='zip'){
        const g=Math.sin(Math.PI*u)**.72,teeth=(.20+.80*Math.pow(.5+.5*Math.cos(2*Math.PI*(32*t+11*t*t)),8));
        v=(.38*(hi-lo)+.05*Math.sin(2*Math.PI*(320*t+190*t*t)))*teeth*g;
      }
      else if(id==='ratchet')v=(.27*(hi-lo)+.028*Math.sin(2*Math.PI*290*t))*Math.exp(-(t%.115)*63)*(1-u);
      else if(id==='room')v=.06*lo*Math.sin(Math.PI*u);
      else if(id==='slide'||id==='air')v=(.25*(hi-lo)+.11*lo)*Math.sin(Math.PI*u)**2;
      else if(id==='ping')v=.12*bump(831,12)+.045*bump(1229,23);
      else if(id==='seal')v=.28*bump(89,24)+.16*hi*Math.exp(-t*60);
      else if(id==='soft')v=.09*bump(205,10)+.12*lo*Math.exp(-t*14);
      else v=.12*bump(id==='tick'?1256:390,32)+.24*(hi-lo)*Math.exp(-t*78);
      const p=.14*Math.sin(k*1.91);l[i]+=env*v*level*(.72-p);r[i]+=env*v*level*(.72+p);
    }
  });
  const b=new Uint8Array(44+length*4),v=new DataView(b.buffer);
  const word=(at,x)=>{for(let i=0;i<x.length;i++)b[at+i]=x.charCodeAt(i);};
  word(0,'RIFF');v.setUint32(4,b.length-8,true);word(8,'WAVEfmt ');v.setUint32(16,16,true);
  v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,rate,true);v.setUint32(28,rate*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);
  word(36,'data');v.setUint32(40,length*4,true);
  for(let i=0;i<length;i++){v.setInt16(44+i*4,Math.round(32000*Math.tanh(l[i])),true);v.setInt16(46+i*4,Math.round(32000*Math.tanh(r[i])),true);}
  return b;
}

