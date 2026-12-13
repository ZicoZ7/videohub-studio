import * as THREE from 'three';

const swatch = new THREE.Color();
const hsl = {h:0,s:0,l:0};

// Earth pigments, slate and washed-out paint from Basic's bridge look.
export function basicMaterial(color, glow, surface) {
  swatch.set(color).getHSL(hsl,THREE.SRGBColorSpace);
  let {h,s,l}=hsl;
  if(h>.76 || h<.05) h=.048;
  else if(h>.34&&h<.51) h=.30+(h-.34)*.55;
  if(surface==='glass'||surface==='water') h=.57;
  s*=surface==='wood'?.64:.65;
  l=.10+l*.82;
  swatch.setHSL(h,s,l,THREE.SRGBColorSpace);
  return {color:swatch.getHex(),glow:Math.min(glow,.24)};
}

export const basicLights = {
  day:{sky:'#5e93d9',horizon:'#b9d1e7',ground:'#b2a390',skyLight:0xe5f0ff,fill:1.6,key:0xffe6bf,energy:2.6,sun:[-7,8,5],exposure:1.03},
  golden:{sky:'#8497c0',horizon:'#ffcd99',ground:'#af9279',skyLight:0xd4dcf2,fill:1.36,key:0xffc78b,energy:2.95,sun:[-8,2.3,4.6],exposure:1.04},
  night:{sky:'#1c2840',horizon:'#576784',ground:'#616372',skyLight:0xa8bae1,fill:1.28,key:0xcbd9f2,energy:.68,sun:[-5,7,3],exposure:1.09,fog:.022},
  overcast:{sky:'#7d8da6',horizon:'#c8cdd1',ground:'#93958f',skyLight:0xd6e0ed,fill:1.55,key:0xe1e6ee,energy:1.35,sun:[-3,8,5],exposure:1,fog:.024,clouds:true,shadowRadius:4},
  rain:{sky:'#374555',horizon:'#a1aeb5',ground:'#626c70',skyLight:0xb3c6d7,fill:1.27,key:0xb8c7d9,energy:.94,sun:[-3,7,4],exposure:1.05,fog:.035,clouds:true,rain:true,shadowRadius:4},
};

export const basicLocations = {
  stoneBridge: {name:'Stonebridge Crossing',type:'yard',preset:'golden',actor:'isaac',animal:'skiff',
    mark:[-.53,0,.64],camera:[3.65,2.44,7.5],aim:[.10,1.12,-.85],
    build(g) {
      const masonry={surface:'concrete',outline:true};
      const wood={surface:'wood',outline:true};
      g.box(0,-.69,0,52,.12,45,0x608b98,{surface:'water'});
      g.box(0,-.22,.35,7.7,.42,3.72,0x898479,masonry);
      g.box(0,-.06,.35,7.68,.12,3.59,0xb39a76,{surface:'wood'});
      for(let x=-3.6;x<3.7;x+=.36) g.box(x,.002,.35,.018,.012,3.58,0x696153);
      for(const x of [-3.66,3.66]){
        g.box(x,.26,-1.39,.61,.52,1.05,0x9b8a78,masonry);
        g.box(x,.54,-1.39,.73,.12,1.17,0xc5b3a0,masonry);
      }
      for(let i=-5;i<=5;i++){
        const x=i*.66;
        g.box(x,.34,-1.43,.15,.68,.15,0x6e5d4b,wood);
      }
      for(const y of [.27,.60]) g.box(0,y,-1.43,7.52,.093,.115,0x745e49,wood);
      g.box(-8.2,-.45,-4.15,9.1,.57,12,0x8d9075,{surface:'stucco'});
      g.box(8.2,-.45,-4.15,9.1,.57,12,0x899777,{surface:'stucco'});
      for (const [x,z,wall] of [[-5.45,-5.6,0xc8a48d],[5.28,-5.8,0xd6bb94],[7.85,-8.7,0xafafa2]]){
        g.box(x,1.03,z,2.10,2.15,1.65,wall,{surface:'stucco'});
        const left=g.box(x-.49,2.28,z,1.28,.16,1.91,0x76564d,wood);
        const right=g.box(x+.49,2.28,z,1.28,.16,1.91,0x76564d,wood);
        left.rotation.z=.39;
        right.rotation.z=-.39;
        g.box(x+.54,2.60,z-.42,.24,.68,.24,0x888079,masonry);
        for(const dx of [-.52,.53]){
          g.box(x+dx,1.28,z+.852,.42,.63,.045,0x4b555d,{surface:'glass'});
          g.box(x+dx,1.27,z+.884,.49,.045,.055,0xb8a790,wood);
        }
      }
      for(const [x,z] of [[-4.8,-7.9],[3.9,-7.8],[8.2,-5.7],[-6.9,-6.2],[3.6,-9.6]]){
        g.cylinder(x,.73,z,.086,1.71,0x79624d,wood);
        for(const [dx,y,scale] of [[0,1.56,.61],[-.32,1.79,.54],[.36,1.84,.55],[.08,2.13,.58]]){
          g.sphere(x+dx,y,z,scale,0x6d8060,{surface:'stucco'});
        }
      }
    }},
};
