import {mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

const rate=48000;
const TAU=2*Math.PI;
const tone=(hz,t)=>Math.sin(TAU*hz*t);
const decay=(time,speed)=>Math.exp(-Math.max(0,time)*speed);
const body=(time,from)=>Math.max(0,time-from);
const hit=(time,from,speed)=>time>=from?decay(time-from,speed):0;
const hush=(t,duration)=>Math.sin(Math.PI*Math.max(0,Math.min(1,t/duration)))**2;

export const effects = {
  'relay-click':{duration:0.19, sample:(t,n)=>n*hit(t,0.008,155)*0.65+tone(1320,t)*hit(t,0.010,93)*0.26+n*hit(t,0.059,168)*0.35},
  'cassette-click':{duration:0.31, sample:(t,n)=>(0.7*n+tone(610,t)*0.35)*hit(t,0.025,88)+(0.54*n+tone(920,t)*0.25)*hit(t,0.127,99)},
  'fluorescent-hum':{duration:1.8, sample:(t,n)=>hush(t,1.8)*(0.54*tone(120,t)+0.17*tone(240,t)+0.05*tone(360,t)+0.027*n)},
  'dock-creak':{duration:0.91, sample:(t,n)=>hush(t,0.91)*(0.50*Math.sin(TAU*(198*t-116*t*t))+0.30*Math.sin(TAU*(370*t-136*t*t))+0.16*n)*Math.max(0.23,tone(7,t))},
  'brush-swish':{duration:0.44, sample:(t,n)=>n*hush(t,0.44)*(0.72+0.21*tone(11,t))},
  'taxi-door':{duration:0.32,sample:(t,n)=>(tone(91,t)*0.48+n*0.7)*hit(t,0.028,31)+n*hit(t,0.10,82)*0.34},
  'shop-bell':{duration:0.75,sample:(t)=>tone(928,t)*hit(t,0.015,5.7)*0.49+tone(1371,t)*hit(t,0.054,8.7)*0.29},
  'arcade-confirm':{duration:0.36,sample:(t)=>tone(t<0.12?784:1046.5,t)*hush(t,0.36)*0.65},
  'parking-beep':{duration:0.52,sample:(t)=>tone(1300,t)*(hit(t,0.02,38)+hit(t,0.23,41))*0.62},
  'photo-shutter':{duration:0.26,sample:(t,n)=>n*(hit(t,0.016,141)+hit(t,0.049,91)+hit(t,0.123,117))*0.68},
  'crate-setdown':{duration:0.46,sample:(t,n)=>(tone(108,t)*0.37+n*0.62)*hit(t,0.031,52)+n*hit(t,0.112,66)*0.26},
  'coastal-wind':{duration:3.4,sample:(t,n)=>n*hush(t,3.4)*(0.11+0.29*(tone(0.77,t)*0.5+0.5))},
  'dock-water':{duration:2.8,sample:(t,n)=>n*hush(t,2.8)*(0.19+0.22*tone(1.37,t)**2)},
  'record-brake':{duration:0.50,sample:(t,n)=>hush(t,0.50)*(Math.sin(TAU*(330*t-275*t*t))*0.30+n*0.12)},
  'rubber-step':{duration:0.24,sample:(t,n)=>(tone(113,t)*0.26+n*0.61)*hit(t,0.023,38)},
  'analog-sting':{duration:0.85, sample:(t)=>{
    const notes=[[0,261.63],[0.12,329.63],[0.24,392],[0.31,523.25]];
    return notes.reduce((sum,[delay,hz])=>sum+tone(hz,body(t,delay))*hit(t,delay,5.8)*0.27,0)*Math.min(1,(0.85-t)*16);
  }},
};

export function writeEffects(directory){
  mkdirSync(directory,{recursive:true});
  for(const [name,{duration,sample}] of Object.entries(effects)){
    const count=Math.round(rate*duration);
    const wav=Buffer.alloc(44+2*count);
    wav.write('RIFF',0); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8);
    wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22);
    wav.writeUInt32LE(rate,24); wav.writeUInt32LE(rate*2,28); wav.writeUInt16LE(2,32);
    wav.writeUInt16LE(16,34); wav.write('data',36); wav.writeUInt32LE(count*2,40);
    let seed=1729;
    let noise=0;
    for(let i=0;i<count;i++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      noise+=0.28*((seed/2147483648-1)-noise);
      const value=sample(i/rate,noise)*Math.min(1,i/80,(count-i-1)/120)*0.70;
      wav.writeInt16LE(Math.round(Math.max(-1,Math.min(1,value))*32767),44+i*2);
    }
    writeFileSync(join(directory,name+'.wav'),wav);
  }
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  if(!process.argv[2]) throw new Error('Pass an output directory for the WAV files.');
  writeEffects(process.argv[2]);
}

