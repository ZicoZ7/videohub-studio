import {districtProps} from './districts.mjs';

const wood = {outline:true,surface:'wood'};

// Reusable Vice City river crossing: sun-faded shoreline, painted water, and a
// staged timber bridge that can reveal its load path with the narration.
export function buildRiverBridge(g) {
  const trunk=[], logs=[], deck=[], supports=[], braces=[], rails=[], ripples=[];
  g.box(0,-.23,0,42,.12,26,0x398fa2,{surface:'water'});
  for (const z of [-8.2,8.2]) {
    g.box(0,-.02,z,38,.34,9.1,0x9fbe87,{surface:'concrete'});
    g.box(0,.17,z,38,.045,8.9,0x83ad79,{surface:'stucco'});
    g.box(0,-.18,z<0?-3.55:3.55,38,.12,.22,0x766b76,{surface:'concrete'});
  }
  for(let i=0;i<18;i++) {
    const x=(i%9-4)*1.92, z=i<9?-11.1-(i%3)*.75:11.0+(i%3)*.70;
    const h=1.9+(i%5)*.28;
    g.cylinder(x,h/2+.22,z,.105,h,0x936950,{outline:true,surface:'wood'});
    for(let j=0;j<6;j++) {
      const a=i*.83+j*2.15, r=.34+(j%3)*.13;
      const crown=g.sphere(x+Math.cos(a)*r,h+.12+Math.sin(a*2)*.20,z+Math.sin(a)*r,.41+(j%2)*.04,j%3===0?0x6d9d75:j%3===1?0x83af7e:0x97bc83,{outline:true,surface:'stucco'});
      crown.scale.set(1.04,.87,.99);
    }
  }
  const fallen=g.cylinder(0,.59,0,.27,9.6,0x98684d,wood);
  fallen.rotation.x=Math.PI/2; trunk.push(fallen);
  for(let i=0;i<4;i++) {
    const branch=g.cylinder((i%2?1:-1)*.20,.68,-3.7+i*2.25,.055,.52,0x9b7054,wood);
    branch.rotation.z=(i%2?-.6:.6); branch.rotation.x=Math.PI/2; trunk.push(branch);
  }
  for(const x of [-1.20,1.20]) logs.push(g.box(x,.49,0,.52,.40,9.55,0x8a614b,wood));
  for(let i=0;i<31;i++) {
    const plank=g.box(0,.70,-4.5+i*.30,3.0,.16,.293,[0x986b50,0xa17659,0x8b6149][i%3],wood);
    deck.push(plank);
    for(const x of [-1.1,1.1]) {
      const nail=g.cylinder(x,.785,-4.5+i*.30,.018,.012,0x51475c,{outline:true,surface:'metal'});
      nail.rotation.x=Math.PI/2;
    }
  }
  for(const z of [-3.15,0,3.15]) for(const x of [-1.05,1.05]) {
    supports.push(g.box(x,.16,z,.22,1.25,.24,0x845d48,wood));
  }
  for(const z of [-3.15,0,3.15]) supports.push(g.box(0,.46,z,2.95,.23,.30,0x956a4f,wood));
  for(const z of [-3.15,0,3.15]) for(const x of [-1.05,1.05]) {
    const brace=g.box(x,.48,z,.13,.13,2.30,0x93684d,wood);
    brace.rotation.x=Math.PI/4; brace.rotation.z=x<0?-.19:.19; braces.push(brace);
  }
  for(const x of [-1.40,1.40]) {
    rails.push(g.box(x,.49,0,.16,.20,9.26,0x9a6c50,wood));
    for(const z of [-3.8,-1.9,0,1.9,3.8]) rails.push(g.box(x,.99,z,.14,.74,.14,0x996b50,wood));
    rails.push(g.box(x,1.39,0,.13,.13,8,0x9e7356,wood));
    for(let i=0;i<15;i++) rails.push(g.box(x,1.21,-3.86+i*.55,.067,.34,.064,0x9e7356,wood));
  }
  // Reuse the standard Vice City sedan intact. Its wheel bottoms are 0.04 m
  // above the prop origin, so this lift puts the original tires on the deck.
  const car=g.group((carFixtures)=>districtProps.car(carFixtures,0,0,0xc34d50),[0,.74,0],Math.PI/2);
  for(let i=0;i<12;i++) {
    const ripple=g.box(-8+i*1.4,-.162,Math.sin(i*2.4)*2.1,.35,.006,.024,0x8ec2bc,{surface:'water'});
    ripples.push(ripple);
  }
  const layers={tree:0,logs:1,planks:2,car:3,supported:4,sway:4,braced:5,railed:6};
  const deckX=deck.map(mesh=>mesh.position.x);
  const carX=car.position.x;
  return (time,shot={})=>{
    const stage=layers[shot.bridgeStage]??6;
    trunk.forEach(mesh=>mesh.visible=stage===0);
    logs.forEach(mesh=>mesh.visible=stage>=1);
    deck.forEach((mesh,index)=>mesh.visible=stage>=2 && (shot.bridgeStage!=='planks'||index<Math.ceil((shot.progress??1)*deck.length)));
    supports.forEach(mesh=>mesh.visible=stage>=4);
    braces.forEach(mesh=>mesh.visible=stage>=5);
    rails.forEach(mesh=>mesh.visible=stage>=6);
    car.visible=stage>=3;
    for(let i=0;i<ripples.length;i++) ripples[i].position.x=-8+i*1.4+((time*.18+i*.21)%1.4);
    if(shot.bridgeStage==='sway'){
      const sway=Math.sin(time*7)*.045;
      deck.forEach((mesh,index)=>mesh.position.x=deckX[index]+sway);
      car.position.x=carX+sway;
    } else {
      deck.forEach((mesh,index)=>mesh.position.x=deckX[index]);
      car.position.x=carX;
    }
  };
}
