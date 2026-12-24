let n=0;const B=(t,text,x={})=>({id:'b'+(++n),t,text,...x});
export const blocks=[
B('p','I went through the actual X repository, including the scoring code, ranking parameters, Phoenix retrieval model, cold-start logic, candidate filters and recommendation pipeline.'),
B('b','There are some genuinely useful findings here that are much more interesting than the usual advice about posting at particular times, using hashtags or getting likes.'),
B('p','The biggest takeaway:'),
B('b','X is trying to predict what an individual viewer will do with your post, not simply count how many likes it receives.'),
B('p','That changes how I\'d approach growing an account on X. Below is my breakdown, separating what the source code confirms from what I recommend doing as a creator.'),
B('h','1. Understand how X actually distributes your posts'),
B('p','The For You system has two major content sources.'),
B('c','1. In-network',{tag:'Existing audience'}),B('c','Posts from accounts the viewer already follows.'),B('c','This is handled by Thunder, which maintains recent posts from followed accounts.'),
B('c','2. Out-of-network',{tag:'Discovery'}),B('c','Posts from accounts the viewer doesn\'t follow.'),B('c','This comes from several sources:'),
B('li','Phoenix: machine-learning-based post retrieval.'),B('li','SimClusters: finds posts through clusters of users and accounts that engage with similar content.'),B('li','Popular posts: shared lists of recent popular content.'),
B('c','Both sources enter the ranking pipeline.'),B('c','The system then filters, predicts viewer behaviour, scores posts and selects the posts that make it into the feed.'),
B('p','Source: X\'s official system architecture'),
B('h3','What this means for you'),
B('p','You do not need a large following to reach people who don\'t follow you.'),
B('p','X has dedicated systems for discovering content outside someone\'s following network.'),
B('p','But your content needs to be relevant to the people those systems are trying to find it for.'),
B('p','My recommendation: Build an account around a recognisable subject or audience.'),
B('p','For example, instead of posting about:'),
...['AI','Motivation','Technology','Business','Random trending topics'].map(x=>B('li',x)),
B('p','Build a recognisable content identity around something like:'),
...['Practical AI tools for students and beginners.','Building businesses using AI.','Interesting technology explained simply.','Lessons from building projects in public.'].map(x=>B('li',x)),
B('p','This is not a documented keyword bonus. It is a strategic inference from the viewer-history, embedding and topic-based retrieval architecture.'),
B('h2','2. The most important discovery: Likes are NOT the whole game'),
B('p','This is probably the most important section in the repository.'),
B('p','Phoenix predicts different actions a viewer might take after seeing a post.'),
B('p','The README groups them into five categories.'),
...[['Engagement','Likes, replies, reposts, quotes, shares'],['Clicks','Post clicks, profile clicks, link clicks, photo expansion, video opens'],['Attention','Dwell time, video viewing, time spent'],['Author','Probability of following the author'],['Negative feedback','Not interested, mute, block, report, not dwelled']].map(([a,b])=>B('row',a,{v:b})),
B('p','Source: Scoring and Ranking'),
B('p','The simplified formula is: Score = Σ Weight(i) × P(Action(i))'),
B('p','Notice that it predicts probabilities rather than simply adding up engagement counts.'),
B('b','Actual weights from the repository'),B('p','I checked home-mixer/params/param.rs.'),B('p','Some of its checked-in defaults are:'),
...[['Predicted action','Weight'],['Favorite / Like','0.708'],['Reply','5.0'],['Repost','1.0'],['Share via DM','5.0'],['Share via copy link','20.0'],['Follow author','4.0'],['Click','0.274'],['Open link','0.2'],['Not interested','-53.07'],['Mute author','-58.8'],['Report','-234.0']].map(([a,b])=>B('row',a,{v:b,w:1})),
B('p','These are particularly interesting because they reveal the different behaviours X models.'),
B('p','Important: Do not interpret these as equivalent engagement counts.'),
B('p','X explicitly warns against the misconception that one report cancels out 468 likes, for example.'),
B('p','The weights multiply predicted probabilities, not raw engagement counts. Those probabilities also depend on the individual viewer\'s behaviour. The baseline probability of reporting is much lower than the probability of liking.'),
B('p','The values are configuration defaults, not immutable values that every request necessarily uses.'),
B('h3','What you should do with this information'),
B('p','Build posts that generate different kinds of genuine value.'),
B('b','A. Create shareable content'),B('p','Instead of asking:'),B('p','"How can I get people to like this?"'),
B('p','Ask:'),B('p','"Would someone send this to a friend?"'),B('p','Examples:'),
...['A useful resource list.','A discovery that saves someone time.','An explanation of something complicated.','A genuinely surprising observation.','A practical checklist.'].map(x=>B('li',x)),
B('b','B. Create follow-worthy content'),B('p','Follow-author is an explicit prediction.'),B('p','Your content should give someone a reason to want your next post.'),B('p','A good approach is to build recurring content series.'),B('p','For example:'),
...['AI Tool of the Day.','One Business Lesson Every Day.','Interesting Tech Discoveries.'].map(x=>B('li',x)),
B('p','You\'re giving people a reason to follow a continuing source of value.'),
B('b','C. Generate meaningful conversations'),
B('p','A useful question gives readers something specific to contribute. Ask about an experience, a decision or a result they can describe.'),
B('p','For example, after sharing a lesson from a project, ask readers what they would try first and why.'),
...['Share your own answer before asking for theirs.','Respond to thoughtful replies with a specific follow-up.','Turn recurring questions into a future post.'].map(x=>B('li',x)),
B('h2','3. Build a repeatable posting routine'),
B('p','Choose a few themes you can return to each week. Each theme should give readers a clear reason to follow the series.'),
B('b','Start with three themes'),
...['Explain a concept using a real example.','Show what you learned while building something.','Share a short resource list with context for each link.'].map(x=>B('li',x)),
B('p','Keep a small list of ideas as you work. A useful observation from today can become tomorrow’s draft.'),
B('h3','A simple post structure'),
B('p','Open with the takeaway, give one concrete example, then explain how the reader can use it.'),
B('p','If the idea needs more room, split it into a short sequence. Make each part useful on its own.'),
B('h2','4. Measure what your readers find useful'),
B('p','Review several posts together before drawing conclusions. A single post can be affected by timing, topic and the audience that sees it.'),
B('p','Keep a simple record of the topic, format and response for each post. Look for patterns you can test again.'),
...['Did readers ask follow-up questions?','Which examples were shared with other people?','Which posts led readers to explore your profile?','What did people say they found useful?'].map(x=>B('li',x)),
B('p','Try changing one part of your next post at a time. This makes the results easier to interpret.'),
B('h2','5. Your next seven days'),
B('p','Use the first week to establish a baseline and collect ideas for the next one.'),
B('b','Day 1 — Choose your focus'),
B('p','Write one sentence describing the audience you want to help and the questions they regularly face.'),
B('b','Days 2–4 — Publish useful examples'),
...['Publish one explanation with a concrete example.','Share a project lesson and the decision behind it.','Post a short checklist readers can use immediately.'].map(x=>B('li',x)),
B('b','Days 5–7 — Review and refine'),
B('p','Read the replies, note recurring questions and compare the posts. Pick one idea to expand into a series next week.'),
B('h3','Before you publish'),
...['Is the main point clear in the opening sentence?','Does the example support the takeaway?','Would the post still help someone who is new to the topic?','Have you checked any claims or links you included?'].map(x=>B('li',x)),
B('p','The goal is to make useful posts consistently and learn from the people who read them. You can refine the routine as you gather more feedback.'),
B('h2','6. Make the opening worth reading'),
B('p','A strong opening gives readers a reason to continue. Tell them what they will learn and make sure the rest of the post delivers that value.'),
B('p','Instead of introducing a topic in general terms, describe a specific problem and the result you reached. A concrete promise helps readers decide whether the post is relevant to them.'),
B('h3','A structure you can reuse'),
...['Opening: State the useful takeaway in one sentence.','Context: Explain why the problem matters to your audience.','Example: Show a real decision, result or comparison.','Conclusion: Give the reader one practical next step.'].map(x=>B('li',x)),
B('p','For example, replace a broad claim about productivity tools with a description of how you organized a project handoff. Explain the steps you took and include a detail someone else could try.'),
B('h2','7. Keep a small experiment log'),
B('p','Choose one question to test across several posts. For instance, compare a short explanation with a worked example on the same subject and record the response to each.'),
B('p','Keep the topic and audience as similar as you reasonably can. Note the date, format, replies and any questions readers ask so you can interpret the results later.'),
B('p','Treat a single successful post as a clue. Repeat the approach with another example before making it a regular part of your content plan.'),
B('h2','8. Turn feedback into the next draft'),
B('p','Collect questions that appear in replies and group them by the problem they describe. When a question comes up repeatedly, write a follow-up that answers it with a practical example.'),
B('p','At the end of the week, choose one lesson to keep and one thing to change. Use both to plan the next few posts and review the results again.'),
B('user','Can you turn this into a two-week posting plan for someone who is just starting? I want examples of what to write, how to measure the results, and what to change if the posts get very little engagement.'),
B('h2','A two-week plan for a new creator'),
B('p','Start with one audience and one problem you can explain from experience. For this example, imagine you help students organize small projects. Your goal for the first two weeks is to learn which explanations are useful and which questions remain unanswered.'),
B('p','Prepare three kinds of posts before you publish. Give each one a specific takeaway and an example a reader can use immediately.'),
B('li','A walkthrough shows how you turn a broad assignment into three small tasks. Include the original task, your breakdown and the first action to take.'),
B('li','A project lesson describes a decision you made, what happened and what you would do differently. Share enough context for someone to recognize the same situation.'),
B('li','A checklist helps readers review their work before a deadline. Keep each item actionable and explain when to use the checklist.'),
B('h3','Week one — establish a baseline'),
B('p','On Monday, publish the walkthrough. Open with the problem of having an assignment that feels too large, then show your three steps. End by asking which step readers find hardest.'),
B('p','On Wednesday, share the project lesson. Describe a time when your first plan was too ambitious and how you narrowed the scope. On Friday, publish the checklist and invite readers to try it on their next assignment.'),
B('h3','What to record'),
B('p','For each post, record the topic, format, date and available engagement measures. Read the replies for questions and examples of how people used the advice. If you can see impressions, compare responses in the context of how many people saw each post.'),
B('p','Keep the notes in a simple table. A post with few replies may still be useful if readers save or share it. Avoid drawing strong conclusions from a single post, especially while your audience is small.'),
B('h3','Week two — test one change'),
B('p','Choose the most useful question from the first week. Write a new explanation of that question with a different example. Keep the audience and topic consistent so the change in presentation is easier to evaluate.'),
B('p','If engagement is low, first check whether the opening makes the benefit clear. Try a more specific example in the next post and ask a question that readers can answer from experience. Give the experiment several attempts before changing your entire topic.'),
B('p','At the end of the second week, compare the posts and write down one thing to repeat and one thing to improve. Use that decision to plan the following week. A small, consistent review is easier to maintain than a complicated dashboard.')
];
const ids=(a,z)=>blocks.filter((_,i)=>i>=a&&i<=z);
const find=t=>blocks.findIndex(b=>b.text.startsWith(t));
let g=0;const seed=(a,z,c,note)=>{g++;return ids(a,z).map(b=>({id:'s'+g+b.id,g:'g'+g,b:b.id,s:0,e:b.text.length,c,note:note?'Seeded note':null}))};

