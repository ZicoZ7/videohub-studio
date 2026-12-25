// Build code-rendered Arc chart textures from the real Expo component tree.
// Does not start the app or access any user's health data.
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const app=process.env.ARC_APP_ROOT;
if(!app)throw new Error('Set ARC_APP_ROOT to an authorized local arc LockIn app source checkout before rebuilding the synthetic artwork.');
const output=process.env.ARC_CHART_OUTPUT||__dirname;
const req=Module.createRequire(path.join(app,'package.json'));
const ts=req('typescript'),React=req('react'),{renderToStaticMarkup}=req('react-dom/server'),rn=req('react-native-web');
const h=React.createElement, original=Module._load;
const iconMap=req('@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json');
const loadIcon=({name,color,size=14})=>h('span',{style:{fontFamily:'ArcMaterial',fontSize:size,color,lineHeight:size+'px',display:'inline-block',flexShrink:0}},String.fromCodePoint(iconMap[name]||iconMap['chart-bubble']));
const svgTags={Svg:'svg',Circle:'circle',Defs:'defs',G:'g',Line:'line',Path:'path',Pattern:'pattern',Polyline:'polyline',Rect:'rect',Text:'text',Polygon:'polygon',Ellipse:'ellipse',LinearGradient:'linearGradient',Stop:'stop',ClipPath:'clipPath'};
const svg=Object.fromEntries(Object.entries(svgTags).map(([key,tag])=>[key,({children,style,accessible,accessibilityLabel,accessibilityElementsHidden,importantForAccessibility,pointerEvents,onPress,...props})=>h(tag,{...props,style:rn.StyleSheet.flatten(style),'aria-label':accessibilityLabel},children)]));
svg.default=svg.Svg;svg.__esModule=true;svg.SvgXml=({xml,width,height})=>h('div',{style:{width,height},dangerouslySetInnerHTML:{__html:xml}});
const skip=new Set(['@/components/app-modal','@/components/arc-alert','@/components/health-demo-label','@/components/health-log-sheet','@/components/daily-check-in','@/native/health-widget-updater','@/components/health-overview-tab','@/components/arc-health-coach','@/data/onboarding-health-snapshot','@/data/arc-health-coach','@/components/health-performance-settings','@/components/health-score-insight','@/components/health-share-adjustments','@/components/health-wearable-note','@/components/info-toast-card','@/contexts/subscription-context','@/data/outdoor-health-sync','@/hooks/use-health-local-day','@/data/health-performance-profile','@/data/health-performance-prompts','@/data/health-share-adjustments','@/data/customer-progress','@/components/action-art-icon','@/components/sleep-time-icon','@/components/ten-minute-workout-banner',]);
const empty=new Proxy({}, {get:(_,k)=>k==='__esModule'?true:()=>null});
Module._load=function(id,parent,isMain){
 if(/\.(?:webp|png|jpg|jpeg|mp4|wav|ttf)$/i.test(id))return null;
 if(id==='react-native')return {...rn,useWindowDimensions:()=>({width:392,height:850,scale:1,fontScale:1})};
 if(id==='react-native-svg')return svg;
 if(id==='@expo/vector-icons/MaterialCommunityIcons')return loadIcon;
 if(id==='react-native-reanimated')return {__esModule:true,default:{View:rn.View},useSharedValue:v=>({value:v}),useFrameCallback:()=>({setActive(){}}),FadeInUp:{duration:()=>null},FadeInDown:{duration:()=>null},FadeOutUp:{duration:()=>null}};
 if(id==='@/hooks/use-app-active')return {useAppActive:()=>false};
 if(skip.has(id)||/^(expo-(?:sqlite|secure-store|file-system|image-manipulator|sharing|image)|react-native-view-shot|react-native-worklets|@shopify\/react-native-skia|react-native-safe-area-context)(\/|$)/.test(id))return empty;
 if(id.startsWith('@/'))return original.call(this,path.join(app,'src',id.slice(2)),parent,isMain);
 return original.call(this,id,parent,isMain)
};
const oldJs=Module._extensions['.js'];
function transpile(mod,file){
 let src=fs.readFileSync(file,'utf8');
 if(file.endsWith('health-overview-tab.tsx'))src+='\nexport {StressMonitor,HealthAgeSection,PreviewGauges};';
 if(file.endsWith('health-performance-modal.tsx'))src+='\nexport {DomainGauge};';
 const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
 // Metro image contexts are not used by chart visuals; preserve exercise metadata.
 mod._compile('require.context = () => Object.assign(() => null,{keys:()=>[]});\n'+js,file)
}
Module._extensions['.js']=(m,f)=>f.includes('react-native-body-highlighter')?transpile(m,f):oldJs(m,f);
Module._extensions['.ts']=transpile;Module._extensions['.tsx']=transpile;
const {createHealthPerformanceDemoSnapshot}=req('./src/data/health-performance-demo.ts');
const {HealthMetricSignal,HealthBodyLoadPreview,DomainGauge}=req('./src/components/health-performance-modal.tsx');
const {StressMonitor,HealthAgeSection,PreviewGauges,HealthOverviewShareContent}=req('./src/components/health-overview-tab.tsx');
const {HealthMonthStreakCard,HealthWorkoutMonthStreakCard}=req('./src/components/health-month-streak-card.tsx');const {HealthYearProgressCard}=req('./src/components/health-year-progress-card.tsx');
const {Colors,Fonts}=req('./src/constants/theme.ts');
const {HEALTH_DOMAIN_COLORS}=req('./src/constants/health-icons.ts');
const snapshot=createHealthPerformanceDemoSnapshot(new Date());
const all=new Map(snapshot.scoreCards.flatMap(card=>card.metrics.map(metric=>[metric.id,{metric,accent:HEALTH_DOMAIN_COLORS[card.id]}])));
for(const w of snapshot.windows.filter(w=>w.id!=='today'))for(const metric of w.metrics){if(!all.has(metric.id)){const base=snapshot.scoreCards.find(c=>c.metrics.some(m=>metric.id.startsWith(m.id+'-')));all.set(metric.id,{metric,accent:HEALTH_DOMAIN_COLORS[metric.id.startsWith('sleep-')?'sleep':base?.id||'strain']})}}
const extra=[['stress','Stress monitor'],['arc-age','ARC Age'],['fitness','Fitness heatmap'],['mobility','Mobility heatmap'],['body-heatmap-combined','Fitness + Mobility heatmap'],['skills','Workout skills'],['recovery-score','Recovery score'],['sleep-score','Sleep score'],['strain-score','Strain score'],['this-month','This month'],['year-progress','Year progress'],['hydration-calendar','Hydration calendar'],['energy-calendar','Energy calendar'],['sleep-calendar','Sleep calendar'],['fitness-calendar','Fitness calendar'],['mobility-calendar','Mobility calendar']];
const catalog=[...all.entries()].map(([id,{metric}])=>({id,label:metric.label})).concat(extra.map(([id,label])=>({id,label})));
const spec=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):null;
if(spec&&!process.env.ARC_CHART_OUTPUT)throw Error('Set ARC_CHART_OUTPUT to the film asset folder for custom chart data.');
fs.mkdirSync(output,{recursive:true});
const font=fs.readFileSync(path.join(app,'node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf')).toString('base64');
const css=()=>rn.StyleSheet.getSheet().textContent;
function merge(base,patch){
 if(!patch||typeof patch!=='object'||Array.isArray(patch))return patch;
 const dst={...(base||{})};
 for(const [k,v] of Object.entries(patch))dst[k]=v&&typeof v==='object'&&!Array.isArray(v)?merge(dst[k],v):v;
 return dst;
}
function combinedBodyMetric(){const base=all.get('body-load').metric,m=base.measurement,week=m.windows.find(w=>w.days===7)||m;return {...base,period:'7 days',measurement:{...m,fitness:week.fitness,mobility:week.mobility}}}
function component(id,patch={}){
 if(id==='this-month')return h(HealthOverviewShareContent,{signal:'month',cards:patch.cards||snapshot.scoreCards,healthAge:snapshot.healthAge});
 if(id==='year-progress')return h(HealthYearProgressCard,{isActive:false});
 if(['hydration-calendar','energy-calendar','sleep-calendar'].includes(id)){
  const k=id.replace('-calendar',''), source={hydration:'hydration',energy:'nutrition-calories',sleep:'sleep-duration'}[k];
  return h(HealthMonthStreakCard,{kind:k,metric:merge(all.get(source).metric,patch),label:k[0].toUpperCase()+k.slice(1),accent:{hydration:'#69C7FF',energy:'#FFB84D',sleep:'#7CCBFF'}[k],icon:{hydration:'cup-water',energy:'food-apple-outline',sleep:'sleep'}[k]});
 }
 if(['fitness-calendar','mobility-calendar'].includes(id))return h(HealthWorkoutMonthStreakCard,{kind:id==='fitness-calendar'?'gym':'bend-stretch',label:id==='fitness-calendar'?'Fitness':'Mobility',accent:id==='fitness-calendar'?'#FFB84D':'#7CCBFF',workoutDays:patch.workoutDays||all.get('workouts').metric.workoutStreakDays||[]});
 if(id==='stress')return h(StressMonitor,{stressMonitor:merge(snapshot.stressMonitor,patch),compact:true,todayOnly:true});
 if(id==='arc-age')return h(HealthAgeSection,{healthAge:merge(snapshot.healthAge,patch),isActive:false,sharePreview:true});
 if(id==='body-heatmap-combined')return h(HealthBodyLoadPreview,{metric:merge(combinedBodyMetric(),patch),section:'body'});
 if(['fitness','mobility','skills'].includes(id))return h(HealthBodyLoadPreview,{metric:merge(all.get('body-load').metric,patch),section:id});
 if(id.endsWith('-score')){const card=snapshot.scoreCards.find(c=>c.id===id.replace('-score',''));return h(rn.View,{style:{alignItems:'center',padding:12,gap:8}},h(rn.Text,{style:{color:Colors.text,fontWeight:'800',fontSize:16}},card.label),h(DomainGauge,{card:merge(card,patch),accent:HEALTH_DOMAIN_COLORS[card.id]}))}
 const item=all.get(id);if(!item)throw Error('Unknown chart '+id);
 const metric=merge(item.metric,patch);
 if(id==='hydration'&&metric.measurement?.kind==='hydration'&&(patch.numericValue!==undefined||patch.measurement?.currentLiters!==undefined)){
  const m=metric.measurement,v=patch.measurement?.currentLiters!==undefined?patch.measurement.currentLiters:patch.numericValue;
  m.currentLiters=v;metric.numericValue=v;metric.value=v===null?'--':v+' L';
  const lo=m.referenceLowLiters,hi=m.referenceHighLiters,hasRange=lo!=null&&hi!=null;
  metric.signal=v===null?'missing':hasRange&&v>=lo&&v<=hi?'good':'neutral';
  metric.interpretation=v===null?undefined:!hasRange?'Logged':v<lo?'Below range':v>hi?'Above range':'Within range';
  metric.detail='Logged beverages';
 }
 return h(HealthMetricSignal,{metric,accent:item.accent,compactPreview:true});
}
function html(id,patch){const body=renderToStaticMarkup(h(rn.View,{style:{width:360,backgroundColor:Colors.background,borderColor:Colors.border,borderWidth:1,borderRadius:12,overflow:'hidden',padding:8}},component(id,patch)));return '<!doctype html><html><head><style>@font-face{font-family:ArcMaterial;src:url(data:font/ttf;base64,'+font+')}html,body{margin:0;background:transparent}'+css()+'</style></head><body><div id="chart" style="width:360px">'+body+'</div></body></html>'}
async function main(){
 const puppeteer=require(path.resolve(__dirname,'../../../Videohub-main/node_modules/puppeteer-core'));
 const exe=process.env.ARC_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
 const browser=await puppeteer.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-gpu']});
 try{const page=await browser.newPage();await page.setViewport({width:392,height:1600,deviceScaleFactor:2});
 const sequence=(id,make)=>Array.from({length:17},(_,i)=>make(i/16));
const lerp=(a,b,t)=>a+(b-a)*t;
const metricFor=id=>all.get(id).metric;
const sampleMotion={
  hydration:sequence('hydration',t=>{const v=Number(lerp(1.2,2.4,t).toFixed(2));return {value:v.toFixed(2)+' L',numericValue:v,detail:'Daily hydration',signal:t===1?'good':'neutral',measurement:{...metricFor('hydration').measurement,currentLiters:v}}}),
  macros:sequence('macros',t=>({value:Math.round(lerp(80,128,t))+'p · '+Math.round(lerp(160,214,t))+'c · '+Math.round(lerp(48,68,t))+'f'})),
  'sleep-efficiency':sequence('sleep-efficiency',t=>({value:Math.round(lerp(78,96,t))+'%',numericValue:Math.round(lerp(78,96,t)),detail:'Last night',signal:'neutral'})),
  'recovery-score':sequence('recovery-score',t=>({value:String(Math.round(lerp(54,82,t)))})),
  'strain-score':sequence('strain-score',t=>({value:String(Math.round(lerp(32,70,t)))})),
  'sleep-score':sequence('sleep-score',t=>({value:String(Math.round(lerp(72,90,t)))})),
};
const entries=spec?spec.charts:catalog.map(e=>({...e,frames:sampleMotion[e.id]}));
 const manifest=[];
 for(const entry of entries){
   const id=entry.id;const count=Math.max(2,Math.min(120,entry.frameCount||31));
   const mix=(a,b,t)=>{
     if(typeof a==='number'&&typeof b==='number')return lerp(a,b,t);
     if(Array.isArray(a)&&Array.isArray(b)&&a.length===b.length)return a.map((v,i)=>mix(v,b[i],t));
     if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b))return Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(k=>[k,mix(a[k],b[k],t)]));
     if(typeof a==='string'&&typeof b==='string'){const ma=a.match(/^(-?\d+(?:\.\d+)?)(.*)$/),mb=b.match(/^(-?\d+(?:\.\d+)?)(.*)$/);if(ma&&mb&&ma[2]===mb[2]&&!ma[2].includes('-')&&!ma[2].includes(':')){const d=Math.max((ma[1].split('.')[1]||'').length,(mb[1].split('.')[1]||'').length);return lerp(Number(ma[1]),Number(mb[1]),t).toFixed(d)+ma[2]}}
     return t<1?(a??b):b;
   };
   const variants=entry.frames||(entry.from&&entry.to?Array.from({length:count},(_,i)=>mix(entry.from,entry.to,i/(count-1))):[entry.patch||{}]);
   if(!/^[a-z0-9-]+$/.test(id))throw Error('Invalid chart id');
   const files=[];
   for(let i=0;i<variants.length;i++){
     await page.setContent(html(id,variants[i]),{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
     const el=await page.$('#chart'),box=await el.boundingBox();
     if(!box||box.height<30||box.height>1500)throw Error('Invalid layout for '+id+': '+JSON.stringify(box));
     const filename='chart-'+id+(variants.length>1?'-'+String(i).padStart(3,'0'):'')+'.png';
     await el.screenshot({path:path.join(output,filename),omitBackground:true});
     files.push(filename);
   }
   manifest.push({id,label:catalog.find(e=>e.id===id)?.label||id,files});
   console.log(id,files.length);
 }
 fs.writeFileSync(path.join(output,'chart-catalog.mjs'),'export const chartCatalog = '+JSON.stringify(manifest,null,2)+';\n');
 fs.writeFileSync(path.join(output,'chart-models.json'),JSON.stringify(({...Object.fromEntries([...all.entries()].map(([k,v])=>[k,v.metric])),'body-heatmap-combined':combinedBodyMetric()}),null,2));
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
