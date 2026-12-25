import {useEffect,useMemo,useState} from 'react';
import {Icon} from '../icons.jsx';

const paths={
 pin:'M16 3l5 5-3 1-4 5 1 3-3 1-4-4-5 5m5-5-4-4 1-3 3 1 5-4z',
 link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 note:'M5 3h14v13l-5 5H5z M14 21v-5h5 M8 8h8m-8 4h6',
 filter:'M3 6h18M6 12h12m-9 6h6',
 sort:'M8 3v18m-4-4 4 4 4-4M16 21V3m-4 4 4-4 4 4',
 more:'M5 12h1m5 0h2m5 0h1',
 close:'M6 6l12 12M18 6 6 18',
 back:'M15 5l-7 7 7 7',
};
export function Glyph({name,size=18,filled=false}){
 const assets={pin:filled?'pin icon fill':'pin icon',link:'link icon (go to the original conversation)',download:'export icon - new',note:'sticky notes (for short note)',delete:'delete-icon',rename:'pencil',share:'share'};
 if(assets[name])return <Icon n={assets[name]} s={size} className="library-asset"/>;
 return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[name]}/></svg>
}
function relativeTime(value){
 const hours=Math.max(1,Math.floor((Date.now()-value)/3600000));
 if(hours<24)return hours+'h ago';
 const days=Math.floor(hours/24);return days<7?days+'d ago':Math.floor(days/7)+' week'+(days>=14?'s':'')+' ago';
}
export default function HighlightsLibrary({collections,pinned,setPinned,onOpen,onDelete,onRename,selected,setSelected}){
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[sort,setSort]=useState('recent'),[menu,setMenu]=useState(null);
 const [editing,setEditing]=useState(null),[nameDraft,setNameDraft]=useState('');
 useEffect(()=>{
  if(!menu)return;
  const dismiss=e=>{
   const target=e.target;
   if(target instanceof Element&&target.closest('.menu-wrap'))return;
   setMenu(null);
  };
  const escape=e=>{if(e.key==='Escape')setMenu(null)};
  document.addEventListener('pointerdown',dismiss);
  document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('keydown',escape)};
 },[menu]);
 const finishRename=()=>{if(editing&&nameDraft.trim())onRename(editing,nameDraft.trim());setEditing(null)};
 const visible=useMemo(()=>{
  const rows=collections.filter(c=>(filter!=='pinned'||pinned.includes(c.id))&&(filter!=='notes'||c.entries.some(e=>e.note))&&
   [c.name,...c.entries.map(e=>e.text)].join(' ').toLowerCase().includes(query.toLowerCase()));
  return rows.sort((a,b)=>Number(pinned.includes(b.id))-Number(pinned.includes(a.id))||(sort==='name'?a.name.localeCompare(b.name):0));
 },[collections,pinned,query,filter,sort]);
 const toggle=id=>setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
 const pin=ids=>{setPinned(p=>[...new Set([...p,...ids])]);setMenu(null);setSelected([])};
 const togglePin=id=>{setPinned(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);setMenu(null)};
 const del=ids=>{if(window.confirm('Delete the highlights in the selected conversations?')){onDelete(ids);setSelected([])}setMenu(null)};
 const action=(name,label,fn,filled=false)=><button className={'library-icon '+(name==='pin'&&filled?'pinned-action':'')} disabled={!fn} title={label} aria-label={label} onClick={e=>{e.stopPropagation();fn?.()}}><Glyph name={name} filled={filled}/></button>;
 const allPinned=selected.length>0&&selected.every(id=>pinned.includes(id));
 return <main className="library-page scroll">
  <div className="library-inner">
   <div className="library-heading"><h1>My highlights</h1><div className="library-controls">
    <label className="library-search"><Icon n="search" s={18}/><input placeholder="Search highlights" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <div className="menu-wrap">{action('filter','Filter highlights',()=>setMenu(menu==='filter'?null:'filter'))}
     {menu==='filter'&&<div className="library-menu">{[['all','All highlights'],['pinned','Pinned'],['notes','With notes']].map(([v,l])=><button key={v} onClick={()=>{setFilter(v);setMenu(null)}}>{filter===v?'✓ ':''}{l}</button>)}</div>}</div>
    <div className="menu-wrap">{action('sort','Sort highlights',()=>setMenu(menu==='sort'?null:'sort'))}
     {menu==='sort'&&<div className="library-menu">{[['recent','Recently saved'],['name','Name']].map(([v,l])=><button key={v} onClick={()=>{setSort(v);setMenu(null)}}>{sort===v?'✓ ':''}{l}</button>)}</div>}</div>
   </div></div>
   <div className="library-column"><input type="checkbox" aria-label="Select all visible" checked={visible.length>0&&visible.every(c=>selected.includes(c.id))} onChange={e=>setSelected(e.target.checked?visible.map(c=>c.id):[])}/>Name</div>
   <div className="library-results scroll">
   {visible.map(c=>{
    const title=c.name;const rest=c.entries.map(e=>e.text).join(' ').slice(0,140);const notes=c.entries.filter(e=>e.note).length;
    return <div className="library-row-wrap" key={c.id}>
     <input type="checkbox" aria-label={'Select '+c.name} checked={selected.includes(c.id)} onChange={()=>toggle(c.id)}/>
     <div className={'library-row '+(selected.includes(c.id)?'selected':'')} role={c.id==='main'?'button':undefined} tabIndex={c.id==='main'?0:undefined} onClick={()=>{if(c.id==='main')onOpen(c.id)}} onKeyDown={e=>{if(e.target===e.currentTarget&&e.key==='Enter'&&c.id==='main')onOpen(c.id)}}>
      <div className="library-row-text">{editing===c.id?
       <input className="inline-title-edit" autoFocus value={nameDraft} aria-label="Highlight title" onClick={e=>e.stopPropagation()} onChange={e=>setNameDraft(e.target.value)} onBlur={finishRename} onKeyDown={e=>{e.stopPropagation();if(e.key==='Enter')finishRename();if(e.key==='Escape')setEditing(null)}}/>:
       <div className="row-title" title={c.name}>{title}</div>}<div className="row-overview">{rest}{rest.length===140?'…':''}</div>
       <div className="row-meta"><span><Icon n="highlighter" s={13}/>{c.entries.length} Highlights</span><small>{relativeTime(c.createdAt)}</small></div></div>
      <div className="row-actions">
       {selected.length===0&&action('pin',pinned.includes(c.id)?'Unpin':'Pin',()=>togglePin(c.id),pinned.includes(c.id))}
       <div className="menu-wrap" onClick={e=>e.stopPropagation()}>{action('more','More options',()=>setMenu(menu===c.id?null:c.id))}
        {menu===c.id&&<div className="library-menu">
         <button onClick={()=>{if(c.id==='main')location.hash='';else onOpen(c.id);setMenu(null)}}><Glyph name="link" size={16}/>Open conversation</button>
         <button type="button" aria-disabled="true" onClick={e=>e.stopPropagation()}><Glyph name="download" size={16}/>Export</button>
         <button onClick={()=>{setNameDraft(c.name);setEditing(c.id);setMenu(null)}}><Glyph name="rename" size={16}/>Rename</button>
         <button className="delete-option" onClick={()=>del([c.id])}><Glyph name="delete" size={16}/>Delete</button>
        </div>}</div>
      </div>
     </div>
    </div>
   })}
   {!visible.length&&<p className="library-empty">No highlights found.</p>}
   </div>
  </div>
  {selected.length>0&&<div className="bulk-bar"><span>{selected.length} selected</span><button disabled><Glyph name="download"/>Export all</button><button onClick={()=>allPinned?(setPinned(p=>p.filter(id=>!selected.includes(id))),setSelected([])):pin(selected)}><Glyph name="pin" filled={allPinned}/>{allPinned?'Unpin all':'Pin all'}</button><button className="danger" onClick={()=>del(selected)}>Delete all</button><button aria-label="Clear selection" onClick={()=>setSelected([])}><Glyph name="close"/></button></div>}
 </main>
}
