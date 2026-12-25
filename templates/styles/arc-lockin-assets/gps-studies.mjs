// Arc's native GPS UI/route geometry, adapted from outdoor-workout-view.android.tsx,
// outdoor-route-map.tsx, outdoor-route-art.tsx, outdoor-workout-icon.tsx and arc-logo.ts.
// The cartography, locations and metrics here are synthetic rehearsal data, not personal GPS.
// Offline deterministic vector map: no network tiles or user location required for rendering.
import {prepareArcAssets,drawFloatingArc,drawArcBubble} from './assets.mjs';
import {Colors} from './app-art.mjs';
const ROUTE='#87CEEB', INK='#120D18', W=360, FPS=30;
const studyList=[
 ['gps-run','Outdoor Run - live GPS route',9],
 ['gps-bike','Outdoor Bike - live GPS route',9],
 ['gps-share-run','Outdoor Run - share route',6.5],
 ['gps-share-bike','Outdoor Bike - share route',6.5],
];
export const gpsStudies=Object.fromEntries(studyList.map(([study,label,duration])=>[study,{study,label,duration,fps:FPS,durationInFrames:Math.round(duration*FPS)}]));
const clamp=v=>Math.max(0,Math.min(1,v)), ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const mix=(a,b,t)=>a+(b-a)*t, tau=2*Math.PI;
function round(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
function text(c,v,x,y,size=14,color=Colors.text,weight=700,align='left'){c.font=weight+' '+size+'px Arial,sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillStyle=color;c.fillText(String(v),x,y)}
function sticker(c,v,x,y,size,color='#fff',align='center'){c.save();c.font='900 '+size+'px Arial,sans-serif';c.textBaseline='middle';c.textAlign=align;c.strokeStyle='#000';c.lineWidth=size*.18;c.lineJoin='round';c.lineCap='round';c.fillStyle='#000';c.strokeText(v,x+size*.12,y+size*.2);c.fillText(v,x+size*.12,y+size*.2);c.strokeText(v,x,y);c.fillStyle=color;c.fillText(v,x,y);c.restore()}
function fillPath(c,d,color){c.fillStyle=color;c.fill(new Path2D(d))}
function strokePath(c,d,color,width){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(d))}
function circle(c,x,y,r,color,stroke,width=1){c.beginPath();c.arc(x,y,r,0,tau);if(color){c.fillStyle=color;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
export function drawOutdoorGlyph(c,sport,x,y,size){c.save();c.translate(x,y);c.scale(size/48,size/48);
 const ink='#302326',sole='#FFF0CB',coral='#FF705F',red='#CE4743';
 if(sport==='run'){
 fillPath(c,'M5 27 8 15q1-4 5-2l8 5 4-5q2-2 4 1l7 9 6 3q4 3 3 8l-1 4q-1 4-8 4H12q-9 0-9-7Z',ink);
 fillPath(c,'m6 28 4-13q1-2 3 0l8 6 5-6q1-1 2 1l7 9 7 3q2 2 1 5l-2 3H9l-4-3Z',coral);
 fillPath(c,'M8 23q4 5 9 5 4 0 8 3l-4 4H7l-2-2Z',red);
 fillPath(c,'M32 26q5 3 9 3 2 1 2 4l-3 3H25q0-5 7-10Z','#FF9D87');
 strokePath(c,'m23 24 5-3m-2 7 5-3',sole,2.8);
 fillPath(c,'M5 33q6 3 15 2l23-1-1 4q-1 2-6 2H12q-6 0-7-4Z',sole);
 strokePath(c,'M12 38h8m9 0h8','#E4BB91',1.6);
 }else{
 circle(c,11.5,31,10,ink);circle(c,36.5,31,10,ink);
 circle(c,11.5,31,6.9,null,sole,2.5);circle(c,36.5,31,6.9,null,sole,2.5);
 const frame='m11.5 31 7-12h12l-7 13-12-1m12 1-7-17m20 16-8-17q-1-3 2-3h5';
 strokePath(c,frame,ink,6.5);strokePath(c,frame,coral,3.3);
 const seat='M12 13q0-1 2-1h8q2 0 1 2l-2 2h-7q-2 0-2-3Z';
 fillPath(c,seat,sole);strokePath(c,seat,ink,1.7);circle(c,23.5,32,2.8,red,ink,1.4);circle(c,36.5,31,1.7,'#FF9D87');
 }c.restore()}
function finishFlag(c,x,y,size=24){c.save();c.translate(x-4.5*size/24,y-21*size/24);c.scale(size/24,size/24);
 strokePath(c,'M4.5 21V4','#121212',3.5);
 fillPath(c,'M5 4H20V14H5Z','#fff');
 fillPath(c,'M5 4H10V9H5ZM15 4H20V9H15ZM10 9H15V14H10Z','#121212');
 strokePath(c,'M5 4H20V14H5Z','#121212',2);c.restore()}
const logoPath=new Path2D('M165.438 318.688 L165.562 319.562 L166.562 320.688 L174.562 328.688 L175.562 329.938 L187.062 341.438 L187.938 342.188 L188.812 342.688 L189.562 342.688 L190.438 342.938 L191.688 342.812 L195.562 341.312 L196.188 341.312 L197.562 340.812 L198.188 340.812 L202.062 339.312 L205.188 338.688 L205.562 338.438 L206.312 338.312 L206.688 338.062 L207.062 338.062 L208.938 337.312 L210.062 337.188 L211.312 336.812 L212.812 336.062 L213.188 336.062 L214.688 335.438 L215.312 335.438 L215.812 335.188 L218.312 334.688 L219.688 334.062 L220.062 334.062 L220.688 333.688 L225.188 332.562 L226.562 331.938 L228.188 331.688 L229.812 331.062 L231.312 330.812 L232.438 330.438 L233.562 330.438 L233.688 330.312 L234.938 330.438 L236.062 331.562 L236.438 333.062 L236.562 338.562 L236.438 338.688 L236.438 342.188 L236.312 342.312 L236.312 349.438 L236.812 350.312 L237.312 350.812 L237.812 351.062 L239.312 351.188 L239.438 351.312 L240.688 351.312 L240.812 351.438 L241.188 351.312 L242.938 351.312 L243.062 351.438 L244.438 351.438 L244.562 351.562 L245.312 351.438 L247.062 351.812 L255.438 352.188 L255.562 352.312 L257.688 352.438 L257.812 352.562 L261.562 352.688 L262.562 352.938 L268.312 353.312 L268.438 353.438 L270.812 353.562 L270.938 353.688 L273.062 353.688 L273.188 353.812 L274.562 353.812 L274.688 353.938 L280.312 354.188 L280.438 354.312 L281.812 354.312 L281.938 354.438 L284.062 354.562 L284.188 354.688 L294.562 355.188 L295.438 355.438 L297.812 355.438 L298.812 355.688 L308.438 356.188 L308.562 356.312 L310.812 356.438 L310.938 356.562 L313.938 356.562 L314.062 356.688 L315.312 356.688 L315.438 356.812 L316.938 356.812 L317.938 357.062 L319.438 357.062 L319.562 357.188 L320.438 357.188 L320.562 357.312 L324.188 357.688 L325.188 357.938 L333.562 358.438 L335.062 358.062 L335.938 357.438 L336.938 356.438 L337.188 355.938 L344.688 348.312 L345.062 347.688 L347.812 344.938 L348.438 344.562 L350.188 342.938 L351.688 341.312 L351.688 339.688 L351.312 338.562 L349.938 337.188 L347.562 335.188 L344.438 331.688 L343.438 330.812 L342.812 329.938 L339.438 326.812 L336.812 323.812 L324.312 311.312 L315.188 301.812 L311.438 298.188 L309.188 295.688 L301.562 288.188 L301.312 287.688 L298.688 285.312 L291.688 278.312 L288.312 274.562 L284.688 271.188 L277.562 264.062 L276.438 262.688 L265.312 251.688 L264.438 250.562 L263.812 250.188 L255.438 241.812 L254.438 240.562 L249.938 236.062 L248.812 235.438 L247.562 235.438 L246.812 235.688 L245.812 236.438 L243.562 238.938 L238.312 244.188 L237.688 244.562 L235.312 247.188 L234.562 247.688 L234.438 248.062 L229.688 252.688 L228.562 254.062 L226.812 255.562 L218.562 263.812 L218.062 264.562 L208.688 273.812 L206.562 276.188 L189.062 293.812 L186.438 296.688 L183.312 299.688 L182.562 300.688 L178.812 304.188 L168.812 314.438 L166.938 316.062 L165.812 317.562 Z M202.438 313.312 L202.938 312.312 L205.062 310.188 L206.438 308.562 L210.562 304.438 L211.938 303.312 L220.438 294.812 L222.312 292.812 L223.062 291.688 L230.812 284.188 L232.812 281.938 L243.812 270.938 L246.688 268.312 L247.812 267.812 L248.938 267.812 L249.312 267.938 L271.812 290.562 L272.312 290.812 L273.062 291.562 L273.438 292.188 L283.188 301.812 L285.312 304.188 L289.312 308.062 L290.938 309.938 L300.812 319.812 L301.188 320.438 L302.938 322.062 L304.938 324.312 L308.688 327.938 L308.938 328.438 L311.562 330.812 L311.938 331.438 L311.938 332.188 L311.562 333.188 L310.812 333.562 L305.812 333.438 L305.688 333.312 L302.688 333.188 L300.938 332.812 L294.438 332.438 L292.438 332.062 L290.688 332.062 L290.562 331.938 L287.438 331.688 L287.312 331.562 L285.562 331.562 L285.438 331.438 L284.188 331.438 L284.062 331.312 L281.688 331.312 L281.562 331.188 L275.812 331.062 L275.688 330.938 L274.062 330.938 L273.938 330.812 L272.688 330.812 L272.562 330.688 L269.312 330.562 L269.188 330.438 L268.062 330.438 L267.938 330.312 L266.312 330.312 L265.312 330.062 L263.188 329.938 L261.188 329.312 L260.062 328.188 L259.562 327.188 L259.562 323.312 L259.688 323.188 L259.562 311.188 L259.688 311.062 L259.688 303.062 L259.812 302.938 L259.812 301.312 L259.312 299.688 L258.688 299.188 L257.938 298.938 L255.938 299.188 L253.438 300.188 L251.688 300.562 L250.188 301.188 L248.562 301.438 L247.188 302.062 L245.938 302.312 L244.312 302.938 L242.938 303.188 L241.438 303.812 L240.688 303.938 L240.312 304.188 L239.062 304.438 L236.438 305.312 L235.688 305.312 L235.188 305.562 L234.812 305.562 L234.438 305.812 L233.688 305.938 L233.312 306.188 L232.562 306.312 L230.312 307.188 L227.938 307.562 L225.938 308.312 L225.562 308.312 L225.188 308.562 L224.812 308.562 L224.062 308.938 L222.688 309.188 L221.438 309.812 L220.938 309.812 L218.062 310.812 L217.562 310.812 L217.062 311.062 L214.562 311.562 L210.188 313.312 L209.812 313.312 L209.312 313.562 L207.562 313.688 L205.188 314.938 L204.062 314.938 L203.062 314.438 L202.562 313.938 Z M222.438 156.562 L218.438 160.938 L217.438 161.812 L216.562 162.938 L213.438 165.938 L212.438 167.188 L210.562 168.562 L209.562 169.562 L208.938 170.688 L209.188 172.062 L210.062 173.312 L210.562 173.688 L211.812 175.188 L216.062 179.062 L221.312 184.438 L225.562 188.562 L226.188 188.938 L229.812 192.688 L232.062 194.562 L232.312 195.438 L232.812 196.188 L232.812 196.562 L232.438 197.062 L231.562 197.062 L231.438 197.188 L225.062 197.312 L224.938 197.188 L219.812 197.188 L219.688 197.062 L200.438 197.062 L200.312 197.188 L199.688 197.188 L198.688 197.688 L197.938 198.688 L197.688 199.562 L197.812 205.312 L197.688 205.438 L197.688 217.812 L197.562 218.312 L197.812 218.938 L198.812 219.812 L199.562 220.062 L202.812 220.062 L202.938 219.938 L204.812 219.938 L204.938 220.062 L210.812 220.062 L210.938 219.938 L223.688 219.938 L223.812 220.062 L254.562 219.938 L254.688 220.062 L257.062 220.188 L259.062 221.312 L265.062 226.812 L278.062 239.938 L279.562 241.688 L298.188 260.188 L299.562 260.938 L301.312 260.938 L302.188 260.438 L308.938 253.188 L314.938 247.562 L315.438 246.438 L315.312 244.938 L315.188 244.562 L314.062 243.312 L312.188 241.562 L310.688 240.438 L307.438 237.188 L306.438 235.938 L300.062 229.562 L295.688 225.562 L291.938 221.688 L291.812 220.562 L292.562 219.938 L293.188 219.938 L293.312 219.812 L293.938 219.938 L297.812 219.938 L297.938 219.812 L301.312 219.812 L301.438 219.938 L312.188 219.938 L312.312 219.812 L313.688 219.812 L313.812 219.938 L321.188 219.938 L321.812 219.812 L321.938 219.938 L322.688 219.938 L322.812 219.812 L325.062 219.812 L325.438 219.688 L326.062 219.188 L326.438 218.438 L326.438 217.812 L326.562 217.688 L326.562 216.188 L326.438 216.062 L326.438 200.812 L326.562 200.688 L326.562 199.438 L326.188 198.188 L325.312 197.312 L324.562 197.062 L302.312 197.062 L302.188 197.188 L294.062 197.062 L293.438 197.188 L292.812 196.938 L292.438 196.562 L292.312 196.062 L292.688 194.438 L295.188 192.062 L295.438 191.562 L297.688 189.312 L298.312 188.938 L303.438 184.062 L307.062 180.188 L307.438 179.562 L311.688 175.312 L312.938 174.312 L315.188 171.812 L315.688 171.062 L315.688 170.312 L314.688 168.812 L313.312 167.188 L306.688 160.938 L303.062 157.312 L301.312 155.312 L299.812 155.188 L298.562 155.688 L293.438 161.312 L288.938 165.688 L286.312 168.562 L281.562 173.062 L279.812 175.188 L278.188 176.812 L277.812 176.938 L276.688 177.938 L275.562 179.312 L274.562 179.438 L273.812 178.812 L273.562 178.312 L273.562 167.562 L273.688 167.438 L273.688 164.312 L273.562 164.188 L273.688 163.562 L273.688 161.562 L273.562 161.438 L273.562 160.812 L273.688 160.688 L273.688 149.438 L273.562 149.312 L273.562 148.562 L273.688 148.438 L273.688 146.562 L273.562 146.438 L273.562 145.688 L273.188 144.688 L272.438 144.188 L271.562 144.188 L271.438 144.062 L267.562 144.062 L266.312 144.312 L264.938 144.188 L264.812 144.312 L252.438 144.438 L252.312 144.562 L251.688 144.562 L250.938 144.938 L250.188 146.312 L250.188 155.188 L250.312 155.312 L250.312 173.812 L250.188 173.938 L250.188 175.812 L250.312 175.938 L250.312 177.688 L250.062 178.562 L249.438 179.188 L248.812 179.312 L248.438 179.188 L247.062 177.688 L245.688 176.562 L240.188 170.812 L239.688 170.562 L237.812 168.812 L234.312 164.938 L229.562 160.312 L229.188 159.688 L226.062 156.562 L224.812 155.688 L223.938 155.688 Z');
function brandLogo(c,x,y,w=25,h=29){c.save();c.translate(x,y);c.scale(w/238,h/279);c.translate(-148,-125);c.lineWidth=25;c.lineJoin='round';c.strokeStyle='#000';c.fillStyle='#000';c.save();c.translate(16,24);c.stroke(logoPath);c.fill(logoPath,'evenodd');c.restore();c.stroke(logoPath);c.fillStyle='#fafafa';c.fill(logoPath,'evenodd');c.restore()}
function shareGlyph(c,x,y){strokePath(c,'M'+x+' '+(y+8)+'v8q0 2 2 2h13q2 0 2-2v-8','#000',1.8);strokePath(c,'M'+(x+8.5)+' '+(y+12)+'V'+y+'m-4 4 4-4 4 4','#000',1.8)}
function photoGlyph(c,x,y){round(c,x,y,18,15,2,null,'#fafafa');circle(c,x+5,y+5,1.8,'#fafafa');strokePath(c,'M'+(x+2)+' '+(y+13)+'l5-4 3 2 4-5 3 5','#fafafa',1.5)}
function button(c,label,x,y,w,h=46,primary=false,tap=0,icon){round(c,x,y,w,h,13,primary?ROUTE:'rgba(0,0,0,.1)',primary?ROUTE:'rgba(255,255,255,.12)');
 if(tap>0){c.save();c.beginPath();c.roundRect(x,y,w,h,13);c.clip();circle(c,x+w/2,y+h/2,6+58*tap,primary?'rgba(0,0,0,'+(.18*(1-tap))+')':'rgba(255,255,255,'+(.19*(1-tap))+')');c.restore()}
 if(icon==='share'){shareGlyph(c,x+w/2-42,y+h/2-9);text(c,label,x+w/2+12,y+h/2,14,'#000',800,'center')}
 else if(icon==='photo'){photoGlyph(c,x+w/2-48,y+h/2-7);text(c,label,x+w/2+12,y+h/2,14,Colors.text,800,'center')}
 else text(c,label,x+w/2,y+h/2,14,primary?'#000':Colors.text,800,'center');
}
const PARK_TRAIL=[[305,267],[325,249],[343,220],[365,204],[390,175],[414,120]];
const GREENWAY=[[414,470],[444,448],[475,427],[492,406],[515,375]];
const RUN=[[122,558],[122,480],[205,480],[205,375],[305,375],...PARK_TRAIL,[515,120],[515,214],[575,214],[575,375],[515,375],[515,470],[414,470],[414,555],[305,555],[305,650],[195,650],[195,555]];
const BIKE=[[195,650],[195,555],[305,555],[305,470],...GREENWAY,[515,267],[650,267],[810,267],[810,160],[910,160],[910,380],[810,380],[810,530],[650,530],[515,530]];
const HORIZONTAL=[120,214,267,375,470,480,530,555,650,735], VERTICAL=[38,122,195,205,305,414,515,575,650,810,910,1000];
const RIVER=Path2D?new Path2D('M670 -60C610 100 643 182 702 289S754 445 711 560S655 733 710 870L788 870C734 742 749 650 792 550S821 389 761 282S689 105 747 -60Z'):null;
const parkPolygon=new Path2D('M218 287L286 287L286 355L218 355ZM325 139H397V249H325ZM425 290H497V356H425ZM40 582H175V638H40Z');
function linePoints(c,p,width,color){if(p.length<2)return;c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function pathAt(points,p){p=clamp(p);const lengths=points.slice(1).map((b,i)=>Math.hypot(b[0]-points[i][0],b[1]-points[i][1])),total=lengths.reduce((a,b)=>a+b,0);let rem=p*total;const line=[points[0]];
 for(let i=0;i<lengths.length;i++){if(rem>=lengths[i]){line.push(points[i+1]);rem-=lengths[i]}else{const a=points[i],b=points[i+1],f=lengths[i]?rem/lengths[i]:0;line.push([mix(a[0],b[0],f),mix(a[1],b[1],f)]);break}}
 return {line,last:line.at(-1),total,p}}
function mapBase(c){c.fillStyle='#1b2024';c.fillRect(-1000,-1200,3500,3500);
 c.fillStyle='#182a23';c.fill(parkPolygon);c.fillStyle='#182d37';c.fill(RIVER);
 // Deterministic footprints and blocks from a synthetic city grid.
 for(let yi=0;yi<HORIZONTAL.length-1;yi++)for(let xi=0;xi<VERTICAL.length-1;xi++){
 const l=VERTICAL[xi]+8,r=VERTICAL[xi+1]-8,t=HORIZONTAL[yi]+8,b=HORIZONTAL[yi+1]-8;
 if(r-l<26||b-t<25||l>620&&l<790)continue;
 const cx=(l+r)/2,cy=(t+b)/2;
 if((cx>218&&cx<286&&cy>287&&cy<355)||(cx>325&&cx<397&&cy>139&&cy<249)||(cx>425&&cx<497&&cy>290&&cy<356)||(cx<175&&cy>582&&cy<638))continue;
 for(let row=0;row<3;row++)for(let col=0;col<3;col++){
 const cellW=(r-l)/3,cellH=(b-t)/3,seed=(xi*19+yi*37+row*11+col*17)%7;
 const ww=cellW*(.57+seed*.035),hh=cellH*(.5+((seed+3)%7)*.045);
 c.fillStyle=['#293136','#252d32','#30373a'][seed%3];c.fillRect(l+col*cellW+3,t+row*cellH+3,ww-3,hh-3);
 }
 }
 // Road casings and faces align exactly with the GPS polyline control points.
 for(const y of HORIZONTAL){const major=[120,267,375,530,650].includes(y),w=major?12:6;linePoints(c,[[-90,y],[670,y]],w+3,'#15191b');linePoints(c,[[-90,y],[670,y]],w,major?'#3b4146':'#30363b');linePoints(c,[[810,y],[1100,y]],w+3,'#15191b');linePoints(c,[[810,y],[1100,y]],w,major?'#3b4146':'#30363b')}
 for(const x of VERTICAL){if(x>650&&x<810)continue;const major=[122,305,515,650,810].includes(x),w=major?10:6;linePoints(c,[[x,-70],[x,850]],w+3,'#15191b');linePoints(c,[[x,-70],[x,850]],w,major?'#3b4146':'#30363b')}
 for(const path of [PARK_TRAIL,GREENWAY]){linePoints(c,path,8.5,'#17201e');linePoints(c,path,5.5,'#40514a')}
 for(const y of [267,530]){linePoints(c,[[650,y],[810,y]],18,'#121719');linePoints(c,[[650,y],[810,y]],12,'#4b5053')}
 // Quiet map labels, explicitly fictional to avoid impersonating a real recorded location.
 const labels=[[155,111,'North Avenue'],[334,365,'Garden Street'],[355,257,'Riverside Way'],[315,520,'West Greenway'],[840,257,'Bridge Road'],[871,370,'East Avenue']];
 for(const [x,y,label] of labels)text(c,label,x,y,9,'#838d93',400,'center');text(c,'River Park',359,200,12,'#739482',500,'center');text(c,'River',743,404,12,'#607d8f',500,'center');
}
function mapCard(c,{sport,p,saved=false,mode='glass',t=0,world=RUN,x=16,y=57,w=328,h=300}){
 round(c,x,y,w,h,16,'#1b2024','rgba(255,255,255,.12)');
 c.save();c.beginPath();c.roundRect(x+1,y+1,w-2,h-2,15);c.clip();
 const current=pathAt(world,p),a=world[0],b=world.at(-1),loX=Math.min(...world.map(q=>q[0])),hiX=Math.max(...world.map(q=>q[0])),loY=Math.min(...world.map(q=>q[1])),hiY=Math.max(...world.map(q=>q[1]));
 const zoomLive=sport==='run'?.75:.68, zoomFit=Math.min((w-84)/(hiX-loX),(h-82)/(hiY-loY)),fit=saved?ease((t-6.9)/.35):0;
 const z=mix(zoomLive,zoomFit,fit),cx=mix(current.last[0],(loX+hiX)/2,fit),cy=mix(current.last[1],(loY+hiY)/2,fit);
 c.translate(x+w/2,y+h/2);c.scale(z,z);c.translate(-cx,-cy);mapBase(c);
 if(current.line.length>1){linePoints(c,current.line,11/z,INK);linePoints(c,current.line,5.5/z,ROUTE)}
 if(p>.005)drawOutdoorGlyph(c,sport,a[0]-15/z,a[1]-15/z,30/z);
 if(saved)finishFlag(c,b[0],b[1],24/z);
 else{circle(c,current.last[0],current.last[1],8/z,ROUTE,'#fff',2.5/z)}
 c.restore();
 // Original MapLibre compass and 2D switch placement.
 circle(c,x+25,y+24,13,'#202126','rgba(255,255,255,.18)');
 text(c,'N',x+25,y+14,8,'#efeef0',800,'center');fillPath(c,'M'+(x+25)+' '+(y+19)+'l-4 9h8Z','#df525b');
 fillPath(c,'M'+(x+25)+' '+(y+32)+'l-4-4h8Z','#a4adae');
 round(c,x+w-56,y+12,44,44,8,Colors.cardBackground,'rgba(255,255,255,.12)');text(c,'2D',x+w-34,y+34,13,Colors.text,800,'center');
 // Cartography is generated, not OpenStreetMap tiles; no false attribution.
 text(c,'Illustrative map',x+w-8,y+h-10,9,'#96a0a6',500,'right');
}
const DATA={run:{km:3.42,seconds:19*60+8},bike:{km:9.8,seconds:26*60+15}};
const clock=s=>[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
function statValues(sport,p,saved){const d=DATA[sport],second=Math.round(d.seconds*p),distance=(d.km*p).toFixed(2)+' km',pace=sport==='run'?clock(saved?Math.round(d.seconds/d.km):Math.round(d.seconds/d.km/5)*5):(d.km/d.seconds*3600).toFixed(1);
 return [[clock(second),'Time'],[distance,'Distance'],[p<.02?'—':pace,sport==='run'?(saved?'Avg pace / km':'Pace / km'):(saved?'Avg speed km/h':'Speed km/h')]]}
function stats(c,sport,p,saved,x,y,w,share=false,mode='glass'){if(!share)round(c,x,y,w,61,12,mode==='solid'?Colors.cardBackground:'rgba(26,26,26,.72)');
 const vals=statValues(sport,p,saved);
 for(let i=0;i<3;i++){const cx=x+w*(i+.5)/3;
 if(share){sticker(c,vals[i][0],cx,y+17,21,ROUTE);sticker(c,vals[i][1],cx,y+43,12)}
 else {text(c,vals[i][0],cx,y+20,20,Colors.text,800,'center');text(c,vals[i][1],cx,y+42,11,Colors.textSecondary,400,'center')}}
}
function routeArt(c,points,sport,x,y,size){
 // Exact native OutdoorRouteArt fit: projected bounds, 208 of 260 viewBox.
 const l=Math.min(...points.map(p=>p[0])),r=Math.max(...points.map(p=>p[0])),t=Math.min(...points.map(p=>p[1])),b=Math.max(...points.map(p=>p[1]));
 const scale=208/Math.max(r-l,b-t),q=points.map(p=>[130+(p[0]-(l+r)/2)*scale,130+(p[1]-(t+b)/2)*scale]);
 c.save();c.translate(x,y);c.scale(size/260,size/260);
 c.save();c.translate(3,5);linePoints(c,q,18,'#000');c.restore();
 linePoints(c,q,18,'#000');linePoints(c,q,9,ROUTE);drawOutdoorGlyph(c,sport,q[0][0]-15,q[0][1]-15,30);finishFlag(c,...q.at(-1),24);c.restore();
}
function shareCard(c,sport,mode,x=16,y=72){
 const w=328,h=398;round(c,x,y,w,h,17,mode==='solid'?Colors.cardBackground:'rgba(26,26,26,.66)');
 routeArt(c,sport==='run'?RUN:BIKE,sport,x+(w-216)/2,y+35,216);
 stats(c,sport,1,true,x+12,y+294,w-24,true);
 const title='arc LockIn / '+(sport==='run'?'Run':'Bike');const logoX=x+65;
 brandLogo(c,logoX,y+355,25,29);sticker(c,title,logoX+32,y+371,17,'#fff','left');
}
function background(c){const g=c.createLinearGradient(0,0,0,1280);g.addColorStop(0,'#16232d');g.addColorStop(.5,'#0a141c');g.addColorStop(1,'#05080b');c.fillStyle=g;c.fillRect(0,0,720,1280)}
function tap(t,when){return t<when||t>when+.42?0:clamp((t-when)/.42)}
function outdoorScreen(c,sport,t,mode){
 const saved=t>=6.9,started=t>=2.15;preamble(c,mode,604);
 drawOutdoorGlyph(c,sport,16,17,25);text(c,saved?(sport==='run'?'Run':'Bike')+' complete':'Outdoor '+sport,50,30,24,Colors.text,800);
 const progress=clamp((t-2.15)/4.55);mapCard(c,{sport,p:progress,saved,t,mode,world:sport==='run'?RUN:BIKE});
 if(saved){stats(c,sport,1,true,16,370,328,false,mode);text(c,'SHARE CARD',16,455,11,Colors.textSecondary,800);
 button(c,'Share',16,477,159,46,true,0,'share');button(c,'Done',185,477,159,46,false);return}
 // Retain actual native GPS coach message; video-specific brand label from the shared bubble.
 drawArcBubble(c,16,365,328,"GPS ready. I've got your location.",{t:Math.max(0,t-.65),face:'pleased',move:'nod',costume:'blueSport'});
 if(!started){button(c,'Start '+(sport==='run'?'Run':'Bike'),16,485,328,46,true,tap(t,1.83));}
 else{stats(c,sport,progress,false,16,453,328,false,mode);text(c,'Recording GPS',16,527,13,Colors.textSecondary,400);
 button(c,'Pause',16,541,159,46,false);button(c,'Finish',185,541,159,46,true,tap(t,6.54));}
}
function preamble(c,mode,h){round(c,0,0,W,h,16,mode==='solid'?Colors.background:'rgba(0,0,0,.36)','rgba(255,255,255,.12)')}
function outdoorShare(c,sport,t,mode){preamble(c,mode,580);drawOutdoorGlyph(c,sport,16,17,25);text(c,(sport==='run'?'Run':'Bike')+' complete',50,30,24,Colors.text,800);text(c,'SHARE CARD',16,58,11,Colors.textSecondary,800);
 shareCard(c,sport,mode);
 button(c,'Add photo',16,482,159,46,false,0,'photo');button(c,'Share',185,482,159,46,true,tap(t,5.4),'share');button(c,'Done',16,541,328,36,false);
}
export function createGpsScene(canvas,settings){
 const study=settings.study,sport=study.endsWith('bike')?'bike':'run',share=study.startsWith('gps-share'),mode=settings.cardMode||'glass';
 const surface=Object.assign(document.createElement('canvas'),{width:720,height:share?1160:1208}),s=surface.getContext('2d'),c=canvas.getContext('2d');
 s.scale(2,2);
 return {ready:prepareArcAssets(),drawFrame(i){
 const t=i/FPS;c.setTransform(canvas.width/720,0,0,canvas.height/1280,0,0);c.clearRect(0,0,720,1280);background(c);
 s.clearRect(0,0,W,surface.height/2);if(share)outdoorShare(s,sport,t,mode);else outdoorScreen(s,sport,t,mode);
 drawFloatingArc(c,surface,{x:360,y:453,width:495,t,enter:1,exitAt:settings.duration-.65,exit:.55,yaw:2.5,unfold:true});
 }};
}
