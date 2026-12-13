import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {material,mesh} from './rig.mjs';
import {texturedMaterial} from './procedural-finishes.mjs';

const rounded=new RoundedBoxGeometry(1,1,1,3,.10);
const suede=texturedMaterial(0x53817d,'fabric');
const darkFabric=texturedMaterial(0x406460,'fabric');
const stitch=material(0x9cb2a0);
const walnut=texturedMaterial(0x946944,'wood');
const oak=texturedMaterial(0xa77951,'wood');
const edge=texturedMaterial(0x4d342b,'wood');
const steel=texturedMaterial(0x7c8789,'metal',{metalness:.57});
const iron=texturedMaterial(0x353c3d,'metal',{metalness:.38});
const rubber=texturedMaterial(0x252827,'rubber');
const red=texturedMaterial(0xb24838,'metal',{metalness:.23,roughness:.42});
const ochre=texturedMaterial(0xc68c42,'metal',{metalness:.31});
const ivory=texturedMaterial(0xdfd3b2,'fabric');
const amber=material(0xc79962,{emissive:0x986537,emissiveIntensity:.55,roughness:.33});
const glass=material(0x567783,{metalness:.26,roughness:.25});
const soil=texturedMaterial(0x574536,'asphalt');
const bark=texturedMaterial(0x877451,'wood');
const foliage=[0x466d46,0x527749,0x698951].map(color=>texturedMaterial(color,'fabric',{side:T.DoubleSide}));
const ceramic=texturedMaterial(0xbc8061,'stucco',{roughness:.62});
const box=(g,m,x,y,z,w,h,d)=>mesh(g,'box',m,x,y,z,w,h,d);
const round=(g,m,x,y,z,w,h,d)=>mesh(g,rounded,m,x,y,z,w,h,d);
const disk=(g,m,x,y,z,r,depth)=>mesh(g,'cylinder',m,x,y,z,r,depth,r);
function rod(g,m,a,b,r){
  const from=new T.Vector3(...a),to=new T.Vector3(...b);
  const axis=to.clone().sub(from);
  const mid=from.addScaledVector(axis,.5);
  const part=disk(g,m,...mid,r,axis.length());
  part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
  return part;
}
function label(g,text,x,y,z,w,h,{color='#dacdae',back='#29302c'}={}){
  const canvas=document.createElement('canvas');
  canvas.width=256;
  canvas.height=64;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=back;
  ctx.fillRect(0,0,256,64);
  ctx.fillStyle=color;
  ctx.font='bold 32px monospace';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(text,128,33,242);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const plate=new T.Mesh(new T.PlaneGeometry(w,h),material(0xffffff,{map}));
  plate.position.set(x,y,z);
  g.add(plate);
  return plate;
}
function radio(g){
  round(g,iron,0,.119,0,.49,.205,.32);
  round(g,steel,0,.126,.157,.477,.167,.021);
  round(g,rubber,0,.128,.173,.462,.151,.015);
  round(g,iron,-.131,.136,.184,.145,.079,.008);
  for(let i=0;i<8;i++) box(g,steel,-.187+i*.016,.136,.189,.004,.058,.002);
  const illuminatedScale=amber.clone();
  round(g,illuminatedScale,.040,.152,.186,.122,.033,.007);
  for(let i=0;i<12;i++) box(g,rubber,-.011+i*.009,.151,.190,.0018,i%3===0?.022:.011,.0015);
  const needle=box(g,red,.055,.152,.192,.0025,.023,.002);
  for(const [x,r] of [[.043,.023],[.155,.044]]){
    const knob=disk(g,iron,x,.093,.202,r,.036);
    knob.rotation.x=Math.PI/2;
    disk(g,steel,x,.093,.222,r*.76,.005).rotation.x=Math.PI/2;
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      box(g,steel,x+Math.cos(a)*r*.92,.093+Math.sin(a)*r*.92,.212,.0028,.0028,.018);
    }
  }
  label(g,'MERIDIAN  /  R-24',-.081,.074,.184,.123,.022);
  for(const x of [-.218,.218]) for(const y of [.065,.188])
    disk(g,steel,x,y,.186,.0046,.004).rotation.x=Math.PI/2;
  for(const x of [-.17,.17]) for(const z of [-.10,.10]) disk(g,rubber,x,.013,z,.027,.027);
  for(let i=0;i<9;i++) box(g,rubber,-.13+i*.032,.222,-.044,.017,.004,.09);
  rod(g,steel,[-.18,.209,-.099],[-.226,.356,-.098],.0055);
  rod(g,steel,[-.226,.356,-.098],[-.235,.389,-.097],.003);
  const cord=new T.CatmullRomCurve3([[.117,.039,-.158],[.192,.016,-.218],[.325,.016,-.245],[.355,.014,-.318]].map(p=>new T.Vector3(...p)));
  mesh(g,new T.TubeGeometry(cord,18,.006,8,false),rubber,0,0,0,1,1,1).name='radio power cord';
  return time=>{
    illuminatedScale.emissiveIntensity=.57+Math.sin(time*5.4)*.16;
    needle.position.x=.055+.020*Math.sin(time*1.8);
  };
}
function couch(g){
  for(const x of [-.93,.93]) for(const z of [-.30,.31]) round(g,edge,x,.075,z,.10,.15,.11);
  round(g,darkFabric,0,.257,0,2.24,.30,.86);
  round(g,darkFabric,0,.58,-.32,2.22,.66,.25);
  for(const x of [-1.02,1.02]){
    round(g,suede,x,.45,.034,.20,.43,.88);
    round(g,stitch,x,.647,.034,.146,.012,.78);
  }
  for(const x of [-.60,0,.60]){
    round(g,suede,x,.427,.104,.581,.155,.612);
    round(g,stitch,x,.41,.407,.555,.011,.009);
    const pillow=round(g,suede,x,.657,-.239,.587,.428,.173);
    pillow.rotation.x=-.13;
    round(g,darkFabric,x,.621,-.146,.539,.012,.011);
  }
  const cushion=round(g,ivory,.74,.678,-.115,.32,.34,.13);
  cushion.rotation.set(-.18,.14,.19);
}
function coffeeTable(g){
  round(g,edge,0,.423,0,1.30,.053,.69);
  for(let i=0;i<4;i++) round(g,i%2?walnut:oak,0,.45,-.25+i*.167,1.29,.038,.163);
  for(const x of [-.53,.53]) for(const z of [-.265,.265]){
    round(g,walnut,x,.21,z,.067,.42,.067).rotation.z=x*.13;
    disk(g,iron,x,.017,z,.038,.020);
  }
  for(const z of [-.265,.265]) round(g,edge,0,.365,z,1.11,.085,.046);
}
function clipboard(g){
  round(g,edge,0,.014,0,.197,.027,.305);
  for(let i=0;i<3;i++) round(g,ivory,0,.029+i*.001,.011,.176,.002,.255);
  round(g,steel,0,.040,-.111,.087,.023,.043);
  rod(g,iron,[-.039,.055,-.109],[.039,.055,-.109],.005);
  const form=label(g,'INSPECTION',0,.035,-.058,.138,.030,{color:'#343c38',back:'#dfd3b2'});
  form.rotation.x=-Math.PI/2;
  for(let i=0;i<7;i++) box(g,steel,.004,.034,-.031+i*.022,.124,.001,.0018);
}
function shelf(g){
  for(const x of [-.47,.47]) for(const z of [-.18,.18])
    round(g,edge,x,.925,z,.044,1.85,.044);
  for(const y of [.176,.63,1.08,1.53,1.83]){
    round(g,oak,0,y,0,1,.039,.42);
    round(g,edge,0,y-.024,.192,.95,.042,.023);
  }
  for(const x of [-.38,.38])
    rod(g,steel,[x,.18,-.211],[-x,1.79,-.211],.009);
  for(const x of [-.469,.469]) for(const y of [.72,1.18,1.63])
    disk(g,steel,x,y,.204,.008,.009).rotation.x=Math.PI/2;
}
function toolCart(g){
  for(const x of [-.338,.338]) for(const z of [-.19,.19]){
    disk(g,steel,x,.125,z,.026,.071);
    disk(g,rubber,x,.067,z,.063,.042).rotation.z=Math.PI/2;
    disk(g,steel,x+.023,.067,z,.022,.006).rotation.z=Math.PI/2;
    round(g,iron,x,.49,z,.040,.70,.039);
  }
  for(const y of [.25,.54,.86]){
    round(g,red,0,y,0,.76,.085,.47);
    round(g,rubber,0,y+.045,0,.694,.012,.396);
    for(const z of [-.22,.22]) round(g,red,0,y+.048,z,.742,.055,.025);
  }
  for(const z of [-.15,.15]) rod(g,steel,[.35,.83,z],[.50,.98,z],.018);
  rod(g,rubber,[.50,.98,-.15],[.50,.98,.15],.023);
  for(let i=0;i<4;i++) round(g,steel,-.255+i*.084,.915,-.10,.049,.011,.113);
}
function extinguisher(g){
  disk(g,rubber,0,.018,0,.077,.035);
  disk(g,red,0,.224,0,.075,.386);
  mesh(g,'sphere',red,0,.41,0,.075,.068,.075);
  disk(g,steel,0,.472,0,.032,.056);
  round(g,iron,.032,.521,0,.128,.019,.036).rotation.z=-.12;
  round(g,red,.041,.541,0,.108,.015,.028).rotation.z=.13;
  const hose=new T.CatmullRomCurve3([[.017,.495,.028],[-.10,.47,.01],[-.113,.32,.07],[-.058,.22,.077]].map(p=>new T.Vector3(...p)));
  mesh(g,new T.TubeGeometry(hose,24,.010,8,false),rubber,0,0,0,1,1,1);
  round(g,ivory,0,.285,.068,.085,.110,.014);
  label(g,'ABC',0,.301,.076,.071,.033,{color:'#793c30',back:'#dfd3b2'});
  for(let i=0;i<4;i++) box(g,iron,0,.277-i*.012,.076,.051,.002,.001);
}
function workLamp(g){
  disk(g,iron,0,.025,0,.109,.050);
  disk(g,steel,0,.055,0,.058,.019);
  const elbow=[.082,.372,0],head=[-.095,.535,0];
  for(const z of [-.025,.025]){
    rod(g,steel,[.012,.057,z],[elbow[0],elbow[1],z],.012);
    rod(g,iron,[elbow[0],elbow[1],z],[head[0],head[1],z],.014);
  }
  for(const [x,y] of [[.012,.081],elbow,head])
    disk(g,ochre,x,y,0,.020,.065).rotation.x=Math.PI/2;
  const shade=new T.LatheGeometry([
    new T.Vector2(.095,0),new T.Vector2(.10,.019),new T.Vector2(.079,.095),
    new T.Vector2(.041,.142),new T.Vector2(.028,.146),
  ],32);
  const lamp=mesh(g,shade,ochre,-.105,.434,.015,1,1,1);
  lamp.rotation.z=-.31;
  disk(g,amber,-.105,.436,.015,.083,.007).rotation.z=-.31;
}
function chair(g){
  for(const x of [-.193,.193]) for(const z of [-.183,.175]){
    round(g,walnut,x,.22,z,.051,.44,.054).rotation.x=z*.32;
  }
  round(g,edge,0,.44,0,.452,.088,.445);
  round(g,oak,0,.483,0,.464,.033,.455);
  for(const x of [-.193,.193]){
    const upright=round(g,walnut,x,.672,-.198,.048,.453,.049);
    upright.rotation.x=-.135;
  }
  for(const y of [.64,.76,.875]) round(g,oak,0,y,-.21,.432,.078,.034);
  for(const z of [-.17,.17]) round(g,edge,0,.242,z,.397,.041,.044);
}
function bench(g){
  for(const x of [-.58,.58]){
    for(const z of [-.24,.21]) rod(g,iron,[x,0,z],[x,.447,z*.86],.026);
    rod(g,iron,[x,.41,-.195],[x,.842,-.276],.022);
    rod(g,iron,[x,.39,-.25],[x,.39,.24],.019);
    rod(g,iron,[x,.436,.17],[x,.572,.17],.017);
    rod(g,iron,[x,.575,-.22],[x,.575,.20],.024);
  }
  for(let i=0;i<5;i++) round(g,i%2?walnut:oak,0,.442,-.191+i*.094,1.53,.042,.087);
  for(let i=0;i<3;i++) round(g,oak,0,.64+i*.092,-.243-i*.010,1.53,.082,.043);
}
function planter(g){
  const profile=[new T.Vector2(.156,0),new T.Vector2(.184,.034),new T.Vector2(.238,.326),new T.Vector2(.238,.368),new T.Vector2(.211,.368)];
  mesh(g,new T.LatheGeometry(profile,36),ceramic,0,0,0,1,1,1);
  disk(g,soil,0,.337,0,.211,.028);
  disk(g,ceramic,0,.029,0,.196,.020);
  for(let i=0;i<11;i++){
    const a=i*2.39996,h=.57+(i%5)*.107,r=.101+(i%4)*.071;
    const x=Math.sin(a)*r,z=Math.cos(a)*r;
    rod(g,foliage[1],[0,.335,0],[x,h,z],.009);
    const leaf=mesh(g,'sphere',foliage[i%3],x,h-.010,z,.12,.18,.025);
    leaf.rotation.set(.54*Math.sin(a),a,.62*Math.cos(a));
    rod(g,foliage[2],[x,h-.10,z],[x+Math.sin(a)*.048,h+.12,z+Math.cos(a)*.026],.0022);
  }
}
function stool(g){
  for(let i=0;i<4;i++){
    const a=(i+.5)*Math.PI*.5,x=Math.sin(a),z=Math.cos(a);
    rod(g,iron,[x*.263,.022,z*.263],[x*.145,.716,z*.145],.021);
    disk(g,rubber,x*.263,.012,z*.263,.027,.024);
  }
  const hoop=mesh(g,new T.TorusGeometry(.198,.011,10,32),steel,0,.312,0,1,1,1);
  hoop.rotation.x=Math.PI/2;
  disk(g,iron,0,.714,0,.196,.061);
  disk(g,walnut,0,.758,0,.204,.043);
  disk(g,oak,0,.783,0,.197,.014);
}
function crate(g){
  for(const x of [-.27,.27]) for(const z of [-.22,.22]) round(g,edge,x,.243,z,.057,.486,.055);
  for(let i=0;i<4;i++){
    const y=.075+i*.114,wood=i%2?walnut:oak;
    for(const z of [-.233,.233]) round(g,wood,0,y,z,.64,.103,.032);
    for(const x of [-.302,.302]) round(g,wood,x,y,0,.032,.103,.448);
  }
  for(const z of [-.179,-.059,.059,.179]) round(g,walnut,0,.033,z,.57,.037,.112);
  for(const z of [-.249,.249]) for(const x of [-.253,.253]) for(const y of [.08,.423])
    disk(g,steel,x,y,z,.007,.004).rotation.x=Math.PI/2;
  round(g,edge,0,.388,.252,.121,.036,.008);
}
function car(g){
  const paint=texturedMaterial(0x6b858a,'metal',{metalness:.54,roughness:.32});
  round(g,iron,0,.47,0,4.18,.32,1.57);
  round(g,paint,0,.674,0,4.48,.61,1.71);
  round(g,paint,1.35,.982,0,1.44,.28,1.65);
  round(g,paint,-1.58,.939,0,1.04,.22,1.65);
  const cabin=new T.Shape();
  cabin.moveTo(-1.02,0);cabin.lineTo(-.69,.56);cabin.lineTo(.49,.56);cabin.lineTo(1.01,0);cabin.closePath();
  mesh(g,new T.ExtrudeGeometry(cabin,{depth:1.44,bevelEnabled:true,bevelSize:.047,bevelThickness:.034,bevelSegments:2}),glass,-.07,1,-.72,1,1,1);
  round(g,paint,-.164,1.546,0,1.30,.092,1.44);
  for(const z of [-.716,.716]) for(const x of [-.54,.24])
    round(g,iron,x,1.242,z,.061,.487,.036).rotation.z=x<0?-.08:.02;
  for(const z of [-.861,.861]){
    for(const x of [-.85,.11,.99]) box(g,iron,x,.76,z,.017,.36,.010);
    for(const x of [-.65,.34]) round(g,steel,x,.888,z,.145,.030,.029);
    round(g,steel,0,.546,z,3.88,.040,.025);
  }
  for(const x of [-1.41,1.43]) for(const z of [-.82,.82]){
    disk(g,rubber,x,.36,z,.354,.207).rotation.x=Math.PI/2;
    const outer=z+Math.sign(z)*.107;
    disk(g,steel,x,.36,outer,.236,.016).rotation.x=Math.PI/2;
    disk(g,iron,x,.36,outer+Math.sign(z)*.010,.173,.014).rotation.x=Math.PI/2;
    for(let i=0;i<5;i++) round(g,steel,x,.36,outer+Math.sign(z)*.02,.045,.31,.020).rotation.z=i*Math.PI/5;
    disk(g,steel,x,.36,outer+Math.sign(z)*.025,.060,.020).rotation.x=Math.PI/2;
  }
  for(const x of [-2.24,2.24]){
    round(g,steel,x,.48,0,.15,.155,1.59);
    for(const z of [-.593,.593])
      round(g,x>0?ivory:red,x,.746,z,.047,.136,.33);
  }
  for(let i=0;i<6;i++) box(g,iron,2.285,.725+i*.019,0,.015,.007,.81);
  for(const z of [-.861,.861]) round(g,paint,.66,1.145,z,.19,.097,.14);
}
function palm(g){
  const trunk=new T.CatmullRomCurve3([[0,0,0],[.079,1.06,.02],[.276,2.4,.02],[.41,3.84,.04]].map(p=>new T.Vector3(...p)));
  for(let i=0;i<26;i++){
    const a=trunk.getPoint(i/26),b=trunk.getPoint((i+1)/26);
    const radius=.154-.054*i/26;
    rod(g,bark,a.toArray(),b.toArray(),radius);
    disk(g,edge,...a,radius*1.02,.013);
  }
  const crown=trunk.getPoint(1);
  for(let i=0;i<12;i++){
    const a=i*2.39996,length=1.45+(i%4)*.22;
    const path=new T.CatmullRomCurve3([crown,crown.clone().add(new T.Vector3(Math.cos(a)*.53,.53,Math.sin(a)*.53)),
      crown.clone().add(new T.Vector3(Math.cos(a)*length,i%3*.24-.45,Math.sin(a)*length))]);
    mesh(g,new T.TubeGeometry(path,14,.015,7,false),foliage[1],0,0,0,1,1,1);
    for(let j=2;j<12;j++){
      const at=path.getPoint(j/13);
      const wide=Math.sin(Math.PI*j/13)*.35;
      for(const side of [-1,1]){
        const leaf=mesh(g,'sphere',foliage[(i+j)%3],at.x+side*Math.sin(a)*wide*.56,at.y-.05,
          at.z-side*Math.cos(a)*wide*.56,.051,wide,.012);
        leaf.rotation.set(side*.53,-a,side*.85);
      }
    }
  }
  for(let i=0;i<4;i++) mesh(g,'sphere',bark,crown.x+Math.sin(i*2)*.133,crown.y-.046,crown.z+Math.cos(i*2)*.133,.081,.103,.084);
}

