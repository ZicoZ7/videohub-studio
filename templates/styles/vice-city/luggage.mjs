import * as THREE from 'three';
import {fixtures as cartoonFixtures} from './sets.mjs';

const ink=0x29243f, teal=0x258e86, mint=0x8fd7c2, coral=0xec786a;
const cream=0xffdcb0, brass=0xf7b955, violet=0x564773;
const edged={outline:true};

export function luggageRobot(surfaces, fixtures=cartoonFixtures) {
  const root=new THREE.Group();
  const chassis=new THREE.Group();
  root.add(chassis);
  const g=fixtures(chassis,{surfaces});
  const shell=g.box(0,.59,0,.83,.94,.47,teal,{...edged,surface:'metal'});
  const front=new THREE.Group();
  chassis.add(front);
  const panel=fixtures(front);
  panel.box(0,.59,.245,.79,.87,.055,teal,edged);
  for(const x of [-.25,-.125,0,.125,.25]) panel.box(x,.60,.285,.036,.68,.029,mint);
  for(const x of [-.36,.36]) for(const y of [.21,.99]){
    panel.box(x,y,.278,.106,.105,.095,ink,edged);
  }
  g.box(0,.61,-.24,.82,.86,.065,teal,edged);
  g.box(0,1.085,0,.35,.064,.104,ink,edged);
  const handle=new THREE.Group();
  chassis.add(handle);
  const pull=fixtures(handle);
  pull.box(0,1.22,.115,.071,.38,.065,ink);
  pull.box(0,1.42,.115,.34,.075,.10,ink,edged);
  const wheels=[], motors=[];
  for(const x of [-.349,.349]) for(const z of [-.181,.181]){
    const wheel=new THREE.Group();
    wheel.position.set(x,.081,z);
    chassis.add(wheel);
    const w=fixtures(wheel);
    w.cylinder(0,0,0,.081,.092,ink).rotation.z=Math.PI/2;
    w.cylinder(Math.sign(x)*.05,0,0,.056,.017,brass).rotation.z=Math.PI/2;
    w.box(Math.sign(x)*.06,0,0,.011,.071,.015,cream);
    wheels.push(wheel);
    const motor=g.cylinder(x+Math.sign(x)*.055,.22,z,.102,.099,brass,edged);
    motor.rotation.z=Math.PI/2;
    motors.push(motor);
  }
  const camera=new THREE.Group();
  chassis.add(camera);
  const optic=fixtures(camera);
  optic.box(0,1.15,.232,.31,.16,.17,coral,edged);
  optic.cylinder(0,1.15,.337,.070,.071,ink).rotation.x=Math.PI/2;
  optic.cylinder(0,1.15,.38,.044,.023,0x4fe6df,{glow:.72}).rotation.x=Math.PI/2;
  optic.box(.106,1.182,.328,.023,.026,.013,cream,{glow:.5});
  const legs=[];
  const limbMaterial=new THREE.MeshStandardMaterial({color:cream,roughness:.57});
  const socketMaterial=new THREE.MeshStandardMaterial({color:ink});
  const feetMaterial=new THREE.MeshStandardMaterial({color:coral});
  const linkGeometry=new THREE.CylinderGeometry(.043,.043,1,10);
  const jointGeometry=new THREE.SphereGeometry(.073,12,8);
  for(const x of [-1,1]) for(const z of [-1,1]){
    const upper=new THREE.Mesh(linkGeometry,limbMaterial);
    const lower=new THREE.Mesh(linkGeometry,limbMaterial);
    const joint=new THREE.Mesh(jointGeometry,socketMaterial);
    const foot=new THREE.Mesh(jointGeometry,feetMaterial);
    foot.scale.set(1.18,.58,1.10);
    root.add(upper,lower,joint,foot);
    legs.push({x,z,upper,lower,joint,foot});
  }
  const clothes=new THREE.Group();
  chassis.add(clothes);
  const cloth=fixtures(clothes);
  const loose=[];
  for(const [i,color] of [coral,mint,brass,0xa497d6].entries()){
    const bundle=new THREE.Group();
    clothes.add(bundle);
    const b=fixtures(bundle);
    b.box(0,0,0,.24,.09,.103,color,edged);
    b.box(.028,.042,.001,.143,.022,.096,color);
    loose.push(bundle);
  }
  const gimbal=new THREE.Group();
  gimbal.position.y=.6;
  clothes.add(gimbal);
  const wardrobe=fixtures(gimbal);
  const rotor=new THREE.Group();
  gimbal.add(rotor);
  for(const [radius,color,tube] of [[.389,brass,.017],[.347,mint,.012]]){
    const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,8,44),new THREE.MeshStandardMaterial({color,metalness:.26}));
    ring.scale.x=.87;
    (color===brass?rotor:gimbal).add(ring);
  }
  wardrobe.box(0,.252,.019,.46,.026,.04,cream);
  for(const [x,color] of [[-.12,0xf3a6a4],[.085,0xa2ded2]]){
    wardrobe.box(x,.01,.04,.17,.30,.06,color,edged);
    wardrobe.box(x,.115,.04,.29,.088,.06,color,edged);
    wardrobe.box(x,.176,.04,.027,.12,.03,brass);
    wardrobe.box(x+.015,.074,.075,.027,.021,.01,cream);
  }
  const pods=[];
  for(const side of [-1,1]){
    const pod=new THREE.Group();
    chassis.add(pod);
    const p=fixtures(pod);
    p.box(0,.56,0,.54,.78,.444,side<0?mint:coral,edged);
    p.box(0,.59,.238,.44,.64,.03,ink,edged);
    for(const y of [.35,.55,.75]){
      p.box(0,y,.30,.47,.034,.16,brass);
      if(side<0){
        p.box(-.063,y+.054,.28,.26,.070,.106,y>.6?mint:cream,edged);
        p.box(.007,y+.109,.28,.29,.060,.106,y>.6?cream:coral,edged);
      }else{
        p.box(-.104,y+.084,.28,.080,.138,.083,mint,edged);
        p.box(.048,y+.064,.28,.094,.093,.079,cream,edged);
        p.box(-.104,y+.164,.28,.06,.021,.065,brass);
      }
    }
    pods.push(pod);
  }
  const lounge=new THREE.Group();
  chassis.add(lounge);
  const s=fixtures(lounge);
  s.box(0,1.091,0,.84,.115,.70,brass,edged);
  s.box(0,1.185,.08,.76,.16,.59,coral,{...edged,surface:'vinyl'});
  s.box(-.43,1.251,.08,.115,.09,.54,cream,edged);
  s.box(.43,1.251,.08,.115,.09,.54,cream,edged);
  const back=new THREE.Group();
  back.position.set(0,1.17,-.19);
  lounge.add(back);
  const b=fixtures(back);
  b.box(0,.365,0,.75,.75,.145,coral,{...edged,surface:'vinyl'});
  b.box(0,.56,.084,.51,.22,.072,cream,edged);
  const deck=new THREE.Group();
  lounge.add(deck);
  fixtures(deck).box(0,1.181,.48,.76,.155,.37,cream,edged);

  const up=new THREE.Vector3(0,1,0);
  function placeLink(mesh,a,b){
    mesh.position.copy(a).lerp(b,.5);
    const delta=b.clone().sub(a);
    mesh.scale.y=delta.length();
    mesh.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  return {root,chassis,front,shell,wheels,handle,update({time,phase=time*1.45,lift=0,roll=0,tilt=0,legSpan=0,
    levelAt=()=>0,baseY=0,motor=false,eye=false,open=0,tumble=false,spread=0,seat=0,bed=0,grip=0}){
    chassis.position.y=lift;
    chassis.rotation.z=tilt;
    shell.visible=open<.02;
    front.visible=open<.995;
    front.scale.x=Math.max(.005,1-open);
    front.position.x=.37*open;
    handle.position.y=-grip;
    camera.visible=eye;
    camera.rotation.y=.23*Math.sin(phase*3);
    for(const wheel of wheels) wheel.rotation.x=roll;
    for(const item of motors) item.visible=motor;
    clothes.visible=open>.02;
    gimbal.visible=!tumble;
    gimbal.rotation.z=-tilt;
    rotor.rotation.y=.7*Math.sin(4*time);
    rotor.rotation.z=2.6*tilt;
    for(const [i,bundle] of loose.entries()){
      bundle.visible=tumble;
      const a=phase*4+i*1.57;
      bundle.position.set(.22*Math.cos(a),.58+.28*Math.sin(a),.18+.06*Math.sin(2*a));
      bundle.rotation.z=1.4*a;
    }
    for(const [i,pod] of pods.entries()){
      pod.visible=spread>.005;
      pod.position.x=(i===0?-1:1)*(.19+.55*spread);
      pod.scale.x=Math.max(.01,spread);
    }
    lounge.visible=seat>.005;
    lounge.scale.y=Math.max(.01,seat);
    lounge.position.y=1.09*(1-seat);
    back.rotation.x=-1.49*bed;
    deck.visible=bed>.02;
    deck.scale.z=Math.max(.02,bed);
    for(const leg of legs){
      const {x,z,upper,lower,joint,foot}=leg;
      for(const item of [upper,lower,joint,foot]) item.visible=legSpan>.005;
      if(!foot.visible) continue;
      const step=phase*Math.PI*2+(x*z>0?0:Math.PI);
      const px=x*(.31+.23*legSpan);
      const pz=z*(.15+.14*legSpan)+.17*Math.cos(step)*legSpan;
      const floor=(levelAt(root.position.z+pz*root.scale.z)-baseY)/root.scale.y;
      const a=new THREE.Vector3(x*.31,.29+lift,z*.15);
      const k=new THREE.Vector3(px,.19+floor+lift*.36,pz+.08*z);
      const f=new THREE.Vector3(px,floor+.052+Math.max(0,Math.sin(step))*.14*legSpan,pz);
      joint.position.copy(k);
      foot.position.copy(f);
      placeLink(upper,a,k);
      placeLink(lower,k,f);
    }
  }};
}
