import * as T from 'three';
import {texturedMaterial} from './procedural-finishes.mjs';

// Night shift in an eight-metre records aisle. The scanner desk opens the
// foreground, steel shelving lines the walk, and a fire door joins a staff room.
export function buildRecordsAnnex(root, {vice=false}={}) {
  const paint = texturedMaterial(vice?0x8b7683:0x626b66, 'concrete');
  const floor = texturedMaterial(vice?0x407a78:0x284942, 'terrazzo', {bumpScale:.004});
  const steel = texturedMaterial(vice?0x414d6d:0x40545a, 'metal', {metalness:.50});
  const doorPaint = texturedMaterial(vice?0x477e83:0x566663, 'metal', {metalness:.22});
  const brass = texturedMaterial(vice?0xe7a876:0x9e8d70, 'metal', {metalness:.70});
  const deskWood = texturedMaterial(vice?0xc89278:0xbab1a4, 'concrete', {bumpScale:.0006,roughness:.72});
  const rubber = texturedMaterial(vice?0x3e3552:0x263134, 'rubber');
  const paper = texturedMaterial(0xc4bda9, 'fabric');
  const cartons = (vice?[0xbd866e,0x796387,0xc19e7b,0x62958e]:[0x947353,0x76614d,0xa38865,0x526264]).map(color => texturedMaterial(color,'fabric'));
  const lamp = new T.MeshBasicMaterial({color:0xe0f8f2});
  const warmLamp = new T.MeshBasicMaterial({color:0xffd6a6});
  const cube = new T.BoxGeometry(1,1,1);
  function box(parent, material, x,y,z, w,h,d) {
    const mesh = new T.Mesh(cube,material);
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  const add = (...args) => box(root,...args);
  const aperture = 1.07;
  add(floor,0,-.085,3.45,4.45,.17,7.1);
  add(paint,0,2.91,3.5,4.4,.12,7.1);
  for (const side of [-1,1]) {
    add(paint,side*2.22,1.41,3.5,.12,2.82,7.1);
    add(rubber,side*2.14,.08,3.5,.04,.16,7.1);
    add(paint,side*1.39,1.41,0,1.71,2.82,.17);
    add(steel,side*(aperture/2+.035),1.085,.022,.073,2.17,.23);
    for (let bay=0; bay<5; bay++) {
      const z=.92+bay*.94;
      const x=side*1.29;
      for (const end of [-1,1]) {
        add(steel,x-.31,1.21,z+end*.435,.033,2.40,.038);
        add(steel,x+.31,1.21,z+end*.435,.033,2.40,.038);
      }
      for (let tier=0; tier<5; tier++) {
        const y=.22+tier*.49;
        add(steel,x,y,z,.65,.048,.88);
        for (let slot=0; slot<2; slot++) {
          const key=bay*13+tier*7+slot*3+(side===1?2:0);
          if(key%8===1) continue;
          const h=.23+key%5*.027;
          const p=z+(.19*(slot===0?-1:1));
          add(cartons[key%cartons.length],x,y+h/2+.028,p,.53,h,.34);
          add(paper,x-side*.267,y+.094,p-.025,.004,.064,.12);
          add(cartons[(key+1)%cartons.length],x,y+h+.032,p,.55,.025,.352);
        }
      }
    }
  }
  add(paint,0,2.57,0,1.1,.64,.17);
  add(steel,0,2.17,.022,1.21,.082,.23);
  add(brass,0,.012,.024,1.062,.024,.13);
  const door = new T.Group();
  door.position.set(aperture/2-.02,0,-.024);
  root.add(door);
  add(steel,0,2.422,.109,.405,.149,.044);
  const sign = document.createElement('canvas');
  sign.width=256;
  sign.height=96;
  const ctx=sign.getContext('2d');
  ctx.fillStyle='#157862';
  ctx.fillRect(0,0,256,96);
  ctx.strokeStyle='#a3e4c6';
  ctx.lineWidth=4;
  ctx.strokeRect(5,5,246,86);
  ctx.fillStyle='#e8fff4';
  ctx.font='bold 49px sans-serif';
  ctx.textAlign='center';
  ctx.fillText('EXIT',128,66);
  const signMap=new T.CanvasTexture(sign);
  signMap.colorSpace=T.SRGBColorSpace;
  const exit=new T.Mesh(new T.PlaneGeometry(.386,.132),new T.MeshBasicMaterial({map:signMap}));
  exit.position.set(0,2.422,.134);
  root.add(exit);
  box(door,doorPaint,-.515,1.077,0,1.03,2.126,.054);
  box(door,steel,-.515,.14,.03,.998,.202,.012);
  for(const side of [-1,1]) {
    box(door,brass,-.923,1.038,side*.031,.074,.186,.014);
    box(door,brass,-.888,1.047,side*.070,.125,.027,.049);
  }
  for(const y of [.29,1.08,1.92]) add(brass,.514,y,.025,.035,.093,.035);
  const [deskX,deskZ,deskWidth]=vice?[.48,6.34,1.60]:[-.06,6.14,1.92];
  add(deskWood,deskX,.765,deskZ,deskWidth,.075,.66);
  for(const x of [deskX-deskWidth/2+.12,deskX+deskWidth/2-.12]) add(steel,x,.365,deskZ,.048,.73,.50);
  add(rubber,deskX+.18,.822,deskZ+.02,.53,.034,.23);
  add(paper,deskX+.55,.811,deskZ-.09,.28,.016,.34);
  for(const [x,z] of [vice?[-.62,5.90]:[-.46,5.58],[-1.12,5.58]]){
    add(steel,x,.24,z,.43,.48,.39);
    add(rubber,x,.465,z-.01,.51,.07,.50);
    add(rubber,x,.71,z-.22,.48,.42,.055);
  }
  for(const z of [1.05,3.3,5.48]) {
    add(steel,0,2.778,z,.27,.10,.83);
    add(lamp,0,2.721,z,.21,.018,.75);
  }
  // Training space on the other face of the same operable door.
  add(paint,0,2.91,-2.55,5.5,.12,5.1);
  add(paint,0,1.42,-5.15,5.56,2.84,.14);
  add(paint,-2.75,1.42,-2.55,.14,2.84,5.1);
  add(paint,2.75,1.42,-2.55,.14,2.84,5.1);
  add(paint,-2.5,1.42,0,.56,2.84,.17);
  add(paint,2.5,1.42,0,.56,2.84,.17);
  add(floor,0,-.085,-2.55,5.5,.17,5.1);
  add(rubber,.37,.011,-2.52,2.46,.022,2.16);
  add(deskWood,1.64,.79,-1.08,1.24,.076,.59);
  for (const x of [1.13,2.14]) add(steel,x,.374,-1.08,.05,.75,.45);
  add(rubber,1.95,.862,-1.15,.26,.07,.24);
  add(steel,-1.69,1.03,-4.85,1.37,2.05,.53);
  for(let col=0;col<3;col++){
    const x=-2.135+col*.445;
    add(doorPaint,x,1.04,-4.568,.425,1.92,.039);
    for(let slat=0;slat<4;slat++) add(rubber,x,1.73+slat*.028,-4.543,.15,.010,.006);
    add(brass,x+.12,1.061,-4.53,.032,.127,.028);
  }
  add(deskWood,1.53,.44,-4.50,1.79,.057,.41);
  for(const x of [.76,2.28]) add(steel,x,.22,-4.50,.054,.42,.33);
  add(rubber,1.79,.495,-4.53,.41,.065,.26);
  add(steel,.75,2.40,-5.045,1.25,.116,.15);
  add(warmLamp,.75,2.337,-5.013,1.10,.015,.09);
  if(vice){
    const rose = texturedMaterial(0xa46888,'stucco');
    const frame = texturedMaterial(0x4e4368,'metal');
    const glass = new T.MeshBasicMaterial({color:0x5365a4});
    const trim = new T.MeshBasicMaterial({color:0xf4a4ae});
    add(rose,0,.52,-5.062,5.39,1.02,.065);
    add(brass,0,1.035,-5.02,5.41,.032,.053);
    add(frame,.81,1.74,-5.025,2.42,1.16,.128);
    add(glass,.81,1.74,-4.949,2.31,1.04,.018);
    for(const x of [.04,.81,1.58]) add(frame,x,1.74,-4.933,.027,1.035,.031);
    for(const x of [-2.67,2.67]){
      add(rose,x,.50,-2.5,.036,.98,4.75);
      add(brass,x,1.02,-2.50,.049,.028,4.78);
    }
    add(trim,2.665,2.15,-2.74,.022,.018,2.25);
  }
  return {door};
}
