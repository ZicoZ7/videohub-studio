import {builtStudies} from './built.mjs';
import {random} from './draw.mjs';

const cues={
  bedding:[[164,'fabric'],[680,'fabric'],[1048,'fabric'],[1067,'thump'],[1101,'click']],
  thawing:[[48,'stream'],[180,'click'],[710,'stream'],[870,'splash'],[981,'click'],[1041,'thump'],[1125,'click']],
  boards:[[28,'scrape'],[450,'fabric'],[562,'stream'],[1132,'thump'],[1191,'scrape'],[1210,'scrape'],[1257,'scrape'],[1385,'thump'],[1416,'thump']],
  microwave:[[130,'click'],[186,'scrape'],[711,'fabric'],[879,'click'],[1095,'stream'],[1191,'thump'],[1218,'click']],
  highway:[[28,'wind'],[339,'wind'],[454,'wind'],[535,'wind'],[746,'wind'],[792,'wind'],[1095,'wind']],
  potatoes:[[29,'click'],[142,'scrape'],[517,'click'],[978,'thump'],[1090,'click'],[1173,'thump']],
};
const lengths={fabric:.32,thump:.20,click:.12,stream:.72,splash:.36,scrape:.23,wind:2.35};

export function builtStudyMix(id){
  const {durationInFrames,fps}=builtStudies[id], rate=24000;
  const count=durationInFrames*rate/fps;
  const out=new Uint8Array(44+count*2), wav=new DataView(out.buffer), samples=new Float32Array(count);
  for(const [at,label] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']]){
    out.set(Array.from(label,char=>char.charCodeAt(0)),at);
  }
  for(const [at,value] of [[4,out.length-8],[16,16],[24,rate],[28,rate*2],[40,count*2]])wav.setUint32(at,value,true);
  for(const [at,value] of [[20,1],[22,1],[32,2],[34,16]])wav.setUint16(at,value,true);
  for(const [frame,kind] of cues[id]){
    const start=frame*rate/fps, span=lengths[kind], rand=random(frame+855);
    let low=0;
    for(let i=0; i<span*rate&&start+i<count; i++){
      const t=i/rate,n=rand()*2-1,soft=Math.sin(Math.PI*t/span)**1.6;
      low=.947*low+.053*n;
      const sin=hz=>Math.sin(2*Math.PI*hz*t);
      let v;
      if(kind==='wind')v=(low*.13+sin(68)*.012)*soft;
      else if(kind==='fabric')v=(n*.11+low*.10)*soft;
      else if(kind==='stream')v=(n*.09-low*.05+sin(438)*.012)*soft;
      else if(kind==='splash')v=(n*.09+sin(635-100*t)*.065)*Math.exp(-15*t);
      else if(kind==='scrape')v=(n*.09+sin(115)*.024)*soft;
      else if(kind==='click')v=(n*.082+sin(515)*.053)*Math.exp(-45*t);
      else v=(low*.075+sin(119)*.10)*Math.exp(-29*t);
      samples[start+i]+=v*Math.min(1,t*600,(span-t)*150);
    }
  }
  for(let i=0;i<count;i++)wav.setInt16(44+i*2,Math.round(samples[i]*32767),true);
  return out;
}
