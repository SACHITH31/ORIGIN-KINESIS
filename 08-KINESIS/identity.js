const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
export function mountIdentity(host,state){
 const hero=host.closest('.hero'),section=hero.closest('section'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer:fine)');
 host.dataset.engine='kinetic';host.setAttribute('aria-hidden','true');
 host.innerHTML=`<div class="identity-art"><svg class="identity-svg character-svg" viewBox="0 0 640 560" focusable="false" aria-hidden="true">
 <defs>
 <radialGradient id="ks-halo"><stop stop-color="#d6d8c7" stop-opacity=".55"/><stop offset="1" stop-color="#eae7dc" stop-opacity="0"/></radialGradient>
 <radialGradient id="ks-skin" cx=".30" cy=".24" r=".88"><stop stop-color="#e9bc96"/><stop offset=".51" stop-color="#c9936e"/><stop offset="1" stop-color="#945f44"/></radialGradient>
 <linearGradient id="ks-neck" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8c523e"/><stop offset=".6" stop-color="#d6a17b"/><stop offset="1" stop-color="#b57e5c"/></linearGradient>
 <radialGradient id="ks-hair" cx=".25" cy=".1" r=".95"><stop stop-color="#555850"/><stop offset=".35" stop-color="#303833"/><stop offset="1" stop-color="#192320"/></radialGradient>
 <linearGradient id="ks-shirt" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#56756a"/><stop offset=".5" stop-color="#34574d"/><stop offset="1" stop-color="#1e3832"/></linearGradient>
 <linearGradient id="ks-sleeve" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#668779"/><stop offset=".6" stop-color="#36564b"/><stop offset="1" stop-color="#213a32"/></linearGradient>
 <linearGradient id="ks-pants" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#53616b"/><stop offset=".5" stop-color="#34414a"/><stop offset="1" stop-color="#202c35"/></linearGradient>
 <linearGradient id="ks-metal" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#f7f5e9"/><stop offset=".35" stop-color="#d4d9d0"/><stop offset=".85" stop-color="#a7b0a5"/><stop offset="1" stop-color="#788b81"/></linearGradient>
 <linearGradient id="ks-seat" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e6c49b"/><stop offset="1" stop-color="#9b7754"/></linearGradient>
 <linearGradient id="ks-shoe" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#fffaf0"/><stop offset=".65" stop-color="#e0ded3"/><stop offset="1" stop-color="#b6bdb1"/></linearGradient>
 <filter id="ks-shadow" x="-35%" y="-180%" width="170%" height="460%"><feGaussianBlur stdDeviation="13"/></filter>
 <filter id="ks-cardshadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#344139" flood-opacity=".14"/></filter>
 </defs>
 <circle cx="330" cy="266" r="259" fill="url(#ks-halo)"/>
 <g class="ks-field" fill="none" stroke="#77887c" stroke-width="1">
 <circle cx="330" cy="263" r="221" opacity=".16"/><circle cx="330" cy="263" r="189" opacity=".13" stroke-dasharray="2 7"/>
 <ellipse cx="330" cy="263" rx="245" ry="121" transform="rotate(-30 330 263)" opacity=".18"/>
 <path d="M330 24v28m0 422v28M83 263h24m446 0h24" opacity=".45"/>
 <path d="M122 138h22m-11-11v22M513 119h22m-11-11v22M503 416h20m-10-10v20" opacity=".5"/>
 <circle class="ks-orbit-node" cx="551" cy="263" r="4" fill="#c75c40" stroke="none"/>
 </g>
 <g class="ks-float-card" transform="translate(92 165)" filter="url(#ks-cardshadow)">
 <rect width="94" height="78" rx="11" fill="#f8f5e9" stroke="#d5d7c8"/><path d="M15 17h64" stroke="#b8c3b7"/><circle cx="17" cy="10" r="2" fill="#c75c40"/><circle cx="25" cy="10" r="2" fill="#b8c3b7"/>
 <path d="m35 34-13 10 13 10m24-20 13 10-13 10m-8-23-8 27" fill="none" stroke="#476d5b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
 </g>
 <g class="ks-float-card" transform="translate(474 326)" filter="url(#ks-cardshadow)">
 <rect width="78" height="69" rx="11" fill="#f8f5e9" stroke="#d5d7c8"/><path d="M17 47V35h8v12m9 0V24h8v23m9 0V15h8v32" fill="#668677" stroke="#668677" stroke-linejoin="round" stroke-width="3"/><path d="M13 53h51" stroke="#bbc4b6"/>
 </g>
 <ellipse cx="325" cy="507" rx="188" ry="22" fill="#24362c" opacity=".15" filter="url(#ks-shadow)"/>
 <ellipse cx="325" cy="509" rx="173" ry="16" fill="#8a9584" opacity=".13"/>
 <path d="M119 510H531" stroke="#a9ad9f" opacity=".6"/>
 <!-- stool, with angled legs and thickness -->
 <g class="ks-stool">
 <path d="M242 367h123l-10 12H234Z" fill="#7f6247"/><rect x="235" y="353" width="132" height="20" rx="8" fill="url(#ks-seat)"/>
 <path d="M248 377l-28 125m134-125 24 125" stroke="#657169" stroke-width="10" stroke-linecap="round"/><path d="M244 426h120" stroke="#657169" stroke-width="5" stroke-linecap="round"/>
 <path d="M249 379l-27 115m134-115 22 115" stroke="#a9b1a4" stroke-width="2.2" opacity=".8"/>
 </g>
 <g class="ks-person">
 <!-- seated legs, rounded fabric folds, and sneakers -->
 <path d="M267 323Q300 304 340 326L393 350Q414 360 408 386L390 460Q369 468 348 458L359 391L311 368Z" fill="#283641"/>
 <path d="M235 329Q261 309 307 329L354 358Q367 372 355 398L321 461Q298 466 277 450L303 389L253 367Q229 359 235 329Z" fill="url(#ks-pants)"/>
 <path d="M301 377q17 10 42 7m19 14q18 5 35 0M291 438q15 6 34 6" fill="none" stroke="#839199" stroke-width="3" opacity=".4" stroke-linecap="round"/>
 <g fill="url(#ks-shoe)" stroke="#818e80" stroke-width="1.5">
 <path d="M277 449q22 9 44 9l-3 15q20 7 32 16 6 9-7 11h-86q-12-2-7-11l18-15Z"/>
 <path d="M349 455q20 7 43 2l2 18 30 12q10 10-2 14h-84q-11-3-5-12l11-13Z"/>
 </g>
 <path d="M251 491q45 5 98 0m-15 1q48 4 91 0M281 473l24 4m55-3 23 1" stroke="#7b887d" stroke-width="2" fill="none" stroke-linecap="round"/>
 <!-- torso: dark sage knit, cuffs, seam and ribbing -->
 <path d="M262 176Q292 165 326 174Q362 179 382 214L390 284 355 337Q294 355 234 331L216 282 221 223Q230 187 262 176Z" fill="url(#ks-shirt)"/>
 <path d="M253 180Q288 167 324 178L314 200Q292 216 270 201Z" fill="#203c34"/>
 <path d="M267 155l-1 29q27 27 49 3l4-31" fill="url(#ks-neck)"/>
 <path d="M261 181q30 35 63 1" stroke="#729180" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path d="M235 315q52 18 114 4l-2 15q-56 17-112-1Z" fill="#253f36"/>
 <path d="M238 322q52 15 109 2" stroke="#729180" stroke-width="1.2" fill="none" opacity=".55"/>
 <path d="M245 219q-7 30 2 61m109-63q10 28 3 53" stroke="#88a393" stroke-width="3" opacity=".24" fill="none"/>
 <g class="ks-head">
 <!-- neck/head orientation is independent of torso -->
 <path d="M241 97Q237 58 267 40Q309 13 347 45Q370 64 363 109L350 142Q338 165 309 173Q276 171 256 144Z" fill="url(#ks-skin)"/>
 <path d="M249 111q-14-13-16 1t18 21m105-22q15-14 16 2t-17 19" fill="#c18b68" stroke="#aa7353" stroke-width="1.4"/>
 <path d="M247 115Q232 99 231 76Q231 44 257 31Q276 14 296 23Q327 5 350 25Q378 42 373 77L361 111 350 86Q338 74 332 58Q307 78 269 76L256 111Z" fill="url(#ks-hair)"/>
 <path d="M242 66q19-32 52-30m-28 16q31-29 59-16m-16 14q33-17 49 14" stroke="#829088" stroke-opacity=".38" stroke-width="3.2" stroke-linecap="round" fill="none"/>
 <path d="M254 91q11-7 25-3m35 0q14-5 26 2" stroke="#534238" stroke-width="3.3" fill="none" stroke-linecap="round"/>
 <g class="ks-eyes">
 <ellipse cx="269" cy="105" rx="9" ry="6.3" fill="#f6e8d6"/><ellipse cx="329" cy="104" rx="9" ry="6.3" fill="#f6e8d6"/>
 <g class="ks-pupils"><circle cx="271" cy="105" r="4.3" fill="#293a31"/><circle cx="331" cy="104" r="4.3" fill="#293a31"/><circle cx="272.4" cy="103.3" r="1.2" fill="#fff9eb"/><circle cx="332.4" cy="102.3" r="1.2" fill="#fff9eb"/></g>
 </g>
 <g fill="none" stroke="#37433b" stroke-width="3.2"><rect x="249" y="94" width="40" height="24" rx="10"/><rect x="309" y="93" width="40" height="24" rx="10"/><path d="M289 103q10-6 20-1M249 100l-10-5m110 3 13-5"/></g>
 <path d="M298 105l-6 18q5 5 13 2" fill="none" stroke="#a56c51" stroke-width="2.4" stroke-linecap="round"/>
 <path d="M287 143q13 8 26-3" fill="none" stroke="#83553e" stroke-width="2.6" stroke-linecap="round"/>
 <path d="M280 155q17 10 33 2" stroke="#e0aa82" stroke-width="2" opacity=".55" fill="none"/>
 </g>
 <!-- bent arms and laptop; separate forearm motion -->
 <path d="M225 211q-23 13-29 49l-6 33q-2 17 19 21l57-1 2-25-41-9 19-46Z" fill="url(#ks-sleeve)"/>
 <path d="M368 204q24 12 33 45l8 32q5 22-17 26l-55 1-5-24 41-9-23-48Z" fill="url(#ks-sleeve)"/>
 <g class="ks-hands"><path d="M252 285q14-13 29-6l19 12-4 15-36-2Z" fill="url(#ks-skin)"/><path d="M341 279q-16-10-29 4l-13 10 5 14 42-5Z" fill="url(#ks-skin)"/></g>
 <g class="ks-laptop">
 <path d="M244 263h151l23 79H264Z" fill="#7e9087" stroke="#66766e" stroke-width="1.4" stroke-linejoin="round"/>
 <path d="M247 260h150q5 0 6 5l20 73q1 4-4 4H264l-20-77q-1-5 3-5Z" fill="url(#ks-metal)" stroke="#8b9b90" stroke-width="1.5"/>
 <path d="M249 263h146" stroke="#f9faef" stroke-width="2.2" stroke-linecap="round"/>
 <path d="M263 342h160l19 8q-2 7-13 8H244l-22-10 1-4Z" fill="#819086" stroke="#657970" stroke-width="1.2"/>
 <path d="M226 347h211" stroke="#c8d1c5" stroke-width="2"/>
 <g fill="none" stroke="#3d6757" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"><path d="m321 292-12 10 12 10m22-20 12 10-12 10m-8-24-7 27"/></g>
 <circle cx="403" cy="351" r="2" fill="#d8b17c"/>
 </g>
 </g>
 </svg></div><div class="identity-art-caption"><span>01 / INTERACTIVE CHARACTER</span><span class="identity-pointer-hint">MOVE YOUR POINTER</span></div>`;
 const art=host.querySelector('.character-svg'),head=host.querySelector('.ks-head'),pupils=host.querySelector('.ks-pupils'),eyes=host.querySelector('.ks-eyes'),person=host.querySelector('.ks-person'),hands=host.querySelector('.ks-hands'),laptop=host.querySelector('.ks-laptop'),field=host.querySelector('.ks-field'),node=host.querySelector('.ks-orbit-node'),cards=[...host.querySelectorAll('.ks-float-card')];
 const heading=hero.querySelector('h1'),name=['KASA','SACHITH.'];heading.setAttribute('aria-label','Kasa Sachith');
 heading.innerHTML=name.map((word,i)=>'<span class="word" aria-hidden="true"><i>'+[...word].map((c,j)=>'<span class="hero-glyph'+(c==='.'?' punct':'')+'" style="--glyph-delay:'+((i?360:0)+j*64)+'ms">'+c+'</span>').join('')+'</i></span>').join('');
 hero.querySelectorAll('.hero-actions a').forEach(a=>{const label=a.textContent.replace(/\s*↗$/,'');a.innerHTML='<span class="cta-label"></span><span class="cta-arrow" aria-hidden="true">↗</span>';a.querySelector('.cta-label').textContent=label;a.addEventListener('pointermove',e=>{if(reduce.matches||!fine.matches)return;const r=a.getBoundingClientRect();a.style.setProperty('--cta-x',((e.clientX-r.left-r.width/2)*.075).toFixed(2)+'px');a.style.setProperty('--cta-y',((e.clientY-r.top-r.height/2)*.13).toFixed(2)+'px');a.style.setProperty('--cta-light',((e.clientX-r.left)/r.width*100).toFixed(1)+'%')});a.addEventListener('pointerleave',()=>{a.style.setProperty('--cta-x','0px');a.style.setProperty('--cta-y','0px')})});
 const down=hero.querySelector('.hero-bottom .down');const hint=document.createElement('a');hint.className='down hero-scroll-link';hint.href='#about-motion';hint.setAttribute('aria-label','Scroll to about me');hint.innerHTML='<span aria-hidden="true">↓</span>';down.replaceWith(hint);
 let raf=0,visible=true,openedAt=null,last=0,clock=0,ax=0,ay=0,x=0,y=0,phase='initial',timer=0;
 function entrance(){const locked=document.body.classList.contains('film-lock');if(reduce.matches||(!locked&&section.getBoundingClientRect().bottom<=0)){clearTimeout(timer);phase='settled';hero.dataset.heroEntrance=phase;openedAt=performance.now()-1800;return}if(locked){clearTimeout(timer);phase='armed';hero.dataset.heroEntrance=phase;openedAt=null;return}if(phase==='running'||phase==='settled')return;clearTimeout(timer);phase='running';hero.dataset.heroEntrance=phase;openedAt=performance.now();timer=setTimeout(()=>{phase='settled';hero.dataset.heroEntrance=phase},1800)}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 function wake(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw)}
 function draw(now){
  raf=0;if(!visible||document.hidden)return;if(document.body.classList.contains('film-lock')){host.style.setProperty('--ks-alpha','0');return}
  const still=reduce.matches,dt=last?Math.min(50,now-last):16;last=now;clock+=dt/1000;
  const entry=still?1:smooth((now-(openedAt??now))/1350),p=still||innerWidth<=760?0:clamp(state.p||0),depart=smooth((p-.19)/.32);
  x=still?0:x+(ax-x)*.10;y=still?0:y+(ay-y)*.10;
  const breath=still?0:Math.sin(clock*1.7),blink=still?1:1-.94*Math.exp(-Math.pow((clock%4.7-4.28)/.065,2));
  art.style.transform='translate3d('+(x*9)+'px,'+(y*7+(1-entry)*24-depart*20)+'px,0) perspective(1100px) rotateY('+(x*6)+'deg) rotateX('+(-y*4)+'deg) scale('+(1-.07*depart)+')';
  head.setAttribute('transform','translate('+(x*3.4).toFixed(2)+' '+(y*2.4+breath*.5).toFixed(2)+') rotate('+(x*4+breath*.8).toFixed(2)+' 296 171)');
  pupils.setAttribute('transform','translate('+(x*2.2).toFixed(2)+' '+(y*1.6).toFixed(2)+')');
  eyes.setAttribute('transform','translate(0 '+(105*(1-blink)).toFixed(3)+') scale(1 '+blink.toFixed(3)+')');
  person.setAttribute('transform','translate(0 '+(-breath*1.2).toFixed(2)+')');
  hands.setAttribute('transform','translate(0 '+(still?0:Math.sin(clock*7)*.9).toFixed(2)+')');
  laptop.setAttribute('transform','rotate('+(-x*1.1+breath*.28).toFixed(2)+' 330 347)');
  field.setAttribute('transform','translate('+(-x*8).toFixed(2)+' '+(-y*5).toFixed(2)+')');
  const angle=still?0:clock*.38;node.setAttribute('cx',(330+221*Math.cos(angle)).toFixed(2));node.setAttribute('cy',(263+221*Math.sin(angle)).toFixed(2));
  cards.forEach((card,i)=>{const bx=i?474:92,by=i?326:165;card.setAttribute('transform','translate('+(bx+x*(i?5:-6)).toFixed(2)+' '+(by+y*4+(still?0:Math.sin(clock*1.25+i*2)*4)).toFixed(2)+')')});
  hero.style.setProperty('--hero-x',(x*2).toFixed(2)+'px');hero.style.setProperty('--hero-y',(y*1.5).toFixed(2)+'px');hero.style.setProperty('--handoff',smooth((p-.50)/.50).toFixed(3));
  host.style.setProperty('--ks-alpha',(entry*(1-depart)).toFixed(3));host.dataset.rendered='true';host.dataset.entry=entry.toFixed(3);host.dataset.yaw=(x*6).toFixed(2);host.dataset.departure=depart.toFixed(3);
  if(!still&&p<.99)wake();
 }
 hero.addEventListener('pointermove',e=>{if(reduce.matches||!fine.matches||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();ax=clamp((e.clientX-r.left)/r.width*2-1,-1,1);ay=clamp((e.clientY-r.top)/r.height*2-1,-1,1);wake()},{passive:true});
 hero.addEventListener('pointerleave',()=>{ax=ay=0;wake()});
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;visible?wake():stop()},{threshold:0}).observe(hero);
 new MutationObserver(()=>{entrance();wake()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',wake);document.addEventListener('visibilitychange',()=>document.hidden?stop():wake());reduce.addEventListener('change',()=>{phase='initial';entrance();wake()});
 entrance();wake();
}
