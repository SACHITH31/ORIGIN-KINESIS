import * as T from '../shared-assets/three.module.js';
const C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, ease=x=>C(x)**2*(3-2*C(x));
const ink=0x171719, ivory=0xf3eee2, orange=0xe84926, blue=0x304ecf;
const labels=['Apexo','DC Manager','MassFlow','MindVault','OmniForge','Moneta','Stack Starter CLI','Solar Panel Monitoring'];
const tones=['#e75a39','#7591ef','#7eb38a','#c8a6ea','#2b97a4','#cda344','#8cb68e','#e4a16d'];
const textures=[];
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function texture(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;textures.push(t);return t}
function txt(g,s,x,y,font='24px Arial',color='#181819'){g.fillStyle=color;g.font=font;g.fillText(s,x,y)}
function wrap(g,s,x,y,w,lineHeight){let line='';for(const word of s.split(' ')){const next=line+word+' ';if(g.measureText(next).width>w&&line){g.fillText(line.trim(),x,y);y+=lineHeight;line=word+' '}else line=next}g.fillText(line.trim(),x,y)}
function grid(g,x,y,w,h,n=6,color='#d1d0ca'){g.strokeStyle=color;g.lineWidth=1;g.beginPath();for(let i=0;i<=n;i++){g.moveTo(x+i*w/n,y);g.lineTo(x+i*w/n,y+h);g.moveTo(x,y+i*h/n);g.lineTo(x+w,y+i*h/n)}g.stroke()}
function rounded(g,x,y,w,h,r,fill){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill()}
function poster(back=false){const c=canvas(768,960),g=c.getContext('2d');g.fillStyle=back?'#1c2028':'#f0e9dc';g.fillRect(0,0,c.width,c.height);const fg=back?'#f0e9dc':'#181819';g.strokeStyle=fg;g.lineWidth=3;g.strokeRect(27,27,714,906);txt(g,back?'K / INDEX':'ORIGIN / IDENTITY',54,78,'bold 23px monospace',fg);txt(g,'008 — MOTION STUDY',54,109,'18px monospace',fg);g.fillStyle=back?'#e84926':'#253c99';g.fillRect(54,136,660,9);
if(back){txt(g,'BUILD.',54,285,'bold 112px Arial',fg);txt(g,'LEARN.',54,405,'bold 112px Arial',fg);txt(g,'REPEAT.',54,525,'bold 112px Arial',fg);txt(g,'08 SOFTWARE PROJECTS',54,665,'bold 28px monospace',fg);txt(g,'WEB / MOBILE / TOOLING / AI STUDIES',54,716,'20px monospace',fg);grid(g,54,760,660,128,12,'#3e4553')}
else {g.fillStyle='#d9ded2';g.fillRect(54,167,660,570);grid(g,54,167,660,570,12,'#c7ccbe');g.strokeStyle='#3248a2';g.lineWidth=2;g.beginPath();g.arc(384,455,242,0,Math.PI*2);g.stroke();txt(g,'PERSONAL PORTRAIT',75,720,'18px monospace','#283d91');txt(g,'KASA',54,814,'bold 65px Arial',fg);txt(g,'SACHITH.',54,884,'bold 65px Arial',fg);const im=new Image();im.onload=()=>{g.drawImage(im,137,181,494,494);g.strokeStyle='#3248a2';g.strokeRect(137,181,494,494);g.strokeStyle='#3248a2';g.beginPath();g.moveTo(54,455);g.lineTo(102,455);g.moveTo(666,455);g.lineTo(714,455);g.stroke();t.needsUpdate=true;const h=document.getElementById('hero-motion');if(h){h.dataset.portrait='loaded';h.dispatchEvent(new Event('portraitready'))}};im.src='portrait.webp';}
const t=texture(c);return t}
function bookPage(i){const c=canvas(768,860),g=c.getContext('2d');g.fillStyle=i?'#dfe5dc':'#f2eddf';g.fillRect(0,0,768,860);g.fillStyle='#22272b';g.fillRect(44,45,680,5);txt(g,'THE LEARNING RECORD / 0'+(i+1),44,89,'22px monospace');txt(g,i?'2028':'2022–25',44,230,'bold 110px Arial',i?'#34477f':'#b3452e');g.fillStyle='#20251f';g.font='bold 46px Arial';wrap(g,i?'B.Tech · AI & Machine Learning':'Diploma · Computer Science',44,330,680,53);g.font='27px Arial';wrap(g,i?'G. Pulla Reddy Engineering College, Kurnool':'Government Polytechnic, Proddatur',44,535,680,39);txt(g,i?'CURRENTLY PURSUING':'COMPLETED',44,680,'bold 23px monospace');g.fillStyle='#34372a';g.fillRect(44,718,180,6);grid(g,44,756,680,58,10,'#b9bdb1');return texture(c)}
function cover(i){const c=canvas(900,600),g=c.getContext('2d');const a=tones[i];g.fillStyle='#161c23';g.fillRect(0,0,900,600);g.fillStyle=a;g.fillRect(0,0,900,12);txt(g,'ORIGIN / SELECTED WORK',35,46,'20px monospace','#d5d9d4');txt(g,String(i+1).padStart(2,'0')+' / 08',755,46,'20px monospace',a);txt(g,labels[i],35,113,'bold '+(i===7?45:57)+'px Arial','#f5efe4');g.fillStyle='#222c32';g.fillRect(35,145,830,405);
const box=(x,y,w,h,fill='#354047')=>rounded(g,x,y,w,h,8,fill);const line=(x,y,w,fill='#aeb9b6')=>{g.fillStyle=fill;g.fillRect(x,y,w,5)};
if(i===0||i===7){txt(g,i===0?'RACE TELEMETRY':'ENERGY MONITOR',62,188,'20px monospace',a);txt(g,i===0?'248 km/h':'18.4 kW',62,250,'bold 59px Arial','#f1f0e4');grid(g,63,285,765,225,7,'#3f4d54');g.strokeStyle=a;g.lineWidth=7;g.beginPath();for(let n=0;n<12;n++){let x=65+n*68,y=i===7?495-Math.sin(n/11*Math.PI)*190:400-Math.sin(n*1.5)*80-Math.cos(n*.37)*40;n?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
else if(i===1){txt(g,'AGENT CONTROL',62,190,'20px monospace',a);box(65,214,760,83);txt(g,'● Running',89,269,'bold 40px Arial','#b4e7b7');for(let j=0;j<3;j++){box(65+j*260,320,235,55,j===1?'#9a4e43':a);txt(g,['START','STOP','RESTART'][j],83+j*260,354,'bold 20px Arial','#162125')}for(let j=0;j<3;j++)line(65,410+j*34,520-j*80,'#7b8f91')}
else if(i===2){txt(g,'TODAY / ROUTINE',62,190,'20px monospace',a);for(let j=0;j<4;j++){box(62,219+j*70,760,55);txt(g,['✓  Breakfast','✓  Study','□  Workout','□  Review'][j],83,255+j*70,'28px Arial',j<2?a:'#e4e7da')}}
else if(i===3){box(62,181,375,343,'#d8d2bb');box(450,181,378,343,'#e6e0cf');txt(g,'Today, I learned...',83,232,'bold 25px Arial','#30332f');for(let j=0;j<7;j++){line(83,272+j*30,305-j%3*30,'#929e8c');line(475,272+j*30,315-j%4*38,'#989e92')}}
else if(i===4){txt(g,'LOCAL FILE CONVERSION',62,190,'20px monospace',a);for(let j=0;j<2;j++){box(85+j*465,237,255,225,j?'#35747b':'#4a545a');txt(g,j?'PNG':'JPG',126+j*465,368,'bold 56px Arial','#f0ede4')}txt(g,'→',390,365,'bold 70px Arial',a)}
else if(i===5){txt(g,'SAMPLE MONTH',62,190,'20px monospace',a);txt(g,'₹ 1,250',62,250,'bold 56px Arial','#e9e5da');for(let j=0;j<3;j++){txt(g,['Food','Travel','Other'][j],65,310+j*80,'22px Arial','#d7e0d4');box(230,286+j*80,560,30);box(230,286+j*80,450-j*110,30,a)}}
else {txt(g,'$ npx stack-starter-cli',62,199,'bold 27px monospace',a);['? Choose a preset','> React + Vite','  ├── package.json','  ├── src/App.jsx','  └── Ready to build'].forEach((v,j)=>txt(g,v,70,252+j*48,'25px monospace','#dbe5d1'))}
txt(g,'INTERACTIVE STUDY / SAMPLE CONTENT',35,583,'17px monospace','#a9b4ab');return texture(c)}
export function mountMotion(host,mode,read){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){host.dataset.engine='static';return ()=>{}}
 let r;try{r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{host.dataset.engine='static';return ()=>{}}
 r.setPixelRatio(1);r.setClearColor(0,0);r.outputColorSpace=T.SRGBColorSpace;host.append(r.domElement);host.dataset.engine='webgl';
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,80);cam.position.set(0,0,11);cam.lookAt(0,0,0);
 scene.add(new T.HemisphereLight(0xfff3e0,0xa2a5b1,2.5));const sun=new T.DirectionalLight(0xffe9cf,2);sun.position.set(-3,6,5);scene.add(sun);
 const group=new T.Group();scene.add(group);const faces=[];
 let plane=null,back=null,book=null,leaf=null,carousel=null,pageBack=null,leftPage=null,rightPage=null,eduTextures=null;
 const material=(t,side=T.FrontSide)=>new T.MeshBasicMaterial({map:t,side});const mesh=(geo,mat,parent=group)=>{const m=new T.Mesh(geo,mat);parent.add(m);return m};
 const paper=(w,h,tex,parent)=>mesh(new T.PlaneGeometry(w,h,36,24),material(tex,T.DoubleSide),parent);
 if(mode==='identity'){
 const front=poster(), rear=poster(true),g=new T.Group();group.add(g);plane=mesh(new T.PlaneGeometry(3.4,4.25,40,32),material(front),g);back=mesh(new T.PlaneGeometry(3.4,4.25,40,32),material(rear),g);back.rotation.y=Math.PI;back.position.z=-.018;book=g;
 }else if(mode==='education'){
 book=new T.Group();group.add(book);const coverMat=new T.MeshStandardMaterial({color:0x2c3c69,roughness:.9});const spine=mesh(new T.BoxGeometry(.18,3.2,.34),coverMat,book);spine.position.z=-.18;for(const d of [-1,1]){const c=mesh(new T.BoxGeometry(2.38,3.26,.17),coverMat,book);c.position.set(d*1.2,0,-.17);const pages=mesh(new T.BoxGeometry(2.27,3.13,.16),new T.MeshStandardMaterial({color:0xd5d3c8}),book);pages.position.set(d*1.16,0,-.038)}
 const w=2.26,h=3.06;eduTextures=[bookPage(0),bookPage(1)];
 leftPage=paper(w,h,eduTextures[0],book);leftPage.position.set(-1.15,0,.065);rightPage=paper(w,h,eduTextures[1],book);rightPage.position.set(1.15,0,.065);
 leaf=new T.Group();leaf.position.z=.11;book.add(leaf);const pg=new T.PlaneGeometry(w,h,36,24),bg=pg.clone();const uv=bg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));uv.needsUpdate=true;plane=mesh(pg,material(eduTextures[0],T.FrontSide),leaf);pageBack=mesh(bg,material(eduTextures[1],T.BackSide),leaf);plane.frustumCulled=pageBack.frustumCulled=false;
 }else{
 carousel=new T.Group();group.add(carousel);for(let i=0;i<8;i++){const g=new T.Group();carousel.add(g);const coverMesh=mesh(new T.PlaneGeometry(4.8,3.2,18,12),material(cover(i),T.DoubleSide),g);faces.push({g,m:coverMesh,i})}
 }
 let active=false,dead=false,dirty=true,last=0,id=0,previous=null;const smooth={p:0,x:0,y:0,index:0,flip:0};let first=true;
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;const cap=matchMedia('(max-width:760px)').matches?250000:640000;const s=Math.min(1,Math.sqrt(cap/(w*h)));r.setSize(Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)),false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true}
 host.addEventListener('portraitready',()=>{dirty=true});const ro=new ResizeObserver(resize);ro.observe(host);resize();const io=new IntersectionObserver(e=>{active=e[0].isIntersecting;dirty=true},{rootMargin:'100px'});io.observe(host);
 function bend(m,amount){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i);a.setZ(i,Math.sin(x*1.55+amount*2)*amount*.33+Math.sin(y*.9)*amount*.09)}a.needsUpdate=true}
 function bendRear(m,amount){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=-a.getX(i),y=a.getY(i);a.setZ(i,-(Math.sin(x*1.55+amount*2)*amount*.33+Math.sin(y*.9)*amount*.09))}a.needsUpdate=true}
 function turnPage(p){const q=C(p),theta=Math.PI*q,curl=Math.sin(theta)*.72,cols=36,w=2.26;const points=[[.02,0]];let x=.02,z=0;for(let j=1;j<=cols;j++){const u=(j-.5)/cols,angle=C(theta+curl*(.5-u),0,Math.PI);x+=w/cols*Math.cos(angle);z+=w/cols*Math.sin(angle);points.push([x,z]);}for(const m of [plane,pageBack]){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){const pt=points[i%(cols+1)];a.setX(i,pt[0]);a.setZ(i,pt[1])}a.needsUpdate=true;}leaf.visible=q>.002&&q<.998;leftPage.material.map=eduTextures[q>=.998?1:0];rightPage.material.map=eduTextures[q<=.002?0:1];host.dataset.spread=q<=.002?'foundations':q>=.998?'expansion':'turning';}
 // Fit the complete book, including its raised page, into the camera frustum.
 const fitPoints=[],fitVector=new T.Vector3(),projected=new T.Vector3();let fitDistance=0;
 for(const xx of [-2.39,2.39])for(const yy of [-1.63,1.63])for(const zz of [-.35,.075])fitPoints.push(new T.Vector3(xx,yy,zz));
 function fitBook(){
   book.updateWorldMatrix(true,true);
   const v=Math.tan(T.MathUtils.degToRad(cam.fov/2)),h=v*cam.aspect,margin=.86;
   let need=0;
   function include(px,py,pz){fitVector.set(px,py,pz).applyMatrix4(book.matrixWorld);need=Math.max(need,fitVector.z+Math.max(Math.abs(fitVector.x)/(h*margin),Math.abs(fitVector.y)/(v*margin)));}
   for(const p of fitPoints)include(p.x,p.y,p.z);
   if(leaf.visible){const a=plane.geometry.attributes.position;for(let j=0;j<=36;j++){include(a.getX(j),-1.53,a.getZ(j)+leaf.position.z);include(a.getX(j),1.53,a.getZ(j)+leaf.position.z);}}
   const target=Math.max(5.8,need);fitDistance=fitDistance?Math.max(target,lerp(fitDistance,target,.25)):target;
   cam.position.set(0,0,fitDistance);cam.lookAt(0,0,0);cam.updateMatrixWorld();
   let maxX=0,maxY=0;
   function verify(px,py,pz){projected.set(px,py,pz).applyMatrix4(book.matrixWorld).project(cam);maxX=Math.max(maxX,Math.abs(projected.x));maxY=Math.max(maxY,Math.abs(projected.y));}
   for(const p of fitPoints)verify(p.x,p.y,p.z);
   if(leaf.visible){const a=plane.geometry.attributes.position;for(let j=0;j<=36;j++){verify(a.getX(j),-1.53,a.getZ(j)+leaf.position.z);verify(a.getX(j),1.53,a.getZ(j)+leaf.position.z);}}
   host.dataset.fitX=maxX.toFixed(4);host.dataset.fitY=maxY.toFixed(4);
 }
 function draw(t){if(dead)return;id=requestAnimationFrame(draw);if(!active||document.hidden||t-last<33)return;const dt=Math.min(100,t-last||16);last=t;const s=read(),a=1-Math.exp(-dt/115);if(first){Object.assign(smooth,{p:s.p,x:s.x,y:s.y,index:s.index,flip:s.flip});first=false}
 let movement=0;for(const k of ['p','x','y','index','flip']){let d=(s[k]||0)-smooth[k];movement+=Math.abs(d);smooth[k]+=d*a}if(!dirty&&movement<.0015)return;dirty=false;
 const p=C(smooth.p),x=smooth.x,y=smooth.y;
 if(mode==='identity'){const v=ease(C(p*1.3));cam.position.set(0,0,11);cam.lookAt(0,0,0);book.position.set(lerp(cam.aspect<1.2?0:2.8,cam.aspect<1.2?0:2.15,v),lerp(0,-.03,v),lerp(0,1.1,v));book.rotation.set(-.10+y*.1+v*.13, -.19+x*.24+smooth.flip*Math.PI+v*1.1, .075-v*.12);const b=.045+Math.sin(p*Math.PI)*.93;bend(plane,b);bendRear(back,b);book.scale.setScalar(cam.aspect<1.2?.85:lerp(1.15,1.26,v))}
 else if(mode==='education'){book.rotation.set(-.13+y*.035,-.10+x*.055,.015);book.position.y=0;turnPage(p);book.scale.setScalar(1);fitBook();}
 else {cam.position.set(0,0,cam.aspect<1.5?11:7.65);cam.lookAt(0,0,0);const k=smooth.index;faces.forEach(({g,m,i})=>{let d=i-k;g.position.set(d*3.35,-Math.abs(d)*.10,-Math.abs(d)*1.25);g.rotation.y=-C(d,-2,2)*.46+x*.08;g.rotation.z=d*.025;g.scale.setScalar(1-Math.min(.28,Math.abs(d)*.065));g.visible=Math.abs(d)<3.4;bend(m,Math.min(.5,Math.abs(d)*.14)+Math.abs(s.index-k)*.12)});carousel.rotation.x=y*.035;carousel.position.y=.08}
 try{r.render(scene,cam);host.dataset.position=(mode==='projects'?smooth.index:p).toFixed(3);host.dataset.flip=smooth.flip.toFixed(3)}catch{stop()}
 }
 function stop(){dead=true;cancelAnimationFrame(id);ro.disconnect();io.disconnect();r.domElement.remove();host.dataset.engine='static';scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});r.dispose()}
 r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();stop()});id=requestAnimationFrame(draw);return stop
}
