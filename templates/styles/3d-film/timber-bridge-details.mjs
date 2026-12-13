// Reusable construction detailing for the 3D Film timber bridge set.
// Geometry is authored at bridge scale so nails, saw lines and bolt washers
// remain legible in portrait inserts without becoming oversized in wides.
export function addTimberBridgeDetails(T, group, {mesh, box, metal, timber, darkWood, water, deckTop=.78, logSides=true, joints=true}) {
  const groove = new T.MeshStandardMaterial({color:0x46392f, roughness:.94});
  const paleGrain = new T.MeshStandardMaterial({color:0x9a7a59, roughness:.87});
  const ironHead = new T.MeshStandardMaterial({color:0x293238, roughness:.4, metalness:.62});
  const ring = new T.MeshStandardMaterial({color:0x624d3d, roughness:.92});
  const rippleMat = new T.MeshStandardMaterial({color:0x6d9ba0, roughness:.31, metalness:.18});
  const grain = new T.Group(); group.add(grain);

  // Saw kerfs and shallow grain run along every hand-cut deck plank.
  for(let i=0;i<31;i++){
    const z=-4.5+i*.30;
    for(const x of [-.56,-.22,.26,.59]){
      box(grain, i%4===0?paleGrain:groove, x,deckTop+.001,z,.009,.002,.236);
    }
    // Four small forged nail heads seat the board to the two stringers.
    for(const x of [-.70,-.48,.48,.70]){
      const nail=mesh(grain,'cylinder',ironHead,x,deckTop+.003,z+(x<0?-.073:.073),.008,.004,.008);
      nail.rotation.x=Math.PI/2;
      box(grain,groove,x,deckTop+.006,z+(x<0?-.073:.073),.012,.001,.001);
      box(grain,groove,x,deckTop+.006,z+(x<0?-.073:.073),.001,.001,.012);
    }
    if(i%4===1 || i%7===0){
      const knot=mesh(grain,'sphere',ring,((i*7)%9-4)*.13,deckTop+.003,z,.072,.006,.034);
      knot.rotation.y=(i%3)*.21;
      mesh(grain,'sphere',groove,knot.position.x,deckTop+.006,z,.025,.003,.012);
    }
  }

  // Split bark ridges and oval knots break up the uniform cylindrical logs.
  if(logSides) for(const x of [-.86,.86]){
    for(let i=0;i<13;i++){
      const z=-4.4+i*.72;
      const stripe=mesh(grain,'cylinder',i%3===0?darkWood:timber,x+(x<0?-.245:.245),.49,z,.018,.025,.34);
      stripe.rotation.x=Math.PI/2;
      if(i%3===1){
        const knot=mesh(grain,'sphere',ring,x+(x<0?-.273:.273),.52,z,.050,.021,.082);
        knot.rotation.x=Math.PI/2;
        mesh(grain,'sphere',groove,x+(x<0?-.292:.292),.52,z,.020,.010,.038).rotation.x=Math.PI/2;
      }
    }
  }

  // Washers and square-cut pegs make the actual beam-to-post contacts readable.
  if(joints) for(const z of [-3.15,0,3.15]) for(const x of [-.72,.72]){
    for(const side of [-1,1]){
      const washer=mesh(grain,'cylinder',ironHead,x+side*.118,.48,z,.052,.012,.052);
      washer.rotation.z=Math.PI/2;
      mesh(grain,'cylinder',metal,x+side*.13,.48,z,.020,.015,.020).rotation.z=Math.PI/2;
      const peg=mesh(grain,'cylinder',timber,x,.595,z,.043,.035,.043);
      peg.rotation.x=Math.PI/2;
    }
  }

  // Moving shallow current marks give the river direction and scale; the caller
  // can offset this group downstream on each frame without random state.
  const current=new T.Group(); group.add(current);
  for(let i=0;i<42;i++){
    const x=((i*17)%37-18)*.67;
    const z=((i*11)%17-8)*.43;
    const length=.18+(i%5)*.095;
    const ripple=box(current, i%4===0?rippleMat:water, x,-.124,z,length,.003,.012);
    ripple.rotation.y=(i%3-1)*.045;
  }
  return {grain,current};
}
