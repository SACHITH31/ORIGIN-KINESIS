
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function mountPortrait(host,state){
 host.dataset.engine='dimensional';host.setAttribute('aria-label','Personal portrait, with a reversible dimensional view');
 const img=$('img',host);img.className='portrait-image';img.alt='Kasa Sachith standing at the beach';
 host.innerHTML='<div class="portrait-field" aria-hidden="true"><div class="portrait-ring ring-a"></div><div class="portrait-ring ring-b"></div><span class="portrait-coordinate pc-a">01 / IDENTITY</span><span class="portrait-coordinate pc-b">35 / 01</span><div class="portrait-cross">+</div></div><div class="portrait-object"><div class="portrait-front"><div class="portrait-window"></div><div class="portrait-mark"><span>PERSONAL ARCHIVE</span><b>01</b></div></div><div class="portrait-rear"><small>ORIGIN / FIELD NOTES</small><strong>LEARN.<br>BUILD.<br>REPEAT.</strong><span>SOFTWARE / SYSTEMS / CURIOSITY</span></div></div>';
 $('.portrait-window',host).append(img);
 const object=$('.portrait-object',host),flip=$('#flip');let visible=true,raf=0,last=-1,rx=0,ry=0,angle=0;
 function sync(){
  raf=0;if(!visible||document.hidden)return;
  const p=calm()?0:clamp(state.p),q=ease(p),target=state.flip*180;
  rx+=(state.y*7-rx)*.16;ry+=(state.x*10-ry)*.16;angle+=(target-angle)*.17;
  if(calm()){rx=ry=0;angle=target}
  object.style.setProperty('--rot-x',rx.toFixed(2)+'deg');object.style.setProperty('--rot-y',(ry+angle).toFixed(2)+'deg');object.style.setProperty('--portrait-scroll',q.toFixed(3));
  host.style.setProperty('--portrait-scroll',q.toFixed(3));host.dataset.flip=(angle/180).toFixed(3);
  const rear=state.flip%2===1;$('.portrait-front',host).setAttribute('aria-hidden',String(rear));$('.portrait-rear',host).setAttribute('aria-hidden',String(!rear));flip.setAttribute('aria-pressed',String(rear));
  if(!calm()&&(Math.abs(target-angle)>.08||Math.abs(state.y*7-rx)>.08||Math.abs(state.x*10-ry)>.08))wake();
 }
 function wake(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(sync)}
 window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',wake);document.addEventListener('pointermove',wake,{passive:true});flip.addEventListener('click',wake);
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0}},{rootMargin:'100px'}).observe(host);
 document.addEventListener('visibilitychange',wake);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',wake);wake();
}

