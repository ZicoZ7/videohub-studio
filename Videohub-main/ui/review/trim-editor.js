import {h,api,toast} from '../app.js';
import {emptyEdit,segments,editDuration,splitAt,removeInterval,restoreInterval,keptTimes,removedTimes,boundaryTime,sourceToOutput} from './trim-model.js';
const tc=t=>{const s=Math.max(0,+t||0),m=Math.floor(s/60);return m+':'+(s%60).toFixed(2).padStart(5,'0')};
const button=(label,fn,cls='')=>h('button',{class:cls,type:'button',onclick:fn},label);
export function createTrimEditor(ctx){
  let edit=null, selected=null,pending=null,history=[],future=[],preview=false,closed=false;
  const summary=h('div',{class:'vh-cut-summary',role:'status'});
  const sourceStrip=h('div',{class:'vh-cut-strip',role:'group','aria-label':'Source segments'});
  const outputStrip=h('div',{class:'vh-cut-strip vh-cut-output',role:'group','aria-label':'Edited timeline'});
  const stripLabel=h('span',{},'Original timeline'),extraOutput=h('div',{class:'vh-cut-section'},'Edited timeline',outputStrip);
  const list=h('div',{class:'vh-cut-list'});
  const message=h('p',{class:'sub',role:'status'},'Loading timeline...');
  const position=h('span',{class:'mono'});
  const split=button('Split at playhead',()=>action(()=>splitAt(edit,Math.round(ctx.frame()/ctx.fps()*edit.fps))), 'primary');
  const del=button('Delete selected',()=>{const item=selectedItem();if(item)action(()=>removeInterval(edit,item.a,item.b))},'vh-cut-danger');
  const restore=button('Restore selected',()=>{const item=selectedItem();if(item)action(()=>restoreInterval(edit,item.a,item.b))});
  const range=button('Delete I/O range',()=>deleteRange(),'vh-cut-danger');
  const undo=button('Undo',()=>{if(history.length)save(history.at(-1),'undo')});
  const redo=button('Redo',()=>{if(future.length)save(future.at(-1),'redo')});
  const reset=button('Restore full video',()=>{if(edit)save(emptyEdit(edit.fps,edit.duration),'change',true)});
  const previewBtn=button('Play edited',()=>{ctx.clearLoop();setPreview(true);ctx.seek(keptTimes(edit)[0][0]);ctx.play()},'primary');
  const sourceBtn=button('Show original timeline',()=>{ctx.pause();setPreview(!preview);render()},'ghost');
  const head=h('div',{class:'vh-cut-title'},h('b',{},'Cut / split video'),button('Close',()=>ctx.onClose(),'ghost'));
  ctx.panelHost.append(h('div',{class:'vh-cut-editor'},head,summary,
    h('p',{class:'sub'},'Move the playhead to a boundary and split. Select a segment, then delete it. The source is never changed.'),
    h('div',{class:'vh-cut-controls'},split,range,del,restore,undo,redo),
    h('div',{class:'vh-cut-section'},stripLabel,sourceStrip,list),extraOutput,
    h('div',{class:'vh-cut-controls'},previewBtn,sourceBtn,reset),h('div',{class:'vh-cut-pos'},position),message));
  const openBtn=button('Cut / Split',async()=>{ctx.onOpen();if(!edit)await init();render()},'ghost rv2-ed');
  openBtn.title='Split video at the playhead, delete selected parts, and preview the shorter film';
  function selectedItem(){return edit&&segments(edit).find(s=>selected===s.a)}
  function setPreview(value){const next=!!value&&!!edit?.removed.length;const changed=next!==preview;preview=next;ctx.setPreview(preview?keptTimes(edit):null);sourceBtn.textContent=preview?'Show original timeline':'Show edited timeline';if(preview){if(selectedItem()?.removed)selected=null;const at=ctx.time(),kept=keptTimes(edit);if(!kept.some(([a,b])=>at>=a&&at<b)){const n=kept.find(([a])=>a>at);ctx.seek(n?n[0]+.5/edit.fps:kept.at(-1)[1]-.5/edit.fps)}}if(changed)ctx.onChange(true)}
  function select(s){selected=s.a;if(preview&&s.removed)setPreview(false);ctx.pause();ctx.seek((s.a+.5)/edit.fps);render();ctx.onChange()}
  function render(){
    if(closed)return; const busy=!!pending;
    for(const b of [split,del,restore,range,undo,redo,reset,previewBtn,sourceBtn])b.disabled=!edit||busy;
    if(!edit)return;
    const seg=segments(edit),shown=preview?seg.filter(s=>!s.removed):seg,item=selectedItem(),d=editDuration(edit);
    const at=n=>preview?sourceToOutput(edit,boundaryTime(edit,n)):boundaryTime(edit,n);stripLabel.textContent=preview?'Edited timeline':'Original timeline';extraOutput.hidden=preview||!edit.removed.length;
    summary.replaceChildren(h('div',{},h('span',{},'Original'),h('strong',{},tc(edit.duration))),h('div',{},h('span',{},'Edited'),h('strong',{},tc(d))),h('div',{},h('span',{},'Removed'),h('strong',{},tc(edit.duration-d))));
    sourceStrip.replaceChildren(...shown.map(s=>h('button',{class:'vh-cut-segment'+(s.removed?' removed':'')+(s.a===selected?' selected':''),type:'button',style:{flex:String(Math.max(1,s.b-s.a))},title:tc(at(s.a))+' – '+tc(at(s.b))+(s.removed?' (removed)':''),onclick:()=>select(s),'aria-label':tc(boundaryTime(edit,s.a))+' to '+tc(boundaryTime(edit,s.b))},s.removed?'×':'•')));
    list.replaceChildren(...shown.map(s=>h('button',{class:'vh-cut-row'+(s.a===selected?' selected':'')+(s.removed?' removed':''),type:'button',onclick:()=>select(s),'aria-pressed':s.a===selected?'true':'false'},h('span',{},tc(at(s.a))+' – '+tc(at(s.b))),h('small',{},s.removed?'Removed':'Kept · '+tc(boundaryTime(edit,s.b)-boundaryTime(edit,s.a))))));
    outputStrip.replaceChildren(...seg.filter(s=>!s.removed).map(s=>h('button',{class:'vh-cut-segment',type:'button',style:{flex:String(Math.max(1,s.b-s.a))},title:'Kept source '+tc(boundaryTime(edit,s.a))+' to '+tc(boundaryTime(edit,s.b)),onclick:()=>select(s)},'•')));
    del.disabled=busy||!item||item.removed;restore.disabled=busy||!item||!item.removed;undo.disabled=busy||!history.length;redo.disabled=busy||!future.length;range.disabled=busy||!ctx.range();reset.disabled=busy||(!edit.removed.length&&!edit.splits.length);previewBtn.disabled=busy||!edit.removed.length;sourceBtn.disabled=busy||!edit.removed.length;
    openBtn.textContent=edit.removed.length?'Cut / Split · '+tc(d):'Cut / Split';
    update();
  }
  function update(){if(!edit)return;range.disabled=!!pending||!ctx.range();const next='Source '+tc(ctx.time())+' · edited '+tc(sourceToOutput(edit,ctx.time()))+' / '+tc(editDuration(edit));if(position.textContent!==next)position.textContent=next}
  async function init(){
    try {const data=await api('/api/project/'+ctx.id+'/timeline-edit');edit=data.edit;setPreview(!!edit.removed.length);message.textContent=edit.removed.length?'All tracks use the edited timeline. Show original to restore removed parts.':'No deleted sections.';render();ctx.onChange(true);}catch(e){message.textContent=e.message;toast(e.message,true)}
  }
  async function save(next,kind='change',resetting=false){
    if(pending||!edit)return;const prev=edit;
    ctx.pause();
    pending=api('/api/project/'+ctx.id+'/timeline-edit',{method:'PUT',body:resetting?{reset:true}:next});
    render();
    try{
      const result=await pending;
      if(kind==='change'){history.push(prev);future=[]}else if(kind==='undo'){history.pop();future.push(prev)}else{future.pop();history.push(prev)}
      edit=result.edit;
      if(!selectedItem())selected=null;
      setPreview(!!edit.removed.length);
      if(preview){const at=ctx.time(),kept=keptTimes(edit);if(!kept.some(([a,b])=>at>=a&&at<b)){const n=kept.find(([a])=>a>at);ctx.seek(n?n[0]+.5/edit.fps:kept.at(-1)[1]-.5/edit.fps)}}
      message.textContent=edit.removed.length?'Saved. Video, all audio and text tracks now use the edited timeline.':'Full source restored.';
      ctx.onChange(true);
    }catch(e){message.textContent=e.message;toast(e.message,true)}finally{pending=null;render()}
  }
  function action(fn){if(!edit||pending)return;try{const next=fn();if(next!==edit&&JSON.stringify(next)!==JSON.stringify(edit))save(next)}catch(e){toast(e.message,true);message.textContent=e.message}}
  function deleteRange(){ctx.onOpen();const r=ctx.range();if(!r||!edit)return toast('Set Range start and Range end first.');action(()=>removeInterval(edit,Math.max(0,Math.round(r.a/ctx.fps()*edit.fps)),Math.min(edit.frames,Math.round((r.b+1)/ctx.fps()*edit.fps))))}
  ctx.panelHost.addEventListener('keydown',e=>{if(e.key==='Delete'&&selectedItem()&&!selectedItem().removed){e.preventDefault();e.stopPropagation();del.click()}});
  return {button:openBtn,init,update,render,deleteRange,edit:()=>edit,activeEdit:()=>preview&&edit?.removed.length?edit:null,segments:()=>edit?segments(edit):[],selected:()=>selected,selectAt(t){ctx.onOpen();if(!edit)return;const n=Math.min(edit.frames-1,Math.floor(Math.max(0,t)*edit.fps)),item=segments(edit).find(s=>n>=s.a&&n<s.b);if(item)select(item)},deleteSelected(){const item=selectedItem();if(item&&!item.removed){del.click();return true}return false},undo(){if(!history.length||pending)return false;undo.click();return true},redo(){if(!future.length||pending)return false;redo.click();return true},removed:()=>edit?removedTimes(edit):[],flush:()=>pending||Promise.resolve(),destroy(){closed=true;setPreview(false)}};
}
