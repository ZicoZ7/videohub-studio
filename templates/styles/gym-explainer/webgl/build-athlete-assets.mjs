
import * as fs from 'node:fs';
import * as path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const src=path.join(here,'athlete-source');
const args=process.argv.slice(2), verify=args.includes('--verify');
const T=await import(pathToFileURL(args.find(x=>x!=='--verify') || path.join(here,'vendor','three.module.js')));
const V=(...x)=>new T.Vector3(...x), Q=()=>new T.Quaternion();
const raw=(name)=>fs.readFileSync(path.join(src,name),'utf8');
const skel=JSON.parse(raw('default.mhskel')), original=JSON.parse(raw('default_weights.mhw')).weights;
const obj=raw('base.obj');const coords=[...obj.matchAll(/^v +(.+)$/gm)].map(m=>V(...m[1].trim().split(/\s+/).map(Number)));
const mesh={body:[],tights:[],eyes:[]};let group='';
for(const line of obj.split(/\r?\n/)){
 if(line.startsWith('g '))group=line.trim().slice(2);
 if(line.startsWith('f ')&&(group==='body'||group==='helper-tights'||/^helper-[lr]-eye$/.test(group))){
    const f=line.trim().split(/\s+/).slice(1).map(x=>+x.split('/')[0]-1);
    const dst=group==='body'?mesh.body:group==='helper-tights'?mesh.tights:mesh.eyes;
    for(let j=1;j<f.length-1;j++)dst.push(f[0],f[j],f[j+1]);
 }
}
const B=[];
function add(id,a,b){B.push({id,a:V(...a),b:V(...b)});}
add('trunk',[0,.87,0],[0,1.53,0]);add('head',[0,1.52,0],[0,1.82,0]);
for(const s of [-1,1]){
 add('upper'+s,[s*.205,1.48,0],[s*.256,1.762,0]);
 add('lower'+s,[s*.256,1.762,0],[s*.308,2.012,0]);
 add('hand'+s,[s*.308,2.012,0],[s*.312,2.072,0]);
 add('thigh'+s,[s*.104,.947,0],[s*.120,.513,.016]);
 add('shin'+s,[s*.120,.513,.016],[s*.134,.104,.003]);
 add('shoe'+s,[s*.134,.104,.003],[s*.138,.068,.145]);
}
function kind(name){
 const s=name.endsWith('.L')?1:-1;
 if(/^upperarm/.test(name))return 'upper'+s;
 if(/^lowerarm/.test(name))return 'lower'+s;
 if(/^(wrist|finger|metacarpal)/.test(name))return 'hand'+s;
 if(/^upperleg/.test(name))return 'thigh'+s;
 if(/^lowerleg/.test(name))return 'shin'+s;
 if(/^(foot|toe)/.test(name))return 'shoe'+s;
 if(/^(neck0[23]|head|jaw|eye|oris|oculi|orbicularis|risorius|levator|special|temporalis|tongue|cheek)/.test(name))return 'head';
 return 'trunk';
}
const weight0=coords.map(()=>Array(B.length).fill(0));
for(const [name,rows] of Object.entries(original)){
 const i=B.findIndex(b=>b.id===kind(name));
 for(const [v,w] of rows) if(weight0[v])weight0[v][i]+=w;
}
function compile(sex){
 const pos=coords.map(v=>v.clone());
 for(const [name,f] of [['caucasian-'+sex+'-young',1],['universal-'+sex+'-young-maxmuscle-averageweight',sex==='male'?.94:.85]]){
  for(const line of raw(name+'.target').split(/\r?\n/)){if(!/^\d+\s/.test(line))continue;const [n,a,b,c]=line.trim().split(/\s+/).map(Number);pos[n].addScaledVector(V(a,b,c),f);}
 }
 const unique=new Set(mesh.body),min=Math.min(...[...unique].map(i=>pos[i].y)),max=Math.max(...[...unique].map(i=>pos[i].y));
 const scale=1.84/(max-min), meshPos=pos.map(p=>V(p.x*scale,(p.y-min)*scale,p.z*scale));
 function joint(key,where='head'){const k=skel.bones[key]?.[where];const l=skel.joints[k];if(!l)throw Error(key+' '+where);const p=V();for(const i of l)p.add(meshPos[i]);return p.multiplyScalar(1/l.length);}
 const twist={};
 for(const [j,b] of B.entries()){
  const side=b.id.endsWith('-1')?'R':'L';
  let a,z;
  if(b.id.startsWith('upper')){a=joint('upperarm01.'+side);z=joint('lowerarm01.'+side);}
  if(b.id.startsWith('lower')){a=joint('lowerarm01.'+side);z=joint('wrist.'+side);}
  if(b.id.startsWith('hand')){a=joint('wrist.'+side);z=joint('finger3-1.'+side,'tail');}
  if(b.id.startsWith('thigh')){a=joint('upperleg01.'+side);z=joint('lowerleg01.'+side);}
  if(b.id.startsWith('shin')){a=joint('lowerleg01.'+side);z=joint('foot.'+side);}
  if(b.id.startsWith('shoe')){a=joint('foot.'+side);z=joint('toe1-2.'+side,'tail');}
  if(b.id==='head'){a=joint('head');z=joint('head','tail');}
  if(b.id==='trunk'){a=joint('spine05');z=joint('neck01');}
  const u=z.clone().sub(a).normalize(),d=b.b.clone().sub(b.a),q=Q().setFromUnitVectors(u,d.clone().normalize());
  if(b.id==='head'||b.id==='trunk')q.slerp(Q(),.75);
  const l=d.length()/a.distanceTo(z);
  twist[j]={a,q,u,l:b.id==='head'?.94:Math.min(1.25,Math.max(.84,l)),pt:b.a};
 }
 function weights(i){
  const p=meshPos[i],w=weight0[i].slice();
  if(!w.some(Boolean)){
   let best=0,dist=Infinity;
   for(let j=0;j<B.length;j++){const d=twist[j].a.distanceToSquared(p);if(d<dist){best=j;dist=d;}}w[best]=1;
  }
  const list=w.map((value,j)=>[j,value]).sort((a,b)=>b[1]-a[1]).slice(0,4),sum=list.reduce((a,z)=>a+z[1],0);
  return list.map(([j,y])=>[j,y/sum]);
 }
 const projected=[];
 for(let i=0;i<meshPos.length;i++){
   const p=V(), ws=weights(i);
   for(const [j,w] of ws){if(w<=0)continue; const tr=twist[j],shift=meshPos[i].clone().sub(tr.a);
     shift.addScaledVector(tr.u,(tr.l-1)*shift.dot(tr.u));
     const vec=shift.applyQuaternion(tr.q).add(tr.pt);p.addScaledVector(vec,w);
   }
   projected.push({p,w:ws});
 }
 function surface(faces){
   const index=new Map(),p=[],i=[],w=[],ix=[];
   for(const a of faces){if(!index.has(a)){index.set(a,p.length/3);const {p:x,w:y}=projected[a];p.push(...x.toArray().map(v=>Math.round(v*10000)));i.push(...y.map(a=>a[0]));w.push(...y.map(a=>Math.round(a[1]*255)));}ix.push(index.get(a));}
   const pack=(cls,a)=>Buffer.from(new cls(a).buffer).toString('base64');
   return {p:pack(Int16Array,p),i:pack(Uint8Array,i),w:pack(Uint8Array,w),ix:pack(Uint16Array,ix)};
 }
 const out=JSON.stringify({body:surface(mesh.body),tights:surface(mesh.tights),eyes:surface(mesh.eyes)});
 const dest=path.join(here,'athlete-'+sex+'.json');
 if(verify){if(fs.readFileSync(dest,'utf8')!==out)throw Error(sex+' asset differs from the pinned source rebuild');}
 else fs.writeFileSync(dest,out);
 console.log(sex,verify?'verified':'rebuilt',out.length,mesh.body.length/3,mesh.tights.length/3);
}
compile('male');compile('female');
