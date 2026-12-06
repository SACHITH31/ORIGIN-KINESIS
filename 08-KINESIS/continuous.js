
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p,ease=x=>{x=clamp(x);return x*x*(3-2*x)},calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const train=[
 [12,16,0],[20,34,0],[34,20,0],[30,43,0],[45,32,0],[17,56,0],[54,23,0],
 [42,66,1],[57,53,1],[66,74,1],[78,52,1],[83,83,1],[58,88,1],[91,64,1]
];
const held=[[24,23,0],[40,29,0],[19,47,0],[63,65,1],[80,71,1],[56,79,1]];
export function classify(x,y,k){
 const neighbors=train.map((r,i)=>({r,i,d:(r[0]-x)**2+(r[1]-y)**2})).sort((a,b)=>a.d-b.d||a.i-b.i).slice(0,k);
 const votes=neighbors.filter(n=>n.r[2]===1).length,cls=votes>k/2?1:0;
 return {neighbors,cls,agreement:Math.max(votes,k-votes)/k};
}
export function mountML(root){
 root.innerHTML='<div class="exp-label">04 / K-NEAREST NEIGHBORS</div><div class="ml-top"><div><strong id="ml-class">Class A</strong><small id="ml-agreement"></small></div><div><small>Held-out test</small><strong id="ml-accuracy"></strong></div></div><svg id="ml-plot" viewBox="0 0 340 240" role="img" aria-label="Interactive two-feature classifier"></svg><div class="ml-legend"><span><i></i>Class A</span><span><i></i>Class B</span><span>Ring = prediction</span></div><div class="ml-params"><label>K <select id="ml-k"><option>1</option><option selected>3</option><option>5</option><option>7</option></select></label><label>X <input id="ml-x" type="range" min="0" max="100" value="52"></label><label>Y <input id="ml-y" type="range" min="0" max="100" value="46"></label></div><small>Click or drag the point on the chart. 14 labeled training samples; 6 separate test samples. Synthetic data only; agreement is not calibrated confidence.</small>';
 const plot=$('#ml-plot',root);let cachedK=0,background='';
 function calc(){
 const k=Number($('#ml-k',root).value),x=Number($('#ml-x',root).value),y=Number($('#ml-y',root).value),r=classify(x,y,k);
 const X=v=>32+v*2.98,Y=v=>214-v*2;
 if(k!==cachedK){cachedK=k;background='';for(let a=0;a<20;a++)for(let b=0;b<20;b++){const c=classify(a*5+2.5,b*5+2.5,k).cls;background+='<rect x="'+X(a*5)+'" y="'+Y((b+1)*5)+'" width="15" height="10" fill="'+(c?'#f1d8c3':'#dce7f4')+'"/>'}}
 plot.innerHTML=background+Array.from({length:6},(_,i)=>'<path d="M'+X(i*20)+' 14V214 M32 '+Y(i*20)+'H330" stroke="#586273" opacity=".12"/>').join('')+r.neighbors.map(n=>'<path d="M'+X(x)+' '+Y(y)+'L'+X(n.r[0])+' '+Y(n.r[1])+'" stroke="#43566b" stroke-dasharray="4 3" opacity=".8"/>').join('')+train.map(n=>'<circle cx="'+X(n[0])+'" cy="'+Y(n[1])+'" r="4.5" fill="'+(n[2]?'#a74e20':'#315e9f')+'"/>').join('')+'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="10" fill="none" stroke="#1c3026" stroke-width="2"/><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="#1c3026"/><text x="180" y="233" text-anchor="middle" font-size="10">Feature X</text><text transform="translate(12 113) rotate(-90)" text-anchor="middle" font-size="10">Feature Y</text>';
 $('#ml-class',root).textContent='Class '+(r.cls?'B':'A');$('#ml-agreement',root).textContent=Math.round(r.agreement*100)+'% neighbor agreement';const correct=held.filter(p=>classify(p[0],p[1],k).cls===p[2]).length;$('#ml-accuracy',root).textContent=correct+'/'+held.length;
 root.dataset.prediction=String(r.cls);
 }
 for(const s of ['#ml-k','#ml-x','#ml-y'])$(s,root).addEventListener('input',calc);
 const move=e=>{const pt=plot.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(plot.getScreenCTM().inverse());$('#ml-x',root).value=Math.round(clamp((p.x-32)/2.98,0,100));$('#ml-y',root).value=Math.round(clamp((214-p.y)/2,0,100));calc()};
 let drag=false;plot.addEventListener('pointerdown',e=>{drag=true;plot.setPointerCapture(e.pointerId);move(e)});plot.addEventListener('pointermove',e=>{if(drag)move(e)});plot.addEventListener('pointerup',()=>drag=false);plot.addEventListener('pointercancel',()=>drag=false);calc();
}
export function mountFlow(){
 // A shared set of four perspective panels carries visual continuity across real section boundaries.
 const items=[
 {from:'education',to:'skills',a:'#book-motion',b:'.bench',title:['LEARNING','TOOLS'],labels:['Foundations','Knowledge','Practice','Experiments'],colors:['#eee8d8','#dce4d7','#d8dfef','#e6c4a8']},
 {from:'skills',to:'anatomy',a:'.bench',b:'#architecture-stack',title:['TOOLS','SYSTEMS'],labels:['Interface','Application','Data','Delivery'],colors:['#f6e8cc','#dce4f5','#dce7cf','#e9dbaf']},
 {from:'anatomy',to:'process-board',a:'#architecture-stack',b:'.note-board',title:['SYSTEMS','ACTION'],labels:['Idea','Think','Design','Build'],colors:['#f2ca7f','#b8d8e8','#c5dcb4','#e8c3dc']}
 ];
 const overlay=document.createElement('div');overlay.id='shared-flow';overlay.setAttribute('aria-hidden','true');overlay.hidden=true;overlay.innerHTML='<div class="flow-stage"><div class="flow-title"><span></span><span></span></div><div class="flow-panels">'+Array.from({length:4},()=>'<div class="flow-paper"><span></span><i></i><i></i></div>').join('')+'</div></div>';document.body.append(overlay);
 const panels=$$('.flow-paper',overlay);let pending=false,old=-1;
 function render(){
 pending=false;if(calm()||innerWidth<=760||innerHeight<580||document.body.classList.contains('film-lock')||$('dialog[open]')||$('#menu-panel.is-open')){overlay.hidden=true;return}
 const vh=innerHeight;let chosen=-1,p=0;
 for(let i=0;i<items.length;i++){const top=document.getElementById(items[i].to).getBoundingClientRect().top;const q=(vh*.92-top)/(vh*.92-vh*.12);if(q>0&&q<1){chosen=i;p=q;break}}
 if(chosen<0){overlay.hidden=true;old=-1;return}
 const it=items[chosen],a=$(it.a),b=$(it.b),A=a.getBoundingClientRect(),B=b.getBoundingClientRect(),t=ease(p);
 if(chosen!==old){old=chosen;overlay.dataset.handoff=it.from+'-'+it.to;const titles=$$('.flow-title span',overlay);titles[0].textContent=it.title[0];titles[1].textContent=it.title[1];panels.forEach((el,j)=>{el.querySelector('span').textContent=it.labels[j];el.style.background=it.colors[j]})}
 const alpha=Math.min(ease(p/.22),1-ease((p-.78)/.22));overlay.hidden=false;overlay.style.setProperty('--flow-opacity',alpha.toFixed(3));overlay.style.setProperty('--flow-p',t.toFixed(3));
 const ax=clamp(A.left+A.width/2,innerWidth*.24,innerWidth*.76),bx=clamp(B.left+B.width/2,innerWidth*.24,innerWidth*.76);
 const ay=clamp(A.top+A.height/2,vh*.27,vh*.73),by=clamp(B.top+B.height/2,vh*.27,vh*.73);
 const stage=$('.flow-stage',overlay);stage.style.left=mix(ax,bx,t)+'px';stage.style.top=mix(ay,by,t)+'px';
 panels.forEach((el,j)=>{
   const d=j-1.5;let x,y,z,rx,ry,rz;
   if(chosen===0){x=mix(d*36,d*109,t);y=mix(d*5,(j%2?1:-1)*25,t);z=mix(d*9,0,t);rx=mix(27,0,t);ry=mix(j<2?-22:22,0,t);rz=mix(d*4,0,t)}
   else if(chosen===1){x=mix(d*109,0,t);y=mix((j%2?1:-1)*25,d*42,t);z=mix(0,(1.5-j)*34,t);rx=mix(0,51,t);ry=mix(0,-13,t);rz=mix(0,-22,t)}
   else{x=mix(0,(j%2?1:-1)*122,t);y=mix(d*42,(j<2?-1:1)*73,t);z=mix((1.5-j)*34,0,t);rx=mix(51,0,t);ry=mix(-13,0,t);rz=mix(-22,[-4,3,-2,4][j],t)}
   el.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg)';
 });
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);document.addEventListener('click',schedule);render();
}
export function mountObservatory(){
 const old=$('#case-study'),gh=$('.github');
 old.innerHTML='<div class="section-bar"><span>03B / DEVELOPER FOOTPRINT</span><span>PUBLIC GITHUB DATA / ON DEMAND</span></div><div class="extra-head"><h2>Work in<br><em>progress.</em></h2><p>A living record of public software activity. Explore the languages and recently updated repositories, with data sourced directly from GitHub.</p></div><div class="observatory-summary"></div><div class="observatory-body"><div class="language-observatory"><div class="obs-label">TECHNOLOGY FINGERPRINT</div><p>Primary languages of sampled public, non-fork, non-archived repositories.</p><div id="language-bars"><p>Loading when visible.</p></div><small id="language-scope"></small></div><div class="repository-observatory"><div class="obs-label">RECENTLY UPDATED PUBLIC PROJECTS</div><div id="obs-repos"><p>Loading when visible.</p></div></div></div><div class="obs-footer"><span id="obs-status" role="status">Waiting for public API</span><button id="obs-refresh">Refresh public data</button><a href="https://github.com/SACHITH31" target="_blank" rel="noopener">View GitHub profile ↗</a></div>';
 old.classList.add('observatory');$('.observatory-summary',old).append(gh);
 const shortcut=document.createElement('a');shortcut.className='footprint-shortcut';shortcut.href='#case-study';shortcut.textContent='Explore live public developer activity ↗';$('.bench').after(shortcut);
 const nav=$('#menu-panel a[href="#case-study"]');if(nav)nav.innerHTML='<span>03B</span>Developer footprint <b>↗</b>';
 const fmt=n=>Number(n).toLocaleString('en-IN');let running=false;
 async function refresh(){
 if(running)return;running=true;const status=$('#obs-status'),button=$('#obs-refresh');button.disabled=true;status.textContent='Fetching public data…';
 try{
 const res=await fetch('https://api.github.com/users/SACHITH31/repos?per_page=100&sort=updated',{signal:AbortSignal.timeout(9000)});
 if(!res.ok)throw Error('HTTP '+res.status);const all=await res.json();if(!Array.isArray(all))throw Error('Invalid response');
 const repos=all.filter(r=>!r.private&&!r.fork&&!r.archived),counts={};for(const r of repos)if(r.language)counts[r.language]=(counts[r.language]||0)+1;
 const lang=Object.entries(counts).sort((a,b)=>b[1]-a[1]);const total=lang.reduce((s,[,n])=>s+n,0);
 const bars=$('#language-bars');bars.replaceChildren();for(const [name,n] of lang.slice(0,8)){const row=document.createElement('div');row.className='language-row';const l=document.createElement('span');l.textContent=name;const track=document.createElement('div');const bar=document.createElement('i');bar.style.width=(n/Math.max(1,total)*100)+'%';track.append(bar);const val=document.createElement('b');val.textContent=fmt(n);row.append(l,track,val);bars.append(row)}
 if(!lang.length)bars.textContent='No primary-language information available.';
 $('#language-scope').textContent=total+' classified repositories / '+repos.length+' eligible in '+all.length+' fetched. Counts, not code bytes.'+(res.headers.get('Link')?.includes('rel="next"')?' First page only.':'');
 const list=$('#obs-repos');list.replaceChildren();for(const r of repos.slice(0,5)){const a=document.createElement('a');a.className='repo-record';a.href='https://github.com/SACHITH31/'+encodeURIComponent(r.name);a.target='_blank';a.rel='noopener';const title=document.createElement('strong');title.textContent=r.name;const meta=document.createElement('small');meta.textContent=(r.language||'Language not listed')+' / Updated '+new Date(r.updated_at).toLocaleDateString('en-IN');a.append(title,meta);list.append(a)}
 if(!repos.length)list.textContent='No eligible repositories returned.';
 status.textContent='Fetched '+new Date().toLocaleString('en-IN')+' / Public data only';
 }catch(e){status.textContent='Public API unavailable or rate-limited. Retry or use the GitHub profile.';if($('#language-bars').textContent==='Loading when visible.')$('#language-bars').textContent='No live language data available.';if($('#obs-repos').textContent==='Loading when visible.')$('#obs-repos').textContent='No live repository data available.'}
 finally{button.disabled=false;running=false}
 }
 $('#obs-refresh').onclick=refresh;const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){refresh();io.disconnect()}},{rootMargin:'100px'});io.observe(old);
 const counter=$('#repos');let last='';new MutationObserver(()=>{const v=counter.textContent;if(v===last)return;last=v;if(!calm())counter.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'})}).observe(counter,{childList:true,subtree:true});
}
export function mountContact(){
 const main=$('.dispatch-main');main.innerHTML='<span>PROFESSIONAL EXPERIENCE / 2024</span><h3>Frontend<br>development intern.</h3><p><strong>Thoughtworks · Hyderabad</strong></p><p>Gained practical experience in frontend development through JavaScript, React, responsive interfaces and API integration projects.</p><div class="experience-tags"><span>JavaScript</span><span>React</span><span>API integration</span></div>';
 const practice=$('.dispatch-side strong');practice.innerHTML='<span>Code</span><span>→ Test</span><span>→ Improve</span>';
 const contact=$('#contact');$('.contact-bottom',contact).innerHTML='<div class="contact-copy"><p>Interested in useful software, thoughtful interfaces and the engineering behind them.</p><span>CONNECT WITH ME</span></div><div class="contact-links"><a class="contact-link" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=kasasachith%40gmail.com" target="_blank" rel="noopener noreferrer"><small>01 / EMAIL - OPEN GMAIL</small><strong>kasasachith@gmail.com</strong><b>↗</b></a><a class="contact-link" href="https://github.com/SACHITH31" target="_blank" rel="noopener"><small>02 / GITHUB</small><strong>@SACHITH31</strong><b>↗</b></a></div><a href="#identity" class="under return-top" id="return-top">Back to top ↑</a>';
 const observer=new IntersectionObserver(e=>{if(e[0].isIntersecting){practice.classList.add('practice-in');observer.disconnect()}},{threshold:.35});observer.observe(practice);mountReturnJourney();
}

function mountReturnJourney(){
 const link=document.getElementById('return-top');const meter=document.createElement('div');meter.className='return-journey';meter.hidden=true;meter.innerHTML='<span>RETURNING TO ORIGIN</span><div class="return-track"><i></i></div><button type="button">Stop</button>';document.body.append(meter);
 const bar=meter.querySelector('i'),stop=meter.querySelector('button');let frame=0,active=false;
 function finish(completed=false){cancelAnimationFrame(frame);frame=0;active=false;meter.hidden=true;document.documentElement.classList.remove('returning-top');if(completed){if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);const h=document.querySelector('#identity h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}}
 function start(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();if(active)finish();const from=scrollY;if(from<1||calm()){window.scrollTo({top:0,behavior:'instant'});finish(true);return}
 const duration=clamp(3200+Math.sqrt(from/Math.max(innerHeight,1))*850,3500,8200),t0=performance.now();active=true;meter.hidden=false;bar.style.transform='scaleX(0)';document.documentElement.classList.add('returning-top');
 function tick(now){if(!active)return;const p=clamp((now-t0)/duration),eased=p*p*(3-2*p);window.scrollTo({top:Math.round(from*(1-eased)),behavior:'instant'});bar.style.transform='scaleX('+p+')';if(p<1)frame=requestAnimationFrame(tick);else{window.scrollTo({top:0,behavior:'instant'});finish(true)}}frame=requestAnimationFrame(tick);}
 link.addEventListener('click',start);stop.onclick=()=>finish();for(const type of ['wheel','touchstart','pointerdown'])window.addEventListener(type,e=>{if(active&&!meter.contains(e.target))finish()},{passive:true});window.addEventListener('keydown',e=>{if(active&&['Escape','ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))finish()});window.addEventListener('pagehide',()=>finish());document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)finish()});
}