const featured=[
 ['A strong opening gives','green','Use the opening to promise a specific takeaway and check that the post delivers it.'],
 ['Instead of introducing a topic','orange','Replace broad claims with a concrete problem and result in the next draft.'],
 ['For example, replace a broad claim','pink','Try a project handoff example to make the advice easier to apply.'],
 ['Choose one question to test','blue','Compare formats on the same subject before choosing a default.'],
 ['Keep the topic and audience','purple','Record dates and reader questions alongside results.'],
 ['Collect questions that appear','green','Turn repeated questions into a practical follow-up post.']
];
export const seeds=featured.flatMap(([prefix,c,note],i)=>{
 const b=blocks.find(b=>b.text.startsWith(prefix));
 return b?[{id:'featured'+i,g:'featured'+i,b:b.id,s:0,e:b.text.length,c,note}]:[];
});
const followupStart=blocks.findIndex(b=>b.t==='user'&&b.text.startsWith('Can you turn this into a two-week'));
export const followupSeeds=(()=>{
 const end=blocks.findIndex((b,i)=>i>followupStart&&b.text.startsWith('A project lesson describes'));
 if(followupStart<0||end<0)return [];
 return blocks.slice(followupStart+3,end+1).map(b=>({
  id:'followup-highlight-'+b.id,g:'followup-plan',b:b.id,s:0,e:b.text.length,c:'blue',
  note:'Save this structure for the first week: a walkthrough, a project lesson and a checklist give each post a distinct purpose.'
 }));
})();
export function lookupBlock(id){
 const [base,field]=id.split(':');
 const b=blocks.find(x=>x.id===base);
 if(!b)return null;
 if(field==='value'&&b.v!=null)return {...b,id,text:String(b.v),field};
 if(field==='tag'&&b.tag)return {...b,id,text:b.tag,field};
 return field?null:b;
}