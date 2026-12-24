import {Icon} from '../icons.jsx';
export const COLORS=['green','orange','pink','purple','blue'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const Tool=({children,onClick,active=false,title,disabled=false})=><button type="button" title={title} disabled={disabled} onClick={onClick} className={'tool-btn '+(active?'active':'')}>{children}</button>;
const Sep=()=><span className="tool-sep"/>;
export const formatStamp=value=>{
 const d=new Date(value||'2026-11-27T12:05:00');
 if(Number.isNaN(d.getTime()))return '';
 return String(d.getDate()).padStart(2,'0')+' '+d.toLocaleString('en-GB',{month:'short'})+' '+d.toLocaleString('en-US',{hour:'2-digit',minute:'2-digit',hour12:true});
};
export default function HighlightPopup({tip,popup,pos,panel,setPanel,noteOpen,old,startNote,remove,apply,bookmark,draft,setDraft,input,create,saveNote,deleteNote,stamp}){
  return tip&&<div ref={popup} data-tip className="popup" style={{left:pos.left,top:pos.top}} onMouseDown={e=>{if(!e.target.closest('textarea,input'))e.preventDefault()}}>
   {!noteOpen&&<div className="tool-bar">
    <Tool disabled>Ask chatgpt</Tool><Sep/>
    <Tool onClick={startNote} active={panel==='view'||panel==='add'||panel==='edit'}>{old?.note?'View note':'Add note'}</Tool>
    {tip.mode==='old'&&<><Sep/><Tool onClick={remove}>Remove highlight</Tool></>}<Sep/>
    <Tool onClick={()=>setPanel(panel==='palette'?null:'palette')} active={panel==='palette'} title="Choose highlight color"><Icon n="palette" s={20}/><Icon n="chevron" s={12}/></Tool>
    {tip.mode==='old'&&!old?.note&&<><Sep/><Tool title={old?.bookmarked?'Remove bookmark':'Bookmark highlight'} active={!!old?.bookmarked} onClick={bookmark}><Icon n="bookmark" s={20}/></Tool></>}
   </div>}
   {panel==='palette'&&<div className="palette-menu">{COLORS.map(c=><button key={c} onClick={()=>apply(c)} className={old?.c===c?'chosen':''}><span style={{background:`var(--hl-${c})`,borderColor:`var(--ac-${c})`}}/>{cap(c)}</button>)}</div>}
   {(panel==='add'||panel==='edit')&&<div className="note-card">
    <textarea onInput={e=>{const el=e.currentTarget;el.style.height="auto";el.style.height=Math.min(el.scrollHeight,220)+"px"}} onFocus={e=>{const el=e.currentTarget;el.style.height="auto";el.style.height=Math.min(el.scrollHeight,220)+"px"}} ref={input} value={draft} maxLength={240} onChange={e=>setDraft(e.target.value)} placeholder="Short note here..." aria-label="Short note"/>
    <div className="note-footer"><span className={draft.length>=240?'limit':''}>{draft.length} / 240</span><button onClick={()=>setPanel(panel==='edit'?'view':null)}>Cancel</button><button className="save" disabled={!draft.trim()} onClick={saveNote}>Save</button></div>
   </div>}
   {panel==='view'&&old?.note&&<div className="note-card">
    <div className="note-body">{old.note}</div>
    <div className="note-view-footer">
     <span>{stamp}</span>
     <button className="note-edit" onClick={()=>{setDraft(old.note);setPanel('edit')}}><Icon n="pencil" s={16}/>Edit</button>
     <details className="note-more">
      <summary aria-label="More note options" title="More options">⋮</summary>
      <div className="note-more-menu"><button onClick={deleteNote}><Icon n="trash" s={16}/>Delete</button></div>
     </details>
    </div>
   </div>}
  </div>
} 
