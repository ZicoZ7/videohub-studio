export const filmProShots=[
 {name:'A visitor crosses the conference room',set:'conferenceRoom',look:'day',camera:'establish',from:[1.7,1.53,5.55],to:[1.38,1.48,5.10],frames:108,actor:'Business_Male_02',action:'stroll',position:[-.95,0,1.15],facing:1.55,rootMotion:false,speed:.44,expression:'calm'},
 {name:'Two colleagues pause for a word',set:'conferenceRoom',look:'day',camera:'track',from:[.49,1.59,3.55],to:[.34,1.55,3.24],aim:[.03,1.27,0],frames:114,focus:true,actors:[
  {actor:'Business_Female_01',action:'talk',position:[-.52,0,1.39],facing:.90,rootMotion:false,expression:'attentive'},
  {actor:'Business_Male_02',action:'listen',position:[.72,0,1.18],facing:-.86,rootMotion:false,expression:'calm'}
 ]},
 {name:'Listening at the window',set:'conferenceRoom',look:'golden',camera:'reaction',from:[.54,1.69,1.62],to:[.40,1.67,1.46],aim:[0,1.52,0],frames:104,focus:true,actor:'Business_Male_02',action:'listen',position:[.72,0,1.18],facing:-.12,rootMotion:false,expression:'concerned'},
 {name:'A wave across the workshop',set:'workshop',look:'overcast',camera:'track',from:[1.25,1.48,3.22],to:[.74,1.55,3.06],aim:[0,1.24,0],frames:124,actor:'Sports_Male_04',action:'wave',position:[0,0,.61],facing:.09,rootMotion:false,expression:'pleased'},
 {name:'One more look before leaving',set:'workshop',look:'day',camera:'portrait',aim:[0,1.48,0],frames:90,focus:true,actor:'Male_Adult_09',action:'idle_look_around',position:[0,0,.61],facing:.09,rootMotion:false,expression:'calm'},
];
export const filmProSettings={study:'cast',width:960,height:540,fps:30,durationInFrames:filmProShots.reduce((n,s)=>n+s.frames,0),shots:filmProShots};
export function filmProSilence(){
 const samples=filmProSettings.durationInFrames*800,out=new Uint8Array(44+samples*2),v=new DataView(out.buffer);
 const s=(i,a)=>{for(const c of a)out[i++]=c.charCodeAt(0);};
 s(0,'RIFF');v.setUint32(4,out.length-8,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,24000,true);v.setUint32(28,48000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,samples*2,true);
 return out;
}

