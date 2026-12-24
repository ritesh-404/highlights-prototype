import SavedEntry from './components/SavedEntry.jsx';
import {useEffect,useMemo,useState} from 'react';
import Sidebar from './components/Sidebar.jsx';
import Chat,{loadHighlights} from './components/Chat.jsx';
import HighlightsLibrary,{Glyph} from './components/HighlightsLibrary.jsx';
import {getCollections,sampleCollections,enrichSamples} from './collections.js';
import {Icon} from './icons.jsx';
import {blocks} from './data.js';

function stored(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function route(){const m=location.hash.match(/^#highlights(?:\/(.+))?$/);return m?(m[1]||'library'):'chat'}
export default function App(){
 const [sidebarOpen,setSidebarOpen]=useState(()=>window.innerWidth>600);
 const [theme,setTheme]=useState(()=>stored('prototype-theme','dark')==='light'?'light':localStorage.getItem('prototype-theme')==='light'?'light':'dark');
 const [highlightsVisible,setHighlightsVisible]=useState(()=>stored('prototype-highlight-visibility',true)!==false);
 const [visibilityNotice,setVisibilityNotice]=useState(false);
 useEffect(()=>{
  const toggle=e=>{
   if(!e.ctrlKey||!e.shiftKey||e.altKey||e.metaKey||e.code!=='KeyH')return;
   e.preventDefault();
   if(e.repeat)return;
   setHighlightsVisible(v=>!v);setVisibilityNotice(true);
  };
  window.addEventListener('keydown',toggle);
  return()=>window.removeEventListener('keydown',toggle);
 },[]);
 useEffect(()=>{save('prototype-highlight-visibility',highlightsVisible)},[highlightsVisible]);
 useEffect(()=>{
  if(!visibilityNotice)return;
  const timer=window.setTimeout(()=>setVisibilityNotice(false),1800);
  return()=>window.clearTimeout(timer);
 },[visibilityNotice,highlightsVisible]);
 const [hs,setHs]=useState(loadHighlights);
 const [samples,setSamples]=useState(()=>{
  const saved=stored('prototype-collections-v1',sampleCollections);
  if(!stored('prototype-cinema-added',false)&&!saved.some(c=>c.id==='cinematography'))return enrichSamples([...saved,sampleCollections[0]]);
  return enrichSamples(saved);
 });
 const [metadata,setMetadata]=useState(()=>stored('prototype-collection-meta',{}));
 const [pinned,setPinned]=useState(()=>stored('prototype-pins-v1',[]));
 const [selected,setSelected]=useState([]),[page,setPage]=useState(route);
 const [editingTitle,setEditingTitle]=useState(null),[titleDraft,setTitleDraft]=useState('');
 const renameCollection=(id,name)=>setMetadata(m=>({...m,[id]:{...m[id],name}}));
 const finishTitle=()=>{if(editingTitle&&titleDraft.trim())renameCollection(editingTitle,titleDraft.trim());setEditingTitle(null)};
 const collections=useMemo(()=>getCollections(hs,samples).map((c,i)=>({...c,
  name:metadata[c.id]?.name||c.name,createdAt:metadata[c.id]?.createdAt||Date.now()-(i===0?6:i*24+6)*3600000
 })),[hs,samples,metadata]);
 useEffect(()=>{
  setMetadata(m=>{const next={...m};collections.forEach(c=>{if(!next[c.id])next[c.id]={createdAt:c.createdAt}});return Object.keys(next).length===Object.keys(m).length?m:next});
 },[collections]);
 useEffect(()=>save('prototype-collection-meta',metadata),[metadata]);
 useEffect(()=>save('prototype-cinema-added',true),[]);
 useEffect(()=>save('prototype-highlights-v1',hs),[hs]);
 useEffect(()=>save('prototype-collections-v1',samples),[samples]);
 useEffect(()=>save('prototype-pins-v1',pinned),[pinned]);
 useEffect(()=>{const change=()=>{setPage(route());setSelected([])};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
 const navigate=p=>{location.hash=p==='chat'?'':p==='library'?'highlights':'highlights/'+p;setPage(p);setSelected([])};
 const toggleTheme=()=>setTheme(t=>{const next=t==='dark'?'light':'dark';try{localStorage.setItem('prototype-theme',next)}catch{}return next});
 const remove=ids=>{if(ids.includes('main'))setHs([]);setSamples(s=>s.filter(c=>!ids.includes(c.id)));setPinned(p=>p.filter(id=>!ids.includes(id)))};
 const current=collections.find(c=>c.id===page);
 const updateEntry=(entry,index,changes,deleted=false)=>{
  if(current.id==='main'){
   setHs(h=>deleted?h.filter(x=>x.g!==entry.id):h.map(x=>x.g===entry.id?{...x,...changes}:x));
  }else setSamples(list=>list.map(c=>c.id===current.id?{...c,entries:deleted?c.entries.filter((_,i)=>i!==index):c.entries.map((e,i)=>i===index?{...e,...changes}:e)}:c));
 };
 return <div data-theme={theme} data-highlights-visible={highlightsVisible} className="flex h-full bg-bg relative overflow-hidden">
  {visibilityNotice&&<div className="visibility-notice" role="status">{highlightsVisible?'Highlights shown':'Highlights hidden'}</div>}
  <Sidebar open={sidebarOpen} onCollapse={()=>setSidebarOpen(false)} onExpand={()=>setSidebarOpen(true)} onLibrary={()=>navigate('library')} onChat={()=>navigate('chat')} active={page!=='chat'} collections={collections} onOpen={navigate}/>
  <div className={page==='chat'?'contents':'hidden'}><Chat sidebarOpen={sidebarOpen} onOpenSidebar={()=>setSidebarOpen(true)} theme={theme} onToggleTheme={toggleTheme} hs={hs} setHs={setHs} highlightsVisible={highlightsVisible}/></div>
  {page==='library'&&<HighlightsLibrary collections={collections} pinned={pinned} setPinned={setPinned} onOpen={navigate} onDelete={remove} onRename={renameCollection} selected={selected} setSelected={setSelected}/>}
  {page!=='chat'&&page!=='library'&&<main className="saved-page scroll">
   <header className="saved-header"><button className="library-icon" onClick={()=>navigate('library')} aria-label="Back to highlights"><Glyph name="back"/></button><div><small>My highlights</small><strong>{current?.name||'Highlights unavailable'}</strong></div></header>
   {current&&<div className="saved-layout"><nav className="saved-nav"><small>Other highlights</small>{collections.map(c=>editingTitle===c.id?
     <input key={c.id} className="inline-title-edit" aria-label="Highlight title" autoFocus
      onFocus={e=>e.target.select()} value={titleDraft} onChange={e=>setTitleDraft(e.target.value)}
      onBlur={finishTitle} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();finishTitle()}else if(e.key==='Escape'){e.preventDefault();setEditingTitle(null)}}}/>:
     <button key={c.id} className={c.id===current.id?'current':''} aria-current={c.id===current.id?'page':undefined}
      onClick={()=>navigate(c.id)} onDoubleClick={()=>{setTitleDraft(c.name);setEditingTitle(c.id)}}>{c.name}</button>)}</nav>
    <section key={current.id} className="saved-content">{current.entries.map((e,i)=><SavedEntry key={e.id||i} entry={e} highlightsVisible={highlightsVisible} onUpdate={changes=>updateEntry(e,i,changes)} onDelete={()=>updateEntry(e,i,{},true)}/>)}
    {current.id==='main'&&<button className="open-chat" onClick={()=>navigate('chat')}>Open conversation</button>}</section></div>}
  </main>}
 </div>
}
