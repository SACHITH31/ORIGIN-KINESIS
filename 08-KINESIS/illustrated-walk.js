// KINESIS: coherent full-body character animation, using one original sprite atlas.
// The approved seated illustration remains the default. Walking is a voluntary guided tour.
const CELL_W=240,CELL_H=352;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const lerp=(a,b,t)=>a+(b-a)*t;

export function mountIllustratedWalk(scene,host,controls,reduce){
 const original=scene.querySelector('.premium-person');
 const card=scene.querySelector('.premium-card.data');
 const note=scene.querySelector('.premium-state span');
 const canvas=document.createElement('canvas');
 canvas.className='illustrated-walk-stage';
 canvas.setAttribute('aria-hidden','true');
 scene.append(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});
 const button=document.createElement('button');
 button.type='button';button.className='premium-pause illustrated-walk';
 button.textContent='Guided walk';button.disabled=true;
 button.setAttribute('aria-label','Play a guided tour of the solar monitoring demonstration');
 controls.append(button);
 const atlas=new Image();atlas.decoding='async';atlas.src=new URL('./ks-walk-atlas.webp',import.meta.url).href;
 let cleanAtlas=atlas,loaded=false,playing=false,raf=0,elapsed=0,last=0,visible=true,W=1,H=1,dpr=1;
 const allowed=()=>loaded&&!!ctx&&!reduce.matches&&scene.dataset.paused!=='true'&&scene.dataset.ready==='true'&&host.dataset.characterMode!=='3d'&&visible&&!document.hidden;
 const ground=()=>H*.965;
 function resize(){
  const r=scene.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);
  dpr=Math.min(window.devicePixelRatio||1,1.5,1000/W);
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 function shade(x,y,rx,ry,opacity=.15){
  ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(39,54,43,'+opacity+')');g.addColorStop(1,'rgba(39,54,43,0)');
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 function shape(points,fill,stroke=null,width=1){
  ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 function parkedChair(x,alpha){
  if(alpha<=0)return;
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,ground());const k=H/550;ctx.scale(k,k);
  shade(0,1,75,12,.17);
  // A grounded wooden chair and the closed laptop left behind during the tour.
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle='#44423a';ctx.lineWidth=5;
  for(const [a,b,c,d] of [[-46,-144,-60,-4],[36,-144,47,-4],[-30,-142,-20,-14],[45,-144,66,-14]]){
   ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()
  }
  const wood=ctx.createLinearGradient(-62,-222,54,-136);wood.addColorStop(0,'#d4aa75');wood.addColorStop(1,'#90623c');
  shape([[-59,-224],[-32,-230],[-17,-153],[-48,-150]],wood,'#8c6549',1);
  shape([[-52,-151],[24,-161],[61,-148],[38,-133],[-40,-135]],wood,'#896246',1);
  const metal=ctx.createLinearGradient(-42,-170,40,-148);metal.addColorStop(0,'#dfe1d9');metal.addColorStop(1,'#969b91');
  shape([[-43,-158],[26,-168],[53,-155],[-15,-145]],metal,'#777b73',1);
  shape([[-15,-145],[53,-155],[53,-151],[-15,-141],[-43,-154],[-43,-158]],'#777e75');
  ctx.restore()
 }
 function sprite(index,x,flip,alpha=1){
  if(alpha<=0)return;
  const height=H*.91,width=height*CELL_W/CELL_H,foot=ground();
  shade(x,foot+1,width*.30,H*.025,.17*alpha);
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,foot);ctx.scale(flip?-1:1,1);
  // Every cell contains a complete, identically styled head, torso, hands and shoes.
  ctx.drawImage(cleanAtlas,(index%4)*CELL_W,Math.floor(index/4)*CELL_H,CELL_W,CELL_H,-width/2,-height*343/CELL_H,width,height);
  ctx.restore()
 }
 function setStage(stage,x,highlight){
  scene.dataset.illustratedWalk=stage;scene.dataset.walkX=(x/W*660).toFixed(2);
  scene.dataset.walking='true';scene.dataset.guideHighlight=String(highlight);
  card?.classList.toggle('guide-highlight',highlight);
  const labels={rising:'Getting up',walking:'Exploring the toolkit',presenting:'DATA / Explore solar monitoring',returning:'Back to the workspace',sitting:'Ready to continue'};
  note.textContent=labels[stage]||'Exploring';
 }
 function reset(){
  if(raf)cancelAnimationFrame(raf);raf=0;playing=false;last=0;elapsed=0;
  original.style.opacity='';canvas.style.opacity='0';ctx?.clearRect(0,0,W,H);
  scene.dataset.walking='false';scene.dataset.illustratedWalk='seated';scene.dataset.guideHighlight='false';
  card?.classList.remove('guide-highlight');
  button.textContent='Guided walk';button.setAttribute('aria-pressed','false');note.textContent='Ready to explore';syncButton();
 }
 function syncButton(){
  button.hidden=host.dataset.characterMode==='3d';
  button.disabled=!playing&&!allowed();
 }
 function tick(now){
  raf=0;if(!playing)return;if(!allowed()){reset();return}
  const dt=last?Math.min(.075,(now-last)/1000):0;last=now;elapsed+=dt;
  const t=elapsed,start=W*.50,target=Math.min(W*.66,W-H*.18);
  let stage,frame,x=start,flip=false,alpha=1,chairAlpha=1,highlight=false;
  // The character walks to a meaningful destination, presents a feature, then returns.
  if(t<.65){
   stage='rising';alpha=smooth(t/.20);chairAlpha=alpha;frame=t<.36?9:8;
  }else if(t<1.85){
   stage='walking';const u=clamp((t-.65)/1.2);x=lerp(start,target,u);
   frame=Math.min(7,Math.floor(u*8));
  }else if(t<4.25){
   stage='presenting';x=target;frame=10;highlight=true;
  }else if(t<5.55){
   stage='returning';const u=clamp((t-4.25)/1.3);x=lerp(target,start,u);
   frame=Math.min(7,Math.floor(u*8));flip=true;
  }else if(t<6.25){
   stage='sitting';frame=t<5.77?11:9;alpha=1-smooth((t-5.98)/.27);chairAlpha=alpha;
  }else{reset();return}
  ctx.clearRect(0,0,W,H);canvas.style.opacity='1';original.style.opacity=String(1-alpha);
  parkedChair(start,chairAlpha);sprite(frame,x,flip,alpha);
  setStage(stage,x,highlight);
  raf=requestAnimationFrame(tick)
 }
 button.onclick=()=>{
  if(playing){reset();return}if(!allowed())return;
  resize();playing=true;elapsed=0;last=0;button.textContent='Stop walk';button.disabled=false;
  button.setAttribute('aria-pressed','true');scene.dataset.walking='true';raf=requestAnimationFrame(tick)
 };
 // Clicking the highlighted card opens its real experiment through the existing handler.
 card?.addEventListener('click',()=>{if(playing)reset()},{capture:true});
 const observer=new MutationObserver(()=>{if(playing&&!allowed())reset();syncButton()});
 observer.observe(host,{attributes:true,attributeFilter:['data-character-mode']});
 observer.observe(scene,{attributes:true,attributeFilter:['data-paused','data-ready']});
 new ResizeObserver(resize).observe(scene);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible&&playing)reset();syncButton()}).observe(scene);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)reset();syncButton()});
 reduce.addEventListener('change',()=>{if(playing&&!allowed())reset();syncButton()});
 atlas.decode().then(()=>{if(atlas.naturalWidth!==960||atlas.naturalHeight!==1056)throw Error('Invalid atlas');try{const c=document.createElement('canvas');c.width=960;c.height=1056;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(atlas,0,0);const im=g.getImageData(0,0,c.width,c.height),d=im.data,src=new Uint8ClampedArray(d),w=c.width,h=c.height;for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=(y*w+x)*4;if(!src[i+3])continue;let edge=false;for(let dy=-2;dy<=2&&!edge;dy++)for(let dx=-2;dx<=2;dx++)if(src[((y+dy)*w+x+dx)*4+3]<25){edge=true;break}if(edge&&src[i]>src[i+1]+18&&src[i+2]>src[i+1]+15){const spill=Math.min(src[i]-src[i+1],src[i+2]-src[i+1]);d[i]=Math.max(0,src[i]-spill*.65);d[i+2]=Math.max(0,src[i+2]-spill*.90)}}g.putImageData(im,0,0);cleanAtlas=c}catch{}loaded=true;resize();scene.dataset.walkAsset='ready';syncButton()}).catch(()=>{scene.dataset.walkAsset='unavailable';button.disabled=true;button.title='Walking artwork unavailable';});
 reset()
}
