const sr=24000;
const frac=x=>x-Math.floor(x);
const r=(i)=>frac(Math.sin(i*127.517+81.37)*43758.5453)*2-1;
const gate=(t,a,b,fade=.13)=>Math.max(0,Math.min(1,(t-a)/fade,(b-t)/fade));
export function ps2Mix(study='montage'){
 const montage=study==='montage',winter=study==='winter',coast=study==='coast',s=winter?34.4:coast?34.1:montage?18.6:12,len=Math.round(s*sr),wav=new ArrayBuffer(44+len*2),v=new DataView(wav);
 const str=(at,a)=>[...a].forEach((c,i)=>v.setUint8(at+i,c.charCodeAt()));
 const set=(at,x)=>v.setUint32(at,x,true),short=(at,x)=>v.setUint16(at,x,true);
 str(0,'RIFF');set(4,36+len*2);str(8,'WAVE');str(12,'fmt ');set(16,16);short(20,1);short(22,1);set(24,sr);set(28,sr*2);short(32,2);short(34,16);str(36,'data');set(40,len*2);
 let lo=0,slow=0;
 const steps=[.41,.95,1.48,2.44,2.98,3.55,10.69,11.22,11.77];
 for(let i=0;i<len;i++){
  const t=i/sr, tau=2*Math.PI, nz=r(i);
  lo=lo*.82+nz*.18;slow=slow*.965+nz*.035;
  const weather=montage?gate(t,0,6.10):0, rail=montage?gate(t,6.10,10.37):0;
  const outside=montage?gate(t,10.37,18.60):gate(t,0,12);
  let y=weather*(.036*(nz-lo)+.15*lo+.029*Math.sin(tau*40*t))+
      rail*(.033*Math.sin(tau*50*t+.27*Math.sin(tau*1.7*t))+.023*Math.sin(tau*99.7*t)+.17*slow+.023*Math.sin(tau*129*t)*Math.pow(Math.max(0,Math.cos(tau*3.04*t)),12))+
      outside*(.134*slow+.012*Math.sin(tau*46*t)+.008*Math.sin(tau*64*t));
  if(montage)for(const a of steps){const d=t-a;if(d>=0&&d<.11)y+=Math.exp(-d*42)*(.052*Math.sin(tau*(75-105*d)*d)+.065*lo)*(1+Math.sin(a*11)*.14);}
  for(const a of montage?[4.43,6.11,10.39,15.02]:[3.02,7.51,10.36]){const d=t-a;if(d>=0&&d<.21)y+=Math.exp(-d*27)*(.032*lo+.018*Math.sin(tau*322*d));}
  if(winter){
   const bridge=(gate(t,0,10.83,.23)+gate(t,26.68,34.40,.30));
   const inside=gate(t,10.72,26.78,.20);
   const train=gate(t,22.8,27.03,.74);
   y=bridge*(.110*slow+.049*lo+.013*Math.sin(tau*38*t+.54*Math.sin(t*.81)))+
     inside*(.105*slow+.026*Math.sin(tau*48*t)+.011*Math.sin(tau*89*t+.31*Math.sin(t*1.8)))+
     train*(.018*Math.sin(tau*129*t+.92*Math.sin(tau*5.2*t))+.024*Math.sin(tau*80*t));
   for(const a of [3.0,3.58,4.16,4.74,5.32,8.43,8.99,9.56,13.63,14.27,14.91,15.55,26.89,27.46,28.03]){
    const e=t-a;if(e>=0&&e<.18)y+=Math.exp(-e*33)*(.069*lo+.027*Math.sin(tau*(80-115*e)*e));
   }
  }
  if(coast){
   const road=gate(t,0,8.22,.23),room=gate(t,8.04,20.40,.22),sea=gate(t,20.27,34.1,.30);
   const slope=t<5.43?1.81:2.13-3.60*gate(t,5.55,8.1,.40);
   y=road*(.016*Math.sin(tau*(55+slope*t)*t)+.015*Math.sin(tau*102*t+.21*Math.sin(t*1.8))+.24*slow+.063*lo)+
     room*(.12*slow+.016*Math.sin(tau*47*t)+.007*Math.sin(tau*94*t))+
     sea*((.178+.084*Math.sin(t*1.8))*slow+.049*lo+.013*Math.sin(tau*32*t));
   for(const a of [12.98,13.35,13.85,17.81,18.45,20.58,21.18,21.77]){
    const e=t-a;if(e>=0&&e<.16)y+=Math.exp(-e*37)*(.037*lo+.026*Math.sin(tau*(a<14?688:125)*e));
   }
  }
  v.setInt16(44+i*2,Math.round(32767*y*gate(t,0,s,.12)),true);
 }
 return wav;
}
