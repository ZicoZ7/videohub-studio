
'use strict';
const paper=(()=>{
const g=document.querySelector('#c').getContext('2d',{alpha:false});
const requestedPalette=new URLSearchParams(location.search).get('palette');
const W=480,H=2560/3,C={ink:'#33271c',muted:'#77634b',orange:'#b74c30',dark:'#493326',gold:'#d7a748',cream:'#f2e9d0',edge:'#907351',red:'#a03d2b',blue:'#6b8b8d',pink:'#daa08c',green:'#4b6849',cardEdge:'#b69b77',stitch:'#9e8462',accentEdge:'#903f28',hot:'#a63d28',window:'#dda891',windowEdge:'#99624b',wash:'#f5e2be',highlight:'#dfb454',gridActive:'#f3d487',gridIdle:'#e8dabb',gridEdge:'#ad7027',rule:'#bca783',storyAccent:'#55633e',storyPale:'#d9ddbb',storyEdge:'#8b9763',storyPrize:'#c79d51'};
const accents={
 'sky-blue':{orange:'#337da6',accentEdge:'#25638a',hot:'#24618a',pink:'#91b8cd',window:'#a9cbda',windowEdge:'#6795ab',highlight:'#abd8ed',gridActive:'#c2e2f2',gridEdge:'#5b9dbf',storyAccent:'#a45b44',storyPale:'#ead0bc',storyEdge:'#b88368',storyPrize:'#d1b35e'},
};
const palette=Object.hasOwn(accents,requestedPalette)?requestedPalette:'orange';
if(palette!=='orange')Object.assign(C,accents[palette]);
window.PAPER_PALETTE=palette;
const rgb=[234,224,195]; // The paper stock and fibers are identical in every palette.
let seed=97152;const rng=()=>{seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296;};
const tex=document.createElement('canvas');tex.width=480;tex.height=854;const tc=tex.getContext('2d'), px=tc.createImageData(480,854);
for(let y=0;y<854;y++)for(let x=0;x<480;x++){let i=(y*480+x)*4,n=(rng()-.5)*15+Math.sin(x*.019+y*.013)*3.4+Math.cos(y*.031-x*.011)*1.8;px.data[i]=rgb[0]+n;px.data[i+1]=rgb[1]+n;px.data[i+2]=rgb[2]+n;px.data[i+3]=255;}
tc.putImageData(px,0,0);
for(let i=0;i<1850;i++){const x=rng()*480,y=rng()*854;tc.strokeStyle=i%4?'rgba(93,63,29,.075)':'rgba(255,252,216,.44)';tc.lineWidth=.25+rng()*.45;tc.beginPath();tc.moveTo(x,y);tc.lineTo(x+rng()*2.4,y+(rng()-.5)*2.4);tc.stroke();}
const box=(x,y,w,h,r=5)=>{g.beginPath();g.roundRect(x,y,w,h,r);};
function fill(x,y,w,h,c,r=4){box(x,y,w,h,r);g.fillStyle=c;g.fill();}
function line(x,y,x2,y2,c=C.edge,w=1.1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill();}
function text(s,x,y,opt={}){g.font=(opt.weight||800)+' '+(opt.size||19)+'px "Arial", sans-serif';g.textAlign=opt.align||'left';g.textBaseline='middle';g.fillStyle=opt.c||C.ink;g.fillText(s,x,y,opt.max||500);}
function card(x,y,w,h,opt={}){
 g.save();g.shadowColor='rgba(55,31,9,.21)';g.shadowOffsetY=opt.shadow??2;g.shadowBlur=opt.shadow??3;fill(x,y,w,h,opt.fill||C.cream,opt.r||6);g.restore();
 box(x+.7,y+.7,w-1.4,h-1.4,opt.r||6);g.strokeStyle=opt.edge||C.cardEdge;g.lineWidth=1.2;g.stroke();
 if(opt.dash!==false){box(x+3.4,y+3.4,w-6.8,h-6.8,Math.max(2,(opt.r||6)-2));g.setLineDash([3.4,2.5]);g.strokeStyle=opt.stitch||C.stitch;g.lineWidth=1.1;g.stroke();g.setLineDash([]);}
}
function tag(s,x,y,w,kind='light',size=14){const dark=kind==='dark',red=kind==='red';card(x,y,w,29,{fill:dark?C.dark:red?C.orange:C.cream,edge:dark?C.ink:red?C.accentEdge:C.cardEdge,stitch:dark?'#c6a779':red?C.cream:C.stitch});text(s,x+w/2,y+15,{size,max:w-20,align:'center',c:dark||red?C.cream:C.ink});}
function coin(x,y,r=11,empty=false){
 g.save();if(!empty){g.shadowColor='rgba(67,43,14,.24)';g.shadowOffsetY=1.6;g.shadowBlur=2;dot(x,y,r,C.gold);g.shadowColor='transparent';dot(x,y,r*.77,'#e6ba5b');}
 g.beginPath();g.arc(x,y,empty?r*.86:r*.71,0,Math.PI*2);g.strokeStyle=empty?'#89744c':'#a47a35';g.lineWidth=empty?1.65:1.1;g.setLineDash(empty?[]:[2,1.6]);g.stroke();g.restore();
}
function worker(x,y,s=1,tone=C.orange){g.save();g.translate(x,y);g.scale(s,s);dot(0,-13,8.5,tone);fill(-10,-2,20,18,tone,6);fill(-10,8,20,8,tone,1);dot(-2.5,-13.2,1.25,C.ink);dot(2.5,-13.2,1.25,C.ink);g.restore();}
function owner(x,y,s=1){
 g.save();g.translate(x,y);g.scale(s,s);
 dot(0,-14,10.5,'#91634d');
 fill(-12,-3,24,20,'#514137',6);fill(-12,7,24,10,'#514137',2);
 g.beginPath();g.moveTo(-4,-3);g.lineTo(0,4);g.lineTo(4,-3);g.fillStyle='#eee0bb';g.fill();
 line(0,5,0,15,'#aa8252',1.2);
 fill(-9,-30,18,11,'#373332',2);fill(-9,-22,18,3,'#c69a51',0);fill(-13,-20,26,3,'#373332',1);
 dot(-3.2,-13,1.15,C.ink);dot(3.2,-13,1.15,C.ink);line(-2,-9,2,-9,'#624135',.8);
 g.restore();
}
function robot(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);line(0,-23,0,-31,C.blue,3);dot(0,-32,3,C.blue);card(-14,-24,28,21,{fill:C.blue,r:4,dash:false,shadow:1});fill(-10,-19,20,11,'#253c39',2);dot(-4,-13.5,2,'#9fddc4');dot(4,-13.5,2,'#9fddc4');fill(-16,-1,32,24,C.blue,3);dot(-5,7,1.9,'#b2dbc7');dot(0,7,1.9,'#a5d1bf');dot(5,7,1.9,C.dark);g.restore();}
function shop(x,y,s=1,k='A',hot=false){g.save();g.translate(x,y);g.scale(s,s);
card(-39,-26,78,69,{fill:hot?C.wash:C.cream});fill(-40,-27,80,14,hot?C.hot:C.orange,3);
for(let i=0;i<7;i++)dot(-34+i*11.3,-13,5.6,hot?C.hot:C.orange);
dot(0,-19,8.2,C.cream);text(k,0,-18.5,{size:11,align:'center'});
fill(-29,2,19,18,C.window,2);box(-27,4,15,14,1);g.strokeStyle=C.windowEdge;g.setLineDash([2,1.5]);g.stroke();g.setLineDash([]);
fill(13,8,14,34,C.dark,2);dot(23,25,1.2,'#d9b87b');g.restore();}
function ledger(x,y,w,title,rows,count,total=false){
 const gutter=17,valueWidth=Math.min(72,w*.21);
 const shown=Math.floor(count+1e-5),h=54+rows.length*27+(total?8:0);card(x,y,w,h);
 text(title,x+14,y+17,{size:10,weight:800,c:C.muted,max:w-28});
 rows.forEach((row,i)=>{if(i>=shown)return;const yy=y+42+i*27;const sum=total&&i===rows.length-1;if(sum)line(x+13,yy-14,x+w-13,yy-14,C.edge);text(row[0],x+14,yy,{size:sum?17:15,weight:sum?850:600,max:w-28-valueWidth-gutter});text(row[1],x+w-14,yy,{size:sum?19:17,c:row[1].startsWith('−')?C.red:sum?C.green:C.ink,align:'right',max:valueWidth});});
}
function clear(){g.setTransform(1.5,0,0,1.5,0,0);g.drawImage(tex,0,0,W,H);}
function finish(){g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.14;g.drawImage(tex,0,0,W,H);g.restore();}
return {g,W,H,C,box,fill,line,dot,text,card,tag,coin,worker,owner,robot,shop,ledger,clear,finish};
})();
