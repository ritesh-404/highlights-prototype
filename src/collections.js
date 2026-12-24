import {lookupBlock} from './data.js';
import {blocks} from './data.js';
export const sampleCollections=[
 ['Filming and cinematography','A wide shot establishes the space before a close-up directs attention to a detail.','Plan a short shot list around the moments that change the scene.'],
 ['Content planning','A useful content calendar starts with the questions your audience asks most often.','Group related questions into themes and plan one practical example for each.'],
 ['Writing and communication','A clear opening helps readers understand why a message matters.','Keep the main point near the beginning and use examples to explain unfamiliar ideas.'],
 ['Creative project notes','A small first version gives you something concrete to discuss.','Record what worked, what surprised you and what you would change next time.'],
 ['Learning strategies','Retrieval practice helps reveal what you remember after a lesson.','Write a few questions and revisit them over several days.']
].map(([name,...texts],i)=>({id:name==='Filming and cinematography'?'cinematography':'sample'+(i-1),name,entries:texts.map((text,j)=>({text,c:['green','blue'][j],note:j===0?'Review this idea in the next draft.':null}))}));
const additions={
 sample0:[
  'Use audience questions as the starting point for a weekly content plan.',
  'Leave room for timely ideas while keeping a few recurring themes.',
  'Review the calendar each Friday and move unfinished drafts forward.'
 ],
 sample1:[
  'Put the request near the beginning of an email so readers can act quickly.',
  'Use a concrete example when introducing a new term.',
  'Read the final draft aloud to catch awkward transitions.'
 ],
 sample2:[
  'Sketch the smallest version that demonstrates the central idea.',
  'Keep a short decision log while building the project.',
  'Ask a friend to try the first version and record where they pause.'
 ],
 sample3:[
  'Space practice sessions across several days.',
  'Check answers after attempting to recall them.',
  'Return to difficult questions during the next session.'
 ],
 cinematography:[
  'Match screen direction across adjacent shots.',
  'Use a medium shot to connect a reaction with the surrounding scene.',
  'Record room tone to make edits between takes smoother.'
 ]
};
const usefulNotes={
 sample0:['Start the calendar with real audience questions.','Turn each theme into a practical example.','Keep some space open for timely ideas.'],
 sample1:['Lead with the point the reader needs.','Examples make unfamiliar terms easier to follow.','Read aloud during the final edit.'],
 sample2:['Build a small version before expanding.','Record decisions as the project develops.','Observe where a new reader or user hesitates.'],
 sample3:['Space sessions instead of cramming.','Attempt recall before checking the answer.','Revisit the hardest questions next time.'],
 cinematography:['Establish the space before cutting closer.','Plan the shots before filming.','Check continuity between shots.']
};
const continuations={
 sample0:[
  'For example, if several readers ask how to start a project, turn that question into a beginner walkthrough. Keep the original wording nearby so the post answers the question they actually asked.',
  'A theme gives you a useful way to plan several posts without repeating yourself. A tutorial, a worked example and a checklist can each approach the same topic from a different angle.',
  'Look through recent replies and collect recurring questions in one place. Choose the questions you can answer with a clear example and save the rest for later research.',
  'A reader question or a timely announcement may deserve a place in the schedule. Keep one open slot each week so you can respond without moving every planned post.',
  'Check which drafts are ready, which need an example and which no longer fit the week. Move unfinished work to a specific date so it stays easy to find.'
 ],
 sample1:[
  'If you are asking a teammate to review a draft, say which draft and when you need feedback. Then add the context that helps them decide what to focus on.',
  'For instance, explain an unfamiliar term using a situation the reader already knows. Check that the example supports the definition and does not introduce a second confusing idea.',
  'In an email, put the decision or request in the first paragraph. Follow it with the context and deadline so the reader can understand the next step immediately.',
  'Suppose you are explaining a new planning method. Show how a small team would use it during a weekly meeting, then describe what changes in their workflow.',
  'Listen for sentences that are difficult to say in one breath. Split long sentences and check that each paragraph leads naturally into the next.'
 ],
 sample2:[
  'For a new reading app, a simple screen with a saved passage and a note may be enough for an initial test. Use that version to learn whether the interaction makes sense.',
  'Write down the question you are trying to answer before adding features. A short record of your observations helps you explain why the next version changed.',
  'For a poster concept, make one rough composition with the headline and main image. Check whether the central message is clear before spending time on detailed artwork.',
  'Record the options you considered and the reason you chose one. Revisit the log when a decision comes up again so you can build on what you learned.',
  'Give the person a realistic task and watch without guiding every step. Ask what they expected to happen, then use the observation to choose one improvement.'
 ],
 sample3:[
  'Close the notes and explain the idea in your own words. Compare your explanation with the lesson afterward to find gaps worth reviewing.',
  'For a history lesson, ask yourself what caused an event and how the events were connected. Revisit the questions later before looking at the answers.',
  'A short review tomorrow and another a few days later can reveal what still needs work. Adjust the next review based on what you recall.',
  'After answering a question from memory, check the source and correct any errors. Try the question again in a later session to see whether the correction sticks.',
  'Separate questions you answered confidently from those that took longer. Begin the next session with the difficult ones and gradually mix in earlier material.'
 ],
 cinematography:[
  'In a short scene, begin with a view that shows where the characters are standing. Move closer when a gesture or expression becomes important to the viewer.',
  'List the action, framing and sound needed for each shot. A short plan helps you capture the moments that connect the scene when you edit.',
  'If a character moves left to right in one shot, consider how that direction reads in the next. Review the pair together to check that the movement remains clear.',
  'A medium shot can show both a character’s expression and their interaction with an object. Cut to a close-up when the object itself carries the next beat.',
  'After recording dialogue, capture a quiet stretch of the same location. That background sound can help smooth gaps between takes during editing.'
 ]
};
export function enrichSamples(samples){
 const prepared=samples.map(c=>{
  const original=sampleCollections.find(s=>s.id===c.id);
  if(!original||c.entries.length!==2||c.entries[0].text!==original.entries[0].text||c.entries[0].note!=='Review this idea in the next draft.'||c.entries[1].note)return c;
  const notes=usefulNotes[c.id];
  return {...c,entries:[...c.entries.map((e,i)=>({...e,note:notes[i]})),...additions[c.id].map((text,i)=>({text,c:['purple','orange','blue'][i],note:i<1?notes[2]:null}))]};
 });
 return prepared.map(c=>{
  const original=sampleCollections.find(s=>s.id===c.id);
  if(!original||!continuations[c.id])return c;
  const known=[...original.entries.map(e=>e.text),...additions[c.id]];
  return {...c,entries:c.entries.map(e=>{
   const i=known.indexOf(e.text);
   return i<0?e:{...e,text:e.text+' '+continuations[c.id][i],
    note:e.note||(i>=3?continuations[c.id][i].split('.')[0]+'.':null)};
  })};
 });
}
export function getCollections(hs,samples){
 const groups=new Map();
 const order=new Map(blocks.map((b,i)=>[b.id,i]));
 const sorted=[...hs].sort((a,b)=>{const [ab,af]=a.b.split(':');const [bb,bf]=b.b.split(':');return (order.get(ab)??Infinity)-(order.get(bb)??Infinity)||(af?1:0)-(bf?1:0)||a.s-b.s});
 sorted.forEach(h=>{
  const b=lookupBlock(h.b);if(!b)return;
  let g=groups.get(h.g);
  if(!g){g={id:h.g,c:h.c,note:h.note,updated:h.updated,bookmarked:h.bookmarked,parts:[],segments:[]};groups.set(h.g,g)}
  const text=b.text.slice(h.s,h.e);
  g.parts.push(text);g.segments.push({text,t:b.t,b:b.id,base:b.id.split(':')[0],field:b.field,s:h.s,e:h.e});
 });
 const entries=[...groups.values()].map(g=>({...g,text:g.parts.join(' ')}));
 return [...(entries.length?[{id:'main',name:'X Growth Insights',entries}]:[]),...samples.filter(s=>s.entries.length)];
}
export function titleParts(text=''){
 const words=text.trim().split(/\s+/);
 return [words.slice(0,11).join(' ')+(words.length>11?'…':''),words.slice(11).join(' ')];
}