export function mountFinale(){
 const section=$('#contact'),title=$('.contact-type',section);title.setAttribute('role','heading');title.setAttribute('aria-level','2');title.setAttribute('aria-label',"Let's build.");
 title.innerHTML=["LET'S","BUILD."].map((phrase,i)=>'<span class="final-word" aria-hidden="true">'+Array.from(phrase).map((c,j)=>'<i class="final-letter" style="--letter:'+j+'">'+c+'</i>').join('')+'</span>').join('');
 const bottom=$('.contact-bottom',section);bottom.insertAdjacentHTML('beforebegin','<div class="finale-rule" aria-hidden="true"><i></i><span>THE NEXT STEP / MAKE SOMETHING TOGETHER</span></div>');
 const cards=$$('.contact-link',section);
 const art=[
 '<svg viewBox="0 0 240 150" fill="none"><g class="mail-lines"><path class="mail-dash" d="M2 38H74M18 58H63M0 81H75M30 101H75" stroke="currentColor" stroke-width="1.5" stroke-dasharray="8 8" opacity=".65"/><path d="M80 57 130 21 180 57V122H80Z" fill="#62473a" stroke="currentColor" stroke-width="1.4"/><g class="mail-sheet"><rect x="98" y="34" width="64" height="74" rx="3" fill="#e3c0a3" stroke="#f5d1b1"/><path d="M110 49h40m-40 10h31m-31 10h35" stroke="#67483d" stroke-width="1.5"/><circle cx="145" cy="84" r="7" stroke="#a75e45" stroke-width="1.8"/><path d="m142 84 2 2 4-5" stroke="#a75e45"/></g><path d="M80 57 130 92 180 57V122H80Z" fill="#815b49" stroke="currentColor" stroke-width="1.5"/><path d="m80 122 37-39m63 39-37-39" stroke="currentColor" stroke-width="1.3"/><path class="mail-flap" d="M80 57h100l-50 35Z" fill="#aa765c" stroke="currentColor" stroke-width="1.4"/><circle cx="130" cy="91" r="4" fill="#efad84"/></g></svg>',
 '<svg viewBox="0 0 240 150" fill="none"><g class="branch-lines"><path d="M30 16V134M30 44H87Q105 44 105 62V87Q105 104 123 104H204M30 91H57Q75 91 75 73V34Q75 16 93 16H204M105 80H166Q185 80 185 61V42H217" stroke="currentColor" stroke-width="1.6" opacity=".75"/><path class="git-signal" d="M30 16V44H87Q105 44 105 62V87Q105 104 123 104H204" stroke="#e4f4c6" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 101"/><path class="git-signal alt" d="M30 134V91H57Q75 91 75 73V34Q75 16 93 16H204" stroke="#c0eca8" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 101"/>'+[[30,16],[30,44],[30,91],[30,134],[105,80],[204,16],[204,104],[217,42]].map(([x,y])=>'<circle class="git-node" cx="'+x+'" cy="'+y+'" r="5" fill="#263831" stroke="currentColor" stroke-width="1.5"/>').join('')+'<rect x="120" y="112" width="70" height="23" rx="3" fill="#314d3c" stroke="#9bc3a0" stroke-width="1"/><text x="155" y="127" text-anchor="middle" font-size="9" font-family="monospace" fill="#cfe8bb">git push</text></g></svg>'
 ];
 cards.forEach((card,i)=>{card.classList.add(i?'git-contact':'mail-contact');const heading=card.querySelector('strong'),address=document.createElement('span');address.className='contact-address';address.textContent=heading.textContent;heading.textContent=i?'Explore my work':'Send me an email';heading.after(address);card.querySelector('small').textContent=i?'02 / GITHUB':'01 / EMAIL';card.querySelector('b').textContent=String.fromCharCode(8599);card.insertAdjacentHTML('afterbegin','<div class="contact-art" aria-hidden="true">'+art[i]+'</div>');card.addEventListener('pointermove',e=>{if(calm()||e.pointerType==='touch')return;const r=card.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width),y=clamp((e.clientY-r.top)/r.height);card.style.setProperty('--cx',x*100+'%');card.style.setProperty('--cy',y*100+'%');card.style.setProperty('--tilt-x',((.5-y)*5)+'deg');card.style.setProperty('--tilt-y',((x-.5)*6)+'deg')});card.addEventListener('pointerleave',()=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg')})});
 // Start each word only when its own letters have entered the viewport.
 const words=$$('.final-word',title),states=words.map(()=>({phase:'armed',timer:0}));
 words.forEach((word,i)=>$$('.final-letter',word).forEach((el,j)=>{el.style.setProperty('--enter-delay',(j*105)+'ms');el.style.setProperty('--enter-x',((j%2===0?-1:1)*(i===0?32:48))+'px')}));
 let pending=false;
 function setWord(i,next){const st=states[i];if(st.phase===next&&words[i].dataset.entrance===next)return;clearTimeout(st.timer);st.phase=next;words[i].dataset.entrance=next;if(next==='running')st.timer=setTimeout(()=>setWord(i,'settled'),1800);title.dataset.entrance=states.some(s=>s.phase==='running')?'running':states.every(s=>s.phase==='settled')?'settled':'armed'}
 function render(){pending=false;const vh=innerHeight;words.forEach((word,i)=>{const r=word.getBoundingClientRect(),st=states[i],visible=Math.max(0,Math.min(vh,r.bottom)-Math.max(76,r.top));if(calm())setWord(i,'settled');else if(r.top>vh+100)setWord(i,'armed');else if(st.phase==='armed'&&visible>=Math.min(r.height*.57,vh*.45))setWord(i,'running');else if(st.phase==='armed'&&r.bottom<=76)setWord(i,'settled')});
 const cr=bottom.getBoundingClientRect();bottom.style.setProperty('--contact-p',(calm()?1:clamp((vh-cr.top)/(vh*.50))).toFixed(3))}
 function wake(){if(!pending){pending=true;requestAnimationFrame(render)}}
 words.forEach((_,i)=>setWord(i,calm()?'settled':'armed'));new IntersectionObserver(es=>section.classList.toggle('finale-visible',es[0].isIntersecting),{threshold:0}).observe(section);
 const cardObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('card-arrived')}),{threshold:.25});cards.forEach(c=>cardObserver.observe(c));
 window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',wake);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{words.forEach((_,i)=>setWord(i,calm()?'settled':'armed'));wake()});render();
}
