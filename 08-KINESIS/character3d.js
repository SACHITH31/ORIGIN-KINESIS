import * as T from '../shared-assets/three.module.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function mountCharacter3D(host,state){
 const media=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width: 760px)'),hero=host.closest('.hero'),art=host.querySelector('.identity-art'),svg=art.querySelector('svg');
 const ui=document.createElement('div');ui.className='character-mode';ui.innerHTML='<button type="button" aria-pressed="false" class="character-mode-button">Explore in 3D <span aria-hidden="true">↗</span></button><span class="character-mode-status" role="status"></span>';hero.append(ui);
 const button=ui.querySelector('button'),status=ui.querySelector('[role=status]'),layer=document.createElement('div');layer.className='character-3d';layer.hidden=true;art.append(layer);const walkControl=document.createElement('button');walkControl.className='character-mode-button character-walk';walkControl.type='button';walkControl.hidden=true;walkControl.textContent='Walk demo';ui.append(walkControl);
 let renderer,scene,camera,body,head,eyes,arms,screen,ring,raf=0,visible=false,last=0,time=0,active=false,disposed=false,frames=0,orbit=0,zoom=7.3,drag=null,motionPaused=media.matches,actor,legs=[],laptop,activityAt=0,walkStart=null,walkRequested=false,poseStatus='seated';
 function make(){
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;layer.append(renderer.domElement);renderer.domElement.setAttribute('aria-label','3D character: drag or use arrow keys to rotate, plus and minus to zoom');renderer.domElement.tabIndex=0;renderer.domElement.addEventListener('pointerdown',e=>{drag=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)});renderer.domElement.addEventListener('pointermove',e=>{if(drag!==null){orbit+=(e.clientX-drag)*.012;drag=e.clientX;wake()}});for(const event of ['pointerup','pointercancel','lostpointercapture'])renderer.domElement.addEventListener(event,()=>drag=null);renderer.domElement.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','+','-','Home'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')orbit-=.18;if(e.key==='ArrowRight')orbit+=.18;if(e.key==='+')zoom=clamp(zoom-.4,5.8,10);if(e.key==='-')zoom=clamp(zoom+.4,5.8,10);if(e.key==='Home'){orbit=0;zoom=7.3}wake()}});renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();setActive(false);status.textContent='3D context lost; illustration retained.'});
  scene=new T.Scene();camera=new T.PerspectiveCamera(35,1,.1,60);camera.position.set(4.3,3,10);camera.lookAt(0,1.65,0);
  scene.add(new T.HemisphereLight(0xfff5e5,0x708b84,2.4));for(const [color,intensity,pos] of [[0xffedd2,3,[-4,7,5]],[0xabc5e0,1.8,[4,4,-3]]]){const l=new T.DirectionalLight(color,intensity);l.position.set(...pos);scene.add(l)}
  const mat=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const skin=mat(0xc5906d,.7),hair=mat(0x293430,.62),shirt=mat(0x426d60,.83),rib=mat(0x294a42,.78),pants=mat(0x344653,.86),shoe=mat(0xece9dd,.65),sole=mat(0xb1b6a9),metal=mat(0xc5cdc4,.34,.65),stool=mat(0x997a55),frame=mat(0x58665e),white=mat(0xfff4e6),black=mat(0x25332c,.3),accent=mat(0xc85c3d);
  function mesh(g,m,p,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
  function ell(p,m,x,y,z,sx,sy,sz){const o=mesh(new T.SphereGeometry(1,24,16),m,p,x,y,z);o.scale.set(sx,sy,sz);return o}
  function bone(p,m,a,b,r){const u=new T.Vector3(...a),v=new T.Vector3(...b),delta=v.clone().sub(u),o=mesh(new T.CapsuleGeometry(r,Math.max(.01,delta.length()-2*r),5,12),m,p);o.position.copy(u.add(v).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return o}
  const world=new T.Group();scene.add(world);actor=new T.Group();world.add(actor);
  const shadow=document.createElement('canvas');shadow.width=shadow.height=128;const c=shadow.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(35,52,40,.23)');g.addColorStop(1,'rgba(35,52,40,0)');c.fillStyle=g;c.fillRect(0,0,128,128);const tex=new T.CanvasTexture(shadow);const shadowMesh=mesh(new T.PlaneGeometry(5,3.4),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),world,0,.015,0);shadowMesh.rotation.x=-Math.PI/2;
  // Stool and seated lower body: independently modeled surfaces, not a flat image.
  mesh(new T.CylinderGeometry(.65,.65,.13,32),stool,world,0,1.08,-.15);
  for(const x of [-.43,.43])for(const z of [-.5,.25])bone(world,frame,[x,1.06,z],[x*1.25,.12,z*1.25],.055);
  for(const x of [-.28,.28]){const upper=bone(actor,pants,[x,1.16,-.15],[x,1.12,.72],.205),lower=bone(actor,pants,[x,1.12,.7],[x,.28,.72],.16),knee=ell(actor,pants,x,1.12,.7,.165,.17,.165),foot=new T.Group();actor.add(foot);ell(foot,shoe,0,0,.13,.20,.15,.34);ell(foot,sole,0,-.10,.16,.205,.055,.345);legs.push({x,upper,lower,knee,foot})}
  body=new T.Group();body.position.set(0,1.2,-.17);actor.add(body);
  ell(body,shirt,0,.50,0,.52,.63,.32);ell(body,rib,0,.11,.015,.48,.13,.31);ell(body,rib,0,.96,0,.24,.14,.22);
  bone(body,skin,[0,.96,0],[0,1.20,0],.15);
  head=new T.Group();head.position.set(0,1.47,.015);body.add(head);ell(head,skin,0,0,0,.39,.46,.35);ell(head,skin,-.38,-.025,0,.085,.13,.09);ell(head,skin,.38,-.025,0,.085,.13,.09);
  // Sculpted hair cap and swept locks with restrained highlights.
  const cap=mesh(new T.SphereGeometry(.405,32,20,0,Math.PI*2,0,Math.PI*.57),hair,head,0,.10,0);cap.scale.set(1,.97,.92);
  for(let i=0;i<6;i++){const lock=ell(head,hair,-.26+i*.094,.225+Math.sin(i*.65)*.055,.24,.13,.12,.16);lock.rotation.z=-.42+i*.075}
  eyes=[];for(const x of [-.145,.145]){const eye=new T.Group();eye.position.set(x,.015,.319);head.add(eye);ell(eye,white,0,0,0,.077,.045,.025);const pupil=ell(eye,black,0,0,.023,.032,.035,.014);eyes.push({eye,pupil});ell(head,hair,x,.097,.306,.077,.019,.015)}
  // Glasses: thin toroidal frames, bridge and arms.
  for(const x of [-.145,.145]){const o=mesh(new T.TorusGeometry(.112,.012,8,28),black,head,x,.014,.353);o.scale.y=.80}
  bone(head,black,[-.036,.025,.35],[.036,.025,.35],.012);
  ell(head,skin,0,-.07,.345,.049,.07,.055);const smile=new T.CatmullRomCurve3([new T.Vector3(-.07,-.179,.30),new T.Vector3(0,-.20,.32),new T.Vector3(.07,-.173,.30)]);mesh(new T.TubeGeometry(smile,12,.009,6,false),mat(0x87583e),head);
  arms=[];for(const sign of [-1,1]){const a=new T.Group();a.position.set(sign*.43,.83,.01);body.add(a);bone(a,shirt,[0,0,0],[sign*.16,-.40,.22],.145);bone(a,shirt,[sign*.16,-.40,.22],[sign*.11,-.48,.55],.11);ell(a,skin,sign*.10,-.48,.61,.12,.075,.13);arms.push(a)}
  laptop=new T.Group();laptop.position.set(0,1.41,.44);world.add(laptop);mesh(new T.BoxGeometry(1.20,.045,.79),metal,laptop,0,0,.09);screen=new T.Group();screen.position.set(0,.03,.45);screen.rotation.x=-.14;laptop.add(screen);mesh(new T.BoxGeometry(1.19,.76,.052),metal,screen,0,.36,0);mesh(new T.BoxGeometry(1.08,.64,.01),black,screen,0,.36,-.032);
  // A small orange identity badge on the outward lid.
  mesh(new T.CylinderGeometry(.065,.065,.012,24),accent,screen,0,.36,.033).rotation.x=Math.PI/2;
  ring=new T.Group();world.add(ring);const lineMat=new T.MeshBasicMaterial({color:0x758c7e,transparent:true,opacity:.20});for(const r of [1.85,2.14]){const o=mesh(new T.TorusGeometry(r,.007,6,100),lineMat,ring,0,1.75,-.65);o.rotation.y=.22;o.rotation.x=.12}
  size();
 }
 function size(){if(!renderer)return;const w=Math.max(1,layer.clientWidth),h=Math.max(1,layer.clientHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25,1100/w));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 function pause(){cancelAnimationFrame(raf);raf=0;last=0}
 // Jointed legs and a continuous idle walk cycle, separate from the reference image.
 const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
 const mix=(a,b,f)=>a+(b-a)*f;
 const axis=new T.Vector3(0,1,0);
 function segment(m,a,b){m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(axis,b.clone().sub(a).normalize())}
 function pose(stand,travel,yaw,gait,weight,clock){
  actor.position.set(travel,0,stand*.64);actor.rotation.y=yaw;
  const hipY=mix(1.16,1.96,stand)-weight*.035*(1-Math.cos(gait*2)),hipZ=mix(-.15,0,stand);
  body.position.set(0,hipY+.04,hipZ-.02);body.rotation.x=stand*(1-stand)*.7;body.rotation.z=weight*.045*Math.sin(gait);
  for(let i=0;i<legs.length;i++){const leg=legs[i],p=gait+i*Math.PI,footZ=mix(.72,0,stand)+weight*.34*Math.sin(p),footY=.20+weight*.10*Math.max(0,Math.cos(p));
   const hip=new T.Vector3(leg.x,hipY,hipZ),ankle=new T.Vector3(leg.x,footY+.07,footZ),v=ankle.clone().sub(hip),dist=v.length(),unit=v.clone().normalize(),bend=new T.Vector3(0,unit.z,-unit.y).normalize(),length=.85,mid=Math.min(length,dist/2),out=Math.sqrt(Math.max(.001,length*length-mid*mid)),knee=hip.clone().addScaledVector(unit,mid).addScaledVector(bend,out);
   segment(leg.upper,hip,knee);segment(leg.lower,knee,ankle);leg.knee.position.copy(knee);leg.foot.position.set(leg.x,footY,footZ);leg.foot.rotation.x=weight*.16*Math.sin(p);
  }
  arms.forEach((a,i)=>{a.rotation.x=stand*.94+weight*.35*Math.sin(gait+i*Math.PI)+(1-stand)*.025*Math.sin(clock*5+i*1.6);a.rotation.z=(i?1:-1)*stand*.08});
  laptop.position.set(0,mix(1.41,1.23,stand),mix(.44,-.13,stand));screen.rotation.x=mix(-.14,-Math.PI/2+.10,stand);
 }
 function draw(now){raf=0;if(!active||!visible||document.hidden||document.body.classList.contains('film-lock'))return;
  const dt=last?Math.min(.12,(now-last)/1000):.016;last=now;
  const still=media.matches||motionPaused;if(!still)time+=dt;
  if(!still&&walkRequested){walkRequested=false;walkStart=time;activityAt=time}
  let stand=0,travel=0,yaw=0,gait=0,weight=0,phase='seated';
  if(walkStart!==null&&!still){const t=time-walkStart;
   if(t<1.5){stand=ease(t/1.5);phase='standing up'}
   else if(t<2.15){stand=1;yaw=ease((t-1.5)/.65)*Math.PI/2;phase='turning'}
   else if(t<4.15){const u=(t-2.15)/2;stand=1;yaw=Math.PI/2;travel=.99*ease(u);gait=u*Math.PI*4;weight=Math.sin(Math.PI*u)**.45;phase='walking'}
   else if(t<5){stand=1;travel=.99;yaw=mix(Math.PI/2,-Math.PI/2,ease((t-4.15)/.85));phase='turning'}
   else if(t<7){const u=(t-5)/2;stand=1;yaw=-Math.PI/2;travel=.99*(1-ease(u));gait=u*Math.PI*4;weight=Math.sin(Math.PI*u)**.45;phase='returning'}
   else if(t<7.7){stand=1;yaw=mix(-Math.PI/2,0,ease((t-7)/.7));phase='turning'}
   else if(t<9.2){stand=1-ease((t-7.7)/1.5);phase='sitting down'}
   else{walkStart=null;activityAt=time}
  }
  pose(stand,travel,yaw,gait,weight,time);
  const engaged=time-activityAt<2.5,x=still?0:engaged?clamp(state.x||0,-1,1):Math.sin(time*.7)*.45,y=still?0:engaged?clamp(state.y||0,-1,1):Math.sin(time*.5)*.25;
  head.rotation.y+=(x*.32-head.rotation.y)*.14;head.rotation.x+=(-y*.13-head.rotation.x)*.14;head.rotation.z=still?0:Math.sin(time*.9)*.018;
  if(!still)body.position.y+=Math.sin(time*1.65)*.012;
  const blink=still?1:1-.94*Math.exp(-Math.pow((time%4.9-4.4)/.075,2));for(const {eye,pupil} of eyes){eye.scale.y=blink;pupil.position.x=x*.032;pupil.position.y=y*.014}
  ring.rotation.z=still?0:time*.04;const distance=zoom+stand*1.10;camera.position.set(Math.sin(orbit+.30)*distance+x*.18,2.45+y*.12+stand*.2,Math.cos(orbit+.30)*distance);camera.lookAt(travel*.35,1.70+stand*.35,0);
  host.dataset.orbit=orbit.toFixed(3);host.dataset.walkPhase=phase;host.dataset.walkX=travel.toFixed(3);host.dataset.walkStand=stand.toFixed(3);host.dataset.walkGait=gait.toFixed(3);
  if(phase!==poseStatus){poseStatus=phase;status.textContent=phase==='seated'?'Drag to rotate / walk demo':phase;walkControl.textContent=phase==='seated'?'Walk demo':'Stop walk';walkControl.disabled=false;}
  renderer.render(scene,camera);host.dataset.modelFrames=String(++frames);if(!still)wake()
 }
 function wake(){if(active&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(draw)}
 function setActive(value){if(value&&small.matches){status.textContent='3D is available on wider screens.';return}if(value){try{layer.hidden=false;activityAt=time;walkStart=null;walkControl.hidden=false;walkControl.disabled=false;walkControl.textContent='Walk demo';if(!renderer)make();size();active=true;svg.style.visibility='hidden';host.dataset.characterMode='3d';button.setAttribute('aria-pressed','true');button.firstChild.textContent='Use illustration ';status.textContent='Drag to rotate / +/- to zoom';wake()}catch{layer.hidden=true;svg.style.visibility='visible';active=false;host.dataset.characterMode='illustration';status.textContent='WebGL unavailable; illustration retained.'}}else{active=false;pause();walkStart=null;walkRequested=false;walkControl.hidden=true;layer.hidden=true;svg.style.visibility='visible';host.dataset.characterMode='illustration';button.setAttribute('aria-pressed','false');button.firstChild.textContent='Explore in 3D ';status.textContent='Illustration';}}
 hero.addEventListener('pointermove',()=>{activityAt=time},{passive:true});hero.addEventListener('pointerdown',()=>{activityAt=time},{passive:true});walkControl.onclick=()=>{if(media.matches||motionPaused){status.textContent='Enable motion to play the walk demo';return}if(walkStart===null){walkRequested=true;}else{walkStart=null;walkRequested=false;activityAt=time;}wake()};host.addEventListener('kinesis:motionpause',e=>{motionPaused=!!e.detail;if(motionPaused){walkStart=null;walkRequested=false;}activityAt=time;wake()});button.addEventListener('click',()=>setActive(!active));host.dataset.characterMode='illustration';const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;visible?wake():pause()});io.observe(hero);const ro=new ResizeObserver(()=>{size();wake()});ro.observe(art);document.addEventListener('visibilitychange',()=>document.hidden?pause():wake());new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['class']});small.addEventListener('change',()=>{if(small.matches)setActive(false)});media.addEventListener('change',wake);window.addEventListener('pagehide',()=>{pause();io.disconnect();ro.disconnect();if(renderer){scene.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});renderer.dispose()}},{once:true});
}
