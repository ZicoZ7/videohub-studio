// Original generated Foley; no recorded material or external audio is used.
export function paperSystemsMix() {
  const rate=24000, samples=rate*60, output=new Uint8Array(44+samples*2), wav=new DataView(output.buffer);
  for(const [i,s] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']]) for(let n=0;n<s.length;n++) output[i+n]=s.charCodeAt(n);
  for(const [i,n] of [[4,output.length-8],[16,16],[24,rate],[28,rate*2],[40,samples*2]]) wav.setUint32(i,n,true);
  for(const [i,n] of [[20,1],[22,1],[32,2],[34,16]]) wav.setUint16(i,n,true);
  for (const [i,time] of [0.24,3.4,7.86,9.3,12.22,16.18,18.01,20.44,25.4,30.14,32.1,36.45,40.47,45.3,48.5,50.28,53.3,55.18,57.7].entries()) {
    let seed=7127+i*997;
    for(let n=0; n<rate*.14; n++){
      const p=Math.round(time*rate)+n, t=n/rate, a=Math.min(1,n/20)*Math.exp(-34*t);
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const click=((seed/4294967296-.5)*.035+Math.sin(2*Math.PI*(i%3===0?460:720)*t)*.032)*a;
      wav.setInt16(44+p*2,Math.round(click*32767),true);
    }
  }
  return output;
}
