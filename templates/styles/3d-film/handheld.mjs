import {TorusGeometry} from 'three';
import {material,mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';
const rubber=texturedMaterial(0x262e34,'rubber',{roughness:.86});
const canvas=texturedMaterial(0x655346,'fabric',{roughness:.94});
const steel=texturedMaterial(0x677982,'metal',{roughness:.34,metalness:.62});
const paper=material(0xddd2b0);
const plastic=material(0x333834,{roughness:.53});
const glow=material(0x9bc1a8,{emissive:0x6b9d7a,emissiveIntensity:.55});
const phoneGlass=material(0x152631,{roughness:.23});
const box=(g,m,x,y,z,w,h,d)=>mesh(g,'box',m,x,y,z,w,h,d);
const cylinder=(g,m,x,y,z,r,h)=>mesh(g,'cylinder',m,x,y,z,r,h,r);
export const handheld={
  phone:{name:'Phone',grip:[0,0,0],build(g){
    box(g,rubber,0,0,0,.014,.143,.068);
    box(g,phoneGlass,.007,0,0,.001,.131,.059);
    box(g,steel,.008,.057,0,.001,.003,.018);
    box(g,plastic,-.008,.050,-.019,.003,.019,.019);
    for(const z of [-.023,-.015]) cylinder(g,phoneGlass,-.011,.052,z,.0027,.0015).rotation.z=Math.PI/2;
    for(const y of [-.008,.016]) box(g,steel,0,y,.035,.006,.013,.002);
    for(let i=0;i<4;i++) box(g,plastic,0,-.071,-.022+i*.01,.004,.003,.003);
  }},
  fieldCase:{name:'Field equipment case',grip:[0,.064,.008],build(g){
    box(g,canvas,0,-.17,0,.34,.25,.12);
    for(const x of [-.139,.139]){
      box(g,rubber,x,-.17,0,.037,.265,.134);
      box(g,steel,x*.77,-.052,.064,.031,.035,.012);
    }
    for(const x of [-.042,.042]) box(g,rubber,x,-.032,0,.022,.071,.042);
    box(g,rubber,0,0,0,.106,.022,.045);
  }},
  clipboard:{name:'Clipboard',grip:[.018,.065,.015],build(g){
    box(g,canvas,0,-.10,0,.227,.303,.015);
    box(g,paper,0,-.097,.010,.194,.267,.004);
    box(g,steel,0,.028,.013,.10,.026,.016);
    for(let i=0;i<8;i++) box(g,plastic,-.017,-.022-i*.019,.014,i%3===0?.116:.144,.0017,.001);
  }},
  torch:{name:'Flashlight',grip:[0,.068,.014],build(g){
    cylinder(g,plastic,0,0,0,.025,.17);
    cylinder(g,steel,0,.085,0,.039,.055);
    cylinder(g,glow,0,.114,0,.031,.004);
    for(let i=0;i<5;i++) cylinder(g,rubber,0,-.044+i*.014,0,.027,.006);
    cylinder(g,rubber,0,-.082,0,.027,.008);
    mesh(g,new TorusGeometry(.034,.003,8,24),steel,0,.117,0,1,1,1).rotation.x=Math.PI/2;
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5;
      const rib=box(g,steel,.039*Math.sin(a),.082,.039*Math.cos(a),.008,.032,.003);
      rib.rotation.y=a;
    }
  }},
  walkieTalkie:{name:'Handheld radio',grip:[.012,.067,.025],build(g){
    box(g,plastic,0,.023,0,.068,.122,.031);
    box(g,glow,0,.045,.017,.040,.025,.004);
    for(let i=0;i<4;i++) box(g,steel,0,.022-i*.012,.017,.039,.003,.003);
    cylinder(g,rubber,-.022,.12,0,.006,.108);
  }},
};
