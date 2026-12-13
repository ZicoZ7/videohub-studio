import {glassEditDemo,glassEditWorkflow} from './timing.mjs';

export const launchCues=[
  [0,'air',.64],[.27,'glass',.68],[.80,'air',.48],[1.92,'pop',.66],[2.70,'rise',.62],[3.03,'hit',.85],
  [3.29,'pop',.38],[3.46,'pop',.35],[4.70,'air',.59],[4.9,'hit',.46],[5.22,'click',.54],[5.78,'pop',.46],
  [6.67,'air',.48],[7.17,'glass',.86],[7.56,'hit',.61],[8.40,'air',.54],[8.62,'glass',.86],
  [9.1,'pop',.39],[9.45,'click',.49],[10.35,'air',.65],[10.43,'hit',.66],[11.01,'glass',.47],
  [12.18,'air',.7],[12.27,'type',.55],[12.42,'type',.52],[12.55,'type',.43],[12.68,'type',.50],
  [12.82,'type',.45],[13.12,'click',.62],[13.47,'rise',.57],[15.24,'air',.68],[15.34,'pop',.70],
  [16.86,'click',.68],[17,'air',.44],[18.30,'click',.68],[18.45,'air',.44],[19.92,'click',.79],
  [20.04,'pop',.46],[21.37,'air',.71],[21.56,'pop',.59],[22.27,'click',.83],[22.41,'glass',.72],
  [23.6,'air',.74],[23.67,'hit',.67],[24.80,'rise',.45],[25.15,'pop',.47],[26.11,'air',.61],
  [26.50,'click',.50],[26.83,'click',.57],[27.21,'click',.48],[27.51,'click',.47],[27.90,'click',.54],
  [28.5,'pop',.55],[29.04,'click',.69],[29.63,'glass',.62],[30.91,'type',.62],[31.67,'air',.73],
  [32.39,'pop',.61],[33.20,'pop',.58],[33.95,'pop',.56],[34.75,'pop',.53],[35.18,'air',.67],
  [35.23,'hit',.68],[37.64,'air',.63],[37.77,'type',.57],[38.40,'pop',.59],[39.48,'rise',.66],
  [39.82,'hit',.77],[40.13,'click',.59],[40.43,'click',.56],[40.77,'click',.59],[41.17,'air',.57],[41.30,'glass',.76],
];

export const workflowCues=[
  [0,'air',.49],[.28,'glass',.43],[.65,'pop',.54],[1.17,'type',.49],[1.48,'pop',.47],
  [2.16,'air',.75],[2.43,'pop',.55],[2.93,'click',.54],[3.27,'type',.64],[3.77,'glass',.53],
  [4.58,'air',.74],[4.87,'hit',.53],[5.03,'pop',.62],[5.14,'type',.54],[5.25,'type',.54],[5.42,'type',.49],
  [5.68,'type',.51],[5.91,'type',.54],[6.30,'click',.84],[6.62,'glass',.63],[6.92,'pop',.59],
  [8.29,'type',.61],[9.06,'hit',.88],[9.28,'air',.62],[9.9,'click',.44],[10.78,'click',.49],
  [11.14,'type',.52],[11.60,'hit',.67],[12.23,'air',.52],[12.47,'pop',.53],[12.73,'pop',.48],[13,'pop',.50],
  [13.42,'air',.78],[13.55,'glass',.87],[14.0,'pop',.55],[14.45,'type',.48],[15.61,'click',.56],
  [16.04,'pop',.49],[16.34,'pop',.53],[16.63,'pop',.53],[16.90,'pop',.49],[17.21,'glass',.59],
  [17.53,'hit',.93],[18.14,'rise',.48],[18.62,'type',.67],[18.89,'type',.65],[19.19,'type',.66],[19.36,'type',.58],
  [19.67,'type',.64],[20.12,'pop',.50],[20.88,'click',.65],[21.29,'pop',.61],[21.97,'click',.60],
  [22.57,'glass',.59],[23.72,'air',.68],[24.02,'type',.65],[24.88,'click',.54],[25.48,'pop',.63],
  [26.31,'click',.59],[26.98,'pop',.65],[27.69,'type',.51],[28.28,'air',.76],[28.49,'glass',.80],
  [29.44,'air',.54],[30.08,'click',.63],[30.87,'pop',.70],[31.64,'pop',.70],[32.44,'glass',.59],
  [33.58,'air',.68],[34.06,'hit',.63],[34.53,'pop',.57],[35.63,'air',.63],[35.76,'hit',.71],
  [37.87,'type',.64],[38.39,'click',.63],[40.21,'air',.55],[40.37,'glass',.62],
];

const rate=48000;
const tau=2*Math.PI;
const duration={air:.58,rise:.66,hit:.34,glass:.53,click:.065,type:.072,pop:.19};

function randomSource(seed){
  return ()=>{
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/2147483648-1;
  };
}

