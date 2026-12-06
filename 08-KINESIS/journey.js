
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const stages=[
 ['Idea','01 / DISCOVER','#f3cf86',['Notice a real problem','Listen to the people affected','Ask what would make it easier','Write down the first hypothesis']],
 ['Think','02 / EXPLORE','#bed8c0',['Map the constraints','Compare possible approaches','Check feasibility','Decide what success means']],
 ['Select','03 / DECIDE','#d3c5e9',['Choose a useful direction','Define the smallest viable scope','Identify the risks','Set clear acceptance criteria']],
 ['Design','04 / SHAPE','#edbdb0',['Sketch the user journey','Prototype the important states','Make the interface accessible','Design for failure and recovery']],
 ['Code','05 / BUILD','#b7d6e6',['Separate responsibilities','Implement one feature at a time','Keep changes understandable','Check inputs and state']],
 ['Test','06 / VERIFY','#d9dfaa',['Exercise the expected paths','Try edge cases and failures','Check motion and performance','Fix issues and test again']],
 ['Publish','07 / DELIVER','#efc8a9',['Review the final changes','Write clear release notes','Preserve a recoverable version','Collect feedback for the next idea']]
];
const lines=[['I build','software','with purpose.'],['I study','AI & ML','with curiosity.'],['I turn','ideas','into working things.'],['I learn,','test','and improve.']];
const highlights={'software':'ink-blue','AI & ML':'ink-rust','ideas':'ink-green','test':'ink-violet'};
function titleMarkup(){
 return lines.map(parts=>'<span class="about-line">'+parts.map(p=>'<span class="about-phrase '+(highlights[p]||'')+'">'+p.split(' ').map(w=>'<span class="about-word">'+Array.from(w).map(c=>'<i>'+c+'</i>').join('')+'</span>').join(' ')+'</span>').join(' ')+'</span>').join('');
}
export function mountJourney(){
 const about=$('.about-text');
 about.innerHTML=titleMarkup();about.setAttribute('aria-label',lines.map(l=>l.join(' ')).join(' '));
 $('.about-index').textContent='A LITTLE ABOUT ME / IN MY OWN WORDS';
 const board=$('#process-board'),heading=$('.board-heading',board);
 heading.innerHTML='<div class="stage-header"><div><span class="stage-kicker">THE DEVELOPMENT CYCLE</span><h2>Ideas into <em>action.</em></h2></div><div class="cycle-orbit" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="orbit-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"/></defs><circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" opacity=".35"/><g class="orbit-words"><text><textPath href="#orbit-path">ASK • MAKE • TEST • LEARN • </textPath></text></g><path d="M42 50h16m-8-8v16" stroke="currentColor" stroke-width="2"/></svg></div></div><div class="stage-path" role="group" aria-label="Development stages">'+stages.map((s,i)=>'<button class="stage-stop" data-stage="'+i+'" aria-pressed="false"><small>0'+(i+1)+'</small><b>'+s[0]+'</b></button>'+(i<6?'<span class="stage-wire"><i></i></span>':'')).join('')+'</div>';
 $('.board-grid',board).innerHTML='<div class="stage-notes" id="stage-notes"></div>';
 $('.board-chrome',board).innerHTML='<div><i></i><i></i><i></i></div><span id="stage-name">01 / DISCOVER</span><span id="board-count">00 / 04</span>';
 $('.rev-bottom',board).innerHTML='<span>7 STAGES / 28 PRACTICAL NOTES</span><span id="stage-progress-label">01 / 07</span>';
 board.classList.add('cycle-board');
 const deck=$('#stage-notes');let selected=-1,manual=null,pending=false;
 function showStage(index){
   if(selected===index)return;selected=index;const s=stages[index];
   deck.innerHTML=s[3].map((note,j)=>'<article class="cycle-note" style="--note-color:'+s[2]+';--angle:'+[-3,2,-2,3][j]+'deg"><span class="tape"></span><small>0'+(index+1)+' / 0'+(j+1)+'</small><strong>'+note+'</strong><span class="cycle-mark">'+['01','02','03','04'][j]+'</span></article>').join('');
   $('#stage-name').textContent=s[1];$('#stage-progress-label').textContent='0'+(index+1)+' / 07';
   $$('.stage-stop',board).forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===index));b.classList.toggle('completed',i<index)});
 }
 function render(){
   pending=false;const simple=reduced()||innerWidth<=760;
   const p=clamp((scrollY-board.offsetTop)/Math.max(1,board.offsetHeight-innerHeight));
   const pos=simple?(manual??0):Math.min(6.99999,p*7),index=Math.floor(pos),f=pos-index;
   showStage(index);
   const count=$$('.cycle-note',deck).reduce((n,el,j)=>{
      const v=simple?1:Math.min(smooth((f-j*.035)/.23),1-smooth((f-.76-(3-j)*.025)/.15));
      el.style.setProperty('--note-v',v.toFixed(3));el.style.setProperty('--note-x',((j%2?1:-1)*(1-v)*Math.min(420,innerWidth*.45))+'px');el.style.setProperty('--note-y',((1-v)*(j<2?-65:65))+'px');
      return n+(v>.95?1:0);
   },0);
   $('#board-count').textContent='0'+count+' / 04';
   $$('.stage-wire',board).forEach((wire,j)=>{
     const value=j<index?1:j===index?smooth((f-.66)/.33):0;
     wire.style.setProperty('--charge',value.toFixed(3));wire.classList.toggle('transferring',!simple&&j===index&&f>.66);
   });
   board.dataset.stage=String(index);board.dataset.cycleProgress=p.toFixed(3);
   $$('.journey-transition').forEach(el=>{const r=el.getBoundingClientRect();const v=simple?1:clamp((innerHeight-r.top)/(innerHeight+r.height));el.style.setProperty('--journey-v',smooth(v).toFixed(3))});
   $$('.journey-chapter').forEach(el=>{const r=el.getBoundingClientRect();const v=simple?1:smooth(clamp((innerHeight-r.top)/(innerHeight*.65)));el.style.setProperty('--chapter-v',v.toFixed(3))});
   const chars=$$('.about-word i',about);const ar=$('#about-motion');const a=clamp((scrollY-ar.offsetTop)/Math.max(1,ar.offsetHeight-innerHeight));
   chars.forEach((el,i)=>{const v=simple?1:smooth((a*1.55-i/chars.length*.82)/.40);el.style.setProperty('--intensity',v.toFixed(3))});
   $$('.about-phrase',about).forEach(el=>{const arr=$$('i',el);const v=arr.reduce((sum,e)=>sum+Number(e.style.getPropertyValue('--intensity')||0),0)/Math.max(1,arr.length);el.style.setProperty('--phrase-v',v.toFixed(3))});
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
 $$('.stage-stop',board).forEach(b=>b.addEventListener('click',()=>{
    const i=Number(b.dataset.stage);if(reduced()||innerWidth<=760){manual=i;render()}else scrollTo({top:board.offsetTop+(board.offsetHeight-innerHeight)*(i+.43)/7,behavior:'smooth'});
 }));
 const bridges=[['education','FOUNDATIONS','CAPABILITIES','01 → 02'],['skills','CAPABILITIES','SYSTEMS','02 → 02B'],['anatomy','SYSTEMS','EXECUTION','02B → 02C']];
 for(const [id,from,to,num] of bridges){
    const el=document.getElementById(id);el.classList.add('journey-chapter');
    el.insertAdjacentHTML('afterend','<div class="journey-transition" aria-hidden="true"><div class="bridge-label"><span>'+num+'</span><span>CONNECT THE CHAPTERS</span></div><div class="bridge-flow"><strong>'+from+'</strong><div class="bridge-wire"><i></i><b></b></div><strong>'+to+'</strong></div></div>');
 }
 const stopTicker=new IntersectionObserver(entries=>entries.forEach(e=>{board.classList.toggle('cycle-visible',e.isIntersecting)}));stopTicker.observe(board);
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);render();
 // Preserve the project reel and add a visible step-by-step playback index.
 const screen=$('#screening');
 $('.screening-caption',screen).insertAdjacentHTML('beforebegin','<div class="screening-steps" role="group" aria-label="Preview chapter"><button data-preview-step="0">01 / INPUT</button><button data-preview-step="1">02 / ACTION</button><button data-preview-step="2">03 / RESULT</button></div>');
 let previousFrame=-1;const observer=new MutationObserver(()=>{const frame=Number(screen.dataset.frame||0);if(frame===previousFrame)return;previousFrame=frame;$$('.screening-steps button',screen).forEach((el,i)=>{el.classList.toggle('active',i===frame);el.setAttribute('aria-pressed',String(i===frame))});if(!reduced())$('#screening-demo').animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'})});
 observer.observe(screen,{attributes:true,attributeFilter:['data-frame']});
 $$('.screening-steps button',screen).forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===0));b.onclick=()=>document.dispatchEvent(new CustomEvent('kinesis:seek',{detail:{time:i*8000/3+10}}))});$('.screening-steps button',screen).classList.add('active');
}