export const builtProps={
  radio:{name:'Vintage radio transceiver',build:radio},
  homeCouch:{name:'Upholstered sofa',build:couch},
  homeTable:{name:'Wooden coffee table',build:coffeeTable},
  clipboard:{name:'Clipboard',build:clipboard},
  shelf:{name:'Wooden display shelves',build:shelf},
  workCart:{name:'Industrial tool cart',build:toolCart},
  fireExtinguisher:{name:'Fire extinguisher',build:extinguisher},
  workLamp:{name:'Industrial pipe lamp',build:workLamp},
  woodenChair:{name:'Painted wooden chair',build:chair},
  bench:{name:'Park bench',build:bench},
  planter:{name:'Potted plant',build:planter},
  stool:{name:'Metal café stool',build:stool},
  crate:{name:'Wooden crate',build:crate},
  car:{name:'Sedan',build:car},
  palm:{name:'Palm tree',build:palm},
};
export function placeBuiltProp(group,id,position=[0,0,0],yaw=0,size){
  const anchor=new T.Group();
  const model=new T.Group();
  const animate=builtProps[id].build(model);
  const bounds=new T.Box3();
  for(const child of model.children) if(child.name!=='radio power cord') bounds.union(new T.Box3().setFromObject(child,true));
  const span=bounds.getSize(new T.Vector3());
  const center=bounds.getCenter(new T.Vector3());
  const factor=size===undefined?1:size/Math.max(span.x,span.y,span.z);
  model.scale.setScalar(factor);
  model.position.set(-center.x*factor,-bounds.min.y*factor,-center.z*factor);
  anchor.position.fromArray(position);
  anchor.rotation.y=yaw;
  anchor.add(model);
  group.add(anchor);
  return {anchor,animate};
}
