import {useState} from 'react';
import {Icon} from '../icons.jsx';
const Item=({i,t,onClick,active})=><button onClick={onClick} className={`side-item ${active?'side-active':''}`}><Icon n={i} s={20}/>{t}</button>;
const Sec=({t})=><div className="px-2 pt-5 pb-1 text-sm text-muted">{t}</div>;
export default function Sidebar({open,onCollapse,onExpand,onLibrary,onChat,active,collections,onOpen}){
 const [preview,setPreview]=useState(false);
 if(!open)return <aside className="side-rail">
  <button className="rail-logo" onClick={onExpand} title="Expand sidebar"><Icon n="logo"/></button>
  {['newchat','search','sidebar','library'].map(i=><button key={i} className="rail-button" title={i==='sidebar'?'Expand sidebar':i} onClick={i==='sidebar'?onExpand:onChat}><Icon n={i}/></button>)}
  <div className="rail-highlight" onMouseEnter={()=>setPreview(true)} onMouseLeave={()=>setPreview(false)} onFocus={()=>setPreview(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPreview(false)}}>
   <button className={'rail-button '+(active?'side-active':'')} onClick={onLibrary} aria-label="My highlights"><Icon n="highlighter"/></button>
   {preview&&<div className="rail-preview"><small>Highlights</small><button onClick={onLibrary}>My highlights</button>{collections.map(c=><button key={c.id} onClick={()=>{setPreview(false);onOpen(c.id)}}>{c.name}</button>)}</div>}
  </div>
  <button className="rail-expand" onClick={onExpand} aria-label="Expand sidebar" title="Expand sidebar"><Icon n="sidebar"/></button>
 </aside>;
 return <>
 <button className="sidebar-backdrop" aria-label="Close sidebar" onClick={onCollapse}/>
 <aside className="app-sidebar w-72 shrink-0 bg-side border-r border-line flex flex-col h-full select-none">
 <div className="flex items-center justify-between p-4"><span className="font-semibold text-xl">ChatGPT</span><span className="flex items-center gap-3"><Icon n="search" s={20}/><button className="sidebar-toggle" onClick={onCollapse} aria-label="Collapse sidebar" title="Collapse sidebar"><Icon n="sidebar"/></button></span></div>
 <nav className="px-2 overflow-y-auto scroll flex-1">
 <Item i="newchat" t="New chat" onClick={onChat}/><Item i="images" t="Images"/><Item i="scheduled" t="Scheduled"/><Item i="library" t="Library"/>
 <Item i="highlighter" t="Highlights" onClick={onLibrary} active={active}/><Item i="plugins" t="Plugins"/><Item i="explore" t="Explore"/>
 <Sec t="Pinned"/><Item i="book" t="X Growth Insights" onClick={onChat}/>
 <Sec t="Projects"/><Item i="code" t="Code discussion"/><Item i="book" t="Homework"/>
 <Sec t="Recents"/>{['Explain Zero Vectors','Describe Image','Resume Lyfta Workout','Triceps Back Exercises','Designing Soft Shadows','Biology Homework Help'].map(t=><div key={t} className="h-9 px-2 flex items-center text-sm">{t}</div>)}
 </nav>
 <div className="p-3 border-t border-line"><div className="px-2 pb-2 text-sm"><div className="text-ac-blue">Ritesh nishad</div><div className="text-xs text-muted">Free</div></div>
 <div className="flex items-center justify-center gap-2 h-10 rounded-full border border-line text-sm"><Icon n="gift" s={16}/>Claim offer</div></div>
 </aside></>;
}
