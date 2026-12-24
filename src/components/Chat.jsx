import HighlightPopup,{formatStamp} from './HighlightPopup.jsx';
import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Icon} from '../icons.jsx';
import {blocks,seeds,followupSeeds} from '../data.js';

const COLORS=['green','orange','pink','purple','blue'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const uid=()=>globalThis.crypto?.randomUUID?.() || String(Date.now())+Math.random();
const offset=(el,node,at)=>{const r=document.createRange();r.selectNodeContents(el);r.setEnd(node,at);return r.toString().length};
const carve=(list,b,s,e)=>list.flatMap(h=>h.b!==b||h.e<=s||h.s>=e?[h]:[
 h.s<s&&{...h,id:h.id+'l'+uid(),e:s},h.e>e&&{...h,id:h.id+'r'+uid(),s:e}
].filter(Boolean));
const cls={h:'text-xl font-semibold mt-8',h2:'text-lg font-semibold mt-10',h3:'text-base font-semibold mt-6',b:'font-semibold',li:'',c:'ml-3',p:'',row:'flex justify-between text-sm py-1.5 border-b border-line/60'};
const units=blocks.reduce((groups,b)=>{
 const last=groups.at(-1);
 if(b.t==='li'&&last?.list)last.blocks.push(b);
 else groups.push({list:b.t==='li',blocks:[b]});
 return groups;
},[]);
function Field({id,text,hs,className}){
 const mine=hs.filter(h=>h.b===id).sort((a,z)=>a.s-z.s);let pos=0;const out=[];
 mine.forEach(h=>{if(h.s>pos)out.push(text.slice(pos,h.s));out.push(<mark key={h.id} data-g={h.g} className={`passage-mark bg-hl-${h.c} text-inherit cursor-pointer`}>{text.slice(h.s,h.e)}</mark>);pos=h.e});
 if(pos<text.length)out.push(text.slice(pos));
 return <span data-b={id} className={className}>{out}</span>;
}
function Block({b,hs}){
 const field=<Field id={b.id} text={b.text} hs={hs}/>;
 if(b.t==='user')return <div className="followup-message">{field}</div>;
 if(b.t==='li')return <li className="leading-7">{field}</li>;
 return <div className={`flex items-start justify-between gap-4 leading-7 ${cls[b.t]||''} ${b.w?'text-xs':''}`}>
  {field}{b.v&&<Field id={b.id+':value'} text={String(b.v)} hs={hs}/>}
  {b.tag&&<Field id={b.id+':tag'} text={b.tag} hs={hs} className="text-xs text-ac-blue bg-ac-blue/10 rounded-full px-2 py-0.5"/>}
 </div>;
}
function PassageUnit({unit,hs}){
 if(!unit.list)return <Block b={unit.blocks[0]} hs={hs}/>;
 return <ul className="passage-list">
  {unit.blocks.map(b=><Block key={b.id} b={b} hs={hs}/>)}
 </ul>;
}
const Tool=({children,onClick,active=false,title,disabled=false})=><button type="button" title={title} disabled={disabled} onClick={onClick} className={`tool-btn ${active?'active':''}`}>{children}</button>;
const Sep=()=><span className="tool-sep"/>;
const clamp=(n,min,max)=>Math.max(min,Math.min(n,Math.max(min,max)));
export function loadHighlights(){
 try{
  const saved=JSON.parse(localStorage.getItem('prototype-highlights-v1'));
  const notes={g1:'Focus on predicted viewer actions when planning posts.',g2:'Remember the two discovery sources and how they enter ranking.',g3:'Build around a recognizable audience and test related topics.',g5:'Use this question to evaluate whether a post is worth sharing.',g6:'Ask a specific question that invites readers to share experience.'};
  const enrich=list=>list.map(h=>h.note==='Seeded note'&&notes[h.g]?{...h,note:notes[h.g]}:h);
  if(!Array.isArray(saved))return enrich([...seeds,...followupSeeds]);
  const legacy=saved.find(h=>h.g==='g6');
  const updated=seeds.filter(h=>h.g==='g6');
  if(legacy&&saved.filter(h=>h.g==='g6').length===1&&!legacy.note&&legacy.c==='green'&&
    legacy.b===updated[0]?.b&&legacy.s===0&&legacy.e===updated[0]?.e&&
    !saved.some(h=>h.g!=='g6'&&updated.some(u=>u.b===h.b))){
   return enrich([...saved.filter(h=>h.g!=='g6'),...updated]);
  }
  if(!localStorage.getItem('prototype-featured-added-v1')){
   const missing=seeds.filter(s=>!saved.some(h=>h.b===s.b));
   localStorage.setItem('prototype-featured-added-v1','true');
   return enrich([...saved,...missing]);
  }
  if(!localStorage.getItem('prototype-followup-added-v1')){
   const missing=followupSeeds.filter(s=>!saved.some(h=>h.b===s.b));
   localStorage.setItem('prototype-followup-added-v1','true');
   return enrich([...saved,...missing]);
  }
  return enrich(saved);
 }catch{return seeds}
}
export default function Chat({sidebarOpen,onOpenSidebar,theme,onToggleTheme,hs,setHs,highlightsVisible}){
 const [tip,setTip]=useState(null);const [panel,setPanel]=useState(null);
 const [draft,setDraft]=useState('');const [indicators,setIndicators]=useState([]);const [pos,setPos]=useState({left:0,top:0});
 const root=useRef(null),content=useRef(null),popup=useRef(null),input=useRef(null);
 const close=()=>{setTip(null);setPanel(null)};
 useEffect(()=>{if(!highlightsVisible){setTip(null);setPanel(null)}},[highlightsVisible]);
 const old=tip?.mode==='old'?hs.find(h=>h.g===tip.g):null;
 useLayoutEffect(()=>{
  const measure=()=>{
   if(!content.current)return;
   const base=content.current.getBoundingClientRect(),groups=new Map();
   content.current.querySelectorAll('mark[data-g]').forEach(el=>{
    const g=el.dataset.g,h=hs.find(x=>x.g===g&&x.note);
    if(!h)return;
    const rects=Array.from(el.getClientRects()).filter(r=>r.width&&r.height);
    if(!rects.length)return;
    const top=Math.min(...rects.map(r=>r.top))-base.top;
    const bottom=Math.max(...rects.map(r=>r.bottom))-base.top;
    const left=el.closest('[data-b]').getBoundingClientRect().left-base.left-4;
    const prev=groups.get(g);
    groups.set(g,{g,c:h.c,left:prev?Math.min(prev.left,left):left,top:prev?Math.min(prev.top,top):top,bottom:prev?Math.max(prev.bottom,bottom):bottom});
   });
   setIndicators([...groups.values()]);
  };
  measure();const observer=new ResizeObserver(measure);if(content.current)observer.observe(content.current);
  window.addEventListener('resize',measure);return()=>{observer.disconnect();window.removeEventListener('resize',measure)};
 },[hs]);
 useLayoutEffect(()=>{
  if(!tip||!popup.current)return;
  const place=()=>{const box=popup.current?.getBoundingClientRect();if(!box)return;
   const w=box.width,h=box.height;
   setPos({left:clamp(tip.x,8,window.innerWidth-w-8),top:tip.y-h-8>=56?tip.y-h-8:clamp(tip.bottom+8,56,window.innerHeight-h-8)});
  };place();window.addEventListener('resize',place);return()=>window.removeEventListener('resize',place);
 },[tip,panel]);
 useEffect(()=>{if(panel==='add'||panel==='edit')input.current?.focus()},[panel]);
 useEffect(()=>{
  const outside=e=>{if(!e.target.closest('[data-tip]'))close()};
  const key=e=>{if(e.key==='Escape'){close();window.getSelection()?.removeAllRanges()}};
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)};
 },[]);
 const onUp=target=>{
  if(!highlightsVisible)return;
  if(!content.current||!(target instanceof Element)||target.closest('[data-tip]'))return;
  const sel=window.getSelection();
  if(sel?.rangeCount&&!sel.isCollapsed&&content.current.contains(sel.anchorNode)){
   const r=sel.getRangeAt(0),pieces=[];
   content.current.querySelectorAll('[data-b]').forEach(el=>{
    if(!r.intersectsNode(el))return;
    const len=el.textContent.length,s=el.contains(r.startContainer)?offset(el,r.startContainer,r.startOffset):0,en=el.contains(r.endContainer)?offset(el,r.endContainer,r.endOffset):len;
    if(en>s)pieces.push({b:el.dataset.b,s,e:en});
   });
   if(pieces.length){
    const matches=pieces.map(p=>hs.find(h=>h.b===p.b&&h.s<=p.s&&h.e>=p.e));
    const group=matches[0]?.g;
    const q=r.getBoundingClientRect();setPanel(null);
    setTip(group&&matches.every(h=>h?.g===group)
     ?{mode:'old',g:group,x:q.left,y:q.top,bottom:q.bottom}
     :{mode:'new',pieces,x:q.left,y:q.top,bottom:q.bottom});return
   }
  }
  const m=target.closest('mark[data-g]');
  if(m){const q=m.getBoundingClientRect();sel?.removeAllRanges();setPanel(null);setTip({mode:'old',g:m.dataset.g,x:q.left,y:q.top,bottom:q.bottom});return}
  close();
 };
 useEffect(()=>{
  let frame=0;
  const finish=e=>{
   const target=e.target;
   if(!(target instanceof Element)||target.closest('[data-tip]'))return;
   if(!content.current?.contains(target)&&!content.current?.contains(window.getSelection()?.anchorNode))return;
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>onUp(target));
  };
  const keyboard=e=>{if(e.shiftKey||e.key==='Shift')finish(e)};
  document.addEventListener('mouseup',finish);document.addEventListener('keyup',keyboard);
  return()=>{cancelAnimationFrame(frame);document.removeEventListener('mouseup',finish);document.removeEventListener('keyup',keyboard)};
 });
 const create=(c,note=null)=>{
  const g=uid(),pieces=tip.pieces;
  setHs(h=>pieces.reduce((a,p)=>[...carve(a,p.b,p.s,p.e),{...p,id:uid(),g,c,note,updated:note?new Date().toISOString():null}],h));
  window.getSelection()?.removeAllRanges();close();
 };
 const apply=c=>{if(tip.mode==='new'){create(c);return}setHs(h=>h.map(x=>x.g===tip.g?{...x,c}:x));setPanel(null)};
 const remove=()=>{setHs(h=>h.filter(x=>x.g!==tip.g));close()};
 const startNote=()=>{setDraft(old?.note||'');setPanel(old?.note?'view':'add')};
 const saveNote=()=>{const note=draft.trim();if(!note)return;
  if(tip.mode==='new'){create('green',note);return}
  setHs(h=>h.map(x=>x.g===tip.g?{...x,note,updated:new Date().toISOString()}:x));close();
 };
 const deleteNote=()=>{setHs(h=>h.map(x=>x.g===tip.g?{...x,note:null,updated:null}:x));close()};
 const bookmark=()=>{setHs(h=>h.map(x=>x.g===tip.g?{...x,bookmarked:!old?.bookmarked}:x));setPanel(null)};
 const stamp=old?.note?formatStamp(old.updated):'';
 const noteOpen=panel==='add'||panel==='edit'||panel==='view';
 return <main className="flex-1 flex flex-col min-w-0 h-full relative">
  <header className="h-[52px] shrink-0 flex items-center justify-between px-5"><span className="flex items-center gap-3">{!sidebarOpen&&<button className="sidebar-toggle" onClick={onOpenSidebar} aria-label="Open sidebar" title="Open sidebar"><Icon n="sidebar" s={20}/></button>}<span className="text-sm font-medium">X Growth Insights</span></span>
   <span className="flex items-center gap-4 text-sm text-ac-blue"><span className="flex items-center gap-2"><Icon n="gift" s={16}/>Claim offer</span><Icon n="dots" s={20}/><Icon n="share" s={20}/>
    <button className="sidebar-toggle theme-toggle" onClick={onToggleTheme} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Light mode':'Dark mode'}>
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {theme==='dark'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>}
     </svg>
    </button></span></header>
  <div ref={root} onScroll={close} className="scroll flex-1 overflow-y-auto">
   <div className="max-w-3xl mx-auto px-4 pb-40">
    <div className="text-center text-sm text-muted mt-6">Saturday 3:46 PM</div>
    <div className="ml-auto mt-4 max-w-[540px] bg-bubble rounded-3xl px-5 py-3 leading-7">here's that repo from x i want you to give me actual insights from this repo for growing on that platform dot guess anything just go through this repo and tell me what to do actionable steps and tips and tricks etc.. and anything that could be useful for a creator : https://github.com/xai-org/x-algorithm#scoring-and-ranking</div>
    <div className="flex items-center gap-1 text-muted mt-8 mb-4">Worked for 4m 23s<Icon n="chevronr" s={16}/></div>
    <div ref={content} className="relative">
     {indicators.map(i=><span key={i.g} aria-hidden className="note-indicator" style={{left:i.left,top:i.top,height:i.bottom-i.top,background:`var(--ac-${i.c})`}}/>)}
     <div className="passage-blocks space-y-2.5">{units.map(unit=><PassageUnit key={unit.blocks[0].id} unit={unit} hs={hs}/>)}</div>
    </div>
   </div>
  </div>
  <div className="composer"><Icon n="plus" s={20}/><div className="flex-1 min-w-0">
   <input className="w-full bg-transparent outline-none text-white" placeholder="Ask ChatGPT" /></div><Icon n="mic" s={16}/><span className="w-9 h-9 rounded-full bg-ac-blue/90 grid place-items-center"><Icon n="voice" s={20}/></span></div>
  <HighlightPopup {...{tip,popup,pos,panel,setPanel,noteOpen,old,startNote,remove,apply,bookmark,draft,setDraft,input,create,saveNote,deleteNote,stamp}}/>
 </main>
}