export function glassEditMix(study='launch') {
  const workflow=study==='workflow';
  const config=workflow?glassEditWorkflow:glassEditDemo;
  const seconds=config.durationInFrames/config.fps;
  const length=Math.ceil(seconds*rate);
  const L=new Float32Array(length),R=new Float32Array(length);

  const beat=60/(workflow?115:122);
  const random=randomSource(450);
  let noiseLP=0;
  // Original pulse bed. The low pulse leaves space for a higher click layer.
  for(let i=0;i<length;i++){
    const t=i/rate, k=Math.floor(t/beat), b=t%beat, sub=t%(beat/2);
    const volume=Math.min(1,t/.15,Math.max(0,(seconds-t)/1.55));
    const freq=(workflow?[48.999,48.999,55,41.2]:[55,55,65.406,43.65])[Math.floor(k/8)%4];
    const shape=Math.exp(-b*24)*Math.min(1,b*178);
    const pulse=.092*shape*Math.sin(tau*(53*b+1.73*(1-Math.exp(-b*49))));
    const bass=.057*Math.sin(tau*freq*b)*Math.exp(-b*10)*Math.min(1,b*145);
    const hat=(random()*.021)*Math.exp(-sub*77)*Math.min(1,sub*260);
    const flutter=Math.sin(tau*freq*6*t)*.012*Math.exp(-sub*18)*Math.min(1,sub*132);
    noiseLP=noiseLP*.987+random()*.013;
    const pad=.017*Math.sin(tau*freq*3*t)+.011*Math.cos(tau*freq*4.005*t)+noiseLP*.026;
    const sectionGain=k%16<8?1.55:1.78;
    const mono=(pad+bass+pulse)*volume*sectionGain;
    L[i]=mono+(hat+flutter)*volume*.9;
    R[i]=mono+(hat-flutter)*volume*.9;
  }

  const cues=workflow?workflowCues:launchCues;
  for(const [index,[at,kind,level]] of cues.entries()){
    const start=Math.round(at*rate), seconds=duration[kind], end=Math.min(length,start+Math.round(seconds*rate));
    const random=randomSource(573+index*14);
    let lo=0, hi=0;
    const pan=.29*Math.sin(index*2.39);
    for(let i=start;i<end;i++){
      const t=(i-start)/rate,u=t/seconds;
      const n=random();
      lo=lo*.91+n*.09;hi=hi*.63+n*.37;
      const a=Math.min(1,t*800);
      let v;
      if(kind==='air'||kind==='rise'){
        const envelope=Math.sin(u*Math.PI)**1.5;
        const chirp=Math.sin(tau*(210*t+(kind==='rise'?1400:-90)*t*t));
        v=((hi-lo)*.63+chirp*.075)*envelope;
      } else if(kind==='hit'){
        const phase=tau*(47*t+1.65*(1-Math.exp(-t*72)));
        v=(Math.sin(phase)*Math.exp(-t*14)*.64+n*Math.exp(-t*93)*.16)*a;
      } else if(kind==='glass'){
        v=(Math.sin(tau*511*t)*.21+Math.cos(tau*1318*t)*.20+
          Math.sin(tau*1937*t)*.10+Math.sin(tau*3160*t)*.11*Math.exp(-t*17))*Math.exp(-t*10)*a;
      } else if(kind==='pop'){
        v=(Math.sin(tau*(135*t+2.9*(1-Math.exp(-25*t))))*.41+n*Math.exp(-t*83)*.10)*Math.exp(-t*24)*a;
      } else {
        const tone=kind==='click'?1655:490+73*(index%7);
        v=(Math.sin(tau*tone*t)*.24+(n-lo)*.27)*Math.exp(-(kind==='type'?100:148)*t)*a;
      }
      const fade=Math.min(1,(1-u)*33);
      L[i]+=v*level*fade*(.78-pan);
      R[i]+=v*level*fade*(.78+pan);
    }
  }

  const wav=new Uint8Array(44+length*4),view=new DataView(wav.buffer);
  const write=(at,string)=>{for(let i=0;i<string.length;i++)wav[at+i]=string.charCodeAt(i);};
  write(0,'RIFF');view.setUint32(4,wav.length-8,true);write(8,'WAVEfmt ');view.setUint32(16,16,true);
  view.setUint16(20,1,true);view.setUint16(22,2,true);view.setUint32(24,rate,true);view.setUint32(28,rate*4,true);
  view.setUint16(32,4,true);view.setUint16(34,16,true);write(36,'data');view.setUint32(40,length*4,true);
  for(let i=0;i<length;i++){
    view.setInt16(44+i*4,Math.round(27600*Math.tanh(L[i]*2.76)),true);
    view.setInt16(46+i*4,Math.round(27600*Math.tanh(R[i]*2.76)),true);
  }
  return wav;
}
