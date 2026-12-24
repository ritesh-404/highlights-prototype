import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import HighlightPopup,{formatStamp} from './HighlightPopup.jsx';

export default function SavedEntry({entry,onUpdate,onDelete,highlightsVisible}){
 const [tip,setTip]=useState(null),[panel,setPanel]=useState(null),[draft,setDraft]=useState('');
 const [pos,setPos]=useState({left:0,top:0});
 const popup=useRef(null),input=useRef(null),article=useRef(null);
 const close=()=>{setTip(null);setPanel(null)};
 useEffect(()=>{if(!highlightsVisible){setTip(null);setPanel(null)}},[highlightsVisible]);
 const open=e=>{
  if(!highlightsVisible)return;
  const selection=window.getSelection();
  const r=selection&&!selection.isCollapsed&&e.currentTarget.contains(selection.anchorNode)?selection.getRangeAt(0).getBoundingClientRect():e.currentTarget.getBoundingClientRect();
  setPanel(null);setTip({mode:'old',x:r.left,y:r.top,bottom:r.bottom});
 };
 useLayoutEffect(()=>{
  if(!tip||!popup.current)return;
  const place=()=>{
   const box=popup.current?.getBoundingClientRect();if(!box)return;
   const clamp=(v,min,max)=>Math.max(min,Math.min(v,Math.max(min,max)));
   setPos({left:clamp(tip.x,8,window.innerWidth-box.width-8),
    top:tip.y-box.height-8>=56?tip.y-box.height-8:clamp(tip.bottom+8,56,window.innerHeight-box.height-8)});
  };
  place();window.addEventListener('resize',place);return()=>window.removeEventListener('resize',place);
 },[tip,panel]);
 useEffect(()=>{
  if(!tip)return;
  const outside=e=>{if(!e.target.closest('[data-tip]'))close()};
  const key=e=>{if(e.key==='Escape')close()};
  const scroll=e=>{if(!popup.current?.contains(e.target))close()};
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);
  window.addEventListener('scroll',scroll,true);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key);window.removeEventListener('scroll',scroll,true)};
 },[tip]);
 useEffect(()=>{if(panel==='add'||panel==='edit')input.current?.focus()},[panel]);
 const startNote=()=>{setDraft(entry.note||'');setPanel(entry.note?'view':'add')};
 const apply=c=>{onUpdate({c});setPanel(null)};
 const remove=()=>{onDelete();close()};
 const saveNote=()=>{if(!draft.trim())return;onUpdate({note:draft.trim(),updated:new Date().toISOString()});close()};
 const deleteNote=()=>{onUpdate({note:null,updated:null});close()};
 const bookmark=()=>{onUpdate({bookmarked:!entry.bookmarked});setPanel(null)};
 const segments=entry.segments||[{text:entry.text,t:'p'}];
 const units=segments.reduce((out,s)=>{
  const last=out.at(-1);
  if(s.base&&s.base===last?.base&&s.t==='row')last.items.push(s);
  else if(s.t==='li'&&last?.list)last.items.push(s);
  else out.push({base:s.base,list:s.t==='li',items:[s]});
  return out;
 },[]);
 const mark=s=><mark role={highlightsVisible?"button":undefined} tabIndex={highlightsVisible?0:undefined} className={'passage-mark bg-hl-'+entry.c+' text-inherit cursor-pointer'}
  onClick={open} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(e)}}}
  onMouseUp={e=>{if(!window.getSelection()?.isCollapsed)open(e)}}>{s.text}</mark>;
 return <article ref={article} className="saved-passage">
  <div className="saved-passage-text" style={entry.note?{borderColor:"var(--ac-"+entry.c+")"}:undefined} data-noted={!!entry.note}>
  <div className="passage-blocks space-y-2.5">
   {units.map((u,i)=>u.list?<ul key={i} className="passage-list">{u.items.map((s,j)=><li key={j} className="leading-7"><span>{mark(s)}</span></li>)}</ul>:
    u.items[0].t==='row'?<div key={i} className="saved-table-row">{u.items.map((s,j)=><span key={j} className={s.field==='value'?'saved-table-value':''}>{mark(s)}</span>)}</div>:
    <div key={i} className={'leading-7 '+(sClass[u.items[0].t]||'')}>{mark(u.items[0])}</div>)}
  </div>
  </div>

  {tip&&<HighlightPopup {...{tip,popup,pos,panel,setPanel,old:entry,startNote,remove,apply,bookmark,draft,setDraft,input,saveNote,deleteNote}}
   noteOpen={panel==='add'||panel==='edit'||panel==='view'} stamp={entry.note?formatStamp(entry.updated):''}/>}
 </article>;
}
const sClass={h:'text-xl font-semibold mt-8',h2:'text-lg font-semibold mt-10',h3:'text-base font-semibold mt-6',b:'font-semibold'};
