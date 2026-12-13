import {Group,Vector3} from 'three';

// Coral has her own long-legged model instead of using the short shorebird silhouette.
export function makeViceAnimal(spec,options,{oval,tube}){
  const root=new Group(),flap=options.pose==='flight',walking=options.pose==='move';
  const phase=2*Math.PI*(options.phase??0), step=Math.sin(phase), bob=walking?step*1.4:0;
  const {coat,marks}=spec;
  const legTone='#c77677', dark='#4e344b';
  const stroke=(group,color,coords,radii,finish)=>tube(group,coords.map(p=>new Vector3(...p)),radii,color,finish,19,16);
  oval(root,coat,-7,48+bob,0,19,12,11,'feather');
  stroke(root,coat,[[6,51+bob,0],[15,62+bob,0],[8,77+bob,0],[13,89+bob,0],[21,89+bob,0]],
    [5.1,4.6,3.7,3.2,3.1],'feather');
  oval(root,coat,21,89+bob,0,7,6.1,5.6,'feather');
  stroke(root,'#f5a299',[[26,88+bob,0],[33,87+bob,0],[36,82+bob,0]],[3.95,3.8,2.6],'leather');
  stroke(root,dark,[[33.4,85.9+bob,0],[36,82.1+bob,0],[37,79+bob,0]],[2.7,2,.15],'leather');
  for(const side of [-1,1]){
    oval(root,dark,24.5,90.5+bob,side*4.64,1.4,options.blink?.24:1.35,.66,'matte');
    const wing=new Group();
    wing.position.set(-4,50+bob,side*6);
    wing.rotation.x=side*(flap?.4+step*.85:.21);
    root.add(wing);
    oval(wing,marks,-7,-1,side*2,15.5,7.2,5.5,'feather');
    for(let i=0;i<5;i++) stroke(wing,i%2?coat:marks,
      [[-7,-i*.89,side*2],[-17,-i*.93-1,side*(flap?5+i*2:5)],[-26-i*1.5,-i*.84-3,side*(flap?12+i*2:3)]],
      [2.5,1.95,.2],'feather');
    const stride=walking?side*step*9:0;
    const toe=flap?-28:stride;
    const lift=flap?22:walking?Math.max(0,stride)*.5:0;
    stroke(root,legTone,[[side*2,42+bob,side*3],[-4+stride*.55,21+lift/2,side*3.5],[toe,2+lift,side*3.5]],
      [2,1.5,1],'skin');
    oval(root,legTone,toe+1.8,1.2+lift,side*3.5,3.8,1.15,2.1,'skin');
  }
  return root;
}

