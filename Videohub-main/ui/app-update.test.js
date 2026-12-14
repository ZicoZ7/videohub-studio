import test from 'node:test';
import assert from 'node:assert/strict';
let instance=0;
const wait=()=>new Promise(resolve=>setImmediate(resolve));
const fresh=async()=> (await import('./app-update.js?test='+ ++instance)).appUpdatePanel;
const h=(tag,props={},...kids)=>({tag,props,kids,hidden:props.hidden??false,textContent:'',listeners:{},addEventListener(name,fn){this.listeners[name]=fn;}});
const buttons=el=>el.kids[1].kids;
const base={current:'0.1.10',onlineConfigured:true,onlineDownloads:true};
test('Windows Settings checks once and an offered installer downloads only when clicked',async()=>{
  const panel=await fresh(), calls=[];
  const api=async (url,opts)=>{
    calls.push([url,opts]);
    if(url.endsWith('?check=1'))return {...base,state:'available',source:'online',version:'0.1.11'};
    if(url.endsWith('/download'))return {...base,download:{phase:'ready',file:'VideoHub-Setup.exe'}};
    return base;
  };
  const first=panel({h,api});await wait();
  assert.deepEqual(calls.map(([url])=>url),['/api/app-update','/api/app-update?check=1']);
  assert.equal(buttons(first)[1].hidden,false);
  panel({h,api});await wait();
  assert.equal(calls.filter(([url])=>url.endsWith('?check=1')).length,1);
  await buttons(first)[1].listeners.click();
  assert.equal(calls.at(-1)[0],'/api/app-update/download');assert.equal(calls.at(-1)[1].method,'POST');
  assert.equal(buttons(first)[2].hidden,false);
});
test('feed failure exposes the official GitHub releases link and permits retry',async()=>{
  const panel=await fresh(),calls=[];
  const el=panel({h,api:async url=>{
    calls.push(url);
    return url.endsWith('?check=1')?{...base,state:'network',source:'online'}:base;
  }});
  await wait();
  const link=el.kids.find(e=>e.tag==='a');
  assert.equal(link.hidden,false);
  assert.equal(link.props.href,'https://github.com/ZicoZ7/videohub-studio/releases');
  assert.equal(buttons(el)[0].disabled,false);
  await buttons(el)[0].listeners.click();
  assert.equal(calls.filter(url=>url.endsWith('?check=1')).length,2);
});
test('source-only mode never triggers a Windows update check',async()=>{
  const panel=await fresh(),calls=[];
  panel({h,api:async url=>{calls.push(url);return {...base,onlineDownloads:false};}});
  await wait();assert.deepEqual(calls,['/api/app-update']);
});
