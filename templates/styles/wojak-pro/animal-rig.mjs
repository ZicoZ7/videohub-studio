import {Group,Vector3} from 'three';

const eye='#252320';
const claw='#575451';
const point=([x,y,z])=>new Vector3(x,y,z);

export function makeAnimal(spec,options,geometry) {
  const {oval,tube,roundedBox}=geometry;
  const model=new Group();
  const {coat,marks,body,name}=spec;
  const phase=(options.phase??0)*Math.PI*2;
  const moves=['move','walk','run','flight'].includes(options.pose);
  const cyclic=moves?Math.cos(phase):0;
  const bob=moves?Math.abs(Math.sin(phase))*1.7:0;
  const detail=(group,color,x,y,z,w,h,d,finish='fur')=>oval(group,color,x,y,z,w,h,d,finish);
  const stroke=(group,color,points,radii,finish='fur')=>tube(group,points.map(point),radii,color,finish,19,16);
  const head=new Group();
  const trunk=new Group();
  model.add(trunk,head);
  trunk.position.y=bob;
  head.position.y=bob;

  function eyes(place,x,y,z,scale=1) {
    for(const side of [-1,1]) {
      detail(place,marks,x,y,z*side,3.65*scale,3.55*scale,1.47*scale,'matte');
      if(options.blink) {
        detail(place,eye,x, y,z*side+side*.8,2.55*scale,.56*scale,.87*scale,'matte');
      } else {
        detail(place,'#ded5b9',x,y,z*side+side*.52,2.55*scale,2.67*scale,1.06*scale,'skin');
        detail(place,eye,x+.65*scale,y+.08,z*side+side*1.22,1.56*scale,1.96*scale,.73*scale,'matte');
        detail(place,'#ece7d7',x+.18*scale,y+.77*scale,z*side+side*1.82,.44*scale,.49*scale,.27*scale,'matte');
      }
    }
  }

  function paddedLeg(x,z,length,side,scale=1,climb=false) {
    const wave=cyclic*side;
    const swing=wave*(climb?7:9)*scale;
    const lift=moves?Math.max(0,Math.sin(phase)*side)*4*scale:0;
    const back=x<0;
    const paw=[x+swing+(back?1:4)*scale,2.4*scale+lift,z+(climb?Math.sign(z)*6:0)];
    const shoulder=[x,length+bob,z*.84];
    const knee=[x+(back?-6:4)*scale+swing*.62,(length*.48)+bob*.55,z+(climb?Math.sign(z)*5:0)];
    stroke(model,coat,[shoulder,knee,paw],[5.9*scale,3.8*scale,2.55*scale]);
    detail(model,marks,paw[0]+1.4*scale,paw[1]-.1*scale,paw[2],4.85*scale,2.4*scale,3.8*scale);
    for(let toe=-1;toe<=1;toe++) {
      detail(model,claw,paw[0]+5.4*scale,paw[1]-.51*scale,paw[2]+toe*1.52*scale,
        .88*scale,.42*scale,.49*scale,'leather');
    }
  }

  if (body==='dog'||body==='cat') {
    const dog=body==='dog';
    const y=dog?24:21;
    detail(trunk,coat,-3,y,0,dog?27:23,dog?13:11.4,dog?12.6:9.6);
    detail(trunk,coat,16,y+1,0,12,12,dog?13:9.8);
    detail(trunk,marks,-16,y-2,0,12,9,dog?11.8:9.1);
    if(dog) detail(trunk,'#d2b188',14,y-4,0,9,10,10.5);
    for(const side of [-1,1]) {
      paddedLeg(-17,side*(dog?8:6.1),y-1,side,dog?1:.85);
      paddedLeg(17,side*(dog?8:6.1),y-1,-side,dog?1:.85);
    }
    const crest=dog?35:32;
    stroke(trunk,coat,[[14,y+4,0],[22,crest-4,0],[28,crest,0]],[10,9,8]);
    detail(head,coat,28,crest,0,dog?13:11,11,dog?10.5:9.2);
    detail(head,dog?'#cdaa80':coat,dog?37:34,crest-3.5,0,dog?8:6.1,6,7);
    for(const side of [-1,1]) {
      if(dog) {
        stroke(head,marks,[[23,crest+7,side*7],[21,crest+1,side*10.4],
          [23,crest-5,side*10.8],[23.7,crest-9,side*10.5]],[2.1,4.1,3.05,.15]);
      } else {
        stroke(head,coat,[[24,crest+5,side*5.65],[23,crest+11,side*7.1],[24,crest+16,side*7.3]],[4.4,2.7,.25]);
        stroke(head,'#ae9290',[[27,crest+6,side*6.0],[26,crest+10,side*7.05],[24.5,crest+14,side*7.7]],[2.25,1.45,.18],'skin');
        for(let i=0;i<3;i++) {
          stroke(head,'#7d7271',[[36,crest-3+i*.58,side*4],[37.5,crest-2+i*.88,side*8],[34+i*.34,crest-2+i*1.1,side*12]],[.25,.17,.07],'matte');
        }
      }
    }
    axesTail(dog);
    const noseX=dog?43:39;
    detail(head,dog?'#44332a':'#9c6c70',noseX,crest-1.8,0,2.4,2.65,dog?4:2.8,'leather');
    detail(head,eye,noseX-1.95,crest-6.1,0,2.7,.52,4.1,'matte');
    eyes(head,dog?33:31.3,crest+3.6,dog?8.6:8.1,dog?1:.95);
  } else if (body==='iguana') {
    detail(trunk,coat,-5,9.7,0,22.6,7,10.1,'leather');
    detail(trunk,marks,-8,10.8,0,15.4,5.8,9.25,'leather');
    stroke(trunk,coat,[[7,11,0],[14,15,0],[20,19,0]],[7,6,4.6],'leather');
    detail(head,coat,21,18,0,8.4,6.1,6.2,'leather');
    detail(head,marks,23,15.4,0,6.6,3.1,5.5,'leather');
    for(const side of [-1,1]) {
      paddedLeg(-14,side*7.5,8.7,-side,.63,true);
      paddedLeg(10,side*7.5,10,side,.66,true);
    }
    const tailOffset=cyclic*6;
    stroke(trunk,coat,[[-20,9,0],[-35,6,tailOffset],[-48,5,11+tailOffset],[-59,3,7+tailOffset]],[5.7,4.05,2,.36],'leather');
    for(let spine=0;spine<9;spine++) {
      const x=15-spine*4;
      const y=spine<3?18-spine*.8:16-(spine-3)*.64;
      stroke(trunk,marks,[[x,y,0],[x-1.1,y+2,0],[x-2,y+3.3,0]],[1.25,.84,.08],'leather');
    }
    eyes(head,24.8,20.4,5.5,.79);
  } else {
    const pelican=body==='pelican';
    const parakeet=name==='Static';
    const size=pelican?1.48:parakeet ? .70 : .84;
    const flight=options.pose==='flight';
    detail(trunk,coat,-3,20*size,0,16.7*size,12.1*size,10.4*size,'feather');
    detail(trunk,marks,-9,21*size,0,13.4*size,8.7*size,9.5*size,'feather');
    stroke(trunk,coat,[[5,22*size,0],[10,(pelican?36:31)*size,0],[16,(pelican?44:34)*size,0]],
      [8*size,5.7*size,5.2*size],'feather');
    const crown=(pelican?46:36)*size;
    detail(head,coat,16,crown,0,7.8*size,7.95*size,6.75*size,'feather');
    const beakColor=pelican?'#c1a47e':parakeet?'#cdb26e':'#a79776';
    if(pelican) {
      stroke(head,beakColor,[[20,crown-1.4,0],[34,crown-3.5,0],[50,crown-5.5,0]],[5.5,3.6,.83],'leather');
      detail(head,'#a38867',31,crown-7.3,0,12,4.5,4.5,'skin');
    } else {
      stroke(head,beakColor,[[19,crown-1.3,0],[25,crown-2.2,0],[27,crown-(parakeet?5.8:3.5),0]],[2.95*size,2.35*size,.32],'leather');
    }
    eyes(head,18.8,crown+1.7,5.7*size,.69*size);
    for(const side of [-1,1]) {
      const wing=new Group();
      wing.position.set(1,24*size,side*7.3*size);
      wing.rotation.x=side*(flight ? .22+Math.sin(phase)*.97 : .14);
      wing.rotation.y=side*(flight ? .27 : .06);
      trunk.add(wing);
      detail(wing,marks,-8,-2,side*(flight?5:1),14*size,4.75*size,flight?10*size:3.5*size,'feather');
      for(let feather=0;feather<5;feather++) {
        const spread=side*(flight?(5+feather*3.5)*size:1.5+feather*.36);
        const start=[-2-feather*.7,-1+feather*.55,side*2.4];
        const middle=[-12-feather*1.5,-2-feather*.38,spread];
        const tip=[-20-feather*1.55,-3.8-feather*.42,spread+side*(flight?5.8:0)];
        stroke(wing,feather%2?coat:marks,[start,middle,tip],[2.6*size,2.2*size,.21],'feather');
      }
      const shift=cyclic*side*4;
      const ankle=flight?[-5,4*size,side*4.7]:[4+shift,1.65,side*4.7];
      stroke(model,pelican?'#998874':'#967368',[[1,13*size+bob,side*4],[2+shift,7*size,side*4.6],ankle],[1.45*size,1.05*size,.85*size],'skin');
      if(pelican) detail(model,beakColor,ankle[0]+2,ankle[1]-.2,ankle[2],4.7,1.0,3.3,'skin');
      else for(let toe=-1;toe<=1;toe++) {
        stroke(model,'#967368',[ankle,[ankle[0]+2.5,ankle[1]-.7,ankle[2]+toe],[ankle[0]+5.7,ankle[1]-.9,ankle[2]+toe*1.8]],[.69,.54,.17],'skin');
      }
    }
    for(let feather=-1;feather<=1;feather++) {
      stroke(trunk,marks,[[-13,20*size,feather*.8],[-22,19*size,feather*2.4],
        [parakeet?-34:-29,18.1*size,feather*3.45]],
        [3*size,2.5*size,.45],'feather');
    }
    if(flight) {model.position.y=10+(moves?Math.sin(phase)*4:0);model.rotation.z=.11;}
  }

  function axesTail(dog) {
    const wave=moves?Math.sin(phase)*8:2;
    if(dog) stroke(trunk,coat,[[-22,24,0],[-33,28,1],[-44,40,wave],[-46,48,wave+1]],[4.15,3.35,2.25,.12]);
    else stroke(trunk,marks,[[-21,25,0],[-34,30,wave*.33],[-39,42,wave],
      [-32,49,wave*.81],[-29,50.5,wave*.75]],[3.6,3.25,2.75,1.7,.15]);
  }
  return model;
}
