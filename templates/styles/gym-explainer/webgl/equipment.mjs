// Original Gym Explainer 3D apparatus. Coordinates are in metres (Y up).
// The host supplies Three.js and adds each returned group to its scene.
export function gymEquipment(T){
 const v=(...a)=>new T.Vector3(...a);
 const mat=(color,roughness=.78)=>new T.MeshStandardMaterial({color,roughness});
 const black=mat('#20252a',.67), rubber=mat('#252b30',.94), gray=mat('#78828a',.71), darkGray=mat('#48545e'), steel=mat('#bbc0bf',.42), ivory=mat('#eee1c6');
 function mesh(parent,geo,m,p){const o=new T.Mesh(geo,m);if(p)o.position.copy(p);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function block(g,w,h,d,x,y,z,m=gray){
  const radius=Math.min(.0064,w*.12,h*.12,d*.12);
  if(radius<.002)return mesh(g,new T.BoxGeometry(w,h,d),m,v(x,y,z));
  const a=w/2-radius,b=h/2-radius,s=new T.Shape();
  s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();
  const geo=new T.ExtrudeGeometry(s,{depth:d-2*radius,steps:1,bevelEnabled:true,bevelSize:radius,bevelThickness:radius,bevelSegments:2});
  geo.translate(0,0,-d/2+radius);
  return mesh(g,geo,m,v(x,y,z));
 }
 function axle(g,a,b,r,m=black,count=24){const o=mesh(g,new T.CylinderGeometry(r,r,1,count),m);placeAxle(o,a,b);return o;}
 function placeAxle(o,a,b){const d=b.clone().sub(a);o.visible=d.lengthSq()>1e-10;if(!o.visible)return;o.position.copy(a).addScaledVector(d,.5);o.scale.y=d.length();o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());}
 function holes(g,x,y0,y1,z,spacing=.075){for(let y=y0;y<y1;y+=spacing){const seat=mesh(g,new T.RingGeometry(.0105,.0155,18),steel,v(x,y,z-.0001));seat.castShadow=false;
 const h=mesh(g,new T.CircleGeometry(.011,18),black,v(x,y,z));h.castShadow=false;}}
 function padded(g,w,h,d,x,y,z){const p=block(g,w,h,d,x,y,z,rubber);
   for(const s of [-1,1])block(g,.006,.005,d*.96,x+s*w*.46,y+h*.51,z,darkGray);
   return p;}
 function stand(g,x,z,h){block(g,.094,h,.094,x,h/2,z);block(g,.138,.085,.70,x,.0425,z,darkGray);block(g,.121,.048,.119,x,h-.029,z,darkGray);holes(g,x,.34,h-.11,z+.0476);}
 function pullUp(){
  const group=new T.Group();const left=v(-.62,2.30,0),right=v(.62,2.30,0);
  stand(group,left.x,0,2.33);stand(group,right.x,0,2.33);
  axle(group,left,right,.021);
  for(const x of [-.36,.36])axle(group,v(x-.095,2.30,0),v(x+.095,2.30,0),.024,rubber);
  block(group,1.20,.083,.099,0,.086,-.25,darkGray);
  return {group,grips:[v(-.36,2.30,0),v(.36,2.30,0)]};
 }
 function barbell(g,length=1.76){
  const bar=new T.Group();g.add(bar);
  axle(bar,v(-length/2,0,0),v(length/2,0,0),.014,black);
  for(const s of [-1,1]){
   for(const [i,r] of [.205,.194,.184].entries()) {
    const x=s*(.64+i*.039);
    axle(bar,v(x-.017,0,0),v(x+.017,0,0),r,black,48);
    axle(bar,v(x-.020,0,0),v(x+.020,0,0),.033,darkGray);
   }
   axle(bar,v(s*.78,0,0),v(s*.83,0,0),.025,steel);
  }
  return bar;
 }
 function benchPress(){
  const group=new T.Group();
  for(const x of [-.57,.57]){stand(group,x,-.48,1.33);block(group,.08,.035,.135,x,1.12,-.43,black);}
  block(group,.087,.058,1.23,0,.082,.04);block(group,.59,.063,.101,0,.038,.58,darkGray);
  for(const z of [-.30,.55])block(group,.081,.38,.094,0,.222,z);
  padded(group,.342,.095,1.26,0,.465,.115);
  const bar=barbell(group);
  const loadMark=mat('#b74d2f',.64);function setLoadMark(on){for(const c of bar.children){if(c.geometry?.parameters?.radiusTop===.205)c.material=on?loadMark:black;}}
  return {group,bar,bedTop:.516,headSeat:v(0,.515,-.39),footFloorY:.02,grips:[-.33,.33],parked:v(0,1.13,-.41),setBar(point){bar.position.copy(point);},setLoadMark};
 }
 function cableStation(ratio=1){
  if(ratio!==1&&ratio!==2)throw Error("Only 1:1 and 2:1 cable routing is supported");
  const group=new T.Group();
  for(const x of [-.39,.39]){stand(group,x,-.23,2.22);block(group,.108,.078,.75,x,.039,-.08,darkGray);}
  block(group,.88,.106,.105,0,2.18,-.23);
  block(group,.84,.078,.112,0,.12,-.23,darkGray);
  for(const x of [-.31,-.14])axle(group,v(x,.19,-.19),v(x,2.09,-.19),.012,steel);
  for(let i=0;i<9;i++)block(group,.259,.043,.19,-.226,.18+i*.049,-.19,black);
  const raised=new T.Group();group.add(raised);
  for(let i=0;i<5;i++)block(raised,.259,.043,.19,-.226,.621+i*.049,-.19,black);
  block(raised,.027,.027,.064,-.274,.716,-.084,steel);
  const pulley=(p,r=.050)=>{const wheel=new T.Group();wheel.position.copy(p);group.add(wheel);const m=mesh(wheel,new T.CylinderGeometry(r,r,.036,32),black,v(0,0,0));m.rotation.x=Math.PI/2;const cap=mesh(wheel,new T.CylinderGeometry(r*.35,r*.35,.040,20),steel,v(0,0,.002));cap.rotation.x=Math.PI/2;return wheel;};
  const top=v(.37,2.093,-.15), other=v(-.225,2.093,-.15);
  pulley(top);pulley(other);
  const moving=ratio===2?pulley(v(-.225,1.05,-.10),.052):null;
  const segments=Array.from({length:4},()=>axle(group,v(0,0,0),v(0,.1,0),.0094,black,14));
  const handle=axle(group,v(-.1,0,0),v(.1,0,0),.014,rubber);
  const initial=v(.38,1.40,.24);
  function setHandle(center,travel=0){
   const rise=Math.max(0,Math.min(.55,travel/ratio));raised.position.y=rise;
   const attachment=v(-.225,.872+rise,-.115);
   placeAxle(handle,center.clone().add(v(-.128,0,0)),center.clone().add(v(.128,0,0)));
   const points=[center.clone(),top,other];
   if(moving){moving.position.y=1.05+rise;points.push(moving.position.clone(),v(.07,2.11,-.10));}
   else points.push(attachment);
   for(let i=0;i<segments.length;i++){if(points[i+1])placeAxle(segments[i],points[i],points[i+1]);else segments[i].visible=false;}
  }
  setHandle(initial,0);
  const trace=mat('#b74d2f',.72);
  function setTrace(on){for(const [i,s] of segments.entries())s.material=on&&(ratio===2?(i===2||i===3):i>=1)?trace:black;}
  return {group,setHandle,initial,ratio,setTrace};
 }
 function nordicBench(){
  const group=new T.Group();block(group,.49,.073,1.09,0,.035,-.21,darkGray);
  padded(group,.445,.102,.43,0,.123,.12);
  block(group,.079,.236,.076,0,.165,-.58,gray);
  axle(group,v(-.23,.275,-.57),v(.23,.275,-.57),.071,rubber);
  return {group,knees:[v(-.105,.19,.1),v(.105,.19,.1)],ankles:[v(-.105,.176,-.54),v(.105,.176,-.54)]};
 }
 function seatedCurl(){
  const group=new T.Group();
  block(group,.65,.073,.76,0,.034,-.10,darkGray);block(group,.113,.48,.111,0,.24,-.15);
  padded(group,.49,.094,.46,0,.49,-.03);
  const back=padded(group,.45,.58,.074,0,.785,-.25);back.rotation.x=-.12;
  stand(group,.45,-.24,1.19);
  for(let i=0;i<12;i++)block(group,.187,.035,.174,.45,.125+i*.043,-.24,black);
  const roller=axle(group,v(-.23,.21,.43),v(.23,.21,.43),.062,rubber);
  const arm=axle(group,v(.25,.47,.22),v(.25,.21,.43),.036,darkGray);
  return {group,seatY:.541,rollerAt(center){placeAxle(roller,center.clone().add(v(-.23,0,0)),center.clone().add(v(.23,0,0)));placeAxle(arm,v(.25,.47,.22),center.clone().add(v(.23,0,0)));}};
 }
 return {pullUp,benchPress,cableStation,nordicBench,seatedCurl,palette:{black,gray,rubber,ivory}};
}
