
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const names=['Idea','Think','Select','Design','Code','Test','Publish'];
const captions=['Collect possibilities','Evaluate feasibility','Choose a direction','Shape the experience','Implement the essentials','Verify the result','Deliver and keep learning'];
// Illustrative design exercise, not a record of actual client decisions.
const ideas=[
 ['journey','Connected journey','Tell a coherent story','story'],
 ['identity','Clear identity','Show name and purpose early','story'],
 ['projects','Project evidence','Make the work understandable','work'],
 ['keyboard','Keyboard access','Keep every essential action reachable','quality'],
 ['mobile','Mobile layout','Preserve readability on small screens','quality'],
 ['motion','Meaningful motion','Use motion to explain a change','story'],
 ['fallback','Reduced-motion fallback','Offer a calm, complete experience','quality'],
 ['data','Public developer data','Use verified data with a fallback','work'],
 ['demo','Interactive demos','Let visitors try sample workflows','work'],
 ['performance','Render on demand','Avoid wasted GPU work','quality'],
 ['contact','Contact links','Make it easy to reach me','story'],
 ['docs','Release notes','Record changes and limitations','work'],
 ['color','Distinct typography','Give key content a clear hierarchy','story'],
 ['contrast','Readable contrast','Make text easy to scan','quality'],
 ['sound','Ambient soundtrack','Optional; not essential to the portfolio','optional'],
 ['login','Visitor accounts','Unneeded friction for a portfolio','optional'],
 ['rank','Visitor leaderboard','Distracts from the actual projects','optional'],
 ['particles','Constant particles','Visual cost without clear meaning','optional'],
 ['video','Autoplay heavy video','Costs bandwidth; use lightweight previews','optional'],
 ['popup','Repeated popups','Interrupts the journey','optional'],
 ['cursor','Novelty cursor everywhere','Prefer contextual interaction cues','optional'],
 ['all','Show every repository','Curate useful evidence instead','optional'],
 ['social','Social feed widget','Keep the contact experience focused','optional'],
 ['theme','Multiple theme controls','Prioritize a cohesive visual identity','optional']
];
const palette={story:'#f2ca7f',work:'#b8d8e8',quality:'#c5dcb4',optional:'#e8c3dc'};
const keep=[ideas.map(x=>x[0]),ideas.slice(0,14).map(x=>x[0]),['journey','identity','projects','keyboard','data','demo','performance','contact'],['journey','identity','projects','keyboard','demo','performance','contact'],['journey','projects','keyboard','demo','performance','contact'],['journey','projects','keyboard','performance','contact'],['journey','projects','keyboard','performance','contact']];
// Content changes follow the same idea identities, rather than replacing the entire board.
const content=[
 {},
 {journey:['Connect chapters','Find where the narrative breaks'],projects:['Curate evidence','Select projects with understandable outcomes'],motion:['Motion budget','Choose meaningful transitions'],keyboard:['Accessibility','Check keyboard and reduced motion'],data:['API feasibility','Check rate limits and fallback'],demo:['Demo scope','Choose safe sample interactions']},
 {journey:['Journey direction','One continuous, reversible story'],identity:['Identity first','Name, role and purpose'],projects:['Project proof','Show representative work'],keyboard:['Accessible baseline','Keep essential content reachable'],data:['Verified public data','No private data or fabricated metrics'],demo:['Interactive sample','Explain behavior with a demo'],contact:['Contact','Email and GitHub']},
 {journey:['Storyboard','Map the chapter handoffs'],identity:['Visual hierarchy','Design the opening and typography'],projects:['Project layout','Make evidence easy to inspect'],keyboard:['Accessible states','Focus, contrast and motion alternatives'],demo:['Interaction design','Design input, action and result'],contact:['Closing experience','Make contact straightforward'],performance:['Motion budget','Design for efficient rendering'],projects:['Project layout','Curate projects and public evidence']},
 {journey:['Build transitions','Reversible scroll choreography'],projects:['Build project reel','Expose meaningful descriptions'],keyboard:['Keyboard controls','Keep focus and state predictable'],demo:['Implement demos','Use safe illustrative data'],performance:['Rendering strategy','Pause offscreen work and handle slow devices'],contact:['Contact actions','Email and GitHub links']},
 {journey:['Scroll paths','Forward, reverse and rapid movement'],projects:['Project checks','Exercise selection and demo controls'],keyboard:['Accessibility checks','Focus, touch and reduced motion'],performance:['Performance checks','Measure and reduce unnecessary work'],contact:['Link checks','Verify the contact destinations']},
 {journey:['Release notes','Describe what changed\nPreserve a recoverable version'],projects:['What if?','Could visitors explore a real project workflow?\nCould the story adapt to their interests?'],keyboard:['Future improvements','Refine keyboard journeys\nTest more screen sizes\nImprove motion alternatives'],performance:['Next experiment','Profile on real hardware\nImprove rendering efficiency'],contact:['Feedback loop','Invite useful feedback\nTurn it into the next idea']}
];
const reasons={sound:'Not essential to understanding the work',login:'Avoid unnecessary access barriers',rank:'Unrelated to the portfolio goal',particles:'Motion without explanatory value',video:'Prefer lightweight demos',popup:'Avoid interrupting the journey',cursor:'Retain contextual cues only',all:'Curate evidence',social:'Keep contact focused',theme:'Maintain a coherent identity'};
const removeOrder=['login','rank','popup','particles','video','all','social','theme','cursor','sound'];
const delays=Object.fromEntries(removeOrder.map((id,i)=>[id,[0,.02,.05,.10,.12,.17,.22,.24,.28,.31][i]]));
function arrange(ids,stage){
 const n=ids.length,cols=n>18?6:n>10?5:n>6?4:3,rows=Math.ceil(n/cols),w=100/cols,h=100/rows;
 return Object.fromEntries(ids.map((id,i)=>{const row=Math.floor(i/cols),count=Math.min(cols,n-row*cols),col=i%cols;return [id,{x:(100-count*w)/2+col*w+1.2,y:row*h+2.5,w:w-2.4,h:h-5,angle:stage===0?[-4,3,-2,4,-3,2][i%6]:[-2,1.3,-1,2][i%4]}]}));
}
const layouts=keep.map(arrange);
export function mountCycle(){
 const board=$('#process-board'),deck=$('#stage-notes'),grid=$('.board-grid',board);
 board.classList.add('studio-cycle');deck.innerHTML='';grid.insertAdjacentHTML('afterbegin','<svg class="idea-threads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>');
 const threads=$('.idea-threads',grid);
 const notes=ideas.map(([id,title,detail,type],i)=>{const el=document.createElement('article');el.className='idea-note';el.dataset.idea=id;el.style.setProperty('--paper-color',palette[type]);el.innerHTML='<span class="tape"></span><small>'+String(i+1).padStart(2,'0')+' / '+type.toUpperCase()+'</small><strong></strong><p></p><span class="idea-state"></span>';deck.append(el);return {id,title,detail,type,el}});
 $('.board-chrome',board).insertAdjacentHTML('afterend','<div class="cycle-context"><strong id="cycle-context"></strong><span id="cycle-reason"></span></div>');
 $('.rev-bottom',board).innerHTML='<span>ILLUSTRATIVE DEVELOPMENT PROCESS / SCROLL OR SELECT A STAGE</span><span id="stage-progress-label">01 / 07</span>';
 const stops=$$('.stage-stop',board);
 const ring=$('.orbit-words textPath',board);if(ring){ring.textContent='ASK • MAKE • TEST • LEARN • ';ring.setAttribute('textLength','230');ring.setAttribute('lengthAdjust','spacing')}
 let manual=0,last=-1,pending=false;
 function setStage(index){if(index===last)return;last=index;$('#stage-name').textContent=String(index+1).padStart(2,'0')+' / '+names[index].toUpperCase();$('#cycle-context').textContent=captions[index];$('#stage-progress-label').textContent=String(index+1).padStart(2,'0')+' / 07';stops.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===index));b.classList.toggle('completed',i<index)});notes.forEach(n=>{const pair=content[index][n.id]||[n.title,n.detail];n.el.querySelector('strong').textContent=pair[0];n.el.querySelector('p').textContent=pair[1];n.el.querySelector('.idea-state').textContent=index===5&&keep[index].includes(n.id)?'CHECK':index===6&&keep[index].includes(n.id)?'NEXT':n.type==='optional'?'OPTIONAL':'';});}
 function draw(){
 pending=false;const simple=matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth<=760||innerHeight<580;
 const p=clamp((scrollY-board.offsetTop)/Math.max(1,board.offsetHeight-innerHeight)),pos=simple?manual+.6:Math.min(6.9999,p*7),index=Math.floor(pos),f=pos-index;
 setStage(index);
 const prev=layouts[Math.max(0,index-1)],next=layouts[index],t=simple?1:ease(f/.37);
 let count=0,removed=[];
 for(const n of notes){
   const a=prev[n.id],b=next[n.id];let v=1,q=b||a;
   if(!q){n.el.hidden=true;continue}
   if(!b){const d=index===1?(delays[n.id]??.15):((ideas.findIndex(x=>x[0]===n.id)%5)*.035);v=simple?0:1-ease((f-d)/.15);if(v<.99)removed.push(n.id)}
   else if(!a){v=simple?1:ease(f/.28)}
   else if(index===0){v=simple?1:ease((f-(ideas.findIndex(x=>x[0]===n.id)%6)*.022)/.18)}
   const x=a&&b?a.x+(b.x-a.x)*t:q.x,y=a&&b?a.y+(b.y-a.y)*t:q.y,w=a&&b?a.w+(b.w-a.w)*t:q.w,h=a&&b?a.h+(b.h-a.h)*t:q.h;
   n.el.hidden=v<.008;n.el.classList.toggle('discarding',!b&&index===1);if(b&&v>.95)count++;
   n.el.style.setProperty('--nx',x+'%');n.el.style.setProperty('--ny',y+'%');n.el.style.setProperty('--nw',w+'%');n.el.style.setProperty('--nh',h+'%');n.el.style.setProperty('--na',q.angle+'deg');n.el.style.setProperty('--nv',v.toFixed(3));n.el.style.setProperty('--fly',((1-v)*(x<50?-1:1)*170)+'px');
 }
 const edges=index===1?[['journey','identity'],['projects','demo'],['keyboard','fallback'],['motion','performance'],['data','docs']]:index>=2?[['journey','projects'],['projects','demo'],['keyboard','contact'],['performance','journey'],['data','projects']]:[];
 threads.innerHTML=simple?'':edges.filter(([a,b])=>next[a]&&next[b]).map(([a,b])=>{const A=next[a],B=next[b];return '<path d="M'+(A.x+A.w/2)+' '+(A.y+A.h/2)+' Q50 50 '+(B.x+B.w/2)+' '+(B.y+B.h/2)+'" fill="none" stroke="#75887d" stroke-width=".35" stroke-dasharray="1.2 1.2" opacity="'+t+'"/>'}).join('');
 $('#board-count').textContent=String(count).padStart(2,'0')+' / '+String(keep[index].length).padStart(2,'0');
 $('#cycle-reason').textContent=index===1&&removed.length&&f<.48?reasons[removed.at(-1)]||'Narrowing the scope':index===1?'Keep the useful ideas; remove distractions.':index===2?'Consolidate related ideas into a focused direction.':index===3||index===4?'Combine related tasks, retaining the important requirements.':index===6?'Delivery is a starting point, not the end.':index===5?'Check real paths and record what still needs work.':'Related notes stay connected as the work evolves.';
 $$('.stage-wire',board).forEach((wire,j)=>{const c=j<index?1:j===index?ease((f-.79)/.21):0;wire.style.setProperty('--charge',c.toFixed(3));wire.classList.toggle('transferring',!simple&&j===index&&f>.79)});
 board.dataset.stage=String(index);board.dataset.cycleProgress=p.toFixed(3);board.dataset.notes=String(count);
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 stops.forEach((b,i)=>b.onclick=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth<=760||innerHeight<580){manual=i;draw()}else scrollTo({top:board.offsetTop+(board.offsetHeight-innerHeight)*(i+.58)/7,behavior:'smooth'})});
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);draw();
}
