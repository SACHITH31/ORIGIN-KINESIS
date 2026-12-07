
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
export function mountIdentity(host,state){
 const hero=host.closest('.hero'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer:fine)');
 host.dataset.engine='kinetic';host.setAttribute('aria-hidden','true');
 host.innerHTML=`<div class="identity-art"><svg class="identity-svg character-svg" viewBox="0 0 600 510" focusable="false" aria-hidden="true">
 <defs>
 <linearGradient id="cskin" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#d6a47e"/><stop offset="1" stop-color="#b77c59"/></linearGradient>
 <linearGradient id="cjacket" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#b75239"/><stop offset="1" stop-color="#873c2c"/></linearGradient>
 <linearGradient id="cdenim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#49554f"/><stop offset="1" stop-color="#26352f"/></linearGradient>
 <linearGradient id="claptop" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e5e1d3"/><stop offset="1" stop-color="#b6b9ad"/></linearGradient>
 <filter id="cshadow" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>
 <g class="character-back"><ellipse cx="310" cy="470" rx="151" ry="15" fill="#20261d" opacity=".15" filter="url(#cshadow)"/><path d="M100 468H494" stroke="#aaa99a" stroke-width="1" opacity=".45"/></g>
 <g class="character-seat"><path d="M205 348H285V363H205Z" fill="#a5a398"/><path d="M211 363L190 465M275 363L282 431" stroke="#646a60" stroke-width="7" stroke-linecap="round"/><path d="M202 410H278" stroke="#646a60" stroke-width="3"/></g>
 <g class="character-person">
 <!-- relaxed seated pose, broad editorial silhouettes -->
 <g class="character-legs">
 <path d="M254 296Q299 287 342 307L393 334Q407 343 407 362L392 437L348 438L355 370L295 349Z" fill="#27352f"/>
 <path d="M238 306Q268 290 307 308L345 337Q357 349 349 371L312 438L267 431L292 363L240 349Z" fill="url(#cdenim)"/>
 <path d="M298 353L326 356M355 365L387 369" stroke="#75847a" stroke-width="2" opacity=".7" fill="none"/>
 <path d="M268 428L310 436L306 450Q323 457 331 464Q332 472 320 473H246Q241 472 244 465L258 449Z" fill="#e7e1d3" stroke="#343b34" stroke-width="2"/>
 <path d="M348 433L392 433L394 451L421 464Q427 472 415 474H337Q331 471 334 464L345 448Z" fill="#e7e1d3" stroke="#343b34" stroke-width="2"/>
 <path d="M246 467H328M336 467H423M269 449L289 452M355 449L374 449" stroke="#777a70" stroke-width="2" fill="none"/>
 </g>
 <g class="character-torso">
 <path d="M232 309L230 334L282 355L337 336L333 304Z" fill="#26332d"/>
 <path d="M256 160L294 156L326 167L354 185Q370 216 360 263L338 313Q296 337 233 313L216 258L220 199Q228 176 256 160Z" fill="url(#cjacket)"/>
 <path d="M262 159L284 173L312 160L322 189L324 306Q286 321 260 305L253 194Z" fill="#e8e2d3"/>
 <path d="M255 166L238 188L250 206L242 231L261 286M319 165L339 188L325 208L336 229L325 285" stroke="#713427" stroke-width="2.3" fill="none"/>
 <path d="M238 277L252 280M333 277L348 272" stroke="#e68d72" stroke-width="2.5"/>
 <path d="M273 135L272 163Q288 181 308 162L309 137" fill="url(#cskin)" stroke="#9d6549" stroke-width="1"/>
 </g>
 <g class="character-head">
 <path d="M246 87Q244 52 273 38Q310 21 342 51L348 87L338 123Q334 149 307 160Q280 159 263 135L253 114Z" fill="url(#cskin)"/>
 <path d="M255 99Q242 90 242 105Q243 120 256 120M338 99Q350 90 351 105Q350 118 338 119" fill="#c48b67" stroke="#9d6549" stroke-width="1.5"/>
 <path d="M248 100Q233 76 244 52Q253 31 278 28Q299 14 320 28Q342 30 352 52Q361 72 344 100L338 75Q321 77 303 59Q281 79 258 75L258 103Z" fill="#282a26"/>
 <path d="M246 63Q269 39 295 39M277 52Q300 35 319 43M309 49Q329 50 341 66" stroke="#4b4d43" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M263 90Q275 84 286 90M309 89Q321 83 331 89" stroke="#524039" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <g class="character-eyes"><ellipse cx="276" cy="99" rx="7" ry="4.5" fill="#f1dfc8"/><ellipse cx="320" cy="99" rx="7" ry="4.5" fill="#f1dfc8"/><g class="character-pupils"><circle cx="277" cy="99" r="3" fill="#302b27"/><circle cx="321" cy="99" r="3" fill="#302b27"/></g></g>
 <path d="M299 99L294 114L301 116M287 132Q298 139 310 130" stroke="#8d5845" stroke-width="2" stroke-linecap="round" fill="none"/>
 <path d="M276 147Q295 157 311 149" stroke="#b57c5d" stroke-width="1.4" fill="none"/>
 </g>
 <g class="character-arms">
 <path d="M226 190Q203 205 196 240L190 270Q188 285 204 291L264 291L269 270L224 257L242 218" fill="url(#cjacket)" stroke="#823c2e" stroke-width="1.5"/>
 <path d="M348 188Q369 197 380 235L385 263Q386 280 367 286L326 288L318 265L350 252L334 218" fill="url(#cjacket)" stroke="#823c2e" stroke-width="1.5"/>
 <path d="M253 269Q271 259 284 273L293 286L268 295L253 290Z" fill="url(#cskin)"/>
 </g>
 <g class="character-laptop">
 <path d="M243 243L383 243L403 310L260 310Z" fill="url(#claptop)" stroke="#686e65" stroke-width="2" stroke-linejoin="round"/>
 <path d="M260 310H403L417 317Q413 322 403 322H241L223 314Z" fill="#8f968a" stroke="#686e65" stroke-width="1.5"/>
 <path d="M311 270L300 280L311 289M335 270L346 280L335 289M327 266L319 294" stroke="#4a5b50" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
 <path d="M243 244H382" stroke="#f9f6e8" stroke-width="2"/>
 
 </g>
 </g>
 <!-- grounded seat drawn in front of the rear silhouette -->
 
 </svg></div><div class="identity-art-caption"><span>ILLUSTRATED DEVELOPER</span><span class="identity-pointer-hint">MOVE YOUR POINTER</span></div>`;
 const art=host.querySelector('.character-svg'),head=host.querySelector('.character-head'),pupils=host.querySelector('.character-pupils'),laptop=host.querySelector('.character-laptop');
 let raf=0,visible=true,openedAt=null,last=0,clock=0,ax=0,ay=0,x=0,y=0;
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 function wake(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw)}
 function draw(now){
  raf=0;if(!visible||document.hidden)return;
  if(document.body.classList.contains('film-lock')){host.style.setProperty('--ks-alpha','0');return}
  if(openedAt===null)openedAt=now;
  const dt=last?Math.min(50,now-last):16;last=now;clock+=dt/1000;
  const still=reduce.matches,entry=still?1:smooth((now-openedAt)/1300),p=still||innerWidth<=760?0:clamp(state.p||0),depart=smooth((p-.28)/.62);
  x=still?0:x+(ax-x)*.12;y=still?0:y+(ay-y)*.12;
  const idle=still?0:Math.sin(clock*1.8)*1.7;
  art.style.transform='translate3d('+(x*12)+'px,'+(y*8+idle+(1-entry)*35-depart*38)+'px,0) perspective(1000px) rotateY('+(x*10)+'deg) rotateX('+(-y*6)+'deg) scale('+(1-.13*depart)+')';
  head.setAttribute('transform','translate('+(x*3).toFixed(2)+' '+(y*2).toFixed(2)+') rotate('+(x*4).toFixed(2)+' 295 155)');
  pupils.setAttribute('transform','translate('+(x*2.4).toFixed(2)+' '+(y*1.4).toFixed(2)+')');
  laptop.setAttribute('transform','rotate('+(-x*1.5).toFixed(2)+' 320 310)');
  host.style.setProperty('--ks-alpha',(Math.max(.01,entry)*(1-depart)).toFixed(3));
  host.dataset.rendered='true';host.dataset.entry=entry.toFixed(3);host.dataset.yaw=(x*10).toFixed(2);host.dataset.departure=depart.toFixed(3);
  if(!still&&p<.98)wake();
 }
 hero.addEventListener('pointermove',e=>{if(reduce.matches||!fine.matches||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();ax=clamp((e.clientX-r.left)/r.width*2-1,-1,1);ay=clamp((e.clientY-r.top)/r.height*2-1,-1,1);wake()},{passive:true});
 hero.addEventListener('pointerleave',()=>{ax=ay=0;wake()});
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;visible?wake():stop()},{threshold:0}).observe(host);
 new MutationObserver(()=>{if(!document.body.classList.contains('film-lock'))wake()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',wake);document.addEventListener('visibilitychange',()=>document.hidden?stop():wake());reduce.addEventListener('change',wake);wake();
}
