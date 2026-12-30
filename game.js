(function(){
const __boot=function(CACHE){
'use strict';
let CI_T=0,CI_S=0;const COUT={t:[],s:[]};window.__COUT=COUT;window.__CACHED=!!CACHE;
window.addEventListener('error',e=>{try{let d=document.getElementById('errshow');if(!d){d=document.createElement('div');d.id='errshow';d.style.cssText='position:fixed;left:8px;bottom:30px;z-index:99;color:#f88;font:12px monospace;background:rgba(0,0,0,.7);padding:4px;max-width:90vw;pointer-events:none';document.body.appendChild(d);}d.textContent='ERR: '+e.message+' @'+(e.lineno||'')+':'+(e.colno||'');}catch(_){}});
(function(){try{const st=document.createElement('style');st.textContent='#grain{opacity:.025!important}#hud{opacity:.72}#hud,#hud *{text-shadow:none!important}';(document.head||document.body).appendChild(st);}catch(e){}})();
(function(){try{const st=document.createElement('style');st.textContent=
 'button{transition:background .18s,box-shadow .18s,transform .08s,border-color .18s}'+
 'button:hover{background:#7d1010!important;border-color:#e04040!important;box-shadow:0 0 22px rgba(210,30,30,.45)}'+
 'button:active{transform:scale(.96)}'+
 '.screen{animation:scrIn .45s ease-out}@keyframes scrIn{from{opacity:0}to{opacity:1}}'+
 '#go{animation:goPulse 2.6s ease-in-out infinite}@keyframes goPulse{0%,100%{box-shadow:0 0 0 rgba(200,20,20,0)}50%{box-shadow:0 0 26px rgba(200,20,20,.55)}}'+
 '#obj{transition:opacity .4s}#hud{transition:opacity .4s}';(document.head||document.body).appendChild(st);}catch(e){}})();
(function(){try{const st=document.createElement('style');st.textContent='.mod[data-m=winter],.mod[data-m=halloween],.mod[data-m=endless],.mod[data-m=daily]{display:none!important}#cmp{display:none!important}#ach,#ach+*{}';(document.head||document.body).appendChild(st);}catch(e){}})();
const $=id=>document.getElementById(id);
const TMK=[['js-start',performance.now()]];function tmk(l){TMK.push([l,performance.now()]);if(!window.__SHOWTMK)return;try{let d=document.getElementById('tmk');if(!d){d=document.createElement('div');d.id='tmk';d.style.cssText='position:fixed;right:6px;top:70px;z-index:99;color:#9f9;font:11px monospace;background:rgba(0,0,0,.75);padding:4px;white-space:pre;pointer-events:none';document.body.appendChild(d);}d.textContent=TMK.map((m,i)=>m[0]+' '+(m[1]/1000).toFixed(1)+'s'+(i?' (+'+((m[1]-TMK[i-1][1])/1000).toFixed(1)+')':'')).join('\n');}catch(e){}}
let FIRSTRUN=false,EZ1=false;try{const st2=document.createElement('style');st2.textContent='body.nomsg #msg{display:none!important}';(document.head||document.body).appendChild(st2);}catch(e){}try{const st=document.createElement('style');st.textContent='#state{display:none!important}';(document.head||document.body).appendChild(st);}catch(e){}try{const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));FIRSTRUN=!ks.some(k=>k&&k.indexOf('crawler')===0);}catch(e){FIRSTRUN=false;}try{if(/trick/i.test(location.hash+location.search))FIRSTRUN=true;}catch(e){}
if(!window.THREE){bootErr('file','lib/engine.js');return;}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
let RNG=mulberry(1987);const MOD={blood:false,one:false,dark:false,winter:false,daily:false,halloween:false,hardcore:false,endless:false};const CUTMOD={winter:1,daily:1,halloween:1,endless:1};let SCARE=1;try{SCARE=+localStorage.getItem('crawler_scare')||1;}catch(e){}
try{const _Cy=THREE.CylinderGeometry,_Sp=THREE.SphereGeometry,_Co=THREE.ConeGeometry,_To=THREE.TorusGeometry;
 THREE.CylinderGeometry=class extends _Cy{constructor(a,b,h,rs,hs,oe,ts,tl){super(a,b,h,Math.max(rs||8,14),hs||1,oe,ts,tl);}};
 THREE.SphereGeometry=class extends _Sp{constructor(r,w,h,ps,pl,ts,tl){super(r,Math.max(w||8,16),Math.max(h||6,12),ps,pl,ts,tl);}};
 THREE.ConeGeometry=class extends _Co{constructor(r,h,rs,hs,oe,ts,tl){super(r,h,Math.max(rs||8,14),hs||1,oe,ts,tl);}};
 THREE.TorusGeometry=class extends _To{constructor(r,t,rs,ts,a){super(r,t,Math.max(rs||8,10),Math.max(ts||6,24),a);}};}catch(e){}
const T=THREE,R=()=>RNG(),rr=(a,b)=>a+R()*(b-a),H=146,E=H-5,C=46,CE=C-5;
let renderer,GQ=-1;try{const q=localStorage.getItem('crawler_gfx');if(q==='0'||q==='1'||q==='2')GQ=+q;}catch(e){}
try{renderer=new T.WebGLRenderer({antialias:GQ!==2,powerPreference:'high-performance'});}
catch(e){bootErr('webgl',e&&e.message||'');return;}
let isTouch=false;const mobile=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);// first visit: guess a setting from the graphics chip (the player can change it in the menu or on the pause screen)
if(GQ<0){let n='';try{const gl=renderer.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info');n=x?String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)):'';}catch(e){}GQ=/swiftshader|llvmpipe|software|basic render/i.test(n)?0:mobile||/intel|mali|adreno|powervr|videocore/i.test(n)||(navigator.hardwareConcurrency||8)<=4?1:2;}
let HI=GQ===2,DBG=false;const DEVOK=!/github\.io$/.test(location.hostname);addEventListener('keydown',e=>{if(e.code==='Backquote'&&DEVOK)DBG=!DBG;});
renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const canvas=renderer.domElement;document.body.insertBefore(canvas,document.body.firstChild);
const scene=new T.Scene(),SKYD=new T.Color(0x4a5562),SKY=new T.Color(0x05070c),SKYF=new T.Color(0x56607a);
scene.background=SKY.clone();scene.fog=new T.FogExp2(0x05070a,0.062);
const camera=new T.PerspectiveCamera(75,innerWidth/innerHeight,0.05,700);
camera.rotation.order='YXZ';scene.add(camera);
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);try{if(COMP)COMP.setSize(innerWidth,innerHeight);}catch(e){}camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();});
(function(){try{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}x.putImageData(d,0,0);$('grain').style.backgroundImage='url('+c.toDataURL()+')';}catch(e){}})();

(function(){try{const c=document.createElement('canvas');c.width=640;c.height=400;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,640,400);
 const g=x.createRadialGradient(320,190,20,320,200,250);g.addColorStop(0,'#cfc8ba');g.addColorStop(.7,'#7d766c');g.addColorStop(1,'#000');x.fillStyle=g;x.beginPath();x.ellipse(320,200,175,240,0,0,7);x.fill();
 x.fillStyle='#000';[[235,150],[405,150]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],58,66,0,0,7);x.fill();});x.fillStyle='#fff';x.beginPath();x.arc(240,158,4,0,7);x.arc(400,158,4,0,7);x.fill();
 x.fillStyle='#000';x.beginPath();x.ellipse(306,232,6,14,0,0,7);x.ellipse(334,232,6,14,0,0,7);x.fill();x.beginPath();x.ellipse(320,330,120,84,0,0,7);x.fill();
 x.fillStyle='#d6cc9c';for(let i=0;i<19;i++){const a=(i-9)/9,px=320+a*108,w=7;x.beginPath();x.moveTo(px-w,262+a*a*30);x.lineTo(px+w,262+a*a*30);x.lineTo(px+rr(-3,3),262+a*a*30+rr(26,58));x.fill();x.beginPath();x.moveTo(px-w,402-a*a*18);x.lineTo(px+w,402-a*a*18);x.lineTo(px+rr(-3,3),402-a*a*18-rr(22,50));x.fill();}
 x.strokeStyle='rgba(40,20,30,.5)';for(let i=0;i<60;i++){x.lineWidth=rr(.5,2);let px=rr(170,470),py=rr(20,380);x.beginPath();x.moveTo(px,py);for(let j=0;j<6;j++){px+=rr(-18,18);py+=rr(-18,18);x.lineTo(px,py);}x.stroke();}
 x.strokeStyle='#050505';for(let i=0;i<70;i++){x.lineWidth=rr(2,7);const px=rr(120,520);x.beginPath();x.moveTo(px,0);x.quadraticCurveTo(px+rr(-40,40),rr(80,200),px+rr(-60,60),rr(150,400));x.stroke();}
 $('face').style.backgroundImage='url('+c.toDataURL('image/jpeg',.85)+')';}catch(e){}})();
/* ---------- lights ---------- */
const hemi=new T.HemisphereLight(0x3a4c70,0x090a08,0.27);scene.add(hemi);
const moon=new T.DirectionalLight(0x8fa6d8,0.38);moon.position.set(-60,90,-45);moon.castShadow=true;
moon.shadow.mapSize.set(2048,2048);const sc=moon.shadow.camera;sc.left=-48;sc.right=48;sc.top=48;sc.bottom=-48;sc.near=1;sc.far=280;moon.shadow.radius=3;moon.shadow.bias=-0.001;
moon.shadow.autoUpdate=false;moon.shadow.needsUpdate=true;scene.add(moon);scene.add(moon.target);
const lamp=new T.PointLight(0xffa860,2.1,24,1.35);lamp.position.set(0.3,-0.15,-0.3);camera.add(lamp);
lamp.castShadow=HI;lamp.shadow.mapSize.set(512,512);lamp.shadow.camera.near=.15;lamp.shadow.camera.far=18;lamp.shadow.autoUpdate=false;lamp.shadow.needsUpdate=true;lamp.shadow.bias=-.004;lamp.shadow.normalBias=.03;lamp.shadow.radius=2.2;
const FP={ox:0,oy:0,th:0,tv:0,fh:0,fv:0,spd:0,lf:0,thr:0,gup:1,gw:false,pumped:1};const lantern=new T.Group();lantern.scale.setScalar(.5);lantern.position.set(0.17,-0.15,-0.31);camera.add(lantern);
(function(){const dark=new T.MeshStandardMaterial({color:0x14110d,roughness:.5,metalness:.8});
 lantern.add(new T.Mesh(new T.CylinderGeometry(.022,.026,.085,12),new T.MeshBasicMaterial({color:0xff9a3a,fog:false,toneMapped:false})));
 const fl=new T.Mesh(new T.SphereGeometry(.012,8,8),new T.MeshBasicMaterial({color:0xfff0c0,fog:false,toneMapped:false}));fl.scale.y=1.8;lantern.add(fl);
 for(let i=0;i<4;i++){const a=i*1.57+.78;const b=new T.Mesh(new T.CylinderGeometry(.0025,.0025,.1,4),dark);b.position.set(Math.cos(a)*.03,0,Math.sin(a)*.03);lantern.add(b);}
 const cap=new T.Mesh(new T.ConeGeometry(.042,.035,14),dark);cap.position.y=.065;lantern.add(cap);const cap2=new T.Mesh(new T.CylinderGeometry(.012,.012,.02,8),dark);cap2.position.y=.09;lantern.add(cap2);
 const base=new T.Mesh(new T.CylinderGeometry(.036,.04,.022,14),dark);base.position.y=-.053;lantern.add(base);
 const h=new T.Mesh(new T.TorusGeometry(.04,.003,5,18,Math.PI),dark);h.position.y=.085;lantern.add(h);})();
// first-person shotgun
const camFP=new T.Group();camFP.visible=false;camera.add(camFP);{const cm=new T.MeshStandardMaterial({color:0x151515,roughness:.5,metalness:.3});const b=new T.Mesh(new T.BoxGeometry(.2,.12,.08),cm);camFP.add(b);const l=new T.Mesh(new T.CylinderGeometry(.035,.04,.06,14),new T.MeshStandardMaterial({color:0x080808,roughness:.2,metalness:.6}));l.rotation.x=Math.PI/2;l.position.set(.03,0,-.06);camFP.add(l);const fb=new T.Mesh(new T.BoxGeometry(.07,.045,.03),new T.MeshStandardMaterial({color:0xdddddd,emissive:0x222222,roughness:.3,metalness:.7}));fb.position.set(-.05,.08,-.02);camFP.add(fb);camFP.userData.fb=fb;}
const gunFP=new T.Group();gunFP.scale.setScalar(.5);gunFP.position.set(-.13,-.15,-.275);gunFP.visible=false;camera.add(gunFP);
(function(){const st=new T.MeshStandardMaterial({color:0x17181b,roughness:.35,metalness:.9}),wd=new T.MeshStandardMaterial({color:0x4a2c18,roughness:.6});
 [-.022,.022].forEach(x=>{const b=new T.Mesh(new T.CylinderGeometry(.02,.022,.75,10),st);b.rotation.x=Math.PI/2;b.position.set(x,.02,-.25);gunFP.add(b);});
 const p=new T.Mesh(new T.CylinderGeometry(.035,.035,.2,10),wd);p.rotation.x=Math.PI/2;p.position.set(0,-.03,-.2);gunFP.add(p);
 const s=new T.Mesh(new T.CylinderGeometry(.03,.05,.4,10),wd);s.rotation.x=Math.PI/2-.2;s.position.set(0,-.03,.3);gunFP.add(s);gunFP.rotation.y=.06;})();

/* ---------- textures ---------- */
function tex(size,fn,rep,srgb){const c=document.createElement('canvas');c.width=c.height=size;fn(c.getContext('2d'),size);
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(rep,rep);if(srgb!==false)t.encoding=T.sRGBEncoding;return t;}
function speck(x,s,n,cols,mn,mx){for(let i=0;i<n;i++){x.fillStyle=cols[(R()*cols.length)|0];x.globalAlpha=rr(.15,.7);const r=rr(mn,mx);x.beginPath();x.arc(R()*s,R()*s,r,0,7);x.fill();}x.globalAlpha=1;}
const groundFn=(x,s)=>{x.fillStyle='#1c2216';x.fillRect(0,0,s,s);speck(x,s,300,['#14180f','#2a2a1b','#252f1a','#30281c','#191a12'],8,46);speck(x,s,12000,['#2f3d22','#11150c','#3a3323','#26301c','#454232','#0c0f08'],.6,2.4);
 for(let i=0;i<900;i++){x.strokeStyle=R()<.5?'#34432a':'#1a2112';x.globalAlpha=.5;const px=R()*s,py=R()*s;x.beginPath();x.moveTo(px,py);x.lineTo(px+rr(-4,4),py-rr(3,9));x.stroke();}x.globalAlpha=1;};
const stoneFn=(x,s)=>{x.fillStyle='#7c7a74';x.fillRect(0,0,s,s);speck(x,s,200,['#66645f','#8d8b84','#5b5a55','#4f4e4a'],8,36);speck(x,s,7000,['#55534e','#9a9890','#6d6b66','#454440'],.5,2);
 x.strokeStyle='#2c2b28';x.lineWidth=1.2;for(let i=0;i<12;i++){let px=R()*s,py=R()*s;x.globalAlpha=.6;x.beginPath();x.moveTo(px,py);for(let j=0;j<7;j++){px+=rr(-22,22);py+=rr(4,26);x.lineTo(px,py);}x.stroke();}
 x.globalAlpha=1;speck(x,s,90,['#3d4a2a','#2f3b22','#26301c'],5,24);for(let i=0;i<10;i++){x.fillStyle='#1c1b19';x.globalAlpha=.25;x.fillRect(R()*s,0,rr(2,7),rr(s*.3,s));}x.globalAlpha=1;};
const barkFn=(x,s)=>{x.fillStyle='#1d1711';x.fillRect(0,0,s,s);for(let i=0;i<700;i++){x.strokeStyle=R()<.5?'#0d0a07':'#31271c';x.globalAlpha=.6;x.lineWidth=rr(1,3);const px=R()*s;x.beginPath();x.moveTo(px,R()*s);x.lineTo(px+rr(-5,5),R()*s);x.stroke();}x.globalAlpha=1;};
const woodFn=(x,s)=>{x.fillStyle='#3b2c1e';x.fillRect(0,0,s,s);for(let i=0;i<8;i++){x.fillStyle=i%2?'#33261a':'#42311f';x.fillRect(i*s/8,0,s/8-2,s);}for(let i=0;i<300;i++){x.strokeStyle='#1f160e';x.globalAlpha=.5;const px=R()*s;x.beginPath();x.moveTo(px,R()*s);x.lineTo(px+rr(-2,2),R()*s);x.stroke();}x.globalAlpha=1;};
const skinFn=(x,s)=>{x.fillStyle='#b3a99b';x.fillRect(0,0,s,s);speck(x,s,110,['#8f867b','#a39a8d','#7c6f6a','#c9c1b4','#6f5f5e'],8,34);speck(x,s,3500,['#6f6258','#d2cabd','#544a48'],.5,1.8);
 for(let i=0;i<90;i++){x.strokeStyle=R()<.5?'#4a3f55':'#5b2f33';x.globalAlpha=.5;x.lineWidth=rr(.6,2);let px=R()*s,py=R()*s;x.beginPath();x.moveTo(px,py);for(let j=0;j<9;j++){px+=rr(-16,16);py+=rr(-16,16);x.lineTo(px,py);}x.stroke();}
 for(let i=0;i<18;i++){x.fillStyle='#3a2622';x.globalAlpha=.35;x.beginPath();x.ellipse(R()*s,R()*s,rr(6,20),rr(3,9),R()*3,0,7);x.fill();}x.globalAlpha=1;};
const clothFn=(x,s)=>{x.fillStyle='#24211d';x.fillRect(0,0,s,s);speck(x,s,60,['#16130f','#322c24','#1c2018'],8,30);for(let i=0;i<s;i+=3){x.strokeStyle='#0f0d0b';x.globalAlpha=.3;x.beginPath();x.moveTo(0,i);x.lineTo(s,i+rr(-2,2));x.stroke();}x.globalAlpha=1;};
const leafFn=(x,s)=>{x.clearRect(0,0,s,s);const cols=['#4a3418','#5c3d1a','#3b2a14','#6b4a22','#2f2110'];for(let i=0;i<260;i++){const a=R()*7,d=Math.sqrt(R())*s*.46;x.save();x.translate(s/2+Math.cos(a)*d,s/2+Math.sin(a)*d);x.rotate(R()*7);x.fillStyle=cols[(R()*cols.length)|0];x.globalAlpha=rr(.6,1);x.beginPath();x.ellipse(0,0,rr(4,9),rr(2,4),0,0,7);x.fill();x.restore();}};
const mistFn=(x,s)=>{const g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s);};
const skinFn2=(x,s)=>{x.fillStyle='#8c847a';x.fillRect(0,0,s,s);for(let i=0;i<260;i++){const g=x.createRadialGradient(0,0,0,0,0,1);const cx=R()*s,cy=R()*s,r=rr(8,48);const cc=R()<.4?'60,48,46':R()<.6?'120,112,100':'72,60,70';x.fillStyle='rgba('+cc+','+rr(.08,.3)+')';x.beginPath();x.ellipse(cx,cy,r,r*rr(.4,1),R()*3,0,7);x.fill();}
 for(let i=0;i<9000;i++){x.fillStyle=R()<.5?'rgba(40,32,30,.35)':'rgba(170,160,150,.25)';x.fillRect(R()*s,R()*s,rr(.6,1.6),rr(.6,1.6));}
 x.lineCap='round';for(let i=0;i<140;i++){let px=R()*s,py=R()*s,w=rr(.6,2.4);x.strokeStyle=R()<.5?'rgba(55,40,72,.55)':'rgba(90,30,36,.5)';x.lineWidth=w;x.beginPath();x.moveTo(px,py);for(let j=0;j<10;j++){px+=rr(-14,14);py+=rr(-14,14);x.lineTo(px,py);if(R()<.25){x.stroke();x.lineWidth=w*=.7;x.beginPath();x.moveTo(px,py);}}x.stroke();}
 for(let i=0;i<40;i++){x.fillStyle='rgba(30,14,12,'+rr(.2,.45)+')';x.beginPath();x.ellipse(R()*s,R()*s,rr(4,16),rr(2,7),R()*3,0,7);x.fill();}
 for(let i=0;i<70;i++){x.strokeStyle='rgba(20,14,12,.5)';x.lineWidth=rr(.5,1.2);const px=R()*s,py=R()*s;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+rr(-6,6),py+rr(-6,6),px+rr(-12,12),py+rr(-4,4));x.stroke();}};
const groundT=tex(512,groundFn,50),groundB=tex(512,groundFn,50,false),stoneT=tex(256,stoneFn,1),barkT=tex(128,barkFn,1),woodT=tex(128,woodFn,1),skinT=tex(512,skinFn2,1),skinB=tex(256,skinFn,1,false),clothT=tex(128,clothFn,1),leafT=tex(256,leafFn,0),mistT=tex(64,mistFn,0);
const stoneB=tex(256,stoneFn,1,false);
const stoneM=new T.MeshStandardMaterial({map:stoneT,bumpMap:stoneB,bumpScale:.035,roughness:.95,color:0x9b9b96});
const darkStoneM=new T.MeshStandardMaterial({map:stoneT,bumpMap:stoneB,bumpScale:.045,roughness:.95,color:0x5f6064});
const barkM=new T.MeshStandardMaterial({map:barkT,bumpMap:barkT,bumpScale:.03,roughness:1,color:0x7a6a5a});
const woodM=new T.MeshLambertMaterial({map:woodT,color:0x9a8a78});
const ironM=new T.MeshStandardMaterial({color:0x101114,roughness:.55,metalness:.8});
const rustM=new T.MeshStandardMaterial({color:0x4a2a1c,roughness:.85,metalness:.3});
const genM=new T.MeshStandardMaterial({color:0x26382a,roughness:.7,metalness:.4});
const bushM=new T.MeshLambertMaterial({color:0x141a10});
const waterM=new T.MeshStandardMaterial({color:0x0a1218,roughness:.08,metalness:.7,transparent:true,opacity:.88});
const blackM=new T.MeshBasicMaterial({color:0x000000});
const pathBulbM=new T.MeshBasicMaterial({color:0x1c1a16});

// fractal noise -> colour map + normal map, so surfaces catch the lantern light like real stone, bark and dirt
function fbm(size,oct,base){const out=new Float32Array(size*size);let amp=1,tot=0;for(let o=0;o<oct;o++){const n=base<<o;if(n>size)break;const g=new Float32Array(n*n);for(let i=0;i<g.length;i++)g[i]=R();
  for(let y=0;y<size;y++){const fy=y/size*n,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty),y1=(y0+1)%n;for(let x=0;x<size;x++){const fx=x/size*n,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx),x1=(x0+1)%n;
    const a=g[y0*n+x0],b=g[y0*n+x1],c=g[y1*n+x0],d=g[y1*n+x1];out[y*size+x]+=(a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy)*amp;}}tot+=amp;amp*=.55;}
 for(let i=0;i<out.length;i++)out[i]/=tot;return out;}
function fbmSkip(size,oct,base){for(let o=0;o<oct;o++){const n=base<<o;if(n>size)break;for(let i=0;i<n*n;i++)R();}}
function matTex(size,oct,base,colFn,str,rep){const ck=CI_T++,cc=(CACHE&&CACHE.t&&CACHE.t[ck]&&CACHE.t[ck].size===size)?CACHE.t[ck]:null;let h,h2;if(cc){fbmSkip(size,oct,base);fbmSkip(size,3,base);}else{h=fbm(size,oct,base);h2=fbm(size,3,base);}const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),im=x.createImageData(size,size),c2=document.createElement('canvas');c2.width=c2.height=size;const x2=c2.getContext('2d'),nm=x2.createImageData(size,size);
 if(cc){im.data.set(cc.a);nm.data.set(cc.b);}else for(let y=0;y<size;y++)for(let xx=0;xx<size;xx++){const i=y*size+xx,col=colFn(h[i],h2[i]);im.data[i*4]=col[0];im.data[i*4+1]=col[1];im.data[i*4+2]=col[2];im.data[i*4+3]=255;
  const l=h[y*size+(xx+size-1)%size],r=h[y*size+(xx+1)%size],u=h[((y+size-1)%size)*size+xx],d=h[((y+1)%size)*size+xx],nx=(l-r)*str,ny=(d-u)*str,L=Math.hypot(nx,ny,1);nm.data[i*4]=(nx/L*.5+.5)*255;nm.data[i*4+1]=(ny/L*.5+.5)*255;nm.data[i*4+2]=(1/L*.5+.5)*255;nm.data[i*4+3]=255;}
 if(!cc)COUT.t[ck]={size,a:new Uint8Array(im.data),b:new Uint8Array(nm.data)};x.putImageData(im,0,0);x2.putImageData(nm,0,0);const m=new T.CanvasTexture(c),n=new T.CanvasTexture(c2);[m,n].forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(rep,rep);});m.encoding=T.sRGBEncoding;return {map:m,nor:n,canvas:c};}
const TS=matTex(512,7,4,(v,w)=>{const g=46+v*140,m=Math.max(0,(w-.56)*3.2),l=Math.max(0,(v-.62)*4);return [g*(1-m*.5)+l*40,g*(1-m*.28)+m*6+l*34,g*(1-m*.6)+l*6];},10);
(function(){const x=TS.canvas.getContext('2d'),S2=512;x.lineCap='round';
 for(let i=0;i<22;i++){let px=R()*S2,py=R()*S2;x.strokeStyle='rgba(20,18,16,'+rr(.4,.8)+')';x.lineWidth=rr(.6,2);x.beginPath();x.moveTo(px,py);for(let j=0;j<12;j++){px+=rr(-14,14);py+=rr(4,22);x.lineTo(px,py);if(R()<.15){const bx2=px,by=py;x.moveTo(bx2,by);x.lineTo(bx2+rr(-20,20),by+rr(5,20));x.moveTo(px,py);}}x.stroke();}
 for(let i=0;i<70;i++){const cx=R()*S2,cy=R()*S2,r=rr(3,14),c=R()<.6?'rgba(150,150,70,':'rgba(180,120,40,';for(let k=0;k<14;k++){x.fillStyle=c+rr(.15,.45)+')';x.beginPath();x.arc(cx+rr(-r,r),cy+rr(-r,r),rr(1,r*.5),0,7);x.fill();}}
 for(let i=0;i<26;i++){const px=R()*S2,g=x.createLinearGradient(px,0,px,S2);g.addColorStop(0,'rgba(10,10,8,0)');g.addColorStop(.3,'rgba(10,10,8,.22)');g.addColorStop(1,'rgba(10,10,8,0)');x.fillStyle=g;x.fillRect(px,R()*S2*.4,rr(3,12),S2);}
 TS.map.needsUpdate=true;})();
const TG=matTex(1024,7,8,(v,w)=>{const t=Math.min(1,Math.max(0,(w-.44)*5)),a=28+v*74,mud=Math.max(0,(.36-w)*4);return [a*(.9-t*.2)*(1-mud*.3),a*(.84-t*.1)*(1-mud*.35),a*(.7-t*.16)*(1-mud*.4)];},7,46);
(function(){const x=TG.canvas.getContext('2d'),S2=1024;
 for(let i=0;i<5000;i++){const px=R()*S2,py=R()*S2,r=rr(.6,2.6),g=rr(60,150);x.fillStyle='rgba('+g+','+(g*.95|0)+','+(g*.85|0)+','+rr(.4,.9)+')';x.beginPath();x.ellipse(px,py,r,r*rr(.6,1),R()*3,0,7);x.fill();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(px+r*.5,py+r*.6,r,r*.6,0,0,7);x.fill();}
 const lc=['#5a3a18','#6b4a20','#3e2a12','#7a5222','#4a3214'];for(let i=0;i<2600;i++){x.save();x.translate(R()*S2,R()*S2);x.rotate(R()*7);x.fillStyle=lc[(R()*lc.length)|0];x.globalAlpha=rr(.35,.8);x.beginPath();x.ellipse(0,0,rr(2,5),rr(1,2.4),0,0,7);x.fill();x.restore();}
 for(let i=0;i<4000;i++){const px=R()*S2,py=R()*S2;x.strokeStyle=R()<.5?'rgba(70,90,40,.55)':'rgba(40,52,24,.6)';x.lineWidth=rr(.6,1.4);x.beginPath();x.moveTo(px,py);x.lineTo(px+rr(-3,3),py-rr(3,9));x.stroke();}
 x.globalAlpha=1;TG.map.needsUpdate=true;})();
const TB=(function(){const c=document.createElement('canvas'),S2=256;c.width=c.height=S2;const x=c.getContext('2d');x.fillStyle='#2a221a';x.fillRect(0,0,S2,S2);
 for(let i=0;i<70;i++){let px=R()*S2;const w=rr(2,7),dark=R()<.6;x.strokeStyle=dark?'rgba(8,6,4,.85)':'rgba(70,58,44,.6)';x.lineWidth=w;x.beginPath();x.moveTo(px,-10);for(let y=0;y<S2+20;y+=12){px+=rr(-3,3);x.lineTo(px,y);}x.stroke();}
 for(let i=0;i<1400;i++){x.fillStyle=R()<.5?'rgba(0,0,0,.4)':'rgba(90,80,64,.35)';x.fillRect(R()*S2,R()*S2,rr(1,3),rr(2,9));}
 for(let i=0;i<30;i++){const cx=R()*S2,cy=R()*S2;for(let k=0;k<10;k++){x.fillStyle='rgba(110,120,70,'+rr(.2,.5)+')';x.beginPath();x.arc(cx+rr(-8,8),cy+rr(-8,8),rr(1,4),0,7);x.fill();}}
 const m=new T.CanvasTexture(c);m.wrapS=m.wrapT=T.RepeatWrapping;m.encoding=T.sRGBEncoding;const id=x.getImageData(0,0,S2,S2).data,c2=document.createElement('canvas');c2.width=c2.height=S2;const x2=c2.getContext('2d'),nm=x2.createImageData(S2,S2);
 const L=(i,j)=>id[(((j+S2)%S2)*S2+((i+S2)%S2))*4]/255;for(let j=0;j<S2;j++)for(let i=0;i<S2;i++){const nx=(L(i-1,j)-L(i+1,j))*7,ny=(L(i,j+1)-L(i,j-1))*7,l=Math.hypot(nx,ny,1),k=(j*S2+i)*4;nm.data[k]=(nx/l*.5+.5)*255;nm.data[k+1]=(ny/l*.5+.5)*255;nm.data[k+2]=(1/l*.5+.5)*255;nm.data[k+3]=255;}
 x2.putImageData(nm,0,0);const n=new T.CanvasTexture(c2);n.wrapS=n.wrapT=T.RepeatWrapping;return {map:m,nor:n,canvas:c};})();
const TR=matTex(256,6,6,(v,w)=>{const r=Math.max(0,Math.min(1,(w-.42)*3));const a=40+v*60;return [a*(1-r)+(110+v*70)*r,a*.85*(1-r)+(48+v*30)*r,a*.7*(1-r)+(18+v*10)*r];},8);
const TP=matTex(256,6,6,(v,w)=>{const ch=w>.6?1:0,a=30+v*40;return ch?[90+v*40,46+v*20,20]:[a*.7,a*1.05,a*.75];},6);
const TW=(function(){const c=document.createElement('canvas'),S2=256;c.width=c.height=S2;const x=c.getContext('2d');const pw=S2/5;
 for(let p=0;p<5;p++){const b=rr(40,62);x.fillStyle='rgb('+(b+12|0)+','+(b|0)+','+(b*.72|0)+')';x.fillRect(p*pw,0,pw,S2);
  for(let i=0;i<46;i++){let py=R()*S2;x.strokeStyle='rgba('+(R()<.5?'20,14,8,':'95,78,55,')+rr(.2,.55)+')';x.lineWidth=rr(.5,1.6);x.beginPath();const x0=p*pw+R()*pw;x.moveTo(x0,0);for(let y=0;y<=S2;y+=8)x.lineTo(x0+Math.sin(y*.05+i)*rr(1,3),y);x.stroke();}
  if(R()<.6){const ky=R()*S2,kx=p*pw+pw/2+rr(-6,6);for(let r=9;r>1;r-=1.5){x.strokeStyle='rgba(25,16,8,.5)';x.beginPath();x.ellipse(kx,ky,r*.7,r*1.6,0,0,7);x.stroke();}}
  x.fillStyle='rgba(8,5,2,.85)';x.fillRect(p*pw,0,2,S2);}
 for(let i=0;i<20;i++){const px=R()*S2,py=R()*S2;x.fillStyle='rgba(20,30,10,.25)';x.beginPath();x.arc(px,py,rr(6,20),0,7);x.fill();}
 const m=new T.CanvasTexture(c);m.wrapS=m.wrapT=T.RepeatWrapping;m.encoding=T.sRGBEncoding;return m;})();
// ===================== REAL SURFACES =====================
// Woven cloth, wood grain, scratched metal, pores, cracks and dirt on every model, laid on from three sides so it never stretches.
const SDET={on:{value:0},k:0};
(function(){const L=new T.TextureLoader();['cloth','metal','pore','wood','dirt'].forEach(n=>{const u=SDET[n]={value:null};L.load('models/s_'+n+'.jpg',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;u.value=t;t.needsUpdate=true;if(++SDET.k>4&&!SDET.low)SDET.on.value=1;});});})();
//            picture     size  bump  rough  dirt  cracks  colour
const SKIND={cloth:['cloth',9,.0010,.12,.55,0,.55],burlap:['cloth',4.2,.0028,.1,.7,0,.8],rubber:['pore',9,.0003,.25,.5,0,.1],glass:['pore',2,.0004,.5,.6,0,.1],leather:['pore',5,.0011,.5,.6,.35,.3],metal:['metal',2.6,.0010,.5,.6,0,.3],wood:['wood',2.2,.0020,.45,.45,.12,.6],plain:['pore',3.2,.0013,.3,.6,.5,.3],bone:['pore',5,.0011,.3,.75,.75,.4],skin:['pore',7,.0007,.3,.3,0,.25],wax:['pore',4,.0008,.2,.35,.1,.15],paper:['pore',2.4,.0010,.2,.75,.3,.25],stone:['pore',1.6,.0050,.3,.7,.6,.5]};
function surf(m,kind,o){if(!m||m.userData.sf||!(renderer&&renderer.capabilities.isWebGL2))return m;const k=SKIND[kind]||SKIND.plain;o=o||{};const U={sfT:SDET[k[0]],sfD:SDET.dirt,sfOn:SDET.on,sfP:{value:new T.Vector4(o.s||k[1],(o.h||1)*k[2],k[3],o.g===undefined?k[4]:o.g)},sfC:{value:new T.Vector2(o.c===undefined?k[5]:o.c,k[6])}},had=Object.prototype.hasOwnProperty.call(m,'onBeforeCompile'),old=m.onBeforeCompile;m.userData.sf=kind;
 m.onBeforeCompile=function(s,rn){if(had)old.call(m,s,rn);Object.assign(s.uniforms,U);
  s.vertexShader='varying vec3 vSp;varying vec3 vSn;varying float vSu;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vSp=position;vSn=normal;vSu=normal.y;\n#ifdef USE_INSTANCING\n vSp=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))*position+instanceMatrix[3].xyz;vSu=(instanceMatrix*vec4(normal,0.)).y;\n#endif');
  s.fragmentShader='varying vec3 vSp;varying vec3 vSn;varying float vSu;uniform sampler2D sfT;uniform sampler2D sfD;uniform vec4 sfP;uniform vec2 sfC;uniform float sfOn;float sfH=.5;float sfG=.5;float sfK=1.;vec3 sfN=vec3(0.);\nvoid sfGet(){vec3 w=pow(abs(normalize(vSn)),vec3(6.));w/=w.x+w.y+w.z;vec3 q=vSp*sfP.x,a=texture2D(sfT,q.zy).rgb,b=texture2D(sfT,q.xz).rgb,c=texture2D(sfT,q.xy).rgb;sfH=w.x*a.b+w.y*b.b+w.z*c.b;a.rg-=.5;b.rg-=.5;c.rg-=.5;sfN=w.x*vec3(0.,a.g,a.r)+w.y*vec3(b.r,0.,b.g)+w.z*vec3(c.r,c.g,0.);vec3 g=vSp*.62;vec3 d=vec3(texture2D(sfD,g.zy).r,texture2D(sfD,g.xz).r,texture2D(sfD,g.xy).r);sfG=dot(w,d);if(sfC.x>.01){vec3 e=vSp*sfP.x*.55;sfK=mix(1.,dot(w,vec3(texture2D(sfD,e.zy).g,texture2D(sfD,e.xz).g,texture2D(sfD,e.xy).g)),sfC.x);}}\n'+s.fragmentShader
   .replace('#include <color_fragment>','#include <color_fragment>\n if(sfOn>.5){sfGet();diffuseColor.rgb*=mix(1.,.55+.9*sfH,sfC.y)*mix(1.,smoothstep(.12,.62,sfG)*.72+.3,sfP.w)*(.35+.65*sfK);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.12,1.04,.92)+.012,smoothstep(.55,1.,vSu)*.3);}')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n if(sfOn>.5)roughnessFactor=clamp(roughnessFactor+(.5-sfH)*sfP.z+(.5-sfG)*sfP.z*.9,.08,1.);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n if(sfOn>.5){vec3 sp=-vViewPosition;float fd=(1.-smoothstep(5.,12.,length(sp)))*sfP.y*sfP.x*320.;if(fd>0.){vec3 sx=dFdx(sp),sy=dFdy(sp),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*fd*(dot(sfN,dFdx(vSp))*r1+dot(sfN,dFdy(vSp))*r2));}}');};
 m.userData.sfo=o;m.customProgramCacheKey=()=>'sf'+(had?old.toString().length:0);m.needsUpdate=true;return m;}
(function(){const c0=T.MeshStandardMaterial.prototype.clone;T.MeshStandardMaterial.prototype.clone=function(){const m=c0.call(this),k=this.userData.sf;if(k){delete m.userData.sf;surf(m,k,this.userData.sfo);}return m;};})();
woodM.map=TW;woodM.color.setHex(0xb0a090);woodM.needsUpdate=true;
rustM.map=TR.map;rustM.normalMap=TR.nor;rustM.color.setHex(0xffffff);rustM.needsUpdate=true;
genM.map=TP.map;genM.normalMap=TP.nor;genM.color.setHex(0xffffff);genM.needsUpdate=true;
const TK=matTex(128,5,8,()=>[128,128,128],5,3);
[stoneM,darkStoneM].forEach(m=>{m.map=TS.map;m.bumpMap=null;m.normalMap=TS.nor;m.normalScale.set(1.4,1.4);});stoneM.color.setHex(0xb4b4ae);darkStoneM.color.setHex(0x74767c);
barkM.map=TB.map;barkM.bumpMap=null;barkM.normalMap=TB.nor;barkM.normalScale.set(1.6,1.6);barkM.color.setHex(0xc0b0a0);

/* ---------- helpers ---------- */
const LK={x:100,z:5,r:30,ir:7};function inDeep(x,z,m){const d=Math.hypot(x-LK.x,z-LK.z);return d>LK.ir+1.2-m&&d<LK.r-1.2+m;}
let MUF=null,VERB=null,distN=null,SURF='grass',ENV='out';
let AMB=null;function mkVerb(cp){const sr=actx.sampleRate;master.disconnect();MUF=actx.createBiquadFilter();MUF.type='lowpass';MUF.frequency.value=20000;MUF.Q.value=.5;master.connect(MUF);MUF.connect(cp);
 const ir=(len,decay,dens,bright)=>{const b=actx.createBuffer(2,Math.floor(sr*len),sr);for(let c=0;c<2;c++){const a=b.getChannelData(c);let lp=0;for(let i=0;i<a.length;i++){const t=i/a.length;let v=(Math.random()<dens?Math.random()*2-1:0)*Math.pow(1-t,decay);lp+=(v-lp)*bright;a[i]=lp*(i<sr*.004?0:1);}}return b;};
 VERB=null;if(!SND.lite){const cv=actx.createConvolver();cv.buffer=ir(1,2.4,.9,.45);const o=actx.createGain();o.gain.value=1;cv.connect(o);o.connect(cp);const s=actx.createGain();s.gain.value=.2;MUF.connect(s);s.connect(cv);VERB={cv,s};}
 distN=actx.createWaveShaper();const cu=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;cu[i]=Math.tanh(x*7)*.6;}distN.curve=cu;const dg=actx.createGain();dg.gain.value=.5;distN.connect(dg);dg.connect(wet);}
let grassSh=null,GRASS=null;const circles=[],boxes=[],spots=[],avoid=[],acts=[],tombs=[];
const MVC=[];// round obstacles that move with the rooms
let cIdx=null,cN=0,cMax=0;function cCells(){if(!cIdx)cIdx=new Map();if(cN===circles.length)return cIdx;for(let q=cN;q<circles.length;q++){const c=circles[q];cMax=Math.max(cMax,c.r);const i0=Math.floor((c.x-c.r)/8),i1=Math.floor((c.x+c.r)/8),j0=Math.floor((c.z-c.r)/8),j1=Math.floor((c.z+c.r)/8);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=(i+500)*1000+(j+500);let a=cIdx.get(k);if(!a){a=[];cIdx.set(k,a);}a.push(c);}}cN=circles.length;return cIdx;}
function nearC(x,z,r,f){const G=cCells(),i0=Math.floor((x-r)/8),i1=Math.floor((x+r)/8),j0=Math.floor((z-r)/8),j1=Math.floor((z+r)/8);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const a=G.get((i+500)*1000+(j+500));if(a)for(const c of a)if(!c.mv&&f(c))return true;}for(const c of MVC)if(Math.abs(c.x-x)<c.r+r&&Math.abs(c.z-z)<c.r+r&&f(c))return true;return false;}
function resolve(p,rad){
 {const dx=p.x-LK.x,dz=p.z-LK.z,d=Math.hypot(dx,dz),a=LK.ir+1.2+rad,b=LK.r-1.2-rad;if(d>a&&d<b){const t=(d-a<b-d)?a:b;p.x=LK.x+dx/d*t;p.z=LK.z+dz/d*t;}}
 nearC(p.x,p.z,rad+.01,c=>{const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),m=c.r+rad;if(d<m){if(d<1e-4){p.x+=m;return false;}p.x=c.x+dx/d*m;p.z=c.z+dz/d*m;}return false;});
 for(const b of boxes){if(b.off)continue;if(p.x>b.x0-rad&&p.x<b.x1+rad&&p.z>b.z0-rad&&p.z<b.z1+rad){const l=p.x-(b.x0-rad),r=(b.x1+rad)-p.x,n=p.z-(b.z0-rad),f=(b.z1+rad)-p.z,mn=Math.min(l,r,n,f);
  if(mn===l)p.x=b.x0-rad;else if(mn===r)p.x=b.x1+rad;else if(mn===n)p.z=b.z0-rad;else p.z=b.z1+rad;}}
}
const smn=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
function blocked(x,z,pad){pad=pad||0;if(inDeep(x,z,pad))return true;for(const b of boxes){if(b.off)continue;if(x>b.x0-pad&&x<b.x1+pad&&z>b.z0-pad&&z<b.z1+pad)return true;}if(nearC(x,z,Math.max(0,pad)+.01,c=>{const m=c.r+pad;return (x-c.x)*(x-c.x)+(z-c.z)*(z-c.z)<m*m;}))return true;return false;}
const UP=new T.Vector3(0,1,0),V=(x,y,z)=>new T.Vector3(x,y,z);
// weathering: push every vertex by smooth noise so nothing is a perfect box or ball
function org(g,amp,seed,f){seed=seed||0;f=f||1.5;const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*f,y=p.getY(i)*f,z=p.getZ(i)*f;
 const a=Math.sin(x*3.3+y*2.1+seed)+Math.sin(z*2.7-y*1.3+seed*1.7)+.5*Math.sin(x*7.7+z*6.1),b=Math.sin(y*3.1+z*2.3+seed*2.1)+Math.sin(x*2.9+z*1.1)+.5*Math.sin(y*8.3+x*5.9),c=Math.sin(z*3.7+x*1.9+seed*.7)+Math.sin(y*2.1-x*2.7)+.5*Math.sin(z*7.1+y*6.7);
 p.setXYZ(i,p.getX(i)+a*amp*.4,p.getY(i)+b*amp*.4,p.getZ(i)+c*amp*.4);}g.computeVertexNormals();return g;}
function limb(a,b,r0,r1,mat,seg){const d=new T.Vector3().subVectors(b,a),len=d.length();const m=new T.Mesh(new T.CylinderGeometry(r1,r0,len,seg||6),mat);
 m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(UP,d.normalize());return m;}
function bx(w,h,d,x,y,z,mat){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);return m;}
function wbx(w,h,d,x,y,z,mat,amp){const sg=v=>Math.max(1,Math.min(8,Math.ceil(v/.9)));const m=new T.Mesh(org(new T.BoxGeometry(w,h,d,sg(w),sg(h),sg(d)),(amp||.06)*.45,x+z,1.2),mat);m.position.set(x,y,z);return m;}
function cyl(r0,r1,h,x,y,z,mat,seg){const m=new T.Mesh(new T.CylinderGeometry(r0,r1,h,seg||10),mat);m.position.set(x,y,z);return m;}
function glow(x,y,z,col,size,op){const s=new T.Sprite(new T.SpriteMaterial({map:mistT,color:col,transparent:true,opacity:op||.5,depthWrite:false}));s.scale.set(size,size,1);s.position.set(x,y,z);scene.add(s);return s;}
const S=new T.Group();
function bake(){S.updateMatrixWorld(true);const by=new Map();S.traverse(o=>{if(!o.isMesh)return;let a=by.get(o.material);if(!a){a=[];by.set(o.material,a);}a.push(o);});
 by.forEach((arr,mat)=>{let n=0;const gs=arr.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);n+=g.attributes.position.count;return g;});
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let k=0;
  gs.forEach(g=>{pos.set(g.attributes.position.array,k*3);nor.set(g.attributes.normal.array,k*3);uv.set(g.attributes.uv.array,k*2);k+=g.attributes.position.count;g.dispose();});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(pos,3));G.setAttribute('normal',new T.BufferAttribute(nor,3));G.setAttribute('uv',new T.BufferAttribute(uv,2));
  const m=new T.Mesh(G,mat);m.castShadow=!!mat.isMeshStandardMaterial||!!mat.isMeshLambertMaterial;m.receiveShadow=true;scene.add(m);});}
function clear(x,z,pad){for(const b of boxes)if(x>b.x0-pad&&x<b.x1+pad&&z>b.z0-pad&&z<b.z1+pad)return false;if(nearC(x,z,Math.max(0,pad)+.01,c=>Math.hypot(x-c.x,z-c.z)<c.r+pad))return false;for(const a of avoid)if(Math.hypot(x-a.x,z-a.z)<a.r)return false;for(const k of spots)if(Math.hypot(x-k[0],z-k[1])<pad+.6)return false;return true;}

/* ---------- ground / sky ---------- */
const skyG=new T.Group();scene.add(skyG);
tmk('textures');const ground=(function(){const g=new T.PlaneGeometry(2*H+40,2*H+40,140,140);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),n=fbm(128,3,16);
 for(let i=0;i<p.count;i++){const u=((p.getX(i)+H+20)/(2*H+40)*127)|0,v=((p.getZ(i)+H+20)/(2*H+40)*127)|0,k=.5+n[v*128+u]*1;col[i*3]=k*1.05;col[i*3+1]=k;col[i*3+2]=k*.88;}
 g.setAttribute('color',new T.BufferAttribute(col,3));const m=new T.Mesh(g,new T.MeshStandardMaterial({map:TG.map,normalMap:TG.nor,roughness:1,vertexColors:true}));m.receiveShadow=true;scene.add(m);return m;})();
const pathT=tex(256,(x,s)=>{x.fillStyle='#3a3630';x.fillRect(0,0,s,s);speck(x,s,6000,['#57524a','#2a2622','#6a655c','#1d1a17'],.8,3.4);},0);pathT.repeat.set(1.5,62*H/46);
const path=new T.Mesh(new T.PlaneGeometry(3,2*H+12),new T.MeshStandardMaterial({map:pathT,bumpMap:pathT,bumpScale:.05,roughness:1}));path.rotation.x=-Math.PI/2;path.position.set(0,.012,-6);path.receiveShadow=true;scene.add(path);
(function(){const n=600,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=R()*6.283,e=rr(.08,1.5),r=450;pos[i*3]=Math.cos(a)*Math.cos(e)*r;pos[i*3+1]=Math.sin(e)*r;pos[i*3+2]=Math.sin(a)*Math.cos(e)*r;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));skyG.add(new T.Points(g,new T.PointsMaterial({color:0xaab4d0,size:1.3,sizeAttenuation:false,fog:false,transparent:true,opacity:.09})));
 const mo=new T.Mesh(new T.SphereGeometry(13,24,24),new T.MeshBasicMaterial({color:0x5a5f68,fog:false}));mo.position.set(-130,150,-250);skyG.add(mo);
 const halo=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0x8fa0c8,fog:false,transparent:true,opacity:.2,depthWrite:false}));halo.scale.set(70,70,1);halo.position.copy(mo.position);skyG.add(halo);})();

(function(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#010205');g.addColorStop(.42,'#060a13');g.addColorStop(.5,'#0b101a');g.addColorStop(1,'#0b101a');x.fillStyle=g;x.fillRect(0,0,1024,512);
 const n=fbm(256,5,4),im=x.getImageData(0,0,1024,256);for(let y=0;y<256;y++)for(let xx=0;xx<1024;xx++){const v=n[y*256+((xx>>2)&255)],a=Math.max(0,v-.48)*2.6*(y/256),i=(y*1024+xx)*4;im.data[i]+=a*44;im.data[i+1]+=a*52;im.data[i+2]+=a*74;}x.putImageData(im,0,0);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const d=new T.Mesh(new T.SphereGeometry(520,24,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));d.renderOrder=-1;skyG.add(d);
 const tt=tex(256,(x,s)=>{x.clearRect(0,0,s,s);x.strokeStyle='#000';x.lineCap='round';function br(px,py,a,len,w,dp){const ex=px+Math.cos(a)*len,ey=py+Math.sin(a)*len;x.lineWidth=w;x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke();if(dp<=0)return;const k=2+(R()*2|0);for(let i=0;i<k;i++)br(ex,ey,a+rr(-.7,.7),len*rr(.6,.8),w*.62,dp-1);}
  for(let i=0;i<3;i++)br(s*(.2+i*.3)+rr(-10,10),s,-1.57+rr(-.15,.15),s*rr(.22,.3),rr(7,11),5);},0);
 const pg=new T.PlaneGeometry(1,1);pg.translate(0,.5,0);const N=360,im2=new T.InstancedMesh(pg,new T.MeshBasicMaterial({map:tt,color:0x020304,alphaTest:.3,side:T.DoubleSide}),N),o=new T.Object3D();
 for(let i=0;i<N;i++){const side=i%4,q=rr(-H-12,H+12),dd=H+rr(4,14);if(side===0)o.position.set(q,0,dd);else if(side===1)o.position.set(q,0,-dd);else if(side===2)o.position.set(dd,0,q);else o.position.set(-dd,0,q);o.rotation.y=side<2?0:Math.PI/2;const sc2=rr(11,19);o.scale.set(sc2,sc2,1);o.updateMatrix();im2.setMatrixAt(i,o.matrix);}scene.add(im2);})();

/* ---------- fence + gate ---------- */
(function(){const bars=[];for(let t=-H;t<=H;t+=.62){bars.push([t,H],[-H,t],[H,t]);if(Math.abs(t)>2.3)bars.push([t,-H]);}
 const g=new T.CylinderGeometry(.025,.025,2.3,5);g.translate(0,1.15,0);const im=new T.InstancedMesh(g,ironM,bars.length);const o=new T.Object3D();
 bars.forEach((b,i)=>{o.position.set(b[0],0,b[1]);o.rotation.set(rr(-.03,.03),0,rr(-.03,.03));o.updateMatrix();im.setMatrixAt(i,o.matrix);});scene.add(im);
 const tip=new T.ConeGeometry(.05,.22,5);tip.translate(0,2.4,0);const im2=new T.InstancedMesh(tip,ironM,bars.length);bars.forEach((b,i)=>{o.position.set(b[0],0,b[1]);o.rotation.set(0,0,0);o.updateMatrix();im2.setMatrixAt(i,o.matrix);});scene.add(im2);
 const rail=(x,z,w,d)=>{[.35,1.9].forEach(y=>S.add(bx(w,.06,d,x,y,z,ironM)));};const L=2*H,hw=(H-2.45)/2+1.2;
 rail(0,H,L,.05);rail(-H,0,.05,L);rail(H,0,.05,L);rail(-(H+2.45)/2,-H,H-2.45,.05);rail((H+2.45)/2,-H,H-2.45,.05);
 [-2.45,2.45].forEach(x=>{S.add(wbx(.85,3.4,.85,x,1.7,-H,darkStoneM,.05));const c=new T.Mesh(new T.ConeGeometry(.7,.6,4),darkStoneM);c.rotation.y=Math.PI/4;c.position.set(x,3.7,-H);S.add(c);circles.push({x:x,z:-H,r:.62});});
 S.add(cyl(.07,.1,4.6,3.6,2.3,-H-4,ironM,8));
 const bulb=new T.Mesh(new T.SphereGeometry(.28,12,12),new T.MeshBasicMaterial({color:0xffd9a0,fog:false}));bulb.position.set(3.6,4.7,-H-4);scene.add(bulb);
 const gl=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xffb870,fog:false,transparent:true,opacity:.35,depthWrite:false}));gl.scale.set(2.6,2.6,1);gl.position.copy(bulb.position);scene.add(gl);
 const pl=new T.PointLight(0xffb060,1.3,22,1.5);pl.position.set(3.2,4.4,-H-3.5);pl.visible=false;scene.add(pl);
})();
const gateL=new T.Group(),gateR=new T.Group();
[[gateL,-2.05,1],[gateR,2.05,-1]].forEach(a=>{const g=a[0],s=a[2];g.position.set(a[1],0,-H);
 for(let i=0;i<=8;i++)g.add(cyl(.03,.03,2.6+Math.sin(i/8*1.57)*.5,s*i*.25,1.3+Math.sin(i/8*1.57)*.25,0,ironM,6));
 [.3,1.5,2.4].forEach(y=>g.add(bx(2,.07,.05,s*1,y,0,ironM)));scene.add(g);});

/* ---------- buildings & landmarks ---------- */
const CRYPTS=[[-30,-22],[30,-26],[-31,15],[28,10],[12,-36]],OGR=[[-13,-34],[15,31],[-39,-4],[34,-15]],CH={x:37,z:37},SH={x:-40,z:38},WELL={x:12,z:-12},SCR={x:21,z:-34};
const BLD=[],DOORS=[];function setDoor(d,o){if(o&&!d.open)try{if(mode==='play'&&Math.hypot(d.x-P.x,d.z-P.z)<2.6&&!houseGrab(d)&&!doorTry(d))dirDid('door');}catch(e){}d.open=o;d.b.off=o;d.bash=0;}
function room(cx,cz,w,d,h,side,dw,mat,amp){const t=.3,hx=w/2,hz=d/2,g=new T.Group();g.position.set(cx,0,cz);
 const wall=(x0,x1,z0,z1,y0,y1,col)=>{g.add(wbx(x1-x0,y1-y0,z1-z0,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,mat,amp));if(col!==false)boxes.push({x0:cx+x0,x1:cx+x1,z0:cz+z0,z1:cz+z1});};
 const sides={n:[-hx,hx,-hz,-hz+t],s:[-hx,hx,hz-t,hz],w:[-hx,-hx+t,-hz,hz],e:[hx-t,hx,-hz,hz]};
 for(const k in sides){const a=sides[k];if(k!==side){wall(a[0],a[1],a[2],a[3],0,h);continue;}
  if(k==='n'||k==='s'){wall(-hx,-dw/2,a[2],a[3],0,h);wall(dw/2,hx,a[2],a[3],0,h);wall(-dw/2,dw/2,a[2],a[3],2.3,h,false);}
  else{wall(a[0],a[1],-hz,-dw/2,0,h);wall(a[0],a[1],dw/2,hz,0,h);wall(a[0],a[1],-dw/2,dw/2,2.3,h,false);}}
 g.add(bx(w-.1,.06,d-.1,0,.03,0,darkStoneM));g.add(bx(w-.2,.1,d-.2,0,h-.05,0,darkStoneM));
 const o={n:[0,-hz-1.3,0,-hz+1.3],s:[0,hz+1.3,0,hz-1.3],w:[-hx-1.3,0,-hx+1.3,0],e:[hx+1.3,0,hx-1.3,0]}[side];
 {const D0={open:false,bash:0,t:0};let px,pz;
  if(side==='n'||side==='s'){const zz=side==='s'?hz-.15:-hz+.15;D0.x=cx;D0.z=cz+zz;D0.b={x0:cx-dw/2,x1:cx+dw/2,z0:cz+zz-.15,z1:cz+zz+.15};px=cx-dw/2;pz=cz+zz;D0.ry0=0;D0.delta=side==='s'?-1.5:1.5;}
  else{const xx=side==='e'?hx-.15:-hx+.15;D0.x=cx+xx;D0.z=cz;D0.b={x0:cx+xx-.15,x1:cx+xx+.15,z0:cz-dw/2,z1:cz+dw/2};px=cx+xx;pz=cz-dw/2;D0.ry0=-Math.PI/2;D0.delta=side==='e'?1.5:-1.5;}
  const piv=new T.Group();piv.position.set(px,0,pz);piv.rotation.y=D0.ry0;const leaf=new T.Mesh(new T.BoxGeometry(dw-.06,2.25,.09),woodM);leaf.position.set(dw/2,1.13,0);leaf.castShadow=true;piv.add(leaf);
  [.5,1.8].forEach(y=>{const bd=new T.Mesh(new T.BoxGeometry(dw-.1,.07,.12),ironM);bd.position.set(dw/2,y,0);piv.add(bd);});const kn=new T.Mesh(new T.SphereGeometry(.045,8,6),ironM);kn.position.set(dw-.2,1.05,.09);piv.add(kn);const bar=new T.Mesh(new T.BoxGeometry(dw+.5,.16,.07),woodM);bar.position.set(dw/2,1.15,-.1*Math.sign(D0.delta));bar.visible=false;piv.add(bar);D0.bar=bar;scene.add(piv);D0.piv=piv;
  D0.b.door=true;boxes.push(D0.b);DOORS.push(D0);acts.push({x:D0.x,z:D0.z,r:1.7,hold:0,label:()=>D0.open?(inv.plank>0?'Close and BAR the door (uses a plank)':'Close the door'):(D0.barred?'Unbar and open the door':'Open the door (it creaks)'),can:()=>true,done(){const was=D0.open;setDoor(D0,!D0.open);if(was&&inv.plank>0){inv.plank--;D0.barred=true;sfx.clunk();hud();msg('You drop the plank across the door. That will hold it for a while.',3);}else D0.barred=false;D0.bar.visible=!!D0.barred;sfx.door();noiseLvl=.5;hear(D0,13);}});}
 BLD.push({x0:cx-hx,x1:cx+hx,z0:cz-hz,z1:cz+hz,out:{x:cx+o[0],z:cz+o[1]},inn:{x:cx+o[2],z:cz+o[3]}});
 avoid.push({x:cx,z:cz,r:Math.hypot(hx,hz)+1.6});S.add(g);return g;}
function route(p,t){for(const b of BLD){const ti=t.x>b.x0&&t.x<b.x1&&t.z>b.z0&&t.z<b.z1,mi=p.x>b.x0&&p.x<b.x1&&p.z>b.z0&&p.z<b.z1;
 if(ti&&!mi)return Math.hypot(p.x-b.out.x,p.z-b.out.z)<.9?b.inn:b.out;if(mi&&!ti)return Math.hypot(p.x-b.inn.x,p.z-b.inn.z)<.9?b.out:b.inn;}return t;}
CRYPTS.forEach((c,i)=>{const g=room(c[0],c[1],4,5,3,'s',1.6,darkStoneM,.07);
 const r=new T.Mesh(org(new T.ConeGeometry(3.7,1.7,4,3),.08,i,1),darkStoneM);r.rotation.y=Math.PI/4;r.scale.z=1.25;r.position.y=3.85;g.add(r);
 [-1.2,1.2].forEach(x=>{const cm=new T.Mesh(org(new T.CylinderGeometry(.18,.21,3,10,5),.03,x,2),stoneM);cm.position.set(x,1.5,2.75);g.add(cm);});g.add(wbx(3.4,.16,1.1,0,.06,3,stoneM,.04));
 g.add(bx(.12,.9,.12,0,5,0,stoneM));g.add(bx(.5,.12,.12,0,5.15,0,stoneM));
 g.add(wbx(.95,.7,2.1,-.75,.35,-.9,stoneM,.04));g.add(wbx(1.05,.12,2.2,-.75,.76,-.9,darkStoneM,.03));boxes.push({x0:c[0]-1.25,x1:c[0]-.25,z0:c[1]-2,z1:c[1]+.2});
 const cf=bx(.7,1.9,.28,i%2?2.6:-2.6,.92,1,woodM);cf.rotation.z=i%2?-.22:.22;g.add(cf);
 spots.push([c[0]+.9,c[1]+.3]);g.add(bx(.9,.07,.9,1.15,.07,-1.7,woodM));g.add(bx(.95,.03,.1,1.15,.11,-1.9,ironM));g.add(bx(.95,.03,.1,1.15,.11,-1.5,ironM));});
[[0,3],[1,2]].forEach(p=>p.forEach((ci,k)=>{const c=CRYPTS[ci],o=CRYPTS[p[1-k]];acts.push({x:c[0]+1.15,z:c[1]-1.7,r:1.25,hold:1.6,label:()=>'Crawl into the tunnel under the floor',can:()=>true,tick(){},done(){P.x=o[0]+1.15;P.z=o[1]-.7;P.sneak=true;$('bSneak').classList.add('on');sfx.fall();flashT=0;$('intro').style.display='none';msg('You crawl through the wet dark and come up under another crypt.',4);}});}));
let statueMesh=null;
(function(){S.add(wbx(1.6,1.2,1.6,0,.6,0,darkStoneM,.05));
 const g=sdfMesh((x,y,z)=>{const ax=Math.abs(x);let d=cap(x,y,z,0,1.2,0,0,3.15,0,.6,.24);d=smn(d,ell(x,y,z,0,3.02,0,.42,.2,.27),.12);d=smn(d,ell(x,y,z,0,3.5,.02,.29,.33,.3),.08);d=Math.max(d,-ell(x,y,z,0,3.45,.24,.17,.21,.16));d=smn(d,ell(x,y,z,0,3.42,.1,.13,.16,.1),.03);
  d=smn(d,cap(ax,y,z*2.6,.3,3.15,-.7,1.05,2.1,-.95,.34,.07),.08);d=smn(d,cap(ax,y,z,.32,2.9,.12,.05,2.5,.36,.1,.08),.06);
  if(y<2.9)d+=Math.sin(Math.atan2(z,x)*14)*.014*Math.min(1,2.9-y);return d+(Math.sin(x*23)+Math.sin(y*19)+Math.sin(z*21))*.006;},[-1.45,1.15,-.85],[1.45,3.95,.75],.045);
 statueMesh=new T.Mesh(g,stoneM);statueMesh.castShadow=true;statueMesh.receiveShadow=true;scene.add(statueMesh);circles.push({x:0,z:0,r:1.25});spots.push([0,2.6]);})();
OGR.forEach(p=>{const h=new T.Mesh(new T.PlaneGeometry(1.2,2.3),blackM);h.rotation.x=-Math.PI/2;h.position.set(p[0],.02,p[1]);scene.add(h);
 const m=new T.Mesh(org(new T.SphereGeometry(1,12,8),.2,p[0],1.5),new T.MeshLambertMaterial({map:groundT,color:0x5a4a3a}));m.scale.set(1,.45,1.3);m.position.set(p[0]+1.7,0,p[1]);S.add(m);
 circles.push({x:p[0]+1.7,z:p[1],r:.9});spots.push([p[0]-1.5,p[1]]);});
// chapel
const HATCH={x:CH.x+2.3,z:CH.z};
(function(){const g=room(CH.x,CH.z,8,8,5,'w',1.8,darkStoneM,.09);
 const r=new T.Mesh(org(new T.ConeGeometry(6.3,3,4,4),.1,3,1),darkStoneM);r.rotation.y=Math.PI/4;r.position.y=6.5;g.add(r);
 g.add(wbx(2.4,9,2.4,5.2,4.5,-2.8,stoneM,.07));boxes.push({x0:CH.x+4,x1:CH.x+6.4,z0:CH.z-4,z1:CH.z-1.6});const st=new T.Mesh(new T.ConeGeometry(1.9,4,4),darkStoneM);st.rotation.y=Math.PI/4;st.position.set(5.2,11,-2.8);g.add(st);
 g.add(bx(.1,1.4,.1,5.2,13.6,-2.8,ironM));g.add(bx(.7,.1,.1,5.2,13.9,-2.8,ironM));
 const win=new T.MeshBasicMaterial({color:0x3a0c0c});[-2.8,2.8].forEach(z=>g.add(bx(.36,1.6,.6,-3.86,3.2,z,win)));
 [-2.4,-.9,.6].forEach(x=>[-2.2,2.2].forEach(z=>{g.add(bx(.45,.5,2,x,.25,z,woodM));g.add(bx(.08,.5,2,x+.25,.7,z,woodM));boxes.push({x0:CH.x+x-.25,x1:CH.x+x+.3,z0:CH.z+z-1,z1:CH.z+z+1});}));
 g.add(wbx(1,1,2.2,3.1,.5,-2.3,stoneM,.03));boxes.push({x0:CH.x+2.6,x1:CH.x+3.6,z0:CH.z-3.4,z1:CH.z-1.2});g.add(bx(.12,2,.12,3.5,2.3,0,woodM));g.add(bx(.12,.12,1,3.5,2.8,0,woodM));
 const h=bx(1.5,.2,1.5,2.3,.14,0,woodM);g.add(h);g.add(bx(1.55,.06,.12,2.3,.26,-.4,ironM));g.add(bx(1.55,.06,.12,2.3,.26,.4,ironM));
 spots.push([CH.x+.3,CH.z+2.9]);})();
// shed + safe
const SAFE={x:SH.x-1.7,z:SH.z};
(function(){const g=room(SH.x,SH.z,5,5,2.6,'e',1.6,woodM,.03);const rf=bx(5.8,.15,5.8,0,2.75,0,rustM);rf.rotation.z=.1;g.add(rf);
 g.add(bx(.8,1,.7,-1.7,.5,0,ironM));const d=cyl(.12,.12,.05,-1.29,.6,0,stoneM,12);d.rotation.z=Math.PI/2;g.add(d);circles.push({x:SAFE.x,z:SAFE.z,r:.6});
 g.add(bx(1.6,.08,.6,-.5,.9,-1.9,woodM));g.add(bx(.08,.9,.6,-1.2,.45,-1.9,woodM));g.add(bx(.08,.9,.6,.2,.45,-1.9,woodM));boxes.push({x0:SH.x-1.4,x1:SH.x+.4,z0:SH.z-2.2,z1:SH.z-1.5});
 spots.push([SH.x+1.2,SH.z+1.2]);avoid.push({x:SH.x+5,z:SH.z-1,r:5});S.add(cyl(.5,.5,.9,SH.x+3.6,.45,SH.z+3.6,rustM,12));})();
// Voss's cottage: two rooms, a bed, a table with a candle, a wardrobe to hide in
const COT={x:-33,z:-37};
(function(){const g=room(COT.x,COT.z,7,6,2.8,'e',1.6,woodM,.03);const rf=bx(8,.18,7,0,2.95,0,rustM);rf.rotation.z=.07;g.add(rf);
 g.add(wbx(.2,2.8,3.9,-.4,1.4,-1.05,woodM,.02));boxes.push({x0:COT.x-.5,x1:COT.x-.3,z0:COT.z-3,z1:COT.z+.9});
 g.add(bx(1,.4,2,-2.6,.3,-1.6,woodM));g.add(bx(.95,.14,1.9,-2.6,.56,-1.6,new T.MeshLambertMaterial({map:clothT,color:0x8a7a6a})));boxes.push({x0:COT.x-3.1,x1:COT.x-2.1,z0:COT.z-2.6,z1:COT.z-.6});
 g.add(bx(1.1,2.1,.6,-2.5,1.05,2.4,woodM));g.add(bx(.03,1.9,.02,-2.5,1.05,2.09,blackM));boxes.push({x0:COT.x-3.05,x1:COT.x-1.95,z0:COT.z+2.1,z1:COT.z+2.7});
 g.add(bx(1.2,.07,.8,1.6,.78,-1.8,woodM));[[1.1,-2.1],[2.1,-2.1],[1.1,-1.5],[2.1,-1.5]].forEach(p=>g.add(bx(.07,.78,.07,p[0],.39,p[1],woodM)));boxes.push({x0:COT.x+1,x1:COT.x+2.2,z0:COT.z-2.2,z1:COT.z-1.4});
 g.add(cyl(.03,.035,.14,1.6,.89,-1.8,new T.MeshLambertMaterial({color:0xc9c0a8}),6));glow(COT.x+1.6,1.02,COT.z-1.8,0xffb050,.3,.95);
 g.add(bx(.5,.5,.5,2.8,.25,2.3,woodM));g.add(bx(.45,.9,.06,2.8,.7,2.56,woodM));
 spots.push([COT.x+1.8,COT.z+.6]);spots.push([COT.x-1.7,COT.z+.4]);})();
// ===================== THE HOUSE THAT CHANGES =====================
// One short hallway. You leave by the far door and come in by the near one, and each time something is different.
const HS={on:false,n:0,used:0,t:0,x:H+92,g:null,ev:{},door:null,far:null,near:null,ret:null,chase:0,say:0,seen:{},cd:0};
const HL=HS.x;
const HOUSE=(function(){const g0=(x,z)=>{for(let d=0;d<9;d+=.8)for(const s of [1,-1])if(clear(x,z+s*d,5.6))return {x,z:z+s*d};return null;};return g0(-13,-58)||g0(-14,-68)||g0(13,-62)||g0(-16,-80)||{x:-14,z:-100};})();
(function(){// outside: a tall black house with one lit window
 const g=new T.Group(),x=HOUSE.x,z=HOUSE.z,e=x<0?1:-1,wd=new T.MeshStandardMaterial({map:TW,color:0x3a3834,roughness:.95}),dk=new T.MeshStandardMaterial({map:TW,color:0x1c1a18,roughness:1}),nt=new T.MeshBasicMaterial({color:0x020202});
 g.add(wbx(6,6.6,7.4,0,3.3,0,wd,.03));const r=new T.Mesh(new T.ConeGeometry(5.9,4.2,4,3),dk);r.rotation.y=Math.PI/4;r.position.y=8.6;r.scale.z=1.16;g.add(r);g.add(bx(.8,2.6,.8,-1.2*e,9.4,2,darkStoneM));
 g.add(bx(1.5,.16,3,3.6*e,.08,0,dk));[-1.35,1.35].forEach(q=>g.add(cyl(.07,.09,2.7,4.2*e,1.35,q,dk,6)));g.add(bx(1.7,.12,3.3,3.7*e,2.75,0,dk));
 g.add(bx(.08,2.25,1.15,3.03*e,1.2,0,woodM));g.add(bx(.12,.05,.05,3.1*e,1.15,.42,ironM));
 [[-2.4,1.7],[2.4,1.7],[-2.4,4.7],[0,4.7],[2.4,4.7]].forEach((q,i)=>{g.add(bx(.06,1.5,1,3.02*e,q[1],q[0],nt));g.add(bx(.08,.07,1.1,3.04*e,q[1],q[0],dk));g.add(bx(.08,1.5,.06,3.04*e,q[1],q[0],dk));});
 g.position.set(x,0,z);S.add(g);boxes.push({x0:x-3.1,x1:x+3.1,z0:z-3.8,z1:z+3.8});avoid.push({x,z,r:7});
 const lit=glow(x+3.2*e,4.7,z,0xffa040,1.5,.55);lit.material.fog=false;HS.lit=lit;HS.front={x:x+4*e,z,out:x+5*e,yaw:e>0?-Math.PI/2:Math.PI/2};})();
// truck
const TRUCK={x:41,z:-8};
(function(){const g=new T.Group();g.position.set(TRUCK.x,0,TRUCK.z);
 {const rb=(x,y,z,cx,cy,cz,hx,hy,hz,r)=>{const qx=Math.abs(x-cx)-hx+r,qy=Math.abs(y-cy)-hy+r,qz=Math.abs(z-cz)-hz+r;return Math.hypot(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-r;},mn=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
  const tm=new T.Mesh(sdfMesh((x,y,z)=>{let d=rb(x,y,z,.9,1.45,0,.95,.75,.9,.28);d=mn(d,rb(x,y,z,2.45,1.05,0,.75,.42,.86,.2),.18);d=mn(d,rb(x,y,z,-1.4,.92,0,1.35,.34,.92,.08),.1);
   d=Math.max(d,-rb(x,y,z,-1.4,1.25,0,1.2,.36,.78,.05));const az=Math.abs(z);d=Math.max(d,-(Math.hypot(x-2.2,y-.42,az-.98)-.56));d=Math.max(d,-(Math.hypot(x+1.7,y-.42,az-.98)-.56));
   return d+(Math.sin(x*9+z*4)+Math.sin(y*11+x*3)+Math.sin(z*8))*.006;},[-2.95,.3,-1.1],[3.4,2.35,1.1],.04),new T.MeshStandardMaterial({color:0x5e2a24,roughness:.55,metalness:.45,normalMap:TK.nor,normalScale:new T.Vector2(.25,.25)}));g.add(tm);{const ch=new T.MeshStandardMaterial({color:0x9a9a94,roughness:.3,metalness:.85});g.add(bx(.12,.2,1.9,3.36,.72,0,ch));g.add(bx(.1,.16,1.9,-2.86,.66,0,ch));[[-1.7,.98],[-1.7,-.98],[2.2,.98],[2.2,-.98]].forEach(w=>{const h=new T.Mesh(new T.CylinderGeometry(.17,.17,.06,14),ch);h.rotation.x=Math.PI/2;h.position.set(w[0],.42,w[1]+Math.sign(w[1])*.1);g.add(h);});}
  const gl=new T.MeshStandardMaterial({color:0x07090c,roughness:.08,metalness:.9});g.add(bx(.06,.62,1.5,1.83,1.78,0,gl));[-.9,.9].forEach(z=>g.add(bx(1.1,.55,.04,.95,1.8,z,gl)));
  [-.6,.6].forEach(z=>{const hl=new T.Mesh(new T.SphereGeometry(.13,10,8),new T.MeshStandardMaterial({color:0x8a8a80,roughness:.2,metalness:.6}));hl.position.set(3.18,1.05,z);g.add(hl);});}
 [[-1.7,.98],[-1.7,-.98],[2.2,.98],[2.2,-.98]].forEach(w=>{const c=new T.Mesh(new T.TorusGeometry(.3,.14,8,14),blackM);c.position.set(w[0],.42,w[1]);g.add(c);});
 S.add(g);boxes.push({x0:TRUCK.x-2.9,x1:TRUCK.x+3.3,z0:TRUCK.z-1.1,z1:TRUCK.z+1.1});})();
// well
(function(){const X=WELL.x,Z=WELL.z;const w=new T.Mesh(org(new T.CylinderGeometry(1,1.05,.9,16,3,true),.05,1,2),new T.MeshStandardMaterial({map:TS.map,normalMap:TS.nor,roughness:1,side:T.DoubleSide,color:0x8a8a86}));w.position.set(X,.45,Z);S.add(w);
 const d=new T.Mesh(new T.CircleGeometry(1,16),blackM);d.rotation.x=-Math.PI/2;d.position.set(X,.3,Z);scene.add(d);
 S.add(limb(V(X-1,0,Z),V(X-1,2.4,Z),.07,.07,woodM));S.add(limb(V(X+1,0,Z),V(X+1,2.4,Z),.07,.07,woodM));S.add(limb(V(X-1.2,2.3,Z),V(X+1.2,2.3,Z),.06,.06,woodM));
 S.add(cyl(.18,.14,.3,X,1.5,Z,rustM,10));circles.push({x:X,z:Z,r:1.2});spots.push([X,Z+2.4]);})();
// bell
const BELL={x:-10,z:22};let bellMesh;
(function(){const X=BELL.x,Z=BELL.z;S.add(limb(V(X-.8,0,Z),V(X-.8,2.8,Z),.08,.07,woodM));S.add(limb(V(X+.8,0,Z),V(X+.8,2.8,Z),.08,.07,woodM));S.add(limb(V(X-1,2.7,Z),V(X+1,2.7,Z),.07,.07,woodM));
 bellMesh=new T.Mesh(new T.CylinderGeometry(.12,.38,.55,16,1,true),new T.MeshStandardMaterial({color:0x6a5426,metalness:.8,roughness:.4,side:T.DoubleSide}));bellMesh.position.set(X,2.3,Z);scene.add(bellMesh);
 circles.push({x:X-.8,z:Z,r:.25},{x:X+.8,z:Z,r:.25});spots.push([X,Z+2.2]);})();
// generators
const genG=(function(){const rb=(x,y,z,cx,cy,cz,hx,hy,hz,r)=>{const qx=Math.abs(x-cx)-hx+r,qy=Math.abs(y-cy)-hy+r,qz=Math.abs(z-cz)-hz+r;return Math.hypot(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-r;},mn=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
 return sdfMesh((x,y,z)=>{let d=rb(x,y,z,0,.5,0,.72,.42,.42,.1);d=mn(d,cap(x,y,z,-.42,1.05,0,.42,1.05,0,.21,.21),.08);d=mn(d,cap(x,y,z,.5,.9,.2,.5,1.5,.2,.045,.04),.04);d=mn(d,rb(x,y,z,-.5,.06,0,.12,.07,.5,.03),.03);d=mn(d,rb(x,y,z,.5,.06,0,.12,.07,.5,.03),.03);
  if(Math.abs(z)>.36&&y>.25&&y<.8)d+=Math.max(0,Math.sin(x*42))*.012;return d;},[-.9,-.05,-.6],[.9,1.6,.6],.03);})();
const GEN=[[-86,-96,-86,-93.6],[103,3,103,5.4],[99,-101,99,-98.6]].map(p=>{const g=new T.Group();g.position.set(p[0],0,p[1]);g.add(new T.Mesh(genG,genM));
 g.add(limb(V(-.9,0,0),V(-.9,3.6,0),.06,.05,ironM));g.add(limb(V(-.9,3.5,0),V(-.3,3.6,0),.03,.03,ironM));
 const bm=new T.MeshBasicMaterial({color:0x1c1a16});const b=new T.Mesh(new T.SphereGeometry(.16,10,10),bm);b.position.set(-.3,3.45,0);g.add(b);S.add(g);
 const gl=glow(p[0]-.3,3.45,p[1],0xffc070,5,.6);gl.material.fog=false;gl.visible=false;circles.push({x:p[0],z:p[1],r:.95});spots.push([p[2],p[3]]);
 return {x:p[0],z:p[1],on:false,bm:bm,gl:gl,t:0};});
// flooded hollow + breaker
const HOL={x:-15,z:6,r:3.6},BRK={x:-22.5,z:6};let spark,lever;
(function(){const X=HOL.x,Z=HOL.z;const w=new T.Mesh(org(new T.CircleGeometry(HOL.r,26),.25,2,1),waterM);w.rotation.x=-Math.PI/2;w.position.set(X,.03,Z);scene.add(w);
 S.add(limb(V(X-4.2,0,Z),V(X-4.2,4,Z+.2),.09,.07,woodM));S.add(limb(V(X-4.2,3.8,Z+.2),V(X-1.4,.05,Z),.025,.025,blackM,5));circles.push({x:X-4.2,z:Z,r:.3});
 S.add(limb(V(BRK.x,0,BRK.z),V(BRK.x,1.6,BRK.z),.07,.07,woodM));S.add(bx(.5,.6,.2,BRK.x,1.4,BRK.z+.12,genM));
 lever=bx(.06,.35,.06,BRK.x+.3,1.5,BRK.z+.2,new T.MeshBasicMaterial({color:0xb01818}));lever.rotation.z=-.6;scene.add(lever);
 circles.push({x:BRK.x,z:BRK.z,r:.3});spark=glow(X-1.3,.25,Z,0x9fd0ff,1.4,.9);spark.visible=false;avoid.push({x:X,z:Z,r:5});})();
const puddles=[HOL];
for(let i=0;i<34;i++){const p={x:rr(-E,E),z:rr(-E,E-6),r:rr(1,1.8)};if(Math.abs(p.x)<4)p.x+=8;if(!clear(p.x,p.z,2))continue;const w=new T.Mesh(org(new T.CircleGeometry(p.r,14),.2,i,1),waterM);w.rotation.x=-Math.PI/2;w.position.set(p.x,.028,p.z);scene.add(w);puddles.push(p);avoid.push({x:p.x,z:p.z,r:p.r+.6});}
// Marrow's grave
const GRAVE={x:-21,z:-9.6};let graveDirt,graveHole,graveMound;
(function(){const plate=tex(256,(x,s)=>{stoneFn(x,s);x.fillStyle='#1b1a18';x.textAlign='center';x.font='bold 40px Georgia';x.fillText('E. MARROW',s/2,110);x.font='26px Georgia';x.fillText('1946 – 1987',s/2,160);x.font='18px Georgia';x.fillText('HE DUG FOR US ALL',s/2,205);},0);
 const m=new T.Mesh(new T.BoxGeometry(1.4,1.8,.3),[stoneM,stoneM,stoneM,stoneM,new T.MeshStandardMaterial({map:plate,roughness:.95}),stoneM]);m.position.set(GRAVE.x,.9,GRAVE.z-1.4);m.rotation.x=-.06;m.castShadow=true;scene.add(m);
 circles.push({x:GRAVE.x,z:GRAVE.z-1.4,r:.75});
 graveDirt=new T.Mesh(new T.PlaneGeometry(1.3,2.3),new T.MeshLambertMaterial({map:groundT,color:0x6a5238}));graveDirt.rotation.x=-Math.PI/2;graveDirt.position.set(GRAVE.x,.022,GRAVE.z);scene.add(graveDirt);
 graveHole=new T.Mesh(new T.PlaneGeometry(1.3,2.3),blackM);graveHole.rotation.x=-Math.PI/2;graveHole.position.set(GRAVE.x,.024,GRAVE.z);graveHole.visible=false;scene.add(graveHole);
 graveMound=new T.Mesh(org(new T.SphereGeometry(.9,12,8),.2,5,1.5),new T.MeshLambertMaterial({map:groundT,color:0x5a4a3a}));graveMound.scale.set(1,.5,1.2);graveMound.position.set(GRAVE.x+1.7,0,GRAVE.z);graveMound.visible=false;scene.add(graveMound);
 avoid.push({x:GRAVE.x,z:GRAVE.z,r:3});})();
// benches, path lamps, scarecrow, ruined walls
[[2.5,32],[2.5,20],[-2.5,7],[-2.5,-18],[2.5,-31]].forEach(b=>{const g=new T.Group();g.position.set(b[0],0,b[1]);g.rotation.y=b[0]>0?-Math.PI/2:Math.PI/2;
 g.add(bx(1.6,.07,.5,0,.45,0,woodM));g.add(bx(1.6,.5,.06,0,.8,-.25,woodM));[-.7,.7].forEach(x=>g.add(bx(.08,.45,.5,x,.22,0,ironM)));S.add(g);circles.push({x:b[0],z:b[1],r:.75});spots.push([b[0]+(b[0]>0?1.6:-1.6),b[1]]);});
const pathGlows=[];
[[-2.2,33],[2.2,18],[-2.2,4],[2.2,-11],[-2.2,-26],[2.2,-41]].forEach(l=>{S.add(limb(V(l[0],0,l[1]),V(l[0],3.3,l[1]),.06,.045,ironM,8));const s=l[0]>0?-1:1;S.add(limb(V(l[0],3.25,l[1]),V(l[0]+s*.6,3.4,l[1]),.03,.03,ironM));
 const b=new T.Mesh(new T.SphereGeometry(.15,10,10),pathBulbM);b.position.set(l[0]+s*.6,3.25,l[1]);S.add(b);const g=glow(l[0]+s*.6,3.25,l[1],0xffc070,2.2,.42);g.material.fog=false;g.visible=false;pathGlows.push(g);circles.push({x:l[0],z:l[1],r:.22});});
(function(){const x=SCR.x,z=SCR.z;S.add(limb(V(x,0,z),V(x,2.3,z),.05,.05,woodM));S.add(limb(V(x-.9,1.6,z),V(x+.9,1.6,z),.04,.04,woodM));
 const sack=new T.Mesh(org(new T.SphereGeometry(.22,10,8),.04,1,4),new T.MeshLambertMaterial({color:0x6b5a3a}));sack.position.set(x,2.2,z);S.add(sack);const hat=new T.Mesh(new T.ConeGeometry(.3,.4,10),blackM);hat.position.set(x,2.55,z);S.add(hat);
 const sh=new T.Mesh(org(new T.BoxGeometry(.7,.9,.2,4,5,1),.07,2,3),new T.MeshLambertMaterial({map:clothT}));sh.position.set(x,1.3,z);S.add(sh);circles.push({x:x,z:z,r:.3});spots.push([SCR.x,SCR.z+2.2]);})();
[[-25,28,8,0],[24,22,7,1],[-34,-28,9,0],[18,-21,7,1],[-9,-22,6,0],[8,18,7,0],[34,3,8,1],[-22,-39,9,0],[-37,25,7,1]].forEach((w,i)=>{const lx=w[3]?.55:w[2],lz=w[3]?w[2]:.55;
 const m=new T.Mesh(org(new T.BoxGeometry(lx,1.3,lz,w[3]?2:10,4,w[3]?10:2),.1,i*3,1.1),darkStoneM);m.position.set(w[0],.6,w[1]);S.add(m);boxes.push({x0:w[0]-lx/2,x1:w[0]+lx/2,z0:w[1]-lz/2,z1:w[1]+lz/2});});

// headstones: real silhouettes (arched, shouldered, gothic, cross) with bevelled edges and carved epitaphs
(function(){const W=.8;function shp(k){const s=new T.Shape();if(k===0){s.moveTo(0,0);s.lineTo(W,0);s.lineTo(W,.85);s.absarc(W/2,.85,W/2,0,Math.PI,false);s.lineTo(0,0);}
  else if(k===1){s.moveTo(0,0);s.lineTo(W,0);s.lineTo(W,.9);s.lineTo(W-.12,.9);s.absarc(W/2,.9,W/2-.12,0,Math.PI,false);s.lineTo(0,.9);s.lineTo(0,0);}
  else if(k===2){s.moveTo(0,0);s.lineTo(W,0);s.lineTo(W,.8);s.quadraticCurveTo(W,1.15,W/2,1.3);s.quadraticCurveTo(0,1.15,0,.8);s.lineTo(0,0);}
  else{const a=.13;s.moveTo(W/2-a,0);s.lineTo(W/2+a,0);s.lineTo(W/2+a,.85);s.lineTo(W,.85);s.lineTo(W,.85+2*a);s.lineTo(W/2+a,.85+2*a);s.lineTo(W/2+a,1.5);s.lineTo(W/2-a,1.5);s.lineTo(W/2-a,.85+2*a);s.lineTo(0,.85+2*a);s.lineTo(0,.85);s.lineTo(W/2-a,.85);s.lineTo(W/2-a,0);}return s;}
 const geos=[0,1,2,3].map(k=>{const g=new T.ExtrudeGeometry(shp(k),{depth:.15,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:10});g.translate(-W/2,0,-.075);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+W/2)/W,p.getY(i)/1.5);return g;});
 const GN=['A. HOLLIS','M. VANE','T. ASHBY','E. CROWE','J. PIKE','R. MOSS','L. DREAD','S. WREN','H. GRIMM','O. BLACK'];
 const mats=[];for(let i=0;i<7;i++){const name=GN[(R()*GN.length)|0];const t=tex(256,(x,s)=>{x.drawImage(TS.canvas,0,0,s,s);const g=x.createLinearGradient(0,0,0,s);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(10,14,6,.2)');g.addColorStop(1,'rgba(8,14,4,.8)');x.fillStyle=g;x.fillRect(0,0,s,s);
   for(let k=0;k<14;k++){x.fillStyle='rgba(12,12,10,'+rr(.08,.28)+')';x.fillRect(R()*s,0,rr(2,8),rr(s*.2,s));}
   x.textAlign='center';const eng=(tx,y,f)=>{x.font=f;x.fillStyle='rgba(255,255,255,.2)';x.fillText(tx,s/2+1.5,y+1.5);x.fillStyle='rgba(6,6,6,.85)';x.fillText(tx,s/2,y);};
   eng('R.I.P',76,'bold 34px Georgia');eng(name,122,'bold 24px Georgia');const b=1780+(R()*150|0);eng(b+' – '+(b+18+(R()*60|0)),152,'18px Georgia');x.strokeStyle='rgba(6,6,6,.6)';x.lineWidth=2;x.beginPath();x.moveTo(64,168);x.lineTo(192,168);x.stroke();},0);
  mats.push(new T.MeshStandardMaterial({map:t,normalMap:TS.nor,normalScale:new T.Vector2(1.2,1.2),roughness:.92,color:i%2?0xb8b8b2:0x8c8e92}));}
 const obG=org(new T.CylinderGeometry(.1,.26,1.9,4,6),.012,5,3),plG=new T.BoxGeometry(1,.14,.36),obB=new T.BoxGeometry(.7,.35,.7);
 window.__TK={geos:typeof geos!=='undefined'?geos:null,mats:mats};for(let gx=-C+5;gx<=C-5;gx+=4)for(let gz=-C+6;gz<=C-10;gz+=5){if(R()<.36)continue;const x=gx+rr(-.8,.8),z=gz+rr(-1,1);if(Math.abs(x)<3.3||Math.hypot(x,z-(C-7))<5||!clear(x,z,1.7))continue;
  const g=new T.Group();g.position.set(x,0,z);const k=R(),s=rr(.85,1.3),sm=R()<.5?stoneM:darkStoneM;let h=1.3;
  if(k<.86){const ty=k<.3?0:k<.55?1:k<.72?2:3;h=ty===3?1.5:1.3;const st=new T.Mesh(geos[ty],ty===3?sm:mats[(R()*mats.length)|0]);st.position.y=.1;st.rotation.set(rr(-.13,.13),0,rr(-.12,.12));if(R()<.07){st.rotation.x=-1.45;st.position.set(0,.12,.5);h=.3;}g.add(st);const pl=new T.Mesh(plG,sm);pl.position.y=.07;g.add(pl);}
  else{const a=new T.Mesh(obB,sm);a.position.y=.17;g.add(a);const o=new T.Mesh(obG,sm);o.rotation.y=Math.PI/4;o.position.y=1.3;g.add(o);h=2.25;}
  g.rotation.y=rr(-.3,.3);g.scale.setScalar(s);S.add(g);circles.push({x:x,z:z,r:.5});if(h>1)tombs.push({x:x,z:z,h:h*s+.08});}
})();
(function(){const cm=new T.MeshLambertMaterial({color:0xc9c0a8});for(let i=0;i<26&&tombs.length;i++){const t=tombs[(R()*tombs.length)|0];const x=t.x+rr(-.3,.3),z=t.z+.45;S.add(cyl(.03,.035,.16,x,.08,z,cm,6));glow(x,.22,z,0xffb050,.3,.95);}})();
// crows
const crowG=sdfMesh((x,y,z)=>{const ax=Math.abs(x);let d=ell(x,y,z,0,0,0,.085,.085,.16);d=smn(d,Math.hypot(x,y-.085,z-.13)-.055,.04);d=smn(d,cap(x,y,z,0,.08,.17,0,.065,.26,.02,.004),.015);d=smn(d,cap(x,y*1.8,z,0,0,-.12,0,-.05,-.3,.05,.025),.04);d=smn(d,ell(ax,y,z,.08,.015,-.03,.03,.07,.14),.03);return d;},[-.15,-.12,-.33],[.15,.17,.29],.016),wingG=new T.SphereGeometry(.17,10,6);
const crows=[];
(function(){const cm=new T.MeshLambertMaterial({color:0x050505});const used={};for(let i=0;i<7&&tombs.length;i++){const k=(R()*tombs.length)|0;if(used[k])continue;used[k]=1;const t=tombs[k];
 const g=new T.Group();g.add(new T.Mesh(crowG,cm));const w1=new T.Mesh(wingG,cm),w2=new T.Mesh(wingG,cm);w1.scale.set(1,.07,.45);w2.scale.set(1,.07,.45);w1.position.set(.17,.04,0);w2.position.set(-.17,.04,0);w1.visible=w2.visible=false;g.add(w1);g.add(w2);g.userData.w=[w1,w2];
 scene.add(g);crows.push({g:g,x:t.x,z:t.z,h:t.h+.08,fly:0,gone:false});}})();
// tripwires
const wires=[];
(function(){const wm=new T.MeshBasicMaterial({color:0x6a6a6a}),canM=new T.MeshStandardMaterial({color:0x8a8f93,metalness:.8,roughness:.4});let n=0,tr=0;
 while(n<4&&tr<500){tr++;const cx=rr(-E,E),cz=rr(-E,E-8),a=R()*3.14,ax=cx+Math.cos(a)*2.2,az=cz+Math.sin(a)*2.2,bx2=cx-Math.cos(a)*2.2,bz2=cz-Math.sin(a)*2.2;
  if(Math.hypot(cx,cz-(C-7))<9||!clear(cx,cz,3))continue;
  S.add(limb(V(ax,0,az),V(ax,.55,az),.03,.025,woodM,6));S.add(limb(V(bx2,0,bz2),V(bx2,.55,bz2),.03,.025,woodM,6));S.add(limb(V(ax,.4,az),V(bx2,.4,bz2),.007,.007,wm,3));
  for(let i=1;i<4;i++){const t=i/4;S.add(cyl(.04,.04,.1,ax+(bx2-ax)*t,.3,az+(bz2-az)*t,canM,8));}
  wires.push({ax:ax,az:az,bx:bx2,bz:bz2,cd:0});n++;}})();
// rocks and brambles
(function(){for(let i=0;i<160;i++){const x=rr(-E,E),z=rr(-E,E),r=rr(.25,1.1);if(Math.abs(x)<3||!clear(x,z,r+.8))continue;const m=new T.Mesh(org(new T.SphereGeometry(r,9,7),r*.45,i,1.6/r),R()<.5?stoneM:darkStoneM);m.scale.y=rr(.45,.8);m.position.set(x,r*.15,z);m.rotation.y=R()*6;S.add(m);if(r>.55)circles.push({x:x,z:z,r:r*.8});}
 for(let i=0;i<20;i++){const x=rr(-E,E),z=rr(-E,E);if(Math.abs(x)<3||!clear(x,z,1.6))continue;for(let k=0;k<4;k++){const r=rr(.35,.75);const m=new T.Mesh(org(new T.SphereGeometry(r,8,6),r*.5,i+k,2.4/r),bushM);m.position.set(x+rr(-.6,.6),r*.6,z+rr(-.6,.6));S.add(m);}
  for(let k=0;k<7;k++){const a=V(x+rr(-.5,.5),.2,z+rr(-.5,.5));S.add(limb(a,a.clone().add(V(rr(-.7,.7),rr(.6,1.3),rr(-.7,.7))),.02,.005,barkM,4));}}
 const pg=org(new T.SphereGeometry(.06,5,4),.03,1,20),N=6000,im=new T.InstancedMesh(new T.IcosahedronGeometry(.062,0),stoneM,N),o=new T.Object3D();for(let i=0;i<N;i++){o.position.set(rr(-H,H),.01,rr(-H,H));const s=rr(.4,1.6);o.scale.set(s,s*.6,s);o.rotation.y=R()*6;o.updateMatrix();im.setMatrixAt(i,o.matrix);}scene.add(im);})();
// dead trees
const stonePicks=[];
(function(){const vars=[];for(let v=0;v<3;v++){const caps=[],rad=rr(.3,.44);
  (function br(a,dir,len,r,depth){const b=[a[0]+dir[0]*len,a[1]+dir[1]*len,a[2]+dir[2]*len];caps.push([a,b,r,r*.62]);if(depth<=0)return;const n=depth>1?2:(R()<.6?2:3);for(let i=0;i<n;i++){let d=[dir[0]+rr(-.9,.9),dir[1]+rr(-.1,.7),dir[2]+rr(-.9,.9)];const L=Math.hypot(d[0],d[1],d[2]);br(b,[d[0]/L,d[1]/L,d[2]/L],len*rr(.6,.8),r*.62,depth-1);}})([0,0,0],[rr(-.14,.14),1,rr(-.14,.14)],rr(2.6,3.6),rad,4);
  for(let k=0;k<5;k++){const a=k*1.26+R();caps.push([[Math.cos(a)*rad*.4,.5,Math.sin(a)*rad*.4],[Math.cos(a)*rad*3,-.1,Math.sin(a)*rad*3],rad*.5,rad*.14]);}
  const lo=[9,9,9],hi=[-9,-9,-9];caps.forEach(c=>{[c[0],c[1]].forEach(p=>{for(let q=0;q<3;q++){lo[q]=Math.min(lo[q],p[q]-c[2]-.15);hi[q]=Math.max(hi[q],p[q]+c[2]+.15);}});});lo[1]=-.05;
  vars.push(sdfMesh((x,y,z)=>{let d=9;for(const c of caps){const cd=cap(x,y,z,c[0][0],c[0][1],c[0][2],c[1][0],c[1][1],c[1][2],c[2],c[3]);if(cd<.6)d=smn(d,cd,.1);}return d+(Math.sin(y*26+x*9)+Math.sin(x*31+z*17)+Math.sin(z*29))*.012;},lo,hi,.1));vars[v].userData.lo=lowTree(caps);}
 const place=[[],[],[]];
 let n=0,tries=0;while(n<24&&tries<900){tries++;const x=rr(-CE-2,CE+2),z=rr(-CE-2,CE+2);if(Math.abs(x)<4||Math.hypot(x,z-(C-7))<7||!clear(x,z,1.5))continue;
  place[n%3].push([x,z,R()*6.28,rr(.85,1.2)]);circles.push({x:x,z:z,r:.6});
  if(n%2===0){const s=new T.Mesh(org(new T.SphereGeometry(.12,7,6),.05,n,8),stoneM);s.position.set(x+1,.08,z+.6);scene.add(s);stonePicks.push(s);}n++;}
 window.__TV=vars;vars.forEach((geo,v)=>{const im=new T.InstancedMesh(geo,barkM,Math.max(1,place[v].length)),o=new T.Object3D();place[v].forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2];o.scale.setScalar(p[3]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});if(!place[v].length){o.position.set(0,-50,0);o.updateMatrix();im.setMatrixAt(0,o.matrix);}im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;scene.add(im);});
})();
let RADIO={x:COT.x+1.25,z:COT.z-1.5};
(function(){const r=new T.Group();r.position.set(COT.x+1.2,.82,COT.z-1.85);const om=new T.MeshStandardMaterial({color:0x3c4428,roughness:.7,metalness:.3});
 r.add(bx(.42,.26,.22,0,.13,0,om));r.add(bx(.3,.09,.01,0,.16,.112,new T.MeshStandardMaterial({color:0x111111,roughness:.3})));[-.12,-.04,.04].forEach(x=>{const k=cyl(.018,.018,.02,x,.08,.115,ironM,8);k.rotation.x=Math.PI/2;r.add(k);});
 r.add(cyl(.004,.004,.7,.16,.6,-.05,ironM,4));scene.add(r);})();
let MYGRAVE=null;(function(){let p=null;for(let q=0;q<80&&!p;q++){const x=rr(-9,-4),z=rr(18,30);if(clear(x,z,1.3)&&!blocked(x,z,1))p=[x,z];}if(!p)p=[-6,24];
 const plate=tex(256,(x,s)=>{x.drawImage(TS.canvas,0,0,s,s);x.fillStyle='#16140f';x.textAlign='center';x.font='bold 30px Georgia';x.fillText('HERE LIES',s/2,70);x.font='bold 26px Georgia';x.fillText('THE NIGHT',s/2,112);x.fillText('WATCHMAN',s/2,142);x.font='20px Georgia';x.fillText('11:42 PM — TONIGHT',s/2,186);x.font='italic 15px Georgia';x.fillText('“he answered”',s/2,214);},0);
 const m=new T.Mesh(new T.BoxGeometry(.85,1.2,.2),[stoneM,stoneM,stoneM,stoneM,new T.MeshStandardMaterial({map:plate,normalMap:TS.nor,roughness:.95}),stoneM]);m.position.set(p[0],.6,p[1]);m.rotation.set(-.05,0,.03);m.castShadow=true;scene.add(m);
 const d=new T.Mesh(new T.PlaneGeometry(1,2),new T.MeshLambertMaterial({map:groundT,color:0x6a5238}));d.rotation.x=-Math.PI/2;d.position.set(p[0],.022,p[1]+1.3);scene.add(d);
 const sh=new T.Mesh(org(new T.SphereGeometry(.5,10,8),.1,2,3),new T.MeshLambertMaterial({map:groundT,color:0x5a4a3a}));sh.scale.set(1,.4,1);sh.position.set(p[0]+.9,0,p[1]+1.3);scene.add(sh);
 circles.push({x:p[0],z:p[1],r:.55});MYGRAVE={x:p[0],z:p[1]+1.2};})();
const PH={x:7,z:-H+4.5,ring:0,cd:200,uses:0,pn:null,lt:null,gl:null,bt:0};
(function(){let x=PH.x,z=PH.z;for(let q=0;q<60&&!clear(x,z,1.1);q++){x=rr(4,14);z=-H+rr(3.5,7);}PH.x=x;PH.z=z;
 const g=new T.Group();g.position.set(x,0,z);const red=new T.MeshStandardMaterial({color:0x5a1512,roughness:.75,metalness:.2}),gl=new T.MeshStandardMaterial({color:0x3a4848,roughness:.15,metalness:.1,transparent:true,opacity:.22,depthWrite:false});
 [[-.48,-.48],[.48,-.48],[-.48,.48],[.48,.48]].forEach(c=>g.add(bx(.07,2.35,.07,c[0],1.175,c[1],red)));
 g.add(bx(1.08,.14,1.08,0,2.38,0,red));g.add(bx(1.04,.08,1.04,0,.04,0,new T.MeshStandardMaterial({color:0x222222,roughness:.9})));
 g.add(bx(.9,.22,.04,0,2.2,.52,new T.MeshStandardMaterial({color:0xd8d2b8,emissive:0x2a2820,roughness:.6})));
 g.add(bx(.9,1.9,.02,0,1.1,-.48,gl));g.add(bx(.02,1.9,.9,-.48,1.1,0,gl));g.add(bx(.02,1.9,.9,.48,1.1,0,gl));
 g.add(bx(.26,.38,.12,0,1.4,-.4,new T.MeshStandardMaterial({color:0x111111,roughness:.4,metalness:.6})));
 const hs=bx(.06,.24,.07,.1,1.42,-.32,new T.MeshStandardMaterial({color:0x080808,roughness:.3}));g.add(hs);PH.hs=hs;
 g.add(limb(V(.1,1.3,-.32),V(.02,1.2,-.36),.008,.008,blackM,4));
 PH.lt=new T.PointLight(0xcfe6ff,.55,7,1.6);PH.lt.position.set(0,2.15,0);PH.lt.visible=false;g.add(PH.lt);
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(g);PH.g=g;circles.push({x:x,z:z,r:.72});})();

// ===================== THE WIDER GROUNDS (10x map) =====================
function lowTree(caps){const P=[],N=[],U=[],I=[],S5=5;caps.forEach(c=>{const a=new T.Vector3().fromArray(c[0]),b=new T.Vector3().fromArray(c[1]),d=b.clone().sub(a),L=d.length();d.normalize();const x=new T.Vector3(Math.abs(d.y)>.9?1:0,Math.abs(d.y)>.9?0:1,0).cross(d).normalize(),y=new T.Vector3().crossVectors(d,x),o=P.length/3;
 for(let i=0;i<=S5;i++){const t=i/S5*Math.PI*2,n=x.clone().multiplyScalar(Math.cos(t)).addScaledVector(y,Math.sin(t));[[a,c[2],0],[b,c[3],L]].forEach(q=>{P.push(q[0].x+n.x*q[1],q[0].y+n.y*q[1],q[0].z+n.z*q[1]);N.push(n.x,n.y,n.z);U.push(i/S5,q[2]*.5);});}
 for(let i=0;i<S5;i++){const k=o+i*2;I.push(k,k+2,k+1,k+1,k+2,k+3);}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g;}
function fixIM(im){const m=new T.Matrix4(),p=new T.Vector3(),bb=new T.Box3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);p.setFromMatrixPosition(m);bb.expandByPoint(p);}if(bb.isEmpty())return;const g=im.geometry.clone();g.computeBoundingSphere();const r0=g.boundingSphere.radius*2.2,c=new T.Vector3();bb.getCenter(c);g.boundingSphere=new T.Sphere(c,bb.getSize(new T.Vector3()).length()/2+r0);im.geometry=g;im.frustumCulled=true;}
const __sc0=scene.children.length;
const CAB={x:-102,z:28},MAUS={x:95,z:-100},TOWR={x:28,z:112},RAILZ=50,CORNA={x0:58,x1:138,z0:60,z1:138},WOODA={x0:-140,x1:-58,z0:-48,z1:136},FIELDA={x0:-44,x1:44,z0:60,z1:138};
const VILL=[[-74,-80,'s'],[-96,-78,'s'],[-70,-112,'n'],[-100,-114,'n'],[-118,-96,'e']];
const ZN=[
 {n:'THE OLD YARD',sub:'Where it all began',t:(x,z)=>Math.abs(x)<C&&Math.abs(z)<C},
 {n:'WHISPERING WOODS',sub:'Do not follow the lights',t:(x,z)=>x<WOODA.x1&&z>WOODA.z0},
 {n:'BLACK LAKE',sub:'It cannot swim. Probably.',t:(x,z)=>Math.hypot(x-LK.x,z-LK.z)<LK.r+6},
 {n:"PAUPERS' FIELD",sub:'Four hundred nameless crosses',t:(x,z)=>x>FIELDA.x0&&x<FIELDA.x1&&z>FIELDA.z0-4},
 {n:'THE CORNFIELD',sub:'Crouch, and it loses you',t:(x,z)=>x>CORNA.x0-3&&z>CORNA.z0-3},
 {n:"GRAVEDIGGER'S ROW",sub:'Nobody has lived here since 1987',t:(x,z)=>x<-58&&z<-58},
 {n:'MAUSOLEUM HILL',sub:'The Voss family vault',t:(x,z)=>x>58&&z<-58},
 {n:'THE RAILWAY',sub:'The midnight train still runs',t:(x,z)=>Math.abs(z-RAILZ)<4},
 {n:'THE NORTH ROWS',sub:'The newer graves',t:(x,z)=>z<-C}];
const ZSP=[];const zspot=(x,z)=>{spots.push([x,z]);ZSP.push([x,z]);};
(function(){
 // ---------- Whispering Woods: hundreds of dead trees + black pines ----------
 const TV=window.__TV||[];const place=[[],[],[]];let n=0,tr=0;
 while(n<420&&tr<6000){tr++;const x=rr(WOODA.x0,WOODA.x1),z=rr(WOODA.z0,WOODA.z1);if(Math.abs(z-RAILZ)<4||Math.hypot(x-CAB.x,z-CAB.z)<8||!clear(x,z,1.3))continue;place[n%3].push([x,z,R()*6.28,rr(.9,1.45)]);circles.push({x:x,z:z,r:.55});n++;}
 TV.forEach((geo,v)=>{const im=new T.InstancedMesh(geo,barkM,Math.max(1,place[v].length)),o=new T.Object3D();place[v].forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2];o.scale.setScalar(p[3]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.castShadow=true;im.receiveShadow=true;scene.add(im);});
 const pg=(function(){const parts=[[2.2,3.6,2.2],[1.7,3.2,4.2],[1.15,2.8,6.1],[.6,2.2,7.8]].map((q,i)=>{const g=org(new T.ConeGeometry(q[0],q[1],9,3),.22,i*5+3,2.2).toNonIndexed();g.translate(0,q[2],0);return g;});let n=0;parts.forEach(g=>n+=g.attributes.position.count);const P2=new Float32Array(n*3),N2=new Float32Array(n*3);let k=0;parts.forEach(g=>{P2.set(g.attributes.position.array,k*3);N2.set(g.attributes.normal.array,k*3);k+=g.attributes.position.count;});const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P2,3));G.setAttribute('normal',new T.BufferAttribute(N2,3));G.computeVertexNormals();return G;})();const pm=new T.MeshStandardMaterial({color:0x030503,roughness:1,flatShading:true}),pines=[];
 for(let k=0;k<260;k++){const x=rr(WOODA.x0-4,WOODA.x1),z=rr(WOODA.z0,WOODA.z1+6);if(Math.abs(z-RAILZ)<4||Math.hypot(x-CAB.x,z-CAB.z)<9||!clear(x,z,1.6))continue;pines.push([x,z,rr(.8,1.4)]);circles.push({x:x,z:z,r:.45});}
 {const im=new T.InstancedMesh(pg,pm,pines.length),o=new T.Object3D();pines.forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.scale.set(p[2]*.62,p[2]*rr(1,1.35),p[2]*.62);o.rotation.y=R()*6;o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.castShadow=true;scene.add(im);const tk=cyl(.18,.25,1.2,0,.6,0,barkM,6);const im2=new T.InstancedMesh(tk.geometry,barkM,pines.length);pines.forEach((p,i)=>{o.position.set(p[0],.6,p[1]);o.scale.set(1,1,1);o.updateMatrix();im2.setMatrixAt(i,o.matrix);});scene.add(im2);}
 // hermit's cabin
 room(CAB.x,CAB.z,6,5,3,'e',1.4,woodM,.04);{const r=new T.Mesh(new T.ConeGeometry(4.9,2.2,4),darkStoneM);r.rotation.y=Math.PI/4;r.scale.set(1,1,.85);r.position.set(CAB.x,4.1,CAB.z);S.add(r);}
 S.add(bx(1.9,.45,.95,CAB.x+1.6,.23,CAB.z+1.4,woodM));S.add(bx(.9,.8,.5,CAB.x-2.2,.4,CAB.z-1.8,woodM));S.add(bx(.35,.25,.22,CAB.x-2.2,.92,CAB.z-1.8,blackM));
 zspot(CAB.x+1,CAB.z-1);zspot(-80,-20);zspot(-120,100);zspot(-75,80);
 // ---------- Black Lake ----------
 const nt=TG.nor.clone();nt.needsUpdate=true;nt.wrapS=nt.wrapT=T.RepeatWrapping;nt.repeat.set(14,14);window.__wnt=nt;
 const wm=new T.MeshStandardMaterial({color:0x060a10,metalness:.9,roughness:.16,normalMap:nt,normalScale:new T.Vector2(.35,.35)});
 const water=new T.Mesh(new T.RingGeometry(LK.ir-.2,LK.r+.6,80,2),wm);water.rotation.x=-Math.PI/2;water.position.set(LK.x,.06,LK.z);water.receiveShadow=true;scene.add(water);window.__water=water;
 const mud=new T.Mesh(new T.RingGeometry(LK.r+.4,LK.r+3.4,80,1),new T.MeshStandardMaterial({color:0x1a140e,roughness:.55}));mud.rotation.x=-Math.PI/2;mud.position.set(LK.x,.03,LK.z);scene.add(mud);
 const isl=new T.Mesh(org(new T.SphereGeometry(LK.ir+.3,24,10,0,Math.PI*2,0,Math.PI/2),.15,7,1),new T.MeshStandardMaterial({map:TG.map,color:0x5a5040,roughness:1}));isl.scale.y=.12;isl.position.set(LK.x,0,LK.z);S.add(isl);
 for(let k=0;k<5;k++){const a=k*1.25,x=LK.x+Math.cos(a)*3.6,z=LK.z+Math.sin(a)*3.6;S.add(cyl(.16,.2,rr(1.6,2.4),x,.9,z,darkStoneM,6));}
 // docks
 S.add(bx(5,.12,1.6,LK.x-LK.r+.4,.32,LK.z,woodM));for(let k=0;k<3;k++)S.add(cyl(.08,.08,1,LK.x-LK.r-1.6+k*2,.1,LK.z+.75,woodM,5));
 S.add(bx(3,.12,1.4,LK.x-LK.ir-.4,.32,LK.z,woodM));
 // reeds
 {const rg=new T.CylinderGeometry(.01,.015,1.3,3);rg.translate(0,.65,0);const im=new T.InstancedMesh(rg,new T.MeshLambertMaterial({color:0x2a3018}),700),o=new T.Object3D();for(let i=0;i<700;i++){const a=R()*6.28,r=R()<.8?LK.r+rr(-1.2,1.4):LK.ir+rr(-.4,1.1);o.position.set(LK.x+Math.cos(a)*r,0,LK.z+Math.sin(a)*r);o.rotation.set(rr(-.2,.2),0,rr(-.2,.2));o.scale.y=rr(.6,1.4);o.updateMatrix();im.setMatrixAt(i,o.matrix);}scene.add(im);}
 zspot(LK.x+2,LK.z+3);zspot(LK.x-LK.r-4,LK.z-8);zspot(LK.x+LK.r+4,LK.z+6);
 // ---------- railway across the whole map ----------
 {const L=2*H+60,rm=new T.MeshStandardMaterial({color:0x4a4038,metalness:.8,roughness:.45});[-.72,.72].forEach(o=>S.add(bx(L,.12,.08,0,.16,RAILZ+o,rm)));
  const bed=new T.Mesh(new T.PlaneGeometry(L,3.4),new T.MeshStandardMaterial({map:pathT,color:0x77706a,roughness:1}));bed.rotation.x=-Math.PI/2;bed.position.set(0,.014,RAILZ);scene.add(bed);
  const sg=new T.BoxGeometry(.24,.1,2.2),im=new T.InstancedMesh(sg,woodM,Math.floor(L/1.1)),o=new T.Object3D();for(let i=0;i<im.count;i++){o.position.set(-L/2+i*1.1,.07,RAILZ);o.rotation.y=rr(-.04,.04);o.updateMatrix();im.setMatrixAt(i,o.matrix);}scene.add(im);}
 // ---------- Paupers' Field: rows of wooden crosses + fire tower ----------
 {const pts=[];for(let z=FIELDA.z0+2;z<FIELDA.z1;z+=2.6)for(let x=FIELDA.x0;x<FIELDA.x1;x+=2.1){if(Math.abs(x)<3.5||R()<.3)continue;const px=x+rr(-.3,.3),pz=z+rr(-.3,.3);if(Math.hypot(px-TOWR.x,pz-TOWR.z)<5)continue;pts.push([px,pz,rr(-.15,.15),rr(-.12,.12)]);circles.push({x:px,z:pz,r:.18});}
  const cm=new T.MeshStandardMaterial({map:woodM.map||null,color:0x5a4a38,roughness:1}),a=new T.BoxGeometry(.09,1.15,.09),b=new T.BoxGeometry(.6,.09,.09);a.translate(0,.57,0);b.translate(0,.82,0);
  [a,b].forEach(g=>{const im=new T.InstancedMesh(g,cm,pts.length),o=new T.Object3D();pts.forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.set(p[2],R()*.3-.15,p[3]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.castShadow=true;scene.add(im);});}
 {const x=TOWR.x,z=TOWR.z;[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(q=>S.add(limb(V(x+q[0]*1.3,0,z+q[1]*1.3),V(x+q[0],9.8,z+q[1]),.11,.09,woodM,6)));
  S.add(bx(3.6,.2,3.6,x,9.9,z,woodM));[[0,1.75],[0,-1.75]].forEach(q=>S.add(bx(3.6,.9,.08,x,10.45,z+q[1],woodM)));[[1.75,0],[-1.75,0]].forEach(q=>S.add(bx(.08,.9,3.6,x+q[0],10.45,z,woodM)));
  for(let y=1;y<9.8;y+=2.4){S.add(limb(V(x-1.8,y,z-1.8),V(x+1.8,y+2.2,z-1.8),.04,.04,woodM,4));}
  const rf=new T.Mesh(new T.ConeGeometry(3,1.6,4),darkStoneM);rf.rotation.y=Math.PI/4;rf.position.set(x,12.6,z);S.add(rf);[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]].forEach(q=>S.add(cyl(.05,.05,1.8,x+q[0],11.2,z+q[1],woodM,4)));
  S.add(limb(V(x+.4,0,z+2.3),V(x+.4,9.9,z+1.7),.03,.03,ironM,4));S.add(limb(V(x-.4,0,z+2.3),V(x-.4,9.9,z+1.7),.03,.03,ironM,4));boxes.push({x0:x-1.9,x1:x+1.9,z0:z-1.9,z1:z+1.9});}
 zspot(-25,90);zspot(25,128);zspot(-36,120);zspot(10,75);
 // ---------- the cornfield ----------
 {const ct=tex(64,(x,s2)=>{x.clearRect(0,0,s2,s2);x.strokeStyle='#5a5226';x.lineWidth=3;x.beginPath();x.moveTo(32,64);x.lineTo(33,0);x.stroke();for(let k=0;k<7;k++){const y=56-k*7,sd=k%2?1:-1;x.strokeStyle=k%3?'#6a6230':'#4e4a22';x.lineWidth=2.5;x.beginPath();x.moveTo(32,y);x.quadraticCurveTo(32+sd*14,y-8,32+sd*28,y+4);x.stroke();}x.fillStyle='#8a7a3a';x.fillRect(29,8,7,12);},0);
  const g=new T.PlaneGeometry(1.3,2.6);g.translate(0,1.3,0);const cm=new T.MeshLambertMaterial({map:ct,alphaTest:.4,side:T.DoubleSide});const pts=[];
  for(let z=CORNA.z0;z<CORNA.z1;z+=1.25)for(let x=CORNA.x0;x<CORNA.x1;x+=.95){if(((x-CORNA.x0)%26)<2.2||((z-CORNA.z0)%22)<2.2)continue;pts.push([x+rr(-.25,.25),z+rr(-.2,.2),rr(.75,1.15)]);}
  [0,Math.PI/2].forEach(ry=>{const im=new T.InstancedMesh(g,cm,pts.length),o=new T.Object3D();pts.forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.set(rr(-.06,.06),ry+rr(-.4,.4),0);o.scale.set(1,p[2],1);o.updateMatrix();im.setMatrixAt(i,o.matrix);});scene.add(im);});}
 zspot(CORNA.x0+13,CORNA.z0+11);zspot(CORNA.x0+52,CORNA.z0+44);zspot(CORNA.x1-10,CORNA.z1-12);
 // ---------- Gravedigger's Row ----------
 VILL.forEach((v,i)=>{room(v[0],v[1],6.5,5.5,3.1,v[2],1.4,i%2?woodM:darkStoneM,.05);const r=new T.Mesh(new T.ConeGeometry(5.1,2.4,4),darkStoneM);r.rotation.y=Math.PI/4;r.scale.set(1,1,.85);r.position.set(v[0],4.3,v[1]);S.add(r);
  S.add(bx(.7,1.3,.7,v[0]+2,4.5,v[1]-1,darkStoneM));zspot(v[0]+rr(-1.5,1.5),v[1]+rr(-1.2,1.2));});
 {const x=-86,z=-96;S.add(cyl(.12,.14,1.1,x+3,.55,z+3,ironM,6));S.add(limb(V(x+3,1.05,z+3),V(x+3.5,1,z+3.3),.03,.03,ironM,4));S.add(bx(.7,.5,.7,x+3,.25,z+3.6,darkStoneM));}
 // ---------- Mausoleum Hill ----------
 {const x=MAUS.x,z=MAUS.z;room(x,z,12,10,5.5,'w',2.2,darkStoneM,.06);S.add(bx(13,.6,11,x,5.8,z,darkStoneM));
  const ped=new T.Mesh(new T.CylinderGeometry(0,6.4,2.2,3,1),darkStoneM);ped.rotation.set(0,0,Math.PI/2);ped.scale.set(1,1,.5);
  for(let k=0;k<4;k++){S.add(cyl(.35,.4,5.2,x-7,2.6,z-3.8+k*2.53,stoneM,10));circles.push({x:x-7,z:z-3.8+k*2.53,r:.45});}S.add(bx(1.4,.6,10,x-7,5.8,z,darkStoneM));
  for(let k=0;k<3;k++)S.add(bx(1.2,.18,6,x-8.2-k*.6,.09+k*.0,z,stoneM));
  [[2,-3],[2,3.3],[-1.5,-3]].forEach(q=>{S.add(bx(2.2,.9,1,x+q[0],.45,z+q[1],stoneM));});boxes.push({x0:x+.9,x1:x+3.1,z0:z-3.5,z1:z-2.5},{x0:x-2.6,x1:x-.4,z0:z-3.5,z1:z-2.5});
  S.add(bx(2.2,.9,1,x+3.4,.3,z+3.3,stoneM));
  zspot(x-9.5,z-5);zspot(x-12,z+6);}
 // ---------- the north rows: newer headstones ----------
 {const K=window.__TK,G=K&&K.geos?K.geos[0]:new T.BoxGeometry(.8,1,.15),pts=[];
  for(let gz=-C-10;gz>-H+8;gz-=4.5)for(let gx=-54;gx<56;gx+=3.4){if(Math.abs(gx)<4.5||R()<.4)continue;const x=gx+rr(-.5,.5),z=gz+rr(-.6,.6);if(!clear(x,z,1.4))continue;pts.push([x,z,rr(.85,1.2)]);circles.push({x:x,z:z,r:.42});}
  const mm=(K&&K.mats&&K.mats[0])||stoneM,im=new T.InstancedMesh(G,mm,pts.length),o=new T.Object3D();pts.forEach((p,i)=>{o.position.set(p[0]-.4*p[2],.05,p[1]);o.rotation.set(rr(-.1,.1),rr(-.2,.2),rr(-.08,.08));o.scale.setScalar(p[2]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.castShadow=true;im.receiveShadow=true;scene.add(im);
  pts.filter((p,i)=>i%9===0).forEach(p=>tombs.push({x:p[0],z:p[1],h:1.1*p[2]}));}
 zspot(-30,-80);zspot(30,-110);zspot(-12,-130);zspot(44,-70);
 // ---------- gas lamps along the long path + signposts ----------
 window.__LAMPS=[];for(let z=-H+10,k=0;z<H-6;z+=19,k++){const x=k%2?2.3:-2.3;S.add(cyl(.06,.08,3.2,x,1.6,z,ironM,6));S.add(bx(.3,.4,.3,x,3.35,z,blackM));if(R()<.75){const g=glow(x,3.35,z,0xffb860,1.5,.5);window.__LAMPS.push({x,z,g,ph:R()*6});}}
 [[3.6,-C-4,'← GRAVEDIGGER’S ROW|MAUSOLEUM HILL →|↑ FRONT GATE'],[3.6,C+3,'← WHISPERING WOODS|CORNFIELD →|↓ PAUPERS’ FIELD'],[C+3,-3.6,'BLACK LAKE →|↑ MAUSOLEUM HILL'],[-C-3,-3.6,'← WHISPERING WOODS|↑ GRAVEDIGGER’S ROW']].forEach(sg=>{
  const t=tex(256,(x,s2)=>{x.fillStyle='#3a2a1c';x.fillRect(0,0,s2,s2);x.fillStyle='#d8ccb0';x.font='bold 22px Georgia';x.textAlign='center';sg[2].split('|').forEach((l,i)=>x.fillText(l,128,70+i*52));},0);
  S.add(cyl(.06,.07,2.6,sg[0],1.3,sg[1],woodM,5));const b=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}));b.position.set(sg[0],2.1,sg[1]);b.rotation.y=Math.atan2(-sg[0],-sg[1]);scene.add(b);});
})();
// moving things in the new areas (not baked)
const BOAT={side:0,g:null};(function(){const g=new T.Group(),wm=new T.MeshStandardMaterial({color:0x3a2a1a,roughness:.9});g.add(bx(1,.3,2.6,0,.18,0,wm));[-1,1].forEach(sd=>{const s2=bx(.08,.35,2.6,sd*.5,.33,0,wm);g.add(s2);});const oar=cyl(.025,.025,2.2,0,.5,0,woodM,4);oar.rotation.z=1.3;g.add(oar);g.rotation.y=Math.PI/2;scene.add(g);BOAT.g=g;})();
function boatAt(side){BOAT.side=side;BOAT.g.position.set(side?LK.x-LK.ir-2.3:LK.x-LK.r+3.3,.12,LK.z+1.4);}boatAt(0);
const TOWER={t:0,rev:0},CRATES=[],WISPS=[],CSCR=[],HRAD={x:CAB.x-2.2,z:CAB.z-1.8,t:0,used:false};
const TRN={on:false,x:-999,cd:200,g:null,hit:false,mhit:false,lt:null};
(function(){const g=new T.Group(),bm=new T.MeshStandardMaterial({color:0x1a2230,emissive:0x0a1828,metalness:.6,roughness:.5,transparent:true,opacity:.6,depthWrite:false}),wm=new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.75,fog:true});
 for(let c=0;c<4;c++){const cx=-c*11;g.add(bx(10,3.2,2.9,cx,2,0,bm));for(let w=0;w<5;w++){g.add(bx(1,.7,3,cx-4+w*2,2.5,0,wm));}g.add(cyl(.5,.5,.3,cx-3.5,.5,1.5,blackM,10));g.add(cyl(.5,.5,.3,cx+3.5,.5,1.5,blackM,10));g.add(cyl(.5,.5,.3,cx-3.5,.5,-1.5,blackM,10));g.add(cyl(.5,.5,.3,cx+3.5,.5,-1.5,blackM,10));}
 const st=cyl(.45,.55,1.6,3.6,4.3,0,bm,10);g.add(st);const hl=glow(5.2,2.2,0,0xfff0c0,4,1);hl.material.fog=false;scene.remove(hl);g.add(hl);
 const cone=new T.Mesh(new T.ConeGeometry(3.5,22,16,1,true),new T.MeshBasicMaterial({color:0xfff0c8,transparent:true,opacity:.06,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));cone.rotation.z=Math.PI/2;cone.position.set(16,2,0);g.add(cone);
 TRN.lt=new T.PointLight(0xfff0c8,0,40,1.6);TRN.lt.position.set(8,3,0);TRN.lt.visible=false;g.add(TRN.lt);g.visible=false;g.position.set(-999,0,RAILZ);scene.add(g);TRN.g=g;})();
(function(){
 // supply crates
 [[CAB.x-.5,CAB.z+1.6],[VILL[1][0]+1.5,VILL[1][1]-.8],[MAUS.x+3,MAUS.z],[TOWR.x+3,TOWR.z-3],[CORNA.x0+40,CORNA.z0+30],[LK.x+1.5,LK.z-2.5],[-126,-30]].forEach((c,i)=>{const g=new T.Group();g.add(bx(.9,.6,.6,0,.3,0,woodM));g.add(bx(.92,.06,.62,0,.45,0,ironM));g.position.set(c[0],0,c[1]);g.rotation.y=R()*3;scene.add(g);circles.push({x:c[0],z:c[1],r:.5});
  const cr={x:c[0],z:c[1],g:g,open:false};CRATES.push(cr);acts.push({x:c[0],z:c[1],r:1.4,hold:.8,label:()=>cr.open?null:'Pry open the supply crate',can:()=>!cr.open,done(){cr.open=true;g.children[1].rotation.z=.9;g.children[1].position.y=.6;try{sfx.creak();}catch(e){}hear(P,9);
   const L=[()=>{stones+=4;return 'four good throwing stones';},()=>{inv.oil=Math.min(1,inv.oil+.6);return 'a tin of lamp oil';},()=>{inv.bottle+=2;return 'two glass bottles';},()=>{inv.band++;return 'a roll of bandages';},()=>{inv.holy++;return 'a flask of holy water';},()=>{inv.toy++;return 'a wind-up toy';},()=>{inv.fire=(inv.fire||0)+2;return 'two firecrackers';}];
   const a=L[(R()*L.length)|0](),b=L[(R()*L.length)|0]();hud();msg('Inside: '+a+(R()<.6?' and '+b:'')+'.',3);}});});
 // will-o'-the-wisps that lead deeper into the woods
 const chain=[[-64,10],[-78,4],[-92,-6],[-104,-14],[-116,-24],[-126,-30]];chain.forEach((c,i)=>{const g=glow(c[0],1.3,c[1],0x7fe8ff,1.1,0);g.material.fog=false;g.material.blending=T.AdditiveBlending;WISPS.push({g,x:c[0],z:c[1],i,on:i===0,a:0,gone:false});});
 // scarecrows in the corn (one of them moves)
 for(let k=0;k<3;k++){const g=new T.Group(),x=CORNA.x0+15+k*25,z=CORNA.z0+20+k*18;g.add(cyl(.05,.05,2.3,0,1.15,0,woodM,5));g.add(cyl(.04,.04,1.8,0,1.6,0,woodM,5).rotateZ(Math.PI/2));const hd=new T.Mesh(org(new T.SphereGeometry(.22,9,7),.04,k,4),new T.MeshLambertMaterial({color:0x6b5a3a}));hd.position.y=2.2;g.add(hd);g.add(bx(.7,.9,.2,0,1.3,0,new T.MeshLambertMaterial({color:0x2a2a30})));const h2=new T.Mesh(new T.ConeGeometry(.3,.4,9),blackM);h2.position.y=2.55;g.add(h2);g.position.set(x,0,z);scene.add(g);CSCR.push({g,x,z,mover:k===1,cd:0});}
 // climbing the fire tower
 acts.push({x:TOWR.x,z:TOWR.z+2.7,r:1.4,hold:1.2,label:()=>TOWER.t>0?null:'Climb the fire tower (you can see everything from up there)',can:()=>TOWER.t<=0,done(){TOWER.t=9;TOWER.x=P.x;TOWER.z=P.z;try{sfx.creak();}catch(e){}msg('You climb to the top. The whole graveyard spreads out below you. Its position is on your map now.',4);TOWER.rev=25;award('tower');
  for(let j=0;j<VIS.n;j++)for(let i=0;i<VIS.n;i++){const cx2=-H+(i+.5)*2*H/VIS.n,cz2=-H+(j+.5)*2*H/VIS.n;if(Math.hypot(cx2-TOWR.x,cz2-TOWR.z)<85)VIS.g[j*VIS.n+i]=1;}}});
 // the rowing boat
 acts.push({x:LK.x-LK.r+2.4,z:LK.z,r:1.6,hold:.6,label:()=>BOAT.side===0?'Row the boat out to the island':'The boat is on the island side',can:()=>BOAT.side===0,done(){rowBoat(1);}});
 acts.push({x:LK.x-LK.ir-1.2,z:LK.z,r:1.6,hold:.6,label:()=>BOAT.side===1?'Row the boat back to the shore':'The boat is on the far shore',can:()=>BOAT.side===1,done(){rowBoat(0);}});
 // the hermit's radio
 acts.push({x:HRAD.x+.6,z:HRAD.z+.5,r:1.3,hold:0,label:()=>HRAD.used?'The radio is dead':'Turn on the old radio (LOUD — it will go to the radio, not you)',can:()=>!HRAD.used,done(){HRAD.used=true;HRAD.t=16;msg('Static… then a crackly old song, far too loud. Get away from here.',3.5);}});
})();
function rowBoat(to){const f=$('fade');if(f){f.style.transition='opacity .6s';f.style.opacity=1;}P.hidden=null;try{for(let i=0;i<6;i++)nz({type:'lowpass',f:700,f2:300,g:.35,dur:.4,at:i*.35});}catch(e){}hear(P,22);
 setTimeout(()=>{boatAt(to);if(to){P.x=LK.x-LK.ir+.6;P.z=LK.z+.4;}else{P.x=LK.x-LK.r-2.6;P.z=LK.z;}P.yaw=to?-Math.PI/2:Math.PI/2;if(f)f.style.opacity=0;msg(to?'You drag the boat up onto the island. It cannot swim out here… you hope.':'Back on the shore.',3);if(to&&!TH.isl){TH.isl=1;setTimeout(()=>msg('Something is pacing the shoreline. Waiting.',3),4000);}},1300);}
for(const L of window.__LAMPS)L.g.userData.base=L.g.material.opacity;
// grass must not poke out of the lake or grow inside the new houses
(function(){if(!GRASS)return;const o=new T.Object3D(),m=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3();for(let i=0;i<GRASS.count;i++){GRASS.getMatrixAt(i,m);m.decompose(p,q,sc);const d=Math.hypot(p.x-LK.x,p.z-LK.z);let kill=d<LK.r+.6&&d>LK.ir-.3;if(!kill)for(const b of BLD)if(p.x>b.x0-.2&&p.x<b.x1+.2&&p.z>b.z0-.2&&p.z<b.z1+.2){kill=true;break;}if(!kill&&Math.abs(p.z-RAILZ)<1.7)kill=true;if(kill){p.y=-9;m.compose(p,q,sc);GRASS.setMatrixAt(i,m);}}GRASS.instanceMatrix.needsUpdate=true;})();

for(let i=__sc0;i<scene.children.length;i++){const o=scene.children[i];if(o.isInstancedMesh)fixIM(o);}
// ---- overgrown yew hedges: the yard is a maze of blind corners now ----
const HEDGES=[];(function(){const hm=new T.MeshStandardMaterial({map:tex(256,(x,s)=>{x.fillStyle='#0c0f09';x.fillRect(0,0,s,s);speck(x,s,2600,['#1d2416','#141a0f','#2a2e1c','#080a06','#332f1f'],1.2,4.5);},1),color:0x9a9c8c,roughness:1});hm.map.wrapS=hm.map.wrapT=T.RepeatWrapping;
 const put=(x,z,lx,lz)=>{for(let a=-lx/2;a<=lx/2+.01;a+=.7)for(let b=-lz/2;b<=lz/2+.01;b+=.7)if(!clear(x+a,z+b,1.15)||Math.abs(x+a)<2.6||Math.hypot(x+a,z+b-(C-7))<6)return false;
  const hh=rr(2.3,3.1),g=new T.BoxGeometry(lx,hh,lz,Math.max(2,Math.round(lx/.5)),5,Math.max(2,Math.round(lz/.5))),u=g.attributes.uv;org(g,.22,x*3+z,1.7);for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*Math.max(lx,lz)/1.6,u.getY(i)*1.6);const m=new T.Mesh(g,hm);m.position.set(x,hh/2-.05,z);S.add(m);HEDGES.push({x0:x-lx/2,x1:x+lx/2,z0:z-lz/2,z1:z+lz/2});boxes.push(HEDGES[HEDGES.length-1]);return true;};
 let n=0;for(let k=0;k<1500&&n<46;k++){const side=k<240,x=side?(R()<.5?-1:1)*rr(3.6,5.5):rr(-E,E),z=rr(-E,E),L=rr(3.4,7.5),v=side||R()<.5;if(put(x,z,v?1:L,v?L:1)){n++;if(R()<.6){const l2=rr(2.6,4.4),s=R()<.5?1:-1,t=R()<.5?1:-1;}}}})();
tmk('world');bake();tmk('bake');
const GS=.5,GN=Math.ceil(2*H/GS),grid=new Uint8Array(GN*GN),gCost=new Float32Array(GN*GN),gFrom=new Int32Array(GN*GN),gSeen=new Uint32Array(GN*GN);let gStamp=0;
(function(){const inf=.5,cx=i=>-H+(i+.5)*GS,ci=v=>Math.max(0,Math.min(GN-1,Math.floor((v+H)/GS)));
 const area=(x0,x1,z0,z1,f)=>{const i0=ci(x0)-1,i1=ci(x1)+1,j0=ci(z0)-1,j1=ci(z1)+1;for(let j=Math.max(0,j0);j<=Math.min(GN-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(GN-1,i1);i++)if(f(cx(i),cx(j)))grid[j*GN+i]=1;};
 for(const q of boxes){if(q.door)continue;area(q.x0-inf,q.x1+inf,q.z0-inf,q.z1+inf,(x,z)=>x>q.x0-inf&&x<q.x1+inf&&z>q.z0-inf&&z<q.z1+inf);}
 for(const c of circles){if(c.r<.3)continue;const m=c.r+.4;area(c.x-m,c.x+m,c.z-m,c.z+m,(x,z)=>(x-c.x)*(x-c.x)+(z-c.z)*(z-c.z)<m*m);}
 area(LK.x-LK.r,LK.x+LK.r,LK.z-LK.r,LK.z+LK.r,(x,z)=>inDeep(x,z,.4));})();
const gi=v=>Math.max(0,Math.min(GN-1,Math.floor((v+H)/GS)));
function freeCell(i,j){if(!grid[j*GN+i])return [i,j];for(let r=1;r<9;r++)for(let dj=-r;dj<=r;dj++)for(let di=-r;di<=r;di++){const a=i+di,b=j+dj;if(a>=0&&b>=0&&a<GN&&b<GN&&!grid[b*GN+a])return [a,b];}return null;}
tmk('grid');function findPath(sx,sz,tx,tz){if(inCatXZ(sx,sz))return catPath(sx,sz,tx,tz);{const d=Math.hypot(tx-LK.x,tz-LK.z);if(d<LK.r){const k=(LK.r+1.5)/(d||1);tx=LK.x+(tx-LK.x)*k;tz=LK.z+(tz-LK.z)*k;}}const s0=freeCell(gi(sx),gi(sz)),t0=freeCell(gi(tx),gi(tz));if(!s0||!t0)return null;const S0=s0[1]*GN+s0[0],T0=t0[1]*GN+t0[0];gStamp++;const heap=[];
 const push=(n,f)=>{heap.push([f,n]);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;const q=heap[p];heap[p]=heap[i];heap[i]=q;i=p;}};
 const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){const l=i*2+1,r=l+1;let m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;const q=heap[m];heap[m]=heap[i];heap[i]=q;i=m;}}return top;};
 gCost[S0]=0;gSeen[S0]=gStamp;gFrom[S0]=-1;push(S0,0);let n=0;
 while(heap.length&&n++<14000){const cur=pop()[1];if(cur===T0)break;const ci=cur%GN,cj=(cur/GN)|0,cc=gCost[cur];
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const a=ci+di,b=cj+dj;if(a<0||b<0||a>=GN||b>=GN)continue;const nb=b*GN+a;if(grid[nb])continue;if(di&&dj&&(grid[cj*GN+a]||grid[b*GN+ci]))continue;
   const nc=cc+(di&&dj?1.414:1);if(gSeen[nb]===gStamp&&gCost[nb]<=nc)continue;gSeen[nb]=gStamp;gCost[nb]=nc;gFrom[nb]=cur;const hx=Math.abs(a-t0[0]),hz=Math.abs(b-t0[1]);push(nb,nc+Math.max(hx,hz)+.414*Math.min(hx,hz));}}
 if(gSeen[T0]!==gStamp)return null;const out=[];let c=T0,g=0;while(c>=0&&g++<5000){out.push({x:-H+(c%GN+.5)*GS,z:-H+(((c/GN)|0)+.5)*GS});c=gFrom[c];}out.reverse();out.push({x:tx,z:tz});return out;}
function clearLine(ax,az,bx2,bz){if(inCatXZ(ax,az)||inCatXZ(bx2,bz)){const d=Math.hypot(bx2-ax,bz-az),n=Math.ceil(d/.3);for(let i=1;i<n;i++){const t=i/n;if(blocked(ax+(bx2-ax)*t,az+(bz-az)*t,.32))return false;}return true;}const d=Math.hypot(bx2-ax,bz-az),n=Math.ceil(d/.25);for(let i=1;i<n;i++){const t=i/n;if(grid[gi(az+(bz-az)*t)*GN+gi(ax+(bx2-ax)*t)])return false;}return true;}
(function(){const t=tex(128,(x,s)=>{x.clearRect(0,0,s,s);for(let i=0;i<46;i++){const b0=s/2+rr(-s*.1,s*.1),tip=s/2+rr(-s*.48,s*.48),h=rr(s*.3,s*.98)*(1-Math.abs(tip-s/2)/s*.9),g=x.createLinearGradient(0,s,0,s-h),c=R();g.addColorStop(0,'#10160a');g.addColorStop(1,c<.4?'#6e6c3c':c<.75?'#46582c':'#80704a');x.strokeStyle=g;x.lineWidth=rr(1.2,3);x.beginPath();x.moveTo(b0,s);x.quadraticCurveTo(b0+(tip-b0)*.2,s-h*.6,tip,s-h);x.stroke();}},0);
 const pos=[],uv=[],nor=[],idx=[];[[1,0],[0,1],[.7,.7]].forEach((d,k)=>{const o=k*4;pos.push(-.5*d[0],0,-.5*d[1],.5*d[0],0,.5*d[1],.5*d[0],1,.5*d[1],-.5*d[0],1,-.5*d[1]);uv.push(0,0,1,0,1,1,0,1);for(let i=0;i<4;i++)nor.push(0,1,0);idx.push(o,o+1,o+2,o,o+2,o+3);});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 const gm=new T.MeshLambertMaterial({map:t,alphaTest:.35,side:T.DoubleSide});gm.onBeforeCompile=sh=>{sh.uniforms.uT={value:0};sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=sin(uT*1.6+instanceMatrix[3][0]*.55+instanceMatrix[3][2]*.4)*.14*uv.y;transformed.z+=sin(uT*1.1+instanceMatrix[3][2]*.5)*.07*uv.y;');grassSh=sh;};
 const N=mobile?5000:12000,im=new T.InstancedMesh(g,gm,N),o=new T.Object3D(),c=new T.Color();
 for(let i=0;i<N;i++){let x=rr(-H-3,H+3),z=rr(-H-3,H+3);if(Math.abs(x)<1.7)x+=x<0?-1.7:1.7;let gy=blocked(x,z,-.08)?-9:0;for(const b of BLD)if(x>b.x0-.2&&x<b.x1+.2&&z>b.z0-.2&&z<b.z1+.2)gy=-9;o.position.set(x,gy,z);o.rotation.set(0,R()*6,0);const w=rr(.5,.95);o.scale.set(w,rr(.3,.9),w);o.updateMatrix();im.setMatrixAt(i,o.matrix);const k=rr(.5,1);c.setRGB(k,k*rr(.88,1),k*.78);im.setColorAt(i,c);}
 scene.add(im);GRASS=im;try{fixIM(im);}catch(e){}})();
const leaves=[];
(function(){const g=new T.CircleGeometry(1.4,12),m=new T.MeshLambertMaterial({map:leafT,transparent:true,depthWrite:false});
 for(let i=0;i<18;i++){const x=rr(-E,E),z=rr(-E,E-8);const q=new T.Mesh(g,m);q.rotation.x=-Math.PI/2;q.rotation.z=R()*6;q.position.set(x,.035+i*.0004,z);scene.add(q);leaves.push({x:x,z:z});}})();
const mists=[];
(function(){const m=new T.SpriteMaterial({map:mistT,transparent:true,opacity:.035,depthWrite:false,color:0x9fb0d0});
 for(let i=0;i<40;i++){const s=new T.Sprite(m);const k=rr(10,19);s.scale.set(k,k*.35,1);s.position.set(rr(-H-6,H+6),rr(.4,1.3),rr(-H-6,H+6));s.userData.v=rr(.15,.5)*(R()<.5?-1:1);scene.add(s);mists.push(s);}})();
moon.shadow.needsUpdate=true;
const rain=(function(){const N=mobile?400:900,pos=new Float32Array(N*6),g=new T.BufferGeometry();for(let i=0;i<N;i++){const x=rr(-14,14),y=rr(0,12),z=rr(-14,14);pos.set([x,y,z,x+.04,y-.55,z],i*6);}
 g.setAttribute('position',new T.BufferAttribute(pos,3));const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0x8fa0b8,transparent:true,opacity:.2}));m.frustumCulled=false;scene.add(m);return {m:m,pos:pos,N:N,g:g};})();

/* ---------- the road out (truck escape) ---------- */
const RD={z:420,len:760},OBS=[];const cab=new T.Group();cab.visible=false;camera.add(cab);
(function(){const TA=matTex(128,5,8,v=>{const g=20+v*46;return [g,g,g*1.06];},6);TA.map.repeat.set(120,2);TA.nor.repeat.set(120,2);
 const rd=new T.Mesh(new T.PlaneGeometry(RD.len+120,9.5),new T.MeshStandardMaterial({map:TA.map,normalMap:TA.nor,roughness:.95}));rd.rotation.x=-Math.PI/2;rd.position.set(RD.len/2,.02,RD.z);rd.receiveShadow=true;scene.add(rd);
 const g2=new T.Mesh(new T.PlaneGeometry(RD.len+300,260),new T.MeshLambertMaterial({color:0x0b0e09}));g2.rotation.x=-Math.PI/2;g2.position.set(RD.len/2,-.01,RD.z);scene.add(g2);
 const dg=new T.BoxGeometry(1.6,.02,.16),dm=new T.InstancedMesh(dg,new T.MeshBasicMaterial({color:0x8a8468}),100),o=new T.Object3D();for(let i=0;i<100;i++){o.position.set(i*8,.04,RD.z);o.updateMatrix();dm.setMatrixAt(i,o.matrix);}scene.add(dm);
 const tt=tex(256,(x,s)=>{x.clearRect(0,0,s,s);x.strokeStyle='#000';x.lineCap='round';function br(px,py,a,len,w,dp){const ex=px+Math.cos(a)*len,ey=py+Math.sin(a)*len;x.lineWidth=w;x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke();if(dp<=0)return;const k=2+(R()*2|0);for(let i=0;i<k;i++)br(ex,ey,a+rr(-.7,.7),len*rr(.6,.8),w*.62,dp-1);}
  for(let i=0;i<2;i++)br(s*(.3+i*.4)+rr(-10,10),s,-1.57+rr(-.15,.15),s*rr(.24,.32),rr(8,12),5);},0);
 const pg=new T.PlaneGeometry(1,1);pg.translate(0,.5,0);const N=230,im=new T.InstancedMesh(pg,new T.MeshBasicMaterial({map:tt,color:0x050607,alphaTest:.3,side:T.DoubleSide}),N);
 for(let i=0;i<N;i++){o.position.set(rr(-30,RD.len+60),0,RD.z+(i%2?1:-1)*rr(7,24));o.rotation.y=rr(-.5,.5);const sc2=rr(9,17);o.scale.set(sc2,sc2,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);}scene.add(im);
 for(let x=70;x<RD.len-40;x+=rr(30,44)){if(x>400&&x<560)continue;const lat=rr(-3.2,3.2),m=new T.Mesh(org(new T.CylinderGeometry(.34,.4,3.4,9,4),.08,x,2),barkM);m.rotation.x=Math.PI/2;m.rotation.z=rr(-.5,.5);m.position.set(x,.34,RD.z+lat);m.castShadow=true;scene.add(m);OBS.push({x:x,lat:lat,m:m,hit:false});}
 // the cab you sit in
 const dk=new T.MeshStandardMaterial({color:0x0e0e10,roughness:.7});
 const hood=new T.Mesh(org(new T.BoxGeometry(1.9,.3,1.7,4,1,4),.03,2,2),rustM);hood.position.set(0,-.78,-1.75);cab.add(hood);cab.add(bx(2.2,.4,.35,0,-.6,-.82,dk));
 [-1.05,1.05].forEach(x=>{const p=bx(.09,1.3,.09,x,.05,-.85,dk);p.rotation.z=x>0?-.12:.12;cab.add(p);});cab.add(bx(2.3,.1,.5,0,.7,-.7,dk));
 const sw=new T.Mesh(new T.TorusGeometry(.19,.018,8,24),dk);sw.position.set(-.38,-.42,-.62);sw.rotation.x=-.5;cab.add(sw);cab.userData.sw=sw;})();
const DR={x:0,lat:0,v:0,gap:22,phase:0,mx:0,mlat:0,shake:0,ht:0};
function animGallop(ph){gaitLimb(arms[0],ph,.62,1.1,-.1);gaitLimb(arms[1],ph-.75,.62,1.1,-.1);gaitLimb(legs[0],ph+3.14,.5,.9,.1);gaitLimb(legs[1],ph+3.14-.75,.5,.9,.1);rig.rotation.set(Math.sin(ph-.4)*.2,0,Math.sin(ph-.37)*.07);rig.position.y=.12+Math.max(0,Math.sin(ph+.9))*.13;head.rotation.set(-.8-rig.rotation.x*.95,M.tilt*.25,M.tilt);jaw.rotation.x=.9;}
function startDrive(){mode='drive';$('mini').style.display='none';Object.assign(DR,{x:0,lat:0,v:6,gap:monDead?999:34,phase:monDead?2:0,shake:1,ht:0,t:0});lantern.visible=false;gunFP.visible=false;cab.visible=true;OBS.forEach(o=>{o.hit=false;o.m.visible=true;});
 lamp.position.set(0,-.62,-2.9);lamp.color.setHex(0xfff0d8);lamp.distance=70;lamp.intensity=3.4;$('prompt').style.display='none';$('down').style.display='none';P.down=false;camera.fov=78;camera.updateProjectionMatrix();
 sfx.crash();sfx.engine();if(!monDead)sfx.screech();msg(monDead?'You smash through the side fence onto the old road. Drive.':'You smash through the fence. IT IS RIGHT BEHIND YOU. W = gas, A / D = steer.',5);}
function endDrive(){cab.visible=false;lantern.visible=true;lamp.position.set(.3,-.15,-.3);try{applyLamp();}catch(e){lamp.color.setHex(0xffa860);}mon.visible=true;}
function updDrive(dt){const gas=K.KeyW||K.ArrowUp||(joy.id!==null&&joy.dy<-.3),brake=K.KeyS||K.KeyX||K.ArrowDown||(joy.id!==null&&joy.dy>.5);
 DR.v+=(gas?7.5:-2.5)*dt;if(brake)DR.v-=14*dt;DR.v=Math.max(0,Math.min(25,DR.v));
 const st=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+(joy.id!==null?joy.dx:0);DR.lat=Math.max(-3.7,Math.min(3.7,DR.lat+st*6.5*dt*Math.min(1,DR.v/6)));if(Math.abs(DR.lat)>3.5)DR.v*=1-dt*.8;
 DR.x+=DR.v*dt;DR.shake*=.92;M.tiltT-=dt;if(M.tiltT<=0){M.tiltT=rr(.5,1.5);M.tiltG=rr(-.7,.7);}M.tilt+=(M.tiltG-M.tilt)*Math.min(1,dt*14);
 for(const o of OBS)if(!o.hit&&Math.abs(o.x-DR.x-1.6)<1.3&&Math.abs(o.lat-DR.lat)<2.3){o.hit=true;o.m.visible=false;DR.v*=.3;DR.shake=1.4;sfx.crash();msg('You hit a fallen tree!',1.5);}
 DR.t+=dt;if(DR.phase===0){const vm=(15.5+DR.x/RD.len*5.5)*D.s*Math.min(1,DR.t/5);DR.gap=Math.min(46,DR.gap+(DR.v-vm)*dt);mon.position.set(DR.x-DR.gap,0,RD.z+DR.lat*.6);mon.rotation.y=Math.PI/2;M.phase+=vm*dt*2.5;animGallop(M.phase);
  $('state').textContent='IT IS '+Math.max(0,DR.gap-2).toFixed(0)+' m BEHIND YOU';$('state').style.color='#f44';$('danger').style.opacity=Math.max(0,Math.min(.9,1-DR.gap/24));
  DR.ht-=dt;if(DR.ht<=0){DR.ht=Math.max(.3,DR.gap/22);sfx.heart(.5);if(R()<.2)sfx.screech();}
  if(DR.gap<2.4){driveDeath();return;}
  if(DR.x>440){DR.phase=1;DR.mx=DR.x+100;DR.mlat=0;sfx.screech();msg('IT CUT THROUGH THE TREES — IT IS ON THE ROAD AHEAD. RAM IT. DO NOT BRAKE!',5);}}
 else if(DR.phase===1){DR.mx-=11*dt;DR.mlat+=(DR.lat-DR.mlat)*Math.min(1,dt*.9);mon.position.set(DR.mx,0,RD.z+DR.mlat);mon.rotation.y=-Math.PI/2;M.phase+=11*dt*2.5;animGallop(M.phase);
  $('state').textContent='RAM IT';$('danger').style.opacity=.3;const dxm=DR.mx-DR.x;
  if(dxm<3.2&&dxm>-1&&Math.abs(DR.mlat-DR.lat)<2.1){if(DR.v>=13){monDead=true;killWay='truck';DR.phase=2;DR.v*=.55;DR.shake=2.2;mon.position.set(DR.x-3,0,RD.z+DR.mlat);M.deadT=1.6;sfx.crash();sfx.die();truckKillCut();$('danger').style.opacity=0;msg('You hit it at full speed. Something heavy goes under the wheels.',5);}else{driveDeath();return;}}
  else if(dxm<-2){DR.phase=0;DR.gap=8;msg('You missed it — it is right behind you!',2.5);}}
 else{$('state').textContent='THE ROAD IS QUIET';$('state').style.color='#888';}
 const sh=DR.shake*.05+DR.v*.0006;camera.position.set(DR.x+rr(-sh,sh),1.78+rr(-sh,sh),RD.z+DR.lat+rr(-sh,sh));camera.rotation.set(rr(-sh,sh)*.4,-Math.PI/2-st*.06,st*.025);cab.userData.sw.rotation.z=-st*.9;
 lamp.intensity=3.2+R()*.3;$('hand').textContent=Math.round(DR.v*3.6)+' km/h';pulse(DR,dt,.28,()=>sfx.hum(.12+DR.v/90));updAudioPos(1,0);
 if(DR.x>RD.len-30)win('truck');}
function driveDeath(){P.x=DR.x;P.z=RD.z+DR.lat;P.yaw=-Math.PI/2;P.pitch=0;endDrive();lamp.distance=24;caught();}

/* ---------- pickups (lying on the ground, no glow) ---------- */
const pickGroup=new T.Group();scene.add(pickGroup);let picks=[];
function makeKey(col){const g=new T.Group(),m=new T.MeshStandardMaterial({color:col,metalness:.85,roughness:.35});
 const ring=new T.Mesh(new T.TorusGeometry(.09,.022,8,16),m);ring.position.y=.16;g.add(ring);g.add(cyl(.018,.018,.3,0,-.07,0,m,8));g.add(bx(.09,.025,.02,.045,-.17,0,m));g.add(bx(.09,.025,.02,.045,-.1,0,m));
 g.rotation.x=Math.PI/2;const w=new T.Group();w.add(g);w.position.y=.03;return w;}
const NAMES={energy:'an energy drink',photo:'an old photograph',binoc:'binoculars',coin:'a silver coin',tape:'a cassette tape',candle:'a church candle',watch:'a pocket watch',cutters:'wire cutters',collar:'an old dog collar',ticket:'a conductor\u2019s ticket',toy:'a wind-up toy',band:'bandages',doll:'a cursed doll',pick:'a set of lockpicks',holy:'a flask of holy water',nv:'a night-vision monocle',journal:'a watchman\u2019s journal',cam:'the old flash camera',fire:'the firecrackers',flare:'the flare gun',salt:'the bag of salt',oil:'the lantern oil',battery:'the car battery',trap:'the bear trap',plank:'the plank',boots:'the soft boots',box:'the wind-up music box',map:'the caretaker\'s map',key:'the brass key',tkey:'the truck key',page:'the torn page',shovel:'the shovel',fuel:'the fuel can'};
function makePick(type){let g;
 if(type==='energy'){g=new T.Group();const cm=new T.MeshStandardMaterial({color:0x1fae3a,roughness:.32,metalness:.55,emissive:0x0a3a12,emissiveIntensity:.35}),tm=new T.MeshStandardMaterial({color:0xc8ccd2,roughness:.25,metalness:.9}),lm=new T.MeshStandardMaterial({color:0x101010,roughness:.4,metalness:.3});
  g.add(cyl(.034,.034,.13,0,.068,0,cm,18));g.add(cyl(.03,.034,.008,0,.137,0,tm,18));g.add(cyl(.032,.03,.006,0,.003,0,tm,18));g.add(cyl(.0345,.0345,.03,0,.07,0,lm,18));g.rotation.z=.0;return g;}
 if(type==='map'){g=new T.Group();const p=new T.Mesh(org(new T.BoxGeometry(.34,.008,.44,4,1,5),.014,3,9),new T.MeshLambertMaterial({color:0xc8b88c}));p.position.y=.02;g.add(p);g.rotation.y=R()*6;return g;}
 if(type==='key')g=makeKey(0xb08a30);else if(type==='tkey')g=makeKey(0x8a939c);
 else if(type==='page'){g=new T.Group();const p=new T.Mesh(org(new T.BoxGeometry(.22,.006,.3,3,1,4),.012,R()*9,9),new T.MeshLambertMaterial({color:0xb8ae94}));p.position.y=.02;g.add(p);}
 else if(type==='fire'){g=new T.Group();const rm=new T.MeshStandardMaterial({color:0x9a1a12,roughness:.6});for(let i=0;i<4;i++){const c=cyl(.018,.018,.13,(i-1.5)*.04,.02,0,rm,8);c.rotation.z=Math.PI/2;g.add(c);}g.add(limb(V(-.08,.02,0),V(-.16,.04,.04),.003,.003,blackM,3));}
 else if(type==='holy'){g=new T.Group();const gm=new T.MeshStandardMaterial({color:0x8fb0c8,roughness:.1,metalness:.1,transparent:true,opacity:.75});g.add(cyl(.045,.05,.14,0,.07,0,gm,12));g.add(cyl(.016,.02,.05,0,.165,0,gm,8));g.add(bx(.012,.05,.004,0,.08,.05,new T.MeshStandardMaterial({color:0xc8b070,metalness:.8,roughness:.3})));g.add(bx(.03,.012,.004,0,.09,.05,new T.MeshStandardMaterial({color:0xc8b070,metalness:.8,roughness:.3})));g.rotation.z=1.4;g.position.y=.05;}
 else if(type==='nv'){g=new T.Group();const m=new T.MeshStandardMaterial({color:0x1d221a,roughness:.5,metalness:.4});const t=cyl(.03,.035,.14,0,.04,0,m,12);t.rotation.z=Math.PI/2;g.add(t);g.add(bx(.06,.05,.05,-.05,.05,0,m));const l=cyl(.024,.024,.005,.072,.04,0,new T.MeshStandardMaterial({color:0x103020,emissive:0x0a2a10,roughness:.1}),12);l.rotation.z=Math.PI/2;g.add(l);g.rotation.y=R()*6;}
 else if(type==='photo'){g=new T.Group();const t=new T.Mesh(new T.PlaneGeometry(.13,.1),new T.MeshLambertMaterial({color:0xd8c8a0,side:T.DoubleSide}));t.rotation.x=-Math.PI/2;t.position.y=.012;g.add(t);g.rotation.y=R()*6;}
 else if(type==='binoc'){g=new T.Group();[-1,1].forEach(sd=>{const c=cyl(.035,.04,.14,sd*.045,.04,0,blackM,10);c.rotation.x=Math.PI/2;g.add(c);});g.rotation.y=R()*6;}
 else if(type==='coin'){g=new T.Group();g.add(cyl(.06,.06,.012,0,.02,0,new T.MeshStandardMaterial({color:0xc8ccd0,metalness:.9,roughness:.25}),12));}
 else if(type==='tape'){g=new T.Group();g.add(bx(.11,.022,.07,0,.012,0,new T.MeshStandardMaterial({color:0x151515,roughness:.5})));g.add(bx(.08,.024,.03,0,.013,-.01,new T.MeshStandardMaterial({color:0xd8d0b8})));g.rotation.y=R()*6;}
 else if(type==='candle'){g=new T.Group();g.add(cyl(.035,.04,.22,0,.11,0,new T.MeshStandardMaterial({color:0xe8e0c8,roughness:.6}),8));g.rotation.z=1.3;g.position.y=.04;}
 else if(type==='watch'){g=new T.Group();const w=cyl(.05,.05,.016,0,.01,0,new T.MeshStandardMaterial({color:0xc89a40,metalness:.9,roughness:.3}),14);g.add(w);}
 else if(type==='cutters'){g=new T.Group();const rm=new T.MeshStandardMaterial({color:0x8a1a10,roughness:.6});const a=bx(.03,.015,.28,-.02,.01,0,rm);a.rotation.y=.12;g.add(a);const b=bx(.03,.015,.28,.02,.01,0,rm);b.rotation.y=-.12;g.add(b);g.add(bx(.05,.018,.08,0,.011,.17,ironM));g.rotation.y=R()*6;}
 else if(type==='collar'){g=new T.Group();const t=new T.Mesh(new T.TorusGeometry(.09,.016,6,16),new T.MeshStandardMaterial({color:0x7a1a12,roughness:.8}));t.rotation.x=Math.PI/2;t.position.y=.02;g.add(t);}
 else if(type==='ticket'){g=new T.Group();const t=new T.Mesh(new T.PlaneGeometry(.14,.07),new T.MeshLambertMaterial({color:0xd8c070,side:T.DoubleSide}));t.rotation.x=-Math.PI/2;t.position.y=.012;g.add(t);g.rotation.y=R()*6;}
 else if(type==='toy'){g=new T.Group();g.add(bx(.12,.1,.16,0,.05,0,new T.MeshStandardMaterial({color:0x8a2a1a,metalness:.4,roughness:.5})));g.add(bx(.07,.04,.008,0,.13,-.08,ironM));g.rotation.y=R()*6;}
 else if(type==='band'){g=new T.Group();const b=cyl(.05,.05,.07,0,.035,0,new T.MeshStandardMaterial({color:0xe8e0d0,roughness:1}),12);b.rotation.z=Math.PI/2;g.add(b);g.rotation.y=R()*6;}
 else if(type==='doll'){g=new T.Group();const cm=new T.MeshStandardMaterial({color:0xb8a890,roughness:.95}),dm=new T.MeshStandardMaterial({color:0x6a1a1a,roughness:.9});g.add(cyl(.05,.07,.16,0,.08,0,dm,8));const hh=new T.Mesh(new T.SphereGeometry(.055,10,8),cm);hh.position.y=.21;g.add(hh);[-1,1].forEach(sd=>{const e=new T.Mesh(new T.SphereGeometry(.012,6,5),blackM);e.position.set(sd*.02,.22,.05);g.add(e);});g.rotation.set(0,R()*6,1.2);g.position.y=.05;}
 else if(type==='pick'){g=new T.Group();const mm=new T.MeshStandardMaterial({color:0x9a9aa0,metalness:.9,roughness:.3});for(let k=0;k<3;k++){const r=cyl(.004,.004,.14,k*.012-.012,.01,0,mm,4);r.rotation.x=Math.PI/2;g.add(r);}g.add(bx(.05,.012,.04,0,.01,-.07,new T.MeshStandardMaterial({color:0x3a2a1a,roughness:.8})));g.rotation.y=R()*6;}
 else if(type==='journal'){g=new T.Group();g.add(bx(.2,.035,.27,0,.02,0,new T.MeshStandardMaterial({color:0x3a2416,roughness:.9})));g.add(bx(.19,.03,.255,.005,.022,0,new T.MeshStandardMaterial({color:0xd8ccaa,roughness:1})));g.rotation.y=R()*6;}
 else if(type==='cam'){g=new T.Group();const cm=new T.MeshStandardMaterial({color:0x161616,roughness:.5,metalness:.3});g.add(bx(.18,.11,.07,0,.06,0,cm));const ln=cyl(.03,.035,.05,0,.06,.05,new T.MeshStandardMaterial({color:0x0a0a0a,roughness:.2,metalness:.6}),12);ln.rotation.x=Math.PI/2;g.add(ln);g.add(bx(.07,.04,.04,.05,.13,0,new T.MeshStandardMaterial({color:0xcccccc,roughness:.3,metalness:.8})));g.rotation.y=R()*6;}
 else if(type==='flare'){g=new T.Group();const om=new T.MeshStandardMaterial({color:0xd0541a,roughness:.5});g.add(bx(.08,.05,.24,0,.03,0,om));const b=cyl(.028,.028,.18,0,.05,.16,om,10);b.rotation.x=Math.PI/2;g.add(b);g.add(bx(.05,.1,.05,0,.03,-.08,om));}
 else if(type==='salt'){g=new T.Group();const sk=new T.Mesh(org(new T.SphereGeometry(.12,10,8),.02,3,9),new T.MeshLambertMaterial({map:clothT,color:0xd8d0c0}));sk.scale.set(1,.7,1.2);sk.position.y=.08;g.add(sk);}
 else if(type==='oil'){g=new T.Group();g.add(cyl(.07,.07,.18,0,.09,0,rustM,12));g.add(cyl(.012,.02,.08,.04,.2,0,rustM,6));}
 else if(type==='battery'){g=new T.Group();g.add(bx(.3,.2,.18,0,.1,0,new T.MeshStandardMaterial({color:0x151515,roughness:.5})));g.add(cyl(.02,.02,.03,-.09,.21,0,new T.MeshStandardMaterial({color:0xaa2222}),8));g.add(cyl(.02,.02,.03,.09,.21,0,ironM,8));}
 else if(type==='trap'){g=new T.Group();const r1=new T.Mesh(new T.TorusGeometry(.2,.018,6,18),ironM);r1.rotation.x=Math.PI/2;r1.position.y=.03;g.add(r1);for(let i=0;i<10;i++){const a=i*.628,t=new T.Mesh(new T.ConeGeometry(.014,.07,4),ironM);t.position.set(Math.cos(a)*.2,.07,Math.sin(a)*.2);g.add(t);}g.add(cyl(.05,.05,.015,0,.02,0,rustM,8));}
 else if(type==='plank'){g=new T.Group();g.add(bx(1.5,.05,.18,0,.03,0,woodM));}
 else if(type==='boots'){g=new T.Group();[-.08,.08].forEach(x=>{const b=new T.Mesh(org(new T.SphereGeometry(.07,8,6),.02,x,9),new T.MeshLambertMaterial({color:0x1c1612}));b.scale.set(.8,.9,1.7);b.position.set(x,.06,0);g.add(b);});}
 else if(type==='box'){g=new T.Group();g.add(new T.Mesh(org(new T.BoxGeometry(.16,.1,.12,3,2,3),.006,4,9),woodM)).position;g.children[0].position.y=.05;const ck=cyl(.006,.006,.07,.1,.06,0,ironM,5);ck.rotation.z=Math.PI/2;g.add(ck);g.add(cyl(.012,.012,.02,.14,.06,0,ironM,6));}
 else if(type==='shovel'){g=new T.Group();const h=cyl(.02,.02,1,0,.035,0,woodM,8);h.rotation.z=Math.PI/2;g.add(h);g.add(bx(.26,.02,.2,.6,.03,0,ironM));}
 else{g=new T.Group();const can=new T.Mesh(org(new T.BoxGeometry(.3,.36,.16,3,3,2),.012,2,6),new T.MeshStandardMaterial({color:0x7a1812,roughness:.6}));can.position.y=.18;g.add(can);g.add(cyl(.03,.03,.08,.08,.4,0,ironM,8));}
 g.rotation.y=R()*6;return g;}

/* ---------- the monster ---------- */
const mon=new T.Group(),rig=new T.Group();mon.add(rig);mon.scale.setScalar(1.35);scene.add(mon);
const bloodSkinT=tex(512,(x,s2)=>{x.drawImage(skinT.image||skinT.source&&skinT.source.data,0,0,s2,s2);x.fillStyle='rgba(235,228,214,.78)';x.fillRect(0,0,s2,s2);
  speck(x,s2,2500,['#cfc6b6','#e8e2d6','#b8ae9c','#d9d0c0'],.5,2.4);
  const blob=(cx,cy,r,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(90,6,6,'+a+')');g.addColorStop(.6,'rgba(120,10,8,'+a*.7+')');g.addColorStop(1,'rgba(120,10,8,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();};
  for(let i=0;i<46;i++)blob(R()*s2,R()*s2,8+R()*42,.55+R()*.4);
  for(let i=0;i<60;i++){const cx=R()*s2,cy=R()*s2,L=20+R()*120,w=2+R()*5;x.strokeStyle='rgba('+(70+R()*50|0)+',4,4,'+(.5+R()*.4)+')';x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(cx,cy);x.quadraticCurveTo(cx+R()*10-5,cy+L*.5,cx+R()*8-4,cy+L);x.stroke();x.fillStyle=x.strokeStyle;x.beginPath();x.arc(cx+R()*8-4,cy+L,w*.9,0,7);x.fill();}
  for(let i=0;i<500;i++){x.fillStyle='rgba(100,6,6,'+(.4+R()*.5)+')';x.fillRect(R()*s2,R()*s2,1+R()*2,1+R()*2);}},0);
const skinM=new T.MeshStandardMaterial({map:bloodSkinT,normalMap:TK.nor,roughness:.5,metalness:0,color:0xd6cfc4});
const bellyM=new T.MeshStandardMaterial({map:bloodSkinT,normalMap:TK.nor,roughness:.4,color:0xcbbfb0});
const stainM=new T.MeshStandardMaterial({map:skinT,roughness:.4,color:0x2a0c0a});
const clawM=new T.MeshStandardMaterial({color:0x1c1612,roughness:.4});
const toothM=new T.MeshStandardMaterial({color:0xd6cc9c,roughness:.35});
const faceM=new T.MeshStandardMaterial({map:(()=>{try{const t=bloodSkinT.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3.2,3.2);t.needsUpdate=true;return t;}catch(e){return bloodSkinT;}})(),normalMap:TK.nor,roughness:.5,metalness:0,color:0xd6cfc4}),tearM=new T.MeshBasicMaterial({color:0x050303}),pupils=[],hairM=new T.MeshLambertMaterial({color:0x070606}),boneM=new T.MeshStandardMaterial({map:TS.map,normalMap:TK.nor,roughness:.8,color:0x4a443c});
const eyeM=new T.MeshStandardMaterial({color:0xd8dde8,emissive:0x59606c,roughness:.12});
function blob(r,sx,sy,sz,x,y,z,mat,amp,ws,hs){const g=new T.SphereGeometry(r,ws||18,hs||14);if(amp)org(g,amp,x*7+y*3+z,3.2/Math.max(r,.08)*.3);const m=new T.Mesh(g,mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);return m;}
function olimb(a,b,r0,r1,mat,seg){const m=limb(a,b,r0,r1,mat,seg||12);const p=m.geometry.attributes.position,L=a.distanceTo(b);for(let i=0;i<p.count;i++){const y=p.getY(i)/L+.5,k=1+Math.sin(y*3.14)*.22;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}m.geometry.computeVertexNormals();return m;}
// Bodies are grown as one continuous skin from blended volumes, then meshed — no visible balls and tubes.
const sm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;},ssub=(a,b,k)=>-sm(-a,b,k);
function cap(px,py,pz,ax,ay,az,bx2,by,bz,ra,rb){const ux=bx2-ax,uy=by-ay,uz=bz-az;let t=((px-ax)*ux+(py-ay)*uy+(pz-az)*uz)/(ux*ux+uy*uy+uz*uz);t=t<0?0:t>1?1:t;return Math.hypot(px-ax-ux*t,py-ay-uy*t,pz-az-uz*t)-(ra+(rb-ra)*t);}
function ell(px,py,pz,cx,cy,cz,rx,ry,rz){return (Math.hypot((px-cx)/rx,(py-cy)/ry,(pz-cz)/rz)-1)*Math.min(rx,ry,rz);}
function sdfMesh(f,lo,hi,res){const ck=CI_S++,sig=lo.join()+'|'+hi.join()+'|'+res,cc=CACHE&&CACHE.s&&CACHE.s[ck];if(cc&&cc.sig===sig){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(cc.p,3));g.setAttribute('uv',new T.BufferAttribute(cc.u,2));g.setAttribute('normal',new T.BufferAttribute(cc.n,3));g.setIndex(new T.BufferAttribute(cc.i,1));return g;}
 const g0=sdfMesh0(f,lo,hi,res);COUT.s[ck]={sig,p:g0.attributes.position.array.slice(),u:g0.attributes.uv.array.slice(),n:g0.attributes.normal.array.slice(),i:g0.index.array.slice()};return g0;}
function sdfMesh0(f,lo,hi,res){const nx=Math.ceil((hi[0]-lo[0])/res)+2,ny=Math.ceil((hi[1]-lo[1])/res)+2,nz=Math.ceil((hi[2]-lo[2])/res)+2,val=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)val[id(i,j,k)]=f(lo[0]+i*res,lo[1]+j*res,lo[2]+k*res);
 const vi=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],C=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],ED=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let sx=0,sy=0,sz=0,n=0;const v=[];for(let c=0;c<8;c++)v.push(val[id(i+C[c][0],j+C[c][1],k+C[c][2])]);
  for(const e of ED){const a=v[e[0]],b=v[e[1]];if((a<0)!==(b<0)){const t=a/(a-b),A=C[e[0]],B=C[e[1]];sx+=A[0]+(B[0]-A[0])*t;sy+=A[1]+(B[1]-A[1])*t;sz+=A[2]+(B[2]-A[2])*t;n++;}}
  if(n){vi[id(i,j,k)]=pos.length/3;pos.push(lo[0]+(i+sx/n)*res,lo[1]+(j+sy/n)*res,lo[2]+(k+sz/n)*res);}}
 const quad=(a,b,c,d,ax,sgn)=>{if(a<0||b<0||c<0||d<0)return;const p=q=>[pos[q*3],pos[q*3+1],pos[q*3+2]],A=p(a),B=p(b),Cc=p(c),u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],w=[Cc[0]-A[0],Cc[1]-A[1],Cc[2]-A[2]],nrm=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
  if(nrm[ax]*sgn>=0)idx.push(a,b,c,a,c,d);else idx.push(a,c,b,a,d,c);};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=val[id(i,j,k)];
  let b=val[id(i+1,j,k)];if((a<0)!==(b<0))quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],0,a<0?1:-1);
  b=val[id(i,j+1,k)];if((a<0)!==(b<0))quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],1,a<0?1:-1);
  b=val[id(i,j,k+1)];if((a<0)!==(b<0))quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],2,a<0?1:-1);}
 const uv=[];for(let q=0;q<pos.length;q+=3)uv.push(pos[q]*3+pos[q+2]*1.7,pos[q+1]*3+pos[q+2]*.9);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
const wrk=(x,y,z)=>(Math.sin(x*41)+Math.sin(y*37+1)+Math.sin(z*43+2))*.0032;
const gumM=new T.MeshStandardMaterial({color:0x2a090b,roughness:.25}),tongM=new T.MeshStandardMaterial({color:0x260a0c,roughness:.3});
const head=new T.Group(),arms=[],legs=[];let jaw;
// joints only: the scenes say where his face goes, and Long Elias (tlScene) puts a body behind it
(function(){const core=new T.Group();core.position.y=.05;rig.add(core);head.position.set(0,.6,.93);head.scale.setScalar(.8);core.add(head);jaw=new T.Group();jaw.position.set(0,-.1,.02);head.add(jaw);
 [-1,1].forEach(()=>{const e=new T.Mesh(new T.SphereGeometry(.0035,8,8),new T.MeshBasicMaterial({color:0xffffff,fog:false,toneMapped:false}));e.visible=false;head.add(e);pupils.push(e);});
 const jt=(p,o)=>{const q=new T.Group();q.position.copy(o);p.add(q);return q;},mk=(root,el,end,hk)=>{const G=jt(core,root),E=jt(G,el),fw=end.clone().sub(el);G.userData={e:E,s:Math.sign(root.x),ik:{L1:el.length(),L2:fw.length(),u0:el.clone().normalize(),f0:fw.normalize()}};if(hk)G.userData.f=jt(E,hk.clone().sub(el));return G;};
 [-1,1].forEach(s=>{arms.push(mk(V(s*.2,.5,.38),V(s*.24,-.17,.17),V(s*.33,-.6,.5)));legs.push(mk(V(s*.13,.42,-.58),V(s*.3,-.1,.12),V(s*.36,-.44,-.3),V(s*.34,-.35,-.16)));});})();
mon.traverse(o=>{if(o.isMesh)o.castShadow=true;});
/* ---------- zombies ---------- */
const zskinM=new T.MeshStandardMaterial({map:skinT,normalMap:TK.nor,roughness:.6,color:0x8a9482});
const clothM=new T.MeshLambertMaterial({map:clothT});
const ZG=(function(){
 const torso=sdfMesh((x,y,z)=>{let d=ell(x,y,z,0,1.25,0,.2,.27,.13);d=sm(d,ell(x,y,z,0,1.47,.01,.25,.1,.12),.08);d=sm(d,ell(x,y,z,0,1,0,.19,.14,.13),.08);d=sm(d,cap(x,y,z,0,1.5,0,0,1.64,.04,.05,.045),.04);return d+wrk(x,y,z)*2.5;},[-.34,.82,-.2],[.34,1.72,.22],.022);
 const hd=sdfMesh((x,y,z)=>{const ax=Math.abs(x);let d=ell(x,y,z,0,0,0,.115,.14,.13);d=sm(d,ell(x,y,z,0,-.08,.05,.08,.06,.07),.03);d=sm(d,ell(x,y,z,0,.06,.09,.09,.025,.04),.02);d=ssub(d,Math.hypot(ax-.05,y-.03,z-.115)-.036,.012);d=ssub(d,ell(x,y,z,0,-.09,.12,.055,.04,.05),.01);return d+wrk(x,y,z);},[-.16,-.18,-.16],[.16,.17,.17],.011);
 const leg=s=>sdfMesh((x,y,z)=>{let d=cap(x,y,z,0,0,0,s*.01,-.45,.05,.088,.066);d=sm(d,cap(x,y,z,s*.01,-.45,.05,s*.02,-.88,0,.066,.045),.03);d=sm(d,ell(x,y,z,s*.02,-.91,.07,.05,.036,.11),.03);return d+wrk(x,y,z)*2;},[-.14,-1,-.12],[.14,.11,.22],.02);
 const arm=s=>sdfMesh((x,y,z)=>{let d=cap(x,y,z,0,0,0,s*.02,-.08,.3,.058,.046);d=sm(d,cap(x,y,z,s*.02,-.08,.3,0,-.04,.6,.044,.03),.03);d=sm(d,ell(x,y,z,0,-.04,.66,.04,.02,.055),.02);for(let i=0;i<4;i++)d=sm(d,cap(x,y,z,(i-1.5)*.02,-.04,.69,(i-1.5)*.03,-.08,.79,.009,.004),.008);return d+wrk(x,y,z);},[-.1,-.16,-.08],[.1,.08,.82],.014);
 const hand=sdfMesh((x,y,z)=>{let d=cap(x,y,z,0,-.3,0,.03,.28,.04,.046,.033);d=sm(d,ell(x,y,z,.03,.32,.05,.046,.05,.03),.02);for(let i=0;i<4;i++)d=sm(d,cap(x,y,z,.03+(i-1.5)*.022,.35,.06,.03+(i-1.5)*.04,.46,.11+i*.008,.0095,.004),.008);d=sm(d,cap(x,y,z,.07,.3,.05,.11,.36,.08,.01,.005),.008);return d+wrk(x,y,z);},[-.08,-.34,-.07],[.14,.5,.17],.012);
 return {torso:torso,hd:hd,leg:[leg(-1),leg(1)],arm:[arm(-1),arm(1)],hand:hand};})();
function mkZombie(){const g=new T.Group(),u={face:{mouth:0,blink:0,fear:0},talk:0};[-1,1].forEach((s,i)=>{const L=new T.Group();L.position.set(s*.12,.95,0);L.add(new T.Mesh(ZG.leg[i],clothM));g.add(L);u[s<0?'ll':'rl']=L;const A=new T.Group();A.position.set(s*.27,1.45,0);A.add(new T.Mesh(ZG.arm[i],zskinM));g.add(A);u[s<0?'la':'ra']=A;});
 g.add(new T.Mesh(ZG.torso,clothM));const hd=new T.Group();hd.position.set(0,1.7,.05);hd.add(new T.Mesh(ZG.hd,zskinM));[-1,1].forEach(s=>{const so=new T.Mesh(new T.SphereGeometry(.03,8,6),blackM);so.position.set(s*.05,.03,.092);hd.add(so);const e=new T.Mesh(new T.SphereGeometry(.004,6,6),new T.MeshBasicMaterial({color:0xdfe6ff,toneMapped:false}));e.position.set(s*.05,.03,.123);hd.add(e);});
 const mo=new T.Mesh(new T.SphereGeometry(.04,8,6),blackM);mo.position.set(0,-.09,.085);hd.add(mo);hd.rotation.set(.25,0,.3);g.add(hd);u.hd=hd;g.userData=u;g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}

// ===================== real people (Voss, you, Old Tom) =====================
const HG=(function(){
 const head=sdfMesh((x,y,z)=>{const ax=Math.abs(x);let d=ell(x,y,z,0,.02,-.005,.098,.122,.112);
  d=sm(d,ell(x,y,z,0,-.065,.03,.082,.062,.082),.035);d=sm(d,ell(x,y,z,0,-.118,.06,.034,.026,.03),.02);
  d=sm(d,ell(ax,y,z,.058,-.015,.07,.032,.026,.03),.02);d=sm(d,ell(x,y,z,0,.046,.088,.082,.016,.03),.015);
  d=sm(d,cap(x,y,z,0,.03,.1,0,-.028,.13,.011,.017),.012);d=sm(d,ell(ax,y,z,.014,-.03,.122,.013,.01,.012),.008);
  d=sm(d,ell(ax,y,z,.099,.0,-.006,.014,.033,.024),.01);
  d=ssub(d,Math.hypot(ax-.038,y-.022,z-.098)-.02,.012);d=ssub(d,ell(x,y,z,0,-.068,.106,.028,.004,.02),.006);
  d=sm(d,cap(x,y,z,0,-.09,-.03,0,-.2,-.03,.045,.05),.04);return d+wrk(x,y,z)*.6;},[-.13,-.25,-.15],[.13,.16,.16],.0075);
 const hair=(beard)=>sdfMesh((x,y,z)=>{let d=ell(x,y,z,0,.035,-.012,.106,.13,.122);d=Math.max(d,-(y-.03+(z>.04?(z-.04)*-3:0)));d=Math.max(d,-(-(z-.07)));
  let h=Math.max(d,-ell(x,y,z,0,.02,-.005,.096,.12,.11));
  if(beard){let b=ell(x,y,z,0,-.085,.05,.09,.065,.082);b=Math.max(b,y+.035);b=Math.max(b,-ell(x,y,z,0,-.06,.03,.078,.058,.076));b=Math.min(b,cap(x,y,z,-.032,-.043,.118,.032,-.043,.118,.009,.009));b=Math.max(b,-(z-.0));h=Math.min(h,b);}
  return h;},[-.13,-.18,-.15],[.13,.18,.16],.0075);
 return {head:head,hair:hair(false),beard:hair(true)};})();
function humanize(g,o){o=o||{};const u=g.userData,skin=new T.MeshStandardMaterial({map:skinT,normalMap:TK.nor,color:o.skin||0xc9a28a,roughness:.62}),
  coat=new T.MeshStandardMaterial({map:clothT,color:o.coat||0x4a3a2c,roughness:.92,side:T.DoubleSide}),trou=new T.MeshStandardMaterial({map:clothT,color:o.trou||0x2a2a2c,roughness:.9}),
  boot=new T.MeshStandardMaterial({color:0x1a1410,roughness:.55}),hairM2=new T.MeshStandardMaterial({color:o.hair||0x5a5852,roughness:.95});
 g.traverse(m=>{if(!m.isMesh)return;if(m.geometry===ZG.torso)m.material=coat;else if(m.geometry===ZG.leg[0]||m.geometry===ZG.leg[1])m.material=trou;else if(m.geometry===ZG.arm[0]||m.geometry===ZG.arm[1])m.material=coat;});
 // head
 u.hd.children.forEach(c=>{c.visible=false;});u.hd.add(new T.Mesh(HG.head,skin));u.hd.add(new T.Mesh(o.beard?HG.beard:HG.hair,hairM2));
 const wm=new T.MeshStandardMaterial({color:0xe8e4dc,roughness:.3}),im=new T.MeshStandardMaterial({color:o.eye||0x4a5a6a,roughness:.3}),bk=new T.MeshBasicMaterial({color:0x050505});
 [-1,1].forEach(sd=>{const e=new T.Mesh(new T.SphereGeometry(.0125,10,8),wm);e.position.set(sd*.038,.022,.096);u.hd.add(e);const ir=new T.Mesh(new T.SphereGeometry(.0068,8,6),im);ir.position.set(sd*.038,.022,.107);u.hd.add(ir);const pp=new T.Mesh(new T.SphereGeometry(.0034,6,5),bk);pp.position.set(sd*.038,.022,.112);u.hd.add(pp);
  const br=bx(.034,.0075,.012,sd*.039,.047,.11,hairM2);br.rotation.z=sd*(o.angry?-.25:-.08);u.hd.add(br);});
 if(o.cap){const cm=new T.MeshStandardMaterial({map:clothT,color:0x2e2820,roughness:.95});const c=new T.Mesh(new T.SphereGeometry(.124,18,10,0,Math.PI*2,0,Math.PI/2),cm);c.scale.set(1,.9,1.06);c.position.set(0,.06,-.006);c.rotation.x=-.1;u.hd.add(c);const b=bx(.2,.014,.085,0,.07,.115,cm);b.rotation.x=.18;u.hd.add(b);}
 u.hd.rotation.set(o.stoop?.12:.04,0,0);
 // coat body, collar, boots, gloves
 const sk=new T.Mesh(new T.CylinderGeometry(.25,o.long?.32:.27,o.long?.85:.5,18,1,true),coat);sk.position.y=o.long?.95:1.12;sk.scale.z=.72;g.add(sk);
 const ch=new T.Mesh(new T.SphereGeometry(1,16,12),coat);ch.scale.set(.25,.3,.17);ch.position.set(0,1.28,.0);g.add(ch);
 const sh=new T.Mesh(new T.SphereGeometry(1,14,8),coat);sh.scale.set(.3,.09,.15);sh.position.set(0,1.46,0);g.add(sh);
 const co=new T.Mesh(new T.TorusGeometry(.075,.026,6,14),coat);co.rotation.x=Math.PI/2;co.position.set(0,1.58,.0);g.add(co);
 [u.ll,u.rl].forEach(L=>{L.add(bx(.12,.12,.26,0,-.9,.06,boot));});
 [u.la,u.ra].forEach(A=>{const gl=new T.Mesh(new T.SphereGeometry(.046,10,8),o.gloves?boot:skin);gl.scale.set(1,.75,1.5);gl.position.set(0,-.045,.7);A.add(gl);});
 if(o.shovel){const sv=new T.Group();sv.position.set(0,-.04,.7);const dir=new T.Vector3(0,-.41,.91).normalize();sv.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),dir);
  const wd=new T.MeshStandardMaterial({color:0x6a4a2a,roughness:.8}),mt=new T.MeshStandardMaterial({map:TR.map,color:0x7a6a5a,metalness:.6,roughness:.55});
  sv.add(cyl(.016,.018,1.3,0,-.4,0,wd,8));sv.add(bx(.22,.27,.018,0,-1.15,.02,mt));const tg=new T.Mesh(new T.TorusGeometry(.045,.01,6,12,Math.PI),wd);tg.position.y=.27;sv.add(tg);u.ra.add(sv);u.shovel=sv;}
 g.traverse(m=>{if(m.isMesh)m.castShadow=true;});return g;}
let CUT=null;const cv1=new T.Vector3(),cv2=new T.Vector3();
const ss=k=>k*k*(3-2*k),lerpV=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
function camAt(p,l){camera.position.set(p[0],p[1],p[2]);camera.lookAt(l[0],l[1],l[2]);}
function camMove(a,b,la,lb,k){const q=ss(k);camAt(lerpV(a,b,q),lerpV(la,lb||la,q));}
function playCut(shots,done){if(SHF.on)shiftDrop(false);CUT={shots:shots,i:0,t:0,done:done,prev:mode};mode='cut';document.body.classList.add('cine');lantern.visible=false;gunFP.visible=false;cab.visible=false;bfog.visible=false;
 $('prompt').style.display='none';$('down').style.display='none';$('danger').style.opacity=0;$('face').style.display='none';if(!cutL.parent)scene.add(cutL);cutL.intensity=0;CUT.pre=CUT.prev==='play'?.35:0;if(!CUT.pre){camera.fov=60;camera.updateProjectionMatrix();}$('cutfade').style.opacity=CUT.pre?0:1;$('skip').textContent=isTouch?'SKIP ›':'SPACE TO SKIP';if(!CUT.pre)startShot();}
function startShot(){const s=CUT.shots[CUT.i];CUT.t=0;cutL.intensity=0;camera.fov=s.fov||60;camera.updateProjectionMatrix();const e=$('sub');e.textContent=s.sub||'';e.style.opacity=s.sub?1:0;if(s.start)s.start();}
function updCut(dt){if(!CUT){mode='play';return;}if(CUT.pre>0){CUT.pre-=dt;$('cutfade').style.opacity=Math.min(1,1-CUT.pre/.35);if(CUT.pre<=0){CUT.pre=0;startShot();}return;}const s=CUT.shots[CUT.i];CUT.t+=dt;s.cam(Math.min(1,CUT.t/s.dur),CUT.t,dt);{const a=(s.shake===undefined?1:s.shake)*.0045,q=CUT.t;const C=CUT,ps=camera.position,jp=!C.cp||C.ci!==C.i||C.cp.distanceTo(ps)>1.1;if(jp){C.ci=C.i;C.cp=ps.clone();C.cq=camera.quaternion.clone();}else{const e=1-Math.exp(-dt*(s.lag||9));C.cp.lerp(ps,e);C.cq.slerp(camera.quaternion,e);ps.copy(C.cp);camera.quaternion.copy(C.cq);}const sd=C.i*3.7;ps.y+=Math.sin(q*1.6+sd)*a*1.1;ps.x+=sn(q*.55,sd)*a*1.6;camera.rotateX(sn(q*.9,sd+1)*a*1.7);camera.rotateY(sn(q*.7,sd+4)*a*1.9);camera.rotateZ(sn(q*.5,sd+7)*a*1.5);const fi=s.fi===undefined?.35:s.fi,fo=s.fo===undefined?.3:s.fo;$('cutfade').style.opacity=Math.max(fi?1-CUT.t/fi:0,fo?1-(s.dur-CUT.t)/fo:0,s.lid?s.lid(CUT.t):0,0);}if(s.sub2&&CUT.t>s.dur*.5&&$('sub').textContent!==s.sub2){$('sub').textContent=s.sub2;$('sub').style.opacity=1;}
 if(CUT.t>=s.dur){if(s.end)s.end();CUT.i++;if(CUT.i>=CUT.shots.length)endCut();else startShot();}}
function endCut(){const c=CUT;if(!c)return;CUT=null;cutL.intensity=0;$('cutfade').style.opacity=0;document.body.classList.remove('cine');$('sub').style.opacity=0;$('fade').style.opacity=0;camera.fov=OPT.fov;camera.updateProjectionMatrix();lantern.visible=true;if(c.done)c.done(c.prev);if(mode==='play')veilIn(.7);}
function skipCut(){if(!CUT)return;if(CUT.pre>0){CUT.pre=0;startShot();}const s=CUT.shots[CUT.i];if(s&&s.end)s.end();for(let i=CUT.i+1;i<CUT.shots.length;i++){if(CUT.shots[i].start)CUT.shots[i].start();if(CUT.shots[i].end)CUT.shots[i].end();}endCut();}
function tlHand(i,x,y,z,reach){const h=TL.ht[i];h.t.set(x,y,z);h.f=TL.tick;h.reach=reach;}
function poseRear(k,t){TL.rf=TL.tick;TL.rk=k;rig.rotation.set(0,0,0);rig.position.set(0,0,0);chest.rotation.set(0,0,0);head.rotation.set(-.3,0,0);STD.ak=0;standBody(k,t);standHead(k,t);ikPose(0,0,0,k,t);jaw.rotation.x=.3+Math.sin(t*1.7)*.08;}
const zombies=[];for(let i=0;i<3;i++){const g=mkZombie();g.visible=false;scene.add(g);zombies.push({g:g,state:'off',t:0,ph:R()*6,cd:0,x:0,z:0});}
// grabbing arms in the ground
const pl=mkZombie();{const coatM=new T.MeshStandardMaterial({map:clothT,color:0x3a3530,roughness:.9}),plSkin=new T.MeshStandardMaterial({map:skinT,normalMap:TK.nor,color:0xc8a890,roughness:.7});
 pl.traverse(o=>{if(!o.isMesh)return;if(o.material===clothM)o.material=coatM;else if(o.material===zskinM)o.material=plSkin;else o.visible=false;});
 const u=pl.userData;[u.la,u.ra].forEach(a=>a.traverse(o=>{if(o.isMesh)o.material=coatM;}));u.la.rotation.x=1.45;u.ra.rotation.x=1.2;const ln=new T.PointLight(0xffa860,1.6,12,1.4);ln.position.set(0,-.04,.66);u.ra.add(ln);const lg=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xffb060,transparent:true,depthWrite:false}));lg.scale.set(.5,.5,1);lg.position.copy(ln.position);u.ra.add(lg);pl.visible=false;scene.add(pl);}
humanize(pl,{coat:0x3a3530,hair:0x2a2018,skin:0xc8a890,long:1});
// a real person walking, one full stride (CMU Motion Capture Database, mocap.cs.cmu.edu, take 104_02). l/r: thigh, knee, arm; bob and sway of the hips
const WLK={lt:[.58,.58,.58,.56,.51,.43,.33,.24,.17,.11,.07,.02,-.05,-.13,-.21,-.27,-.33,-.39,-.45,-.47,-.45,-.36,-.22,-.05,.11,.24,.35,.43,.50,.55,.57,.58],lk:[.53,.55,.62,.69,.70,.64,.54,.44,.38,.35,.33,.29,.22,.14,.07,.03,-.01,-.03,-.04,-.00,.13,.35,.64,.91,1.12,1.23,1.24,1.17,1.04,.88,.72,.59],rt:[-.33,-.39,-.45,-.49,-.47,-.36,-.20,-.01,.15,.29,.38,.46,.51,.56,.58,.58,.56,.55,.54,.53,.48,.41,.31,.22,.14,.08,.03,-.03,-.11,-.18,-.23,-.28],rk:[.01,-.02,-.04,-.01,.12,.35,.66,.95,1.16,1.26,1.25,1.16,1.02,.85,.68,.53,.45,.46,.52,.59,.61,.56,.46,.37,.31,.27,.24,.18,.11,.05,.02,.01],la:[-.36,-.34,-.31,-.26,-.20,-.16,-.13,-.10,-.06,-.01,.04,.10,.14,.17,.19,.20,.20,.19,.16,.11,.05,-.01,-.06,-.10,-.13,-.17,-.20,-.24,-.27,-.31,-.34,-.35],ra:[.16,.16,.13,.09,.03,-.02,-.07,-.10,-.14,-.19,-.24,-.29,-.33,-.36,-.38,-.39,-.40,-.39,-.37,-.33,-.28,-.23,-.18,-.14,-.10,-.05,-.01,.04,.08,.11,.14,.15],b:[-.003,-.009,-.014,-.015,-.012,-.005,.002,.008,.011,.012,.010,.008,.005,.002,-.001,-.005,-.009,-.013,-.016,-.015,-.011,-.005,.003,.009,.012,.011,.009,.007,.006,.007,.006,.003],s:[-.022,-.018,-.014,-.008,-.002,.004,.011,.016,.020,.023,.025,.026,.026,.026,.026,.024,.022,.019,.015,.010,.004,-.003,-.009,-.014,-.019,-.023,-.026,-.028,-.029,-.029,-.028,-.025]};
function wlk(k,ph){const a=WLK[k],n=a.length,q=((ph/6.28319)%1+1)%1*n,i=q|0,f=q-i;return a[i%n]*(1-f)+a[(i+1)%n]*f;}
function wlkLegs(u,ph,m){u.ll.rotation.x=-wlk('lt',ph)*m;u.rl.rotation.x=-wlk('rt',ph)*m;u.km={ll:Math.max(0,wlk('lk',ph)-.05)*(.55+.45*m),rl:Math.max(0,wlk('rk',ph)-.05)*(.55+.45*m),t:performance.now()};}
function plWalk(ph){const u=pl.userData;wlkLegs(u,ph,.92);u.la.rotation.x=1.45-wlk('la',ph)*.32;u.ra.rotation.x=1.2-wlk('ra',ph)*.26;pl.position.y=wlk('b',ph)*1.1+.008;pl.rotation.z=wlk('s',ph)*.7;}
const voss=mkZombie();{const vm=new T.MeshStandardMaterial({map:clothT,color:0x55504a,roughness:.9}),vs=new T.MeshStandardMaterial({map:skinT,color:0xb09888,roughness:.7});voss.traverse(o=>{if(!o.isMesh)return;if(o.material===clothM)o.material=vm;else if(o.material===zskinM)o.material=vs;else o.visible=false;});humanize(voss,{beard:1,cap:1,long:1,gloves:1,shovel:1,stoop:1,angry:1,coat:0x3e3226,hair:0x5e5c58,skin:0xc09684,eye:0x5a6a5a});voss.userData.la.rotation.x=1.45;voss.userData.ra.rotation.x=1.15;voss.visible=false;scene.add(voss);}
const gArm=new T.Group();gArm.userData.t=0;gArm.visible=false;scene.add(gArm);
const hands=[];
for(let i=0;i<9;i++){const g=new T.Group();g.scale.setScalar(1.5);g.add(new T.Mesh(ZG.hand,zskinM));g.visible=false;scene.add(g);hands.push({g:g,x:0,z:0,on:false,cd:0,up:0});}
gArm.scale.setScalar(2.2);gArm.add(new T.Mesh(ZG.hand,zskinM));
// blood
const BN=80,bpos=new Float32Array(BN*3),bvel=[];for(let i=0;i<BN;i++){bpos[i*3+1]=-10;bvel.push(V(0,0,0));}
const bgeo=new T.BufferGeometry();bgeo.setAttribute('position',new T.BufferAttribute(bpos,3));
const bpts=new T.Points(bgeo,new T.PointsMaterial({color:0x2c0303,size:.034,map:tex(32,(x,s2)=>{x.clearRect(0,0,s2,s2);x.fillStyle='#fff';x.beginPath();x.arc(s2/2,s2/2,s2/2-1,0,7);x.fill();},0),alphaTest:.5,transparent:true}));bpts.frustumCulled=false;scene.add(bpts);let bi=0;
function bleed(x,y,z,n,pw){for(let k=0;k<n;k++){bi=(bi+1)%BN;bpos[bi*3]=x;bpos[bi*3+1]=y;bpos[bi*3+2]=z;bvel[bi].set(rr(-1,1)*pw,rr(.3,1.4)*pw,rr(-1,1)*pw);}}
const pool=new T.Mesh(org(new T.CircleGeometry(1,22),.2,3,1.5),new T.MeshStandardMaterial({color:0x2c0404,roughness:.15}));pool.rotation.x=-Math.PI/2;pool.visible=false;scene.add(pool);
function splat(n){const b=$('blood');for(let i=0;i<n;i++){const d=document.createElement('div');d.className='bl';const s=rr(60,260);d.style.width=d.style.height=s+'px';d.style.left=rr(-5,95)+'%';d.style.top=rr(-5,90)+'%';d.style.opacity=rr(.6,.95);b.appendChild(d);
  if(R()<.6){const r=document.createElement('div');r.className='dr';r.style.left='calc('+d.style.left+' + '+(s/2)+'px)';r.style.top='calc('+d.style.top+' + '+(s*.6)+'px)';b.appendChild(r);const h=rr(80,340);setTimeout(()=>{r.style.height=h+'px';},30);}}}

/* ---------- audio ---------- */
const PANM=(mobile||(navigator.hardwareConcurrency||4)<=4)?'equalpower':'HRTF';let actx=null,master,nbuf,panner,wet,dist;
function silentWav(){const n=800,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}));}
// phones/tablets (and some Chromebooks) keep web audio silent until it is woken by a real tap/key; wake it on every input until it is running
function audioUnlock(){try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}try{if(!window.__SIL){const el=new Audio(silentWav());el.loop=true;el.setAttribute('playsinline','');window.__SIL=el;}const pr=window.__SIL.play();if(pr&&pr.catch)pr.catch(()=>{});}catch(e){}if(actx&&actx.state!=='running'&&actx.state!=='closed'){try{const r=actx.resume();if(r&&r.catch)r.catch(()=>{});}catch(e){}}}
['pointerdown','touchend','keydown','click'].forEach(ev=>addEventListener(ev,()=>{if(!actx||actx.state!=='running'||!window.__SIL)audioUnlock();},true));
let SHN=0;function sndHint(){if((SHN=(SHN+1)%40))return;try{let el=document.getElementById('sndhint');const bad=mode==='play'&&actx&&actx.state!=='running';const zero=mode==='play'&&VOL<.03;if(!el){el=document.createElement('div');el.id='sndhint';el.style.cssText='position:fixed;right:14px;bottom:14px;z-index:30;color:#e8dcc0;font:14px Georgia;background:rgba(0,0,0,.6);padding:6px 12px;border:1px solid #6a5a40;border-radius:4px;pointer-events:none;display:none';document.body.appendChild(el);}el.textContent=zero?'Sound is off — turn Volume up in the TAB menu':'No sound? Click or press any key';el.style.display=(bad||zero)?'block':'none';}catch(e){}}
// Sound check: the game listens to its own output, restarts broken sound and tells the player when the browser is blocking it.
const SND={an:null,t:0,bar:null,buf:new Float32Array(2048),bad:0};
SND.alt=false;try{SND.alt=localStorage.getItem('crawler_snd')==='1';}catch(e){}
function sndRoute(){if(!SND.out||!actx)return;SND.out.disconnect();if(SND.an)SND.out.connect(SND.an);if(SND.el){SND.el.pause();SND.el.srcObject=null;SND.el=null;}SND.ms=null;
 if(!SND.alt){SND.out.connect(actx.destination);return;}SND.ms=actx.createMediaStreamDestination();SND.out.connect(SND.ms);const el=new Audio();el.srcObject=SND.ms.stream;el.volume=1;SND.el=el;el.play().catch(()=>{SND.alt=false;sndRoute();});}
function sndPeak(){if(!SND.an)return 0;SND.an.getFloatTimeDomainData(SND.buf);let m=0;for(const v of SND.buf){if(!isFinite(v))return NaN;m=Math.max(m,Math.abs(v));}return m;}
function sndWatch(){const n=performance.now();if(n-SND.t<1000||!actx)return;SND.t=n;try{sndLoad(n);}catch(e){}if(SND.bad&&n-(SND.bt||0)>30000)SND.bad=0;
 if(Number.isNaN(sndPeak())&&SND.bad<3){SND.bad++;SND.bt=n;console.warn('sound restarted');const old=actx;actx=null;try{old.close();}catch(e){}initAudio();}
 if(actx&&actx.state==='running'&&(SND.stuck||0)<4){const same=actx.currentTime===SND.ct,dead=mode==='play'&&sndPeak()===0;SND.ct=actx.currentTime;SND.q=same||dead?(SND.q||0)+1:0;if(SND.q>=(same?3:6)){SND.q=0;SND.stuck=(SND.stuck||0)+1;SND.plain=true;sndRebuild(same?'clock stopped':'silent');}}
 const off=(mode==='play'||mode==='cut')&&actx&&actx.state!=='running';if(off&&!SND.bar){SND.bar=document.createElement('div');SND.bar.textContent='🔇 Sound is off. Click here to turn it on.';SND.bar.style.cssText='position:fixed;left:50%;top:16%;transform:translateX(-50%);z-index:50;background:#6e0d0d;color:#fff;font:16px Georgia;padding:10px 18px;border-radius:6px;cursor:pointer';SND.bar.onclick=()=>initAudio();document.body.appendChild(SND.bar);}else if(!off&&SND.bar){SND.bar.remove();SND.bar=null;}}
// Is the computer dropping sound? Counts gaps the browser reports, and time lost against the real clock.
function sndLoad(n){if(!actx||actx.state!=='running'||document.hidden){SND.w0=0;return;}const ps=actx.playbackStats||actx.playoutStats;let u=0;if(ps)u=ps.underrunDuration!==undefined?ps.underrunDuration:(ps.fallbackFramesDuration||0)/1000;
 if(SND.w0&&SND.wc===actx){const dw=(n-SND.w0)/1000,lost=Math.max(u-SND.u0,dw<3?dw-(actx.currentTime-SND.c0)-.25:0);if(lost>.03){SND.gaps=(SND.gaps||0)+1;SND.lost=(SND.lost||0)+lost;if((mode==='play'||mode==='js')&&(SND.gs=(SND.gs||0)+1)>=2&&!SND.lite){SND.lite=true;sndRebuild('computer too busy, light sound on');}}else if(SND.gs>0)SND.gs-=.2;}
 SND.w0=n;SND.wc=actx;SND.u0=u;SND.c0=actx.currentTime;const q=$('sndd');if(q)q.textContent='Sound check: '+(SND.gaps?SND.gaps+' gaps, '+SND.lost.toFixed(1)+' s lost':'no gaps')+(SND.lite?' · light sound on':'')+(ps?'':' · basic check');}
function sndRebuild(why){console.warn('sound restarted: '+why);const old=actx;actx=null;SND.ct=-1;try{old.close();}catch(e){}initAudio();if(typeof gaT!=='undefined')gaT=null;}
// N, or the button in the opening and on the pause screen: a brand new connection to the speakers, trying another way each time
function sndFix(){if(!actx){initAudio();return;}const n=SND.fx=((SND.fx||0)+1)%3;SND.alt=n===2;SND.plain=n!==0;SND.lite=true;if(VOL<.4){VOL=.9;const v=$('vol');if(v)v.value=.9;}sndRebuild('player asked');setTimeout(()=>{try{for(let i=0;i<3;i++)tone({f:[440,554,659][i],g:.35,dur:.4,at:i*.25});}catch(e){}},200);const t='🔊 Sound restarted (way '+(n+1)+'). Hear 3 beeps? If not, try again.';document.querySelectorAll('.sfix').forEach(b=>{b.textContent=t;});clearTimeout(SND.ft);SND.ft=setTimeout(()=>document.querySelectorAll('.sfix').forEach(b=>{b.textContent=b.dataset.t;}),7000);if(mode==='play')msg(t,5);}
function sndTest(){const o=$('sndr');initAudio();SND.n=(SND.n||0)+1;if(SND.n>1){SND.alt=!SND.alt;sndRoute();try{localStorage.setItem('crawler_snd',SND.alt?'1':'0');}catch(e){}}const way='Way '+(SND.alt?2:1)+' of 2. ';o.textContent='Playing…';if(VOL<.4){VOL=.9;const v=$('vol');if(v)v.value=.9;if(master)(AV&&(AV.gain.value=VOL),master.gain.value=VOL);try{localStorage.setItem('crawler_vol',VOL);}catch(e){}}
 let pk=0;setTimeout(()=>{try{for(let i=0;i<3;i++)tone({f:[440,554,659][i],g:.35,dur:.5,at:i*.3});}catch(e){}eliCry('get',{flat:1});setTimeout(()=>tlBell(.2),700);},250);const iv=setInterval(()=>{const p=sndPeak();if(p>pk)pk=p;},40);
 setTimeout(()=>{clearInterval(iv);o.textContent=way+(!actx||actx.state!=='running'?'Your browser is blocking the sound. Click TEST SOUND again.':pk>.02?'The game IS playing sound: 3 beeps and a voice. Heard nothing? Click TEST SOUND again and it will try the other way. If both are silent, your computer is muting it: turn up the volume, right-click this browser tab and choose “Unmute site”, and check that sound is not going to headphones or Bluetooth.':'The game could not make sound here. Reload the page and try again.');},3600);}
function initAudio(){if(actx){if(actx.state!=='running'&&actx.state!=='closed'){try{actx.resume();}catch(e){}}return;}audioUnlock();
 try{const AC=window.AudioContext||window.webkitAudioContext;try{actx=SND.plain&&!SND.lite?new AC():new AC({latencyHint:SND.lite?.35:.16});}catch(e){actx=new AC();}setTimeout(()=>{try{mvPreload();}catch(e){}},300);setTimeout(()=>{try{smpLoad();}catch(e){}},60);}catch(e){actx=null;return;}
 master=actx.createGain();master.gain.value=VOL;wet=actx.createGain();AMB=actx.createGain();AV=actx.createGain();AV.gain.value=VOL;AMB.connect(AV);try{const cp=actx.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=14;cp.ratio.value=3.5;cp.attack.value=.004;cp.release.value=.18;const lim=actx.createDynamicsCompressor();lim.threshold.value=-2;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.06;const hp=actx.createBiquadFilter();hp.type='highpass';hp.frequency.value=70;const pk=actx.createBiquadFilter();pk.type='peaking';pk.frequency.value=1900;pk.Q.value=.6;pk.gain.value=4.5;master.connect(hp);hp.connect(pk);pk.connect(cp);{const mk=actx.createGain();mk.gain.value=1.5;cp.connect(mk);mk.connect(lim);}SND.an=actx.createAnalyser();SND.an.fftSize=2048;lim.connect(SND.an);SND.out=lim;{const mk=actx.createGain();mk.gain.value=4.2;const lc=actx.createBiquadFilter();lc.type='highpass';lc.frequency.value=110;AV.connect(lc);lc.connect(mk);mk.connect(lim);}sndRoute();try{mkVerb(cp);}catch(e){}}catch(e){master.connect(actx.destination);AV.connect(actx.destination);}
 const sr=actx.sampleRate;nbuf=actx.createBuffer(1,sr*2,sr);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
 // cavernous reverb + a cold slap-back: everything unnatural goes through "wet"
 wet.connect(master);
 if(VERB)try{const w=actx.createGain();w.gain.value=.75;wet.connect(w);w.connect(VERB.cv);}catch(e){}
 const dl=actx.createDelay(1);dl.delayTime.value=.37;const fb=actx.createGain();fb.gain.value=.38;const lp=actx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1300;const eo=actx.createGain();eo.gain.value=.4;
 wet.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(eo);eo.connect(master);
 dist=actx.createWaveShaper();const cu=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cu[i]=Math.tanh(x*5);}dist.curve=cu;dist.connect(wet);
 panner=actx.createPanner();try{panner.panningModel=PANM;}catch(e){}panner.distanceModel='inverse';panner.refDistance=3;panner.rolloffFactor=.75;panner.connect(wet);
 const s=actx.createBufferSource();s.buffer=nbuf;s.loop=true;const f=actx.createBiquadFilter();f.type='bandpass';f.frequency.value=280;f.Q.value=.7;const g=actx.createGain();g.gain.value=.05;
 const lfo=actx.createOscillator(),lg=actx.createGain();lfo.frequency.value=.09;lg.gain.value=.03;lfo.connect(lg);lg.connect(g.gain);lfo.start();
 const lfo2=actx.createOscillator(),lg2=actx.createGain();lfo2.frequency.value=.05;lg2.gain.value=200;lfo2.connect(lg2);lg2.connect(f.frequency);lfo2.start();
 s.connect(f);f.connect(g);g.connect(AMB);s.start();
 mkRain();
 // sour, slowly beating drone
 [[41,.06],[43.6,.05],[61.5,.02],[277,.004],[293.3,.004],[554,.0018],[1109,.0009]].forEach((a,i)=>{const o=actx.createOscillator(),og=actx.createGain();o.frequency.value=a[0];og.gain.value=a[1];const l=actx.createOscillator(),ll=actx.createGain();l.frequency.value=.03+i*.017;ll.gain.value=a[1]*.8;l.connect(ll);ll.connect(og.gain);l.start();o.connect(og);og.connect(AMB);});
}
function env(g,t,a,peak,d){if(!isFinite(peak))peak=.1;if(!(d>0))d=.1;if(!(a>0))a=.005;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(peak,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);}
let VOICES=0;function vOK(o,cost){if(!actx||actx.state!=='running')return false;if(!isFinite(o.f)||!(o.dur>0)||!isFinite(o.g===undefined?1:o.g))return false;if(VOICES>(PANM==='HRTF'?70:44)&&(o.g||1)<.3)return false;VOICES+=cost;setTimeout(()=>{VOICES=Math.max(0,VOICES-cost);},((o.at||0)+o.dur+.5)*1000);return true;}
function nz(o){if(!vOK(o,1))return;const t=actx.currentTime+(o.at||0),s=actx.createBufferSource();s.buffer=nbuf;s.loop=true;const f=actx.createBiquadFilter();f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f,t);f.Q.value=o.q||1;
 if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.dur);const g=actx.createGain();env(g,t,o.a||.005,o.g,o.dur);s.connect(f);f.connect(g);g.connect(o.dest||master);s.start(t,R()*1.5);s.stop(t+o.dur+(o.a||0)+.1);}
function tone(o){if(!vOK(o,1))return;const t=actx.currentTime+(o.at||0),s=actx.createOscillator();s.type=o.type||'sine';s.frequency.setValueAtTime(o.f,t);if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+o.dur);
 if(o.vib){const v=actx.createOscillator(),vg=actx.createGain();v.frequency.value=o.vib;vg.gain.value=o.vd||40;v.connect(vg);vg.connect(s.frequency);v.start(t);v.stop(t+o.dur+.3);}
 const g=actx.createGain();env(g,t,o.a||.005,o.g,o.dur);s.connect(g);g.connect(o.dest||master);s.start(t);s.stop(t+o.dur+(o.a||0)+.1);}
// a throat: buzzing cords pushed through two or three formants, with breath
function vox(o){if(!vOK(o,2))return;const t=actx.currentTime+(o.at||0),s=actx.createOscillator();s.type='sawtooth';s.frequency.setValueAtTime(o.f,t);s.frequency.exponentialRampToValueAtTime(o.f2||o.f,t+o.dur);
 const v=actx.createOscillator(),vg=actx.createGain();v.frequency.value=o.vib||6;vg.gain.value=o.vd||o.f*.06;v.connect(vg);vg.connect(s.frequency);v.start(t);v.stop(t+o.dur+.4);
 const n=actx.createBufferSource();n.buffer=nbuf;n.loop=true;const ng=actx.createGain();ng.gain.value=o.br||.25;n.connect(ng);const g=actx.createGain();env(g,t,o.a||.08,o.g,o.dur);
 (o.fm||[600,1100]).forEach((fq,i)=>{const b=actx.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(fq,t);if(o.fm2)b.frequency.linearRampToValueAtTime(o.fm2[i],t+o.dur);b.Q.value=o.q||6;s.connect(b);ng.connect(b);b.connect(g);});
 g.connect(o.dest||wet);s.start(t);n.start(t,R());s.stop(t+o.dur+.3);n.stop(t+o.dur+.3);}
function pan(){if(!actx||!actx.createStereoPanner)return wet;const p=actx.createStereoPanner();p.pan.value=rr(-1,1);p.connect(wet);return p;}
const sfx={
 step(v,leaf,wetS){if(!wetS&&P.wade)wetS=true;if(!leaf&&!wetS&&SURF!=='grass'){const k=SURF;
  if(k==='gravel'){nz({f:1900,q:.6,g:v*1.5,dur:.13});nz({f:4300,q:1.2,g:v*.7,dur:.07,at:.02});for(let i=0;i<3;i++)nz({f:rr(3000,6000),q:4,g:v*.4,dur:.02,at:.01+i*.025});}
  else if(k==='wood'){tone({f:120,f2:70,g:v*1.3,dur:.1});nz({type:'lowpass',f:700,g:v*1.1,dur:.11});if(R()<.18)vox({f:rr(260,420),f2:rr(180,260),dur:.35,g:.05,fm:[700,1300],q:6,br:.4,at:.05});}
  else if(k==='stone'){nz({f:2600,q:3,g:v*1.1,dur:.045});tone({f:190,f2:150,g:v*.6,dur:.05});nz({f:5200,q:2,g:v*.35,dur:.03,at:.01});}
  else if(k==='corn'){nz({f:3600,q:.8,g:v*1.7,dur:.26});nz({f:1800,q:1,g:v*.6,dur:.2,at:.05});}
  else if(k==='snow'){nz({type:'lowpass',f:900,g:v*1.3,dur:.2});nz({f:2600,q:2,g:v*.25,dur:.14,at:.03});}
  return;}
  if(wetS){nz({f:900,f2:300,q:.7,g:.5,dur:.28});nz({f:3000,q:1,g:.2,dur:.12,at:.04});return;}nz({f:leaf?2600:rr(300,520),q:.8,g:leaf?.5:v,dur:leaf?.22:.11});if(leaf)nz({f:5200,q:2,g:.3,dur:.09,at:.05});},
 rattle(g,dest){const n=16+(R()*16|0);let t=0,gap=.026;for(let i=0;i<n;i++){nz({f:rr(500,950),q:6,g:(g||.6)*(1-i/n*.5),dur:.03,at:t,dest:dest||panner});tone({type:'square',f:rr(55,90),g:(g||.6)*.5,dur:.025,at:t,dest:dest||panner});t+=gap;gap*=1.085;}
  vox({f:70,f2:48,dur:1.2,g:(g||.6)*.5,fm:[420,900],br:.6,at:t*.5,dest:dest||panner});},
 breath(){vox({f:60,f2:52,dur:1.3,g:.3,a:.5,fm:[700,1500],br:1.2,q:2,dest:panner});vox({f:55,f2:45,dur:1.6,g:.3,a:.4,fm:[500,1100],br:1.2,q:2,at:1.6,dest:panner});},
 screech(){vox({f:rr(520,640),f2:rr(900,1300),dur:1,g:.9,a:.03,vib:rr(30,48),vd:140,fm:[1100,2500,3400],fm2:[1500,3000,3800],br:.5,q:4,dest:panner});vox({f:rr(770,930),f2:420,dur:1,g:.5,a:.03,vib:41,vd:200,fm:[900,2100],q:3,dest:panner});nz({f:2800,q:1.5,g:.4,dur:.9,dest:panner});if(distN){vox({f:rr(300,380),f2:rr(700,900),dur:.9,g:.35,a:.02,vib:37,vd:120,fm:[900,2200],q:3,dest:distN});nz({f:1500,q:.7,g:.45,dur:.7,dest:distN});}},
 scrabble(){nz({f:rr(900,1700),q:2,g:.6,dur:.05,dest:panner});tone({type:'square',f:rr(50,70),g:.3,dur:.04,dest:panner});},
 heart(v){tone({f:62,f2:40,g:v,dur:.13});tone({f:55,f2:38,g:v*.7,dur:.13,at:.19});},
 chime(){[880,1245,1661].forEach((f,i)=>tone({f:f,g:.16,dur:1.3,at:i*.1,dest:wet}));},
 paper(){nz({f:4000,q:.8,g:.2,dur:.18});nz({f:3000,q:.8,g:.15,dur:.15,at:.12});},
 clack(){tone({type:'triangle',f:1400,f2:500,g:.5,dur:.07,dest:wet});nz({f:2200,q:2,g:.4,dur:.06});},
 whoosh(){nz({f:500,f2:1500,q:1.2,g:.15,dur:.25,a:.08});},
 creak(){for(let i=0;i<7;i++)vox({f:rr(160,240),f2:rr(300,620),dur:.5,g:.3,a:.1,at:i*.55,fm:[900,2300],q:9,vib:9,vd:25});nz({f:900,q:8,g:.2,dur:4,a:.3,dest:wet});},
 thunder(){const n=R();nz({f:5000,q:.4,g:.32,dur:.22,at:.02});nz({f:1400,f2:400,q:.6,g:.34,dur:.9,a:.02,at:.06});nz({f:6000,f2:9000,q:.5,g:.04,dur:.5,a:.45,dest:wet});
  for(let i=0;i<5;i++)nz({type:'lowpass',f:rr(110,240),f2:rr(50,90),g:rr(.18,.32),dur:rr(1.6,3.4),a:rr(.1,.5),at:.35+i*rr(.35,.7)});tone({f:44,f2:26,g:.45,dur:2.6,a:.08,at:.3});nz({type:'lowpass',f:900,f2:150,g:.28,dur:.6,at:.45});},
 wail(){const d=pan(),f=rr(380,470);vox({f:f,f2:f*.62,dur:3.6,g:.16,a:1.3,vib:5,vd:16,fm:[700,1200,2600],fm2:[450,900,2400],q:7,br:.15,dest:d});},
 sob(){const d=pan();for(let i=0;i<5;i++){const f=rr(380,450);vox({f:f,f2:f*.8,dur:rr(.14,.3),g:.1,a:.03,at:i*rr(.3,.42),fm:[800,1400],q:6,br:.4,dest:d});}},
 whisper(){const d=pan();let t=0;const n=6+(R()*7|0);for(let i=0;i<n;i++){const du=rr(.07,.24);nz({f:rr(1800,3800),q:rr(3,7),g:rr(.06,.13),dur:du,a:.03,at:t,dest:d});t+=du+rr(.02,.1);}},
 musicbox(){const d=pan(),notes=[659,622,523,494,440,415,392];let t=0;for(let i=0;i<7;i++){const f=notes[(R()*notes.length)|0]*rr(.97,1.02);tone({f:f,f2:f*rr(.96,1),g:.05,dur:1.8,a:.004,at:t,dest:d});tone({type:'triangle',f:f*2.01,g:.014,dur:.7,at:t,dest:d});t+=rr(.3,.6)*(1+i*.16);}},
 laugh(){const d=pan();for(let i=0;i<7;i++)vox({f:rr(480,560)*(1-i*.05),f2:330,dur:.13,g:.09,a:.02,at:i*.2,fm:[850,1300],q:5,dest:d});},
 scrape(){const d=pan();nz({f:rr(1700,2300),f2:rr(2400,3100),q:14,g:.12,dur:2.2,a:.4,dest:d});nz({f:340,q:9,g:.1,dur:2.2,a:.4,dest:d});},
 knock(){const d=pan();[0,.42,.84].forEach(t=>{tone({f:95,f2:55,g:.3,dur:.14,at:t,dest:d});nz({f:300,q:2,g:.12,dur:.06,at:t,dest:d});});},
 behind(){nz({f:900,f2:1500,q:1.5,g:.16,dur:.9,a:.5});nz({f:1300,f2:600,q:1.5,g:.14,dur:1.2,a:.3,at:1.2});},
 groan(g,dest){const f=rr(72,104);vox({f:f,f2:f*rr(.6,.8),dur:rr(1.2,1.9),g:g||.5,a:.25,vib:rr(4,9),vd:7,fm:[rr(300,420),rr(850,1050),2300],fm2:[rr(500,650),rr(700,900),2100],q:5,br:.5,dest:dest||wet});},
 caw(){for(let i=0;i<3;i++)vox({f:rr(620,740),f2:470,dur:.2,g:.5,a:.01,at:i*.27,vib:60,vd:130,fm:[1400,2600],q:3,br:.8});nz({f:400,q:1,g:.2,dur:.5,at:.2});},
 cans(){for(let i=0;i<9;i++)tone({type:'square',f:rr(1800,3400),g:.12,dur:.05,at:i*rr(.04,.09),dest:wet});},
 bell(){[196,392.5,587,781,1010,1307].forEach((f,i)=>tone({f:f,f2:f*.995,g:.4/(i+1),dur:5,a:.004,vib:.7,vd:2,dest:wet}));nz({f:2500,q:3,g:.2,dur:.05});},
 crank(){nz({f:240,q:3,g:.5,dur:.12});tone({type:'sawtooth',f:55,f2:80,g:.3,dur:.3});},
 genStart(){tone({type:'sawtooth',f:30,f2:72,g:.5,dur:1.6,a:.3});nz({type:'lowpass',f:300,g:.4,dur:1.6,a:.2});},
 hum(v){tone({type:'sawtooth',f:58,g:v,dur:.5,a:.2});tone({type:'square',f:29,g:v*.6,dur:.5,a:.2});},
 dig(){nz({f:500,f2:160,q:1,g:.7,dur:.2});tone({f:80,f2:45,g:.5,dur:.15});nz({f:2400,q:1,g:.15,dur:.3,at:.25});},
 clunk(){tone({type:'square',f:120,f2:60,g:.3,dur:.08});nz({f:1800,q:3,g:.2,dur:.04});},
 engine(){for(let i=0;i<5;i++)tone({type:'sawtooth',f:rr(40,55),f2:30,g:.5,dur:.12,at:i*.12});nz({type:'lowpass',f:400,g:.4,dur:.6});},
 shot(){nz({type:'lowpass',f:5000,f2:200,g:1.6,dur:.45,a:.001});tone({f:110,f2:28,g:1.2,dur:.4});nz({f:700,q:.5,g:.5,dur:2,a:.01,dest:wet});tone({type:'square',f:900,f2:300,g:.2,dur:.08,at:.5});nz({f:2000,q:3,g:.25,dur:.06,at:.62});},
 zap(){for(let i=0;i<14;i++)nz({type:'highpass',f:rr(2000,5000),g:.5,dur:.05,at:i*.09+rr(0,.03)});tone({type:'sawtooth',f:100,g:.5,dur:1.4,vib:100,vd:60});tone({type:'square',f:50,g:.4,dur:1.4});},
 fall(){tone({f:90,f2:35,g:.9,dur:.25});nz({type:'lowpass',f:500,g:.6,dur:.3});},
 die(){vox({f:560,f2:95,dur:2.8,g:1,a:.03,vib:33,vd:150,fm:[1200,2600,3300],fm2:[450,900,2000],q:4,br:.6,dest:panner});vox({f:840,f2:120,dur:2.6,g:.5,a:.03,vib:27,vd:200,fm:[900,2000],fm2:[350,800],q:3,dest:panner});setTimeout(()=>sfx.rattle(.7),2400);},
 scare(){[311,415,466,622,740,932,1245,1480].forEach(f=>tone({type:'sawtooth',f:f,f2:f*rr(1.3,1.9),g:.4,dur:1.7,a:.008,vib:rr(20,45),vd:f*.12}));nz({type:'highpass',f:900,g:1,dur:1.7,a:.004});nz({type:'lowpass',f:320,g:1.4,dur:.5,a:.002});tone({f:64,f2:26,g:1.5,dur:1.5,a:.002});
  [410,620,890].forEach(f=>vox({f:f,f2:f*1.7,dur:1.5,g:.8,a:.02,vib:rr(25,50),vd:f*.15,fm:[1000,2400,3500],fm2:[1700,3100,4000],q:3,br:.6,dest:dist}));sfx.rattle(.9,master);},
 sting(g){g=g||1;[233,247,466,494,932,988].forEach(f=>tone({type:'sawtooth',f:f,f2:f*1.04,g:.3*g,dur:.9,a:.004,vib:9,vd:f*.03}));nz({type:'highpass',f:2500,g:.5*g,dur:.25,a:.002});tone({f:70,f2:30,g:1.1*g,dur:.6,a:.002});vox({f:900,f2:1500,dur:.7,g:.6*g,a:.01,vib:40,vd:150,fm:[1500,3000],q:3,dest:dist});},
 crash(){nz({type:'lowpass',f:2500,f2:200,g:1.4,dur:.5,a:.002});tone({f:90,f2:30,g:1.3,dur:.4,a:.002});for(let i=0;i<6;i++)tone({type:'square',f:rr(700,2600),g:.2,dur:.07,at:.05+i*.05});},
 bang(){nz({type:'highpass',f:900,g:.9,dur:.12,a:.001,dest:wet});tone({f:180,f2:60,g:.6,dur:.1});},
 siren(){tone({type:'sawtooth',f:420,f2:880,g:.18,dur:1.2,a:.1,dest:wet});tone({type:'sawtooth',f:880,f2:420,g:.18,dur:1.2,a:.05,at:1.3,dest:wet});},
 stat(){nz({f:2400,q:.6,g:.35,dur:1.4,a:.02});for(let i=0;i<5;i++)tone({type:'square',f:rr(700,1300),g:.05,dur:.08,at:i*.25});},
 scratch(){for(let i=0;i<6;i++)nz({f:rr(2600,4200),q:8,g:.25,dur:.06,at:i*rr(.05,.11),dest:panner});},
 sniff(){for(let i=0;i<3;i++)nz({f:1400,q:2,g:.3,dur:.12,a:.03,at:i*.18,dest:panner});},
 nuke(){nz({type:'lowpass',f:120,f2:30,g:1.8,dur:7,a:.05,at:.6});tone({f:40,f2:18,g:1.4,dur:6,a:.1,at:.6});nz({type:'lowpass',f:2000,f2:200,g:1,dur:2.5,a:.01,at:.6,dest:wet});},
 door(){vox({f:rr(170,230),f2:rr(330,520),dur:.75,g:.4,a:.1,fm:[900,2300],q:9,vib:9,vd:25});nz({f:900,q:8,g:.12,dur:.7,a:.1,dest:wet});},
 slam(){tone({f:80,f2:40,g:1.1,dur:.3,a:.002,dest:wet});nz({type:'lowpass',f:700,g:.9,dur:.2,a:.002,dest:wet});},
 tear(){nz({f:400,f2:3800,q:.7,g:1,dur:.7,a:.02});nz({type:'lowpass',f:200,g:.9,dur:.9,a:.01});tone({f:70,f2:25,g:1,dur:1});for(let i=0;i<5;i++)nz({f:rr(300,700),q:2,g:.6,dur:.09,at:.1+i*.1});nz({f:500,f2:200,q:.8,g:.5,dur:1.2,at:.6});}
};
Object.keys(sfx).forEach(k=>{const f=sfx[k];sfx[k]=function(){try{return f.apply(sfx,arguments);}catch(e){try{console.error('sfx '+k,e);}catch(_){}}};});
function updAudioPos(fx,fz){if(!actx)return;const L=actx.listener,p=camera.position;{const n=Math.hypot(fx,fz);if(!isFinite(n)||n<1e-4){fx=0;fz=-1;}else{fx/=n;fz/=n;}}if(!isFinite(p.x+p.y+p.z)||!isFinite(mon.position.x+mon.position.z))return;
 if(L.positionX){L.positionX.value=p.x;L.positionY.value=p.y;L.positionZ.value=p.z;L.forwardX.value=fx;L.forwardY.value=0;L.forwardZ.value=fz;L.upX.value=0;L.upY.value=1;L.upZ.value=0;}
 else{L.setPosition(p.x,p.y,p.z);L.setOrientation(fx,0,fz,0,1,0);}
 if(panner.positionX){panner.positionX.value=mon.position.x;panner.positionY.value=.5;panner.positionZ.value=mon.position.z;}else panner.setPosition(mon.position.x,.5,mon.position.z);}

const ghost=(function(){const t=tex(128,(x,s)=>{x.clearRect(0,0,s,s);x.fillStyle='#000';x.beginPath();x.ellipse(s/2,s*.16,s*.07,s*.09,0,0,7);x.fill();x.beginPath();x.moveTo(s*.4,s*.24);x.lineTo(s*.6,s*.24);x.lineTo(s*.64,s);x.lineTo(s*.36,s);x.fill();x.lineWidth=5;x.strokeStyle='#000';x.beginPath();x.moveTo(s*.41,s*.27);x.lineTo(s*.28,s*.74);x.moveTo(s*.59,s*.27);x.lineTo(s*.72,s*.74);x.stroke();x.fillStyle='#dfe6ff';x.beginPath();x.arc(s*.47,s*.15,2,0,7);x.arc(s*.53,s*.15,2,0,7);x.fill();},0);
 const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,opacity:0,depthWrite:false}));sp.scale.set(2.3,2.3,1);sp.visible=false;scene.add(sp);return sp;})();let ghostT=0;

/* ---------- story ---------- */
const STORY=[
['JOB ADVERT — FOLDED IN YOUR POCKET','NIGHT WATCHMAN WANTED — Hollow Rest Cemetery. One night. $400 cash at dawn. No questions. Ask for Mr. Voss.\n\nYou asked no questions. Voss walked you to the middle of the yard, said "whatever you hear tonight, do not answer it," and chained the gate behind him.'],
['WATCHMAN\'S LOG — THE ONE BEFORE YOU','11pm. Something is clicking out past the statue. Voss said foxes.\n1am. It is not foxes. It stopped clicking the moment my boot hit the gravel. It is LISTENING to me.\n2am. The gate is chained from the outside. He knew. He KNEW.\nIf you are reading this I am in the ground now. I am sorry about your ankles.'],
['THE COUNTY HERALD, 1987','GRAVEDIGGER BURIED ALIVE. Elias Marrow, 41, was digging beneath the old chapel when the vault roof came down. Caretaker Henry Voss told police the supports "just went." For nine nights the town heard the cemetery bell ring with no one at the rope. Then it stopped.'],
['SCRATCHED INSIDE A COFFIN LID','voss cut the props. i saw his boots. i saw what he was hiding down here.\nno light. roof too low to stand. so i crawl.\ni hear the rats before i feel them. i ate what was down here with me. it does not fill me. NOTHING FILLS ME.\ni can hear his heart from here.'],
['VOSS\'S DIARY','Margaret never ran away. I told the town she did. She is under the chapel floor, where I put her, and Marrow found her ring while he was shoring up the vault. He looked at me like he knew. So I cut the props. God forgive me, I cut them.\nIt dug itself out on the fortieth night. Eyes like milk, its body gone black as root, all spine and rib. It never walked upright again — but sometimes, when it is listening, it stands. It went straight past me — it cannot see — and took the dog, because the dog barked.\nSo I made a bargain with the dark. One watchman a season, and it stays inside the fence. The ones it does not finish do not lie still. They wait under the soil for anything warm.'],
['VOSS\'S DIARY — LAST PAGE','I am too old to keep feeding it. What I know:\n• It hunts by SOUND alone. The bell will drag it anywhere.\n• Water and wire will stop its heart — the flooded hollow, the breaker, all three generators running.\n• Marrow\'s shotgun is in the safe inside my shed. I buried the key in his empty grave. Two shells, close. The dead guard it. One of them wears my coat.\n• The gate is electric. The chapel tunnel has three brass locks, inside, by the altar. The truck wants fuel and its key — and if it follows you down the road, DO NOT BRAKE.']
];

/* ---------- state ---------- */
const DIFF=[{s:.88,h:.9,n:'Easy',m:5},{s:1,h:1.1,n:'Normal',m:7},{s:1.12,h:1.35,n:'Nightmare',m:10},{s:1,h:1,n:'Practice',m:4,practice:true},{s:.5,h:.75,n:'Tutorial',m:3,tut:true}];let D=DIFF[1];
const P={x:0,z:C-7,yaw:0,pitch:0,roll:0,sneak:false,stam:1,stepAcc:0,bob:0,h:1.6,down:false,need:0,src:null,gt:0,rise:0};
const M={state:'wander',target:V(0,0,-20),timer:0,phase:0,voice:2,stuck:0,detour:0,detSide:1,last:V(0,0,0),center:V(0,0,0),hp:2,stun:0,deadT:0,tw:0,twT:0,tilt:0,tiltT:0,tiltG:0,pause:0};
const inv={fire:0,flare:0,salt:0,oil:1,battery:false,c1:false,c2:false,trap:0,plank:0,boots:false,secret:false,box:0,map:false,shovel:false,safeKey:false,gun:false,ammo:0,fuel:false,tkey:false,pages:0};
let mode='menu',keys=0,stones=2,gens=0,noiseLvl=0,gate=0,gateOpening=false,elapsed=0,scareT=0,capture=false,heartT=0,eventT=30,flashT=0,msgT=0,gateHint=0,everLocked=false;
let monDead=false,killWay='',sel='stone',dug=false,safeOpen=false,breakerCd=0,bellCd=0,shotCd=0,muzzleT=0,actCur=null,actProg=0,splatDone=false,mx=.5,my=.5,late=false,kick=0,raise=0;
const proj={mesh:new T.Mesh(org(new T.SphereGeometry(.09,7,6),.04,1,10),stoneM),v:V(0,0,0),on:false};proj.mesh.visible=false;scene.add(proj.mesh);
function touchWords(t){return t.replace(/HOLD SPACE/g,'HOLD the BREATH button').replace(/MASH SPACE/g,'TAP USE fast').replace(/\bSPACE\b/g,'USE').replace(/\b[Pp]ress E\b/g,'tap USE').replace(/\bTAB\b|\bTab\b/g,'BAG').replace(/\bpress T\b/g,'tap THROW');}
function msg(t,d){if(t&&(DS.on||mode==='js'))return;if(isTouch&&t)t=touchWords(t);const e=$('msg');e.textContent=t;e.style.opacity=1;msgT=d||3;}
function objective(){if(TUT.on)return TUT.txt;if(HS.on)return HS.inf?'Open a door to get out.':'Find the way out of the hallway.';if(GH.on)return GH.end?'':GH.c>=GH.need?'FOUND 6 / 6. Ring the bell in the middle of the house.':'FOUND '+GH.c+' / 6. '+(GH.c===5&&!HS.doneG?'The last one is behind the wooden door.':'Search the rooms. The things you need glow a little.');if(CAT.on)return CAT.burned?'CATACOMBS — the ladder back up is at the west end':'CATACOMBS — find the coffin Elias was buried alive in (deepest chamber). It sleeps there. Burn it: the flare. Ladder out at the west end.';if(VB.on&&!VB.fall)return dug?'VOSS IS HUNTING YOU — lead him over Marrow’s open grave (or trap him)':'VOSS IS HUNTING YOU — dig Marrow’s grave open with the shovel, then lead him into it';if(mode==='drive')return 'DRIVE — W gas · A / D steer · do not slow down';if(nukeT>0)return '☢ IMPACT IN '+Math.ceil(nukeT)+'s — GET INSIDE A STONE CRYPT'+((inCrypt()||P.hidden)?'   ✔ you are under stone':'');if(P.down||P.hidden)return '';
 if(!inv.map)return 'Pick up the map lying on the path ahead (walk to it, press E)';
 if(dawnOn)return 'DAWN — the north gate is open. Walk out.';
 if(gens>=3)return gateOpening?'RUN through the gate!':'The gate has power — get to the north gate (top of the map)';
 if(keys>=3)return 'You have 3 brass keys — the tunnel hatch is inside the chapel (bottom-right of the Old Yard on your map)';
 if(inv.fuel&&inv.tkey)return 'You have fuel and the key — start the truck (east fence)';
 if(night===1&&elapsed<420&&gens===0&&keys===0&&!inv.fuel&&!inv.tkey)return 'GOAL: turn on the 3 generators ⚡ (marked on your map) to power the gate  ·  '+gens+'/3';
 if(night===1&&elapsed<420&&gens>0&&gens<3&&keys===0&&!inv.fuel&&!inv.tkey)return 'GOAL: turn on the other generators ⚡ '+gens+'/3 — they are loud, so make sure it is far away';
 const a=[];a.push('start generators ⚡'+gens+'/3');a.push('find brass keys 🗝'+keys+'/3');a.push(inv.fuel?'find the truck key':inv.tkey?'find the fuel can':'find fuel + truck key');
 return 'Escape: '+a.join('  ·  ')+'  ·  or survive until 6 AM   —   TAB = map · H = ask the dead';}
const TIPS=[[9,'It is blind. It only hears you. Watch the YOUR NOISE bar (top right).'],[30,'C = sneak (silent). Running (Shift) is very loud.'],[60,'T throws a stone. It goes to the sound instead of you.'],[100,'You can HIDE in stone coffins, the shed workbench and the chapel altar (press E).'],[150,'The red mark at the edge of the screen shows where its sounds come from.'],[210,'Hold F to raise the lantern and see farther. TAB opens your bag — every control is there.']];let tipI=0,objT=0,secT=70,behind=0,chapelSeen=false,graveSeen={};
const moths=[];for(let i=0;i<4;i++){const m=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0x6a6050,transparent:true,depthWrite:false}));m.scale.set(.012,.012,1);scene.add(m);moths.push(m);}
const bfog=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xdde4ee,transparent:true,opacity:0,depthWrite:false}));bfog.scale.set(.5,.35,1);bfog.position.set(0,-.12,-.55);bfog.visible=false;camera.add(bfog);
const benchMan=new T.Sprite(new T.SpriteMaterial({map:ghost.material.map,transparent:true,opacity:.9,depthWrite:false}));benchMan.scale.set(1.9,1.9,1);benchMan.position.set(2.3,1.05,20);scene.add(benchMan);
const bedArm=new T.Group();{const hm=new T.Mesh(ZG.hand,zskinM);hm.rotation.z=-Math.PI/2;bedArm.add(hm);bedArm.scale.setScalar(1.5);bedArm.position.set(COT.x-2.4,.18,COT.z-1.6);bedArm.visible=false;scene.add(bedArm);}let bedT=0;
const watcher=new T.Sprite(new T.SpriteMaterial({map:ghost.material.map,transparent:true,opacity:.96,depthWrite:false}));watcher.scale.set(2.5,2.5,1);watcher.visible=false;scene.add(watcher);let watchT=0;
function startWatcher(){const a=P.yaw+rr(-.5,.5);watcher.position.set(P.x-Math.sin(a)*15,1.25,P.z-Math.cos(a)*15);watcher.visible=true;watchT=50;}
const winFace=new T.Sprite(new T.SpriteMaterial({map:tex(64,(x,s)=>{x.clearRect(0,0,s,s);const g=x.createRadialGradient(s/2,s/2,2,s/2,s/2,s/2);g.addColorStop(0,'#d8d0c0');g.addColorStop(.75,'#8a8276');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(s/2,s/2,s*.34,s*.46,0,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.ellipse(s*.37,s*.4,s*.09,s*.11,0,0,7);x.ellipse(s*.63,s*.4,s*.09,s*.11,0,0,7);x.ellipse(s/2,s*.72,s*.14,s*.17,0,0,7);x.fill();},0),transparent:true,depthWrite:false}));winFace.scale.set(.75,.95,1);winFace.position.set(CH.x-4.15,3.2,CH.z+2.8);winFace.visible=false;scene.add(winFace);
function updProps(dt){if(benchMan.visible&&Math.hypot(P.x-2.3,P.z-20)<11){benchMan.visible=false;}
 if(!TH.bed&&elapsed>20&&Math.hypot(P.x-(COT.x-2.6),P.z-(COT.z-1.6))<2.4){TH.bed=1;bedT=1.6;bedArm.visible=true;sfx.sting(.6);}
 if(bedT>0){bedT-=dt;const k=bedT>1.3?(1.6-bedT)/.3:bedT<.4?bedT/.4:1;bedArm.position.x=COT.x-2.4+k*.8;if(bedT<=0)bedArm.visible=false;}
 if(MYGRAVE&&!TH.grave&&Math.hypot(P.x-MYGRAVE.x,P.z-MYGRAVE.z)<2.2){TH.grave=1;sfx.sting(.5);msg('The earth in front of this stone is freshly dug. The name on it is your job.',4.5);}
if(statueMesh){const gd=Math.hypot(P.x,P.z)||1,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if((-P.x*fx-P.z*fz)/gd<.45&&gd<26){let df=Math.atan2(P.x,P.z)-statueMesh.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));statueMesh.rotation.y+=df*Math.min(1,dt*.9);}}
 if(!TH.win&&P.x<CH.x-4.6&&Math.hypot(P.x-(CH.x-4.2),P.z-(CH.z+2.8))<8){TH.win=1;winT=1.7;winFace.visible=true;}
 if(winT>0){winT-=dt;winFace.material.opacity=Math.min(1,winT*2.5);if(winT<=0){winFace.visible=false;sfx.sting(.5);}}}
function updWatcher(dt){if(watchT<=0)return;watchT-=dt;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),gx=watcher.position.x-P.x,gz=watcher.position.z-P.z,gd=Math.hypot(gx,gz)||1;
 if((gx*fx+gz*fz)/gd<.35&&!P.hidden){watcher.position.x-=gx/gd*3.4*dt;watcher.position.z-=gz/gd*3.4*dt;}
 if(gd<2.2){watchT=0;faceFlash();}if(watchT<=0)watcher.visible=false;}

// ===================== SCARE DIRECTOR =====================
// Builds tension, sometimes kills every background sound, then hits, or does not. No fixed timer, no kind twice in a row.
const DIR={ten:0,thr:1,rest:45,hush:0,next:0,relief:0,fire:'',recent:[],big:55,st:null,yaw:0,spin:0,ctx:0};
const DIRP={door:.4,bag:.3,item:.28,turn:.34,paper:.42,hide:.4};
// Nothing you see may tell you what happens next: any setup can end in a scare, in nothing, or in a scare long after you have relaxed.
// SCRL.run remembers the last few results, so it never settles into a pattern, and "cold" scares come with no setup at all.
const SCRL={run:0,late:0,wait:0,cold:120,n:{hit:0,late:0,no:0,cold:0}};
const coldT=()=>38-Math.log(1-Math.random()*.97)*115/SCARE;
function scrReset(){Object.assign(SCRL,{run:0,late:0,wait:0,cold:coldT()+30});}
function scareRoll(p){const k=p*(SCRL.run>0?Math.pow(.6,SCRL.run):1+.2*Math.min(3,-SCRL.run)),hit=Math.random()<Math.min(.85,k);SCRL.run=hit?Math.max(1,SCRL.run+1):Math.min(-1,SCRL.run-1);if(hit){SCRL.n.hit++;return true;}if(SCRL.late<=0&&Math.random()<.36){SCRL.late=rr(2.5,17);SCRL.wait=12;SCRL.n.late++;}else SCRL.n.no++;return false;}
const anyFace=()=>jumpFace(Math.random()<.24?'drop':'fake');
// the quiet before a scare used to give it away. Now it usually does not come, and sometimes it comes for nothing
function preDip(v,t){}
function updScr(dt){if(SCRL.late>0){SCRL.late-=dt;if(SCRL.late<=0){if(dirOK()&&!EZ1&&!monDead&&!monIsClose(7)&&!CN.st&&!GSC.pp&&!GSC.ch){DIR.big=Math.max(DIR.big,24);DIR.rest=Math.max(DIR.rest,8);SCRL.cold=coldT();anyFace();}else if((SCRL.wait-=.5)>0)SCRL.late=.5;}}
 if(dirOK()){SCRL.cold-=dt;if(SCRL.cold<=0){SCRL.cold=coldT();if(!EZ1&&!D.practice&&!monDead&&!monIsClose(9)&&!CN.st&&!GSC.pp&&!GSC.ch){SCRL.n.cold++;SCRL.run=Math.max(1,SCRL.run+1);DIR.big=Math.max(DIR.big,26);DIR.rest=Math.max(DIR.rest,10);GSC.cd=Math.max(GSC.cd,12);anyFace();}}}}
function dirReset(){scrReset();lbReset();campReset();INTC.t=rr(110,230);Object.assign(DIR,{ten:0,thr:.7+Math.random()*.9,rest:rr(16,40),hush:0,next:0,relief:0,fire:'',st:null,big:rr(45,80),spin:0,ctx:0});ambLevel(1,.5);}
// rain: its own channel, so the quiet before a scare and loud noises never cut it off
let RNB=null,RNLP=null,RNT=0;function mkRain(){RNB=null;try{const sr=actx.sampleRate,L=7,X=.8,n=Math.floor(sr*L),x=Math.floor(sr*X),b=actx.createBuffer(2,n,sr);for(let c=0;c<2;c++){const raw=new Float32Array(n+x);let lp=0,hp=0;for(let i=0;i<raw.length;i++){const w=Math.random()*2-1;lp+=(w-lp)*.42;hp+=(lp-hp)*.05;raw[i]=(lp-hp)*.5;}
  for(let k=0;k<L*70;k++){const s=(Math.random()*raw.length)|0,f=1400+Math.random()*3800,a=.05+Math.random()*.16,d=sr*(.003+Math.random()*.007);for(let i=0;i<d*5&&s+i<raw.length;i++)raw[s+i]+=Math.sin(i/sr*6.283*f)*a*Math.exp(-i/d);}
  const o=b.getChannelData(c);for(let i=0;i<n;i++){if(i<x){const q=i/x;o[i]=raw[i]*Math.sqrt(q)+raw[n+i]*Math.sqrt(1-q);}else o[i]=raw[i];}}
 const s=actx.createBufferSource();s.buffer=b;s.loop=true;RNLP=actx.createBiquadFilter();RNLP.type='lowpass';RNLP.frequency.value=7500;RNB=actx.createGain();RNB.gain.value=0;s.connect(RNLP);RNLP.connect(RNB);RNB.connect(SND.out||master);s.start();}catch(e){}}
function rainTick(dt){if(!RNB||!actx||(RNT-=dt)>0)return;RNT=.2;const wet_=WX==='rain'&&!MOD.winter,ins=CAT.on||P.hidden||BLD.some(b=>P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1);const v=!wet_||FE.sil||DK.t>0?0:mode==='menu'?.10:CAT.on?.008:ins?.06:.12;RNB.gain.setTargetAtTime(v*VOL,actx.currentTime,.5);RNLP.frequency.setTargetAtTime(ins&&mode!=='menu'?1500:7500,actx.currentTime,.3);}
let AV=null;
// the background may dip before a scare but never cuts out while you play
function ambLevel(v,t){if(!AMB||!actx)return;if(DK.t>0){DK.nx=[Math.max(v,.5),t];return;}if(mode==='play'||mode==='js'||mode==='scare')v=Math.max(v,.5);try{AMB.gain.cancelScheduledValues(actx.currentTime);AMB.gain.setTargetAtTime(v,actx.currentTime,t);}catch(e){}}
function dirOK(){return mode==='play'&&!DS.on&&!LB.on&&!NK.on&&!SHF.on&&!DIR.st&&!P.down&&!P.hidden&&!UG.on&&(!CAT.on||GH.on)&&!GH.end&&!(GH.on&&GH.safeIn)&&!VB.on&&!TUT.on&&M.state!=='hunt';}
function dirBigOK(){return dirOK()&&!EZ1&&!D.practice&&!monDead&&!monIsClose(16)&&DIR.big<=0&&['wander','search'].includes(M.state);}
function monIsClose(d){return Math.hypot(mon.position.x-P.x,mon.position.z-P.z)<d;}
function dirAhead(d){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(let k=.6;k<=d;k+=.4)if(blocked(P.x+fx*k,P.z+fz*k,.4))return false;return true;}
function dirCalm(){DIR.ten=0;DIR.thr=.7+Math.random()*.9;DIR.rest=rr(12,48)/SCARE;DIR.hush=0;ambLevel(1,2.2);}
function dirPickBig(ctx){let a=ctx?['face','drop','face']:['drop','dark','stalker','face','dark','stalker'];a=a.filter(k=>!DIR.recent.includes(k));if(!a.length)a=['face','dark','drop'];const k=a[(Math.random()*a.length)|0];DIR.recent.push(k);if(DIR.recent.length>2)DIR.recent.shift();return k;}
function dirHit(ctx){dirCalm();if(dirBigOK()&&Math.random()<(ctx?.85:.75)){DIR.big=rr(95,210)/SCARE;const k=dirPickBig(ctx);if((k==='stalker'&&dirAhead(7.4))||(k==='dark'&&dirAhead(1.8))){dirStage(k);return;}jumpFace(k==='drop'?'drop':'fake');return;}DIR.fire='mini';}
// things YOU do can set it off: opening doors, grabbing items, closing the bag, spinning round
function dirDid(what){if(!dirOK()||DIR.rest>0||DIR.ctx>0||DIR.ten<DIR.thr*.5)return;if(Math.random()>DIRP[what]*Math.min(1.5,SCARE))return;DIR.ctx=6;if(!scareRoll(.8))return;setTimeout(()=>{if(dirOK())dirHit(what);},Math.random()<.14?rr(40,300):rr(900,9500));}
function dirUpd(dt){if(TUT.on)return;updScr(dt);DIR.big-=dt;DIR.ctx-=dt;let dy=P.yaw-DIR.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));DIR.yaw=P.yaw;DIR.spin=DIR.spin*Math.max(0,1-dt*2.2)+Math.abs(dy);if(DIR.spin>2.5){DIR.spin=0;dirDid('turn');}
 if(M.state==='hunt'){DIR.rest=Math.max(DIR.rest,rr(8,20));if(DIR.hush>0){DIR.hush=0;ambLevel(1,.3);}return;}
 if(DIR.rest>0){DIR.rest-=dt;return;}
 if(DIR.hush>0){DIR.hush-=dt;if(DIR.qz){eventT=Math.max(eventT,2.5);M.voice=Math.max(M.voice,1.2);}if(DIR.hush<=0){if(Math.random()<.34){ambLevel(1,3);if(Math.random()<.55)DIR.relief=rr(2.2,6.5);else dirCalm();}else dirHit('');}return;}
 if(DIR.relief>0){DIR.relief-=dt;if(DIR.relief<=0)dirHit('');return;}
 DIR.ten+=dt*(.024+.003*night+(P.sneak?.004:0)+(raise>.5?-.004:0))*SCARE;
 if(DIR.ten>=DIR.thr){if(Math.random()<.3)dirHit('');else{DIR.hush=rr(.4,14);DIR.qz=Math.random()<.2;}}}
// ===================== CROW AND DOOR SCARES =====================
// Stare at a crow and it stares back. Then it comes for your face. Sometimes something else comes after it.
const CROWS={c:null,t:0,need:2,cd:14,n:0,fly:null,eyes:null};
function crowEyes(){if(CROWS.eyes)return CROWS.eyes;const m=new T.MeshBasicMaterial({color:0xff2a10,fog:false,toneMapped:false}),e=new T.Group();[-1,1].forEach(s=>{const b=new T.Mesh(new T.SphereGeometry(.0072,10,8),m);b.position.set(s*.041,.103,.158);e.add(b);const q=new T.Mesh(new T.SphereGeometry(.0034,8,6),new T.MeshBasicMaterial({color:0}));q.position.set(s*.045,.104,.164);e.add(q);});const bm=new T.MeshStandardMaterial({color:0x35302a,roughness:.35}),rm=new T.MeshBasicMaterial({color:0x7a0d10});const up=new T.Mesh(new T.ConeGeometry(.024,.12,8),bm),lo=new T.Mesh(new T.ConeGeometry(.018,.1,8),bm),th=new T.Mesh(new T.SphereGeometry(.019,10,8),rm);up.position.set(0,.094,.236);up.rotation.x=Math.PI/2-.12;up.scale.set(1,1,.8);lo.position.set(0,.05,.222);lo.rotation.x=Math.PI/2+.5;th.position.set(0,.073,.186);th.scale.set(1,1,.6);const bk=new T.Group();bk.add(up,lo,th);bk.visible=false;e.add(bk);e.userData.bk=bk;for(let i=0;i<16;i++){const f=new T.Mesh(new T.ConeGeometry(.012,.07,4),new T.MeshLambertMaterial({color:i%2?0x15171c:0x0b0c10}));const a=i/16*6.283;f.position.set(Math.cos(a)*.062,.075+Math.sin(a)*.058,.09);f.rotation.set(-1.15-Math.sin(a)*.5,0,-Math.cos(a)*.55);bk.add(f);}e.visible=false;return CROWS.eyes=e;}
function crowOK(){return dirOK()||mode==='play'&&M.state==='hunt'&&!monIsClose(32)&&!DIR.st&&!P.down&&!P.hidden&&!UG.on&&!CAT.on&&!VB.on&&!SHF.on;}
function crowReset(){CROWS.c=null;CROWS.t=0;CROWS.cd=rr(8,20);CROWS.fly=null;if(CROWS.eyes)CROWS.eyes.userData.bk.visible=false;CROWS.n=0;if(CROWS.eyes)CROWS.eyes.visible=false;crows.forEach(c=>c.g.scale.setScalar(1));}
function crowDive(c,x,y,z,then){c.gone=true;c.fly=0;c.g.visible=true;c.g.userData.w.forEach(q=>q.visible=true);CROWS.fly={c,t:0,x,y,z,then,hit:0};if(crowEyes().parent!==c.g)c.g.add(crowEyes());crowEyes().visible=true;crowEyes().userData.bk.visible=true;try{sfx.caw();}catch(e){}}
function updCrowDive(dt){const F=CROWS.fly;F.t+=dt;const g=F.c.g,T1=.3,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),w=Math.sin(F.t*48)*1.05;g.userData.w[0].rotation.z=w;g.userData.w[1].rotation.z=-w;
 const cx=P.x+fx*.56,cz=P.z+fz*.56,cy=camera.position.y-.16;
 if(F.t<T1){const q=F.t/T1,e=q*q;g.position.set(F.x+(cx-F.x)*e,F.y+(cy-F.y)*e+Math.sin(q*Math.PI)*.25,F.z+(cz-F.z)*e);g.scale.setScalar(1+e*.7);g.rotation.set(0,Math.atan2(P.x-g.position.x,P.z-g.position.z),0);return;}
 if(!F.hit){F.hit=1;jsFlash(0);shakeT=1;try{buzz([90,40,120]);}catch(e){}try{sfx.scare();vox({f:900,f2:1700,dur:.55,g:.55,a:.002,vib:58,vd:320,fm:[1500,3100],q:2,br:.6,dest:distN||master});for(let i=0;i<7;i++)nz({type:'lowpass',f:900,g:.35,dur:.05,at:i*.055});}catch(e){}stat('scares',1);noiseLvl=.9;hear(P,20);caption('A CROW SCREAMS IN YOUR FACE');}
 const t=F.t-T1;if(t<.62){g.position.set(cx+Math.sin(t*41)*.09,cy+Math.sin(t*33)*.07,cz+Math.cos(t*37)*.06);g.rotation.set(-.08+Math.sin(t*29)*.16,Math.atan2(P.x-g.position.x,P.z-g.position.z)+Math.sin(t*31)*.2,Math.sin(t*37)*.28);jsOverlay().style.opacity=Math.max(0,.8-t*1.3);return;}
 if(t<2.4){const q=t-.62;g.position.set(cx-fx*q*7,cy+q*3.4,cz-fz*q*7);jsOverlay().style.opacity=0;if(F.then&&t>1.25){const f=F.then;F.then=null;f();}return;}
 g.visible=false;g.scale.setScalar(1);crowEyes().visible=false;crowEyes().userData.bk.visible=false;CROWS.fly=null;}
function crowStare(dt){if(CROWS.fly){updCrowDive(dt);return;}if(TUT.on||D.practice||monDead&&VB.on)return;CROWS.cd-=dt;const E=crowEyes();
 let best=null;if(crowOK()&&!monIsClose(9)){camera.getWorldDirection(cv1);for(const c of crows){if(c.gone)continue;const dx=c.x-camera.position.x,dy=c.h+.05-camera.position.y,dz=c.z-camera.position.z,d=Math.hypot(dx,dy,dz);if(d>13||d<1.2)continue;if((dx*cv1.x+dy*cv1.y+dz*cv1.z)/d>.982){best=c;break;}}}
 if(best!==CROWS.c){if(CROWS.c&&CROWS.t>.5)CROWS.t=Math.max(0,CROWS.t-dt*2);else{CROWS.c=best;CROWS.t=0;CROWS.need=rr(1.3,3.1);E.visible=false;}if(CROWS.t<=0){if(CROWS.hush){CROWS.hush=0;ambLevel(1,1.2);}CROWS.c=best;}return;}
 if(!best)return;CROWS.t+=dt;const c=best,k=Math.min(1,CROWS.t/.9);
 {const want=Math.atan2(P.x-c.x,P.z-c.z);let df=want-c.g.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));if(CROWS.t>.45)c.g.rotation.y+=df*Math.min(1,dt*(CROWS.t>.8?26:3));}
 if(CROWS.t>.8&&!E.visible){c.g.add(E);E.visible=true;CROWS.hush=1;preDip(.03,.25);try{nz({f:1700,q:7,g:.3,dur:.05});nz({f:1300,q:7,g:.25,dur:.05,at:.1});}catch(e){}}
 if(CROWS.t>.8)c.g.rotation.z=Math.sin(CROWS.t*3)*.05+.32*k*(CROWS.t>1.1?1:0);
 if(CROWS.t>CROWS.need){CROWS.hush=0;ambLevel(1,2.5);const go=CROWS.n===0||CROWS.cd<=0&&Math.random()<.72*Math.min(1.3,SCARE);CROWS.c=null;CROWS.t=0;c.g.rotation.z=0;
  if(!go){E.visible=false;c.gone=true;c.fly=.01;sfx.caw();return;}
  CROWS.n++;CROWS.cd=rr(35,90)/SCARE;const two=CROWS.n>1&&Math.random()<.34;crowDive(c,c.x,c.h,c.z,two?()=>{if(dirOK()&&!monIsClose(12))jumpFace('fake');}:null);dirCalm();DIR.big=Math.max(DIR.big,30);}}
// Opening a door: usually nothing. That is what makes the other times work.
const DSC={cd:18,n:0,on:null,recent:''};
function doorReset(){DSC.cd=rr(10,26);DSC.n=0;DSC.on=null;DSC.recent='';}
function doorTry(d){if(TUT.on||D.practice||monDead||CROWS.fly||DSC.on||DSC.cd>0||!dirOK()||monIsClose(14))return false;if(Math.random()>(DSC.n===0?.62:.36)*Math.min(1.5,SCARE))return false;
 let a=['there','slam','behind','crow'].filter(k=>k!==DSC.recent);if(DSC.n===0)a=['there','crow','there'];const k=a[(Math.random()*a.length)|0];DSC.recent=k;DSC.n++;DSC.cd=rr(45,120)/SCARE;doorStart(k,d);return true;}
function doorStart(k,d){const l=Math.hypot(d.x-P.x,d.z-P.z)||1,wide=Math.abs(d.b.x1-d.b.x0)>Math.abs(d.b.z1-d.b.z0),ux=wide?0:Math.sign(d.x-P.x)||1,uz=wide?Math.sign(d.z-P.z)||1:0;DSC.on={k,d,t:0,ux,uz,yaw:P.yaw,s:0,l,wait:rr(1.1,1.9)};dirCalm();DIR.big=Math.max(DIR.big,40);ambLevel(.02,.12);
 if(k==='there'){dirStage('door');const S=DIR.st;S.px=d.x+ux*1.05;S.pz=d.z+uz*1.05;S.dy=Math.atan2(-ux,-uz);}}
function doorScare(dt){DSC.cd-=dt;const S=DSC.on;if(!S)return;S.t+=dt;const t=S.t,d=S.d,end=()=>{DSC.on=null;ambLevel(1,2.4);};
 if(P.down||P.hidden||M.state==='hunt'&&S.k!=='there'){end();return;}
 if(S.k==='there'){if(t>.62&&!S.s){S.s=1;try{nz({f:1900,q:6,g:.45,dur:.07});}catch(e){}}if(t>S.wait||t>.7&&Math.hypot(d.x-P.x,d.z-P.z)<.7){end();if(DIR.st&&DIR.st.k==='door')dirStageEnd();if(!jumpFace('fake'))faceFlash();}else if(Math.hypot(d.x-P.x,d.z-P.z)>5){end();if(DIR.st&&DIR.st.k==='door')dirStageEnd();}return;}
 if(S.k==='slam'){if(t>.55&&!S.s){S.s=1;const nr=Math.hypot(d.x-P.x,d.z-P.z);if(nr>.75){setDoor(d,false);sfx.crash();shakeT=.8;jsFlash(0);setTimeout(()=>{const o=jsOverlay();o.style.transition='opacity .5s';o.style.opacity=0;},90);try{buzz(120);sfx.scare();}catch(e){}stat('scares',1);}else{end();return;}}if(t>1.5&&S.s===1){S.s=2;try{sfx.scratch();sfx.scratch();}catch(e){}caption('something scratches the other side');}if(t>3){end();}return;}
 if(S.k==='crow'){if(t>.5&&!S.s){S.s=1;const c=crows.find(c=>c.gone&&!c.fly)||crows[crows.length-1];if(c&&!CROWS.fly){c.g.rotation.set(0,0,0);crowDive(c,d.x+S.ux*1.3,1.5,d.z+S.uz*1.3,null);}end();}return;}
 // behind: the room is empty. The breath is not coming from the room.
 if(t>1.7&&!S.s){S.s=1;S.yaw=P.yaw;try{const q=makePan(P.x+Math.sin(P.yaw)*1.4,1.5,P.z+Math.cos(P.yaw)*1.4);vox({f:62,f2:50,dur:1.5,g:.5,a:.25,fm:[700,1500],br:1.3,q:2,dest:q||wet});}catch(e){}caption('breathing, right behind you');}
 if(S.s){let q=P.yaw-S.yaw;q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));if(q>1.75){end();if(!jumpFace('fake'))faceFlash();}else if(t>8)end();}}
// ===================== IT WEARS YOUR SHAPE =====================
// It stands with its back to you, in your coat, with a lantern that is not lit. Go near and it turns round.
const SHF={on:0,t:0,cd:80,n:0,un:0,call:0,tt:0,seen:0,off:[]};
function shiftReset(){shiftOff();SHF.cd=rr(35,60);SHF.n=0;brReset();MIM.cd=rr(35,60);}
function shiftOff(){if(!SHF.on)return;SHF.on=0;disOff();pl.visible=false;pl.scale.set(1,1,1);const u=pl.userData;u.hd.rotation.set(.04,0,0);u.face.mouth=0;u.face.fear=0;u.face.blink=0;SHF.off.forEach(o=>{o.visible=true;});SHF.off=[];if(!monDead)mon.visible=true;}
function shiftSpot(){for(let i=0;i<50;i++){const a=P.yaw+(R()<.5?-1:1)*rr(1.3,3.1),d=GH.on?rr(5.5,10):rr(10,15.5),x=P.x-Math.sin(a)*d,z=P.z-Math.cos(a)*d;if((GH.on?!inCatXZ(x,z)||!GH.reach[catCell(x,z)+'']:Math.abs(x)>H-3||Math.abs(z)>H-3)||blocked(x,z,.7)||!clearLine(P.x,P.z,x,z))continue;return{x,z};}return null;}
function shiftStart(q){q=q||shiftSpot();if(!q)return false;{const f=disPick();if(f&&!ghEye(q.x,q.z,.7)&&disStart(f,q))return true;}SHF.f='';SHF.on=1;SHF.t=0;SHF.tt=0;SHF.nx=0;SHF.un=0;SHF.seen=0;SHF.call=.8;SHF.n++;const u=pl.userData;pl.traverse(o=>{if((o.isLight||o.isSprite)&&o.visible){o.visible=false;SHF.off.push(o);}});
 pl.visible=true;pl.scale.set(1,1,1);pl.position.set(q.x,0,q.z);pl.rotation.set(0,Math.atan2(q.x-P.x,q.z-P.z),0);u.ll.rotation.x=u.rl.rotation.x=0;u.la.rotation.x=1.45;u.ra.rotation.x=1.2;u.hd.rotation.set(.12,0,0);u.face.blink=0;mon.position.set(q.x,0,q.z);mon.visible=false;return true;}
function shiftDrop(hunt){const x=pl.position.x,z=pl.position.z;shiftOff();mon.position.set(x,0,z);mon.rotation.y=Math.atan2(P.x-x,P.z-z);M.path=null;M.last.copy(mon.position);SHF.cd=rr(50,95);if(hunt){M.hd=M.hd||(GH.on?0:1);M.state=GH.on&&!M.hd?'search':'hunt';M.timer=6;M.center.set(P.x,0,P.z);M.target.set(P.x,0,P.z);M.wind=.7;shakeT=Math.max(shakeT,.5);caption('its bones snapping back');}else{M.state='wander';M.timer=0;M.voice=rr(5,9);}try{sfx.screech();for(let i=0;i<6;i++)nz({f:rr(900,2200),q:7,g:.4,dur:.05,at:i*.06,dest:panner});}catch(e){}}
function updShift(dt){if(SHF.f)return updDis(dt);SHF.t+=dt;const u=pl.userData,dx=P.x-pl.position.x,dz=P.z-pl.position.z,d=Math.hypot(dx,dz)||1,look=(-dx*-Math.sin(P.yaw)+-dz*-Math.cos(P.yaw))/d>.72,away=Math.atan2(-dx,-dz);
 if(M.state!=='wander'){shiftDrop(M.state==='hunt'||M.state==='search');return 99;}if(P.hidden||P.down||UG.on||(CAT.on&&!GH.on)){shiftDrop(false);return 99;}
 mon.position.set(pl.position.x,0,pl.position.z);
 if(!SHF.un){if(look)SHF.seen+=dt;SHF.call-=dt;if(SHF.call<=0&&SHF.t<24){SHF.call=rr(6,9);mimicVoice(pl.position.x,1.6,pl.position.z);if(!TH.shft){TH.shft=1;setTimeout(()=>{if(mode==='play'&&SHF.on)msg('That is your own voice.',3.5);},1600);}}
  let df=away-pl.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));pl.rotation.y+=df*Math.min(1,dt*1.5);u.hd.rotation.set(.12,Math.sin(SHF.t*.7)*.06,0);
  // every time you look away it is a little closer
  if(!look&&SHF.seen>.6){SHF.lt=(SHF.lt||0)+dt;if(SHF.lt>1.1&&d>7.6){SHF.lt=0;const x=pl.position.x+dx/d*1.5,z=pl.position.z+dz/d*1.5;if(!blocked(x,z,.5)){pl.position.x=x;pl.position.z=z;try{nz({type:'lowpass',f:500,g:.25,dur:.1,dest:panner});}catch(e){}}}}else SHF.lt=0;
  if(SHF.seen>1&&!TH.shf2){TH.shf2=1;msg('He is wearing your coat. His lantern is not lit.',4);}
  if(d<4.8){SHF.un=1;SHF.tt=0;ambLevel(.02,.15);caption('it has stopped breathing');}else if(SHF.t>32){ambLevel(1,2);shiftDrop(false);}return 99;}
 // it turns: the head first, much too far, then the rest of it
 SHF.tt+=dt;const t=SHF.tt,k=Math.min(1,t/1.15),e=k*k*(3-2*k);u.hd.rotation.set(.12-.2*e,e*2.75,Math.sin(e*3)*.35+(t>.5?Math.sin(t*47)*.05:0));u.face.mouth=Math.min(1,Math.max(0,t-.55)*1.6);u.face.fear=e;
 if(t>SHF.nx){SHF.nx=t+rr(.1,.22);try{nz({f:rr(1300,2400),q:7,g:.45,dur:.05,dest:panner});nz({type:'lowpass',f:400,g:.35,dur:.07,dest:panner});}catch(e2){}}
 if(t>.95){const q=Math.min(1,(t-.95)/.55);pl.scale.set(1-.12*q,1+.28*q+Math.sin(t*60)*.02,1-.12*q);u.la.rotation.x=1.45-q*1.3;u.ra.rotation.x=1.2-q*1.05;}
 if(d>7.6&&t<1.7){ambLevel(1,1.5);shiftDrop(true);msg('It is not you. RUN.',3);return 99;}
 if(t>1.75){ambLevel(1,2);duck(.4,()=>{try{eliCry('get',{g:1.4});smp('sting',1.1,{fix:1});camKick(12,.8,.35);}catch(e2){}});SHF.say=1;const x=pl.position.x,z=pl.position.z;shiftOff();mon.position.set(x,0,z);SHF.cd=rr(60,100);M.path=null;if(GH.on){hear(P,999);M.hd=1;M.state='hunt';M.wind=.9;shakeT=.6;tip('RUN!',1.6);SHF.say=0;return 99;}caught();SHF.say=0;return 1;}
 $('danger').style.opacity=e*.6;return 99;}
function shiftTick(dt){if(SHF.on)return;SHF.cd-=dt;if(SHF.cd>0||EZ1||D.practice||TUT.on||monDead||M.state!=='wander'||!dirOK()||CROWS.fly||DSC.on||pl.visible||!BM.crawler||pl.userData.skin===undefined||monIsClose(15)||M.calm>0)return;if(!shiftStart())SHF.cd=6;}
// ---------- it copies sounds: yours, the graveyard's, and your real voice if you let it listen ----------
const MIMK=['mm_hello','mm_over','mm_me','mm_help','mm_leave','mm_found'],MIMT={mm_hello:'“Hello? Is somebody there?”',mm_over:'“Hey. Over here.”',mm_me:'“It’s me. It’s only me.”',mm_help:'“Help me. Please.”',mm_leave:'“Don’t leave me out here.”',mm_found:'“I found a key. Come and look.”'};
const MIM={cd:45,i:0,last:''};
function mimicPlay(buf,x,y,z,rate,gain){if(!actx||!buf)return 0;rate=rate||rr(.90,1.06);const s=actx.createBufferSource(),v=actx.createGain(),p=makePan(x,y,z);s.buffer=buf;s.playbackRate.value=rate;v.gain.value=gain;try{const w=actx.createOscillator(),wg=actx.createGain();w.frequency.value=rr(.7,1.6);wg.gain.value=.012;w.connect(wg);wg.connect(s.playbackRate);w.start();w.stop(actx.currentTime+buf.duration/rate+.2);}catch(e){}s.connect(v);const ec=window.VFX&&window.VFX.echo(actx,rr(.26,.38),.24);if(ec){v.connect(ec.in);ec.out.connect(p||wet);ec.end(buf.duration/rate+2.5);}else v.connect(p||wet);s.start();return buf.duration/rate;}
function mimicClick(x,y,z,at){try{const p=makePan(x,y,z);for(let i=0;i<3;i++)nz({f:1900-i*250,q:8,g:.5,dur:.045,at:at+i*.09,dest:p||wet});}catch(e){}}
function mimicVoice(x,y,z){try{if(MIC.clips.length&&Math.random()<.6){const b=MIC.clips[(Math.random()*MIC.clips.length)|0],l=mimicPlay(b,x,y,z,.86,2.4);mimicClick(x,y,z,l+.15);caption('your own words, said back to you');return;}
 let k=MIMK[(Math.random()*MIMK.length)|0];if(k===MIM.last)k=MIMK[(MIMK.indexOf(k)+1)%MIMK.length];MIM.last=k;const b=MVB[k];if(!b||typeof b==='string'){MIMK.forEach(mvLoad);return;}const l=mimicPlay(b,x,y,z,0,2.2);mimicClick(x,y,z,l+.2);caption(MIMT[k]);}catch(e){}}
function mimicSound(){const x=mon.position.x,z=mon.position.z,y=1,d=makePan(x,y,z)||wet,k=['door','steps','crow','voice','voice','pick'][(Math.random()*6)|0];let l=1;try{
 if(k==='voice'){mimicVoice(x,y,z);return;}
 if(k==='door'){vox({f:200,f2:430,dur:.8,g:.9,a:.1,fm:[900,2300],q:9,vib:9,vd:25,dest:d});caption('a door opening');}
 if(k==='steps'){for(let i=0;i<5;i++)nz({type:'lowpass',f:620,g:.9,dur:.09,at:i*.5,dest:d});l=2.6;caption('footsteps like yours');}
 if(k==='crow'){for(let i=0;i<3;i++)vox({f:rr(600,700),f2:450,dur:.22,g:.9,a:.01,at:i*.3,vib:60,vd:130,fm:[1400,2600],q:3,br:.8,dest:d});caption('a crow');}
 if(k==='pick'){[660,990].forEach((f,i)=>tone({type:'triangle',f:f*.97,g:.4,dur:.4,at:i*.1,dest:d}));caption('someone picking something up');}
 mimicClick(x,y,z,l+.2);if(!TH.mim){TH.mim=1;setTimeout(()=>{if(mode==='play')msg('It copies sounds. A real sound never ends with a click.',5);},l*1000+1500);}}catch(e){}}
function mimicTick(dt){if(EZ1||TUT.on||monDead||D.practice||SHF.on||!dirOK()||M.state!=='wander')return;MIM.cd-=dt;if(MIM.cd<=0){const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);if(d<9||d>34){MIM.cd=4;return;}MIM.cd=rr(38,85);if(GH.on&&!HS.on&&Math.random()<.6&&lureStart())return;mimicSound();}}
// ---------- your microphone: off until you switch it on. Nothing is saved or sent anywhere. ----------
const MIC={on:false,st:null,src:null,pr:null,lv:0,fl:.006,hot:0,cd:0,clips:[],rec:null,q:0,say:''};
function micText(){document.querySelectorAll('.micb').forEach(b=>{b.textContent=MIC.on?'🎤 IT CAN HEAR YOU: ON':'🎤 LET IT HEAR YOU: OFF';b.setAttribute('aria-pressed',MIC.on);});document.querySelectorAll('.micr').forEach(b=>{b.textContent=MIC.say;});const l=$('nlbl');if(l)l.textContent=MIC.on?'YOUR NOISE 🎤':'YOUR NOISE';}
function micOff(){MIC.on=false;try{MIC.st&&MIC.st.getTracks().forEach(t=>t.stop());MIC.src&&MIC.src.disconnect();MIC.pr&&MIC.pr.disconnect();}catch(e){}MIC.st=MIC.src=MIC.pr=null;MIC.clips.length=0;MIC.rec=null;MIC.lv=0;}
async function micOn(){if(MIC.on)return true;try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw{name:'None'};initAudio();const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});MIC.st=st;MIC.src=actx.createMediaStreamSource(st);const pr=MIC.pr=actx.createScriptProcessor(2048,1,1),z=actx.createGain();z.gain.value=0;MIC.src.connect(pr);pr.connect(z);z.connect(actx.destination);pr.onaudioprocess=micData;st.getTracks().forEach(t=>t.onended=()=>{micOff();MIC.say='The microphone was unplugged or turned off.';micText();});MIC.on=true;MIC.say='On. Talk and it hears you. Nothing is saved or sent anywhere. Headphones work best.';return true;}
 catch(e){micOff();const n=e&&e.name;MIC.say=n==='NotAllowedError'?'The browser said no. If the page just reloaded, press this again. The game works fine without it.':n==='NotFoundError'?'No microphone was found.':'The microphone cannot be used here. The game works fine without it.';return false;}}
function micData(e){const a=e.inputBuffer.getChannelData(0);let s=0;for(let i=0;i<a.length;i+=2)s+=a[i]*a[i];const v=Math.sqrt(s/(a.length/2));MIC.lv=v;if(v<MIC.fl*2)MIC.fl+=(v-MIC.fl)*.03;else MIC.fl+=(v-MIC.fl)*.0015;MIC.fl=Math.max(.003,Math.min(.05,MIC.fl));let go=0;if(SND.an){SND.an.getFloatTimeDomainData(SND.buf);for(const x of SND.buf)go+=x*x;go=Math.sqrt(go/SND.buf.length)||0;}MIC.out=Math.max(go,(MIC.out||0)*.88);/* the game's own speakers must not count as your voice */const on=v>Math.max(.014,MIC.fl*3,MIC.out*.5);
 if(on){MIC.q=0;MIC.hot+=a.length/actx.sampleRate;}else{MIC.q+=a.length/actx.sampleRate;if(MIC.q>.3)MIC.hot=0;}
 if(mode!=='play'){MIC.rec=null;return;}if(on&&!MIC.rec)MIC.rec=[];if(MIC.rec){MIC.rec.push(new Float32Array(a));const L=MIC.rec.length*a.length/actx.sampleRate;if(MIC.q>.35||L>2.8){if(L-MIC.q>.4){const n=MIC.rec.length*a.length,b=actx.createBuffer(1,n,actx.sampleRate),o=b.getChannelData(0);let pk=.01;MIC.rec.forEach((c,i)=>{o.set(c,i*a.length);for(let j=0;j<c.length;j+=4)pk=Math.max(pk,Math.abs(c[j]));});const q=Math.min(12,.7/pk);for(let i=0;i<n;i++)o[i]*=q*Math.min(1,i/400,(n-i)/400);MIC.clips.push(b);if(MIC.clips.length>4)MIC.clips.shift();}MIC.rec=null;}}}
function micTick(dt){if(!MIC.on||mode!=='play')return;MIC.cd-=dt;if(MIC.hot<.1)return;const k=Math.min(1,(MIC.lv-MIC.fl*2)/.16);if(k<=0)return;noiseLvl=Math.max(noiseLvl,.25+k*.75);if(MIC.cd<=0){MIC.cd=.45;hear(P,9+k*27);if(!TH.mic){TH.mic=1;msg('It heard your voice. Your REAL voice.',4);}}}
document.addEventListener('click',async e=>{const b=e.target&&e.target.closest&&e.target.closest('.micb');if(!b)return;if(MIC.on){micOff();MIC.say='Off. It cannot hear you now.';try{localStorage.setItem('crawler_mic','0');}catch(x){}}else{MIC.say='Your browser will ask first.';micText();const ok=await micOn();try{localStorage.setItem('crawler_mic',ok?'1':'0');}catch(x){}}micText();});
// ===================== DYING =====================
// No torn screen: your legs go, you hit the ground, and you are still awake for a few seconds.
const DIE={off:[],on:0,t:0,k:'',x:0,z:0,s:0,dx:0,dz:0};
function lids(v){let e=$('lids');if(!e){if(v<=0)return;e=document.createElement('div');e.id='lids';e.innerHTML='<i></i><i></i>';document.body.appendChild(e);}e.style.display=v>0?'block':'none';const a=e.children;a[0].style.transform='translateY('+(-100+v*102)+'%)';a[1].style.transform='translateY('+(100-v*102)+'%)';}
function dieBlur(v,s){canvas.style.filter=v>.05||s<.98?'blur('+v.toFixed(1)+'px) saturate('+s.toFixed(2)+')':'';}
// your own lantern light, left behind on the floor
// the very lantern you were holding, on its side on the floor
function fallenLantern(){const g=new T.Group(),q=new T.Group(),bb=new T.Box3(),v=new T.Vector3();lantern.updateMatrixWorld(true);const iv=new T.Matrix4().copy(lantern.matrixWorld).invert(),bad=new Set();if(handFP)handFP.traverse(o=>bad.add(o));lantern.traverse(o=>{if(!o.isMesh||bad.has(o)||o.isSkinnedMesh||moths.includes(o))return;for(let a=o;a&&a!==lantern;a=a.parent)if(!a.visible)return;const m=new T.Mesh(o.geometry,o.material);m.matrixAutoUpdate=false;m.matrix.multiplyMatrices(iv,o.matrixWorld);q.add(m);o.geometry.computeBoundingBox();bb.union(o.geometry.boundingBox.clone().applyMatrix4(m.matrix));});
 bb.getSize(v);const s=.36/(v.y||1);bb.getCenter(v);q.position.copy(v).multiplyScalar(-s);q.scale.setScalar(s);g.add(q);return g;}
function dieLamp(x,y,z,i,c){lantern.updateMatrixWorld(true);if(!DIE.lp){DIE.lp=lamp.position.clone();DIE.lc=lamp.color.getHex();}lamp.position.set(x,y,z);lamp.parent.worldToLocal(lamp.position);lamp.intensity=i;lamp.color.setHex(c);lamp.shadow.needsUpdate=true;}
// ---- your own voice: you shout, beg and wake up out loud ----
const PLV={y_no:'No! No, no, no!',y_off:'Get off me! Get off! Get off!',y_please:'Please! Please, no! Don\u2019t!',y_help:'Help! Somebody help me!',y_let:'Let go! Let go of my leg!',y_god:'Oh God! Oh God, no!',y_dont:'No! Don\u2019t take me down there!',y_closet:'No, no, no! Shut the door!',y_kick:'Get away! Get away from me!',y_wake1:'Ugh\u2026 what the hell happened?',y_wake2:'Oh, my head\u2026 Where am I?',y_wake3:'What the\u2026 I was dead. I was dead!',y_wake4:'It killed me. Why am I still here?',y_free:'Oh my God. Okay. Run. Run!',y_heard:'Oh God, it heard me!',y_go:'No, no, no! Go! Go! Go!',y_what:'What was that?',y_who:'Who is there?',y_gone:'Okay. Okay. It\u2019s gone.',y_jesus:'Oh Jesus!',y_omg:'Oh my God!',y_home:'I want to go home.',y_behind:'It\u2019s right behind me!',y_wall:'It\u2019s in the walls!',y_hide:'Please don\u2019t open it. Please don\u2019t open it.'};
let PLS=null,PLG=null,PLT=0;function plStop(q){if(PLS){try{const n=actx.currentTime;PLG.gain.cancelScheduledValues(n);PLG.gain.setTargetAtTime(0,n,q||.03);PLS.stop(n+.25);}catch(e){}PLS=null;}}
// k: a line, or 'aah' for a scream without words. far: 0 beside you, 1 far down the hall
// ---- you are frightened too, and you say so. Not often: a voice only frightens when it is rare. It never makes a noise he can hear ----
const PT={cd:12,st:'',h:0,bh:0,hid:0,gone:0,amb:150,pun:0,last:''};
function plTalk(k,g,ms){if(PT.cd>0||k===PT.last)return false;PT.cd=rr(16,30);PT.last=k;later(ms||0,()=>{if(mode==='play')plSay(k,g);});return true;}
function plTick(dt){if(mode!=='play'||!GH.on||GH.end||TUT.on||monDead)return;PT.cd-=dt;const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z),hu=M.state==='hunt'&&!DS.on;
 if(hu&&PT.st!=='hunt'){PT.h=0;PT.bh=0;PT.gone=0;if(d<16&&Math.random()<.75)plTalk(PT.last==='y_heard'?MT.pick(['y_go','y_omg']):'y_heard',.95,rr(350,800));}
 if(!hu&&PT.st==='hunt')PT.gone=PT.h>3?rr(3.5,6):0;PT.st=hu?'hunt':'';if(hu){PT.h+=dt;if(!PT.bh&&PT.h>4&&d<4.2&&!P.hidden&&(mon.position.x-P.x)*-Math.sin(P.yaw)+(mon.position.z-P.z)*-Math.cos(P.yaw)<-1){PT.bh=1;if(Math.random()<.6)plTalk('y_behind',.95);}}
 if(PT.gone>0){PT.gone-=dt;if(PT.gone<=0&&!hu&&d>7){PT.cd=Math.min(PT.cd,0);if(Math.random()<.65)plTalk('y_gone',.6);}}
 if(P.hidden){if(!PT.hid&&d<5.5&&!DS.on){PT.hid=1;if(Math.random()<.6)plTalk('y_hide',.5);}}else PT.hid=0;
 // the scares have a clock of their own that nobody can see. And the two places that feel safe are not: the moment you have found something, the moment you climb out
 {const c=GH.c,hd=!!P.hidden;if(PT.c===undefined||c<PT.c)PT.c=c;if(DS.gap===undefined)DS.gap=rr(45,100);const free=!hu&&d>7&&!hd&&dirOK()&&!DS.on&&!NK.on&&!PUN.on&&!SHF.on&&!CN.st&&!WT.on&&!DIR.st&&jsCd<=0;
  if(c>PT.c){PT.c=c;if(Math.random()<.34)DS.soon=rr(.5,3.5);}if(PT.hd&&!hd&&d>7&&Math.random()<.22)DS.soon=rr(.15,1.1);PT.hd=hd;
  if(DS.soon>0){DS.soon-=dt;if(DS.soon<=0&&free&&DS.gap<150&&dsPlay())DS.gap=rr(80,210)/SCARE;}
  else if(!hu&&!hd){DS.gap-=dt;if(DS.gap<=0){if(free&&Math.random()<dt*.5&&dsPlay())DS.gap=rr(70,200)/SCARE;}}}
 if(PUN.on)PT.pun=1;else if(PT.pun){PT.pun=0;if(!P.down){PT.cd=Math.min(PT.cd,0);plTalk('y_wall',.95,250);}}
 PT.amb-=dt;if(PT.amb<=0){PT.amb=rr(170,300);if(!hu&&!DS.on&&!NK.on&&d>9)plTalk(MT.pick(['y_home','y_who','y_what']),.5);}}
function plSay(k,g,far,rate){far=far||0;const aah=k==='aah',L=aah&&SB.scream,b=aah?(Array.isArray(L)&&L[0]?L[0][1]:null):MVB[k];if(PLV[k]){const e=$('sub');e.textContent=PLV[k];e.style.opacity=1-far*.5;PLT=performance.now()+1700;}
 if(!b||typeof b==='string'||!actx||actx.state!=='running'){if(!aah)mvLoad(k);if(pl.userData)pl.userData.talk=1.2;return 1.2;}
 plStop();const s=actx.createBufferSource(),v=actx.createGain(),f=actx.createBiquadFilter(),t=actx.currentTime;s.buffer=b;s.playbackRate.value=rate||(aah?rr(.6,.68):rr(.98,1.04));f.type='lowpass';f.frequency.value=15000-far*12800;v.gain.value=(g||1)*(1.25-far*.75);s.connect(f);f.connect(v);v.connect(master);if(far>.1&&wet){const w=actx.createGain();w.gain.value=far*.7;v.connect(w);w.connect(wet);}s.start(t);PLS=s;PLG=v;const d=b.duration/s.playbackRate.value;if(pl.userData)pl.userData.talk=d;return d;}
function plSub(){if(PLT&&performance.now()>PLT){PLT=0;if(mode==='tear'||mode==='play'||mode==='dead')$('sub').style.opacity=0;}}
function dieTalk(L,t,far){if(!DIE.say||DIE.say.L!==L.id)DIE.say={L:L.id,i:0};const S=DIE.say;if(S.i<L.a.length&&t>=L.a[S.i][0]){const q=L.a[S.i++];plSay(q[1],q[2]||1,far||0);}}
// what you shout while it pulls you away: a different order every time
function dieLines(){const a=['y_dont','y_please','y_help','y_god','y_no','y_let'].filter(k=>k!==DIE.ls).sort(()=>Math.random()-.5);DIE.ls=a[0];return {id:'far',a:[[.25,a[0]],[1.75,a[1]],[2.8,'aah',1.1],[3.75,a[2]]]};}
// ---- the wardrobe: it opens the doors ----
let CLM=null;function mkCloset(){if(DIE.cl)return DIE.cl;const G=new T.Group(),m=CLM=new T.MeshStandardMaterial({map:TW,color:0x8a5434,roughness:.72,side:T.DoubleSide}),dk=new T.MeshStandardMaterial({map:TW,color:0x4a2c1c,roughness:.9}),B=(p,w,h,d,x,y,z,M,rx)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),M||m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;o.castShadow=o.receiveShadow=true;p.add(o);return o;};
 B(G,1.1,1.95,.03,0,1.02,-.27,dk);B(G,.04,1.95,.56,-.55,1.02,0,dk);B(G,.04,1.95,.56,.55,1.02,0,dk);B(G,1.2,.1,.62,0,2.02,.01);B(G,1.16,.1,.58,0,.06,.01);
 G.userData.d=[-1,1].map(s=>{const h=new T.Group();h.position.set(s*.53,.11,.28);G.add(h);const c=-s*.262,L=new T.Group();h.add(L);B(L,.055,1.84,.035,c-.23,.92,0);B(L,.055,1.84,.035,c+.23,.92,0);[.05,.86,1.79].forEach(y=>B(L,.42,.1,.034,c,y,0));for(let i=0;i<15;i++){const y=.155+i*.1+(i>6?.09:0);if(y<1.74)B(L,.42,.075,.012,c,y,0,m,-.62);}const k=new T.Mesh(new T.SphereGeometry(.022,10,8),HMAT.brass?new T.MeshStandardMaterial({color:0x9a7434,metalness:.8,roughness:.34}):m);k.position.set(-s*.47,.9,.03);L.add(k);return {h,L,s};});
 // coats on a rail, brushing your shoulders
 G.visible=false;scene.add(G);return DIE.cl=G;}
function closetAt(h){const G=mkCloset(),dx=h.ex-h.hx,dz=h.ez-h.hz,l=Math.hypot(dx,dz)||1;G.position.set(h.hx,0,h.hz);G.rotation.y=Math.atan2(dx/l,dz/l);G.visible=true;G.userData.d.forEach(d=>{d.h.visible=true;d.h.rotation.set(0,0,0);d.h.position.set(d.s*.53,.11,.28);d.L.rotation.set(0,0,0);});DIE.ox=dx/l;DIE.oz=dz/l;DIE.ol=l;DIE.wd=null;if(GH.wdm)GH.wdm.forEach((w,i)=>{if(GH.wd[i]===h){DIE.wd=w;w.visible=false;w.userData.hid=false;}});$('slats').style.display='none';SLT=0;document.body.classList.remove('inward');G.updateMatrixWorld(true);}
const CLV=new T.Vector3(),CLH=new T.Vector3();
function closetW(x,y,z,o){return (o||CLV).set(DIE.hd.hx+DIE.ox*z+DIE.oz*x,y,DIE.hd.hz+DIE.oz*z-DIE.ox*x);}
const CLT=3.15;
function updCloset(dt,t){const D=DIE.cl.userData.d,out=DIE.ol+.25,E=x=>x*x*(3-2*x),op=t-.82;pl.visible=false;
 dieTalk(DIE.cs||(DIE.cs={id:'cl',a:[[1.45,'y_closet'],[2.32,'aah',1.15]]}),t);
 // the doors: a finger in the gap, then both are torn open
 const pr=t<.82?.05*sst(.38,.62,t)*(1+.35*Math.sin(t*31)):0,sw=op>0?1-Math.exp(-op*9)*Math.cos(op*13):0;D[0].h.rotation.y=-(pr+sw*2.05);D[1].h.rotation.y=pr+sw*1.75;
 if(op>.12){const f=Math.min(1,(op-.12)/.55),q=f*f;D[1].h.position.set(.53+q*.25,.11+Math.sin(f*3.14)*.12,.28+q*.35);D[1].h.rotation.x=q*1.32;D[1].h.rotation.z=-q*.35;if(f>=1&&!(DIE.bit&2)){DIE.bit|=2;dieHit('plank',1,.7,.3);}}
 if(t>.38&&!(DIE.bit&1)){DIE.bit|=1;dieHit('claw',.8,.6);dieHit('creak',.5,.8);}
 if(op>0&&!(DIE.bit&4)){DIE.bit|=4;dieHit('slam',1.3,.9,1);dieHit('plank',1.1,.8);dieHit('roar',1.1,.85);jsFlash(.8);camKick(15,1,0);try{eliCry('find',{flat:1,g:1.3,at:.35});}catch(e){}buzz([120]);chkBurst(DIE.hd.hx+DIE.ox*.55,1.3,DIE.hd.hz+DIE.oz*.55,DIE.ox,DIE.oz,20,1,'wood');}
 if(t>1.72&&!(DIE.bit&8)){DIE.bit|=8;dieHit('cloth',1.3,.7,.8);dieHit('claw',1,.8);buzz([90]);}
 // your eyes: pressed against the back, then pulled out and down onto the floor
 const g=sst(1.74,2.32,t),fall=g*g,rec=op>0?Math.exp(-op*3)*.09:0,bn=t>2.32?Math.abs(Math.sin((t-2.32)*13))*Math.exp(-(t-2.32)*7)*.1:0;
 const cz=-.09-rec+(out+.09)*E(g),cy=1.36-(1.36-.3)*fall+bn+sn(t*8,1)*.008*(t<1.7?1.6:1);
 if(g>=1&&!(DIE.bit&16)){DIE.bit|=16;dieHit('thud',1.3,.7,1);buzz([160]);puff(DIE.hd.hx+DIE.ox*out,.1,DIE.hd.hz+DIE.oz*out,14,1,0);DIE.ln.visible=true;}
 closetW(sn(t*7,2)*.012,cy,cz,camera.position);
 // where its face is, measured from you
 const lg=sst(1.4,1.74,t),hz=t<.82?.74-.05*sst(0,.7,t):t<1.4?.74+.32*sst(0,.35,op):1.06-.52*lg*(1-g)+g*(out-1.06+1.05),hy=t<1.4?1.4+.05*Math.sin(t*3):1.45-(1.45-1.0)*g+.02*Math.sin(t*5),hx=.05*Math.sin(t*2.3)*(1-lg);
 DIE.cl.updateMatrixWorld(true);mon.rotation.y=Math.atan2(-DIE.ox,-DIE.oz);closetW(hx,0,hz+.55,mon.position);poseRear(.32,t*.7);mon.updateMatrixWorld(true);head.getWorldPosition(CLH);closetW(hx,hy,hz);mon.position.x+=CLV.x-CLH.x;mon.position.z+=CLV.z-CLH.z;mon.position.y=Math.max(-.7,Math.min(.35,CLV.y-CLH.y));DIE.dy=CLV.y-CLH.y;mon.updateMatrixWorld(true);
 mMat();[0,1].forEach(i=>{const s=arms[i].userData.s,a=i?1:-1;if(t<.82){if(i)closetW(.06,1.16,.4+.12*(1-sst(.2,.42,t)));else closetW(-.62,1.5,.42);}else if(t<1.42)closetW(a*.6,1.3+i*.22,.36);else{const q=sst(1.4,1.7,t);closetW(a*(.6-.4*q),(1.3+i*.22)*(1-q)+(cy-.24)*q,.36*(1-q)+(cz+.2)*q);}dieHand(i,CLV.x,CLV.y,CLV.z);});
 mon.updateMatrixWorld(true);head.rotation.set(0,0,0);head.lookAt(camera.position);head.rotateZ(t<.82?.35*sst(.05,.6,t):(op<.5?.35-.75*sst(.1,.32,op):-.4+.4*lg)+sn(t*19,4)*.05);jaw.rotation.x=t<.82?.06:.25+.95*sst(0,.16,op)*(1-.45*sst(.35,.5,op))+.55*lg*(1-g)+.08*Math.sin(t*23);
 head.getWorldPosition(hp);const lk=closetW(.02,1.3,1);lk.lerp(hp,t<.82?.35:sst(0,.2,op)*.92);camera.lookAt(lk);camera.rotateZ(sn(t*4,3)*.03+(g>0?Math.sin(g*3.14)*.7+.18*g:0));
 // light: from behind it through the slats, then full in its face
 if(op<0){const L=closetW(.2,1.66,.47);dieLamp(L.x,L.y,L.z,(1.7+sn(t*9,6)*.3)*sst(.05,.4,t),0xffb070);}else{const L=closetW(.45,Math.max(.9,cy+.35),Math.min(cz+.35,hz-.25));dieLamp(L.x,L.y,L.z,(1.5+sn(t*15,6)*.4)*(op<.1?1.6:1),0xffc890);}
 const ln=closetW(-.7,.09,out+.35);DIE.ln.position.copy(ln);DIE.ln.rotation.set(0,.6,1.45);dieBlur(t>2.32&&t<2.7?(2.7-t)*7:0,1);const fv=t<.82?58:t<1.7?74:66;camera.fov+=(fv-camera.fov)*Math.min(1,dt*(op>0&&op<.3?16:6));camera.updateProjectionMatrix();lids(t>CLT-.24?(t-CLT+.24)/.24:0);}
// ---- one chance a night: kick it in the face and it lets go ----
function dieCan(){return DIE.k==='drag'&&!DIE.c&&DIE.t>.95&&DIE.fn!==night&&GH.on&&!HS.on&&mode==='tear'&&!DIE.won;}
function dieKick(){if(!dieCan())return false;DIE.kc=(DIE.kc||0)+1;DIE.kt=.16;dieHit('thud',.7,rr(1.1,1.4),.3);buzz([25]);if(DIE.kc>=7){DIE.won=.55;DIE.fn=night;dieHit('snap',1.2,.8,.9);dieHit('squish',1,.9);try{sfx.screech();}catch(e){}plSay('y_kick',1.1);jsFlash(.6);}return true;}
function dieFree(){const x=DIE.x+DIE.dx*(DIE.go-.1),z=DIE.z+DIE.dz*(DIE.go-.1),mx=mon.position.x,mz=mon.position.z;dieClear();$('sub').style.opacity=0;$('danger').style.opacity=0;jsOverlay().style.opacity=0;head.rotation.set(-.45,0,0);head.scale.setScalar(1);camera.fov=OPT.fov;camera.updateProjectionMatrix();P.x=x;P.z=z;P.vx=P.vz=0;P.down=false;P.hidden=null;P.h=.5;P.rise=.7;P.pitch=0;P.limp=Math.max(P.limp||0,8);mon.position.set(mx,0,mz);M.last.copy(mon.position);M.state='search';M.center.set(x,0,z);M.target.copy(M.center);M.timer=5;M.path=null;M.hd=0;M.wind=0;M.lunge=0;M.insp=null;M.stun=5;DEATHP=null;lantern.visible=true;mode='play';veilIn&&veilIn(.35);ambLevel(1,.6);later(450,()=>plSay('y_free',.9));tip('You kicked it off! RUN! (Once a night.)',4);}
function startDie(){mode='tear';$('blood').innerHTML='';mon.position.y=0;head.scale.setScalar(1);const a=P.yaw,k=DIE.hd?'closet':DIE.lk==='drag'?'over':DIE.lk==='over'?'drag':Math.random()<.5?'drag':'over';dieClear(1);if(k!=='closet')DIE.lk=k;DIE.kc=0;DIE.kt=0;DIE.won=0;DIE.cs=null;DIE.fl=null;DIE.say=null;
 Object.assign(DIE,{t:0,s:0,rk:{x:0,v:0},pk:{x:0,v:0},x:P.x,z:P.z,k,dx:-Math.sin(a),dz:-Math.cos(a),go:0,v:0,tg:-1,c:0,bit:0,ph:0,sp:!!K.Space,skip:0,on:1,L:dieDir()});if(k==='closet'){closetAt(DIE.hd);P.x=DIE.x=DIE.hd.ex;P.z=DIE.z=DIE.hd.ez;DIE.L=dieDir();}
 {const o=jsOverlay();o.style.transition='opacity .5s';o.style.opacity=0;}
 try{ambLevel(.35,.4);tone({f:3150,g:.05,dur:2.6,a:.05});smp('gasp',1,{fix:1});[.9,1.7,2.6].forEach((q,i)=>setTimeout(()=>{if(mode==='tear'&&!DIE.c)sfx.heart(.9-i*.15);},q*1000));}catch(e){}
 // your own body: the arm lights are switched off first, so the picture never stutters
 pl.traverse(o=>{if((o.isLight||o.isSprite)&&o.visible){o.visible=false;DIE.off.push(o);}});if(pl.userData.elb&&pl.userData.elb.ra)pl.userData.elb.ra.children.forEach(o=>{if(!o.isBone&&!o.isLight&&o.visible){o.visible=false;DIE.off.push(o);}});lantern.children.forEach(o=>{if(!o.isLight&&o.visible){o.visible=false;DIE.off.push(o);}});
 if(!DIE.ln){DIE.ln=fallenLantern();scene.add(DIE.ln);DIE.sm=new T.Mesh(new T.PlaneGeometry(1,1),GD.bm.material);DIE.sm.geometry.rotateX(-Math.PI/2);DIE.sm.frustumCulled=false;scene.add(DIE.sm);}DIE.sm.visible=false;DIE.ln.visible=false;}
// the longest clear way out of here: that is where it takes you
function dieDir(){const clr=(x,z,m)=>{let l=0;while(l<m&&!blocked(P.x+x*(l+.3),P.z+z*(l+.3),l<.7?.32:.55))l+=.3;return l;};let b=null;for(let i=0;i<24;i++){const a=i*Math.PI/12,x=Math.sin(a),z=Math.cos(a),l=clr(x,z,9.6),bk=clr(-x,-z,1.6),s=l+bk*.8;if(!b||s>b.s)b={x,z,l,bk,s};}return b;}
// lays the body flat with its feet pointing along (x,z)
const DM=new T.Matrix4(),DV=[0,1,2,3].map(()=>new T.Vector3());
function dieLay(fx,fz,x,z,up,y,roll){DV[1].set(-x,0,-z);DV[2].set(0,up,0);DV[0].crossVectors(DV[1],DV[2]);DM.makeBasis(DV[0],DV[1],DV[2]);pl.quaternion.setFromRotationMatrix(DM);if(roll)pl.rotateY(roll);pl.position.set(fx,y,fz);pl.visible=true;}
function dieHand(i,x,y,z){const G=arms[i],s=G.userData.s;IKT.t.set(x,y,z);mon.worldToLocal(IKT.t);tlHand(i,IKT.t.x,IKT.t.y,IKT.t.z,0);IKT.t.applyMatrix4(IKT.inv2);IKT.pole.set(s,.5,-.4);ikLimb(G,IKT.t,IKT.pole);}
function dieHit(k,g,r,sh){if(sh>.3&&DIE.rk){DIE.rk.v+=(Math.random()<.5?-1:1)*sh*2.6;DIE.pk.v+=sh*1.5;}try{smp(k,g,{fix:1,rate:r});}catch(e){}shakeT=Math.max(shakeT,sh||0);}
function updDie(dt){DIE.t+=dt;const t=DIE.t,u=pl.userData,dx=DIE.dx,dz=DIE.dz,sx=dz,sz=-dx,over=DIE.k==='over'&&!DIE.c,cls=DIE.k==='closet',T1=cls?CLT:over?3.55:3.35+(DIE.fn!==night?.7:0);plSub();
 if(!K.Space)DIE.sp=false;if(dieCan()){DIE.skip=0;if(K.Space)DIE.sp=true;}if(DIE.won>0){DIE.won-=dt;if(DIE.won<=0){dieFree();return;}DIE.t-=dt;}if(t>1.2&&(DIE.skip||K.Space&&!DIE.sp)){plStop();$('sub').style.opacity=0;doDead();return;}
 if(!DIE.L)DIE.L=dieDir();rig.position.set(0,0,0);rig.rotation.set(0,0,0);chest.rotation.set(0,0,0);
 if(cls&&t<T1&&!DIE.c){updCloset(dt,t);}
 else if(t<T1&&!DIE.c){ // ---- through your eyes ----
  dieTalk(over?(DIE.fl||(DIE.fl={id:'ov',a:[[.35,'y_off'],[1.55,'y_please'],[2.62,'aah',1.15]]})):(DIE.fl||(DIE.fl={id:'dr',a:[[.5,'y_let'],[2.1,'y_no'],[3.1,'y_help']]})),t);
  if(dieCan()&&!PLT){const e=$('sub');e.textContent=(isTouch?'TAP':'TAP  E')+'  TO KICK IT!  '+'●'.repeat(Math.min(7,DIE.kc))+'○'.repeat(Math.max(0,7-DIE.kc));e.style.opacity=1;}
  const f=Math.min(1,t/.42),fe=f*f,bn=f>=1?Math.abs(Math.sin((t-.42)*13))*Math.exp(-(t-.42)*7)*.12:0;if(f>=1&&!DIE.s){DIE.s=1;dieHit('thud',1.2,.7,1);buzz([160]);DIE.ln.visible=true;puff(DIE.x,.1,DIE.z,14,1,0);}
  // three hard pulls on your ankle
  if(!over){const n=t<1.25?-1:Math.min(2,Math.floor((t-1.25)/.68));if(n>DIE.tg){DIE.tg=n;DIE.v=3.4;dieHit('cloth',1.2,.6,.5);dieHit('claw',.9,rr(.7,.95));if(n===0)dieHit('snap',1,.7);}const q=DIE.v*dt;DIE.v*=Math.exp(-dt*5);if(!blocked(DIE.x+dx*(DIE.go+q+.9),DIE.z+dz*(DIE.go+q+.9),.3))DIE.go+=q;}
  const cx=DIE.x+dx*(DIE.go-.3*fe),cz=DIE.z+dz*(DIE.go-.3*fe),y=1.5+(.34-1.5)*fe+bn;
  dieLay(cx+dx*1.6,cz+dz*1.6,dx,dz,1,.13,Math.sin(t*3)*.05);pl.visible=f>=1;u.hd.scale.setScalar(.001);const kk=Math.sin(t*9)*.25;
  u.ll.rotation.x=over?-.25-Math.max(0,kk):-.08;u.rl.rotation.x=over?-.25+Math.min(0,kk):-.5-Math.max(0,Math.sin(t*11))*.45;u.kne.ll&&(u.kne.ll.rotation.x=over?.5:.05);u.kne.rl&&(u.kne.rl.rotation.x=over?.5:.9);if(DIE.kt>0||DIE.won>0){DIE.kt-=dt;const kq=DIE.won>0?1:Math.sin(Math.max(0,DIE.kt)/.16*Math.PI);u.rl.rotation.x=-.5-kq*.25;u.kne.rl&&(u.kne.rl.rotation.x=.9-kq*.85);}
  const pu=over?sst(.55,.95,t)*(1-sst(1.2,1.6,t)):0;u.la.rotation.x=over?.15+kk*.3+pu*(1.35+Math.sin(t*13)*.12):1.25+Math.sin(t*8)*.25;u.ra.rotation.x=over?.05-kk*.3+pu*(1.4-Math.sin(t*12)*.14):1.15-Math.sin(t*8)*.25;
  camera.position.set(cx+sn(t*7,1)*.012,y,cz+sn(t*6,2)*.012);const ax=cx+dx*1.5-sx*.13,az=cz+dz*1.5-sz*.13;
  if(over){ // it climbs over you, holds you down, looks, and bites
   const c=sst(.45,1.55,t),bite=t>2.55?(t-2.55)%.42:0,b=t>2.55?Math.sin(Math.min(1,bite/.3)*Math.PI):0,dd=2.25-c*1.33-b*.34;mon.position.set(cx+dx*dd,0,cz+dz*dd);mon.rotation.y=Math.atan2(-dx,-dz);DIE.ph+=dt*(c<1?11*(1-c)+1:0);rig.rotation.x=-.12+c*.2;rig.position.y=.04+c*.08+Math.sin(t*4)*.012;ikPose(0,1-c*.85,DIE.ph,0,t);
   if(c>.45)[0,1].forEach(i=>{const s=arms[i].userData.s,q=sst(.45+i*.15,.8+i*.15,c),px=cx+dx*.28-sx*s*.4,pz=cz+dz*.28-sz*s*.4;if(q>.4)dieHand(i,px,.04+(1-q)*.5,pz);if(q>.95&&!(DIE.bit&(1<<i))){DIE.bit|=1<<i;dieHit('thud',.8,1.1,.35);dieHit('claw',.8,.8);}});
   mon.updateMatrixWorld(true);head.rotation.set(0,0,0);head.lookAt(camera.position);const w=t>1.6&&t<2.3?sst(1.65,2.1,t):0;head.rotateZ(w*.75*(t>2.3?0:1)+sn(t*17,4)*.03);jaw.rotation.x=t<2.15?.12+.1*Math.max(0,Math.sin(t*5)):t<2.55?.2+(t-2.15)/.4*1.1:.25+b*1.15;
   if(t>1.75&&!(DIE.bit&4)){DIE.bit|=4;dieHit('breath',1,.6);}if(t>2.15&&!(DIE.bit&8)){DIE.bit|=8;dieHit('roar',1.1,.8,.4);}if(t>2.6){const n=Math.floor((t-2.55)/.42);if(n>DIE.tg){DIE.tg=n;dieHit('squish',1.3,rr(.7,.9),.9);dieHit('snap',.9,rr(.6,.8));buzz([90]);}}
   head.getWorldPosition(hp);DV[3].set(cx+dx*2.5,.7,cz+dz*2.5).lerp(hp,sst(.4,1.1,t));camera.lookAt(DV[3]);camera.rotateZ((1-fe)*.3+sn(t*3,3)*.05+(t>2.55?Math.sin(t*38)*.09*b:0));lids(t>2.75?Math.max(0,Math.min(1,(t-2.75)/.6)*.75+b*.2):0);
  }else{ // it takes your ankle and pulls
   const rk=DIE.won>0?sst(.55,.1,0)*0+Math.min(1,(.55-DIE.won)/.3):0,r=sst(.55,1.15,t)*(1-rk),dd=2.75+(DIE.v>0?DIE.v*.05:0)+rk*.7+(DIE.kt>0?.06:0);if(DIE.won>0)DIE.v=0;mon.position.set(cx+dx*dd,0,cz+dz*dd);mon.rotation.y=Math.atan2(-dx,-dz)+Math.sin(t*2)*.05;DIE.ph-=dt*DIE.v*3;rig.rotation.x=.12-DIE.v*.07;rig.position.y=-.05;ikPose(0,1,DIE.ph,0,t);const i=0;dieHand(i,ax,.17+(1-r)*.45*Math.sin(r*Math.PI)+(1-r)*.2,az);
   mon.updateMatrixWorld(true);head.rotation.set(0,0,0);head.lookAt(camera.position);head.rotateZ(Math.sin(t*1.6)*.25+sn(t*19,4)*.04);if(rk>0){head.rotateX(-.9*rk);head.rotateY(.6*rk);}jaw.rotation.x=.2+DIE.v*.2+.1*Math.sin(t*6)+rk*.9;head.getWorldPosition(hp);DV[3].set(cx+dx*2.2,.35,cz+dz*2.2).lerp(hp,.55);camera.lookAt(DV[3]);camera.rotateZ((1-fe)*.4+Math.sin(t*5)*.05*DIE.v);
   lids(t>T1-.22?(t-T1+.22)/.22:0);}
  DIE.ln.position.set(DIE.x+dx*.55+sx*.75,.09,DIE.z+dz*.55+sz*.75);DIE.ln.rotation.set(0,.6,1.45);dieLamp(cx+dx*.35+sx*.8,.75,cz+dz*.35+sz*.8,1.9+sn(t*9,6)*.35,0xffb878);dieBlur(f>=1&&t<.8?(0.8-t)*7:0,1);camera.fov+=(66-camera.fov)*Math.min(1,dt*6);camera.updateProjectionMatrix();
 }else{ // ---- from the floor, beside your lantern: it drags you away ----
  const q=t-T1,L=DIE.L,x=L.x,z=L.z,px=z,pz=-x,bk=Math.min(1.35,L.bk),room=Math.max(.9,Math.min(5,L.l-3.1));if(!DIE.c){DIE.c=1;DIE.go=0;DIE.v=0;DIE.tg=-1;DIE.ph=0;u.hd.scale.setScalar(1);if(u.face){u.face.fear=1;u.face.mouth=.5;}DIE.fr=dieLines();if(DIE.cl)DIE.cl.userData.d.forEach(d=>{d.h.visible=false;});lids(0);dieBlur(0,1);DIE.sm.visible=true;}
  if(cutL.parent){const w=(1-sst(2.6,4.4,q))*.75;cutLight(camera.position.x+DIE.L.x*.5,camera.position.y+.75,camera.position.z+DIE.L.z*.5,w,0xffb880);}const far=Math.min(1,.12+q*.2);dieTalk(DIE.fr,q,far);const TG=[[.3,2.1],[1.1,1.9],[1.85,.35],[2.25,.3],[2.72,4.6],[3.45,2.5],[4.1,2.6]],hold=sst(1.6,1.8,q)*(1-sst(2.68,2.76,q)),n=TG.filter(e=>q>=e[0]).length-1;if(n>DIE.tg){DIE.tg=n;DIE.v=TG[n][1];const w=n===2||n===3;dieHit('cloth',w?.7:1.1,rr(.45,.6),w?.06:n===4?.45:.12);dieHit('claw',w?1.1:.9,w?1.4:rr(.6,.9));if(w)dieHit('creak',.45,1.2);if(n===4){dieHit('snap',.9,.9);dieHit('thud',.8,.8);puff(DIE.gx,.08,DIE.gz,12,.7,0);}}DIE.go=Math.min(room,DIE.go+DIE.v*dt);DIE.v*=Math.exp(-dt*2.7);const g=DIE.go,tw=Math.min(1,DIE.v/2);
  const bx=P.x-x*bk*.4,bz=P.z-z*bk*.4,fx=bx+x*(1.95+g),fz=bz+z*(1.95+g);dieLay(fx,fz,x,z,-1,.14+tw*.02,Math.sin(q*2.1)*.12*(1-hold));{const hx2=fx-x*2.05,hz2=fz-z*2.05;DIE.gx=hx2;DIE.gz=hz2;}
  // dead weight, or still fighting for the floor
  u.ll.rotation.x=.04-tw*.06;u.rl.rotation.x=over?.12:-.2+Math.sin(q*(hold?13:7))*.3;u.kne.ll&&(u.kne.ll.rotation.x=.04);u.kne.rl&&(u.kne.rl.rotation.x=over?.2:.7+Math.sin(q*7)*.4);const cl=Math.sin(q*6.5)*(1-hold),ho=hold*(-.14+sn(q*34,2)*.03),fl2=q>2.72?Math.exp(-(q-2.72)*2.2)*.5:0;u.la.rotation.x=-1.42+cl*.24+ho+fl2;u.ra.rotation.x=-1.42-cl*.24+ho+fl2*.6;u.la.rotation.z=.12*cl;u.ra.rotation.z=.12*cl;u.hd.rotation.set(over?.1:-.75+Math.sin(q*3)*.08,over?.7:Math.sin(q*2.4)*.15,over?.2:0);if(u.ch)u.ch.rotation.x=over?0:-.12;
  mon.position.set(fx+x*(1.02+tw*.06),0,fz+z*(1.02+tw*.06));mon.rotation.y=Math.atan2(-x,-z)+Math.sin(q*1.5)*.06;DIE.ph-=dt*(DIE.v*3.6);rig.rotation.x=.1-tw*.2+hold*(.1+sn(q*17,1)*.05);rig.position.y=-.03+tw*.05-hold*.05;rig.position.z=hold*(-.1+sn(q*11,3)*.03);ikPose(0,1,DIE.ph,0,t);dieHand(0,fx-px*.1-x*.08,.2,fz-pz*.1-z*.08);
  mon.updateMatrixWorld(true);const cam=[bx-x*(bk*.55+.25)+px*.34,.24,bz-z*(bk*.55+.25)+pz*.34];camera.position.set(cam[0],cam[1],cam[2]);head.rotation.set(0,0,0);if(q>3.1)head.lookAt(camera.position);else head.lookAt(fx-x*.8,.1,fz-z*.8);head.rotateZ(q>3.1?.45*sst(3.1,3.5,q)+sn(t*18,3)*.03:hold*sn(q*21,5)*.12);jaw.rotation.x=.18+.12*Math.max(0,Math.sin(q*4))+hold*.3+(q>3.1?.25*sst(3.1,3.6,q):0);
  camera.lookAt(fx-x*1.1,.42+g*.02,fz-z*1.1);camera.fov=52;camera.updateProjectionMatrix();
  DIE.ln.visible=true;DIE.ln.position.set(bx+x*.75-px*.5,.09,bz+z*.75-pz*.5);DIE.ln.rotation.set(0,Math.atan2(x,z)+.9,1.45);const fl=q>3.7?(sn(t*22,2)>.1?.35:1):1;dieLamp(DIE.ln.position.x+x*(.75+g*.5),1.45+g*.05,DIE.ln.position.z+z*(.75+g*.5),(1.05+sn(t*9,6)*.2)*fl*Math.max(.3,1-Math.max(0,q-3)*.4),0xffb070);
  const sl=.4+g;DIE.sm.scale.set(.42,1,sl);DIE.sm.rotation.y=Math.atan2(x,z);DIE.sm.position.set(bx+x*(.45+sl/2),.018,bz+z*(.45+sl/2));
  if(q>3.2&&!(DIE.bit&32)){DIE.bit|=32;dieHit('breath',.9,.55);}if(q>4.75&&!(DIE.bit&64)){DIE.bit|=64;plStop(.01);dieHit('snap',1.3,.6);dieHit('squish',.8,.7);$('sub').style.opacity=0;}
  $('cutfade').style.opacity=q>4.1?Math.min(1,(q-4.1)/.6):0;if(q>5.5){doDead();return;}}
 {const w=DIE.c?.3:1;camera.rotateZ(spring(DIE,'rk',0,15,.26,dt)*w);camera.rotateX(spring(DIE,'pk',0,17,.3,dt)*w);}
 if(GH.on)ghLod(false,camera.position.x,camera.position.z);}
function dieClear(kp){lids(0);cutL.intensity=0;dieBlur(0,1);DIE.tg=-1;DIE.on=0;$('cutfade').style.opacity=0;if(DIE.lp){lamp.position.copy(DIE.lp);lamp.color.setHex(DIE.lc);DIE.lp=null;}DIE.off.forEach(o=>{o.visible=true;});DIE.off.length=0;if(DIE.cl)DIE.cl.visible=false;if(DIE.wd){DIE.wd.visible=true;DIE.wd=null;}if(!kp)DIE.hd=null;if(DIE.ln)DIE.ln.visible=DIE.sm.visible=false;pl.visible=false;pl.rotation.set(0,0,0);pl.position.y=0;const u=pl.userData;u.hd.scale.setScalar(1);u.hd.rotation.set(0,0,0);u.ll.rotation.x=u.rl.rotation.x=0;u.la.rotation.x=1.45;u.ra.rotation.x=1.2;if(u.kne)[u.kne.ll,u.kne.rl].forEach(k=>{if(k)k.rotation.x=0;});if(u.ch)u.ch.rotation.x=u.stoop0||0;if(u.face)u.face.fear=u.face.mouth=0;chest.rotation.set(0,0,0);rig.rotation.set(0,0,0);rig.position.set(0,0,0);}
addEventListener('pointerdown',()=>{if(dieKick())return;if(mode==='tear'&&DIE.t>1.2)DIE.skip=1;});addEventListener('keydown',e=>{if(!e.repeat&&(e.code==='KeyE'||e.code==='Space'))dieKick();});
// staged moments: you keep control, the real crawler steps out of the world until it is over
function dirStage(k){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);DIR.st={k:k,t:0,x:mon.position.x,z:mon.position.z,ry:mon.rotation.y,px:P.x+fx*6.8,pz:P.z+fz*6.8,s:0};if(k==='dark'){lampOut=1.7;try{sfx.whoosh();}catch(e){}mon.position.y=-30;}}
function dirStageEnd(){const S=DIR.st;DIR.st=null;rig.rotation.set(0,0,0);rig.position.set(0,0,0);head.rotation.set(-.45,0,0);mon.position.set(S.x,0,S.z);mon.rotation.y=S.ry;M.last.copy(mon.position);M.path=null;M.voice=rr(4,8);}
function updStage(dt){const S=DIR.st;S.t+=dt;const t=S.t,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 if(S.k==='dark'){if(t<1.32){mon.position.y=-30;return;}
  if(!S.s){S.s=1;if(!dirAhead(1.6)){dirStageEnd();return;}S.px=P.x+fx*1.25;S.pz=P.z+fz*1.25;mon.position.set(S.px,0,S.pz);mon.rotation.y=Math.atan2(-fx,-fz);try{sfx.breath();}catch(e){}shakeT=.15;}
  rig.rotation.set(-1.02,0,0);rig.position.set(0,.1,0);head.rotation.set(.95,0,.55+Math.sin(t*23)*.03);jaw.rotation.x=.12+Math.max(0,t-1.75)*1.5;lampOut=0;if(t>2.2){lampOut=.5;dirStageEnd();}return;}
 if(S.k==='door'){mon.position.set(S.px,0,S.pz);mon.rotation.y=S.dy;const q=Math.min(1,t/.5);rig.rotation.set(-.95*q,0,0);rig.position.set(0,.1*q,0);head.rotation.set(.85,Math.sin(t*1.3)*.04,.42+(t>.62?Math.sin(t*31)*.03:0));jaw.rotation.x=.1+Math.max(0,t-.6)*.7;if(t>6)dirStageEnd();return;}
 // stalker: something crouched on the path with its back to you
 if(!S.s){S.s=1;mon.position.set(S.px,0,S.pz);mon.rotation.y=Math.atan2(S.px-P.x,S.pz-P.z);S.rush=Math.random()<.45;S.w=rr(1,2.6);}
 const see=((S.px-P.x)*fx+(S.pz-P.z)*fz)/(Math.hypot(S.px-P.x,S.pz-P.z)||1)>.8;if(S.s===1){animGallop(.4);head.rotation.set(-.2,0,Math.sin(t*2)*.05);if(see&&t>S.w){S.s=2;S.t2=t;try{nz({f:1900,q:5,g:.5,dur:.09});nz({f:900,q:4,g:.4,dur:.12,at:.05});}catch(e){}}else if(t>9){dirStageEnd();return;}return;}
 const q=t-S.t2;if(S.s===2){head.rotation.set(-.1,2.75*Math.min(1,q/.16),.35*Math.min(1,q/.16));jaw.rotation.x=.3;if(q>1.15){if(S.rush&&dirAhead(3)){S.s=3;mon.rotation.y=Math.atan2(P.x-S.px,P.z-S.pz);try{sfx.screech();}catch(e){}}else{lampOut=.42;dirStageEnd();}}return;}
 const dx=P.x-mon.position.x,dz=P.z-mon.position.z,d=Math.hypot(dx,dz)||1;head.rotation.set(-.45,0,0);jaw.rotation.x=.8;M.phase+=dt*26;animGallop(M.phase);mon.rotation.y=Math.atan2(dx,dz);const sp=Math.min(d,dt*15);mon.position.x+=dx/d*sp;mon.position.z+=dz/d*sp;if(d<2){dirStageEnd();jumpFace('fake');}else if(q>3)dirStageEnd();}
let scareBag=[],lastScare='';function nextScare(){if(!scareBag.length){scareBag=['behind','face','lamp','door','watch','neck','crawl','name'].sort(()=>R()-.5);if(scareBag[0]===lastScare)scareBag.push(scareBag.shift());}lastScare=scareBag.shift();return lastScare;}
function faceFlash(){const f=$('face');f.className='fx';f.style.backgroundImage='url(models/face.jpg)';f.style.opacity=1;f.style.display='block';f.style.transform='scale('+rr(1,1.35)+') rotate('+rr(-9,9)+'deg)';sfx.scare();setTimeout(()=>{f.style.display='none';f.style.transform='';},260);}
function behindYou(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);ghost.position.set(P.x-fx*1.9,1.2,P.z-fz*1.9);ghost.scale.set(2.3,2.3,1);ghost.material.opacity=.97;ghost.visible=true;ghostT=0;behind=25;sfx.behind();}
function secrets(dt){
 if(behind>0){behind-=dt;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),gx=ghost.position.x-P.x,gz=ghost.position.z-P.z,gd=Math.hypot(gx,gz)||1;
  if(behind>24.4){}else if(behind>.5&&(gx*fx+gz*fz)/gd>.55){behind=.45;sfx.sting(1);}
  if(behind<=.45){const k=1-behind/.45;ghost.position.set(P.x+gx*(1-k*.25),1.2+k*.3,P.z+gz*(1-k*.25));ghost.scale.set(2.3+k*5,2.3+k*5,1);}
  if(behind<=0||gd>7){behind=0;ghost.visible=false;ghost.scale.set(2.3,2.3,1);}}
 dirUpd(dt);if(DIR.fire&&!P.down&&!P.hidden&&mode==='play'){DIR.fire='';if(!FAKEU&&elapsed>400&&R()<.3&&(monDead||Math.hypot(mon.position.x-P.x,mon.position.z-P.z)>28)){fakeOver();return;}let r=nextScare();if(r==='door'){let bd2=13,dd=null;for(const d of DOORS)if(!d.open&&!d.barred){const q=Math.hypot(d.x-P.x,d.z-P.z);if(q<bd2){bd2=q;dd=d;}}if(dd){setDoor(dd,true);sfx.door();}else r='lamp';}if(r==='watch'&&watchT>0)r='neck';if(r==='behind')behindYou();else if(r==='face')faceFlash();else if(r==='lamp'){lampOut=3.5;sfx.whoosh();msg('The lantern gutters out.',2.5);}else if(r==='watch'){startWatcher();if(!TH.w){TH.w=1;msg('Something is standing out there. Do not take your eyes off it.',4);}}else if(r==='neck'){sfx.breath();setTimeout(()=>sfx.breath(),900);caption('breathing — right behind you');msg('Cold breath on the back of your neck.',2.5);}else if(r==='crawl'){sfx.scrabble();setTimeout(()=>sfx.scrabble(),260);setTimeout(()=>sfx.scrabble(),520);caption('fingers dragging on the floor, behind you');shakeT=.3;}else if(r==='name'){sfx.whisper();caption('a voice whispers your name');msg('Something just said your name.',3);}}
 if(!chapelSeen&&Math.abs(P.x-CH.x)<3.6&&Math.abs(P.z-CH.z)<3.6){chapelSeen=true;ghost.position.set(CH.x+3,1.2,CH.z);ghost.scale.set(2.3,2.3,1);ghost.material.opacity=.95;ghost.visible=true;ghostT=.8;behind=0;sfx.slam();sfx.sting(.8);}
 OGR.forEach((g,i)=>{if(!graveSeen[i]&&elapsed>45&&Math.hypot(P.x-g[0],P.z-g[1])<2.3){graveSeen[i]=1;if(R()<.7){gArm.position.set(g[0],-1,g[1]);gArm.visible=true;gArm.userData.t=1.6;sfx.sting(.7);sfx.groan(.6);}}});
 if(gArm.userData.t>0){gArm.userData.t-=dt;const t=gArm.userData.t;gArm.position.y=t>1.3?-1+(1.6-t)/.3*1.1:(t<.5?.1-(.5-t)*2.4:.1);gArm.rotation.z=Math.sin(elapsed*30)*.15;if(t<=0)gArm.visible=false;}}
function drawMap(cv,S2,labels){const x=cv.getContext('2d'),m=S2*.04,w=S2-2*m;
 if(CAT.on){x.fillStyle='#0d0b09';x.fillRect(0,0,S2,S2);const N=CAT.n,c=w/N;x.strokeStyle='#8a7a5a';x.lineWidth=2;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const X=m+i*c,Z=m+j*c;if(i===N-1||!CAT.pass[CAT.key(i,j,i+1,j)]){x.beginPath();x.moveTo(X+c,Z);x.lineTo(X+c,Z+c);x.stroke();}if(j===N-1||!CAT.pass[CAT.key(i,j,i,j+1)]){x.beginPath();x.moveTo(X,Z+c);x.lineTo(X+c,Z+c);x.stroke();}}x.strokeRect(m,m,w,w);
  if(GH.on){(GH.safes||[]).forEach(s=>{if(s.seen){x.fillStyle='#ffa850';x.fillRect(m+(s.x-GH.x0)/GH.cs*c-4,m+(s.z-GH.z0)/GH.cs*c-4,8,8);}});const q=(a,s,cl)=>{x.fillStyle=cl;x.fillRect(m+(a.x-GH.x0)/GH.cs*c-s,m+(a.z-GH.z0)/GH.cs*c-s,s*2,s*2);};GH.cells.forEach(k=>{if(k.told||k.gone&&k.i<11)q(k,3,k.gone?'#444':'#4aa890');});(GH.items||[]).forEach(t=>{if(t.has&&t.seen)q(t,4,'#ffd9a0');});q(GHM,5,'#c79a00');x.font='bold 10px Georgia';x.textAlign='center';GH.rooms.forEach(r=>{if(r.anc){x.fillStyle=r.anc==='cellar'?'#ff7a4a':'#e8d8a0';x.fillText(r.anc==='cellar'?'CELLAR':'HALL',m+(r.x-GH.x0)/GH.cs*c,m+(r.z-GH.z0)/GH.cs*c+3);}});}else{x.fillStyle='#c79a00';x.fillRect(m+2,m+3*c+c/2-4,6,8);}if(!CAT.burned){x.fillStyle='#a02010';x.beginPath();x.arc(m+(CAT.far[0]+.5)*c,m+(CAT.far[1]+.5)*c,4,0,7);x.fill();}
  const px=m+(P.x-CAT.x0)/CAT.cs*c,pz=m+(P.z-CAT.z0)/CAT.cs*c;x.save();x.translate(px,pz);x.rotate(-P.yaw);x.fillStyle='#d01010';x.beginPath();x.moveTo(0,-6);x.lineTo(4,4);x.lineTo(-4,4);x.fill();x.restore();if(labels){x.fillStyle='#cbb';x.font='12px Georgia';x.textAlign='center';x.fillText(GH.on?'THE HOUSE. IT WILL NOT STAY LIKE THIS':'CATACOMBS',S2/2,S2-6);}return;}x.fillStyle=inv.map?'#b9ab84':'#151515';x.fillRect(0,0,S2,S2);
 if(!inv.map){x.fillStyle='#555';x.font='13px Georgia';x.textAlign='center';x.fillText('No map yet',S2/2,S2/2);return;}
 const q=v=>(v+H)/(2*H)*w+m;x.strokeStyle='#3a2f1c';x.lineWidth=2;x.strokeRect(m,m,w,w);x.fillStyle='rgba(60,48,30,.35)';x.fillRect(q(0)-2,m,4,w);x.font='10px Georgia';x.textAlign='center';
 const mk=(X,Z,l,c,r)=>{x.fillStyle=c||'#2a2114';x.beginPath();x.arc(q(X),q(Z),r||(labels?3.2:2.6),0,7);x.fill();if(labels)x.fillText(l,q(X),q(Z)-6);};
 {const qx=q;x.save();x.fillStyle='rgba(20,40,20,.35)';x.fillRect(qx(WOODA.x0),qx(WOODA.z0),qx(WOODA.x1)-qx(WOODA.x0),qx(WOODA.z1)-qx(WOODA.z0));x.fillStyle='rgba(150,130,50,.3)';x.fillRect(qx(CORNA.x0),qx(CORNA.z0),qx(CORNA.x1)-qx(CORNA.x0),qx(CORNA.z1)-qx(CORNA.z0));
  x.fillStyle='rgba(20,40,70,.65)';x.beginPath();x.arc(qx(LK.x),qx(LK.z),LK.r/(2*H)*w,0,7);x.fill();x.fillStyle=inv.map?'#b9ab84':'#151515';x.beginPath();x.arc(qx(LK.x),qx(LK.z),LK.ir/(2*H)*w,0,7);x.fill();
  x.strokeStyle='rgba(40,30,20,.6)';x.lineWidth=1.5;x.setLineDash([3,2]);x.beginPath();x.moveTo(m,qx(RAILZ));x.lineTo(m+w,qx(RAILZ));x.stroke();x.setLineDash([]);x.strokeStyle='rgba(60,48,30,.5)';x.strokeRect(qx(-C),qx(-C),qx(C)-qx(-C),qx(C)-qx(-C));
  x.fillStyle='#3a2a1a';VILL.forEach(v=>x.fillRect(qx(v[0])-2.5,qx(v[1])-2.5,5,5));x.fillRect(qx(MAUS.x)-4,qx(MAUS.z)-3,8,6);x.fillRect(qx(CAB.x)-2,qx(CAB.z)-2,4,4);
  if(labels){x.font='bold 10px Georgia';x.fillStyle='#4a3a20';[['WHISPERING WOODS',-99,40],['BLACK LAKE',LK.x,LK.z-LK.r-4],['CORNFIELD',98,98],["PAUPERS' FIELD",0,100],["GRAVEDIGGER'S ROW",-92,-128],['MAUSOLEUM HILL',MAUS.x,MAUS.z-10],['OLD YARD',0,-C+6],['RAILWAY',-120,RAILZ-3]].forEach(l=>x.fillText(l[0],qx(l[1]),qx(l[2])));mk(TOWR.x,TOWR.z,'Fire tower','#5a3a10');mk(CAB.x,CAB.z,"Hermit's cabin");}
  if(Q4.ping){x.strokeStyle='rgba(255,60,60,'+Math.min(1,Q4.ping.t/3)+')';x.lineWidth=2;const X=qx(Q4.ping.x),Z=qx(Q4.ping.z);x.beginPath();x.arc(X,Z,6,0,7);x.stroke();}
  if(TOWER.rev>0&&!monDead){x.fillStyle='#ff2020';x.beginPath();x.arc(qx(mon.position.x),qx(mon.position.z),4,0,7);x.fill();}x.restore();}
 mk(0,-H,'GATE','#0a5a20',labels?4:3.5);mk(CH.x,CH.z,'Chapel (tunnel)','#3a2a6a');mk(SH.x,SH.z,'Shed (safe)');mk(COT.x,COT.z,"Voss's cottage");mk(TRUCK.x,TRUCK.z,'Truck','#1a4a6a');mk(WELL.x,WELL.z,'Well');mk(BELL.x,BELL.z,'Bell','#8a6a00');mk(HOL.x,HOL.z,'Flooded hollow','#205a7a');mk(0,0,'Statue');mk(SCR.x,SCR.z,'Scarecrow');mk(PH.x,PH.z,'Phone');
 {const c=w/VIS.n;x.fillStyle='rgba(30,22,10,.42)';for(let j=0;j<VIS.n;j++)for(let i=0;i<VIS.n;i++)if(!VIS.g[j*VIS.n+i])x.fillRect(m+i*c,m+j*c,c+.5,c+.5);x.fillStyle='#2a2114';}
 GEN.forEach(g=>mk(g.x,g.z,'Generator',g.on?'#c79a00':'#8a1a10'));CRYPTS.forEach(c=>mk(c[0],c[1],'Crypt','#555'));if(inv.pages>=6)mk(GRAVE.x,GRAVE.z,"Marrow's grave",'#701010');
 x.strokeStyle='#f0ece0';x.lineWidth=1.5;CHALK.forEach(c=>{if(c.cat)return;const X=q(c.x),Z=q(c.z);x.beginPath();x.moveTo(X-3,Z-3);x.lineTo(X+3,Z+3);x.moveTo(X+3,Z-3);x.lineTo(X-3,Z+3);x.stroke();});
 if(NR.r>.5){x.strokeStyle='rgba(255,120,80,.6)';x.lineWidth=1.5;x.beginPath();x.arc(q(P.x),q(P.z),NR.r/(2*H)*w,0,7);x.stroke();}
 if(DOLLREV&&!monDead&&!CAT.monIn){x.fillStyle='#ff2020';x.beginPath();x.arc(q(mon.position.x),q(mon.position.z),4,0,7);x.fill();}
 x.save();x.translate(q(P.x),q(P.z));x.rotate(-P.yaw);x.fillStyle='#d01010';x.beginPath();x.moveTo(0,-7);x.lineTo(4.5,5);x.lineTo(-4.5,5);x.fill();x.restore();}
let CAPT=false;try{CAPT=localStorage.getItem('crawler_capt')==='1';}catch(e){}
let capT=0;function caption(t){if(!CAPT||monDead)return;const a=Math.atan2(mon.position.x-P.x,mon.position.z-P.z),fa=Math.atan2(-Math.sin(P.yaw),-Math.cos(P.yaw));let r=Math.atan2(Math.sin(a-fa),Math.cos(a-fa));const dir=Math.abs(r)<.6?'ahead':Math.abs(r)>2.4?'behind you':r>0?'to your left':'to your right',dd=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);$('capt').textContent='['+t+' — '+dir+(dd<10?', close':dd>30?', far':'')+']';$('capt').style.opacity=1;capT=2.2;}
let SENS=1,VOL=.9;try{SENS=+localStorage.getItem('crawler_sens')||1;const v=localStorage.getItem('crawler_vol');if(v!==null&&v!=='')VOL=+v;}catch(e){}
let tRaise=false,gpUse=false,gpRun=false,gpHold=false,tBreath=false;const gpPrev=[];let stoneN=0,heardEver=false,winT=0,shakeT=0,eTap=false,miniT=0,night=1,wake=false,sndT=0,fovD=false,seen={};try{seen=JSON.parse(localStorage.getItem('crawler_end')||'{}')||{};}catch(e){seen={};}
const ACH=[['esc','Get out alive'],['night1','Escape on the very first night'],['night5','Survive to the fifth night'],['kill','Kill the Throat Crawler'],['ram','Run it down with the truck'],['dawn','Survive until dawn'],['pages','Find all six pages'],['secret','Find the secret letter'],['ghost','Escape without it ever hearing you'],['nuke','??? (secret)'],['dolls','Find all five cursed dolls'],['explorer','Visit every area of the grounds'],['trainout','Escape on the ghost train'],['underway1','Find the Underway'],['underway','Escape through the Underway on the handcar'],['echo','Freeze when it screams'],['napper','Sneak right past it while it sleeps'],['biker','Ride the old bicycle'],['fisher','Go fishing in Black Lake'],['wish','Make a wish'],['photos','Find all five photographs'],['elias','Say his name'],['woodsout','Escape through the woods'],['tapes','Find all of Elias\u2019s tapes'],['blessed','Light the altar candles'],['rich','Collect all 25 silver coins'],['truth','Uncover every secret'],['tower','Climb the fire tower'],['train','Get hit by the ghost train'],['corn','Lose it in the corn'],['wisps','Follow the lights to the end'],['organ','Play the chapel organ'],['photo','Get the Throat Crawler on camera'],['margaret','Find what Voss was hiding'],['annie','Ring the bell for her'],['ledger','Read Voss\u2019s ledger'],['tut','Finish the tutorial'],['cat','Climb down into the catacombs'],['elias','Burn the creature\u2019s nest'],['dead','Play dead — and live'],['holy','Burn it with holy water'],['journals','Read all three watchmen\u2019s journals'],['endless5','Last 5 minutes in Endless'],['halloween','Escape on Halloween night'],['true','??? (the true ending)']];let ach={};try{ach=JSON.parse(localStorage.getItem('crawler_ach')||'{}')||{};}catch(e){ach={};}
function award(k){return;if(!ach[k]){ach[k]=1;try{localStorage.setItem('crawler_ach',JSON.stringify(ach));}catch(e){}}}
let nukeT=0,nukeCode='0000',padStr='',sirT=0;
let INTRO0='',thunCover=0,stormT=90,stormOn=0,boltT=0;let dawnOn=false,smellT=0,hemiBase=.27,TH={},lampOut=0;
const dawnDome=new T.Mesh(new T.SphereGeometry(480,16,12),new T.MeshBasicMaterial({color:0x6a7a90,side:T.BackSide,fog:false,transparent:true,opacity:0,depthWrite:false}));dawnDome.visible=false;skyG.add(dawnDome);
function resetDawn(){setTimeout(()=>{try{applyMods();}catch(e){}},0);dawnOn=false;smellT=0;hemiBase=.27;hemi.intensity=.27;scene.fog.density=.062;scene.fog.color.setHex(0x05070a);dawnDome.visible=false;dawnDome.material.opacity=0;moon.intensity=.38;rain.m.material.opacity=.2;$('clk').textContent='11:42 PM';}
function dawnTick(dt){const mins=(1422+elapsed*.45)%1440,hh=Math.floor(mins/60),mm=Math.floor(mins%60);$('clk').textContent=((hh%12)||12)+':'+(mm<10?'0':'')+mm+(hh<12?' AM':' PM');
 if(dawnOn){const k=Math.min(1,dt*.25);hemiBase+=(1.25-hemiBase)*k;hemi.intensity=hemiBase;scene.fog.density+=(.018-scene.fog.density)*k;scene.fog.color.lerp(SKYD,k);dawnDome.material.opacity+=(.9-dawnDome.material.opacity)*k;rain.m.material.opacity*=1-k;return;}
 scene.fog.density=.05+.022*Math.min(1,elapsed/840);
 if(elapsed>420&&!monDead){if(!TH.smell){TH.smell=1;msg('3 AM. The wind has turned. It can SMELL you now — it will come for you whether you make a sound or not.',6);smellT=20;}smellT-=dt;if(smellT<=0){smellT=45;hear(P,999);sndT=2;}}
 if(elapsed>=840&&!MOD.endless&&!GH.on){dawnOn=true;bossReset();dawnDome.visible=true;hands.forEach(h=>{h.cd=9999;});zombies.forEach(z=>{if(z.state!=='off')z.state='dead';});if(!monDead){monDead=true;killWay='dawn';mon.visible=false;$('danger').style.opacity=0;const st=$('state');st.textContent='IT HAS GONE UNDERGROUND';st.style.color='#888';}
  gateOpening=true;sfx.bell();msg('6 AM. Grey light. It drags itself back under the chapel — and at the north gate, someone is taking off the chain.',8);}}
function thoughts(){return;if(monDead)return;if(M.state==='hunt'&&!TH.h){TH.h=1;msg('It heard me. Stop. Sneak away from where I was standing.',4);}else if(M.state==='search'&&!TH.s&&Math.hypot(mon.position.x-P.x,mon.position.z-P.z)<9){TH.s=1;msg('It is right there. Do not move. Do not breathe.',4);}
 for(const z of zombies)if(z.state==='chase'&&!TH.z){TH.z=1;msg('They can SEE me. But they cannot open doors.',4);}}
function hud(){try{cntJuice();}catch(e){}try{document.body.classList.toggle('hasgun',!!inv.gun);document.body.classList.toggle('hasbox',inv.box>0);if(isTouch&&window.__istrip)window.__istrip();}catch(e){}{const q=$('ghc');if(q)q.textContent=GH.c+'/6';}$('kc').textContent=keys;$('gc').textContent=gens;$('pc').textContent=inv.pages;const g=sel==='gun'&&inv.gun;
 $('hand').textContent=g?'▶ Shotgun ×'+inv.ammo+'   (1: stones ×'+stones+')':'▶ 🪨 Rocks ×'+stones+(inv.gun?'   (2: shotgun ×'+inv.ammo+')':'');
 $('hand').textContent+=(inv.energy?'   ·   5: energy drink ×'+inv.energy:'')+(inv.flare?'   ·   6: flare':'')+(inv.salt?'   ·   7: salt ×'+inv.salt:'')+(inv.cam?'   ·   8: camera ×'+inv.cam:'')+(inv.holy?'   ·   9: holy water ×'+inv.holy:'')+(inv.bottle?'   ·   G: bottle ×'+inv.bottle:'')+(inv.dolls?'   ·   dolls '+inv.dolls+'/5':'')+(inv.nv?'   ·   0: night-vision '+Math.round(inv.nvb*100)+'%':'')+(inv.trap?'   ·   4: trap ×'+inv.trap:'')+(inv.plank?'   ·   planks ×'+inv.plank:'')+(inv.box?'   ·   3: music box ×'+inv.box:'')+'   ·   night '+night+'/'+maxN();gunFP.visible=g;if(isTouch)$('bThrow').textContent=g?'FIRE':'THROW';}
function renderInv(){try{renderStats();fillLampSel();let all={};try{all=JSON.parse(localStorage.getItem('crawler_lore')||'{}');}catch(e){}const el=$('lore');if(el){const n=LORE_ALL.filter(q=>all[q[0]]).length;el.innerHTML='<li><b>'+n+' / '+LORE_ALL.length+' found (across all your nights)</b></li>'+LORE_ALL.filter(q=>all[q[0]]).map(q=>'<li>✔ '+q[1]+'</li>').join('');}}catch(e){}const li=(on,t)=>'<li class="'+(on?'':'off')+'">'+(on?'✔ ':'· ')+t+'</li>';
 $('items').innerHTML=li(true,'Lantern (hold F to raise it)')+li(stones>0,'Stones ×'+stones)+li(keys>0,'Brass keys ×'+keys)+li(inv.box>0,'Music box ×'+inv.box+' (press 3 to set down — lures it)')+li(inv.trap>0,'Bear trap ×'+inv.trap+' (press 4 to set)')+li(inv.energy>0,'Energy drink ×'+(inv.energy||0)+' (press 5 — 30s of endless stamina)')+li(inv.flare>0,'Flare gun (press 6)')+li(inv.salt>0,'Salt ×'+inv.salt+' (press 7 — a circle the dead won\'t cross)')+li(true,'Lantern oil: '+Math.round(inv.oil*100)+'%')+li(inv.battery,'Car battery')+((inv.c1||inv.c2)?li(true,'Radio code: '+(inv.c1?nukeCode.slice(0,2):'__')+(inv.c2?nukeCode.slice(2):'__')):'')+li(inv.plank>0,'Planks ×'+inv.plank+' (bar a door when you close it)')+li(inv.boots,'Soft boots (quieter steps)')+li(inv.shovel,'Shovel')+li(inv.safeKey,'Small iron key (from the grave)')+li(inv.gun,'Shotgun — '+inv.ammo+' shells')+li(inv.fuel,'Fuel can')+li(inv.tkey,'Truck key');
 if(isTouch)$('items').innerHTML=$('items').innerHTML.replace(/hold F to raise it/,'tap LIGHT to raise it').replace(/press \d( to| —|(?=\)))/g,(m,q)=>'tap its button'+(q||''));
 $('outs').innerHTML=li(gens>=3,'Front gate — power it with 3 generators ('+gens+'/3)')+li(inv.fuel&&inv.tkey,'Old truck — fuel can + truck key')+li(keys>=3,'Chapel tunnel — 3 brass keys ('+keys+'/3)')+li(inv.ticket,'Ghost train — conductor\u2019s ticket + pull the signal lever by the railway')+li(inv.cutters,'Back fence in the woods — wire cutters')+li(inv.vkey,'The Underway — Voss\u2019s iron key, the hatch in the mausoleum, then the handcar')+'<li class="off">Things get dropped by crypts, benches, open graves, the well, the bell, the generators…</li>';
 $('kills').innerHTML=monDead?li(true,'It is dead.'):(inv.pages>=6?li(inv.gun,'Shotgun: dig up Marrow\'s grave → iron key → safe by the shed. Two hits, close range.')+li(gens>=3,'Electrocute it: 3 generators, lure it into the flooded hollow, pull the breaker.'):'<li class="off">· Unknown. Find all six pages.</li>');
 drawMap($('mapc'),300,true);$('ach').innerHTML=ACH.map(a=>li(!!ach[a[0]],a[0]==='nuke'&&ach.nuke?'Call it in — the secret ending':a[1])).join('');
 const h0=inv.secret?'<div class="page" style="background:#e9dcc0"><b>SECRET — A CHILD\'S LETTER, LEFT IN THE EMPTY COFFIN</b>Papa — Mr Voss says you are gone, but at night I hear you scratching under the chapel. I ring the bell so you know I am still here. I will keep ringing it until you come up. — Annie</div>':'';let h='';STORY.forEach((s,i)=>{h+=i<inv.pages?'<div class="page"><b>'+(i+1)+' / 6 — '+s[0]+'</b>'+s[1].replace(/\n/g,'<br>')+'</div>':'<div class="page lost">Page '+(i+1)+' — not found yet</div>';});$('pages').innerHTML=h+h0;}
function setGen(g,on){g.on=on;g.bm.color.setHex(on?0xffd9a0:0x1c1a16);g.gl.visible=on;}
function powerAll(on){pathBulbM.color.setHex(on?0xffd9a0:0x1c1a16);pathGlows.forEach(g=>g.visible=on);spark.visible=on;}
const WH={key:'he took the key',page:'he is reading about us',map:'he knows the way now',shovel:'he wants to dig',fuel:'he wants to leave',tkey:'he wants to leave',box:'he likes music',fire:'he will be loud',battery:'who is he calling'};
function take(k){try{dirDid('item');}catch(e){}k.taken=true;pickGroup.remove(k.o);if(k.type==='energy'){inv.energy=(inv.energy||0)+1;try{tone({f:1400,g:.04,dur:.08});}catch(e){}msg('An energy drink! Press 5 to chug it — 30 seconds of sprinting that never runs out. Opening the can is loud.',5);hud();return;}if(WH[k.type]&&R()<.32&&!monDead)setTimeout(()=>{if(mode==='play'){sfx.whisper();msg('“…'+WH[k.type]+'…”',2.6);}},1700);
 if(k.type==='map'){inv.map=true;sfx.paper();msg('The caretaker\'s map. Press TAB to look at it.',4);}
 else if(k.type==='key'){keys++;sfx.chime();makeNoise(16);msg('Brass key '+keys+' of 3 — the jingle carries…',3);}
 else if(k.type==='page'){inv.pages++;if(inv.pages>=6)lore('pages');sfx.paper();{const s=STORY[Math.min(5,inv.pages-1)],n=inv.pages;readNote(s[0],s[1]);later(700,()=>msg('Torn page '+n+' of 6 — it is in your bag',3));}}
 else if(k.type==='doll'){inv.dolls++;try{vox({f:520,f2:700,dur:.5,g:.08,fm:[1200,2400],q:5,br:.3});}catch(e){}if(inv.dolls>=5){DOLLREV=true;award('dolls');msg('The fifth doll. All five heads turn to face the same direction — toward IT. (Its position now shows on your map.)',6);}else msg('A cursed doll ('+inv.dolls+'/5). Its eyes follow you. Find all five.',3.5);hud();}
 else if(k.type==='photo'){const i=inv.photos%5;inv.photos++;readNote(PHOTOS[i][0],PHOTOS[i][1]);lore('photos');if(inv.photos>=5)award('photos');hud();}
 else if(k.type==='binoc'){inv.binoc=true;msg('Binoculars! Hold Z to look far into the dark.',4);hud();}
 else if(k.type==='coin'){inv.coins++;ST2.coins++;try{tone({f:1900,g:.05,dur:.15});tone({f:2500,g:.04,dur:.2,at:.07});}catch(e){}if(inv.coins===1)msg('A silver coin. The hermit in the woods trades for these.',3);if(ST2.coins>=25)award('rich');hud();}
 else if(k.type==='tape'){const i=inv.tapes%5;inv.tapes++;readNote(TAPES[i][0],TAPES[i][1]);eliasVoice(TAPES[i][1]);lore('tapes');if(inv.tapes>=5)award('tapes');hud();}
 else if(k.type==='candle'){inv.candles++;msg('A church candle ('+inv.candles+'/3). There is an altar in the chapel.',3);hud();}
 else if(k.type==='watch'){inv.watch=true;msg('A pocket watch. It ticks faster the closer IT is. Listen to it.',4);hud();}
 else if(k.type==='cutters'){inv.cutters=true;msg('Wire cutters! The back fence in the Whispering Woods — that is a way out.',4);hud();}
 else if(k.type==='collar'){inv.collar=true;msg('An old dog collar. The tag says \u201cBISCUIT\u201d. Somebody might still be waiting for it…',4);hud();}
 else if(k.type==='ticket'){inv.ticket=true;msg('A conductor\u2019s ticket: \u201cHOLLOW REST — ONE WAY\u201d. Pull the signal lever by the railway and the midnight train will stop for you.',5);hud();}
 else if(k.type==='toy'){inv.toy++;sfx.clunk();msg('A wind-up tin toy. Press Y to set it walking — it ticks loudly and wanders off. A moving decoy.',4.5);}
 else if(k.type==='band'){inv.band++;sfx.paper&&sfx.paper();msg('Bandages. Press B to bind a twisted ankle.',3);}
 else if(k.type==='pick'){inv.pick=true;sfx.clunk();msg('Lockpicks. There is a locked box on Voss\u2019s table.',4);}
 else if(k.type==='holy'){inv.holy+=2;sfx.clunk();msg('A flask of holy water — two splashes. Press 9 when it is right in front of you: it burns, and it runs.',6);}
 else if(k.type==='nv'){inv.nv=true;inv.nvb=1;sfx.clunk();msg('A night-vision monocle. Press 0 to see in the dark — until the battery dies.',5);}
 else if(k.type==='journal'){JR++;const j=JOURNALS[(JR-1)%JOURNALS.length];lore('j'+(((JR-1)%3)+1));sfx.paper();readNote(j[0],j[1]);stat('journals',1);if(JR>=3)award('journals');}
 else if(k.type==='cam'){inv.cam+=4;sfx.clunk();msg('An old flash camera, 4 shots left. Press 8 to take a photo — the flash can blind things, and photos show what your eyes miss.',6);}
 else if(k.type==='fire'){inv.fire+=3;sfx.paper();msg('A string of firecrackers (×3). Press 5 to light and throw one — VERY loud, and it lasts.',5);}
 else if(k.type==='flare'){inv.flare++;sfx.clunk();msg('A flare gun with one flare. Press 6 — it lights up where it lands and draws it there for a long time.',5);}
 else if(k.type==='salt'){inv.salt++;sfx.paper();msg('A bag of salt. Press 7 to pour a circle. The dead will not cross it.',5);}
 else if(k.type==='oil'){inv.oil=Math.min(1,inv.oil+.6);sfx.clunk();msg('Lantern oil. You top up the lantern.',3);}
 else if(k.type==='battery'){inv.battery=true;sfx.clunk();makeNoise(10);msg('A heavy car battery. Something out here must still need power.',4.5);}
 else if(k.type==='trap'){inv.trap++;sfx.clunk();makeNoise(10);msg('A rusted bear trap. Press 4 to set it on the ground. If it steps in it, it is pinned for a few seconds.',5);}
 else if(k.type==='plank'){inv.plank++;sfx.clunk();makeNoise(8);msg('A plank. Close a door while carrying one and you will bar it shut.',4.5);}
 else if(k.type==='boots'){inv.boots=true;msg('Soft-soled boots. Your walking and running are quieter now.',4);}
 else if(k.type==='box'){inv.box++;sfx.chime();makeNoise(8);msg('A wind-up music box. Press 3 to set it down — it will sing, and IT will come to listen.',5);}
 else if(k.type==='shovel'){inv.shovel=true;sfx.clunk();makeNoise(10);msg('A shovel. Something is buried here that should not be.',3.5);}
 else if(k.type==='fuel'){inv.fuel=true;sfx.clunk();makeNoise(10);msg('A fuel can, half full. It sloshes.',3);}
 else{inv.tkey=true;sfx.chime();makeNoise(13);msg('A truck key on a rusted ring.',3);}
 hud();save();}

const NIGHT_RULES=[null,
 ['NIGHT 1','“Whatever you hear tonight, do not answer it.”'],
 ['NIGHT 2','The fog is thicker. It is faster.'],
 ['NIGHT 3','The dead are waking. Watch where you step.'],
 ['NIGHT 4','Its hearing is sharper. Your lantern burns faster.'],
 ['NIGHT 5 — THE LAST NIGHT','It knows you are still here. It will not stop looking.']];
function maxN(){return (MOD.one||MOD.endless)?1:(D&&D.n==='Nightmare'?3:5);}
function nightRule(){if(maxN()===3&&night===3)return 5;return night;}
function rollWeather(){WX=['clear','fog','rain'][(R()*3)|0];setTimeout(()=>{try{if(WX==='fog')scene.fog.density*=1.55;else if(WX==='clear')scene.fog.density*=.9;FOGB=scene.fog.density;}catch(e){}},5);setTimeout(()=>{if(mode==='play'&&!TUT.on)msg(WX==='fog'?'Tonight: thick fog. You can barely see — but neither can anything else.':WX==='rain'?'Tonight: pouring rain. It drowns out some of your noise.':'Tonight: clear sky. Bright moon. Every sound carries.',4);},5500);}
const GNT=['','It has learned your footsteps.','It is listening at the doors.','The house is helping it now.','LAST NIGHT. If it takes you now, you stay.'];
function ghNight(){const it=$('intro'),n=Math.min(maxN(),night);it.innerHTML='<div style="font-size:1.8em;color:#b33">NIGHT '+n+' OF '+maxN()+'</div><div>'+(n>=maxN()?GNT[4]:GNT[Math.min(3,n-1)])+'</div><div style="font-size:.7em;color:#887">You keep everything you found.</div>';it.style.display='flex';it.classList.remove('run');void it.offsetWidth;it.classList.add('run');setTimeout(()=>{it.style.display='none';it.innerHTML=INTRO0;},5200);}
function applyNight(card){if(GH.on){if(card)ghNight();return;}rollWeather();if(night>=maxN()&&maxN()>1)setTimeout(()=>{if(mode==='play')narrate('This is the last night. If it catches you now, you will not wake up.');},4500);setTimeout(()=>{if(mode==='play'&&!TUT.on)zoneBanner({n:'NIGHT '+night,sub:NTITLE[Math.min(4,Math.max(0,night-1))]});},2500);const r=nightRule();setTimeout(()=>{FOGB=scene.fog.density;},0);if(night>=5&&!dbgUsed&&!D.practice)award('night5');scene.fog.density=dawnOn?scene.fog.density:(r>=2?.074:.062);if(r>=3)goLate();
 if(card){const it=$('intro');const L=NIGHT_RULES[Math.min(5,r)];it.innerHTML='<div style="font-size:1.8em;color:#b33">'+L[0]+(maxN()===3&&r===5?'':' <span style="font-size:.5em;color:#887">of '+maxN()+'</span>')+'</div><div>'+L[1]+'</div><div style="font-size:.7em;color:#887">You wake where you started, with everything you found.</div>';
  it.style.display='flex';it.classList.remove('run');void it.offsetWidth;it.classList.add('run');sfx.sting(.6);setTimeout(()=>{it.style.display='none';it.innerHTML=INTRO0;},5200);}}
function nHear(){const r=nightRule();return r>=4?1.25:1;}
function nOil(){return nightRule()>=4?1.6:1;}

const VB={on:false,pend:0,st:'walk',t:0,cd:0,stun:0,ph:0,path:null,pt:0,pi:1,wait:0,said:0,hits:0,last:0,fall:0};
function bossReset(){Object.assign(VB,{on:false,pend:0,st:'walk',t:0,cd:0,stun:0,ph:0,path:null,pt:0,pi:1,wait:0,said:0,hits:0,last:0,fall:0});voss.visible=false;}
function bossArm(){if(D.practice||inv.pages<6||VB.on)return;VB.pend=9;}
function vossSay(t,s){voss.userData.talk=(s||3.5)*.8;caption('Voss: '+t);msg('VOSS: “'+t+'”',s||3.5);try{const vp=voss.position,dc=Math.hypot(vp.x-P.x,vp.z-P.z);hvPlay(t,{quiet:1,g:1.2,dest:dc>4?(makePan(vp.x,1.6,vp.z)||master):master,on:d=>{voss.userData.talk=d;}});}catch(e){}}
function bossStart(){VB.on=true;VB.st='walk';VB.cd=2;VB.hits=0;voss.visible=true;voss.position.set(COT.x+2.6,0,COT.z+3.2);voss.rotation.set(0,0,0);
 const u=voss.userData;u.la.rotation.x=1.45;u.ra.rotation.x=1.12;sfx.slam();sfx.sting(1);shakeT=.4;
 vossSay('Elias…? ELIAS! What did you DO to him?',5);
 setTimeout(()=>{if(VB.on&&mode==='play')vossSay('Forty years I fed him. Forty years! You will take his place in that grave.',5);setTimeout(()=>{if(VB.on&&mode==='play')vossSay('Margaret was going to LEAVE me. Marrow should never have dug under that chapel!',5);},16000);setTimeout(()=>{if(VB.on&&mode==='play')vossSay('And the girl… I never touched the girl. She FELL. I only buried her. Somebody had to.',5);},30000);},5200);
 setTimeout(()=>{if(VB.on&&mode==='play')msg(dug?'Voss is coming for you. Lead him over Marrow’s OPEN GRAVE.':'Voss is coming for you. Dig Marrow’s grave open (shovel) and lead him into it.',6);},10600);}
function vossWalk(ph,run){const u=voss.userData;wlkLegs(u,ph,run?1.3:.82);u.la.rotation.x=1.45-wlk('la',ph)*(run?1:.6);u.la.rotation.z=.06;if(VB.st!=='swing'){u.ra.rotation.x=1.12-wlk('ra',ph)*.25;u.ra.rotation.z=-.08;}voss.position.y=(wlk('b',ph)+.012)*(run?1.9:1.2);voss.rotation.x=run?.14:.05;voss.rotation.z=wlk('s',ph)*(run?1:1.25);u.hd.rotation.set(.12-wlk('b',ph)*2,Math.sin(ph*.5)*.06,-wlk('s',ph)*.8);}
function vossHit(){VB.hits++;P.hidden=null;sfx.crash();splat(5);shakeT=.6;flashT=.12;
 if(VB.hits>=2||P.down){vossKill();return;}
 grab({cd:0,vb:1},false);VB.cd=4.2;vossSay(['Lie still.','Down you go.','Into the ground with you.'][(R()*3)|0],2.5);}
function vossKill(){mode='dead';P.down=false;$('down').style.display='none';try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}sfx.scare();splat(14);
 wake=night<maxN();if(!wake){try{localStorage.removeItem('crawler_save');}catch(e){}}$('deadh').textContent=wake?'NIGHT '+night+' — VOSS GOT YOU':'VOSS GOT YOU';$('retry').textContent=wake?'WAKE UP':'START OVER';
 $('deadsub').textContent='He drags you to Marrow’s grave by the ankles and starts to shovel.'+(wake?'  You wake at the gate. He is still out there.':'')+'  Tip: lead him over the open grave — or set a bear trap in his path.';$('dead').style.display='flex';}
function updVoss(dt){if(VB.pend>0&&monDead&&!VB.on){VB.pend-=dt;if(VB.pend<=0)bossStart();}
 if(!VB.on)return;const v=voss.position,pd=Math.hypot(v.x-P.x,v.z-P.z);VB.cd-=dt;
 if(VB.fall>0)return;
 // the open grave
 if(dug&&VB.stun<=0&&Math.abs(v.x-GRAVE.x)<.8&&Math.abs(v.z-GRAVE.z)<1.3){VB.fall=1;trueEnding();return;}
 // bear traps
 for(const t of traps){if(t.on&&t.arm<=0&&Math.hypot(v.x-t.x,v.z-t.z)<1){t.on=false;t.m.visible=false;VB.stun=6;sfx.crash();vossSay('AARGH — my leg!',3);caption('Voss screaming');}}
 if(VB.stun>0){VB.stun-=dt;const u=voss.userData;u.ll.rotation.x=-.7+Math.sin(elapsed*14)*.1;u.rl.rotation.x=.25;u.la.rotation.x=1.95;u.ra.rotation.x=1.6;voss.rotation.x=.35;voss.rotation.z=Math.sin(elapsed*9)*.08;voss.position.y=Math.max(0,Math.sin(elapsed*6))*.05;u.hd.rotation.x=.5+Math.sin(elapsed*11)*.08;return;}voss.rotation.z=0;
 // where to go
 let tx=P.x,tz=P.z,sp=pd<14?3.9:3.3;
 if(P.hidden){if(pd<3.4){sp=0;VB.wait+=dt;if(!VB.said){VB.said=1;vossSay('I buried every one of those coffins. I know where you are.',4);}if(VB.wait>9){vossHit();VB.wait=0;}}}else{VB.wait=0;VB.said=0;}
 if(P.down)sp=pd>1.6?2.2:0;
 VB.pt-=dt;if(!VB.path||VB.pt<=0){VB.path=findPath(v.x,v.z,tx,tz);VB.pi=1;VB.pt=VB.path?.8:2.5;}
 let rt={x:tx,z:tz};if(VB.path&&VB.path.length>1){while(VB.pi<VB.path.length-1&&Math.hypot(VB.path[VB.pi].x-v.x,VB.path[VB.pi].z-v.z)<.6)VB.pi++;let k=Math.min(VB.path.length-1,VB.pi+6);while(k>VB.pi&&!clearLine(v.x,v.z,VB.path[k].x,VB.path[k].z))k--;rt=VB.path[k];}
 let dx=rt.x-v.x,dz=rt.z-v.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;
 if(sp>0&&pd>1.2){const st=Math.min(sp*dt,d);v.x+=dx*st;v.z+=dz*st;resolve(v,.4);VB.ph+=st*3.2;vossWalk(VB.ph,sp>3.5);const want=Math.atan2(dx,dz);let df=want-voss.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));voss.rotation.y+=df*Math.min(1,dt*6);
  VB.last+=st;if(VB.last>1.6){VB.last=0;sfx.step(.45,false,false);}}
 for(const dr of DOORS){if(!dr.open&&Math.hypot(v.x-dr.x,v.z-dr.z)<1.5){setDoor(dr,true);sfx.door();}}
 // swing the shovel
 const u=voss.userData;if(VB.st==='swing'){VB.t+=dt;const wu=Math.min(1,VB.t/.45),st=Math.max(0,VB.t-.45);u.ra.rotation.x=VB.t<.45?1.12-wu*2.8:Math.min(1.05,-1.68+st*16);u.la.rotation.x=VB.t<.45?1.45-wu*2.75:Math.min(1.1,-1.3+st*15);voss.rotation.x=VB.t<.45?-.12*wu:Math.min(.3,st*1.2);u.hd.rotation.x=VB.t<.45?-.15:.3;if(VB.t>.6&&!VB.hitDone){VB.hitDone=1;if(pd<1.9&&!P.hidden)vossHit();else sfx.whoosh();}if(VB.t>.9){VB.st='walk';u.ra.rotation.x=1.12;}}
 else if(pd<1.6&&VB.cd<=0&&!P.hidden){VB.st='swing';VB.t=0;VB.hitDone=0;VB.cd=1.6;sfx.groan(.3);}
 if(pd<9&&R()<dt*.12)vossSay(['You should have stayed in the ground.','Come out, watchman.','I kept him fed. I kept this town SAFE.','I can hear you breathing.','Margaret. She would have told everyone.','She rang that bell for nine nights. I still hear it.'][(R()*6)|0],2.6);
}
const ZEAT={on:false,list:[],
 go(G){this.on=true;this.list=[];if(!ZMOD.ready)attachZombieModels();const offs=[[3.4,-.6],[-3.2,1.2],[.4,-4.2]],spots=[[1.05,.2],[-1.05,.35],[.05,-1.45]];
  zombies.forEach((z,i)=>{if(!z.m)return;z.g.children.forEach(c=>{if(c!==z.m)c.visible=false;});z.state='eat';z.g.visible=true;z.x=G.x+offs[i][0];z.z=G.z+offs[i][1];z.tx=G.x+spots[i][0];z.tz=G.z+spots[i][1];z.d0=i*.45;z.g.position.set(z.x,-1.9,z.z);z.g.rotation.set(0,Math.atan2(G.x-z.x,G.z-z.z),0);this.list.push(z);});},
 upd(dt,t,ph){for(const z of this.list){const g=z.g,tt=t-z.d0;if(tt<0){g.position.y=-1.9;continue;}
   if(ph==='come'){if(tt<2.2){g.position.y=-1.9+Math.min(1,tt/2.2)*1.9;g.rotation.x=.4*(1-tt/2.2);zPlay(z,'walk',.35);}
    else{const dx=z.tx-z.x,dz=z.tz-z.z,d=Math.hypot(dx,dz);g.position.y=0;g.rotation.x*=.9;if(d>.05){const sp=Math.min(d,1.25*dt);z.x+=dx/d*sp;z.z+=dz/d*sp;zPlay(z,'walk',1.1);}else zPlay(z,'walk',.25);g.position.x=z.x;g.position.z=z.z;}}
   else{z.x+=(z.tx-z.x)*Math.min(1,dt*3);z.z+=(z.tz-z.z)*Math.min(1,dt*3);g.position.set(z.x,Math.abs(Math.sin(t*9+z.d0*5))*.04,z.z);g.rotation.x=.42+Math.sin(t*7+z.d0*3)*.1;zPlay(z,'walk',2.2);}
   let a=Math.atan2(GRAVE.x-z.x,GRAVE.z-z.z);if(ph==='eat')a+=Math.sin(t*5+z.d0*4)*.25;g.rotation.y=a;
   if(z.mx)z.mx.update(dt);}},
 hide(){this.on=false;for(const z of this.list){z.state='off';z.g.visible=false;z.g.rotation.set(0,0,0);}this.list=[];}};
function trueEnding(){if(mode==='cut'||mode==='win')return;try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}$('mini').style.display='none';
 const G=GRAVE;let ph=0;const arms2=[];
 const shots=[
  {dur:4.5,sub:'He does not see the open grave until he is in it.',start(){voss.visible=true;voss.position.set(G.x,0,G.z);sfx.crash();sfx.groan(.8);},cam(k,t,dt){voss.position.y=-Math.min(1.1,t*1.6);voss.rotation.x=Math.min(.5,t*.4);vossWalk(t*14,true);camMove([G.x+4,2,G.z+4],[G.x+3,1.4,G.z+3],[G.x,.6,G.z],[G.x,0,G.z],k);}},
  {dur:7.5,sub:'He is not alone down here.',sub2:'They have been waiting a long time for him.',start(){ZEAT.go(G);vossSay('What — what is that —',3);setTimeout(()=>{try{sfx.groan(.9);}catch(e){}},300);setTimeout(()=>{try{sfx.groan(.8,pan());}catch(e){}},1400);},
   cam(k,t,dt){voss.position.y=-1.1+Math.min(.45,t*.35);const u=voss.userData;u.la.rotation.x=-2.4+Math.sin(t*9)*.35;u.ra.rotation.x=-2.3+Math.cos(t*8)*.35;u.hd.rotation.set(-.3,Math.sin(t*3)*.6,0);ZEAT.upd(dt,t,'come');
    camMove([G.x+4.4,1.8,G.z+4],[G.x+3.4,1.55,G.z+3.1],[G.x,.4,G.z],[G.x,.1,G.z],k);}},
  {dur:7,sub:'They drag him back down.',sub2:'Voss screams for a long time.',start(){try{vossVoice('No! NO! Get OFF me! GET OFF!');}catch(e){}sfx.tear();sfx.scare();setTimeout(()=>{try{sfx.tear();sfx.groan(1);}catch(e){}},900);setTimeout(()=>{try{sfx.tear();}catch(e){}},2300);setTimeout(()=>{try{vossVoice('Elias! ELIAS, HELP M—');}catch(e){}},2600);setTimeout(()=>{try{sfx.tear();sfx.groan(.9,pan());}catch(e){}},3800);},
   cam(k,t,dt){const u=voss.userData;voss.position.y=-.65-k*1.1;u.la.rotation.x=-2.6+Math.sin(t*17)*.6;u.ra.rotation.x=-2.5+Math.cos(t*15)*.6;u.hd.rotation.set(-.5+Math.sin(t*11)*.3,Math.sin(t*7)*.7,0);voss.rotation.z=Math.sin(t*13)*.15;ZEAT.upd(dt,t,'eat');
    if(R()<dt*6)try{bleed(G.x+rr(-.4,.4),.2,G.z+rr(-.6,.6),4,1.3);}catch(e){}
    camMove([G.x+3.3,2.1,G.z+3],[G.x+2.6,1.8,G.z+2.4],[G.x,0,G.z],[G.x,-.3,G.z],k);},end(){voss.visible=false;voss.rotation.z=0;}},
  {dur:3,sub:'',start(){},cam(k,t,dt){ZEAT.upd(dt,t+7,'eat');camMove([G.x+2.6,1.8,G.z+2.4],[G.x+2.9,2,G.z+2.7],[G.x,-.3,G.z],[G.x,-.2,G.z],k);},end(){ZEAT.hide();}},
  {dur:4,sub:'Then it is quiet.',start(){},cam(k){camMove([G.x+2,1.1,G.z+2.5],[G.x+2.4,1.5,G.z+3.2],[G.x,0,G.z],[G.x,0,G.z],k);}},
  {dur:7,sub:'Dawn. The chain on the gate is hanging loose.',sub2:'Nobody is holding it.',start(){dawnOn=true;dawnDome.visible=true;pl.visible=true;pl.position.set(0,0,-H+6);pl.rotation.set(0,Math.PI,0);gateL.rotation.y=1.45;gateR.rotation.y=-1.45;},
   cam(k,t,dt){ph+=dt*5;plWalk(ph);pl.position.z=-H+6-k*12;camMove([0,4,-H+18],[0,14,-H+30],[0,1.2,-H+2],[0,1,-H-6],k);}}];
 playCut(shots,()=>{ZEAT.hide();pl.visible=false;voss.visible=false;VB.on=false;showWin('true');});}
function bolt(){if(!CAT.on){try{lightningBolt();}catch(e){}if(R()<.3&&mode==='play'){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);FACE.position.set(P.x+fx*6+rr(-1.5,1.5),1.5,P.z+fz*6);ST2.faceT=.2;setTimeout(()=>{try{sfx.behind();}catch(e){}},90);}mon.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive)o.material.emissive.setHex(0x3a3634);});setTimeout(()=>{mon.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive)o.material.emissive.setHex(0x000000);});},260);
 if(R()<.18){const t=tombs.filter(t=>t.h>1.8&&Math.hypot(t.x-P.x,t.z-P.z)<35).sort(()=>R()-.5)[0];if(t){setTimeout(()=>{try{sfx.crash();}catch(e){}for(let i=0;i<8;i++){const g=glow(t.x+rr(-.25,.25),t.h*rr(.3,1),t.z+rr(-.25,.25),0xff7020,rr(.4,.8),.9);revs.push({g,t:rr(14,22)});}hear(t,40);caption('lightning struck a gravestone — it is burning');shakeT=.5;},420);}}}
 if(CAT.on){setTimeout(()=>{try{nz({type:'lowpass',f:90,g:.3,dur:1.5});}catch(e){}},450);return;}flashT=.55;thunCover=3;setTimeout(()=>{try{sfx.thunder();}catch(e){}},450);shakeT=Math.max(shakeT,.15);if(!monDead)sndT=2.2;}
function updStorm(dt){thunCover=Math.max(0,thunCover-dt);
 if(stormOn>0){stormOn-=dt;boltT-=dt;if(boltT<=0){boltT=rr(6,12);bolt();}if(stormOn<=0){stormT=rr(110,170);msg('The storm moves off. Every step counts again.',3);}}
 else if(!dawnOn){stormT-=dt;if(stormT<=0){stormOn=rr(45,65);boltT=3;msg('A storm is rolling in. When the lightning flashes, the thunder COVERS YOUR NOISE for a few seconds — run then.',6);}}
 const nl=$('nlbl');if(nl){if(thunCover>0){nl.textContent='THUNDER — YOU ARE COVERED';nl.style.color='#8cf';}else if(nl.textContent!=='YOUR NOISE'){nl.textContent='YOUR NOISE';nl.style.color='';}}}
const REC=[],NE=[],BRP={_p:0};let recT=0,repAnim=0;
function recTick(dt){recT+=dt;if(recT<.1)return;recT=0;REC.push({t:elapsed,px:P.x,pz:P.z,mx:mon.position.x,mz:mon.position.z,h:M.state==='hunt'});if(REC.length>140)REC.shift();while(NE.length&&elapsed-NE[0].t>15)NE.shift();}
function recNoise(x,z,r,heard,first){NE.push({t:elapsed,x,z,r:Math.min(r,40),heard,first});if(NE.length>80)NE.shift();}
function noiseName(e){if(e.r<6)return 'breathing';if(e.r<13)return 'a quiet step';if(e.r<22)return 'footsteps';if(e.r<31)return 'running / something loud';return 'a LOUD noise';}
function showReplay(){const cv=$('rep');if(!cv||REC.length<5){if(cv)cv.style.display='none';$('replbl').textContent='';return;}cv.style.display='block';
 const c=cv.getContext('2d'),W=cv.width,t0=REC[0].t,t1=REC[REC.length-1].t,span=Math.max(1,t1-t0);
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;REC.forEach(r=>{x0=Math.min(x0,r.px,r.mx);x1=Math.max(x1,r.px,r.mx);z0=Math.min(z0,r.pz,r.mz);z1=Math.max(z1,r.pz,r.mz);});
 const cx=(x0+x1)/2,cz=(z0+z1)/2,half=Math.max(10,(x1-x0)/2+6,(z1-z0)/2+6),sc=W/(half*2),X=x=>(x-cx)*sc+W/2,Z=z=>(z-cz)*sc+W/2;
 const key=NE.filter(e=>e.first&&e.t>=t0-1).pop();$('replbl').textContent=key?'It heard '+noiseName(key)+' — '+(t1-key.t).toFixed(1)+' seconds before it reached you.':'It found you without ever hearing you clearly. It was already close.';
 const start=performance.now(),me=++repAnim;
 function draw(){if(me!==repAnim||mode!=='dead')return;requestAnimationFrame(draw);const el=((performance.now()-start)/1000)%(span/2+2),tt=Math.min(t1,t0+el*2);
  c.fillStyle='#080303';c.fillRect(0,0,W,W);c.fillStyle='#211a18';for(const b of boxes){if(b.off)continue;c.fillRect(X(b.x0),Z(b.z0),(b.x1-b.x0)*sc,(b.z1-b.z0)*sc);}for(const k of circles){c.beginPath();c.arc(X(k.x),Z(k.z),Math.max(1,k.r*sc),0,7);c.fill();}
  for(const e of NE){if(e.t<t0||e.t>tt)continue;const a=tt-e.t;if(a>1.6)continue;const k=a/1.6;c.strokeStyle=e.first?'rgba(255,40,30,'+(1-k)+')':'rgba(220,220,220,'+(.55*(1-k))+')';c.lineWidth=e.first?3:1.5;c.beginPath();c.arc(X(e.x),Z(e.z),Math.max(2,e.r*sc*k),0,7);c.stroke();
   if(e.first){c.fillStyle='rgba(255,70,60,'+(1-k)+')';c.font='bold 13px Georgia';c.fillText('IT HEARD THIS',X(e.x)+6,Z(e.z)-8);}}
  let lp=null,lm=null;c.lineWidth=2;for(const r of REC){if(r.t>tt)break;if(lp){c.strokeStyle='rgba(230,230,230,.35)';c.beginPath();c.moveTo(X(lp.px),Z(lp.pz));c.lineTo(X(r.px),Z(r.pz));c.stroke();c.strokeStyle=r.h?'rgba(255,40,30,.6)':'rgba(150,40,40,.4)';c.beginPath();c.moveTo(X(lp.mx),Z(lp.mz));c.lineTo(X(r.mx),Z(r.mz));c.stroke();}lp=r;}
  if(lp){c.fillStyle='#fff';c.beginPath();c.arc(X(lp.px),Z(lp.pz),5,0,7);c.fill();c.fillStyle=lp.h?'#ff2a1a':'#a33';c.beginPath();c.arc(X(lp.mx),Z(lp.mz),6,0,7);c.fill();}
  c.fillStyle='#cbb';c.font='12px Georgia';c.fillText('REPLAY — what it heard   (you = white, it = red)',8,16);c.fillText('-'+(t1-tt).toFixed(1)+'s',W-44,W-10);}
 draw();}

let CAMT=0,camFl=0,wfl=null;const revs=[];
function snap(){if(mode!=='play'||P.down||P.hidden||CAMT>0)return;if(inv.cam<=0){msg('No film left.',1.4);return;}inv.cam--;hud();CAMT=.001;camFl=0;camFP.visible=true;}
function doFlash(){if(!wfl){wfl=document.createElement('div');wfl.style.cssText='position:fixed;inset:0;background:#f4f8ff;opacity:0;pointer-events:none;z-index:18;transition:opacity .6s';document.body.appendChild(wfl);}
 wfl.style.transition='none';wfl.style.opacity=.93;requestAnimationFrame(()=>requestAnimationFrame(()=>{wfl.style.transition='opacity .7s';wfl.style.opacity=0;}));muzzleT=.09;try{tone({f:6300,g:.03,dur:3.6,a:.01});}catch(e){}SFXS.ring=2;
 try{nz({f:3200,q:3,g:.45,dur:.03});nz({f:1400,q:2,g:.3,dur:.05,at:.07});tone({f:1800,f2:6500,g:.04,dur:.7,at:.1});}catch(e){}hear(P,8);
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),inView=(x,z,r)=>{const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);return d<r&&(dx*fx+dz*fz)/(d||1)>.55&&clearLine(P.x,P.z,x,z);};let hit=false;
 if(!monDead&&inView(mon.position.x,mon.position.z,11)){hit=true;M.stun=3.6;M.wind=0;sfx.screech();award('photo');sndT=2;msg('The flash sears its pinprick eyes. It reels back — RUN.',3.5);caption('shrieking, blinded');}
 zombies.forEach(z=>{if((z.state==='chase'||z.state==='idle')&&inView(z.x,z.z,9)){hit=true;z.state='stun';z.t=3;}});
 if(VB.on&&VB.stun<=0&&inView(voss.position.x,voss.position.z,10)){hit=true;VB.stun=2.6;vossSay('My EYES —',2.5);}
 if(hit)return;
 const want={map:1,key:1,fuel:1,tkey:1,page:1,shovel:1,battery:1,oil:1};let best=null,bd=17;for(const k of picks){if(k.taken||!want[k.type])continue;const d=Math.hypot(k.x-P.x,k.z-P.z);if(d<bd&&inView(k.x,k.z,17)){bd=d;best=k;}}
 if(best){const g=glow(best.x,.35,best.z,0xbfe6ff,1.6,0);g.material.fog=false;revs.push({g,t:7});msg('In the photo, something lies in the grass over there — it is still glowing in your eyes.',4.5);}
 else if(R()<.25){setTimeout(()=>{if(mode==='play')faceFlash();},350);msg('Just graves in the photo. And… a face. Right behind you.',3);}
 else msg('Just graves in the photo.',2);}
function updCamFP(dt){if(CAMT>0){CAMT+=dt;const t=CAMT,up=t<.28?t/.28:t>.8?Math.max(0,1-(t-.8)/.3):1,e=up*up*(3-2*up);
  camFP.position.set(.02+(1-e)*.15,-.32+e*.24,-.3);camFP.rotation.set((1-e)*.9,(1-e)*-.4,(1-e)*.3);
  if(t>.32&&!camFl){camFl=1;doFlash();camFP.userData.fb.material.emissive.setHex(0xffffff);}if(t>.45)camFP.userData.fb.material.emissive.setHex(0x222222);
  if(t>1.1){CAMT=0;camFP.visible=false;}lantern.visible=!(e>.4);}
 for(let i=revs.length-1;i>=0;i--){const r=revs[i];r.t-=dt;r.g.material.opacity=Math.min(.8,r.t*.3,(7-r.t)*2)*(0.75+Math.sin(elapsed*6)*.25);if(r.t<=0){scene.remove(r.g);revs.splice(i,1);}}}
// the phone
const PLACES=[['the chapel',CH.x,CH.z],['the shed',SH.x,SH.z],['Voss’s cottage',COT.x,COT.z],['the well',WELL.x,WELL.z],['the bell',BELL.x,BELL.z],['the flooded hollow',HOL.x,HOL.z],['the statue',0,0],['the scarecrow',SCR.x,SCR.z],['the truck',TRUCK.x,TRUCK.z],['the front gate',0,-H+3]];
function placeOf(x,z){let b=PLACES[0],bd=1e9;for(const p of PLACES){const d=Math.hypot(p[1]-x,p[2]-z);if(d<bd){bd=d;b=p;}}return b[0];}
function phonePan(){if(!actx)return null;if(!PH.pn){PH.pn=actx.createPanner();try{PH.pn.panningModel=PANM;}catch(e){}PH.pn.distanceModel='inverse';PH.pn.refDistance=3;PH.pn.rolloffFactor=1;try{if(isFinite(PH.x+PH.z))PH.pn.setPosition(PH.x,1.4,PH.z);}catch(e){}PH.pn.connect(wet);}return PH.pn;}
function phoneVoice(n){const d=phonePan();if(!d)return;for(let i=0;i<n;i++){const f=rr(115,150);try{vox({f:f,f2:f*rr(.8,1.05),dur:rr(.12,.28),g:.22,fm:[rr(500,900),rr(1100,1900)],br:.5,at:i*.27,dest:d});}catch(e){}}}
function answerPhone(){PH.ring=0;PH.uses++;PH.cd=rr(170,260);sfx.clunk();PH.hs.position.y=1.6;setTimeout(()=>{PH.hs.position.y=1.42;},6500);let line;
 if(PH.uses===1)line=monDead?'…it is dead. But he is not. Voss is still awake.':'…it’s me. It’s YOU. Listen — right now it is near '+placeOf(mon.position.x,mon.position.z)+'. Stay away from there.';
 else if(PH.uses===2){const want={key:1,page:1,fuel:1,tkey:1,shovel:1,map:1};let b=null,bd=1e9;for(const k of picks){if(k.taken||!want[k.type])continue;const d=Math.hypot(k.x-P.x,k.z-P.z);if(d<bd){bd=d;b=k;}}line=b?'…'+NAMES[b.type].replace('the ','the ')+'… it is by '+placeOf(b.x,b.z)+'. Hurry. It heard the phone too.':'…you already have everything. Why are you still here?';}
 else if(PH.uses===3){line='…turn around.';setTimeout(()=>{if(mode==='play')behindYou();},2600);}
 else{line='(no voice — only clicking. Slow, wet clicking, right against the receiver. Something is breathing into the phone.)';const d=phonePan();for(let i=0;i<14;i++)try{nz({f:rr(1500,2600),q:6,g:.3,dur:.04,at:.3+i*rr(.18,.35),dest:d||master});}catch(e){}phoneVoice(0);}
 phoneVoice(Math.min(14,4+line.length/6|0));caption('your own voice, on the phone');msg('THE PHONE — your own voice: “'+line+'”',7);}
function updExtras(dt){updCamFP(dt);
 // phone
 if(PH.lt)PH.lt.intensity=PH.ring>0?(R()<.15?0:.9):(.45+(R()<.03?-.4:0));
 if(mode==='play'&&!dawnOn){const pd=Math.hypot(P.x-PH.x,P.z-PH.z);if(PH.ring>0){PH.ring-=dt;PH.bt-=dt;if(PH.bt<=0){PH.bt=3;const d=phonePan();if(d){for(let i=0;i<2;i++){try{tone({f:440,g:.12,dur:.4,at:i*.6,dest:d});tone({f:480,g:.12,dur:.4,at:i*.6,dest:d});}catch(e){}}}caption('a phone ringing');hear(PH,22);}
   if(PH.ring<=0){PH.cd=rr(110,190);}}
  else{PH.cd-=dt;if(PH.cd<=0&&pd<45&&elapsed>(night>1?60:240)){PH.ring=16;PH.bt=0;if(!TH.ph){TH.ph=1;msg('A phone is ringing. Out here? By the front gate. It is loud — the Throat Crawler will hear it too.',5);}}}}
 // it copies your sounds
 if(mode==='play'&&!monDead&&heardEver&&M.state!=='hunt'){M.mimT=(M.mimT===undefined?rr(40,70):M.mimT)-dt;if(M.mimT<=0){M.mimT=rr(50,95);const pd=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);
  if(pd>9&&pd<34){if(M.state==='wander')M.pause=3;for(let i=0;i<6;i++)nz({f:rr(300,520),q:.8,g:.5,dur:.11,at:i*.44,dest:panner});if(R()<.5){if(R()<.5){for(let i=0;i<2;i++)vox({f:i?190:230,f2:i?150:200,dur:i?.35:.22,g:.16,fm:[750,1500],br:.7,at:2.9+i*.3,dest:panner});setTimeout(()=>caption('someone calling “help”… in YOUR voice'),3000);}else vox({f:170,f2:115,dur:.4,g:.18,fm:[700,1300],br:.9,at:2.9,dest:panner});}sndT=3;caption('footsteps… they sound like yours');
   if(!TH.mim){TH.mim=1;setTimeout(()=>{if(mode==='play')msg('Those were YOUR footsteps. Over there. It is copying the sounds you make.',5);},2800);}}}}
 // something on the crypt roof
 if(mode==='play'&&inCrypt()){P.rf=(P.rf===undefined?rr(12,25):P.rf)-dt;if(P.rf<=0){P.rf=rr(35,70);for(let i=0;i<6;i++)nz({type:'lowpass',f:rr(140,220),g:.7,dur:.13,at:i*.48});setTimeout(()=>{shakeT=Math.max(shakeT,.15);},300);caption('long fingers on the roof');if(!TH.roof){TH.roof=1;msg('Something is on the roof. Right above you.',3.5);}}}}

let SNOW=null,snowMap=null,groundMap0=null;
function applyMods(){MOD.winter=MOD.daily=MOD.halloween=MOD.endless=false;// sky / fog / light per modifier
 const fogC=MOD.blood?0x1c0606:MOD.winter?0x1a1f28:0x05070a;scene.fog.color.setHex(fogC);
 SKY.setHex(MOD.blood?0x160303:MOD.winter?0x10141c:0x05070c);scene.background.copy(SKY);
 hemi.color.setHex(MOD.blood?0x7a2a22:MOD.winter?0x60708a:0x3a4c70);moon.color.setHex(MOD.blood?0xd04030:MOD.winter?0xb0c4e8:0x8fa6d8);moon.intensity=moonBase=MOD.blood?.5:MOD.winter?.5:.38;FOGB=scene.fog.density;if(MOD.halloween){buildPumpkins();scene.fog.color.setHex(0x160a04);}pumpkins.forEach(g=>{g.visible=MOD.halloween;});
 if(MOD.winter){hemi.intensity=hemiBase=.38;}
 if(!groundMap0)groundMap0=ground.material.map;
 if(MOD.winter){if(!snowMap){snowMap=tex(512,(x,s2)=>{x.fillStyle='#c9d0d8';x.fillRect(0,0,s2,s2);speck(x,s2,9000,['#e8eef4','#aeb7c2','#f6f9ff','#9aa4b0'],.7,2.2);},0);snowMap.repeat.copy(groundMap0.repeat);}ground.material.map=snowMap;}else ground.material.map=groundMap0;ground.material.needsUpdate=true;
 if(GRASS)GRASS.visible=!MOD.winter;
 if(MOD.winter&&!SNOW){const N=mobile?700:1800,pa=new Float32Array(N*3);for(let i=0;i<N;i++){pa[i*3]=rr(-18,18);pa[i*3+1]=rr(0,12);pa[i*3+2]=rr(-18,18);}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pa,3));
  const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);
  SNOW=new T.Points(g,new T.PointsMaterial({size:.09,map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.85,color:0xffffff}));scene.add(SNOW);}
 if(SNOW)SNOW.visible=MOD.winter;}
function dayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function daySeed(){let h=2166136261;for(const ch of dayKey()){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
// ---- the Weeping Girl ----
const WG={on:false,t:0,look:0,cd:200,pn:null,sobT:0,scr:false};
const girl=(function(){const g=mkZombie(),wm=new T.MeshStandardMaterial({color:0xd9dde2,roughness:.9,transparent:true,opacity:.78,emissive:0x1a1d22}),hm=new T.MeshStandardMaterial({color:0x050505,roughness:1});
 g.traverse(o=>{if(o.isMesh)o.material=wm;});const u=g.userData;
 const hair=new T.Mesh(new T.CylinderGeometry(.12,.2,.75,10,1,true),hm);hair.position.set(0,-.25,-.04);u.hd.add(hair);
 g.scale.setScalar(.66);g.visible=false;scene.add(g);return g;})();
function girlPan(){if(!actx)return null;if(!WG.pn){WG.pn=actx.createPanner();try{WG.pn.panningModel=PANM;}catch(e){}WG.pn.distanceModel='inverse';WG.pn.refDistance=3;WG.pn.connect(wet);}try{if(isFinite(girl.position.x+girl.position.z))WG.pn.setPosition(girl.position.x,1,girl.position.z);}catch(e){}return WG.pn;}
function girlSob(g){const d=girlPan();if(!d)return;for(let i=0;i<4;i++){const f=rr(420,520)*(1+WG.look*.25);try{vox({f:f,f2:f*.8,dur:rr(.14,.3),g:g,a:.03,at:i*rr(.3,.42),fm:[900,1500],q:6,br:.5,dest:d});}catch(e){}}}
function updGirl(dt){if(mode!=='play')return;
 if(!WG.on){WG.cd-=dt;if(WG.cd<=0&&!monDead&&!P.hidden&&(elapsed>240||night>=2)){let ok=false;for(let q=0;q<40&&!ok;q++){const a=R()*6.28,d=rr(11,18),x=P.x+Math.cos(a)*d,z=P.z+Math.sin(a)*d;if(Math.abs(x)<E&&Math.abs(z)<E&&!blocked(x,z,.5)&&clearLine(P.x,P.z,x,z)){girl.position.set(x,0,z);ok=true;}}
   if(ok){WG.on=true;WG.t=0;WG.look=0;WG.scr=false;girl.visible=true;girl.rotation.y=Math.atan2(P.x-girl.position.x,P.z-girl.position.z)+rr(-.6,.6);WG.sobT=0;}else WG.cd=10;}return;}
 WG.t+=dt;const u=girl.userData,gx=girl.position.x-P.x,gz=girl.position.z-P.z,gd=Math.hypot(gx,gz),fx=-Math.sin(P.yaw)*Math.cos(P.pitch),fz=-Math.cos(P.yaw)*Math.cos(P.pitch),dot=(gx*fx+gz*fz)/(gd||1);
 const looking=!P.hidden&&gd<24&&dot>.93&&clearLine(P.x,P.z,girl.position.x,girl.position.z);
 if(inv.secret&&!TH.annieH&&WG.t>2){TH.annieH=1;msg('The letter from the empty grave feels heavy in your pocket. If you want to give it to her — do NOT look at her. Walk to her backwards (S).',6);}
 if(looking&&!WG.scr){WG.look+=dt;if(!TH.girl){TH.girl=1;msg('A little girl, crying into her hands. Something tells you: do NOT stare at her.',5);}}else WG.look=Math.max(0,WG.look-dt*.6);
 const k=Math.min(1,WG.look/1.8);
 // hands over her face, shoulders shaking; as you stare, the head comes up and the hands come down
 u.la.rotation.set(2.5-k*2.2,0,.5-k*.4);u.ra.rotation.set(2.5-k*2.2,0,-.5+k*.4);u.hd.rotation.set(.5-k*.75+Math.sin(elapsed*9)*.03,0,Math.sin(elapsed*1.3)*.08*(1-k));girl.position.y=Math.sin(elapsed*7)*.01;
 girl.traverse(o=>{if(o.isMesh&&o.material.opacity!==undefined)o.material.opacity=Math.max(0,Math.min(.8,WG.t*.6,(26-WG.t)*.5))*(R()<.04?.3:1);});
 WG.sobT-=dt;if(WG.sobT<=0&&!WG.scr){WG.sobT=rr(1.4,2.4)*(1-k*.6);girlSob(.07+k*.1);caption(k>.5?'the crying is getting louder':'a child crying');}
 if(WG.look>1.8&&!WG.scr){WG.scr=true;WG.t=Math.max(WG.t,24);const d=girlPan();if(d){try{vox({f:900,f2:1600,dur:1.3,g:.4,fm:[1800,3000],q:3,br:1,dest:d});vox({f:640,f2:1300,dur:1.2,g:.3,fm:[1300,2400],q:3,br:1,dest:d,at:.05});}catch(e){}}
  faceFlash();shakeT=.5;caption('SCREAMING');msg('She screams. Everything in Hollow Rest knows exactly where you are.',4);hear(P,999);}
 if(WG.t>26){WG.on=false;girl.visible=false;WG.cd=rr(80,150);}}
const HUDS={st:0,oil:0};let goalLast='',goalT=0;function goalCore(t){return (t||'').replace(/[0-9⚡🗝·]/g,'').replace(/\s+/g,' ').split('—')[0].trim();}
function showGoal(t){const c=goalCore(t);if(!c||c===goalLast)return;const first=goalLast==='';goalLast=c;if(first&&elapsed<3)return;const g=$('goal');g.textContent=t.split('  ·  ')[0];g.style.opacity=1;clearTimeout(goalT);goalT=setTimeout(()=>{g.style.opacity=0;},3800);}

// ===================== batch of 30 =====================
let DEATHP=null,PDU=0,FAKEU=0;const PD={t:0,air:0,miss:0};
function startPD(){mode='pdead';PD.t=0;PD.miss=0;P.hidden=null;bfog.visible=false;sfx.scare();try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}
 P.yaw=openYaw(1.4);const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);mon.position.set(P.x+fx*1.35,0,P.z+fz*1.35);mon.rotation.y=Math.atan2(-fx,-fz);M.wind=0;
 const d=$('down');d.style.display='block';d.textContent='PLAY DEAD — '+(isTouch?'HOLD THE BREATH BUTTON':'HOLD SPACE')+'. DO NOT BREATHE.';msg('',.1);caption('it is sniffing you');}
function updPD(dt){PD.t+=dt;const held=K.Space||gpHold||tBreath;if(!held&&PD.t>.5)PD.miss+=dt;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 camera.position.set(P.x,.32+Math.sin(PD.t*1.3)*.01,P.z);rig.rotation.set(-.42+Math.sin(PD.t*2)*.04,0,0);rig.position.set(0,.1,0);mon.updateMatrixWorld(true);
 head.rotation.set(.6+Math.sin(PD.t*9)*.03,Math.sin(PD.t*1.7)*.35,Math.sin(PD.t*.8)*.2);jaw.rotation.x=.12+Math.abs(Math.sin(PD.t*3))*.15;head.getWorldPosition(hp);camera.lookAt(hp.x,hp.y,hp.z);
 pulse(PD,dt,.9,()=>{try{sfx.sniff();}catch(e){}});const left=Math.max(0,4.5-PD.t);$('down').textContent=(held?'HOLDING YOUR BREATH… ':'BREATHE AND YOU DIE — HOLD IT! ')+'▮'.repeat(Math.ceil(left*2));
 if(PD.miss>.35){$('down').style.display='none';mode='play';caught();return;}
 if(PD.t>4.5){$('down').style.display='none';mode='play';P.h=1.6;M.state='wander';M.timer=0;M.target.set(mon.position.x+fx*30,0,mon.position.z+fz*30);mon.position.set(P.x+fx*3,0,P.z+fz*3);M.stun=0;M.pause=0;
  lockPointer();msg('It sniffs your face… and folds its neck away. That will not work twice.',5);stat('pd',1);award('dead');}}
function fakeOver(){FAKEU=1;const was=mode;mode='fake';sfx.scare();try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}
 $('deadh').textContent='TORN IN HALF';$('deadsub').textContent='It heard you.';$('retry').textContent='WAKE UP';$('dead').style.pointerEvents='none';$('dead').style.display='flex';const rp=$('rep');if(rp)rp.style.display='none';$('replbl').textContent='';
 setTimeout(()=>{$('deadh').textContent='T̷O̴R̵N̸ ̶I̷N̵ ̴H̸A̷L̶F̵';$('grain').style.opacity=1;},1600);
 setTimeout(()=>{$('dead').style.display='none';$('dead').style.pointerEvents='';$('grain').style.opacity='';if(mode==='fake')mode='play';lockPointer();try{sfx.whisper();}catch(e){}msg('…not yet.',3);caption('a whisper: not yet');},2700);}
// ---- your own body, where you died last night ----
const corpses=[];function mkCorpse(){const g=humanize(mkZombie(),{coat:0x3a3530,hair:0x2a2018,skin:0x9c8a7a,long:1}),cm=new T.MeshStandardMaterial({map:clothT,color:0x3a3530,roughness:.9}),sk=new T.MeshStandardMaterial({map:skinT,normalMap:TK.nor,color:0x9c8a7a,roughness:.7});
 g.traverse(o=>{if(!o.isMesh)return;if(o.material===clothM)o.material=cm;else if(o.material===zskinM)o.material=sk;});const u=g.userData;u.la.rotation.set(-.4,0,.9);u.ra.rotation.set(.3,0,-1.4);u.ll.rotation.x=.2;u.rl.rotation.x=-.3;u.hd.rotation.set(.3,.9,0);
 g.rotation.set(-Math.PI/2,0,R()*6);g.position.y=.14;scene.add(g);bmPerson(g,'player',{tint:0xb8a898,still:1,bend:{ra:.5,la:.9},done:g=>{g.userData.face.mouth=.8;g.userData.face.fear=1;}});const b=glow(0,.02,0,0x3a0000,1.6,.75);b.material.fog=true;return {g,b,seen:0};}
function layCorpse(){return;if(!DEATHP)return;let c=corpses.find(q=>!q.g.visible);if(!c){if(corpses.length>=4)c=corpses[0];else{c=mkCorpse();corpses.push(c);}}
 c.g.position.set(DEATHP.x,.14,DEATHP.z);c.g.rotation.z=R()*6;c.g.visible=true;c.b.position.set(DEATHP.x,.03,DEATHP.z);c.b.visible=true;c.seen=0;}
// ---- fear vision + controller rumble + night vision filters ----
let fearK=0,lastFilt='',NV={on:false};
function updFear(dt){let k=0;if(!monDead&&(mode==='play')){const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);k=Math.max(0,1-d/16);if(M.state!=='hunt')k*=.6;else k=Math.max(k,.5+.5*Math.max(0,1-d/45));}
 fearK+=(k-fearK)*Math.min(1,dt*3);let f='';if(FLASHB)f='sepia(.95) contrast(1.25) brightness(.85)';else if(NV.on)f='grayscale(1) sepia(1) hue-rotate(55deg) saturate(3.5) brightness(1.9) contrast(1.25)';else if(fearK>.04)f='saturate('+(1-fearK*.85).toFixed(2)+') contrast('+(1+fearK*.3).toFixed(2)+')';
 if(f!==lastFilt){lastFilt=f;canvas.style.filter=f;}}
function rumble(k){try{const gp=navigator.getGamepads&&navigator.getGamepads()[0];if(gp&&gp.vibrationActuator)gp.vibrationActuator.playEffect('dual-rumble',{duration:140,strongMagnitude:Math.min(1,k),weakMagnitude:Math.min(1,k*.6)});}catch(e){}}
// ---- holy water + night vision ----
function splashHoly(){if(mode!=='play'||P.down||P.hidden)return;if(inv.holy<=0){msg('No holy water.',1.4);return;}inv.holy--;hud();FP.thr=.45;sfx.whoosh();
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),inF=(x,z,r)=>{const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);return d<r&&(dx*fx+dz*fz)/(d||1)>.4;};let hit=0;
 if(!monDead&&inF(mon.position.x,mon.position.z,4.2)){hit=1;sfx.screech();try{nz({f:5000,q:.6,g:.3,dur:1.2});}catch(e){}M.stun=1.6;M.wind=0;setTimeout(()=>{if(monDead)return;M.state='wander';M.timer=0;M.pause=0;M.target.set(Math.max(-E,Math.min(E,mon.position.x+fx*30)),0,Math.max(-E,Math.min(E,mon.position.z+fz*30)));},1600);
  for(let i=0;i<14;i++){const g=glow(mon.position.x+rr(-.4,.4),rr(.3,1.2),mon.position.z+rr(-.4,.4),0xddddcc,rr(.4,.9),.5);revs.push({g,t:rr(1,2)});}msg('It shrieks and its skin boils where the water hits. It FLEES.',4);caption('hissing, shrieking');award('holy');}
 zombies.forEach(z=>{if((z.state==='chase'||z.state==='idle')&&inF(z.x,z.z,4)){hit=1;z.state='stun';z.t=6;}});
 if(VB.on&&inF(voss.position.x,voss.position.z,4)){hit=1;vossSay('Holy water? I am not the monster here, watchman.',3);}
 if(!hit)msg('You splash holy water at nothing. '+(inv.holy?inv.holy+' left.':'The flask is empty.'),2);}
function toggleNV(){if(mode!=='play')return;if(!inv.nv){msg('You do not have night-vision.',1.4);return;}if(!NV.on&&inv.nvb<=0){msg('The monocle battery is dead.',1.6);return;}NV.on=!NV.on;sfx.click&&sfx.click();try{tone({f:6000,f2:9000,g:.03,dur:.25});}catch(e){}hud();
 if(NV.on&&!TH.nv){TH.nv=1;msg('Night-vision on. Its eyes shine in the dark. The battery will not last long.',4);}}
function updNV(dt){if(NV.on){inv.nvb=Math.max(0,inv.nvb-dt/80);hemi.intensity=Math.max(hemi.intensity,1.4);if(inv.nvb<=0){NV.on=false;hemi.intensity=hemiBase;msg('The monocle flickers and dies.',2);}}else if(hemi.intensity>hemiBase&&flashT<=0)hemi.intensity=hemiBase;}
// ---- stats ----
let STATS={};try{STATS=JSON.parse(localStorage.getItem('crawler_stats'))||{};}catch(e){}let statT=0;
function stat(k,v){if(dbgUsed)return;STATS[k]=(STATS[k]||0)+v;}
function saveStats(){try{localStorage.setItem('crawler_stats',JSON.stringify(STATS));}catch(e){}}

// ---- notes reader ----
let noteEl=null,noteT=0;function readNote(title,body){if(title!=='GRAVESTONE'&&mode==='play'&&!PSEEN[nk(body)]&&M.state!=='hunt'&&!(typeof VB==='object'&&VB.on)){paperCut(title,body);return;}if(title!=='GRAVESTONE')hvPlay(body,{quiet:1});if(!noteEl){noteEl=document.createElement('div');noteEl.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);max-width:min(560px,86vw);background:#d8ccaa;color:#2a2016;padding:22px 26px;font:16px/1.5 Georgia,serif;box-shadow:0 0 60px #000;z-index:30;white-space:pre-wrap;pointer-events:none;transition:opacity .4s';document.body.appendChild(noteEl);}
 noteEl.innerHTML='<div style="font-weight:bold;letter-spacing:2px;margin-bottom:10px">'+title+'</div>'+body.replace(/</g,'&lt;')+'<div style="margin-top:12px;font-size:12px;color:#6a5a40">(walk away to put it down)</div>';noteEl.style.opacity=1;noteEl.style.display='block';noteT=Math.max(12,body.length/12);NOTEP={x:P.x,z:P.z};}
let NOTEP=null;function updNote(dt){if(!noteEl||noteT<=0)return;noteT-=dt;if(noteT<=0||mode!=='play'||(NOTEP&&Math.hypot(P.x-NOTEP.x,P.z-NOTEP.z)>2.2)){noteT=0;noteEl.style.opacity=0;setTimeout(()=>{if(noteT<=0)noteEl.style.display='none';},400);}}
let JR=0;const JOURNALS=[
 ['WATCHMAN’S JOURNAL — 1962','Third night. The caretaker says do not whistle, do not run, do not answer anything that calls you by name.\nSomething under the chapel answered me anyway. It used my mother’s voice.'],
 ['WATCHMAN’S JOURNAL — 1979','It cannot see. I proved it — I stood in the open with the lantern up and its head swung right past me, upside down.\nBut I breathed. God help me, I breathed.'],
 ['WATCHMAN’S JOURNAL — 2003','Voss pays cash and asks no questions. I found the other journals in the shed. Every one of them stops on the fifth night.\nTonight is my fifth night.']];
function makePan(x,y,z){if(!actx)return null;const pn=actx.createPanner();try{pn.panningModel=PANM;}catch(e){}pn.distanceModel='inverse';pn.refDistance=2.5;try{pn.setPosition(x,y,z);}catch(e){}pn.connect(wet);return pn;}
function voiceAt(x,z,n,f0){const d=makePan(x,1,z);if(!d)return;for(let i=0;i<n;i++){const f=rr(f0*.85,f0*1.15);try{vox({f:f,f2:f*rr(.8,1.05),dur:rr(.12,.3),g:.2,fm:[rr(500,900),rr(1100,1900)],br:.5,at:i*.28,dest:d});}catch(e){}}}
// ---- answering machine on Voss's table ----
const AM={x:COT.x+.62,z:COT.z-1.85,n:0,led:null};
(function(){const g=new T.Group();g.position.set(AM.x,.82,AM.z);const m=new T.MeshStandardMaterial({color:0x1a1a1a,roughness:.5});g.add(bx(.26,.07,.18,0,.035,0,m));g.add(bx(.12,.01,.07,-.04,.075,0,new T.MeshStandardMaterial({color:0x333333,roughness:.4})));
 AM.led=new T.Mesh(new T.SphereGeometry(.008,8,6),new T.MeshBasicMaterial({color:0xff2010,fog:false,toneMapped:false}));AM.led.position.set(.09,.075,.06);g.add(AM.led);scene.add(g);})();
const AMSG=[['The county','“Mr. Voss, county records. The night watchman you hired… we have no record of him. No address, no birth certificate. Who is he?”',110],
 ['(no voice)','Static. Then clicking. Slow, wet clicking, very close to the phone. It goes on for a long time.',0],
 ['A woman, crying','“…this is for the night watchman. If you get this, do not go near the chapel after midnight. Do not let it hear you breathe. Please.”',200]];
acts.push({x:AM.x,z:AM.z+.45,r:1.3,hold:0,label:()=>AM.n<AMSG.length?'Play the answering machine ('+(AMSG.length-AM.n)+' new)':'Answering machine — no more messages',can:()=>AM.n<AMSG.length,done(){const m=AMSG[AM.n++];lore('am');try{tone({f:1000,g:.05,dur:.3});}catch(e){}
 setTimeout(()=>{if(m[2])voiceAt(AM.x,AM.z,12,m[2]);else{for(let i=0;i<10;i++)try{nz({f:rr(1500,2600),q:6,g:.25,dur:.04,at:.5+i*rr(.2,.4)});}catch(e){}}msg('ANSWERING MACHINE — '+m[0]+': '+m[1],8);caption('a recorded voice');},500);noiseLvl=.3;hear(P,10);}});
// ---- a soaked newspaper by the gate (the headline remembers how your last night ended) ----
const NEWS={x:-4,z:-H+5.5};(function(){for(let q=0;q<60&&!clear(NEWS.x,NEWS.z,.6);q++){NEWS.x=rr(-12,-2);NEWS.z=-H+rr(3,8);}
 const t=tex(256,(x,s2)=>{x.fillStyle='#cfc8b4';x.fillRect(0,0,s2,s2);x.fillStyle='#222';x.font='bold 30px Georgia';x.fillText('THE HOLLOW',14,40);x.fillText('GAZETTE',14,72);x.fillRect(10,84,s2-20,3);for(let i=0;i<14;i++){x.fillRect(12,100+i*11,(s2-24)*(.5+R()*.5),5);}x.fillStyle='rgba(60,40,20,.35)';x.beginPath();x.arc(170,190,60,0,7);x.fill();},0);
 const m=new T.Mesh(new T.PlaneGeometry(.42,.32),new T.MeshStandardMaterial({map:t,roughness:1}));m.rotation.set(-Math.PI/2,0,R()*6);m.position.set(NEWS.x,.025,NEWS.z);scene.add(m);})();
acts.push({x:NEWS.x,z:NEWS.z,r:1.3,hold:0,label:()=>'Read the soaked newspaper',can:()=>true,done(){let last='';try{last=localStorage.getItem('crawler_last')||'';}catch(e){}
 const H2={gate:['WATCHMAN FOUND WALKING ROUTE 9 AT DAWN','He would not stop whispering. “It can’t see. It can’t see. It can’t see.”'],truck:['STOLEN TRUCK FOUND IN A DITCH','The driver’s door was open. Deep scratches ran the length of the tailgate.'],tunnel:['STRANGE SCRATCHING UNDER CHAPEL STREET','Residents report scratching beneath their floors every night since Tuesday.'],dawn:['CARETAKER QUESTIONED, RELEASED','Henry Voss told police the night watchman “walked out at sunrise like nothing happened.”'],nuke:['GAS MAIN BLAST LEVELS HOLLOW REST','Officials deny any military involvement. The crater is still warm.'],answer:['THE BELL RANG ONCE','The whole town heard it at dawn. Then, for the first time in two hundred years, Hollow Rest was quiet.'],true:['CARETAKER VOSS MISSING','A grave in Hollow Rest was found freshly filled. Nobody remembers digging it.']};
 const h=H2[last]||['NIGHT WATCHMAN WANTED — HOLLOW REST','Cash paid nightly. No experience needed. Must not be afraid of the dark. Must be able to keep very, very quiet.'];lore('news');readNote('THE HOLLOW GAZETTE',h[0]+'\n\n'+h[1]);}});
// ---- police tape and missing posters near the shed ----
(function(){const ym=new T.MeshStandardMaterial({color:0xd8b818,roughness:.7,side:T.DoubleSide});const base=[SH.x+3.6,SH.z+2.6];let x0=base[0],z0=base[1];for(let q=0;q<50&&!clear(x0,z0,.5);q++){x0=SH.x+rr(2.5,6);z0=SH.z+rr(-4,4);}
 const p1=[x0,z0],p2=[x0+rr(-1,1),z0+3.2];[p1,p2].forEach(p=>{scene.add(cyl(.03,.03,1.1,p[0],.55,p[1],woodM||ironM,6));});const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),tp=new T.Mesh(new T.PlaneGeometry(L,.07),ym);tp.position.set((p1[0]+p2[0])/2,.95,(p1[1]+p2[1])/2);tp.rotation.y=-Math.atan2(p2[1]-p1[1],p2[0]-p1[0]);scene.add(tp);
 const tp2=new T.Mesh(new T.PlaneGeometry(L,.07),ym);tp2.position.set(tp.position.x,.6,tp.position.z);tp2.rotation.y=tp.rotation.y;tp2.rotation.z=.08;scene.add(tp2);
 const pt=(n,yr)=>tex(256,(x,s2)=>{x.fillStyle='#e8e2d0';x.fillRect(0,0,s2,s2);x.fillStyle='#111';x.font='bold 40px Georgia';x.textAlign='center';x.fillText('MISSING',s2/2,46);x.fillStyle='#333';x.fillRect(68,60,120,120);x.fillStyle='#777';x.beginPath();x.arc(128,104,26,0,7);x.fill();x.fillRect(96,132,64,48);x.fillStyle='#111';x.font='18px Georgia';x.fillText(n,s2/2,204);x.fillText('night watchman · '+yr,s2/2,228);},0);
 const bd=new T.Group();bd.position.set((p1[0]+p2[0])/2+.6,0,(p1[1]+p2[1])/2);bd.add(cyl(.04,.04,1.6,-.5,.8,0,woodM||ironM,6));bd.add(cyl(.04,.04,1.6,.5,.8,0,woodM||ironM,6));bd.add(bx(1.2,.8,.04,0,1.25,0,woodM||ironM));
 [['D. OKAFOR','1998'],['R. HALE','2011'],['YOU?','tonight']].forEach((q,i)=>{const m=new T.Mesh(new T.PlaneGeometry(.34,.34),new T.MeshStandardMaterial({map:pt(q[0],q[1]),roughness:1}));m.position.set(-.38+i*.38,1.27,.03);m.rotation.z=rr(-.08,.08);bd.add(m);});scene.add(bd);circles.push({x:bd.position.x,z:bd.position.z,r:.6});
 acts.push({x:bd.position.x,z:bd.position.z+.9,r:1.4,hold:0,label:()=>'Read the missing posters',can:()=>true,done(){lore('posters');readNote('MISSING','DANIEL OKAFOR — night watchman, Hollow Rest Cemetery. Last seen October 1998.\nRUTH HALE — night watchwoman. Last seen March 2011. Her lantern was found by the chapel, still lit.\nPinned underneath, older and sun-bleached: MARGARET VOSS, 1986. The sheriff wrote across it in pen: \u201cleft her husband — not a police matter.\u201d\nThe third poster has no name. Just a pencil sketch of a face.\nIt is yours.');}});})();
// ---- the pet cemetery ----
const PETS={x:-30,z:30};(function(){let ok=false;for(let q=0;q<200&&!ok;q++){const x=rr(-36,36),z=rr(-36,36);if(clear(x,z,3.4)&&!blocked(x,z,3)&&Math.hypot(x,z+H)>12&&Math.hypot(x-P.x,z-P.z)>6){PETS.x=x;PETS.z=z;ok=true;}}
 const g=new T.Group();g.position.set(PETS.x,0,PETS.z);const sm2=new T.MeshStandardMaterial({map:TS.map,normalMap:TS.nor,roughness:.95,color:0x7a7468});
 for(let i=0;i<10;i++){const a=i/10*6.28+rr(-.2,.2),r=rr(1,2.6),x=Math.cos(a)*r,z=Math.sin(a)*r;if(i%3===0){g.add(bx(.04,.38,.04,x,.19,z,woodM||ironM));g.add(bx(.2,.04,.04,x,.27,z,woodM||ironM));}else{const st=bx(.22,.28,.06,x,.14,z,sm2);st.rotation.set(rr(-.15,.1),rr(-.4,.4),rr(-.12,.12));g.add(st);}}
 const sg=tex(128,(x,s2)=>{x.fillStyle='#4a3a28';x.fillRect(0,0,s2,s2);x.fillStyle='#d8ccaa';x.font='bold 30px Georgia';x.textAlign='center';x.fillText('PETS',s2/2,52);x.font='14px Georgia';x.fillText('good boys and',s2/2,84);x.fillText('girls sleep here',s2/2,102);},0);
 const sign=new T.Mesh(new T.PlaneGeometry(.5,.4),new T.MeshStandardMaterial({map:sg,roughness:1,side:T.DoubleSide}));sign.position.set(0,.7,-2.9);g.add(sign);g.add(cyl(.025,.025,.7,0,.35,-2.92,woodM||ironM,6));
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(g);})();
// ---- rats ----
const rats=[];(function(){const rm=new T.MeshStandardMaterial({color:0x2a221c,roughness:.8}),tm=new T.MeshStandardMaterial({color:0x6a4a44,roughness:.6});for(let i=0;i<2;i++){const g=new T.Group();const b=new T.Mesh(new T.SphereGeometry(.06,10,8),rm);b.scale.set(.8,.7,1.6);b.position.y=.05;g.add(b);const h=new T.Mesh(new T.ConeGeometry(.035,.08,8),rm);h.rotation.x=Math.PI/2;h.position.set(0,.05,.12);g.add(h);
 const t=new T.Mesh(new T.CylinderGeometry(.006,.002,.2,4),tm);t.rotation.x=Math.PI/2.3;t.position.set(0,.03,-.17);g.add(t);g.visible=false;scene.add(g);rats.push({g,t:0,x0:0,z0:0,x1:0,z1:0});}})();
let ratT=40,bellDone={},knockT=20;
// ---- pumpkins (Halloween) ----
const pumpkins=[];function buildPumpkins(){if(pumpkins.length)return;const pm=new T.MeshStandardMaterial({color:0xd86a10,roughness:.6,emissive:0x2a0e00}),stm=new T.MeshStandardMaterial({color:0x3a4a18,roughness:.8});
 const face=tex(128,(x,s2)=>{x.fillStyle='#000';x.fillRect(0,0,s2,s2);x.fillStyle='#ffb030';x.beginPath();x.moveTo(30,50);x.lineTo(50,30);x.lineTo(56,56);x.fill();x.beginPath();x.moveTo(98,50);x.lineTo(78,30);x.lineTo(72,56);x.fill();x.beginPath();x.moveTo(24,74);for(let i=0;i<=8;i++)x.lineTo(24+i*10,i%2?96:84);x.lineTo(104,74);x.quadraticCurveTo(64,104,24,74);x.fill();},0);
 const sp2=spots.slice().sort(()=>Math.random()-.5);for(let i=0;i<16&&i<sp2.length;i++){const g=new T.Group();const [x,z]=sp2[i];g.position.set(x+.6,0,z+.6);const b=new T.Mesh(new T.SphereGeometry(.2,14,10),pm);b.scale.set(1.15,.8,1.15);b.position.y=.16;g.add(b);g.add(cyl(.02,.025,.08,0,.34,0,stm,6));
  const f=new T.Mesh(new T.PlaneGeometry(.26,.26),new T.MeshBasicMaterial({map:face,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));f.position.set(0,.17,.235);g.add(f);g.add(glow(0,.18,0,0xff8a20,.9,.35));g.rotation.y=R()*6;g.visible=false;scene.add(g);pumpkins.push(g);}}
function updWorld(dt){updNote(dt);if(mode!=='play')return;
 // clouds over the moon, fog banks
 if(!dawnOn&&nukeT<=0&&!CAT.on){const cl=.5+.5*Math.sin(elapsed*.045)*Math.sin(elapsed*.017+1.3);moon.intensity=moonBase*(.35+.65*cl);const fb=Math.max(0,Math.sin(elapsed/38+.7));scene.fog.density=FOGB*(1+.5*fb*fb);
  if(fb>.97&&!TH.fogb){TH.fogb=1;msg('A fog bank is rolling in. You can see less — but so can nothing else.',3.5);}}
 // the bell tolls by itself at 1 AM and 3 AM
 for(const t of [173,440]){if(elapsed>t&&!bellDone[t]&&!dawnOn){bellDone[t]=1;for(let i=0;i<3;i++)setTimeout(()=>{if(mode!=='play')return;try{sfx.bell();}catch(e){}hear(BELL,999);},i*2600);msg('The chapel bell is tolling by itself. '+(t<300?'One o’clock.':'Three o’clock.')+' It will go to the bell — move while it does.',5);caption('the bell tolls');}}
 // rats
 ratT-=dt;if(ratT<=0){ratT=rr(28,55);const r=rats.find(q=>q.t<=0);if(r){const a=P.yaw+rr(-.5,.5),fx=-Math.sin(a),fz=-Math.cos(a),sx=Math.cos(a),sz=-Math.sin(a),d=rr(3.5,6);r.x0=P.x+fx*d-sx*4;r.z0=P.z+fz*d-sz*4;r.x1=P.x+fx*d+sx*4;r.z1=P.z+fz*d+sz*4;r.t=1.5;r.g.visible=true;r.g.rotation.y=Math.atan2(r.x1-r.x0,r.z1-r.z0);try{tone({f:3200,f2:2600,g:.04,dur:.12});tone({f:3400,f2:2800,g:.03,dur:.1,at:.25});}catch(e){}caption('rats squeaking');}}
 for(const r of rats){if(r.t<=0)continue;r.t-=dt;const k=1-r.t/1.5;r.g.position.set(r.x0+(r.x1-r.x0)*k,Math.abs(Math.sin(k*40))*.02,r.z0+(r.z1-r.z0)*k);if(r.t<=0)r.g.visible=false;}
 // knocking from under the graves
 knockT-=dt;if(knockT<=0){knockT=rr(25,60);let near=null;for(const t of tombs){if(Math.hypot(t.x-P.x,t.z-P.z)<2.4){near=t;break;}}if(near&&!P.hidden){const d=makePan(near.x,-.5,near.z);for(let i=0;i<3;i++)try{nz({type:'lowpass',f:220,g:.6,dur:.09,at:i*.32,dest:d||master});}catch(e){}caption('knocking — from under the ground');if(!TH.knock){TH.knock=1;setTimeout(()=>msg('Someone knocked. From under the grave.',3),900);}}else knockT=rr(6,12);}
 // it stands all the way up
 if(!monDead&&M.state==='search'&&!(M.tall>0)){M.tallCd=(M.tallCd===undefined?rr(15,30):M.tallCd)-dt;if(M.tallCd<=0){M.tallCd=rr(50,90);M.tall=TALLT;M.rearT=TALLT;const pd=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);if(pd<30){caption('it is standing up');if(!TH.tall){TH.tall=1;msg('It stood up. All the way up. It is so tall.',3.5);}}}}
 // your own body
 for(const c of corpses){if(c.g.visible&&!c.seen&&Math.hypot(c.g.position.x-P.x,c.g.position.z-P.z)<3.2){c.seen=1;msg('It’s you. Your coat. Your lantern. Your face — torn open. This is where it got you last night.',5);try{sfx.sting(.5);}catch(e){}}}
 // pet cemetery whimper
 if(Math.hypot(PETS.x-P.x,PETS.z-P.z)<9){PETS.t=(PETS.t||0)-dt;if(PETS.t<=0){PETS.t=rr(14,26);const d=makePan(PETS.x,.3,PETS.z);for(let i=0;i<2;i++)try{vox({f:rr(700,900),f2:rr(400,500),dur:.5,g:.07,fm:[1200,2400],q:4,br:.6,at:i*.7,dest:d||master});}catch(e){}caption('a dog whimpering, somewhere close');}}
 {const ic=inCrypt();if(ic&&!VIS.inC&&R()<.4){const d=makePan(P.x,.5,P.z);try{nz({type:'lowpass',f:320,f2:110,g:.55,dur:1.6,dest:d||master});}catch(e){}caption('stone scraping — a coffin lid is sliding');if(!TH.lid){TH.lid=1;setTimeout(()=>msg('One of the coffin lids just moved. By itself.',3),700);}}VIS.inC=ic;}
 VIS.t-=dt;if(VIS.t<=0&&!CAT.on){VIS.t=.6;const gi2=Math.floor((P.x+H)/(2*H)*VIS.n),gj2=Math.floor((P.z+H)/(2*H)*VIS.n);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const i=gi2+a,j=gj2+b;if(i>=0&&j>=0&&i<VIS.n&&j<VIS.n)VIS.g[j*VIS.n+i]=1;}}
 if(MOD.endless&&elapsed>300)award('endless5');
 // the answering machine light
 if(AM.led)AM.led.visible=AM.n<AMSG.length&&Math.sin(elapsed*5)>0;}
let moonBase=.38,FOGB=.062;const VIS={n:44,g:new Uint8Array(44*44),t:0,inC:false};

// ---- lantern colours unlocked by achievements ----
const LAMPC=[['warm','Warm (default)',0xffa860,0xff9a3a,null],['blue','Cold blue — kill the Throat Crawler',0x8ab8ff,0x6aa0ff,'kill'],['green','Swamp green — survive until dawn',0x9cff8a,0x70e060,'dawn'],['white','Bone white — reach night 5',0xf0f0ff,0xe0e0f0,'night5'],['red','Blood red — the secret ending',0xff5040,0xff3020,'nuke']];
let lampSel='warm';try{lampSel=localStorage.getItem('crawler_lamp')||'warm';}catch(e){}let LGLASS=null;
function applyLamp(){const c=LAMPC.find(q=>q[0]===lampSel&&(!q[4]||ach[q[4]]))||LAMPC[0];lamp.color.setHex(c[2]);if(!LGLASS)lantern.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex&&o.material.color.getHex()===0xff9a3a)LGLASS=o;});if(LGLASS)LGLASS.material.color.setHex(c[3]);}
function fillLampSel(){const el=$('lampc');if(!el)return;el.innerHTML=LAMPC.map(q=>'<option value="'+q[0]+'"'+(q[4]&&!ach[q[4]]?' disabled':'')+(q[0]===lampSel?' selected':'')+'>'+q[1]+(q[4]&&!ach[q[4]]?' 🔒':'')+'</option>').join('');}
function renderStats(){const el=$('stats');if(!el)return;const m=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');let eb=0;try{eb=+localStorage.getItem('crawler_endless')||0;}catch(e){}
 el.innerHTML=[['Games started',STATS.games||0],['Escapes',STATS.escapes||0],['Deaths',STATS.deaths||0],['Times it heard you',STATS.heard||0],['Distance walked',Math.round(STATS.dist||0)+' m'],['Played dead and lived',STATS.pd||0],['Journals read',STATS.journals||0],['Longest night',m(STATS.longest||0)],['Endless best',m(eb)]].map(q=>'<li>'+q[0]+': <b>'+q[1]+'</b></li>').join('');}

// ===================== CATACOMBS (down the well) =====================
const CAT={x0:H+16,z0:-12,cs:3.4,n:7,on:false,monIn:false,followT:0,backT:0,burned:false,pass:null,ent:[0,3],far:null,dead:[]};
const catC=(i,j)=>({x:CAT.x0+(i+.5)*CAT.cs,z:CAT.z0+(j+.5)*CAT.cs});
function inCatXZ(x,z){return x>CAT.x0-1&&x<CAT.x0+CAT.n*CAT.cs+1&&z>CAT.z0-1&&z<CAT.z0+CAT.n*CAT.cs+1;}
function catCell(x,z){return [Math.max(0,Math.min(CAT.n-1,Math.floor((x-CAT.x0)/CAT.cs))),Math.max(0,Math.min(CAT.n-1,Math.floor((z-CAT.z0)/CAT.cs)))];}
(function(){const N=CAT.n,pass={};const key=(a,b,c,d)=>a<c||(a===c&&b<d)?a+','+b+'|'+c+','+d:c+','+d+'|'+a+','+b;CAT.key=key;const seen=new Set(),st=[[0,3]];seen.add('0,3');
 while(st.length){const [i,j]=st[st.length-1];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[i+d[0],j+d[1]]).filter(q=>q[0]>=0&&q[1]>=0&&q[0]<N&&q[1]<N&&!seen.has(q[0]+','+q[1]));
  if(!nb.length){st.pop();continue;}const q=nb[(R()*nb.length)|0];pass[key(i,j,q[0],q[1])]=1;seen.add(q[0]+','+q[1]);st.push(q);}
 for(let k=0;k<6;k++){const i=(R()*(N-1))|0,j=(R()*N)|0;pass[key(i,j,i+1,j)]=1;}CAT.pass=pass;
 // distances from the entrance
 const dist={};const qq=[[0,3]];dist['0,3']=0;while(qq.length){const [i,j]=qq.shift();for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){const a=i+d[0],b=j+d[1];if(a<0||b<0||a>=N||b>=N)continue;if(!pass[key(i,j,a,b)]||dist[a+','+b]!==undefined)continue;dist[a+','+b]=dist[i+','+j]+1;qq.push([a,b]);}}
 let far=[0,3],fd=0;for(const k in dist)if(dist[k]>fd){fd=dist[k];far=k.split(',').map(Number);}CAT.far=far;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){let n=0;for(const d of [[1,0],[-1,0],[0,1],[0,-1]])if(pass[key(i,j,i+d[0],j+d[1])])n++;if(n===1&&!(i===0&&j===3)&&!(i===far[0]&&j===far[1]))CAT.dead.push([i,j]);}
 // build walls (one instanced mesh), floor, ceiling
 const sm2=new T.MeshStandardMaterial({map:TS.map,normalMap:TS.nor,roughness:.95,color:0x5c5850}),walls=[],t=.36,h=2.8,cs=CAT.cs;
 const addW=(x0,z0,x1,z1)=>{walls.push([x0,z0,x1,z1]);boxes.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1)});};
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=CAT.x0+i*cs,z=CAT.z0+j*cs;
  if(i===N-1||!pass[key(i,j,i+1,j)])addW(x+cs-t/2,z-t/2,x+cs+t/2,z+cs+t/2);if(j===N-1||!pass[key(i,j,i,j+1)])addW(x-t/2,z+cs-t/2,x+cs+t/2,z+cs+t/2);
  if(i===0)addW(x-t/2,z-t/2,x+t/2,z+cs+t/2);if(j===0)addW(x-t/2,z-t/2,x+cs+t/2,z+t/2);}
 const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),sm2,walls.length),o=new T.Object3D();walls.forEach((w,k)=>{o.position.set((w[0]+w[2])/2,h/2,(w[1]+w[3])/2);o.scale.set(Math.abs(w[2]-w[0]),h,Math.abs(w[3]-w[1]));o.updateMatrix();im.setMatrixAt(k,o.matrix);});im.receiveShadow=true;scene.add(im);
 const W2=N*cs,fl=new T.Mesh(new T.PlaneGeometry(W2+2,W2+2),new T.MeshStandardMaterial({map:TS.map,normalMap:TS.nor,roughness:.7,color:0x2c2824}));fl.rotation.x=-Math.PI/2;fl.position.set(CAT.x0+W2/2,.03,CAT.z0+W2/2);fl.receiveShadow=true;scene.add(fl);
 const ce=new T.Mesh(new T.PlaneGeometry(W2+2,W2+2),new T.MeshStandardMaterial({map:TS.map,roughness:1,color:0x1c1a17,side:T.DoubleSide}));ce.rotation.x=Math.PI/2;ce.position.set(CAT.x0+W2/2,h,CAT.z0+W2/2);scene.add(ce);
 BLD.push({x0:CAT.x0-1,x1:CAT.x0+W2+1,z0:CAT.z0-1,z1:CAT.z0+W2+1,cat:1});
 // skulls in the walls, bones on the floor, candles
 const bm=new T.MeshStandardMaterial({color:0xb8ae98,roughness:.7}),sk=new T.InstancedMesh(new T.SphereGeometry(.11,9,7),bm,70);let sc=0;
 for(let k=0;k<70;k++){const w=walls[(R()*walls.length)|0],hz=Math.abs(w[2]-w[0])>Math.abs(w[3]-w[1]);const along=R();o.position.set(hz?w[0]+(w[2]-w[0])*along:(w[0]+w[2])/2+(R()<.5?-.2:.2),rr(.3,2.3),hz?(w[1]+w[3])/2+(R()<.5?-.2:.2):w[1]+(w[3]-w[1])*along);o.scale.set(1,.9,1.15);o.rotation.set(0,R()*6,0);o.updateMatrix();sk.setMatrixAt(sc++,o.matrix);}scene.add(sk);
 for(let k=0;k<26;k++){const c=catC((R()*N)|0,(R()*N)|0),b=cyl(.022,.018,rr(.25,.45),c.x+rr(-1.2,1.2),.04,c.z+rr(-1.2,1.2),bm,5);b.rotation.set(Math.PI/2,0,R()*6);scene.add(b);}
 CAT.lights=[];[[1,3],[3,1],[3,5],[5,3],far].forEach((q,k)=>{const c=catC(q[0],q[1]);const g=glow(c.x+1.2,1.1,c.z+1.2,0xffb050,.35,.9);g.material.fog=true;const L=k<3||q===far?new T.PointLight(0xff9a40,.9,8,1.8):null;if(L){L.position.set(c.x+1.1,1.2,c.z+1.1);L.visible=false;scene.add(L);}CAT.lights.push({g,L});});
 // the ladder back up
 const ec=catC(0,3),lw=woodM||ironM;[-.25,.25].forEach(dz=>{scene.add(cyl(.03,.03,2.8,ec.x-CAT.cs/2+.35,1.4,ec.z+dz,lw,6));});for(let k=0;k<8;k++){const r=cyl(.02,.02,.5,ec.x-CAT.cs/2+.35,.3+k*.33,ec.z,lw,5);r.rotation.x=Math.PI/2;scene.add(r);}
 // Elias's coffin in the farthest chamber
 const fc=catC(far[0],far[1]);const cof=new T.Group();cof.position.set(fc.x,0,fc.z);const cw=new T.MeshStandardMaterial({color:0x3a2a1c,roughness:.85});cof.add(bx(.7,.45,1.9,0,.23,0,cw));const lid=bx(.74,.06,1.94,0,.48,0,cw);lid.rotation.z=.06;cof.add(lid);
 for(let k=0;k<6;k++)cof.add(cyl(.02,.02,.3,rr(-.25,.25),.5,rr(-.8,.8),bm,5));scene.add(cof);circles.push({x:fc.x,z:fc.z,r:.9});CAT.cof=cof;CAT.fire=[];})();
// ---- solid walls: one test for "is there a wall between these two points", used by its grab, its body and its drawing ----
function edNear(x,z,d){const o=[];if(GH.on&&!HS.on)for(const e of GH.ED){if(Math.abs(e.x-x)>d+1.6||Math.abs(e.z-z)>d+1.6)continue;if(!e.b0.off)o.push(e.b0);if(!e.st[0].off)o.push(e.st[0]);if(!e.st[1].off)o.push(e.st[1]);}return o;}
function segBox(ax,az,cx,cz,b){let t0=0,t1=1,d=cx-ax;if(Math.abs(d)<1e-7){if(ax<b.x0||ax>b.x1)return false;}else{const a=(b.x0-ax)/d,c=(b.x1-ax)/d;t0=Math.max(t0,Math.min(a,c));t1=Math.min(t1,Math.max(a,c));}d=cz-az;if(Math.abs(d)<1e-7){if(az<b.z0||az>b.z1)return false;}else{const a=(b.z0-az)/d,c=(b.z1-az)/d;t0=Math.max(t0,Math.min(a,c));t1=Math.min(t1,Math.max(a,c));}return t0<=t1;}
function wallBetween(ax,az,cx,cz){const L=edNear((ax+cx)/2,(az+cz)/2,Math.hypot(ax-cx,az-cz)/2);for(const b of L)if(segBox(ax,az,cx,cz,b))return true;return false;}
// it moves in small steps, so it can never jump over a wall between two frames
function monOn(e){const m=mon.position,b=e.b0;return !monDead&&m.y>-5&&m.x>b.x0-(e.d?.3:1.1)&&m.x<b.x1+(e.d?.3:1.1)&&m.z>b.z0-(e.d?1.1:.3)&&m.z<b.z1+(e.d?1.1:.3);}
function monGo(mp,x,z){const n=Math.max(1,Math.ceil(Math.hypot(x,z)/.1));for(let i=0;i<n;i++){mp.x+=x/n;mp.z+=z/n;monRes(mp);}}
// its real size: the head in front, the feet behind, the elbows at the sides. If one of them would go into a wall, the whole body moves away
function monBody(mp,dt){const L=edNear(mp.x,mp.z,1.6),W=GH.n*GH.cs,y=mon.rotation.y,fx=Math.sin(y),fz=Math.cos(y);
 const free=(x,z,R2)=>{let s=.3;for(;s<R2;s+=.12){const a=mp.x+x*s,c=mp.z+z*s;if(a<GH.x0+.12||c<GH.z0+.12||a>GH.x0+W-.12||c>GH.z0+W-.12)break;let h=false;for(const b of L)if(a>b.x0-.1&&a<b.x1+.1&&c>b.z0-.1&&c<b.z1+.1){h=true;break;}if(h)break;}return Math.max(0,R2-s);};
 const a=free(fx,fz,1.6)-free(-fx,-fz,.95),b=free(fz,-fx,.72)-free(-fz,fx,.72),m=dt*10,k=v=>Math.max(-m,Math.min(m,v*.8)),u=k(a),w=k(b);if(u||w)monGo(mp,-fx*u-fz*w,-fz*u+fx*w);}
// a free spot d metres away, as near to the direction (x,z) as the walls allow
function clearSpot(px,pz,x,z,d){const a0=Math.atan2(x,z);let best=null,bl=-1;for(let i=0;i<13;i++)for(const s of i?[1,-1]:[1]){const a=a0+s*i*.26,q=Math.sin(a),w=Math.cos(a);let l=0;while(l<d&&!blocked(px+q*(l+.2),pz+w*(l+.2),.32))l+=.2;if(l>=d-.05)return {x:px+q*d,z:pz+w*d};if(l>bl){bl=l;best={x:px+q*l,z:pz+w*l};}}return best;}
// and nothing of it is ever drawn on the far side of a wall
const WCUT={n:{value:0},c:{value:new T.Vector2()},b:{value:Array.from({length:10},()=>new T.Vector4())}};
function cutMat(m){m.onBeforeCompile=s=>{s.uniforms.uCn=WCUT.n;s.uniforms.uCc=WCUT.c;s.uniforms.uCb=WCUT.b;s.vertexShader='varying vec2 vCw;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vCw=(modelMatrix*vec4(transformed,1.)).xz;');
 s.fragmentShader='varying vec2 vCw;uniform int uCn;uniform vec2 uCc;uniform vec4 uCb[10];\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n for(int i=0;i<10;i++){if(i>=uCn)break;vec2 cd=vCw-uCc;cd+=vec2(equal(cd,vec2(0.)))*1e-5;vec2 ca=(uCb[i].xy-uCc)/cd,cb=(uCb[i].zw-uCc)/cd,mn=min(ca,cb),mx=max(ca,cb);float t0=max(mn.x,mn.y),t1=min(mx.x,mx.y);if(t0<=t1&&t0>0.&&t1<1.)discard;}');};const k=m.userData.sf;if(k){delete m.userData.sf;surf(m,k,m.userData.sfo);}m.needsUpdate=true;}
function cutUpd(){const mp=mon.position,on=(mode==='play'||mode==='js'||mode==='scare')&&GH.on&&!HS.on&&!(mode==='js'&&JS.drop);let n=0;if(on&&mon.visible){const L=edNear(mp.x,mp.z,.5);for(const b of L){if(n>=10)break;if(PUN.on&&PUN.st&&PUN.e&&b===PUN.e.b0){const w=.25;if(PUN.nx){WCUT.b.value[n++].set(b.x0,b.z0,b.x1,PUN.z-w);if(n<10)WCUT.b.value[n++].set(b.x0,PUN.z+w,b.x1,b.z1);}else{WCUT.b.value[n++].set(b.x0,b.z0,PUN.x-w,b.z1);if(n<10)WCUT.b.value[n++].set(PUN.x+w,b.z0,b.x1,b.z1);}continue;}WCUT.b.value[n++].set(b.x0,b.z0,b.x1,b.z1);}WCUT.c.value.set(mp.x,mp.z);}WCUT.n.value=n;}
function monRes(q){resolve(q,.3);}
function catPath(sx,sz,tx,tz){const N=CAT.n,[si,sj]=catCell(sx,sz);let [ti,tj]=catCell(Math.max(CAT.x0+.2,Math.min(CAT.x0+N*CAT.cs-.2,tx)),Math.max(CAT.z0+.2,Math.min(CAT.z0+N*CAT.cs-.2,tz)));
 if(GH.on&&ti===6&&tj===6){const a=tx-GHM.x,b=tz-GHM.z;if(Math.abs(a)>Math.abs(b))ti+=a>0?1:-1;else tj+=b>0?1:-1;}
 const prev={},qq=[[si,sj]];if(GH.on&&(si!==6||sj!==6))prev['6,6']=[si,sj];let sfe=0;if(GH.on&&GH.safes)for(const s of GH.safes){if(!s.lit)continue;if(ti===s.i&&tj===s.j){ti=s.oi;tj=s.oj;sfe=1;}if(si!==s.i||sj!==s.j)prev[s.i+','+s.j]=[si,sj];}prev[si+','+sj]=null;while(qq.length){const [i,j]=qq.shift();if(i===ti&&j===tj)break;for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){const a=i+d[0],b=j+d[1];if(a<0||b<0||a>=N||b>=N||prev[a+','+b]!==undefined||!CAT.pass[CAT.key(i,j,a,b)])continue;prev[a+','+b]=[i,j];qq.push([a,b]);}}
 if(prev[ti+','+tj]===undefined)return null;const out=[];let c=[ti,tj];while(c){out.unshift(catC(c[0],c[1]));c=prev[c[0]+','+c[1]];}const c0=out[0],c1=out[1];out[0]={x:sx,z:sz};if(GH.on&&c1&&Math.abs(c1.x-c0.x>.1||c0.x-c1.x>.1?sz-c0.z:sx-c0.x)>.2)out.splice(1,0,c0);if(!sfe&&inCatXZ(tx,tz))out.push({x:tx,z:tz});return out;}
function catRandCell(){if(GH.on){const k=Object.keys(GH.reach),q=k[(Math.random()*k.length)|0].split(',').map(Number);return ghC(q[0],q[1]);}return catC((R()*CAT.n)|0,(R()*CAT.n)|0);}
function catAmb(on){if(!on)houseOff();try{CAT.lights.forEach(l=>{if(l.L)l.L.visible=!!on&&!UG.on;});}catch(e){}if(on){hemi.intensity=hemiBase=.05;moon.intensity=0;scene.fog.color.setHex(0x040302);scene.fog.density=.085;}else{hemiBase=MOD.winter?.38:.27;hemi.intensity=hemiBase;moon.intensity=moonBase;applyMods();scene.fog.density=FOGB;}}
function enterCat(){if(mode!=='play')return;const f=$('fade');f.style.opacity=1;sfx.creak();try{nz({type:'lowpass',f:300,g:.5,dur:.4,at:.6});}catch(e){}
 setTimeout(()=>{const c=catC(0,3);P.x=c.x;P.z=c.z;P.yaw=-Math.PI/2;P.pitch=0;CAT.on=true;catAmb(true);if(!monDead&&!CAT.monIn&&!D.practice)CAT.followT=rr(30,50);f.style.opacity=0;
  msg(CAT.burned?'The catacombs. Its nest is ash now — it has nowhere left to rest.':'You climb down the rope into the catacombs. Bones in every wall. Something down here is very old — and the Throat Crawler can follow you.',6);award('cat');},700);}
function exitCat(){const f=$('fade');f.style.opacity=1;sfx.creak();setTimeout(()=>{P.x=WELL.x+1.6;P.z=WELL.z+.4;P.yaw=Math.PI/2;CAT.on=false;CAT.followT=0;catAmb(false);f.style.opacity=0;msg('You climb back out of the well.',2.5);if(CAT.monIn)CAT.backT=rr(18,30);},700);}
function updCat(dt){if(mode!=='play')return;
 if(CAT.on&&CAT.followT>0&&!monDead){CAT.followT-=dt;if(CAT.followT<=0){const c=catC(0,3);mon.position.set(c.x+.8,0,c.z);CAT.monIn=true;M.state='search';M.center.set(c.x,0,c.z);M.target.set(c.x+3,0,c.z);M.timer=10;M.path=null;sfx.crash();setTimeout(()=>{try{sfx.scrabble();}catch(e){}},400);caption('something dropped down the well');msg('Something just dropped down the well behind you.',4);}}
 if(!CAT.on&&CAT.monIn){CAT.backT-=dt;if(CAT.backT<=0){CAT.monIn=false;mon.position.set(WELL.x-1.6,0,WELL.z);M.state='search';M.center.set(WELL.x,0,WELL.z);M.timer=8;M.path=null;if(Math.hypot(P.x-WELL.x,P.z-WELL.z)<35){caption('something climbing out of the well');msg('Something is climbing out of the well.',3.5);}}}
 if(CAT.on){CAT.lights.forEach((l,k)=>{const f=.75+Math.sin(elapsed*9+k)*.12+R()*.1;if(l.L)l.L.intensity=.9*f;l.g.material.opacity=.8*f;});
  for(const f of CAT.fire){f.t-=dt;f.g.material.opacity=Math.max(0,Math.min(.9,f.t*.1))*(0.7+R()*.3);}}}
function catLoot(){const used=new Set();const pick=()=>{const c=CAT.dead.filter(q=>!used.has(q+''));if(!c.length)return null;const q=c[(R()*c.length)|0];used.add(q+'');return catC(q[0],q[1]);};
 ['holy','oil','cam'].forEach(t=>{const c=pick();if(c)addPick(t,c.x+rr(-.6,.6),c.z+rr(-.6,.6));});}
function burnElias(){if(inv.fire>0)inv.fire--;else if(inv.flare>0)inv.flare--;else return;CAT.burned=true;hud();sfx.whoosh();const c=catC(CAT.far[0],CAT.far[1]);
 for(let k=0;k<8;k++){const g=glow(c.x+rr(-.3,.3),rr(.5,1.2),c.z+rr(-.8,.8),0xff7020,rr(.5,.9),.9);CAT.fire.push({g,t:40});}
 setTimeout(()=>{try{sfx.screech();sfx.screech();}catch(e){}shakeT=.6;caption('a scream from everywhere at once — its nest is burning');},900);M.weak=1;
 lore('nest');later(6000,()=>{if(CAT.on)flashback1987();});readNote('SCRATCHED INSIDE THE LID — BEFORE IT CHANGED','I am still alive. I can hear Voss up there.\nMy eyes are going white. I am so hungry. I keep climbing back into this box to sleep — it is the only thing that still feels like mine.\nIf anyone finds this place: burn it. Without somewhere to rest, the thing I am turning into will be weaker.\nTell Annie I heard the bell. Every time.');award('elias');}
// ===================== TUTORIAL NIGHT =====================
const TUT={on:false,step:0,mk:null,txt:'',t:0,base:null,sawInv:0,thrown:0,near:0,hold:true};
function tutMark(x,z){if(!TUT.mk){TUT.mk=glow(0,1,0,0x9fd0ff,1.1,.85);TUT.mk.material.fog=false;}TUT.mk.position.set(x,1,z);TUT.mk.visible=true;TUT.mx=x;TUT.mz=z;}
function tutFree(x,z){for(let q=0;q<40;q++){if(clear(x,z,.6)&&!blocked(x,z,.5))return [x,z];x+=rr(-2,2);z+=rr(-2,2);}return [x,z];}
function tutStart(){TUT.on=true;TUT.step=0;TUT.t=0;TUT.sawInv=0;TUT.thrown=0;TUT.near=0;TUT.hold=true;mon.visible=false;stones=Math.max(stones,3);
 secT=1e9;WG.cd=1e9;PH.cd=1e9;stormT=1e9;FAKEU=1;PDU=1;M.mimT=1e9;bellDone={173:1,440:1};eventT=1e9;tipI=TIPS.length;const f=tutFree(P.x,P.z-7);tutMark(f[0],f[1]);
 TUT.txt='TUTORIAL 1/7 — Walk with W A S D (look with the mouse). Walk to the blue light.';}
function tutNext(){TUT.step++;TUT.t=0;sfx.paper&&sfx.paper();const s2=TUT.step;
 if(s2===1){const f=tutFree(P.x+4,P.z-5);tutMark(f[0],f[1]);TUT.txt='TUTORIAL 2/7 — Press C to SNEAK. Sneaking makes no sound. Sneak to the next light.';}
 else if(s2===2){TUT.mk.visible=false;TUT.txt='TUTORIAL 3/7 — Pick up the map (walk to it, press E). It is on the path where you started.';const mp=picks.find(k=>k.type==='map');if(mp&&!mp.taken)tutMark(mp.x,mp.z);}
 else if(s2===3){TUT.mk.visible=false;TUT.txt='TUTORIAL 4/7 — Press TAB to open your bag (map, items, every control). Press TAB again to close it.';}
 else if(s2===4){TUT.hold=false;mon.visible=true;stones=Math.max(stones,3);const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);const f=tutFree(P.x+fx*24,P.z+fz*24);mon.position.set(f[0],0,f[1]);M.state='wander';M.target.set(P.x,0,P.z);M.timer=20;M.path=null;
  TUT.txt='TUTORIAL 5/7 — THAT is the Throat Crawler. It is blind. Press T to throw a stone far to the side — it goes to the sound, not to you.';msg('It is blind. It only hears.',3);}
 else if(s2===5){let best=null,bd=1e9;for(const h of HIDES){if(h.off||h.grave)continue;const d=Math.hypot(h.ex-P.x,h.ez-P.z);if(d<bd){bd=d;best=h;}}TUT.hide=best;if(best)tutMark(best.ex,best.ez);TUT.txt='TUTORIAL 6/7 — Now HIDE. Go to the blue light (a hiding place) and press E. Sneak the last steps.';}
 else if(s2===6){TUT.mk.visible=false;const h=TUT.hide||{ex:P.x,ez:P.z};const a=R()*6.28;mon.position.set(h.ex+Math.cos(a)*16,0,h.ez+Math.sin(a)*16);M.state='search';M.center.set(h.ex,0,h.ez);M.target.set(h.ex,0,h.ez);M.timer=9;M.path=null;TUT.near=0;
  TUT.txt='TUTORIAL 7/7 — It is coming to check. When it is close, HOLD SPACE to hold your breath. Let go only when it leaves.';}
 else if(s2===7){TUT.txt='You know the basics. Get out of the hiding place (E)…';setTimeout(tutDone,3500);}}
function tutDone(){if(!TUT.on)return;TUT.on=false;if(TUT.mk)TUT.mk.visible=false;mode='win';try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}$('winh').textContent='TUTORIAL COMPLETE';
 $('winsub').textContent='You know how to move, sneak, throw, hide and hold your breath. Now find the generators, the keys or the truck — and get out.';$('winstat').textContent='PLAY AGAIN starts a real night on Normal. (You can pick Easy on the start screen.)';$('win').style.display='flex';D=DIFF[1];award('tut');}
function tutCaught(){P.hidden=null;P.down=false;$('down').style.display='none';const a=R()*6.28;const f=tutFree(P.x+Math.cos(a)*24,P.z+Math.sin(a)*24);mon.position.set(f[0],0,f[1]);M.state='wander';M.timer=0;M.path=null;M.wind=0;
 msg('It got you. On a real night that is death — here you just try again.',4);if(TUT.step>=6){TUT.step=4;tutNext();}}
function updTut(dt){if(!TUT.on)return;if(mode==='inv')TUT.sawInv=1;if(mode!=='play')return;TUT.t+=dt;const s2=TUT.step,dm=TUT.mk&&TUT.mk.visible?Math.hypot(P.x-TUT.mx,P.z-TUT.mz):99;
 if(TUT.mk&&TUT.mk.visible)TUT.mk.material.opacity=.6+Math.sin(elapsed*4)*.25;
 if(s2===0&&dm<1.6)tutNext();
 else if(s2===1&&dm<1.6){if(P.sneak)tutNext();else if(TUT.t-(TUT.w||0)>3){TUT.w=TUT.t;msg('Press C first — then walk to the light. Watch YOUR NOISE stay empty.',3);}}
 else if(s2===2&&inv.map)tutNext();
 else if(s2===3&&TUT.sawInv)tutNext();
 else if(s2===4){if(stones<TUT.st0||0)TUT.thrown=1;if(TUT.st0===undefined)TUT.st0=stones;if(stones<TUT.st0){TUT.thrown=1;}if(TUT.thrown&&!TUT.tt)TUT.tt=TUT.t;if(TUT.tt&&TUT.t-TUT.tt>3.5){msg('See? It went to the stone.',3);tutNext();}}
 else if(s2===5&&P.hidden)tutNext();
 else if(s2===6){const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);if(!P.hidden&&TUT.t>2){TUT.step=4;tutNext();msg('Get back into a hiding place.',2.5);return;}if(d<5)TUT.near=1;if((TUT.near&&d>10)||TUT.t>22)tutNext();}}


// ===================== WHO SHE IS / WHAT VOSS HID =====================
// Annie's grave beside the bell
const AGRAVE={x:BELL.x+2.6,z:BELL.z+1.8};
(function(){for(let q=0;q<40&&!clear(AGRAVE.x,AGRAVE.z,.7);q++){AGRAVE.x=BELL.x+rr(-4,4);AGRAVE.z=BELL.z+rr(-4,4);}
 const plate=tex(256,(x,s2)=>{x.drawImage(TS.canvas,0,0,s2,s2);x.fillStyle='#15130f';x.textAlign='center';x.font='bold 30px Georgia';x.fillText('ANNIE',s2/2,70);x.fillText('MARROW',s2/2,104);x.font='22px Georgia';x.fillText('1979 – 1987',s2/2,140);x.font='italic 17px Georgia';x.fillText('she rang the bell',s2/2,178);x.fillText('for nine nights',s2/2,200);
  x.strokeStyle='#15130f';x.lineWidth=2;x.beginPath();x.arc(s2/2,36,12,0,7);x.stroke();},0);
 const g=new T.Group();g.position.set(AGRAVE.x,0,AGRAVE.z);const sm2=new T.MeshStandardMaterial({map:plate,normalMap:TS.nor,roughness:.9,color:0xb0aca0});
 const st=new T.Mesh(new T.BoxGeometry(.42,.56,.08),[new T.MeshStandardMaterial({map:TS.map,roughness:.95}),new T.MeshStandardMaterial({map:TS.map,roughness:.95}),new T.MeshStandardMaterial({map:TS.map,roughness:.95}),new T.MeshStandardMaterial({map:TS.map,roughness:.95}),sm2,new T.MeshStandardMaterial({map:TS.map,roughness:.95})]);st.position.y=.28;st.rotation.x=-.05;g.add(st);
 const fm=new T.MeshStandardMaterial({color:0xe8e2d8,roughness:.6});for(let k=0;k<5;k++){const f=cyl(.004,.004,.18,rr(-.12,.12),.09,.14+rr(0,.06),new T.MeshStandardMaterial({color:0x2a4a20}),4);f.rotation.z=rr(-.4,.4);g.add(f);const b=new T.Mesh(new T.SphereGeometry(.022,6,5),fm);b.position.set(f.position.x,.19,f.position.z);g.add(b);}
 g.rotation.y=Math.atan2(BELL.x-AGRAVE.x,BELL.z-AGRAVE.z)+Math.PI;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(g);circles.push({x:AGRAVE.x,z:AGRAVE.z,r:.35});})();
acts.push({x:AGRAVE.x,z:AGRAVE.z,r:1.6,hold:0,label:()=>'Read the little grave by the bell',can:()=>true,done(){lore('agrave');
 readNote('A CHILD’S GRAVE','ANNIE MARROW · 1979 – 1987\n“she rang the bell for nine nights”\n\nThe letters were cut by hand, not by a stonemason. The flowers are fresh. Someone still brings them.\n\nThe town was told she went to live with her aunt. She never left Hollow Rest.');
 setTimeout(()=>{if(mode==='play')msg('Annie Marrow. Eight years old. Somebody still brings her flowers.',5);},2500);}});
// Margaret, bricked into the catacombs: what Voss was hiding
const MARG={cell:null};
(function(){const q=CAT.dead.find(d=>!(d[0]===0&&d[1]===3))||[CAT.n-1,0];MARG.cell=q;CAT.dead=CAT.dead.filter(d=>d!==q);const c=catC(q[0],q[1]);
 const bm=new T.MeshStandardMaterial({color:0xb8ae98,roughness:.7}),g=new T.Group();g.position.set(c.x,0,c.z);
 const sk=new T.Mesh(new T.SphereGeometry(.1,10,8),bm);sk.scale.set(1,.9,1.15);sk.position.set(0,.55,0);g.add(sk);
 for(let k=0;k<5;k++){const r=cyl(.012,.012,.32,0,.32-k*.06,0,bm,5);r.rotation.z=Math.PI/2;g.add(r);}g.add(cyl(.03,.025,.42,0,.2,0,bm,6));
 [-1,1].forEach(sd=>{const a=cyl(.014,.012,.36,sd*.15,.25,.08,bm,5);a.rotation.set(.9,0,sd*.3);g.add(a);});
 const ring=new T.Mesh(new T.TorusGeometry(.012,.003,6,12),new T.MeshStandardMaterial({color:0xd8b040,metalness:.95,roughness:.2}));ring.position.set(.12,.06,.22);ring.rotation.x=Math.PI/2;g.add(ring);
 const cloth=new T.Mesh(new T.PlaneGeometry(.6,.5),new T.MeshStandardMaterial({color:0x4a3a4a,roughness:1,side:T.DoubleSide}));cloth.position.set(0,.18,.05);cloth.rotation.x=-1.2;g.add(cloth);
 for(let k=0;k<10;k++){g.add(bx(.22,.1,.12,rr(-.6,.6),rr(.05,.9),-.5+rr(-.05,.05),new T.MeshStandardMaterial({map:TS.map,color:0x6a4a3a,roughness:.95})));}
 scene.add(g);})();
acts.push({get x(){return catC(MARG.cell[0],MARG.cell[1]).x;},get z(){return catC(MARG.cell[0],MARG.cell[1]).z+.9;},r:1.5,hold:0,label:()=>'Look at the bones behind the broken bricks',can:()=>true,done(){lore('margaret');
 readNote('BEHIND THE BRICKS','Someone bricked up this alcove in a hurry. Part of the wall has been clawed away from the other side.\n\nA woman’s skeleton in a rotted purple dress. On her finger, a gold ring. Engraved inside it:\n\n“H.V. & M.V. — 1961”\n\nMargaret Voss did not run away in 1986. This is what Elias Marrow found while he was digging under the chapel. This is why Henry Voss cut the props.');award('margaret');}});

// ===================== MORE STORY =====================
const LORE={};const LORE_ALL=[['underway','The Underway'],['ugledger','The smuggler\u2019s ledger'],['cell','Elias\u2019s cell — the last tape'],['watchmen','The watchmen\u2019s lanterns'],['photos','Old photographs'],['egrave','Elias\u2019s unmarked grave'],['desk','Voss\u2019s desk'],['tapes','Elias\u2019s tapes'],['letters','Letters from Gravedigger\u2019s Row'],['hermit','The hermit\u2019s journal'],['vault','The Voss family records'],['lockbox','The lockbox in the reeds'],['freight','The midnight freight ledger'],['pages','The six torn pages'],['letter','Annie’s letter'],['j1','Watchman’s journal 1962'],['j2','Watchman’s journal 1979'],['j3','Watchman’s journal 2003'],['am','Voss’s answering machine'],['news','The soaked newspaper'],['posters','The missing posters'],['nest','Scratched inside the lid'],['ledger','Voss’s ledger'],['tom','Old Tom\u2019s story'],['agrave','The little grave by the bell'],['margaret','What Voss was hiding'],['annie','What the crying girl asked for'],['flash','October 1987']];
function lore(k){if(!LORE[k]){LORE[k]=1;try{localStorage.setItem('crawler_lore',JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('crawler_lore')||'{}'),{[k]:1})));}catch(e){}}}
// ---- the Weeping Girl ----
const ANNIE={step:0,said:0};
function annieGive(){if(!dbgUsed&&!D.practice)award('secret');inv.secret=false;ANNIE.step=1;WG.scr=true;WG.t=Math.min(WG.t,18);lore('annie');const d=girlPan();if(d){for(let i=0;i<10;i++)try{vox({f:rr(330,420),f2:rr(300,380),dur:rr(.12,.24),g:.12,fm:[900,1600],q:5,br:.4,at:i*.26,dest:d});}catch(e){}}
 readNote('THE CRYING GIRL','She stops crying. She takes the letter with both hands and holds it against her chest.\n\n\u201cHe can\u2019t hear the bell any more. It\u2019s too loud up here, and he\u2019s so hungry.\u201d\n\n\u201cRing it for me? Just once. He always comes when I ring it. He just sits and listens.\u201d\n\nThen she is not there any more.');
 setTimeout(()=>{girl.visible=false;WG.on=false;WG.cd=1e9;},2500);msg('Ring the bell. Once.',5);}
function annieBell(){if(ANNIE.step!==1)return;ANNIE.step=2;M.calm=70;if(!monDead){M.state='search';M.center.set(BELL.x,0,BELL.z);M.target.set(BELL.x+1.5,0,BELL.z);M.timer=70;M.path=null;}
 setTimeout(()=>{if(mode==='play')msg('It comes to the bell — and it just sits there. Listening. Like it is waiting for someone. For a minute, nothing hunts you.',6);},5000);award('annie');}
// ---- Old Tom, who never left ----
const TOM={x:CRYPTS[3][0]+1.15,z:CRYPTS[3][1]-1.5,n:0,g:null,talkT:0};
(function(){const g=humanize(mkZombie(),{beard:1,hair:0xb8b6b0,coat:0x4a4436,skin:0xa89482,long:1}),cm=new T.MeshStandardMaterial({map:clothT,color:0x4a4436,roughness:.95}),sk=new T.MeshStandardMaterial({map:skinT,normalMap:TK.nor,color:0xa89482,roughness:.75});
 g.traverse(o=>{if(!o.isMesh)return;if(o.material===clothM)o.material=cm;else if(o.material===zskinM)o.material=sk;});const u=g.userData;u.ll.rotation.x=-1.4;u.rl.rotation.x=-1.3;u.la.rotation.set(.9,0,.3);u.ra.rotation.set(1,0,-.3);u.hd.rotation.set(.35,0,0);
 g.position.set(TOM.x,-.42,TOM.z);g.rotation.y=-Math.PI/2+.3;scene.add(g);TOM.g=g;circles.push({x:TOM.x,z:TOM.z,r:.42});})();
const TOMSAY=[
 ['OLD TOM','“Shh. SHH. Get down. You’re the new one.”\n\nA filthy old man sits against the wall, knees to his chest. He has not blinked since you came in.\n\n“Tom. Watchman, 2003. Fifth night came and I just… stopped. Stopped walking. Stopped talking. It can’t hear a man who doesn’t make noise. Been down here ever since.”\n\nHe presses a flask into your hand. “Holy water. Voss is scared of it. That should tell you something.”',()=>{inv.holy+=1;}],
 ['OLD TOM','“You feel it, don’t you? Like you’ve walked this path before.”\n\n“Voss keeps a ledger in a lockbox on his table. Every watchman, every season. Read it. Read the last line.”\n\nHe pushes a bent set of lockpicks across the floor.',()=>{inv.pick=true;}],
 ['OLD TOM','\u201cMarrow had a little girl. Annie. Eight years old.\u201d\n\n\u201cNinth night, she climbed the bell tower in the rain so she could ring it louder \u2014 so her papa would hear her down there. She slipped. Voss buried her himself, by the bell, and told the town she went to her aunt\u2019s. Nobody asked twice.\u201d\n\n\u201cAnd there\u2019s a little girl out by the graves some nights, crying into her hands. I don\u2019t know who she is. Don\u2019t look at her. Never look at her. If you\u2019ve got something that was buried \u2014 walk to her BACKWARDS.\u201d\n\nHe hands you a tin of lamp oil.',()=>{inv.oil=Math.min(1,inv.oil+.5);}],
 ['OLD TOM','“Go on. Before it hears the both of us.”\n\nHe goes back to staring at the wall.',null]];
function talkTom(){const t=TOMSAY[Math.min(TOM.n,TOMSAY.length-1)];if(t[2])t[2]();TOM.n++;hud();readNote(t[0],t[1]);lore('tom');hear(P,3);try{voiceAt(TOM.x,TOM.z,8,105);}catch(e){}}
// ---- Voss's lockbox + lockpicking ----
const LBOX={x:COT.x+.05,z:COT.z-1.85,open:false};
(function(){const g=new T.Group();g.position.set(LBOX.x,.82,LBOX.z);const m=new T.MeshStandardMaterial({color:0x2a2620,metalness:.6,roughness:.45});g.add(bx(.34,.16,.22,0,.08,0,m));g.add(bx(.06,.06,.02,0,.1,.115,new T.MeshStandardMaterial({color:0xb09040,metalness:.85,roughness:.3})));scene.add(g);})();
const PICK={pin:0,pos:0,dir:1,zone:.5,w:.16,el:null};
function openPick(){mode='pick';PICK.pin=0;PICK.pos=0;PICK.dir=1;PICK.zone=rr(.2,.8);PICK.w=.17;try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}
 if(!PICK.el){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:28;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ddd;font-family:Georgia,serif';
  d.innerHTML='<h2 style="letter-spacing:3px;margin:0 0 6px">PICKING THE LOCK</h2><div id="pkpins" style="margin-bottom:14px;font-size:22px"></div><div style="position:relative;width:min(520px,80vw);height:34px;background:#1a1a1a;border:1px solid #555"><div id="pkzone" style="position:absolute;top:0;bottom:0;background:#2f5a2f"></div><div id="pkneedle" style="position:absolute;top:-6px;bottom:-6px;width:4px;background:#e6c27a"></div></div><p style="color:#998;margin-top:14px">Press E / SPACE / tap when the needle is in the green. Miss and the pick CLICKS — loudly. (Esc to stop)</p>';
  d.addEventListener('pointerdown',e=>{e.preventDefault();pickTry();});document.body.appendChild(d);PICK.el=d;}
 PICK.el.style.display='flex';pickDraw();}
function pickDraw(){$('pkpins').textContent='PIN '+'●'.repeat(PICK.pin)+'○'.repeat(3-PICK.pin);const z=$('pkzone');z.style.left=((PICK.zone-PICK.w/2)*100)+'%';z.style.width=(PICK.w*100)+'%';$('pkneedle').style.left=(PICK.pos*100)+'%';}
function updPick(dt){PICK.pos+=PICK.dir*dt*(.55+PICK.pin*.25);if(PICK.pos>1){PICK.pos=1;PICK.dir=-1;}if(PICK.pos<0){PICK.pos=0;PICK.dir=1;}pickDraw();}
function pickTry(){if(mode!=='pick')return;if(Math.abs(PICK.pos-PICK.zone)<PICK.w/2){PICK.pin++;try{tone({f:900+PICK.pin*200,g:.06,dur:.08});}catch(e){}if(PICK.pin>=3){closePick();openLedger();return;}PICK.zone=rr(.15,.85);PICK.w=Math.max(.09,PICK.w-.03);}
 else{try{nz({f:2400,q:4,g:.5,dur:.06});nz({f:1800,q:4,g:.4,dur:.06,at:.08});}catch(e){}noiseLvl=.7;hear(P,15);PICK.pin=Math.max(0,PICK.pin-1);shakeT=.15;}pickDraw();}
function closePick(){if(PICK.el)PICK.el.style.display='none';if(mode==='pick'){mode='play';lockPointer();}}
function openLedger(){LBOX.open=true;sfx.clunk();lore('ledger');award('ledger');
 readNote('VOSS’S LEDGER','One line per season, in the same tight handwriting.\n\n1962 — W. Pryce. Did not see dawn.\n1979 — G. Lusk. Did not see dawn.\n1998 — D. Okafor. Did not see dawn.\n2003 — T. Bell. Still down there somewhere. Leave him.\n2011 — R. Hale. Did not see dawn.\n\nThe last twelve lines are all the same name. Yours.\n\nThe last line is tonight:\n“Same man as last season. And the season before. He never remembers. They never do. Paid in advance.”');
 later(2500,()=>msg('That is why you wake up every time it kills you. You have been here before. Many times.',6));}
// ---- the mannequins in the shed ----
const MANQ=[];(function(){const pm=new T.MeshStandardMaterial({color:0xd8cfc0,roughness:.45});[[SH.x+1.1,SH.z+1.5],[SH.x-1.4,SH.z+1.6]].forEach((p,k)=>{const g=mkZombie();g.traverse(o=>{if(o.isMesh)o.material=pm;});const u=g.userData;u.la.rotation.x=.1;u.ra.rotation.x=.1;g.position.set(p[0],0,p[1]);g.rotation.y=Math.PI+(k?.4:-.4);scene.add(g);MANQ.push({g,x:p[0],z:p[1],x0:p[0],z0:p[1],seen:1,moves:0});circles.push(MANQ[k].c={x:p[0],z:p[1],r:.3});});})();
function updManq(dt){if(mode!=='play')return;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(const m of MANQ){const dx=m.x-P.x,dz=m.z-P.z,d=Math.hypot(dx,dz);if(d>14)continue;const vis=(dx*fx+dz*fz)/(d||1)>.45&&clearLine(P.x,P.z,m.x,m.z);
  if(!vis&&m.seen&&d<7&&m.moves<4&&R()<dt*1.5){m.seen=0;m.moves++;const nx=m.x+(-dx/d)*.45,nz2=m.z+(-dz/d)*.45;if(!blocked(nx,nz2,.15)||Math.hypot(nx-m.x0,nz2-m.z0)<1.4){m.x=Math.max(SH.x-2,Math.min(SH.x+2,nx));m.z=Math.max(SH.z-2,Math.min(SH.z+2,nz2));}m.g.position.set(m.x,0,m.z);m.c.x=m.x;m.c.z=m.z;m.g.rotation.y=Math.atan2(P.x-m.x,P.z-m.z);const u=m.g.userData;u.la.rotation.x=R()*1.4;u.ra.rotation.x=R()*1.4;u.hd.rotation.set(rr(-.2,.4),rr(-.6,.6),rr(-.4,.4));try{nz({type:'lowpass',f:600,g:.12,dur:.15});}catch(e){}}
  if(vis&&!m.seen){m.seen=1;if(m.moves===1&&!TH.manq){TH.manq=1;msg('Wasn’t that mannequin facing the other way?',3);}}}}
function resetStory(){ANNIE.step=0;M.calm=0;TOM.n=0;LBOX.open=false;MANQ.forEach(m=>{m.x=m.x0;m.z=m.z0;m.moves=0;m.seen=1;m.g.position.set(m.x0,0,m.z0);m.c.x=m.x0;m.c.z=m.z0;});}
// ---- 1987 flashback (plays when the nest burns) ----
let FLASHB=false;function flashback1987(){const c=catC(CAT.far[0],CAT.far[1]);lore('flash');FLASHB=true;
 playCut([{dur:5,sub:'October 1987.',sub2:'Henry Voss saws through the last wooden prop.',start(){try{for(let i=0;i<6;i++)nz({f:rr(800,1400),q:2,g:.25,dur:.18,at:i*.35});}catch(e){}},cam(k){camMove([c.x-1.2,1.6,c.z-1.2],[c.x-.9,1.4,c.z-.6],[c.x,1.6,c.z+2],[c.x,2.4,c.z+1],k);}},
  {dur:4,sub:'The vault comes down on Elias Marrow.',start(){shakeT=1.4;try{nz({type:'lowpass',f:200,f2:60,g:.8,dur:2.5});}catch(e){}},cam(k){camMove([c.x,1.2,c.z-1],[c.x,.6,c.z-.4],[c.x,2.6,c.z],[c.x,.3,c.z],k);}},
  {dur:7,sub:'For nine nights he scratches at the lid, in the dark,',sub2:'listening to his daughter ring the bell.',start(){try{for(let i=0;i<12;i++)nz({f:rr(2000,3200),q:5,g:.18,dur:.05,at:i*rr(.25,.5)});setTimeout(()=>{try{sfx.bell();}catch(e){}},3500);}catch(e){}},cam(k){camMove([c.x+.6,.7,c.z+.2],[c.x+.3,.55,c.z],[c.x,.45,c.z],[c.x,.45,c.z],k);}}],
  ()=>{FLASHB=false;mode='play';lockPointer();});}

// ===================== real 3D model for the zombies (HorrorGameMaker.com, CC0) =====================
const ZMOD={ready:false,src:null,clips:{},sc:1,mat:null};
function inPlace(clip){if(!clip)return clip;for(const t of clip.tracks){if(!/\.position$/.test(t.name))continue;const v=t.values;let mnx=1e9,mxx=-1e9,mnz=1e9,mxz=-1e9;for(let i=0;i<v.length;i+=3){mnx=Math.min(mnx,v[i]);mxx=Math.max(mxx,v[i]);mnz=Math.min(mnz,v[i+2]);mxz=Math.max(mxz,v[i+2]);}
 if(mxx-mnx>8||mxz-mnz>8){const x0=v[0],z0=v[2];for(let i=0;i<v.length;i+=3){v[i]=x0;v[i+2]=z0;}}}return clip;}
function zData(name,cb){try{if(window.ZDATA&&window.ZDATA[name]){cb(window.ZDATA[name]);return;}const sc=document.createElement('script');sc.src='models/z'+name+'.js';sc.onload=()=>{if(window.ZDATA&&window.ZDATA[name])cb(window.ZDATA[name]);};sc.onerror=()=>{mstat('could not load models/z'+name+'.js');};document.head.appendChild(sc);}catch(e){}}
function b64buf(s2){const bin=atob(s2),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u.buffer;}
function mstat(t){if(!/error/i.test(String(t)))return;try{let e=$('mstat');if(!e){e=document.createElement('div');e.id='mstat';e.style.cssText='position:fixed;left:8px;bottom:6px;right:8px;font:12px monospace;color:#cc9;z-index:60;pointer-events:none;white-space:pre-wrap';document.body.appendChild(e);}e.textContent='3D models: '+t;}catch(er){}}
function loadZombieModels(){try{mstat('starting… FBXLoader='+!!T.FBXLoader+' SkeletonUtils='+!!T.SkeletonUtils+' fflate='+(typeof fflate!=='undefined'));if(!T.FBXLoader||!T.SkeletonUtils||typeof fflate==='undefined')return;const LM=new T.LoadingManager();LM.setURLModifier(u=>/^(data|blob):/.test(u)?u:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');const L=new T.FBXLoader(LM),tl=new T.TextureLoader();
 const alb=tl.load('models/zombie_albedo.jpg');alb.encoding=T.sRGBEncoding;const nor=tl.load('models/zombie_normal.jpg');
 ZMOD.mat=new T.MeshStandardMaterial({map:alb,normalMap:nor,roughness:.5,metalness:.05,skinning:true,color:0xb8b8b0});
 mstat('downloading…');zData('walk',d=>{try{tmk('models-dl'),mstat('parsing…');const obj=L.parse(b64buf(d),'');obj.traverse(o=>{if(o.isMesh){o.material=ZMOD.mat;o.castShadow=true;o.receiveShadow=false;o.frustumCulled=false;}});
   obj.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(obj),h=bb.max.y-bb.min.y;ZMOD.sc=h>0?1.85/h:.01;ZMOD.y0=-bb.min.y*ZMOD.sc;
   ZMOD.src=obj;ZMOD.clips.walk=inPlace(obj.animations[0]);attachZombieModels();tmk('models-ready'),mstat('ready');setTimeout(()=>{const e=$('mstat');if(e)e.style.display='none';},3000);
   zData('run',d2=>{try{ZMOD.clips.run=inPlace(L.parse(b64buf(d2),'').animations[0]);attachZombieModels();}catch(e){console.warn(e);}});
   zData('idle',d3=>{try{ZMOD.clips.idle=inPlace(L.parse(b64buf(d3),'').animations[0]);attachZombieModels();}catch(e){console.warn(e);}});
  }catch(e){mstat('error: '+e.message+' @ '+String(e.stack||'').split('\n').slice(1,5).map(l=>l.trim().replace(/https?:[^ )]*\//,'')).join(' | '));}});}catch(e){mstat('error: '+e.message);}}
function attachZombieModels(){if(!ZMOD.src)return;zombies.forEach(z=>{if(!z.m){const m=T.SkeletonUtils.clone(ZMOD.src);m.scale.setScalar(ZMOD.sc);m.position.y=ZMOD.y0||0;m.traverse(o=>{if(o.isMesh){o.material=ZMOD.mat;o.frustumCulled=false;}});
  z.g.children.forEach(c=>{c.visible=false;});z.g.add(m);z.m=m;z.mx=new T.AnimationMixer(m);z.act={};z.cur=null;}
 for(const k of ['walk','run','idle'])if(ZMOD.clips[k]&&!z.act[k]){z.act[k]=z.mx.clipAction(ZMOD.clips[k]);}});ZMOD.ready=true;}
function zPlay(z,k,ts){const a=z.act[k]||z.act.walk;if(!a)return;a.timeScale=ts;if(z.cur===a)return;a.reset().play();if(z.cur)z.cur.crossFadeTo(a,.35,false);z.cur=a;}
function updZombieAnims(dt){if(!ZMOD.ready)return;for(const z of zombies){if(!z.mx||!z.g.visible)continue;const d=Math.hypot(z.x-P.x,z.z-P.z);
 if(z.state==='chase')zPlay(z,d<5&&z.act.run?'run':'walk',d<5?.9:.8);else if(z.state==='stun')zPlay(z,'idle',.35);else if(z.state==='rise')zPlay(z,'idle',1.6);else zPlay(z,'idle',1);
 z.mx.update(dt);z.g.rotation.x*=.3;z.g.rotation.z*=.3;}}

// ---- post-processing: bloom + film grade (Graphics: High) ----
let COMP=null,GRADE=null;
function initPost(){try{if(!T.EffectComposer||!T.UnrealBloomPass||!T.RenderPass||!T.ShaderPass)return;COMP=new T.EffectComposer(renderer,(()=>{const v=renderer.getDrawingBufferSize(new T.Vector2()),ok=renderer.capabilities.isWebGL2&&renderer.extensions.has('EXT_color_buffer_float');const MS=renderer.capabilities.isWebGL2&&T.WebGLMultisampleRenderTarget;return new (MS||T.WebGLRenderTarget)(v.x,v.y,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,type:ok?T.HalfFloatType:T.UnsignedByteType});})());COMP.addPass(new T.RenderPass(scene,camera));
 COMP.addPass(new T.UnrealBloomPass(new T.Vector2(Math.max(256,innerWidth/2),Math.max(256,innerHeight/2)),.4,.45,.85));
 GRADE=new T.ShaderPass({uniforms:{tDiffuse:{value:null},uT:{value:0},uFear:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse;uniform float uT,uFear;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n'+
  'void main(){vec2 d=vUv-.5;float ca=.0003+uFear*.006;vec3 c;c.r=texture2D(tDiffuse,vUv+d*ca).r;c.g=texture2D(tDiffuse,vUv).g;c.b=texture2D(tDiffuse,vUv-d*ca).b;'+
  'float l=dot(c,vec3(.299,.587,.114));c=mix(c,vec3(l),.1+uFear*.45);c*=vec3(.95,1.,1.07);c+=vec3(.03,.012,0.)*smoothstep(.3,1.,l);'+
  'float v=smoothstep(.95,.25,length(d*vec2(1.15,1.)));c*=mix(.62,1.,v);c=pow(max(c,vec3(0.)),vec3(1./2.2));c+=(hh(vUv*vec2(1123.,987.)+fract(uT))-.5)*.008;gl_FragColor=vec4(c,1.);}'});
 GRADE.renderToScreen=true;COMP.addPass(GRADE);}catch(e){COMP=null;}}
function renderFrame(now){{const n=performance.now()/1000,d=n-(TL.tm||n);TL.tm=n;if(mon.visible)tlDrive(d);}cutUpd();const ev=eyvIn();ghHide();const kk=kickOn(),fd=fogOn();try{renderNow(now);}finally{kickOff(kk);if(fd)scene.fog.density=fd;ghShow();if(ev)eyvOut();}}
function renderNow(now){if(jaw&&jaw.rotation.x>.85&&mode!=='scare'&&mode!=='js'&&mode!=='rip')jaw.rotation.x=.85;if(COMP&&HI&&OPT.glow!==false){try{GRADE.uniforms.uT.value=now*.0007;GRADE.uniforms.uFear.value=fearK;COMP.render();return;}catch(e){COMP=null;}}renderer.render(scene,camera);}
// ---- falling leaves ----
const FLV=[];(function(){const lm=new T.MeshLambertMaterial({color:0x4a3418,side:T.DoubleSide,transparent:true,opacity:.9});const g=new T.PlaneGeometry(.07,.05);for(let i=0;i<(mobile?20:45);i++){const m=new T.Mesh(g,lm);m.position.set(rr(-12,12),rr(0,7),rr(-12,12));scene.add(m);FLV.push({m,vx:rr(-.3,.3),vy:-rr(.25,.5),ph:R()*6,sp:rr(1.5,4)});}})();
// ---- bats ----
const BATS=[];let batT=50;(function(){const bm=new T.MeshBasicMaterial({color:0x080606,side:T.DoubleSide,fog:true});for(let i=0;i<6;i++){const g=new T.Group();g.add(new T.Mesh(new T.SphereGeometry(.05,6,4),bm));const wl=new T.Mesh(new T.PlaneGeometry(.22,.1),bm),wr=new T.Mesh(new T.PlaneGeometry(.22,.1),bm);wl.position.x=-.11;wr.position.x=.11;const pl2=new T.Group(),pr=new T.Group();pl2.add(wl);pr.add(wr);g.add(pl2);g.add(pr);g.visible=false;scene.add(g);BATS.push({g,pl:pl2,pr,t:0,v:new T.Vector3(),ph:R()*6});}})();
function updAmbient(dt){const out=!CAT.on&&!BLD.some(b=>!b.cat&&P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1);
 for(const f of FLV){f.m.visible=out&&!MOD.winter;if(!f.m.visible)continue;f.ph+=dt*f.sp;f.m.position.x+=(f.vx+Math.sin(f.ph)*.35)*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=Math.cos(f.ph*.7)*.25*dt;f.m.rotation.set(f.ph,f.ph*.7,f.ph*.3);
  const dx=f.m.position.x-P.x,dz=f.m.position.z-P.z;if(f.m.position.y<.02||Math.abs(dx)>13||Math.abs(dz)>13){f.m.position.set(P.x+rr(-12,12),rr(4,8),P.z+rr(-12,12));}}
 batT-=dt;if(batT<=0&&out&&mode==='play'){batT=rr(60,130);const a=R()*6.28,sx=P.x+Math.cos(a)*18,sz=P.z+Math.sin(a)*18,dir=new T.Vector3(-Math.cos(a)+rr(-.3,.3),0,-Math.sin(a)+rr(-.3,.3)).normalize();
  BATS.forEach((b,i)=>{b.g.position.set(sx+rr(-1.5,1.5),rr(3.5,6),sz+rr(-1.5,1.5));b.v.copy(dir).multiplyScalar(rr(7,9));b.v.y=rr(-.3,.4);b.t=5;b.g.visible=true;b.g.rotation.y=Math.atan2(dir.x,dir.z);});
  try{for(let i=0;i<5;i++)tone({f:rr(5500,8000),f2:rr(4000,6000),g:.025,dur:.06,at:i*rr(.1,.25)});}catch(e){}caption('bats');}
 for(const b of BATS){if(b.t<=0)continue;b.t-=dt;b.ph+=dt*22;b.g.position.addScaledVector(b.v,dt);b.g.position.y+=Math.sin(b.ph*.3)*dt*.8;b.pl.rotation.z=Math.sin(b.ph)*.9;b.pr.rotation.z=-Math.sin(b.ph)*.9;if(b.t<=0)b.g.visible=false;}}

// ===================== 40-FEATURE PACK =====================
const OPT={timer:false,invY:false,fov:75,bob:true,cross:true,assist:false};try{Object.assign(OPT,JSON.parse(localStorage.getItem('crawler_opt')||'{}'));}catch(e){}
function saveOpt(){try{localStorage.setItem('crawler_opt',JSON.stringify(OPT));}catch(e){}}
let WX='clear',NR={r:0},DOLLREV=false;const CHALK=[],BLOODD=[];
// ---- small helpers ----
function farPan(){const a=R()*6.28;return makePan(P.x+Math.cos(a)*60,2,P.z+Math.sin(a)*60);}
function decal(x,z,col,r,op){const m=new T.Mesh(new T.CircleGeometry(r,10),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,fog:true}));m.rotation.x=-Math.PI/2;m.position.set(x,.025,z);scene.add(m);return m;}
// ---- (6) eyeshine: its pinprick pupils catch your lantern ----
const EYES=[];(function(){for(let i=0;i<2;i++){const g=glow(0,0,0,0xfff2c8,.09,0);g.material.fog=false;head.add(g);g.position.set(i?.045:-.045,.05,.17);EYES.push(g);}})();
// ---- (9) scarecrow head that turns to watch you ----
const SCRG=new T.Group();(function(){SCRG.position.set(SCR.x,2.2,SCR.z);const bm=new T.MeshBasicMaterial({color:0x080604});[-1,1].forEach(sd=>{const e=new T.Mesh(new T.SphereGeometry(.028,6,5),bm);e.position.set(sd*.07,.04,.205);SCRG.add(e);});const mo=bx(.14,.012,.01,0,-.06,.21,bm);SCRG.add(mo);for(let k=0;k<5;k++){const st=bx(.006,.035,.01,-.056+k*.028,-.06,.215,bm);SCRG.add(st);}scene.add(SCRG);})();
// ---- (10) owls on the tall stones ----
const OWLS=[];(function(){const tall=tombs.filter(t=>t.h>1.6).sort(()=>R()-.5).slice(0,4);const om=new T.MeshLambertMaterial({color:0x4a3a2a});
 tall.forEach(t=>{const g=new T.Group();g.position.set(t.x,t.h,t.z);const b=new T.Mesh(new T.SphereGeometry(.11,8,6),om);b.scale.set(1,1.3,.9);b.position.y=.12;g.add(b);const hd=new T.Group();hd.position.y=.3;const h=new T.Mesh(new T.SphereGeometry(.09,8,6),om);hd.add(h);
  const es=[-1,1].map(sd=>{const e=glow(sd*.035,.01,.08,0xffd040,.06,.95);e.material.fog=false;hd.add(e);return e;});g.add(hd);g.visible=false;scene.add(g);OWLS.push({g,hd,es,hoot:1e12});});})();
// ---- (11) the ghost dog from the pet cemetery ----
const DOG={g:null,on:false,t:0,cd:1e12,gr:0,x:0,z:0};(function(){const dm=new T.MeshBasicMaterial({color:0xcfe0ff,transparent:true,opacity:.28,depthWrite:false,fog:true});const g=new T.Group();
 const b=new T.Mesh(new T.SphereGeometry(.18,10,8),dm);b.scale.set(.75,.7,1.5);b.position.y=.42;g.add(b);const h=new T.Mesh(new T.SphereGeometry(.12,10,8),dm);h.scale.set(.9,.9,1.2);h.position.set(0,.6,.3);g.add(h);
 [[-.09,.18],[.09,.18],[-.09,-.18],[.09,-.18]].forEach(q=>{g.add(cyl(.025,.02,.36,q[0],.18,q[1],dm,6));});const tl=cyl(.015,.008,.25,0,.5,-.3,dm,5);tl.rotation.x=-.8;g.add(tl);g.visible=false;scene.add(g);DOG.g=g;})();
// ---- (15) tin-can tripwires, (16) broken glass, (17) creaky floorboards, (18) cobwebs ----
const WIRES=[],GLASS=[],BOARDS=[],WEBS=[];
(function(){const wm=new T.MeshBasicMaterial({color:0x8a8a80}),cm=new T.MeshStandardMaterial({color:0x9a9890,metalness:.7,roughness:.4});
 for(let k=0;k<7;k++){let a=null;for(let q=0;q<40&&!a;q++){const x=rr(-E+6,E-6),z=rr(-E+6,E-6),an=R()*3.14,L=rr(2.2,3.4),x2=x+Math.cos(an)*L,z2=z+Math.sin(an)*L;if(clear(x,z,.6)&&clear(x2,z2,.6)&&clear((x+x2)/2,(z+z2)/2,.6))a=[x,z,x2,z2];}
  if(!a)continue;const L=Math.hypot(a[2]-a[0],a[3]-a[1]),w=cyl(.004,.004,L,(a[0]+a[2])/2,.16,(a[1]+a[3])/2,wm,3);w.rotation.z=Math.PI/2;w.rotation.y=-Math.atan2(a[3]-a[1],a[2]-a[0]);scene.add(w);
  [a.slice(0,2),a.slice(2)].forEach(p=>{scene.add(cyl(.015,.015,.25,p[0],.12,p[1],woodM||ironM,5));});for(let j=1;j<=3;j++){const t=j/4;scene.add(cyl(.03,.03,.08,a[0]+(a[2]-a[0])*t,.1,a[1]+(a[3]-a[1])*t,cm,8));}WIRES.push({a,cd:0});}
 const gm=new T.MeshStandardMaterial({color:0xaabbc0,metalness:.2,roughness:.05,transparent:true,opacity:.75});
 for(let k=0;k<9;k++){let x=0,z=0,ok=false;for(let q=0;q<40&&!ok;q++){x=rr(-E+4,E-4);z=rr(-E+4,E-4);ok=clear(x,z,.8);}if(!ok)continue;const g=new T.Group();g.position.set(x,.02,z);for(let j=0;j<14;j++){const sh=new T.Mesh(new T.PlaneGeometry(rr(.03,.08),rr(.03,.08)),gm);sh.rotation.set(-Math.PI/2+rr(-.3,.3),0,R()*6);sh.position.set(rr(-.45,.45),0,rr(-.45,.45));g.add(sh);}scene.add(g);GLASS.push({x,z,cd:0});}
 const wt=tex(256,(x,s2)=>{x.clearRect(0,0,s2,s2);x.strokeStyle='rgba(235,235,230,.85)';x.lineWidth=1.2;const c=s2/2;for(let a=0;a<12;a++){x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.cos(a*.52)*c,c+Math.sin(a*.52)*c);x.stroke();}for(let r=10;r<c;r+=11){x.beginPath();for(let a=0;a<=12;a++){const px=c+Math.cos(a*.52)*r,py=c+Math.sin(a*.52)*r;a?x.quadraticCurveTo(c+Math.cos(a*.52-.26)*(r-4),c+Math.sin(a*.52-.26)*(r-4),px,py):x.moveTo(px,py);}x.stroke();}},0);
 window.__webT=wt;
 BLD.forEach(b=>{if(b.cat)return;for(let j=0;j<2;j++){const x=rr(b.x0+.8,b.x1-.8),z=rr(b.z0+.8,b.z1-.8);BOARDS.push({x,z,cd:0});}const wx=rr(b.x0+.9,b.x1-.9),wz=rr(b.z0+.9,b.z1-.9);const w=new T.Mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshBasicMaterial({map:wt,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.6}));w.position.set(wx,1.55,wz);w.rotation.y=R()*3;scene.add(w);WEBS.push({x:wx,z:wz,m:w,hit:false});});})();
let webEl=null;function webFace(){if(!webEl){webEl=document.createElement('div');webEl.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:7;opacity:0;transition:opacity 2.5s;background-size:cover;background-position:center';try{webEl.style.backgroundImage='url('+window.__webT.image.toDataURL()+')';}catch(e){}document.body.appendChild(webEl);}
 webEl.style.transition='none';webEl.style.opacity=.85;requestAnimationFrame(()=>requestAnimationFrame(()=>{webEl.style.transition='opacity 3s';webEl.style.opacity=0;}));}
// ---- (19) the chapel organ ----
const ORG={x:CH.x+1.8,z:CH.z-3.25,used:0,t:0};(function(){const wd=new T.MeshStandardMaterial({color:0x3a2416,roughness:.8}),pm=new T.MeshStandardMaterial({color:0x9a8a60,metalness:.8,roughness:.35});const g=new T.Group();g.position.set(ORG.x,0,ORG.z);
 g.add(bx(1.5,.9,.6,0,.45,0,wd));g.add(bx(1.5,.06,.3,0,.92,.25,new T.MeshStandardMaterial({color:0xd8d0b8,roughness:.5})));for(let k=0;k<9;k++){const h=1.1+Math.sin(k/8*3.14)*.7;g.add(cyl(.045,.045,h,-.6+k*.15,.9+h/2,-.18,pm,8));}scene.add(g);boxes.push({x0:ORG.x-.78,x1:ORG.x+.78,z0:ORG.z-.32,z1:ORG.z+.32});})();
// ---- (20) wind-up toy, (21) bottles, (22) bandages, (23) chalk ----
const TOY={on:false,g:null,t:0,x:0,z:0,dx:0,dz:0,tick:0};(function(){const g=new T.Group();g.add(bx(.12,.1,.16,0,.07,0,new T.MeshStandardMaterial({color:0x8a2a1a,metalness:.4,roughness:.5})));g.add(cyl(.01,.01,.08,0,.13,-.08,ironM,5));const k=bx(.07,.04,.008,0,.17,-.1,ironM);g.add(k);g.userData.k=k;g.visible=false;scene.add(g);TOY.g=g;})();
function dropToy(){return;if(mode!=='play'||P.down||P.hidden)return;if(inv.toy<=0){msg('No wind-up toy.',1.2);return;}if(TOY.on)return;inv.toy--;hud();const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);TOY.x=P.x+fx*.8;TOY.z=P.z+fz*.8;TOY.dx=fx;TOY.dz=fz;TOY.t=14;TOY.on=true;TOY.g.visible=true;TOY.g.rotation.y=Math.atan2(fx,fz);msg('You wind it up and set it down. It clatters off on its own, ticking loudly.',3);}
const BOT={on:false,m:null,v:new T.Vector3()};(function(){const m=new T.Mesh(new T.CylinderGeometry(.03,.04,.22,8),new T.MeshStandardMaterial({color:0x2a5a2a,transparent:true,opacity:.8,roughness:.1}));m.visible=false;scene.add(m);BOT.m=m;})();
function throwBottle(){if(mode!=='play'||P.down||P.hidden||BOT.on)return;if(inv.bottle<=0){msg('No bottles.',1.2);return;}inv.bottle--;hud();FP.thr=.45;const d=new T.Vector3();camera.getWorldDirection(d);BOT.m.position.copy(camera.position).addScaledVector(d,.5);if(rockAim(d))BOT.v.copy(d);else{BOT.v.copy(d).multiplyScalar(17);BOT.v.y+=3.5;}BOT.on=true;BOT.m.visible=true;sfx.whoosh();}
function useBandage(){return;if(inv.band<=0){msg('No bandages.',1.2);return;}if(!(P.limp>0)){msg('You are not hurt.',1.4);return;}inv.band--;P.limp=0;hud();sfx.paper&&sfx.paper();msg('You bind your ankle tight. You can walk properly again.',3);}
function chalkMark(){return;if(mode!=='play'||P.hidden)return;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),x=P.x+fx*1.1,z=P.z+fz*1.1,g=new T.Group(),cm=new T.MeshBasicMaterial({color:0xe8e4da,fog:true});[1,-1].forEach(sd=>{const b=new T.Mesh(new T.PlaneGeometry(.5,.06),cm);b.rotation.set(-Math.PI/2,0,sd*.785);g.add(b);});g.position.set(x,.03,z);scene.add(g);CHALK.push({x,z,g,cat:CAT.on});if(CHALK.length>24){const o=CHALK.shift();scene.remove(o.g);}try{nz({f:4000,q:3,g:.08,dur:.25});}catch(e){}msg('You chalk an X on the ground. It shows on your map too.',2);}
// ---- (24) fresh graves you can dig up, (25) a coffin that is already taken, (26) cursed dolls ----
const FRESH=[];(function(){const dm=new T.MeshStandardMaterial({map:TG.map,color:0x3a2a1a,roughness:1});for(let k=0;k<5;k++){let x=0,z=0,ok=false;for(let q=0;q<50&&!ok;q++){x=rr(-E+6,E-6);z=rr(-E+6,E-6);ok=clear(x,z,1.2);}if(!ok)continue;const m=new T.Mesh(new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2),dm);m.scale.set(.6,.18,1.1);m.position.set(x,0,z);m.rotation.y=R()*3;scene.add(m);
 const cr=bx(.05,.6,.05,x,.3,z-1.15,woodM||ironM);scene.add(cr);const cb=bx(.3,.05,.05,x,.45,z-1.15,woodM||ironM);scene.add(cb);FRESH.push({x,z,m,dug:false});}})();
FRESH.forEach(f=>acts.push({x:f.x,z:f.z+.8,r:1.4,hold:3,label:()=>f.dug?null:inv.shovel?'Dig up the fresh grave (loud)':'A fresh grave. The dirt is loose. (You need a shovel.)',can:()=>!f.dug&&inv.shovel,done(){f.dug=true;f.m.scale.y=.05;noiseLvl=1;hear(P,22);try{nz({type:'lowpass',f:400,g:.5,dur:.4});}catch(e){}
 if(R()<.22){grab({cd:0},true);msg('A hand bursts out of the dirt and grabs you!',2.5);return;}const L=[['holy','a flask of holy water'],['oil','a tin of lamp oil'],['bottle','two empty bottles'],['band','a roll of bandages'],['toy','a wind-up tin toy'],['stones','a handful of stones']];const q=L[(R()*L.length)|0];
 if(q[0]==='holy')inv.holy++;else if(q[0]==='oil')inv.oil=Math.min(1,inv.oil+.5);else if(q[0]==='bottle')inv.bottle+=2;else if(q[0]==='band')inv.band++;else if(q[0]==='toy')inv.toy++;else stones+=3;hud();msg('In the coffin, with the bones: '+q[1]+'.',3);}}));
const DOLLS=[];function placeDolls(){DOLLS.length=0;const sp=spots.slice().sort(()=>Math.random()-.5);for(let k=0;k<5&&k<sp.length;k++){addPick('doll',sp[k][0]+rr(-1,1),sp[k][1]+rr(-1,1));}}
const EPI=['BELOVED WIFE AND MOTHER — SHE NEVER STOPPED TALKING','HERE LIES A MAN WHO WHISTLED IN THE DARK. ONCE.','GONE TO SLEEP. DO NOT WAKE HIM.','HE SAID HE HEARD SCRATCHING','REST NOW. IT CANNOT HEAR YOU HERE.','DIED 1987 — OF FRIGHT','OUR NIGHT WATCHMAN. ONE NIGHT ONLY.','“I TOLD YOU I WAS SICK”','THE DEAD DO NOT CRAWL. — H.V.','MAY SHE NEVER BE FOUND','HE DUG HIS OWN, AND OTHERS','KEEP QUIET. KEEP QUIET. KEEP QUIET.','SHE RANG FOR HELP','LOVED BY ALL. MISSED BY THE THING UNDER THE CHAPEL.','HE ANSWERED WHEN IT CALLED HIS NAME','GONE BUT NOT FORGOTTEN — NOT BY IT','A GOOD DOG','THIS STONE WAS CARVED BEFORE HE DIED'];
tombs.slice().sort(()=>R()-.5).slice(0,16).forEach((t,k)=>{const e=EPI[k%EPI.length];acts.push({x:t.x,z:t.z+.75,r:1.1,hold:0,label:()=>'Read the gravestone',can:()=>true,done(){readNote('GRAVESTONE',e);}});});
// ---- runtime for all of the above ----
let ambT=20,chimeH=-1,pantP={_p:0},dragP={_p:0},breathP={_p:0},scrT=30,lastBleed=null;const SPRAY=[];
function updPack(dt){if(mode!=='play')return;const out=!CAT.on&&!BLD.some(b=>!b.cat&&P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1),md=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);NR.r=Math.max(0,NR.r-dt*8);
 // eyeshine
 {const dx=mon.position.x-P.x,dz=mon.position.z-P.z,d=Math.hypot(dx,dz),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),face=(dx*fx+dz*fz)/(d||1),op=(!monDead&&d<22&&face>.8)?Math.min(.95,(face-.8)*5)*(1-d/22)*(raise>.3?1.3:1):0;EYES.forEach(e=>{e.material.opacity=op;});}
 // scarecrow watches when you are not looking at it
 {const dx=SCR.x-P.x,dz=SCR.z-P.z,d=Math.hypot(dx,dz),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),look=(dx*fx+dz*fz)/(d||1)>.85;if(d<30&&!look){const want=Math.atan2(P.x-SCR.x,P.z-SCR.z);let df=want-SCRG.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));SCRG.rotation.y+=df*Math.min(1,dt*.8);if(d<12&&Math.abs(df)>1&&!TH.scrw){TH.scrw=1;setTimeout(()=>{if(mode==='play')msg('Was the scarecrow always facing this way?',3);},1500);}}}
 // owls
 for(const o of []){const want=Math.atan2(P.x-o.g.position.x,P.z-o.g.position.z);let df=want-o.hd.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));o.hd.rotation.y+=df*Math.min(1,dt*2);o.hoot-=dt;const mo=!monDead&&Math.hypot(mon.position.x-o.g.position.x,mon.position.z-o.g.position.z)<10;
  if(o.hoot<=0&&Math.hypot(P.x-o.g.position.x,P.z-o.g.position.z)<30){o.hoot=mo?rr(3,6):rr(25,60);const d=makePan(o.g.position.x,o.g.position.y,o.g.position.z);for(let i=0;i<2;i++)try{vox({f:mo?380:330,f2:mo?300:290,dur:.32,g:.12,fm:[500,900],q:4,br:.2,at:i*.5,dest:d||master});}catch(e){}if(mo)caption('an owl hooting nervously');}}
 // ghost dog
 if(!DOG.on){DOG.cd-=dt;if(DOG.cd<=0&&!CAT.on&&Math.hypot(P.x-PETS.x,P.z-PETS.z)<16){DOG.on=true;DOG.t=70;DOG.x=PETS.x;DOG.z=PETS.z;DOG.g.visible=true;if(!TH.dog){TH.dog=1;msg('A pale, see-through dog trots out of the pet graves and starts following you. It seems… friendly.',5);}}}
 else{DOG.t-=dt;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),tx=P.x-fx*2.2+fz*1.2,tz=P.z-fz*2.2-fx*1.2,dx=tx-DOG.x,dz=tz-DOG.z,d=Math.hypot(dx,dz);if(d>.3){const st=Math.min(d,dt*Math.min(6,d*2));DOG.x+=dx/d*st;DOG.z+=dz/d*st;DOG.g.rotation.y=Math.atan2(dx,dz);}DOG.g.position.set(DOG.x,Math.abs(Math.sin(elapsed*9))*.03*(d>.3?1:0),DOG.z);
  DOG.g.traverse(o=>{if(o.isMesh)o.material.opacity=Math.min(.3,DOG.t*.1)*(0.75+Math.sin(elapsed*3)*.25);});DOG.gr-=dt;if(!monDead&&md<16&&DOG.gr<=0){DOG.gr=4;const dp=makePan(DOG.x,.5,DOG.z);try{vox({f:95,f2:80,dur:1.1,g:.18,fm:[300,700],q:3,br:.8,dest:dp||master});}catch(e){}caption('the ghost dog growls — it is close');if(!TH.dogg){TH.dogg=1;msg('The ghost dog is growling. The crawler must be close.',3);}}
  if(DOG.t<=0||CAT.on){DOG.on=false;DOG.g.visible=false;DOG.cd=rr(150,240);}}
 // lantern flickers when it is near
 if(!monDead&&md<10&&M.state!=='creep'&&R()<dt*6*(1-md/10))lampOut=Math.max(lampOut,.12);
 // its breathing and dragging, close by
 if(!GH.on&&!monDead&&md<9&&M.state!=='hunt'&&M.state!=='creep'&&M.state!=='sneak'&&!P.hidden)pulse(breathP,dt,1.7,()=>{try{nz({type:'lowpass',f:500,f2:250,g:.12+.25*(1-md/9),dur:.7,dest:panner});}catch(e){}caption('rasping breath');});
 if(!GH.on&&!monDead&&md<24&&(M.mv||0)>.5&&M.state!=='hunt'&&M.state!=='creep'&&M.state!=='sneak')pulse(dragP,dt,1,()=>{try{nz({type:'lowpass',f:380,f2:180,g:.16*(1-md/24)+.04,dur:.45,dest:panner});}catch(e){}if(R()<.15)caption('something dragging itself');});
 // blood trail after it eats
 if(M.eatT>0)M.bleed=40;if(M.bleed>0&&!monDead){M.bleed-=dt;if(!lastBleed||Math.hypot(mon.position.x-lastBleed.x,mon.position.z-lastBleed.z)>1.6){lastBleed={x:mon.position.x,z:mon.position.z};const dm=decal(mon.position.x+rr(-.2,.2),mon.position.z+rr(-.2,.2),0x3a0303,rr(.08,.18),.8);BLOODD.push(dm);if(BLOODD.length>40)scene.remove(BLOODD.shift());}}
 // it scratches at the walls when you hide indoors
 if(!out&&!CAT.on&&!monDead&&M.state!=='hunt'&&md<26){scrT-=dt;if(scrT<=0){scrT=rr(30,55);const b=BLD.find(b=>!b.cat&&P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1);if(b){const sx=R()<.5?b.x0:b.x1,sz=rr(b.z0,b.z1),d=makePan(sx,1,sz);try{for(let i=0;i<7;i++)nz({f:rr(1800,3200),q:3,g:.3,dur:.12,at:i*.16,dest:d||master});}catch(e){}caption('scratching on the wall, outside');if(!TH.scrw2){TH.scrw2=1;msg('Something is scratching at the wall. From the outside.',3);}}}}
 // exhausted panting
 if(P.stam<.03&&!P.pant){P.pant=4;msg('You are out of breath — and panting LOUDLY.',2);}if(P.pant>0){P.pant-=dt;pulse(pantP,dt,.8,()=>{try{sfx.behind();}catch(e){}hear(P,7);caption('your panting');});if(P.pant<=0)P.pant=0;}
 // hazards (only when you are walking, not sneaking)
 const careless=!P.sneak&&(FP.spd||0)>.6;
 for(const w of WIRES){w.cd-=dt;if(w.cd>0)continue;const a=w.a,vx=a[2]-a[0],vz=a[3]-a[1],L2=vx*vx+vz*vz,t=Math.max(0,Math.min(1,((P.x-a[0])*vx+(P.z-a[1])*vz)/L2)),d=Math.hypot(P.x-(a[0]+vx*t),P.z-(a[1]+vz*t));if(d<.3&&careless){w.cd=6;try{for(let i=0;i<9;i++)nz({f:rr(2000,4200),q:6,g:.35,dur:.06,at:i*.07});}catch(e){}noiseLvl=1;hear(P,32);shakeT=.2;msg(TH.wire?'Tin cans! It heard that.':'You kicked a tin-can wire! (Sneak over them with C.)',2.5);TH.wire=1;}}
 for(const g of GLASS){g.cd-=dt;if(g.cd<=0&&careless&&Math.hypot(P.x-g.x,P.z-g.z)<.55){g.cd=4;try{nz({f:5200,q:2,g:.4,dur:.15});nz({f:3000,q:2,g:.3,dur:.1,at:.06});}catch(e){}noiseLvl=.9;hear(P,22);caption('glass crunching');if(!TH.glass){TH.glass=1;msg('Broken glass. Loud. Sneak around it.',2.5);}}}
 for(const b of BOARDS){b.cd-=dt;if(b.cd<=0&&careless&&Math.hypot(P.x-b.x,P.z-b.z)<.5){b.cd=5;try{nz({type:'lowpass',f:700,f2:300,q:3,g:.45,dur:.5});}catch(e){}noiseLvl=.8;hear(P,16);caption('a floorboard creaks');}}
 for(const w of WEBS){if(!w.hit&&Math.hypot(P.x-w.x,P.z-w.z)<.6){w.hit=true;w.m.visible=false;webFace();caption('cobwebs on your face');if(!TH.web){TH.web=1;msg('Cobwebs, all over your face. Something small runs down your neck.',3);}}}
 // the wind-up toy
 if(TOY.on){TOY.t-=dt;const st=dt*.7;if(!blocked(TOY.x+TOY.dx*.3,TOY.z+TOY.dz*.3,.1)){TOY.x+=TOY.dx*st;TOY.z+=TOY.dz*st;}else{const a=R()*6.28;TOY.dx=Math.cos(a);TOY.dz=Math.sin(a);TOY.g.rotation.y=Math.atan2(TOY.dx,TOY.dz);}TOY.g.position.set(TOY.x,Math.abs(Math.sin(elapsed*16))*.01,TOY.z);TOY.g.userData.k.rotation.z+=dt*8;
  TOY.tick-=dt;if(TOY.tick<=0){TOY.tick=.55;const d=makePan(TOY.x,.2,TOY.z);try{nz({f:2600,q:5,g:.3,dur:.04,dest:d||master});nz({f:1800,q:5,g:.25,dur:.04,at:.12,dest:d||master});}catch(e){}hear(TOY,20);}if(TOY.t<=0){TOY.on=false;TOY.g.visible=false;}}
 // bottles
 if(BOT.on){BOT.v.y-=20*dt;BOT.m.position.addScaledVector(BOT.v,dt);BOT.m.rotation.x+=dt*12;const bp=BOT.m.position;if(monHit(bp,BOT.v,dt,'bottle')){BOT.on=false;BOT.m.visible=false;try{nz({f:6000,q:1,g:.6,dur:.35});}catch(e){}}else if(bp.y<=.1||(bp.y<2&&blocked(bp.x,bp.z,0))){BOT.on=false;BOT.m.visible=false;try{nz({f:6000,q:1,g:.6,dur:.35});nz({f:3500,q:2,g:.45,dur:.25,at:.03});}catch(e){}const hp2={x:bp.x,z:bp.z};if(hear(hp2,46))msg('CRASH. It heard the bottle.',2);for(let j=0;j<6;j++)GLASS.push({x:bp.x+rr(-.3,.3),z:bp.z+rr(-.3,.3),cd:0});}}
 // chapel organ
 if(ORG.t>0){ORG.t-=dt;pulse(ORG,dt,.6,()=>{const d=makePan(ORG.x,1.5,ORG.z),f=[110,131,147,165,98][(R()*5)|0];try{tone({f:f,g:.12,dur:1.4,dest:d||master});tone({f:f*1.5,g:.07,dur:1.4,dest:d||master});tone({f:f*2,g:.05,dur:1.4,dest:d||master});}catch(e){}hear(ORG,999);});}
 // weather
 // night sounds
 ambT-=dt;if(ambT<=0&&out){ambT=GH.on?rr(40,80):rr(14,30);const k=R(),d=farPan();try{if(k<.3){for(let i=0;i<2;i++)vox({f:rr(280,360),f2:rr(200,260),dur:.18,g:.07,fm:[600,1200],q:3,br:.6,at:i*.35,dest:d||master});caption('a dog barking, far away');}
  else if(k<.55){nz({type:'lowpass',f:500,f2:900,g:.28,dur:3.5,a:1.2});caption('wind gusting through the stones');}else if(k<.7){vox({f:900,f2:500,dur:1.4,g:.05,fm:[1500,2500],q:3,br:.9,dest:d||master});caption('a scream, very far away');}
  else{const d2=makePan(OWLS[0]?OWLS[0].g.position.x:P.x,4,OWLS[0]?OWLS[0].g.position.z:P.z);for(let i=0;i<3;i++)vox({f:330,f2:290,dur:.3,g:.08,fm:[500,900],q:4,br:.2,at:i*.45,dest:d2||master});caption('an owl');}}catch(e){}}
 {const mins=1422+elapsed*.45,hr=Math.floor(mins/60);if(chimeH<0)chimeH=hr;if(hr!==chimeH&&!dawnOn){chimeH=hr;const n=((hr-1)%12)+1,d=farPan();for(let i=0;i<Math.min(n,6);i++)try{tone({f:220,f2:218,g:.07,dur:2.2,at:i*1.6,dest:d||master});tone({f:440,g:.03,dur:1.4,at:i*1.6,dest:d||master});}catch(e){}caption('a distant clock chimes '+n);}}}

// ===================== runtime for the wider grounds =====================
let ZCUR=-1,zoneT=0,shC={x:1e9,z:1e9},shT=0,cornCd=0,LPL=(()=>{const l=new T.PointLight(0xffb060,0,16,1.8);scene.add(l);return l;})(),lampT=0;
function inCorn(x,z){return x>CORNA.x0&&x<CORNA.x1&&z>CORNA.z0&&z<CORNA.z1;}
function zoneBanner(z){let el=$('zoneb');if(!el){el=document.createElement('div');el.id='zoneb';el.style.cssText='position:fixed;left:0;right:0;top:22%;text-align:center;pointer-events:none;z-index:6;opacity:0;transition:opacity 1.2s;font-family:Creepster,Georgia,serif;color:#d8c8b0;text-shadow:0 0 18px #000,0 0 4px #000';document.body.appendChild(el);}
 el.innerHTML='<div style="font-size:46px;letter-spacing:6px">'+z.n+'</div><div style="font:italic 17px Georgia;color:#a99;margin-top:4px">'+z.sub+'</div>';el.style.opacity=1;clearTimeout(el._t);el._t=setTimeout(()=>{el.style.opacity=0;},3200);}
function updZones(dt){if(mode!=='play'||CAT.on)return;
 // which area am I in?
 zoneT-=dt;{let zi=0;for(let i=ZN.length-1;i>=0;i--)if(ZN[i].t(P.x,P.z)){zi=i;break;}if(zi!==ZCUR&&zoneT<=0){if(ZCUR>=0&&elapsed>6)zoneBanner(ZN[zi]);ZCUR=zi;zoneT=4;if(!(STATS.zones||(STATS.zones={}))[zi]){STATS.zones[zi]=1;if(Object.keys(STATS.zones).length>=8)award('explorer');}}}
 // the moon's shadows follow you (sharper, and they work everywhere on the big map)
 shT-=dt;if(shT<=0){shT=.5;if(Math.hypot(P.x-shC.x,P.z-shC.z)>14){shC={x:P.x,z:P.z};moon.position.set(P.x-60,90,P.z-45);moon.target.position.set(P.x,0,P.z);moon.target.updateMatrixWorld();const sc=moon.shadow.camera;if(sc.right!==48){sc.left=-48;sc.right=48;sc.top=48;sc.bottom=-48;sc.updateProjectionMatrix();}moon.shadow.needsUpdate=true;}}
 // lake: wading is slow and splashy
 {const d=Math.hypot(P.x-LK.x,P.z-LK.z),wade=(d<LK.r+.3&&d>LK.r-1.6)||(d>LK.ir-.2&&d<LK.ir+1.4);if(wade&&P.px!==undefined){P.x=P.px+(P.x-P.px)*.55;P.z=P.pz+(P.z-P.pz)*.55;}P.wade=wade;P.px=P.x;P.pz=P.z;}
 if(window.__wnt){window.__wnt.offset.x+=dt*.012;window.__wnt.offset.y+=dt*.007;}
 // cornfield
 cornCd-=dt;const inC=inCorn(P.x,P.z);P.inCorn=inC;
 if(inC&&!P.sneak&&(FP.spd||0)>.6){pulse(TH.cr||(TH.cr={}),dt,.45,()=>{try{nz({f:rr(2500,4200),q:1.2,g:.22,dur:.3});}catch(e){}hear(P,(K.ShiftLeft||K.ShiftRight)?26:16);});}
 if(inC&&P.sneak&&M.state==='hunt'&&cornCd<=0&&!monDead&&Math.hypot(mon.position.x-P.x,mon.position.z-P.z)>5){cornCd=20;M.state='search';M.center.set(P.x+rr(-6,6),0,P.z+rr(-6,6));M.target.copy(M.center);M.timer=7;M.path=null;msg('You drop low in the corn. It lost you!',2.5);award('corn');}
 for(const c of CSCR){if(!c.mover)continue;c.cd-=dt;const dx=c.g.position.x-P.x,dz=c.g.position.z-P.z,d=Math.hypot(dx,dz),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),look=(dx*fx+dz*fz)/(d||1)>.6;
  if(!look&&d<40&&d>6&&c.cd<=0){c.cd=rr(2,5);c.g.position.x-=dx/d*2.5;c.g.position.z-=dz/d*2.5;c.g.rotation.y=Math.atan2(-dx,-dz);if(!TH.scm&&d<20){TH.scm=1;setTimeout(()=>msg('That scarecrow was further away a moment ago.',3),800);}}}
 // will-o'-the-wisps
 for(const w of WISPS){if(!w.on||w.gone){w.g.material.opacity=Math.max(0,w.g.material.opacity-dt);continue;}w.a+=dt;w.g.material.opacity=Math.min(.95,w.g.material.opacity+dt*.6)*(.75+Math.sin(w.a*7)*.25);w.g.position.set(w.x+Math.sin(w.a*.9)*.4,1.2+Math.sin(w.a*1.7)*.25,w.z+Math.cos(w.a*.7)*.4);
  if(Math.hypot(P.x-w.x,P.z-w.z)<7){w.gone=true;const nx=WISPS[w.i+1];if(nx){nx.on=true;try{tone({f:880+w.i*110,g:.05,dur:.9});tone({f:1320+w.i*110,g:.03,dur:.9,at:.08});}catch(e){}if(w.i===0)msg('A small blue light floats away from you, deeper into the woods… as if it wants you to follow.',4);}else{msg('The last light sinks into a crate half-buried in the roots.',3);award('wisps');}}}
 // the hermit's radio
 if(HRAD.t>0){HRAD.t-=dt;pulse(HRAD,dt,.5,()=>{const d=makePan(HRAD.x,1,HRAD.z);try{nz({f:3000,q:.6,g:.25,dur:.5,dest:d||master});const n=[262,294,330,262,392,349][(elapsed*2|0)%6];tone({type:'square',f:n,g:.06,dur:.45,dest:d||master});}catch(e){}hear(HRAD,999);});}
 // the fire tower
 if(TOWER.t>0){TOWER.t-=dt;P.x=TOWER.x;P.z=TOWER.z;camera.position.set(TOWR.x,10.9,TOWR.z);if(TOWER.t<=0)msg('You climb back down.',1.6);}
 if(TOWER.rev>0)TOWER.rev-=dt;
 // gas lamps flicker; the nearest one casts real light
 if(!LPL){LPL=new T.PointLight(0xffb060,0,16,1.8);scene.add(LPL);}lampT-=dt;let near=null,nd=26;for(const L of window.__LAMPS){L.ph+=dt;const fl=(Math.sin(L.ph*9)*Math.sin(L.ph*23.7)>.85)?.25:1;const d=Math.hypot(L.x-P.x,L.z-P.z);L.g.material.opacity=L.g.userData.base*fl*(gens>=3?1:.8)*Math.min(1,Math.max(0,(d-3)/12));if(d<nd){nd=d;near=L;}}
 if(near){LPL.position.set(near.x,3.2,near.z);LPL.intensity=(near.g.material.opacity/near.g.userData.base)*1.1;}else LPL.intensity=0;
 // the ghost train
 if(!TRN.on){if(elapsed>100||TRN.stop)TRN.cd-=dt;if(TRN.cd<=0){TRN.on=true;TRN.willStop=TRN.stop;TRN.x=TRN.stop?(PLAT.x<P.x?-H-60:H+60):P.x<0?H+60:-H-60;TRN.dir=TRN.x<0?1:-1;TRN.hit=false;TRN.mhit=false;TRN.g.visible=true;TRN.g.rotation.y=TRN.dir>0?0:Math.PI;TRN.lt.intensity=3;TRN.v=40;
   try{const d=makePan(TRN.x,3,RAILZ);[311,370,466].forEach(f=>{tone({type:'sawtooth',f:f,g:.05,dur:2.4,dest:d||master});tone({type:'sawtooth',f:f,g:.05,dur:1.4,at:2.8,dest:d||master});});}catch(e){}caption('a train horn — the midnight train');if(!TH.trn){TH.trn=1;msg('A train horn. There has not been a train on these tracks since 1987.',4);}}}
 else{let spd=40;if(TRN.willStop){const tx=PLAT.x-4+TRN.dir*12,dd=(tx-TRN.x)*TRN.dir;if(!TRN.stopped&&TRN.stop){spd=dd>0?Math.min(40,Math.max(2.5,dd*.9)):0;if(dd<=.3){TRN.stopped=true;TRN.wait=18;try{nz({f:3000,q:.5,g:.3,dur:1.6,a:.1});}catch(e){}msg('The train hisses to a stop. The doors slide open. GET ON (E).',4);}}else if(TRN.stopped){spd=0;TRN.wait-=dt;if(TRN.wait<=0){TRN.stopped=false;TRN.stop=false;TRN.willStop=false;SIG.g.userData.lv.rotation.z=.4;msg('The doors close. The train pulls away without you.',3);}}}if(TRN.v===undefined)TRN.v=spd;if(spd>TRN.v)TRN.v=Math.min(spd,TRN.v+5*dt);else TRN.v=Math.max(spd,TRN.v-14*dt);TRN.x+=TRN.dir*dt*TRN.v;{const mv=Math.min(1,TRN.v/15);TRN.g.position.set(TRN.x,Math.abs(Math.sin(TRN.x*.9))*.025*mv,RAILZ);TRN.g.rotation.x=Math.sin(TRN.x*.37)*.006*mv;}pulse(TRN,dt,.22,()=>{const d=makePan(TRN.x,1.5,RAILZ);try{nz({type:'lowpass',f:220,g:.6,dur:.3,dest:d||master});nz({f:1600,q:4,g:.15,dur:.06,dest:d||master});}catch(e){}});
  const pd=Math.abs(TRN.x-P.x);if(pd<70){thunCover=Math.max(thunCover,.3);shakeT=Math.max(shakeT,.25*(1-pd/70));}
  if(!TRN.hit&&Math.abs(P.z-RAILZ)<1.9&&Math.abs(TRN.x-P.x)<4){TRN.hit=true;flashT=.7;shakeT=1.2;P.limp=25;msg('The train roars straight THROUGH you. Ice cold. Your leg will not work properly.',4);award('train');try{nz({f:6000,f2:500,g:.8,dur:1.5});}catch(e){}}
  if(!TRN.mhit&&!monDead&&Math.abs(mon.position.z-RAILZ)<2&&Math.abs(TRN.x-mon.position.x)<4){TRN.mhit=true;M.stun=Math.max(M.stun||0,4);try{sfx.screech();}catch(e){}caption('the train hit IT — it is screaming');}
  if(Math.abs(TRN.x)>H+70&&Math.sign(TRN.x)===TRN.dir){TRN.on=false;TRN.g.visible=false;TRN.lt.intensity=0;TRN.cd=rr(170,280);}}}

// ===================== better sound + visual effects =====================
const SFXS={ring:0,amb:{},lastEnv:''};
const VFXS={ff:null,ffd:[],dust:null,breath:[],brT:2,spl:[],rays:[],emb:null,embd:[],drops:null,bolt:null,boltT:0};
(function(){
 // fireflies
 {const n=70,g=new T.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
  const m=new T.Points(g,new T.PointsMaterial({size:.16,map:mistT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.frustumCulled=false;scene.add(m);VFXS.ff=m;for(let i=0;i<n;i++)VFXS.ffd.push({x:0,y:-50,z:0,ph:R()*9,sp:rr(.6,1.4),vx:0,vz:0});}
 // dust in the lantern light
 {const n=110,g=new T.BufferGeometry(),pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=rr(-2.5,2.5);pos[i*3+1]=rr(-1.2,1.2);pos[i*3+2]=rr(-2.5,2.5);}g.setAttribute('position',new T.BufferAttribute(pos,3));
  const m=new T.Points(g,new T.PointsMaterial({size:.011,map:mistT,color:0xffd8a0,transparent:true,opacity:.30,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);VFXS.dust=m;}
 // breath puffs
 for(let i=0;i<6;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xdde4ec,transparent:true,opacity:0,depthWrite:false}));sp.scale.set(.2,.2,1);scene.add(sp);VFXS.breath.push({s:sp,t:0});}
 // rain splashes
 {const rg=new T.RingGeometry(.03,.06,10);rg.rotateX(-Math.PI/2);for(let i=0;i<46;i++){const r=new T.Mesh(rg,new T.MeshBasicMaterial({color:0xb8c8d8,transparent:true,opacity:0,depthWrite:false}));scene.add(r);VFXS.spl.push({m:r,t:1});}}
 // moonlight shafts
 {const t=tex(64,(x,s2)=>{const g=x.createLinearGradient(0,0,0,s2);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.3,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s2,s2);const h=x.createLinearGradient(0,0,s2,0);h.addColorStop(0,'rgba(0,0,0,1)');h.addColorStop(.5,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=h;x.fillRect(0,0,s2,s2);},0);
  for(let i=0;i<6;i++){const m=new T.Mesh(new T.PlaneGeometry(rr(2,4),26),new T.MeshBasicMaterial({map:t,color:0x9fb4e0,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}));m.position.y=-99;scene.add(m);VFXS.rays.push({m,x:0,z:0,set:false});}}
 // embers above fires
 {const n=90,g=new T.BufferGeometry(),pos=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(pos,3));const m=new T.Points(g,new T.PointsMaterial({size:.07,map:mistT,color:0xff8a30,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);VFXS.emb=m;for(let i=0;i<n;i++){VFXS.embd.push({x:0,y:-50,z:0,vx:0,vy:0,vz:0,t:0});}}
 // rain drops on the "lens"
 {const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');for(let i=0;i<70;i++){const px=Math.random()*512,py=Math.random()*512,r=2+Math.random()*7;const g=x.createRadialGradient(px-r*.3,py-r*.3,0,px,py,r);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.6,'rgba(160,180,200,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,r*.8,r,0,0,7);x.fill();if(Math.random()<.4){x.strokeStyle='rgba(200,215,230,.15)';x.lineWidth=r*.5;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.random()*4-2,py+20+Math.random()*40);x.stroke();}}
  const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;background-size:520px 520px;mix-blend-mode:screen';try{el.style.backgroundImage='url('+cv.toDataURL()+')';}catch(e){}document.body.appendChild(el);VFXS.drops=el;}
})();
function lightningBolt(){if(VFXS.bolt){scene.remove(VFXS.bolt);}const a=R()*6.28,d=rr(70,130),x0=P.x+Math.cos(a)*d,z0=P.z+Math.sin(a)*d,pts=[];let x=x0,y=95,z=z0;const seg=[];while(y>0){const nx=x+rr(-5,5),ny=y-rr(4,9),nz2=z+rr(-5,5);seg.push(x,y,z,nx,Math.max(0,ny),nz2);if(R()<.25){let bx2=nx,by=ny,bz=nz2;for(let k=0;k<3&&by>5;k++){const qx=bx2+rr(-6,6),qy=by-rr(4,8),qz=bz+rr(-6,6);seg.push(bx2,by,bz,qx,qy,qz);bx2=qx;by=qy;bz=qz;}}x=nx;y=ny;z=nz2;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(seg),3));VFXS.bolt=new T.LineSegments(g,new T.LineBasicMaterial({color:0xe8f0ff,transparent:true,opacity:1,fog:false}));VFXS.bolt.frustumCulled=false;scene.add(VFXS.bolt);VFXS.boltT=.35;}
function updFX(dt){if(mode==='menu')return;const out=!CAT.on&&!BLD.some(b=>P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1),zi=typeof ZCUR==='number'?ZCUR:0,rainy=WX==='rain'&&!MOD.winter;
 // ---- environment for reverb + footsteps ----
 const inB=BLD.find(b=>P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1);ENV=CAT.on?'cave':inB?'in':zi===1?'woods':'out';
 SURF=MOD.winter&&out?'snow':CAT.on?'stone':inB?((Math.abs(inB.x0+inB.x1-2*MAUS.x)<2&&Math.abs(inB.z0+inB.z1-2*MAUS.z)<2)||Math.abs(inB.x0+inB.x1-2*CH.x)<2?'stone':'wood'):P.inCorn?'corn':(Math.abs(P.x)<1.7||Math.abs(P.z-RAILZ)<1.7)?'gravel':'grass';
 if(MUF&&actx){const T0=actx.currentTime;if(VERB&&VERB.e!==ENV){VERB.e=ENV;VERB.s.gain.setTargetAtTime(ENV==='cave'?.6:ENV==='in'?.35:ENV==='woods'?.28:.2,T0,.4);}
  SFXS.ring=Math.max(0,SFXS.ring-dt);const f=P.hidden?900:SFXS.ring>0?700+(2-SFXS.ring)*4000:(inB&&rainy)?9000:20000;if(Math.abs(f-(MUF.f0||0))>40){MUF.f0=f;MUF.frequency.setTargetAtTime(f,T0,.15);}}
 // ---- ambience by area ----
 if(mode==='play'&&actx){const A=SFXS.amb;
  if(out){pulse(A.wind||(A.wind={}),dt,rr(4,7),()=>{try{nz({f:rr(250,600),f2:rr(300,700),q:1.5,g:zi===1?.09:.06,dur:rr(2.5,4.5),a:1.2,dest:wet});}catch(e){}});}
  if(zi===1)pulse(A.creak||(A.creak={}),dt,rr(5,11),()=>{const a=R()*6.28,d=makePan(P.x+Math.cos(a)*12,6,P.z+Math.sin(a)*12);try{vox({f:rr(70,120),f2:rr(55,95),dur:rr(.8,1.6),g:.07,fm:[400,900],q:8,br:.3,dest:d||master});}catch(e){}if(R()<.3)caption('a tree creaking');});
  {const ld=Math.hypot(P.x-LK.x,P.z-LK.z);if(ld<LK.r+16)pulse(A.lap||(A.lap={}),dt,rr(.8,1.6),()=>{try{nz({type:'lowpass',f:rr(300,520),g:.09*(1-Math.max(0,ld-LK.r)/16)+.02,dur:rr(.4,.8),a:.15});}catch(e){}});}
  if((zi===3||zi===4)&&!rainy)pulse(A.crk||(A.crk={}),dt,rr(.9,1.8),()=>{const a=R()*6.28,d=makePan(P.x+Math.cos(a)*8,.3,P.z+Math.sin(a)*8),f=rr(4000,4700);try{for(let i=0;i<3;i++)tone({f:f,g:.02,dur:.04,at:i*.07,dest:d||master});}catch(e){}});
  if(inB&&rainy&&!GH.on)pulse(A.roof||(A.roof={}),dt,GH.on?2.6:.4,()=>{try{for(let i=0;i<(GH.on?2:5);i++)nz({f:rr(1200,2400),q:2,g:GH.on?.022:.05,dur:.05,at:R()*.4});}catch(e){}});
  if(CAT.on)pulse(A.drip||(A.drip={}),dt,GH.on?rr(14,30):rr(1.5,4),()=>{try{tone({f:rr(1100,1600),f2:rr(700,900),g:.05,dur:.12});}catch(e){}});}
 // ---- fireflies ----
 {const on=!rainy&&(zi===1||zi===3||zi===4||Math.hypot(P.x-LK.x,P.z-LK.z)<LK.r+15),g=VFXS.ff.geometry,pa=g.attributes.position.array,ca=g.attributes.color.array;
  VFXS.ffd.forEach((f,i)=>{if(Math.hypot(f.x-P.x,f.z-P.z)>24||f.y<-10){if(on){const a=R()*6.28,d=rr(3,22);f.x=P.x+Math.cos(a)*d;f.z=P.z+Math.sin(a)*d;f.y=rr(.3,2);}else f.y=-50;}
   f.ph+=dt*f.sp;f.vx+=(R()-.5)*dt;f.vz+=(R()-.5)*dt;f.vx*=.98;f.vz*=.98;f.x+=f.vx*dt;f.z+=f.vz*dt;f.y+=Math.sin(f.ph*1.3)*dt*.2;const b=Math.max(0,Math.sin(f.ph*2.2))**4*(on?1:0);
   pa[i*3]=f.x;pa[i*3+1]=f.y;pa[i*3+2]=f.z;ca[i*3]=.85*b;ca[i*3+1]=1*b;ca[i*3+2]=.35*b;});g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true;}
 // ---- dust in the lantern ----
 {const d=VFXS.dust;d.visible=lantern.visible&&lamp.intensity>.5;if(d.visible){d.position.copy(camera.position);const a=d.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i]+=Math.sin(elapsed*.3+i)*dt*.04;a[i+1]+=(Math.sin(elapsed*.21+i*.7)*.03-.004)*dt;a[i+2]+=Math.cos(elapsed*.27+i)*dt*.04;if(a[i+1]<-1.2)a[i+1]=1.2;}d.geometry.attributes.position.needsUpdate=true;d.material.opacity=out&&rainy?.15:.45;}}
 // ---- breath ----
 VFXS.brT-=dt;if(VFXS.brT<=0&&mode==='play'&&!P.hidden){VFXS.brT=(P.pant>0||P.stam<.4)?1.1:rr(2.6,3.6);const b=VFXS.breath.find(q=>q.t<=0);if(b){b.t=1.4;b.s.position.copy(camera.localToWorld(V(rr(-.03,.03),-.24,-.5)));b.v=new T.Vector3(0,.16,0).add(camera.getWorldDirection(new T.Vector3()).multiplyScalar(.6));}}
 VFXS.breath.forEach(b=>{if(b.t<=0){b.s.material.opacity=(0)*(GH.on?.12:.5);return;}b.t-=dt;const k=1-b.t/1.4;b.s.position.addScaledVector(b.v,dt);const sc=.06+k*.26;b.s.scale.set(sc,sc*.8,1);b.s.material.opacity=(MOD.winter?.16:.06)*Math.sin(Math.min(1,k*1.2)*Math.PI)*(out?1:.5);});
 // ---- rain splashes + lens drops + wet ground ----
 if(rainy&&out&&mode==='play'){for(let n=0;n<3;n++){const s2=VFXS.spl.find(q=>q.t>=1);if(!s2)break;const a=R()*6.28,d=rr(1.6,9);s2.m.position.set(P.x+Math.cos(a)*d,.025,P.z+Math.sin(a)*d);s2.t=0;}}
 VFXS.spl.forEach(q=>{if(q.t>=1){q.m.material.opacity=0;return;}q.t+=dt*4;q.m.scale.setScalar(.6+q.t*2);q.m.material.opacity=.18*(1-q.t)*(1-q.t);});
 {const want=(rainy&&out&&mode==='play')?Math.max(.08,Math.min(.75,(P.pitch+.15)*1.6)):0,el=VFXS.drops;el._o=(el._o||0)+(want-(el._o||0))*Math.min(1,dt*(want>el._o?.8:.35));el.style.opacity=el._o.toFixed(3);if(want>0)el.style.backgroundPositionY=((elapsed*6)%520)+'px';}
 {const r=rainy?.42:1;if(ground.material.roughness!==r){ground.material.roughness=r;ground.material.metalness=rainy?.15:0;}}
 // ---- moonlight shafts on clear nights ----
 {const on=WX==='clear'&&out&&!dawnOn;VFXS.rays.forEach((r,i)=>{if(!r.set||Math.hypot(r.x-P.x,r.z-P.z)>45){const a=R()*6.28,d=rr(12,38);r.x=P.x+Math.cos(a)*d;r.z=P.z+Math.sin(a)*d;r.set=true;}r.m.position.set(r.x,12,r.z);r.m.rotation.set(0,Math.atan2(camera.position.x-r.x,camera.position.z-r.z),.42);r.m.material.opacity+=((on?.022+.01*Math.sin(elapsed*.4+i):0)-r.m.material.opacity)*Math.min(1,dt);});}
 // ---- embers above anything burning ----
 {const fires=revs.filter(r=>r.t>0&&r.g.material.color.r>.9&&r.g.material.color.b<.4);const g=VFXS.emb.geometry,pa=g.attributes.position.array;VFXS.embd.forEach((e,i)=>{if(e.t<=0){if(fires.length&&R()<dt*8){const f=fires[(R()*fires.length)|0];e.x=f.g.position.x+rr(-.3,.3);e.y=f.g.position.y;e.z=f.g.position.z+rr(-.3,.3);e.vx=rr(-.3,.3);e.vy=rr(.8,1.8);e.vz=rr(-.3,.3);e.t=rr(1.2,2.4);}else{e.y=-50;}}else{e.t-=dt;e.vx+=(R()-.5)*dt*2;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;if(e.t<=0)e.y=-50;}pa[i*3]=e.x;pa[i*3+1]=e.y;pa[i*3+2]=e.z;});g.attributes.position.needsUpdate=true;}
 // ---- lightning bolt in the sky ----
 if(VFXS.bolt){VFXS.boltT-=dt;VFXS.bolt.material.opacity=VFXS.boltT>0?(R()<.7?1:.2):0;if(VFXS.boltT<=-.1){scene.remove(VFXS.bolt);VFXS.bolt=null;}}}

// ===================== THE SILENCE: it follows you, then speaks =====================
let SPV=[];function loadVoices(){try{SPV=speechSynthesis.getVoices()||[];}catch(e){}}try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}catch(e){}
// ---------- recorded voices (voice/h_*.mp3). There is no robot voice any more. ----------
const HVOX={"Elias…? ELIAS! What did you DO to him?": "h_voss_elias_elias_what_did_you_d", "Forty years I fed him. Forty years! You will take his place in that grave.": "h_voss_forty_years_i_fed_him_fort", "Margaret was going to LEAVE me. Marrow should never have dug under that chapel!": "h_voss_margaret_was_going_to_leav", "And the girl… I never touched the girl. She FELL. I only buried her. Somebody had to.": "h_voss_and_the_girl_i_never_touch", "Lie still.": "h_voss_lie_still", "Down you go.": "h_voss_down_you_go", "Into the ground with you.": "h_voss_into_the_ground_with_you", "AARGH — my leg!": "h_voss_aargh_my_leg", "I buried every one of those coffins. I know where you are.": "h_voss_i_buried_every_one_of_thos", "You should have stayed in the ground.": "h_voss_you_should_have_stayed_in", "Come out, watchman.": "h_voss_come_out_watchman", "I kept him fed. I kept this town SAFE.": "h_voss_i_kept_him_fed_i_kept_this", "I can hear you breathing.": "h_voss_i_can_hear_you_breathing", "Margaret. She would have told everyone.": "h_voss_margaret_would_have_told_e", "She rang that bell for nine nights. I still hear it.": "h_voss_she_rang_that_bell_for_nin", "What — what is that —": "h_voss_what_what_is_that", "My EYES —": "h_voss_my_eyes", "Holy water? I am not the monster here, watchman.": "h_voss_holy_water_i_am_not_the_mo", "No! NO! Get OFF me! GET OFF!": "h_voss_no_no_get_off_me_get_off", "Elias! ELIAS, HELP M—": "h_voss_elias_elias_help_m", "Whatever you hear tonight, do not answer it.": "h_voss_whatever_you_hear_tonight", "Watchman. You are making a great deal of noise.": "h_pa_watchman_you_are_making_a", "I can hear you from my office, and so can he.": "h_pa_i_can_hear_you_from_my_off", "Do you know why I hire watchmen? Because he gets hungry.": "h_pa_do_you_know_why_i_hire_wat", "Stop running. It only makes him faster.": "h_pa_stop_running_it_only_makes", "My name is Elias Marrow. I dig the graves here. Mr. Voss pays cash and does not ask questions, so I do not ask him why the old graves are always open when I come in at six.": "h_elias_my_name_is_elias_marrow_i", "I followed him tonight. He was in the Hollis family vault with a crowbar. Rings. Gold teeth. He fills a sack and puts it on the midnight freight. He has been robbing the dead for years.": "h_elias_i_followed_him_tonight_he", "Margaret found the ledger in his desk. She told me to go to the sheriff. I said wait until I have proof. I should not have said wait.": "h_elias_margaret_found_the_ledger", "Margaret did not come home. Voss says she left town. Her coat is still on the hook. Her boots are by the door. People do not leave without their boots.": "h_elias_margaret_did_not_come_home", "He has asked me to dig under the chapel tomorrow. Just me. If you are hearing this, I did not come back up. Do not trust Henry Voss. Do not… do not let them bury me.": "h_elias_he_has_asked_me_to_dig_und", "Dear Ruth. We are leaving the Row tonight. Every night now there is scratching under the floor, and it gets closer to the bedroom. Mr. Voss says it is badgers. Badgers do not knock.": "h_letter_dear_ruth_we_are_leaving_t", "To whoever finds this. My husband went out to see what was crying by the bell. That was Tuesday. I am locking the door and I am not opening it for anyone who sounds like him.": "h_letter_to_whoever_finds_this_my_h", "The gravedigger, Elias, he was a kind man. He fixed our fence for free. They say he ran off. His truck is still behind the chapel. Nobody runs off without their truck.": "h_letter_the_gravedigger_elias_he_w", "Something walked past the window on all fours. Its arms were too long. It stopped right outside, and it said my name, in my mother’s voice. My mother has been dead nine years.": "h_letter_something_walked_past_the", "We are the last ones. If you are reading this, do not run. It does not see you. It HEARS you. Walk softly, breathe slowly, and never, ever answer it.": "h_letter_we_are_the_last_ones_if_yo", "Elias. My name… was Elias.": "h_ghost_elias_my_name_was_elias", "Get out of the house. It is under the floor.": "h_phone_get_out_of_the_house_it_is", "Quiet. Quiet. Here, take it.": "h_hermit_quiet_quiet_here_take_it", "Silver. Good. He cannot hear silver.": "h_hermit_silver_good_he_cannot_hear", "Do not stay near my door. He follows the talking.": "h_hermit_do_not_stay_near_my_door_h", "Walk soft, boy. Walk soft.": "h_hermit_walk_soft_boy_walk_soft", "Day three. He keeps me in the dark and brings me water and asks me where the ledger is. Margaret hid it. I will not tell him. He says tomorrow we go to the chapel, to dig. I know what he is going to dig. If anybody finds this… tell Annie her father did not run away.": "h_elias_day_three_he_keeps_me_in_t", "This is the last night. If it catches you now, you will not wake up.": "h_narr_this_is_the_last_night_if", "It has gone silent.": "h_narr_it_has_gone_silent", "It is three o’clock. The witching hour.": "h_narr_it_is_three_o_clock_the_wi"};
const NVX=new Set('n_1lvncco n_23swjo n_1gm0z19 n_ffzzy1 n_1lguty n_q7om8z n_1fm0kwv n_wjdsea n_1rut9qm n_1iapdai n_19k6irn n_1kg3a1e n_h0995 n_6nkr3d n_r81wcb n_1u1fqvy n_hccwbi n_t5le7q n_164ecb n_17ab7xc n_10kqyb0 n_107c4zi n_1pxuwog n_sh1p1g n_s6991p n_13sneld n_1835vd4 n_190lfx7 n_89ckhr n_45tmkr n_1m5u43p n_zi8xql n_19w6hty n_2bbnkr n_l3hyms n_9aw2gc n_1e6hsud n_1ryepwy n_1quqcop n_1kmfie3 n_yhbvhm n_16hsa14 n_uglcwk n_n0vyfl n_1sz3253 n_16zvn2p n_m1nacg n_hh23up n_dvub85 n_1f2wkj4 n_5ee5ks'.split(' '));const HVB={};let HVT=0,HVS=null;function hvStop(){HVT++;try{if(HVS)HVS.stop();}catch(e){}HVS=null;}
function hvPlay(text,o){if(PCUT&&PCUT===text&&!(o&&o.pc))return true;const k=HVOX[text]||(NVX.has(nk(text))?nk(text):null);if(!k||!actx||HVB[k]==='bad')return false;o=o||{};hvStop();try{speechSynthesis.cancel();}catch(e){}const tk=HVT,t0=performance.now();
 const go=b=>{HVB[k]=b;if(tk!==HVT||performance.now()-t0>5000)return;const s=actx.createBufferSource(),g=actx.createGain();s.buffer=b;g.gain.value=o.g||1.15;s.connect(g);g.connect(o.dest||master);s.start(actx.currentTime+Math.max(0,(o.wait||0)-(performance.now()-t0)/1000));HVS=s;s.onended=()=>{if(HVS===s)HVS=null;};if(o.on)o.on(b.duration);};
 if(HVB[k]&&HVB[k].duration)go(HVB[k]);else fetch('voice/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>actx.decodeAudioData(b)).then(go).catch(()=>{HVB[k]=0;if(!o.again&&tk===HVT)setTimeout(()=>{if(tk===HVT)hvPlay(text,Object.assign({},o,{again:1}));},700);});return true;}
function pickVoice(pref){const en=SPV.filter(v=>/^en/i.test(v.lang));for(const p of pref){const v=en.find(v=>new RegExp(p,'i').test(v.name));if(v)return v;}return en[0]||SPV[0]||null;}
// Never the browser's robot voice: a line without a recording is only shown as text.
function say(text,o){return hvPlay(text,{say:o});}
function narrate(text){say(text,{pitch:.55,rate:.78,vol:.85,pref:['Daniel','Google UK English Male','Fred','Alex','Male','David']});}
const MVB={};
const MVR={};function mvLoad(k){if(MVB[k]||!actx)return;MVB[k]='loading';try{fetch('voice/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>actx.decodeAudioData(b)).then(buf=>{MVB[k]=buf;}).catch(()=>{MVB[k]='bad';const n=MVR[k]=(MVR[k]||0)+1;if(n<3)setTimeout(()=>{MVB[k]=0;mvLoad(k);},1500*n);});}catch(e){MVB[k]='bad';}}
function mvPreload(){try{monPan();}catch(e){}try{[].concat(MIMK,['h_phone_get_out_of_the_house_it_is','h_pa_watchman_you_are_making_a','h_pa_i_can_hear_you_from_my_off','h_pa_do_you_know_why_i_hire_wat','h_pa_stop_running_it_only_makes']).forEach(mvLoad);for(const k in PLV)mvLoad(k);}catch(e){}}
const CREEP={cd:60,step:0,quietT:0};
function startCreep(){if(EZ1||M.state==='sneak')return false;if(TUT.on||D.practice||P.hidden||monDead||CAT.on||CAT.monIn||VB.on||night<1)return false;if(CREEP.cd>0)return false;
 M.state='creep';M.ck=0;M.ckT=45;M.voice=99;M.path=null;CREEP.cd=rr(140,220);
 setTimeout(()=>{if(mode==='play'&&M.state==='creep')narrate('It has gone silent.');},900);return true;}
function creepBehindPoint(back){return {x:P.x+Math.sin(P.yaw)*back,z:P.z+Math.cos(P.yaw)*back};}
function creepSeen(){const mp=mon.position,dx=mp.x-P.x,dz=mp.z-P.z,d=Math.hypot(dx,dz)||1,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);return (dx*fx+dz*fz)/d>.3&&d<14;}
// --- head-rip death ---
const RIP={t:0};
function ripDeath(){if(mode!=='play')return;DEATHP={x:P.x,z:P.z};P.hidden=null;mode='rip';RIP.t=0;window.__rip=true;hvStop();try{speechSynthesis.cancel();}catch(e){}
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);mon.position.set(P.x+fx*.95,0,P.z+fz*.95);mon.rotation.y=Math.atan2(-fx,-fz);rig.rotation.set(-1.15,0,0);rig.position.set(0,.2,0);jaw.rotation.x=1.2;arms[0].rotation.set(-1.5,.9,0);arms[1].rotation.set(-1.5,-.9,0);
 $('msg').style.opacity=0;$('prompt').style.display='none';$('obj').textContent='';$('mini').style.display='none';gunFP.visible=false;
 try{sfx.scare();const d=distN||master;for(let i=0;i<4;i++)vox({f:rr(280,420),f2:rr(900,1300),dur:1.2,g:.5,a:.005,vib:41,vd:200,fm:[900,2400],q:2,dest:d});nz({f:900,q:.5,g:1,dur:.4,a:.002,dest:d});}catch(e){}jsFlash(1);}
function updRip(dt){RIP.t+=dt;const t=RIP.t,hp2=new T.Vector3();head.rotation.set(.98,0,sn(t*7,1)*.2);mon.updateMatrixWorld(true);head.getWorldPosition(hp2);
 if(t<.55){const sh=.04+t*.1;camera.position.set(P.x+sn(t*17,1)*sh,1.55+sn(t*19,2)*sh,P.z+sn(t*16,3)*sh);camera.lookAt(hp2.x,hp2.y,hp2.z);camera.fov+=(30-camera.fov)*Math.min(1,dt*12);jaw.rotation.x=Math.min(1.05,.5+t*3)+Math.sin(t*21)*.05;}
 else{const k0=Math.min(1,(t-.55)/.75),k=k0*k0*(3-2*k0);if(!RIP.cr){RIP.cr=1;try{nz({type:'lowpass',f:500,g:1.4,dur:.25,a:.002});nz({f:2400,q:.6,g:.9,dur:.18,a:.002,at:.05});nz({type:'lowpass',f:300,g:1.2,dur:.5,at:.12});for(let i=0;i<6;i++)nz({f:rr(600,1600),q:3,g:.6,dur:.05,at:.15+i*.05});tone({f:55,f2:20,g:1.2,dur:.8});}catch(e){}splat(20);bleed(camera.position.x,camera.position.y,camera.position.z,40,2.4);shakeT=1.5;}
  camera.position.set(P.x+Math.sin(t*9)*.15*k,Math.max(.22,1.55+k*.9-Math.max(0,t-1.1)*2.6),P.z);lantern.visible=k<.25;camera.rotation.set(-.4*k+Math.sin(t*14)*.4*k,P.yaw+Math.PI*k*1.15,Math.PI*.9*k);camera.fov=30+k*60;
  const ov=$('jsov');if(ov){ov.style.background='rgba(120,0,0,'+(.3+k*.6)+')';ov.style.opacity=1;}}
 camera.updateProjectionMatrix();
 if(t>1.65&&mode==='rip'){const ov=$('jsov');if(ov){ov.style.background='#000';}mode='tear';doDead();setTimeout(()=>{const ov=$('jsov');if(ov){ov.style.opacity=0;ov.style.background='';}},1500);}}
// --- quick jump scares (you live, but it is ON you) ---
const JS={t:0,kind:'',ox:0,oz:0,after:null};
function jsOverlay(){let el=$('jsov');if(!el){el=document.createElement('div');el.id='jsov';el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:8;opacity:0;mix-blend-mode:multiply';document.body.appendChild(el);}return el;}
function jsFlash(big){const el=jsOverlay();el.style.transition='none';el.style.background=big?'rgba(4,4,6,.8)':'rgba(4,4,6,.55)';el.style.opacity=1;}
function jumpFace(kind,after){if(kind==='fake'&&!after&&!DS.raw&&!EZ1&&GH.on&&!HS.on&&mode==='play'&&dsPlay())return true;wtOff();if(EZ1)return false;if(mode!=='play'||monDead)return false;mode='js';JS.t=0;JS.rl=Math.random()<.45?0:(Math.random()<.5?-1:1)*rr(.35,1.05);JS.lo=0;JS.sx=Math.random()<.3?0:(Math.random()<.5?-1:1)*rr(.4,1);JS.kr=(Math.random()<.5?-1:1)*rr(.1,.2);JS.qs=0;JS.end=rr(.72,1.1);JS.kind=kind;JS.after=after||null;JS.ox=mon.position.x;JS.oz=mon.position.z;
 JS.fake=kind==='fake'||kind==='drop'||kind==='look';JS.drop=kind==='drop';JS.sv={st:M.state,ry:mon.rotation.y,tm:M.timer};if(kind!=='look'||yawRoom(P.yaw,2.4)<2.4)P.yaw=openYaw(1.4);const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);JS.fx=fx;JS.fz=fz;JS.rm=yawRoom(P.yaw,3);{const sd=Math.sign(JS.sx);while(sd&&Math.abs(JS.sx)>.05&&(blocked(P.x+fx*1.3-fz*JS.sx,P.z+fz*1.3+fx*JS.sx,.6)||blocked(P.x+fx*1.9-fz*JS.sx,P.z+fz*1.9+fx*JS.sx,.6)))JS.sx-=sd*.1;if(Math.abs(JS.sx)<=.1)JS.sx=0;}if(JS.drop&&!NK.over)ceilHole(P.x+fx*.62,P.z+fz*.62);mon.position.set(P.x+fx*1.5,0,P.z+fz*1.5);mon.rotation.y=Math.atan2(-fx,-fz);rig.rotation.set(-1.1,0,0);rig.position.set(0,.34,0);jaw.rotation.x=1.15;arms[0].rotation.set(-1.4,.8,0);arms[1].rotation.set(-1.4,-.8,0);
 $('prompt').style.display='none';stat('scares',1);JS.boom=()=>{JS.boom=null;try{sfx.scare();const d=distN||master;vox({f:rr(320,420),f2:rr(1000,1400),dur:.9,g:.6,a:.003,vib:43,vd:220,fm:[900,2400],q:2,dest:d});nz({f:1200,q:.4,g:1,dur:.35,a:.001,dest:d});tone({f:48,f2:24,g:1.3,dur:.9,a:.001});}catch(e){}jsFlash(1);shakeT=1;camKick(15,1,.32);smp('sting',1.1);if(!bigScream(0)){if(Math.random()<.35)smp('levy',1.15,{fix:1,dur:1.1});else smp('scream',1.1,{rate:rr(.75,1.1)});}};JS.qt=JS.fake&&!JS.drop&&kind!=='look'&&Math.random()<.3?rr(.3,1.05):0;if(!JS.qt)JS.boom();try{updJS(0);}catch(e){}return true;}
const BIGS=[0,0];function bigScream(i){if(BIGS[i])return false;if(!smp('levy',i?1.1:1.35,{fix:1,dur:i?3.2:0}))return false;BIGS[i]=1;ambLevel(.02,.05);setTimeout(()=>ambLevel(1,2),1500);return true;}
function updJS(dt){const quiet=JS.qt>0;if(quiet){JS.qt-=dt;JS.t=0;if(JS.qt<=0){JS.qt=0;if(JS.boom)JS.boom();}}else JS.t+=dt;const t=JS.t,hp2=new T.Vector3();if(JS.fx!==undefined){const q=Math.min(1,t/.15),en=JS.end||.95,ex=Math.max(0,Math.min(1,(t-en+.17)/.17)),u=(1-q)*(1-q),dd=.74+1.0*u-.13*Math.sin(Math.min(1,Math.max(0,t-.12)/.2)*Math.PI)+ex*ex*Math.max(0,Math.min(1.1,(JS.rm||3)-1.9))-(quiet?Math.min(.3,(JS.qs+=dt)*.35):0);JS.ex=JS.fake?ex:0;if(JS.drop){const e=1-(1-q)*(1-q);rig.rotation.set(1.2,0,Math.PI);rig.position.set(0,3.5-1.22*e,0);mon.position.set(P.x+JS.fx*.62,0,P.z+JS.fz*.62);arms[0].rotation.set(.5,.4,0);arms[1].rotation.set(.5,-.4,0);}else mon.position.set(P.x+JS.fx*dd,Math.sin(q*Math.PI)*.12+(JS.lo||0)*(1-q),P.z+JS.fz*dd);if(!JS.drop){const lt=(JS.sx||0)*Math.min(1,u+JS.ex*JS.ex*.8);mon.position.x-=JS.fz*lt;mon.position.z+=JS.fx*lt;mon.rotation.z=lt*.35;}else rig.position.y+=JS.ex*JS.ex*1.6;}if(!JS.drop&&JS.fx!==undefined)try{grabPose(Math.hypot(mon.position.x-P.x,mon.position.z-P.z),P.h-mon.position.y,t);}catch(e){}mon.updateMatrixWorld(true);head.rotation.set(JS.drop?1.15:.98,sn(t*23,8)*.05,(t<.1?1.1*(1-t/.1):0)+(JS.drop?0:JS.rl||0)+sn(t*27,1)*.13*Math.max(.35,1-t));mon.updateMatrixWorld(true);head.getWorldPosition(hp2);
 const sh=.035+Math.max(0,.9-t)*.05;camera.position.set(P.x+sn(t*17,2)*sh,P.h+sn(t*19,3)*sh,P.z+sn(t*16,4)*sh);{const kb=.2*Math.exp(-t*5)*Math.min(1,t*14);camera.position.x-=(JS.fx||0)*kb;camera.position.z-=(JS.fz||0)*kb;camera.position.y+=kb*.35;}camera.lookAt(hp2.x,hp2.y-.02,hp2.z);if(!quiet)camera.rotateZ(JS.kr*Math.exp(-t*4.2)*Math.cos(t*19)*Math.min(1,t*20));camera.fov+=(38-camera.fov)*Math.min(1,dt*14);camera.updateProjectionMatrix();jaw.rotation.x=Math.min(.34,-.55+Math.max(0,t-.05)*7)+Math.sin(t*37)*.04;
 const el=jsOverlay();el.style.opacity=t<.05?1:0;lamp.distance=24;lamp.intensity=t<.05?0:Math.max(.9,2.3+sn(t*15,5)*1.5)*(1-(JS.ex||0)*.9);if(quiet){el.style.opacity=0;lamp.intensity=1.5;camera.fov=OPT.fov;camera.updateProjectionMatrix();camera.position.set(P.x,P.h,P.z);camera.lookAt(hp2.x,hp2.y-.02,hp2.z);}
 if(t>(JS.end||.95)){mode='play';veilIn(.55);mon.position.y=0;mon.rotation.z=0;el.style.transition='opacity .6s';el.style.opacity=0;camera.fov=OPT.fov;camera.updateProjectionMatrix();rig.rotation.set(0,0,0);rig.position.set(0,0,0);if(JS.fake){const v=JS.sv;mon.position.set(JS.ox,0,JS.oz);mon.rotation.y=v.ry;M.state=v.st;M.timer=v.tm;M.path=null;M.voice=rr(5,9);M.last.copy(mon.position);jsCd=Math.max(jsCd,30);lampOut=.7;if(!SCRL.dbl&&Math.random()<.17){SCRL.dbl=1;SCRL.late=rr(2.4,8);SCRL.wait=10;}else SCRL.dbl=0;ambLevel(.05,.05);setTimeout(()=>ambLevel(1,2.5),2600);const f=JS.after;JS.after=null;if(f)f();return;}const bx=-Math.sin(P.yaw),bz=-Math.cos(P.yaw);if(GH.on){const c=clearSpot(P.x,P.z,bx,bz,2.6);mon.position.set(c.x,0,c.z);}else{mon.position.set(P.x+bx*2.6,0,P.z+bz*2.6);resolve(mon.position,.48);}M.state=GH.on?'search':'hunt';M.timer=5;M.center.set(P.x,0,P.z);M.target.set(P.x,0,P.z);M.wind=.35;M.path=null;M.voice=0;const f=JS.after;JS.after=null;if(f)f();}}
// ===================== VOICES IN SPACE, DUCKING, CAMERA KICKS, TENSION =====================
// Everything here only adds on top: it reads the monster and the player, and never touches saves or keys.
const VOI={p:null,f:null,w:0};
// the monster's mouth: one 3D voice that follows it, quieter with distance and dull through walls
function monPan(){if(!VOI.p){const p=actx.createPanner(),f=actx.createBiquadFilter(),w=actx.createGain();try{p.panningModel='HRTF';}catch(e){}p.distanceModel='inverse';p.refDistance=3.4;p.rolloffFactor=.55;f.type='lowpass';f.frequency.value=15000;w.gain.value=.3;f.connect(p);p.connect(master);p.connect(w);w.connect(wet);VOI.p=p;VOI.f=f;monPanAt(0,true);}return VOI.f;}
function monPanAt(dt,now){const p=VOI.p;if(!p||!actx)return;const m=mon.position,t=actx.currentTime;if(!isFinite(m.x+m.z))return;const y=1.1;if(p.positionX&&!now){p.positionX.setTargetAtTime(m.x,t,.025);p.positionY.setTargetAtTime(y,t,.025);p.positionZ.setTargetAtTime(m.z,t,.025);}else try{p.setPosition(m.x,y,m.z);}catch(e){}
 VOI.w-=dt;if(VOI.w<=0||now){VOI.w=.2;let wl=false;try{wl=mode==='play'&&wallBetween(m.x,m.z,P.x,P.z);}catch(e){}VOI.f.frequency.setTargetAtTime(wl?1700:15000,t,.08);}}
// a voice down a wire: the phone in the hallway, the speaking tube in the house
function telPlay(buf,x,y,z,gain,drive){if(!actx||!buf||typeof buf==='string'||!window.VFX)return 0;const s=actx.createBufferSource(),v=actx.createGain(),c=window.VFX.tel(actx,drive),p=makePan(x,y,z)||master;s.buffer=buf;v.gain.value=gain||1.6;s.connect(c.in);c.out.connect(v);v.connect(p);s.start(actx.currentTime+.12);try{nz({f:1700,q:.7,g:.05,dur:buf.duration+.4,a:.02,dest:p});nz({f:2400,q:5,g:.35,dur:.03,dest:p});nz({f:2100,q:5,g:.3,dur:.03,at:buf.duration+.3,dest:p});}catch(e){}c.end(buf.duration+.3);return buf.duration+.12;}
// ---- ducking: the whole house goes silent, then the scare lands in the hole ----
const DK={t:0,nx:null,fn:null};
function duck(sec,fn){DK.t=sec;DK.fn=fn||null;if(!actx||!AMB)return;const n=actx.currentTime;[AMB,RNB].forEach(q=>{if(q)try{q.gain.cancelScheduledValues(n);q.gain.setTargetAtTime(0,n,.012);}catch(e){}});}
function duckEnd(){DK.t=0;const f=DK.fn,q=DK.nx||[1,1.4];DK.fn=null;DK.nx=null;ambLevel(q[0],q[1]);RNT=0;if(f)f();}
// ---- camera kicks: drawn on top of whatever the camera is doing, so no other code has to know ----
const KICK={t:9,z:0,s:0,f:0};
function camKick(z,s,fl){KICK.t=0;KICK.z=z;KICK.s=s;KICK.f=fl||0;if(fl)try{for(let i=0;i<4;i++)nz({f:rr(2600,4200),q:7,g:.34,dur:.028,at:i*fl/4+rr(0,.03)});smp('match',.3,{rate:1.5,dur:.3});}catch(e){}}
function kickOn(){const t=KICK.t;if(t>1.3||mode==='menu')return null;const sv={f:camera.fov,q:camera.quaternion.clone(),l:lamp.intensity};if(OPT.shake!==false){const z=KICK.z*Math.exp(-t*5.2)*(.62+.38*Math.cos(t*21)),a=KICK.s*Math.exp(-t*4.4);camera.fov=Math.max(20,sv.f-z);camera.updateProjectionMatrix();camera.rotateZ(Math.sin(t*43)*.05*a);camera.rotateX(Math.sin(t*51+1)*.036*a);camera.rotateY(Math.sin(t*37+2)*.026*a);}if(t<KICK.f)lamp.intensity*=Math.sin(t*46)>-.1?1.1:.14;return sv;}
function kickOff(v){if(!v)return;camera.fov=v.f;camera.updateProjectionMatrix();camera.quaternion.copy(v.q);lamp.intensity=v.l;}
// ---- "look... behind... you." It is really there. It only moves on the frame you see it ----
const LB={cd:75,on:0,t:0,ox:0,oz:0,said:0,n:0};
function lbReset(){NK.on=false;NK.cd=rr(40,85)/SCARE;if(LB.on)duckEnd();Object.assign(LB,{cd:rr(60,130)/SCARE,on:0,t:0,said:0});}
function lbOK(){return !NK.on&&GH.on&&!HS.on&&!EZ1&&!TUT.on&&!D.practice&&!monDead&&dirOK()&&!WT.on&&!GSC.pp&&!GSC.ch&&!CN.st&&!CROWS.fly&&!DSC.on&&M.state==='wander'&&!(M.stun>0)&&!monIsClose(10)&&!GH.warn&&!(GH.mv>0)&&jsCd<=0;}
function lbStart(){const sx=Math.sin(P.yaw),sz=Math.cos(P.yaw);for(let k=.5;k<=2.7;k+=.3)if(blocked(P.x+sx*k,P.z+sz*k,.42))return false;LB.on=1;LB.t=0;LB.said=0;LB.n++;LB.ox=mon.position.x;LB.oz=mon.position.z;mon.position.set(P.x+sx*2.4,0,P.z+sz*2.4);M.last.copy(mon.position);M.state='creep';M.ck=3;M.path=null;M.voice=99;M.insp=null;duck(12);return true;}
function lbEnd(back){if(!LB.on)return;LB.on=0;LB.cd=rr(110,230)/SCARE;M.tall=Math.min(M.tall||0,.34);if(back){mon.position.set(LB.ox,0,LB.oz);M.last.copy(mon.position);M.state='wander';M.timer=0;M.path=null;M.voice=rr(3,7);}duckEnd();}
function lbTick(dt){if(mode!=='play'||NK.on)return;NK.cd-=dt;if(NK.cd<=0&&!LB.on){NK.cd=rr(1.5,4);if(lbOK()&&nkStart()){LB.cd=Math.max(LB.cd,45);return;}}if(!LB.on){LB.cd-=dt;if(LB.cd<=0){LB.cd=rr(2,5);if(lbOK()&&Math.random()<.6)lbStart();}return;}
 LB.t+=dt;const mp=mon.position,dx=mp.x-P.x,dz=mp.z-P.z,d=Math.hypot(dx,dz)||1,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if(M.state!=='creep'||P.hidden||monDead||GH.safeIn||M.stun>0||SHF.on){if(M.state==='creep'){lbEnd(true);LB.cd=rr(50,100);}else{LB.on=0;LB.cd=rr(70,140);duckEnd();}return;}
 mon.rotation.y=Math.atan2(-dx,-dz);M.tall=Math.max(M.tall||0,TALLT);M.rearT=Math.max(M.rearT||0,.2);
 if(!LB.said&&LB.t>.7){LB.said=1;monPanAt(0,true);eliCry('near',{g:1.4});}
 const edge=Math.cos(Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect)*.86),see=(dx*fx+dz*fz)/d>edge&&clearLine(P.x,P.z,mp.x,mp.z);
 if(see){lbHit();return;}
 // you walk on: so does it, without a sound
 if(d>2.7){const b=creepBehindPoint(2.3);if(clearLine(mp.x,mp.z,b.x,b.z)&&!blocked(b.x,b.z,.42)){const k=Math.min(1,dt*3.2);mp.x+=(b.x-mp.x)*k;mp.z+=(b.z-mp.z)*k;M.last.copy(mp);}}
 if(LB.t>10||d>7)lbEnd(true);}
function lbHit(){const mp=mon.position,ox=LB.ox,oz=LB.oz;LB.on=0;LB.cd=rr(120,240)/SCARE;P.yaw=Math.atan2(-(mp.x-P.x),-(mp.z-P.z));M.tall=Math.min(M.tall||0,.34);M.state='search';M.timer=7;M.center.set(P.x,0,P.z);M.target.copy(M.center);DK.nx=null;duckEnd();if(jumpFace('look')){JS.ox=ox;JS.oz=oz;}else{mp.set(ox,0,oz);M.last.copy(mp);}}
// ---- hide in one place too long and it works out where you are ----
const CAMP={t:0,lim:34,on:0};
function campReset(){CAMP.t=0;CAMP.lim=rr(28,42);}
function campTick(dt){if(mode!=='play')return;if(CAMP.on&&!M.insp){CAMP.on=0;if(M.state==='search'&&P.hidden){const f=ghFar();M.state='wander';M.target.set(f.x,0,f.z);M.timer=9;M.path=null;M.pause=0;}}if(M.insp&&M.insp.q){M.insp.q+=dt;if(M.insp.q>32)M.insp=null;}if(!P.hidden){CAMP.t=Math.max(0,CAMP.t-dt*.7);return;}if(M.insp||M.state==='hunt'||M.stun>0||monDead||EZ1||TUT.on||D.practice||HS.on||SHF.on||LB.on||GH.safeIn)return;CAMP.t+=dt;if(CAMP.t<CAMP.lim)return;
 const h=P.hidden,mp=mon.position;CAMP.t=0;CAMP.lim=rr(20,30);
 // too far off to be a threat: bring it along its own path, out of your sight
 try{const w=findPath(mp.x,mp.z,h.ex,h.ez);if(w&&w.length>2){let l=0;for(let i=w.length-1;i>0;i--){l+=Math.hypot(w[i].x-w[i-1].x,w[i].z-w[i-1].z);if(l>10&&Math.hypot(w[i-1].x-P.x,w[i-1].z-P.z)>5&&!clearLine(w[i-1].x,w[i-1].z,P.x,P.z)){if(i>1){mp.set(w[i-1].x,0,w[i-1].z);M.last.copy(mp);}break;}}}}catch(e){}
 M.state='search';M.center.set(h.ex,0,h.ez);M.target.copy(M.center);M.path=null;M.timer=34;CAMP.on=1;M.insp={h,t:0,q:.01,w:Math.random()<.4?rr(2,4):0};MT.cd=rr(14,20);monPanAt(0,true);
 const d=1.6;eliCry('knock',{g:1.3});M.frz=Math.max(M.frz||0,d+1.2);M.pause=Math.max(M.pause||0,d+1.2);M.voice=d+3;DK.nx=[1,2.5];duck(d+1.2);M.burst=Math.max(M.burst||0,d+6);}
// ---- a voice you know, from the next room. It is already on its way there ----
function lureStart(){const mp=mon.position;let b=null,bd=1e9;for(const q of GH.rooms||[]){if(q.in||q.anc==='cellar')continue;const d=Math.hypot(q.x-P.x,q.z-P.z),e=Math.hypot(q.x-mp.x,q.z-mp.z)+Math.random()*7;if(d<4.5||d>15)continue;if(e<bd){bd=e;b=q;}}if(!b)return false;mimicVoice(b.x,1.4,b.z);M.state='search';M.center.set(b.x,0,b.z);M.target.copy(M.center);M.path=null;M.timer=13;M.voice=9;return true;}
// ---- the speaking tube: Voss still talks to his watchman ----
const INTC={t:150,n:-1};
function intcTick(dt){if(!GH.on||HS.on||INTC.n===night||!dirOK()||LB.on||monIsClose(8))return;INTC.t-=dt;if(INTC.t>0)return;INTC.t=6;const L=(K.ShiftLeft||K.ShiftRight)?['h_pa_stop_running_it_only_makes']:['h_pa_watchman_you_are_making_a','h_pa_i_can_hear_you_from_my_off','h_pa_do_you_know_why_i_hire_wat'],k=L[(Math.random()*L.length)|0],b=MVB[k];if(!b||typeof b==='string'){mvLoad(k);return;}INTC.n=night;INTC.t=rr(120,240);const a=P.yaw+rr(1.2,5),x=P.x+Math.sin(a)*3.4,z=P.z+Math.cos(a)*3.4,l=telPlay(b,x,1.7,z,2.4,3);try{tone({f:880,f2:860,g:.1,dur:.18,dest:hsPan(x,1.7,z)});}catch(e){}tip('The old speaking tube in the wall crackles. It is Voss.',4);later(l*1000,()=>{if(mode==='play')softHear(P,40);});}
// ---- the nearer it is, the thicker the air. Slow enough that you feel it before you notice it ----
const TN={k:0};
function tenseTick(dt){if(DK.t>0){DK.t-=dt;if(DK.t<=0)duckEnd();}if(KICK.t<9)KICK.t+=dt;monPanAt(dt);if(mode!=='play')return;let q=0;if(GH.on&&!HS.on&&!monDead&&!GH.safeIn&&!(M.stun>0)&&!SHF.on&&!WT.on&&!LB.on){const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);q=d<17?Math.pow(1-d/17,1.35):0;}TN.k+=(q-TN.k)*Math.min(1,dt*(q>TN.k?.9:.5));}
// drawn with, never stored: whatever sets the fog keeps working as before
function fogOn(){const f=scene.fog,d=f&&f.density;if(!d||mode!=='play'||!(TN.k>.01))return 0;f.density=d*(1+.4*TN.k);return d;}
// --- per-frame: the silence + mistake scares ---
let jsCd=30;
function updCreep(dt){CREEP.cd-=dt;jsCd-=dt;if(mode!=='play')return;const mp=mon.position,pd=Math.hypot(mp.x-P.x,mp.z-P.z);
 if(M.state==='creep'){M.voice=99;
  if(M.ck<2){if(!(M.ck===1)){} /* face where it walks */}
  else mon.rotation.y=Math.atan2(P.x-mp.x,P.z-mp.z);
  // your own footsteps... twice
  if(M.ck>=1&&pd<6&&(FP.spd||0)>.5){CREEP.step-=dt;if(CREEP.step<=0){CREEP.step=rr(.55,.7);setTimeout(()=>{try{nz({type:'lowpass',f:420,g:.06,dur:.12,dest:panner});}catch(e){}},rr(160,260));}}
  if(M.ck===1&&pd<4){pulse(CREEP,dt,2.6,()=>{try{nz({type:'lowpass',f:380,f2:220,g:.05,dur:.9,a:.3,dest:panner});}catch(e){}});if(R()<dt*3)lampOut=Math.max(lampOut,.06);}
  if(M.ck===2){M.ckT2-=dt;if(creepSeen()){if(GH.on){M.state='search';M.timer=5;M.center.set(P.x,0,P.z);M.target.copy(M.center);jumpFace('fake');return;}ripDeath();return;}const run=(K.ShiftLeft||K.ShiftRight)&&(FP.spd||0)>.8;
   if(run&&pd<9){M.state='hunt';M.target.set(P.x,0,P.z);M.wind=.2;M.path=null;sfx.screech();shakeT=.6;return;}
   if(M.ckT2<=0||pd>10){M.state='wander';M.voice=2;M.timer=0;M.target.set(mp.x+rr(-30,30),0,mp.z+rr(-30,30));try{for(let i=0;i<5;i++)nz({type:'lowpass',f:350,g:.1-i*.015,dur:.3,at:i*.5,dest:panner});}catch(e){}setTimeout(()=>{if(mode==='play')msg('…it let you go.',3);},1500);}}
  if(P.hidden&&M.ck<2){M.state='search';M.center.set(P.x,0,P.z);M.target.copy(M.center);M.timer=6;M.path=null;}}
 if(jsCd>0||monDead||TUT.on||D.practice||EZ1)return;
 // mistake 1: sprinting while it is searching close by
 if(M.state==='search'&&pd<16&&(K.ShiftLeft||K.ShiftRight)&&(FP.spd||0)>.8&&!P.hidden){jsCd=40;jumpFace('run');return;}
 // mistake 2: holding your lantern up when it is right there in front of you
 if(raise>.6&&pd<6.5&&M.state!=='hunt'&&!P.hidden){const dx=mp.x-P.x,dz=mp.z-P.z,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if((dx*fx+dz*fz)/(pd||1)>.75){jsCd=40;jumpFace('light');return;}}}

// ===================== SMARTER MONSTER + 50-THING PACK =====================
function eliasVoice(t){say(t,{pitch:.7,rate:.82,vol:.95,pref:['Daniel','Google UK English Male','Alex','David','Male']});}
function vossVoice(t){{const k=HVOX[t],b=k&&/^h_pa_/.test(k)&&MVB[k];if(b&&typeof b!=='string'&&telPlay(b,P.x+Math.sin(P.yaw+1)*6,3.4,P.z+Math.cos(P.yaw+1)*6,2.8,3))return;}say(t,{pitch:.25,rate:.86,vol:1,pref:['Fred','Ralph','Google UK English Male','Daniel','David','Male']});try{for(let i=0;i<4;i++)nz({f:2600,q:.8,g:.05,dur:.5,at:i*.6});}catch(e){}}
function hermitVoice(t){say(t,{pitch:1.2,rate:.78,vol:.9,pref:['Albert','Grandpa','Daniel','Male']});}
const NTITLE=['The First Night','The Hungry Night','The Listening Night','The Night It Learned','The Last Night'];
const SMART={prev:'',hbCd:0,inspCd:0,trapMsg:false,heartMsg:false};
const ST2={coins:0,witch:false,witchDone:false,proc:null,procDone:false,lakeT:0,lakeDone:false,starT:20,fakeT:60,paT:rr(200,320),paDone:0,chimeT:0,carOn:false,faceT:0,music:{}};
const TAPES=[
 ['TAPE 1 — ELIAS MARROW, OCTOBER 1987','My name is Elias Marrow. I dig the graves here. Mr. Voss pays cash and does not ask questions, so I do not ask him why the old graves are always open when I come in at six.'],
 ['TAPE 2 — ELIAS MARROW','I followed him tonight. He was in the Hollis family vault with a crowbar. Rings. Gold teeth. He fills a sack and puts it on the midnight freight. He has been robbing the dead for years.'],
 ['TAPE 3 — ELIAS MARROW','Margaret found the ledger in his desk. She told me to go to the sheriff. I said wait until I have proof. I should not have said wait.'],
 ['TAPE 4 — ELIAS MARROW','Margaret did not come home. Voss says she left town. Her coat is still on the hook. Her boots are by the door. People do not leave without their boots.'],
 ['TAPE 5 — ELIAS MARROW','He has asked me to dig under the chapel tomorrow. Just me. If you are hearing this, I did not come back up. Do not trust Henry Voss. Do not… do not let them bury me.']];
const LETTERS=[
 ['A LETTER ON THE TABLE — No. 1','Dear Ruth. We are leaving the Row tonight. Every night now there is scratching under the floor, and it gets closer to the bedroom. Mr. Voss says it is badgers. Badgers do not knock.'],
 ['A LETTER ON THE TABLE — No. 2','To whoever finds this. My husband went out to see what was crying by the bell. That was Tuesday. I am locking the door and I am not opening it for anyone who sounds like him.'],
 ['A LETTER ON THE TABLE — No. 3','The gravedigger, Elias, he was a kind man. He fixed our fence for free. They say he ran off. His truck is still behind the chapel. Nobody runs off without their truck.'],
 ['A LETTER ON THE TABLE — No. 4','Something walked past the window on all fours. Its arms were too long. It stopped right outside, and it said my name, in my mother’s voice. My mother has been dead nine years.'],
 ['A LETTER ON THE TABLE — No. 5','We are the last ones. If you are reading this, do not run. It does not see you. It HEARS you. Walk softly, breathe slowly, and never, ever answer it.']];
const EPI2=['WALTER ASHBY — HE WENT TO CHECK','SISTERS, TOGETHER, QUIETLY','HE HEARD IT CALL HIS NAME AND ANSWERED','SHE SANG TO KEEP IT AWAY. IT LIKED THE SINGING.','REST IN PIECES','NO FLOWERS. IT FOLLOWS THE SMELL.','BURIED TWICE. THE FIRST TIME DID NOT TAKE.','A MAN WHO NEVER LOOKED BACK. HE LIVED TO 91.','LOST IN THE CORN','TAKEN BY THE LAKE','HE RAN','DON’T LOOK BEHIND YOU'];
// ---- world pieces ----
const SIG={x:-30,z:RAILZ-4.2},PLAT={x:-30,z:RAILZ+2.6},FENCE={x:-H+1.2,z:72},CAR={x:-84,z:-88},CHIME={x:-80,z:-104},ALTAR={x:CH.x+2.6,z:CH.z+1.6};
const LOCKB={x:LK.x+Math.cos(.55)*(LK.r+.9),z:LK.z+Math.sin(.55)*(LK.r+.9)};
let ALT=[],FACE=null,PROC=[],LAKEM=null,STAR=null,CARL=[],FIRES=[],FBOMB={on:false,m:null,v:new T.Vector3()};
(function(){
 // signal box + platform
 const sb=new T.Group();sb.position.set(SIG.x,0,SIG.z);sb.add(bx(2.2,2.4,1.8,0,1.2,0,woodM));sb.add(bx(2.6,.15,2.2,0,2.5,0,darkStoneM));const lv=bx(.08,1.1,.08,1.4,.6,0,ironM);lv.rotation.z=.4;sb.add(lv);sb.userData.lv=lv;scene.add(sb);boxes.push({x0:SIG.x-1.1,x1:SIG.x+1.1,z0:SIG.z-.9,z1:SIG.z+.9});SIG.g=sb;
 scene.add(bx(16,.35,2.4,PLAT.x-4,.17,PLAT.z+.4,darkStoneM));
 {const t=tex(256,(x,s2)=>{x.fillStyle='#1a1410';x.fillRect(0,0,s2,s2);x.fillStyle='#d8c8a0';x.font='bold 30px Georgia';x.textAlign='center';x.fillText('HOLLOW REST',128,110);x.font='20px Georgia';x.fillText('HALT',128,150);},0);const b=new T.Mesh(new T.PlaneGeometry(1.6,.8),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}));b.position.set(PLAT.x-8,2.2,PLAT.z+1.4);scene.add(b);scene.add(cyl(.05,.05,2,PLAT.x-8,1,PLAT.z+1.4,ironM,5));}
 // passengers in the ghost train
 {const pm=new T.MeshBasicMaterial({color:0x0a0a0a,transparent:true,opacity:.8});for(let c=0;c<4;c++)for(let w=0;w<5;w++){if(R()<.45)continue;const p=new T.Mesh(new T.SphereGeometry(.22,8,6),pm);p.scale.set(1,1.8,1);p.position.set(-c*11-4+w*2,2.45,0);TRN.g.add(p);}}
 // altar candles (unlit)
 for(let i=0;i<3;i++){const c=cyl(.04,.045,.3,ALTAR.x+(i-1)*.25,1.05,ALTAR.z,new T.MeshStandardMaterial({color:0xe8e0c8,roughness:.6}),8);c.visible=false;scene.add(c);const g=glow(ALTAR.x+(i-1)*.25,1.27,ALTAR.z,0xffb050,.35,0);ALT.push({c,g});}
 scene.add(bx(1.4,.9,.6,ALTAR.x,.45,ALTAR.z,stoneM));
 // the face that appears in lightning
 {const t=tex(256,(x,s2)=>{x.clearRect(0,0,s2,s2);x.fillStyle='#d8d4cc';x.beginPath();x.ellipse(128,120,70,100,0,0,7);x.fill();x.fillStyle='#000';[[100,95],[156,95]].forEach(e=>{x.beginPath();x.ellipse(e[0],e[1],17,23,0,0,7);x.fill();});x.fillStyle='#fff';[[100,95],[156,95]].forEach(e=>{x.beginPath();x.arc(e[0],e[1],2.4,0,7);x.fill();});x.fillStyle='#200';x.beginPath();x.ellipse(128,165,52,20,0,0,Math.PI);x.fill();x.strokeStyle='#eee';x.lineWidth=2;for(let i=0;i<14;i++){const px=80+i*7;x.beginPath();x.moveTo(px,163);x.lineTo(px+3,178);x.stroke();}},0);
  FACE=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,opacity:0,depthWrite:false,fog:false}));FACE.scale.set(1.3,1.3,1);scene.add(FACE);}
 // funeral procession figures
 {const hm=new T.MeshLambertMaterial({color:0x0c0c10,transparent:true,opacity:.85});for(let i=0;i<6;i++){const g=new T.Group();const b=new T.Mesh(new T.ConeGeometry(.38,1.9,8),hm);b.position.y=.95;g.add(b);const h=new T.Mesh(new T.SphereGeometry(.17,8,6),hm);h.position.y=1.85;g.add(h);const l=glow(.35,1.1,.2,0xffb060,.5,.85);scene.remove(l);g.add(l);g.visible=false;scene.add(g);PROC.push(g);}}
 // the pale thing in the lake
 {LAKEM=new T.Mesh(new T.SphereGeometry(1,14,10),new T.MeshStandardMaterial({color:0xcfc6b8,roughness:.6}));LAKEM.scale.set(1.6,.5,.9);LAKEM.visible=false;scene.add(LAKEM);}
 // shooting star
 {STAR=glow(0,-50,0,0xf0f4ff,1.6,0);STAR.material.fog=false;STAR.userData={t:0,v:new T.Vector3()};}
 // an abandoned car in the Row (its alarm still works)
 {const cm=new T.MeshStandardMaterial({color:0x3a2a22,metalness:.5,roughness:.6}),g=new T.Group();g.position.set(CAR.x,0,CAR.z);g.rotation.y=.4;g.add(bx(1.8,.7,4,0,.6,0,cm));g.add(bx(1.6,.6,2,0,1.2,-.2,cm));g.add(bx(1.5,.45,.05,0,1.2,.81,new T.MeshStandardMaterial({color:0x101418,metalness:.9,roughness:.1})));[[-.8,1.3],[.8,1.3],[-.8,-1.3],[.8,-1.3]].forEach(q=>{const w=cyl(.32,.32,.2,q[0],.32,q[1],blackM,10);w.rotation.z=Math.PI/2;g.add(w);});
  [-.6,.6].forEach(o=>{const l=glow(o,.65,2.05,0xfff0c0,.8,0);l.material.fog=true;scene.remove(l);g.add(l);CARL.push(l);});scene.add(g);boxes.push({x0:CAR.x-1.4,x1:CAR.x+1.4,z0:CAR.z-2.2,z1:CAR.z+2.2});}
 // wind chimes in the Row
 scene.add(cyl(.04,.04,2.4,CHIME.x,1.2,CHIME.z,woodM,5));for(let i=0;i<5;i++)scene.add(cyl(.015,.015,.4,CHIME.x+(i-2)*.08,1.9,CHIME.z,ironM,5));
 // hermit's window light
 {const g=glow(CAB.x+3.05,1.5,CAB.z-1.2,0xffa850,1.1,.7);g.userData.base=.7;window.__cabL=g;}
 // graffiti in the houses
 const GR=['IT HEARS YOU','DON’T ANSWER IT','HE BURIED HIM ALIVE','HOLD YOUR BREATH','IT IS BEHIND YOU'];VILL.forEach((v,i)=>{const t=tex(256,(x,s2)=>{x.clearRect(0,0,s2,s2);x.fillStyle='rgba(120,10,10,.85)';x.font='bold 30px Georgia';x.textAlign='center';x.save();x.translate(128,128);x.rotate(-.08);GR[i].split(' ').reduce((a,w,k,arr)=>{return a;},0);const words=GR[i];x.fillText(words.length>14?words.slice(0,words.indexOf(' ',8)):words,0,-6);if(words.length>14)x.fillText(words.slice(words.indexOf(' ',8)+1),0,30);x.restore();},0);
  const m=new T.Mesh(new T.PlaneGeometry(2.2,2.2),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:true}));const sd=v[2]==='s'?-1:1;m.position.set(v[0],1.6,v[1]+sd*2.6);if(sd<0)m.rotation.y=0;else m.rotation.y=Math.PI;if(v[2]==='e'){m.position.set(v[0]-3.1,1.6,v[1]);m.rotation.y=Math.PI/2;}scene.add(m);});
 // blood handprints on the mausoleum
 {const t=tex(128,(x,s2)=>{x.clearRect(0,0,s2,s2);x.fillStyle='rgba(90,6,6,.85)';for(let k=0;k<3;k++){const ox=20+k*36,oy=30+k*14;x.beginPath();x.ellipse(ox+12,oy+30,11,14,0,0,7);x.fill();for(let f=0;f<5;f++){x.beginPath();x.ellipse(ox+f*5.5,oy+8-(f===0?-8:0),2.6,9,f*.15-.3,0,7);x.fill();}}},0);const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.position.set(MAUS.x-6.02,1.5,MAUS.z+1.8);m.rotation.y=-Math.PI/2;scene.add(m);}
 // the firebomb in flight
 {const m=new T.Mesh(new T.CylinderGeometry(.03,.04,.22,8),new T.MeshStandardMaterial({color:0x5a3a10,emissive:0xff6010,emissiveIntensity:.6}));m.visible=false;scene.add(m);FBOMB.m=m;}
})();
// ---- readables ----
VILL.forEach((v,i)=>acts.push({x:v[0]-1,z:v[1]+.4,r:1.6,hold:0,label:()=>'Read the letter on the table',can:()=>true,done(){readNote(LETTERS[i][0],LETTERS[i][1]);lore('letters');say(LETTERS[i][1],{pitch:1,rate:.9,vol:.9});}}));
acts.push({x:CAB.x-1.6,z:CAB.z+1.2,r:1.4,hold:0,label:()=>'Read the hermit’s journal',can:()=>true,done(){readNote('THE HERMIT’S JOURNAL — W. PIKE','I was the night watchman in ’87. The night Elias went under the chapel, I heard him knocking from inside the ground for three days. Voss told me to go home. I did not go home. I built this cabin, and I have been listening to Elias crawl around out there ever since. He does not know me any more. He does not know anyone.');lore('hermit');}});
acts.push({x:MAUS.x+.5,z:MAUS.z+3.4,r:1.5,hold:0,label:()=>'Read the Voss family records',can:()=>true,done(){readNote('VOSS FAMILY RECORDS','1921 — Josiah Voss, caretaker. 1950 — Arthur Voss, caretaker. 1979 — Henry Voss, caretaker.\nIn the margin, in three different hands, the same note again and again: “Hollis vault — done.” “Ashby plot — done.” “Marrow — DONE.”\nThree generations of caretakers. Three generations of empty coffins.');lore('vault');}});
acts.push({x:LOCKB.x,z:LOCKB.z,r:1.4,hold:1.5,label:()=>TH.lockb?'The empty lockbox':'Drag the rusted lockbox out of the reeds',can:()=>!TH.lockb,done(){TH.lockb=1;readNote('A RUSTED LOCKBOX','Wedding rings. Gold teeth. A pocket watch engraved “For Hollis, 1902”. And a small silver locket with a photo of Elias inside — it says M.M.\nThis is what Voss was robbing from the dead. This is why Margaret had to disappear. She knew.');lore('lockbox');stones+=2;hud();}});
acts.push({x:SIG.x+1.6,z:SIG.z+1,r:1.4,hold:0,label:()=>'Read the freight ledger',can:()=>true,done(){readNote('MIDNIGHT FREIGHT — LEDGER 1987','Oct 3 — 1 sack, “machine parts”, H. Voss.\nOct 10 — 2 sacks, “machine parts”, H. Voss.\nOct 17 — 1 crate, very heavy, “do not open”, H. Voss.\nOct 18 — Last train. Line closed by order of the cemetery board. (Chairman: H. Voss.)');lore('freight');}});
// ---- train escape ----
acts.push({x:SIG.x+1.5,z:SIG.z-.6,r:1.5,hold:1.2,label:()=>TRN.stop?'The signal is set — wait on the platform':inv.ticket?'Pull the signal lever (the midnight train will stop for you)':'A signal lever. The train only stops for passengers with a ticket.',can:()=>inv.ticket&&!TRN.stop,done(){TRN.stop=true;SIG.g.userData.lv.rotation.z=-.4;try{sfx.clunk();nz({f:900,q:3,g:.3,dur:.3});}catch(e){}if(!TRN.on)TRN.cd=Math.min(TRN.cd,18);msg('CLUNK. The signal drops to STOP. Wait on the platform… and stay alive until it comes.',4);hear(SIG,30);}});
const BOARD={x:0,z:PLAT.z,r:3,hold:.8,label:()=>'Board the ghost train',can:()=>TRN.stopped,done(){win('train');}};acts.push(BOARD);
// ---- woods escape ----
acts.push({x:FENCE.x,z:FENCE.z,r:1.8,hold:5,label:()=>inv.cutters?'Cut through the back fence (slow and LOUD)':'The back fence. Rusty wire — you could cut it with the right tool.',can:()=>inv.cutters,done(){win('woods');}});
// ---- altar, trader ----
acts.push({x:ALTAR.x-.9,z:ALTAR.z,r:1.4,hold:1,label:()=>null,can:()=>false,done(){P.bless=true;ALT.forEach(a=>{a.c.visible=true;a.g.material.opacity=.9;});try{tone({f:523,g:.06,dur:2});tone({f:659,g:.05,dur:2,at:.2});tone({f:784,g:.04,dur:2.4,at:.4});}catch(e){}msg('The candles catch. You feel… protected. The next time it grabs you, the light will make it let go.',5);award('blessed');}});
function tradeOffer(){if(inv.gun&&inv.ammo<4)return {c:6,t:'2 shotgun shells',f:()=>{inv.ammo+=2;}};if(inv.oil<.5)return {c:3,t:'a tin of lamp oil',f:()=>{inv.oil=Math.min(1,inv.oil+.6);}};if(!inv.holy)return {c:5,t:'a flask of holy water',f:()=>{inv.holy++;}};if(inv.bottle<2)return {c:2,t:'a glass bottle',f:()=>{inv.bottle++;}};return {c:4,t:'a handful of stones and a bandage',f:()=>{stones+=4;inv.band++;}};}
acts.push({x:CAB.x+3.6,z:CAB.z+1.2,r:1.4,hold:.4,label:()=>null,can:()=>false,done(){const o=tradeOffer();inv.coins-=o.c;o.f();hud();try{sfx.creak();}catch(e){}
 const L=['Quiet. Quiet. Here, take it.','Silver. Good. He cannot hear silver.','Do not stay near my door. He follows the talking.','Walk soft, boy. Walk soft.'];const l=L[(R()*L.length)|0];hermitVoice(l);msg('A hand pushes '+o.t+' through the hatch. “'+l+'”',4);if(!TH.herm1){TH.herm1=1;lore('hermit');}}});
// ---- firebombs ----
function throwBomb(){return;if(mode!=='play'||P.down||P.hidden||FBOMB.on)return;if(inv.bottle<=0||inv.oil<.25){msg('A firebomb needs a bottle and some lamp oil.',1.8);return;}inv.bottle--;inv.oil-=.25;hud();FP.thr=.45;const d=new T.Vector3();camera.getWorldDirection(d);FBOMB.m.position.copy(camera.position).addScaledVector(d,.5);FBOMB.v.copy(d).multiplyScalar(15);FBOMB.v.y+=3.5;FBOMB.on=true;FBOMB.m.visible=true;sfx.whoosh();if(!TH.fb){TH.fb=1;msg('Lamp oil in a bottle, lit rag in the neck. It hates fire.',3);}}
function igniteAt(x,z){try{nz({f:6000,q:1,g:.6,dur:.3});nz({type:'lowpass',f:500,g:.6,dur:1.6,a:.05});}catch(e){}const f={x,z,t:12,gl:[]};for(let i=0;i<9;i++){const g=glow(x+rr(-1.1,1.1),rr(.2,1.1),z+rr(-1.1,1.1),0xff7020,rr(.6,1.3),.95);revs.push({g,t:12+rr(-1,1)});f.gl.push(g);}FIRES.push(f);hear({x,z},38);shakeT=.3;}
// ---- placement each game ----
function placeStory(){const sp=ZSP.concat(spots).sort(()=>Math.random()-.5);let k=0;const at=()=>{const p=sp[(k++)%sp.length];return [p[0]+rr(-1.5,1.5),p[1]+rr(-1.5,1.5)];};
 for(let i=0;i<5;i++){const p=at();addPick('tape',p[0],p[1]);}
 
 {const p=at();addPick('watch',p[0],p[1]);}
 let n=0,tr=0;while(n<25&&tr<900){tr++;const x=rr(-E+4,E-4),z=rr(-E+4,E-4);if(!clear(x,z,.6)||inDeep(x,z,.5))continue;n++;}
 addPick('cutters',VILL[0][0]+1.6,VILL[0][1]-1.2);addPick('ticket',MAUS.x+3.4,MAUS.z-3.6);VILL.forEach((v,i)=>addPick('photo',v[0]+rr(-1.6,1.6),v[1]+rr(-1.2,1.2)));}
// ---- per-frame ----
function updSmart(dt){if(mode!=='play')return;const mp=mon.position,pd=Math.hypot(mp.x-P.x,mp.z-P.z),smart=!TUT.on&&!D.practice&&!EZ1&&!UG.on;
 // (1) it guesses where you were heading when it loses you
 if(SMART.prev==='hunt'&&M.state==='search'&&smart&&night>=2){const vx=P.vx||0,vz=P.vz||0;M.center.x+=Math.max(-12,Math.min(12,vx*3));M.center.z+=Math.max(-12,Math.min(12,vz*3));M.target.copy(M.center);M.path=null;}
 SMART.prev=M.state;
 // (2) it checks hiding places while it searches
 SMART.inspCd-=dt;if(smart&&(night>=2||GH.on&&(P.hidden||BR.hide>1))&&M.state==='search'&&!M.insp&&SMART.inspCd<=0){let best=null,bd=14;for(const h of HIDES){if(h.off)continue;const d=Math.hypot(h.ex-M.center.x,h.ez-M.center.z);if(d<bd){bd=d;best=h;}}if(best){M.insp={h:best,t:0,w:GH.on&&Math.random()<.5?rr(6,13):0};SMART.inspCd=rr(8,14);M.timer=Math.max(M.timer,6);}}
 if(M.insp){if(M.state!=='search'){M.insp=null;}else{const h=M.insp.h;M.timer=Math.max(M.timer,1);M.target.set(h.ex,0,h.ez);if(Math.hypot(mp.x-h.ex,mp.z-h.ez)<1.5&&!wallBetween(mp.x,mp.z,h.ex,h.ez)){M.insp.t+=dt;if(GH.on){const w=Math.atan2(h.hx-mp.x,h.hz-mp.z)-mon.rotation.y;mon.rotation.y+=Math.atan2(Math.sin(w),Math.cos(w))*Math.min(1,dt*5);M.rearT=Math.max(M.rearT||0,.2);if(M.insp.t<dt*1.5){M.tall=TALLT;STD.on=0;}}else M.sniffT=Math.max(M.sniffT||0,.5);if(M.insp.t<dt*1.5){sfx.sniff();caption('sniffing at a hiding place');if(M.insp.q)smp('claw',.8,{dest:panner,rate:.5});else if(P.hidden===h)MT.say('knock',true);else if(R()<.35)MT.say('lost');}
   if(M.insp.wait>0){const I=M.insp;I.wait-=dt;I.t=Math.min(I.t,98);M.tall=Math.max(M.tall||0,1);if(I.t>=98||P.hidden!==h){M.insp=null;M.tall=.34;if(P.hidden===h){msg('It heard you.',2);caught();return;}hear(P,999);}else{pulse(I,dt,2.3,()=>{const k=Math.random();smp(k<.6?'claw':'breath',k<.6?.8:.9,{dest:panner,rate:k<.6?.42:.55});caption(k<.6?'one claw, slowly, down the door':'breathing, on the other side of the door');});if(I.wait<=0){M.insp=null;M.tall=.34;SMART.inspCd=rr(16,26);if(Math.random()<.45){smp('slam',1.5,{fix:1,rate:.75});smp('thud',1.4,{fix:1,rate:.7});shakeT=Math.max(shakeT,.9);stat('scares',1);caption('IT HITS THE DOOR');}}}}else if(M.insp.t>(GH.on?4.6:2.2)){const me=P.hidden===h;M.insp0=M.insp.w||0;M.insp=null;if(GH.on)M.tall=Math.min(M.tall||0,.34);SMART.inspCd=rr(14,22);if(me){if(P.hb&&M.insp0>0){M.insp={h,t:4.7,w:0,wait:M.insp0};M.tall=TALLT-2.05;}else if(P.hb){msg('It listens… and moves on. (Holding your breath saved you.)',3.5);}else{msg('It found you. It checked your hiding place.',2);caught();return;}}else if(GH.on&&!P.hidden){const D2=hsPan(h.hx,1.2,h.hz);smp('dopen',1.2,{dest:D2,rate:1.3});smp('slam',1,{dest:D2,at:.12});caption('it tears a wardrobe open, looking for you');}}}}}
 // (3) it remembers your traps
 if(M.trapWise&&!monDead&&M.stun<=0)for(const t of traps){if(t.on&&t.arm<=0&&Math.hypot(mp.x-t.x,mp.z-t.z)<2.2){t.on=false;t.m.visible=false;try{sfx.crash();}catch(e){}if(!SMART.trapMsg){SMART.trapMsg=true;msg('It remembers the trap. It knocked it aside without stepping in it.',3.5);}}}
 // (4) close up, it can hear your heart pounding
 SMART.hbCd-=dt;if(smart&&night>=2&&!P.hidden&&!P.hb&&pd<2.6&&P.stam<.45&&M.state!=='hunt'&&M.state!=='creep'&&SMART.hbCd<=0&&!monDead){SMART.hbCd=12;try{for(let i=0;i<4;i++)tone({f:52,g:.35,dur:.12,at:i*.4});}catch(e){}hear(P,999);if(!SMART.heartMsg){SMART.heartMsg=true;msg('It heard your HEART. When it is this close, hold your breath (Space).',4);}}
 // fires: it will not cross them
 for(let i=FIRES.length-1;i>=0;i--){const f=FIRES[i];f.t-=dt;if(f.t<=0){FIRES.splice(i,1);continue;}const d=Math.hypot(mp.x-f.x,mp.z-f.z);if(!monDead&&d<2.8){const k=(2.9-d)/(d||1);mp.x+=(mp.x-f.x)*k;mp.z+=(mp.z-f.z)*k;if(!f.hit){f.hit=1;M.stun=Math.max(M.stun||0,2.2);try{sfx.screech();}catch(e){}caption('it shrieks at the fire');}}}
 if(FBOMB.on){FBOMB.v.y-=20*dt;FBOMB.m.position.addScaledVector(FBOMB.v,dt);FBOMB.m.rotation.x+=dt*10;const bp=FBOMB.m.position;if(bp.y<=.1||(bp.y<2&&blocked(bp.x,bp.z,0))){FBOMB.on=false;FBOMB.m.visible=false;igniteAt(bp.x,bp.z);}}
 // collar → the ghost dog stays with you
 if(inv.collar&&!DOG.forever&&DOG.on&&Math.hypot(DOG.x-P.x,DOG.z-P.z)<3){DOG.forever=true;inv.collar=false;hud();msg('You buckle the old collar around the ghost dog’s neck. It wags. It is YOUR dog now — it will warn you when IT comes.',5);award('goodboy');}
 if(DOG.forever&&!CAT.on){if(!DOG.on){DOG.on=true;DOG.g.visible=true;DOG.x=P.x+2;DOG.z=P.z+2;}DOG.t=60;}
 // pocket watch ticks faster when it is near
 if(inv.watch&&!monDead){const r=pd<15?.18:pd<30?.4:pd<50?.8:1.6;pulse(ST2.music.w||(ST2.music.w={}),dt,r,()=>{try{nz({f:5200,q:6,g:pd<15?.06:.03,dur:.02});}catch(e){}});}
 // train: stopping for you
 if(TRN.on&&TRN.stop){BOARD.x=TRN.x-TRN.dir*12;BOARD.z=PLAT.z;}
 // lightning face, chase music, witching hour, procession, lake, stars, fake steps, Voss on the speakers, the car, chimes
 if(ST2.faceT>0){ST2.faceT-=dt;FACE.material.opacity=ST2.faceT>0?.95:0;}
 if(M.state==='hunt'&&!monDead&&!GH.on){const mus=ST2.music,k=Math.max(.2,1-pd/40);pulse(mus.h||(mus.h={}),dt,.48,()=>{try{tone({type:'sawtooth',f:55,g:.06*k,dur:.4});tone({type:'sawtooth',f:58.3,g:.05*k,dur:.4});nz({type:'lowpass',f:160,g:.1*k,dur:.15});}catch(e){}});pulse(mus.t||(mus.t={}),dt,.12,()=>{try{tone({f:rr(880,940),g:.012*k,dur:.1});}catch(e){}});}
 {const mins=1422+elapsed*.45;if(!ST2.witch&&!ST2.witchDone&&mins>=1620&&!TUT.on){ST2.witch=true;narrate('It is three o’clock. The witching hour.');try{scene.fog.density*=1.4;}catch(e){}for(let i=0;i<13;i++)try{tone({f:180,f2:178,g:.08,dur:2.4,at:i*1.4});}catch(e){}msg('3:00 AM — THE WITCHING HOUR. It is faster now. The fog is thicker.',5);}
  if(ST2.witch&&mins>=1656){ST2.witch=false;ST2.witchDone=true;try{scene.fog.density/=1.4;}catch(e){}}}
 if(!ST2.procDone&&night>=2&&elapsed>200&&R()<dt*.004&&!CAT.on){ST2.procDone=true;ST2.proc={t:0};PROC.forEach((g,i)=>{g.visible=true;g.position.set(-55-i*2.4,0,-84);g.rotation.y=Math.PI/2;});}
 if(ST2.proc){ST2.proc.t+=dt;PROC.forEach(g=>{g.position.x+=dt*1.1;});pulse(ST2.proc,dt,3,()=>{const d=makePan(PROC[2].position.x,1.5,-84);try{for(let i=0;i<3;i++)vox({f:[98,110,123][i],f2:[96,108,121][i],dur:2.6,g:.05,fm:[600,1100],q:5,br:.3,dest:d||master});}catch(e){}});
  const near=PROC.some(g=>Math.hypot(g.position.x-P.x,g.position.z-P.z)<9);if(near||ST2.proc.t>100){PROC.forEach(g=>{g.visible=false;});if(near)msg('…there was nobody there.',2.5);ST2.proc=null;}else if(!TH.proc&&PROC.some(g=>Math.hypot(g.position.x-P.x,g.position.z-P.z)<40)){TH.proc=1;msg('Lanterns, in a line, moving through the north rows. A funeral. At this hour?',4);}}
 if(!ST2.lakeDone&&Math.hypot(P.x-LK.x,P.z-LK.z)<LK.ir+.5){ST2.lakeT+=dt;if(ST2.lakeT>9){ST2.lakeDone=true;const a=R()*6.28;LAKEM.position.set(LK.x+Math.cos(a)*(LK.ir+5),-.6,LK.z+Math.sin(a)*(LK.ir+5));LAKEM.visible=true;LAKEM.userData.t=0;try{for(let i=0;i<10;i++)nz({type:'lowpass',f:rr(300,700),g:.12,dur:.12,at:i*.12});}catch(e){}}}
 if(LAKEM.visible){LAKEM.userData.t+=dt;const t=LAKEM.userData.t;LAKEM.position.y=t<1.5?-.6+t*.45:t<3.5?.05:.05-(t-3.5)*.4;LAKEM.rotation.z+=dt*.4;if(t>1.6&&!TH.lakem){TH.lakem=1;msg('Something pale and enormous rolled over in the water. Then it sank.',4);}if(t>5)LAKEM.visible=false;}
 if(WX==='clear'){ST2.starT-=dt;if(ST2.starT<=0){ST2.starT=rr(25,60);const a=R()*6.28;STAR.position.set(P.x+Math.cos(a)*140,rr(55,80),P.z+Math.sin(a)*140);STAR.userData.v.set(rr(-60,60),-rr(10,20),rr(-60,60));STAR.userData.t=.8;}}
 if(STAR.userData.t>0){STAR.userData.t-=dt;STAR.position.addScaledVector(STAR.userData.v,dt);STAR.material.opacity=Math.max(0,STAR.userData.t);}
 if(pd>40&&M.state!=='creep'){ST2.fakeT-=dt;if(ST2.fakeT<=0){ST2.fakeT=rr(70,140);const d=makePan(P.x+Math.sin(P.yaw)*3,0,P.z+Math.cos(P.yaw)*3);try{for(let i=0;i<3;i++)nz({type:'lowpass',f:420,g:.07,dur:.12,at:.3+i*.55,dest:d||master});}catch(e){}}}
 if(night>=2&&ST2.paDone<night){ST2.paT-=dt;if(ST2.paT<=0){ST2.paDone=night;ST2.paT=rr(200,320);const L=['Watchman. You are making a great deal of noise.','I can hear you from my office, and so can he.','Do you know why I hire watchmen? Because he gets hungry.','Stop running. It only makes him faster.'];vossVoice(L[(R()*L.length)|0]);msg('The old loudspeakers crackle. Voss is talking.',3);}}
 {const cd=Math.hypot(mp.x-CAR.x,mp.z-CAR.z),near=!monDead&&cd<12;if(near!==ST2.carOn){ST2.carOn=near;CARL.forEach(l=>l.material.opacity=near?.9:0);}
  if(false&&(K.ShiftLeft||K.ShiftRight)&&(FP.spd||0)>.7){TH.carA=1;const d=makePan(CAR.x,1,CAR.z);try{for(let i=0;i<16;i++){tone({type:'square',f:i%2?660:880,g:.12,dur:.3,at:i*.32,dest:d||master});}}catch(e){}hear(CAR,60);msg('You bumped the car — the ALARM is going off!',3);}}
 if(!monDead&&Math.hypot(mp.x-CHIME.x,mp.z-CHIME.z)<12){ST2.chimeT-=dt;if(ST2.chimeT<=0){ST2.chimeT=1.5;const d=makePan(CHIME.x,1.9,CHIME.z);try{for(let i=0;i<4;i++)tone({f:[1047,1175,1319,1568][(R()*4)|0],g:.04,dur:1.2,at:i*.15,dest:d||master});}catch(e){}caption('wind chimes — but there is no wind');}}
 if(P.hidden&&P.hidden.name&&P.hidden.name.indexOf('hermit')>=0&&!TH.bedS){TH.bedS=1;if(inv.gun){inv.ammo+=1;msg('Under the bed, your hand finds a single shotgun shell.',3);}else{stones+=5;inv.oil=Math.min(1,inv.oil+.3);msg('Under the bed: a sack of stones and a little lamp oil.',3);}hud();}
 if(window.__cabL){window.__cabL.material.opacity=.7*(.8+Math.sin(elapsed*7)*.1+Math.sin(elapsed*13)*.1);}}
// ---- compass ----
let CMP=null;function updCompass(){return;if(!CMP){CMP=document.createElement('div');CMP.id='cmp';CMP.style.cssText='position:fixed;top:34px;left:50%;transform:translateX(-50%);width:420px;height:26px;overflow:hidden;pointer-events:none;z-index:5;font:bold 13px Georgia;color:#cdbfa0;text-shadow:0 0 4px #000;-webkit-mask-image:linear-gradient(90deg,transparent,#000 25%,#000 75%,transparent);mask-image:linear-gradient(90deg,transparent,#000 25%,#000 75%,transparent)';document.body.appendChild(CMP);}
 const vis=mode==='play'&&!document.body.classList.contains('nohud')&&!document.body.classList.contains('cine');CMP.style.display=vis?'block':'none';if(!vis)return;
 const W=420,fov=Math.PI*1.1,pos=a=>{let r=a-P.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));return W/2-r/fov*W;};const bear=(x,z)=>Math.atan2(-(x-P.x),-(z-P.z));let h='';
 [['N',0],['NE',-Math.PI/4],['E',-Math.PI/2],['SE',-3*Math.PI/4],['S',Math.PI],['SW',3*Math.PI/4],['W',Math.PI/2],['NW',Math.PI/4]].forEach(d=>{const x=pos(d[1]);if(x>-20&&x<W+20)h+='<span style="position:absolute;top:4px;left:'+(x-8)+'px;'+(d[0].length>1?'font-size:10px;opacity:.6':'')+'">'+d[0]+'</span>';});
 let g=null;if(inv.map){const og=GEN.find(q=>!q.on);if(gens<3&&og)g=[og.x,og.z,'⚡'];else if(gens>=3)g=[0,-H,'⛩'];}if(g){const x=pos(bear(g[0],g[1]));if(x>-10&&x<W+10)h+='<span style="position:absolute;top:2px;left:'+(x-7)+'px;color:#f0d070;font-size:15px">'+g[2]+'</span>';}
 h+='<span style="position:absolute;top:18px;left:'+(W/2-1)+'px;width:2px;height:7px;background:#cdbfa0"></span>';CMP.innerHTML=h;}

// ===================== 50 MORE =====================
const Q4={echoCd:rr(70,110),echo:null,stunPrev:0,stunN:0,napCd:rr(60,120),guardCd:30,wolfT:1e12,organDone:false,bloodDone:false,kidsDone:false,phoneDone:false,phoneT:0,gramT:0,gramDone:false,mirrorDone:false,spiderCd:rr(60,120),ping:null,wishCd:0,fishCd:0,ghostW:null,ghostDone:false,deadTip:false,turn:0,lastSt:'',radioCd:0,lx:null,lz:null,bikeT:0,napSneak:false};
const PHOTOS=[['PHOTOGRAPH — 1986','Elias and Margaret on their wedding day, outside the chapel. Behind them, half out of the frame, Henry Voss is staring at Margaret’s necklace.'],['PHOTOGRAPH — SUMMER','A family picnic in the Paupers’ Field. Somebody has scratched out every face except one: a smiling man with a shovel. On the back: “MR. VOSS — OUR FRIEND”.'],['PHOTOGRAPH — THE ROW','Gravedigger’s Row, full of people. Washing lines, a dog, a bicycle. Every house in this photo is empty now.'],['PHOTOGRAPH — NIGHT','Too dark to see much. A flash went off in the corn. In the middle of the picture, very small, something pale is standing up on two legs.'],['PHOTOGRAPH — 1987','The chapel floor, torn up. A fresh square of concrete. Written in pen across the bottom: “HE WAS STILL KNOCKING.”']];
const DEATHTIPS=['When it screams, FREEZE — it is listening for movement.','If it whispers behind you, do NOT look. Keep walking.','Hold your breath (Space) when it sniffs at your hiding place.','Throw a bottle (G) far away to pull it off you.','The corn hides you if you crouch (C).','Press H to ask the dead which way to go.','It gets faster every night. Use the early nights well.','The pocket watch ticks faster when it is close.'];
let BIKE=null,BIKEFP=null,MOTHS=null,SWING=null,ROCK=null,MIRROR=null,SPIDER=null,GLIGHTS=[],GRAMP={x:0,z:0},EGRAVE={x:-118,z:112};
(function(){
 // bicycle in the Row
 {const g=new T.Group(),fm=new T.MeshStandardMaterial({color:0x5a1a14,metalness:.5,roughness:.5});[-.55,.55].forEach(z=>{const w=new T.Mesh(new T.TorusGeometry(.33,.025,6,20),blackM);w.position.set(0,.34,z);w.rotation.y=Math.PI/2;g.add(w);});g.add(limb(V(0,.34,-.55),V(0,.75,.05),.02,.02,fm,5));g.add(limb(V(0,.75,.05),V(0,.34,.55),.02,.02,fm,5));g.add(limb(V(0,.75,.05),V(0,.9,-.35),.02,.02,fm,5));g.add(bx(.5,.03,.03,0,1.05,.5,ironM));g.add(limb(V(0,.34,.55),V(0,1.05,.5),.02,.02,fm,5));g.add(bx(.1,.04,.22,0,.92,-.38,blackM));g.rotation.z=.25;g.position.set(-80,0,-92);scene.add(g);BIKE={g,x:-80,z:-92};
  BIKEFP=new T.Group();BIKEFP.add(bx(.6,.03,.03,0,0,0,ironM));[-1,1].forEach(sd=>BIKEFP.add(bx(.06,.05,.05,sd*.3,0,0,blackM)));BIKEFP.add(limb(V(0,0,0),V(0,-.5,-.25),.02,.02,fm,5));BIKEFP.position.set(0,-.42,-.55);BIKEFP.visible=false;camera.add(BIKEFP);}
 // moths around the lamps
 {const n=40,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));MOTHS=new T.Points(g,new T.PointsMaterial({size:.022,map:mistT,color:0xb8a888,transparent:true,opacity:.6,depthWrite:false}));MOTHS.frustumCulled=false;scene.add(MOTHS);MOTHS.userData.ph=Array.from({length:n},()=>[R()*6.28,rr(.3,1),rr(.8,2.4),rr(-.4,.5)]);}
 // swing set in the Row (swinging on its own) + rocking chair on the hermit's porch
 {const x=-90,z=-66;[[-1.1,0],[1.1,0]].forEach(q=>{scene.add(limb(V(x+q[0],0,z-.9),V(x+q[0],2.4,z),.05,.05,ironM,5));scene.add(limb(V(x+q[0],0,z+.9),V(x+q[0],2.4,z),.05,.05,ironM,5));});scene.add(limb(V(x-1.15,2.4,z),V(x+1.15,2.4,z),.05,.05,ironM,5));
  SWING=new T.Group();SWING.position.set(x,2.4,z);[-.25,.25].forEach(o=>SWING.add(limb(V(o,0,0),V(o,-1.8,0),.008,.008,ironM,3)));SWING.add(bx(.6,.05,.25,0,-1.8,0,woodM));scene.add(SWING);}
 {ROCK=new T.Group();ROCK.position.set(CAB.x+4.2,0,CAB.z-1.6);ROCK.add(bx(.55,.06,.5,0,.45,0,woodM));ROCK.add(bx(.55,.7,.06,0,.82,-.24,woodM));[-1,1].forEach(sd=>{const r=new T.Mesh(new T.TorusGeometry(.4,.02,4,12,1.6),woodM);r.rotation.set(0,Math.PI/2,Math.PI*1.25);r.position.set(sd*.25,.38,0);ROCK.add(r);});ROCK.rotation.y=-Math.PI/2;}
 // mirror in the last house
 {const v=VILL[4];MIRROR=new T.Mesh(new T.PlaneGeometry(.9,1.4),new T.MeshStandardMaterial({color:0x8a9098,metalness:1,roughness:.08}));MIRROR.position.set(v[0]-3.1,1.5,v[1]-1.4);MIRROR.rotation.y=Math.PI/2;scene.add(MIRROR);scene.add(bx(.06,1.55,1.05,v[0]-3.14,1.5,v[1]-1.4,woodM));}
 // ghost lights in the empty windows
 VILL.forEach(v=>{const g=glow(v[0]+rr(-1.5,1.5),1.6,v[1]+(v[2]==='s'?2.9:-2.9),0xffc070,1,0);GLIGHTS.push({g,on:false,cd:rr(5,20)});});
 // gramophone in house 3
 {const v=VILL[2];GRAMP={x:v[0]+1.6,z:v[1]+1.2};scene.add(bx(.45,.25,.45,GRAMP.x,.95,GRAMP.z,woodM));scene.add(bx(.8,.8,.6,GRAMP.x,.4,GRAMP.z,woodM));const h=new T.Mesh(new T.ConeGeometry(.28,.5,12,1,true),new T.MeshStandardMaterial({color:0xb08840,metalness:.8,roughness:.3,side:T.DoubleSide}));h.position.set(GRAMP.x,1.4,GRAMP.z-.15);h.rotation.x=-.9;scene.add(h);}
 // Elias's unmarked grave in the woods
 {const m=new T.Mesh(new T.SphereGeometry(1,10,5,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({map:TG.map,color:0x2a2018,roughness:1}));m.scale.set(.6,.15,1.1);m.position.set(EGRAVE.x,0,EGRAVE.z);scene.add(m);const st=limb(V(EGRAVE.x,0,EGRAVE.z-1.2),V(EGRAVE.x+.05,.8,EGRAVE.z-1.2),.025,.02,woodM,4);scene.add(st);}
 // spider for the screen
 {const cv=document.createElement('canvas');cv.width=cv.height=96;const x=cv.getContext('2d');x.strokeStyle='#111';x.lineWidth=2.5;for(let i=0;i<4;i++){[-1,1].forEach(sd=>{x.beginPath();x.moveTo(48,48);x.quadraticCurveTo(48+sd*22,30+i*12,48+sd*40,18+i*20);x.stroke();});}x.fillStyle='#0a0a0a';x.beginPath();x.ellipse(48,52,11,15,0,0,7);x.fill();x.beginPath();x.arc(48,34,8,0,7);x.fill();
  SPIDER=document.createElement('div');SPIDER.style.cssText='position:fixed;width:70px;height:70px;pointer-events:none;z-index:7;display:none;background-size:contain';try{SPIDER.style.backgroundImage='url('+cv.toDataURL()+')';}catch(e){}document.body.appendChild(SPIDER);}
})();
// ---- acts ----
const BIKEACT={x:BIKE.x+.8,z:BIKE.z,r:1.6,hold:.5,label:()=>P.bike?null:'Ride the old bicycle (FAST, but it rattles loudly — C to get off)',can:()=>!P.bike&&BIKE.g.visible,done(){P.bike=true;BIKE.g.visible=false;BIKEFP.visible=true;msg('You climb on. It is fast — and it rattles like a bag of bones. Press C to get off.',4);award('biker');}};BIKE.g.visible=false;
acts.push({x:LK.x-LK.r+1.8,z:LK.z-.7,r:1.4,hold:4,label:()=>null,can:()=>false,done(){Q4.fishCd=60;hear(P,15);try{nz({type:'lowpass',f:600,g:.4,dur:.5});}catch(e){}const r=R();
 if(r<.2){inv.coins+=3;msg('You reel in a rotten purse: 3 silver coins!',3);}else if(r<.4){inv.bottle++;msg('An old bottle. Press G to throw it — a big crash far away.',3);}else if(r<.55){inv.holy++;msg('A sealed flask… holy water!',3);}else if(r<.75){msg('A boot. Just a boot. There is still a foot in it.',3);}else if(r<.9){stones+=3;msg('Stones. Somebody weighted something down out here.',3);}else{msg('A SKULL comes up on the hook — and the jaw is still moving.',3);try{sfx.behind();}catch(e){}shakeT=.5;}hud();award('fisher');}});
acts.push({x:WELL.x+1.15,z:WELL.z+1.2,r:1.4,hold:.3,label:()=>null,can:()=>false,done(){inv.coins--;Q4.wishCd=45;hud();try{tone({f:1800,g:.04,dur:.2});tone({f:1200,g:.03,dur:1.5,at:1.2});}catch(e){}award('wish');
 setTimeout(()=>{const r=R();if(r<.35){TOWER.rev=Math.max(TOWER.rev,20);msg('Far below, the coin lands — and you KNOW where it is. (It is on your map for 20 seconds.)',4);}else if(r<.6){inv.oil=1;hud();msg('A warm breath comes up the well. Your lantern burns brighter. (Oil full!)',3.5);}else if(r<.8){P.stam=1;P.limp=0;msg('You feel lighter. Your legs stop aching.',3);}else{hear(WELL,40);msg('The well SCREAMS back at you. Everything in the graveyard heard that.',3.5);try{sfx.screech();}catch(e){}}},1400);}});
acts.push({x:EGRAVE.x+.9,z:EGRAVE.z,r:1.6,hold:1.5,label:()=>TH.egr?'Elias Marrow rests a little easier':inv.tapes>=3?'Kneel at the unmarked grave and say his name':'An unmarked grave. Someone scratched “E.M.” into a stick.',can:()=>inv.tapes>=3&&!TH.egr,done(){TH.egr=1;M.calm=60;lore('egrave');eliasVoice('Elias. My name… was Elias.');msg('You say his name out loud. Somewhere in the dark, the dragging fingers stop — for a whole minute it does not hunt you.',5);award('elias');}});
acts.push({x:VILL[4][0]+1.6,z:VILL[4][1]+1.5,r:1.4,hold:0,label:()=>'Read the note on Voss’s old desk',can:()=>true,done(){readNote('A NOTE ON VOSS’S DESK','Advert for the paper: NIGHT WATCHMAN WANTED. One night only. $400 cash.\nMemo to self: young ones. Nobody comes looking for young ones.\nHe has to eat, and as long as he is eating, he is not digging his way to MY house.');lore('desk');if(!inv.vkey){inv.vkey=true;hud();setTimeout(()=>msg('Taped under the desk: a heavy iron key with a skull on it. \u201cVOSS — VAULT.\u201d There must be a hatch in the mausoleum.',5),600);}}});
acts.push({x:GRAMP.x-.8,z:GRAMP.z,r:1.4,hold:0,label:()=>Q4.gramT>0?'Lift the needle off the record':'An old gramophone',can:()=>Q4.gramT>0,done(){Q4.gramT=0;try{nz({f:3000,q:2,g:.3,dur:.2});}catch(e){}msg('The record scratches to a stop. Silence.',2);}});
// ---- small helpers ----
function quickTurn(){if(mode!=='play'||P.hidden)return;Q4.turn=.25;}
function askRadio(){return;if(mode!=='play')return;if(Q4.radioCd>0){msg('The radio is just static. Try again in a moment.',1.5);return;}Q4.radioCd=20;hear(P,8);try{nz({f:2400,q:.6,g:.15,dur:.6});}catch(e){}
 let h;if(!inv.map)h='Watchman. Find the map first. It is lying on the path near where you woke up.';else if(gens<3){const g=GEN.find(q=>!q.on);h='The gate needs three generators. Check your map (M) for the next one.'+(g&&Math.hypot(g.x-LK.x,g.z-LK.z)<10?' That one is on the island. Use the boat at the dock.':'');}else h='The power is on. Get to the front gate, north. Or find another way out — the train, the woods, the truck, the tunnel.';
 if(M.state==='hunt')h='It is chasing you RIGHT NOW. Stop running and hide, or throw something.';else if(M.state==='creep')h='…Watchman, it went quiet. That is when it is closest. Do not look back.';
 say(h,{pitch:.8,rate:.9,vol:.9,pref:['Daniel','Google UK English Male','Male']});msg('📻 OLD TOM: '+h,6);}
// ---- per frame ----
function updQ4dead(){if(mode==='dead'&&!Q4.deadTip){Q4.deadTip=true;setTimeout(()=>{const d=$('deadsub');if(d)d.textContent+='  TIP: '+DEATHTIPS[(R()*DEATHTIPS.length)|0];},2200);}if(mode!=='dead')Q4.deadTip=false;}
function updQ4(dt){if(mode!=='play')return;const mp=mon.position,pd=Math.hypot(mp.x-P.x,mp.z-P.z),smart=!TUT.on&&!D.practice&&!monDead&&!EZ1&&!UG.on;
 Q4.radioCd-=dt;Q4.fishCd-=dt;Q4.wishCd-=dt;
 // quick turn
 if(Q4.turn>0){const st=Math.min(Q4.turn,dt);P.yaw+=Math.PI*st/.25;Q4.turn-=st;}
 // binoculars
 if(false){camera.fov+=(20-camera.fov)*Math.min(1,dt*8);camera.updateProjectionMatrix();Q4.binoc=true;}else if(Q4.binoc){Q4.binoc=false;}
 // echo scream — freeze or it finds you
 Q4.echoCd-=dt;if(smart&&!Q4.echo&&Q4.echoCd<=0&&(M.state==='wander'||M.state==='search')&&pd<38&&!P.hidden&&night>=1){Q4.echoCd=rr(80,140);Q4.echo={t:0};try{sfx.screech();const d=distN||master;vox({f:520,f2:300,dur:1.4,g:.25,a:.02,fm:[900,2000],q:3,dest:d});}catch(e){}if(!TH.echo1){TH.echo1=1;tip('It is listening. Stand still, or it will hear you.',4);}}
 if(Q4.echo){Q4.echo.t+=dt;if(Q4.echo.t>(TH.echo3?.8:1.6)&&Q4.echo.t<2.9&&(FP.spd||0)>.35&&!P.hidden){Q4.echo=null;TH.echo3=1;noiseLvl=.8;hear(P,999);caption('it heard you move');}else if(Q4.echo&&Q4.echo.t>=2.9){Q4.echo=null;TH.echo3=1;if(!TH.echo2){TH.echo2=1;msg('You stayed still. It did not find you.',2.5);}award('echo');}}
 // rage after being hurt three times
 if((M.stun||0)>0&&Q4.stunPrev<=0)Q4.stunN++;Q4.stunPrev=M.stun||0;if(Q4.stunN>=3&&!(M.rage>0)&&!monDead){Q4.stunN=0;M.rage=60;try{sfx.screech();setTimeout(()=>{try{sfx.screech();}catch(e){}},500);}catch(e){}EYES.forEach(e=>e.material.color.setHex(0xff2010));msg('You hurt it too many times. It is ENRAGED — faster, and its eyes have gone red.',4);}
 if(M.rage>0){M.rage-=dt;EYES.forEach(e=>{e.material.opacity=Math.max(e.material.opacity,.8);});if(M.rage<=0)EYES.forEach(e=>e.material.color.setHex(0xfff2c8));}
 // naps (early nights)
 Q4.napCd-=dt;if(smart&&night<=2&&!(M.nap>0)&&Q4.napCd<=0&&M.state==='wander'&&pd>14){Q4.napCd=rr(150,240);M.nap=rr(20,30);Q4.napSneak=false;}
 if(M.nap>0){if(M.state!=='wander'){M.nap=0;M.rage=Math.max(M.rage||0,15);EYES.forEach(e=>e.material.color.setHex(0xff2010));msg('You WOKE IT UP. It is furious.',3);}else{M.nap-=dt;M.target.set(mp.x,0,mp.z);M.voice=99;pulse(Q4,dt,3.2,()=>{try{nz({type:'lowpass',f:200,f2:120,g:.12,dur:1.6,a:.6,dest:panner});}catch(e){}caption('slow, wet snoring');});if(pd<4&&!Q4.napSneak){Q4.napSneak=true;award('napper');}if(M.nap<=0)M.voice=2;if(!TH.nap&&pd<25){TH.nap=1;msg('It has curled up… it is ASLEEP. Sneak past. Do NOT wake it.',4);}}}
 // guards the generators you still need (night 3+)
 Q4.guardCd-=dt;if(smart&&night>=3&&Q4.guardCd<=0&&M.state==='wander'&&!(M.nap>0)){Q4.guardCd=rr(40,70);const g=GEN.find(q=>!q.on);if(g&&R()<.5){M.target.set(g.x+rr(-6,6),0,g.z+rr(-6,6));M.path=null;}}
 // map ping where it last hunted
 if(M.state==='hunt'&&Q4.lastSt!=='hunt')Q4.ping={x:M.target.x,z:M.target.z,t:8};Q4.lastSt=M.state;if(Q4.ping){Q4.ping.t-=dt;if(Q4.ping.t<=0)Q4.ping=null;}
 // bicycle
 if(P.bike){if(Q4.lx!==null&&!P.hidden){const dx=P.x-Q4.lx,dz=P.z-Q4.lz;P.x+=dx*.9;P.z+=dz*.9;resolve(P,.3);if(Math.hypot(dx,dz)>.01)pulse(Q4,dt,.35,()=>{try{nz({f:rr(2500,4500),q:3,g:.18,dur:.08});nz({f:1500,q:2,g:.1,dur:.05,at:.1});}catch(e){}hear(P,22);});}
  if(K.KeyC||P.hidden||P.down){P.bike=false;BIKEFP.visible=false;BIKE.g.position.set(P.x+.8,0,P.z);BIKE.x=P.x+.8;BIKE.z=P.z;BIKE.g.visible=true;BIKEACT.x=BIKE.x+.8;BIKEACT.z=BIKE.z;msg('You get off the bike.',1.5);}}
 Q4.lx=P.x;Q4.lz=P.z;
 // moths around the nearest lamp
 {const L=LPL&&LPL.intensity>.1?LPL.position:null,a=MOTHS.geometry.attributes.position.array;MOTHS.visible=!!L;if(L){MOTHS.userData.ph.forEach((q,i)=>{q[0]+=dt*q[2]*2;a[i*3]=L.x+Math.cos(q[0])*q[1];a[i*3+1]=L.y+q[3]+Math.sin(q[0]*1.7)*.15;a[i*3+2]=L.z+Math.sin(q[0])*q[1];});MOTHS.geometry.attributes.position.needsUpdate=true;}}
 // swing + rocking chair
 SWING.rotation.x=Math.sin(elapsed*1.6)*.45;ROCK.rotation.x=Math.sin(elapsed*1.3)*.12;
 if(Math.hypot(P.x-SWING.position.x,P.z-SWING.position.z)<18)pulse(Q4.sw||(Q4.sw={}),dt,1.96,()=>{const d=makePan(SWING.position.x,2.4,SWING.position.z);try{vox({f:520,f2:430,dur:.5,g:.05,fm:[1200,2400],q:9,br:.2,dest:d||master});}catch(e){}});
 if(Math.hypot(P.x-ROCK.position.x,P.z-ROCK.position.z)<14)pulse(Q4.rk||(Q4.rk={}),dt,2.4,()=>{const d=makePan(ROCK.position.x,.5,ROCK.position.z);try{nz({type:'lowpass',f:700,g:.08,dur:.35,dest:d||master});}catch(e){}});
 // ghost lights in the windows turn on and off when you look away
 {const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);GLIGHTS.forEach(l=>{l.cd-=dt;const dx=l.g.position.x-P.x,dz=l.g.position.z-P.z,d=Math.hypot(dx,dz),look=(dx*fx+dz*fz)/(d||1)>.5;if(l.cd<=0&&!look){l.cd=rr(6,18);l.on=!l.on;}l.g.material.opacity+=((l.on?.8:0)-l.g.material.opacity)*Math.min(1,dt*6);});}
 // organ plays itself at midnight; blood moon at 4 AM; children laughing in the field
 {const mins=1422+elapsed*.45;if(!Q4.organDone&&mins>=1440){Q4.organDone=true;ORG.t=7;if(Math.hypot(P.x-ORG.x,P.z-ORG.z)<60)msg('Midnight. The chapel organ is playing. Nobody is in the chapel.',4);}
  if(!Q4.bloodDone&&mins>=1680){Q4.bloodDone=true;try{moon.color.setHex(0xff7a6a);}catch(e){}msg('4:00 AM. The moon has turned the colour of blood.',4);}}
 if(!Q4.kidsDone&&night>=2&&ZCUR===3&&R()<dt*.05){Q4.kidsDone=true;const a=R()*6.28,d=makePan(P.x+Math.cos(a)*15,1,P.z+Math.sin(a)*15);try{for(let i=0;i<6;i++)vox({f:rr(500,700),f2:rr(700,900),dur:.18,g:.07,fm:[1500,3000],q:4,br:.5,at:i*.22+(i>2?.6:0),dest:d||master});}catch(e){}caption('children laughing');msg('Children laughing, somewhere in the crosses. There are no children here.',4);}
 // the phone in the Row
 if(!Q4.phoneDone&&Math.hypot(P.x-VILL[1][0],P.z-VILL[1][1])<20){Q4.phoneDone=true;Q4.phoneT=8;}
 if(Q4.phoneT>0){Q4.phoneT-=dt;pulse(Q4.ph||(Q4.ph={}),dt,2,()=>{const d=makePan(VILL[1][0],1,VILL[1][1]);try{for(let i=0;i<8;i++)tone({type:'square',f:i%2?440:480,g:.05,dur:.05,at:i*.06,dest:d||master});}catch(e){}hear({x:VILL[1][0],z:VILL[1][1]},14);});if(Q4.phoneT<=0&&Math.hypot(P.x-VILL[1][0],P.z-VILL[1][1])<6){eliasVoice('Get out of the house. It is under the floor.');msg('The phone stops ringing. Then a voice, right next to you, from nowhere: “Get out of the house.”',4);}}
 // gramophone starts on its own when you walk in
 if(false){Q4.gramDone=true;Q4.gramT=25;msg('The gramophone starts playing by itself. LOUD. Lift the needle or get out!',3.5);}
 if(Q4.gramT>0){Q4.gramT-=dt;pulse(Q4.gr||(Q4.gr={}),dt,.42,()=>{const n=[392,349,330,294,262,294,330,262][(elapsed*2.4|0)%8],d=makePan(GRAMP.x,1,GRAMP.z);try{tone({type:'triangle',f:n,g:.07,dur:.38,dest:d||master});nz({f:3000,q:.6,g:.02,dur:.4,dest:d||master});}catch(e){}hear(GRAMP,40);});}
 // mirror
 if(!Q4.mirrorDone){const dx=MIRROR.position.x-P.x,dz=MIRROR.position.z-P.z,d=Math.hypot(dx,dz),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if(d<3.2&&(dx*fx+dz*fz)/d>.9){Q4.mirrorDone=true;FACE.position.set(MIRROR.position.x+.08,1.55,MIRROR.position.z);FACE.scale.set(.75,.75,1);ST2.faceT=.3;setTimeout(()=>{FACE.scale.set(1.3,1.3,1);},400);try{sfx.behind();}catch(e){}shakeT=.4;setTimeout(()=>msg('In the mirror, for a moment, something was standing right behind you.',3.5),400);}}
 // spider indoors
 Q4.spiderCd-=dt;if(Q4.spiderCd<=0&&BLD.some(b=>P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1)){Q4.spiderCd=rr(90,180);const sx=R()<.5,y0=rr(10,70);SPIDER.style.display='block';SPIDER.style.left=(sx?-80:innerWidth+10)+'px';SPIDER.style.top=y0+'%';SPIDER.style.transform='rotate('+(sx?90:-90)+'deg)';SPIDER.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{SPIDER.style.transition='left 2.6s linear, top 2.6s linear';SPIDER.style.left=(sx?innerWidth+80:-90)+'px';SPIDER.style.top=(y0+rr(-15,15))+'%';}));setTimeout(()=>{SPIDER.style.display='none';},2800);}
 // wolves
 Q4.wolfT-=dt;if(Q4.wolfT<=0){Q4.wolfT=1e12;const d=farPan();try{vox({f:330,f2:520,dur:2.6,g:.06,a:.5,fm:[700,1200],q:5,br:.2,dest:d||master});vox({f:300,f2:470,dur:2.2,g:.04,a:.6,at:.8,fm:[700,1200],q:5,br:.2,dest:d||master});}catch(e){}caption('wolves howling, far away');}
 // the ghost watchman leads you to something you need
 if(!Q4.ghostDone&&elapsed>140&&!CAT.on){Q4.ghostDone=true;const want=picks.find(k=>!k.taken&&(k.type==='key'||k.type==='page'||k.type==='coin')&&Math.hypot(k.x-P.x,k.z-P.z)<70);if(want){const g=new T.Group(),gm=new T.MeshBasicMaterial({color:0xb8c8e0,transparent:true,opacity:.25,depthWrite:false});const b=new T.Mesh(new T.CylinderGeometry(.22,.3,1.6,8),gm);b.position.y=.9;g.add(b);const h=new T.Mesh(new T.SphereGeometry(.15,8,6),gm);h.position.y=1.85;g.add(h);g.add(glow(.3,1.1,.2,0xffc070,.6,.9));const a=R()*6.28;g.position.set(P.x+Math.cos(a)*14,0,P.z+Math.sin(a)*14);scene.add(g);Q4.ghostW={g,to:want,t:60};msg('A pale man with a lantern is standing in the rows, watching you. He beckons, and starts walking.',4.5);}}
 if(Q4.ghostW){const w=Q4.ghostW,gp=w.g.position,dx=w.to.x-gp.x,dz=w.to.z-gp.z,d=Math.hypot(dx,dz),pdw=Math.hypot(P.x-gp.x,P.z-gp.z);w.t-=dt;if(d>1&&pdw<14){gp.x+=dx/d*dt*1.6;gp.z+=dz/d*dt*1.6;w.g.rotation.y=Math.atan2(dx,dz);}if(d<=1.2||w.t<=0||w.to.taken){scene.remove(w.g);Q4.ghostW=null;if(d<=1.2)msg('The watchman points at the ground… and is gone.',3);}}}

// ===================== FIRST PLAY: the fake "simple" game =====================
(function(){const st=document.createElement('style');st.textContent=
 'body.firsttime #start>*:not(h1):not(#go){display:none!important}body.firsttime #go{font-size:26px;padding:14px 60px;letter-spacing:8px;margin-top:30px}'+
 '@keyframes gl1{0%{transform:translate(0,0);filter:none}20%{transform:translate(-6px,3px);filter:hue-rotate(90deg) saturate(3)}40%{transform:translate(5px,-4px);filter:invert(1)}60%{transform:translate(-3px,-2px) skewX(8deg);filter:hue-rotate(-60deg)}80%{transform:translate(7px,2px);filter:contrast(3)}100%{transform:translate(0,0);filter:none}}'+
 '.glitching{animation:gl1 .18s infinite steps(2)}.glitching h1,.glitching h2{text-shadow:-4px 0 #f00,4px 0 #0ff!important}'+
 '#whiteout{position:fixed;inset:0;background:#fff;z-index:200;display:none;opacity:0;flex-direction:column;align-items:center;justify-content:center;font-family:Creepster,Georgia,serif;color:#111;text-align:center}'+
 '#whiteout .l1{font-size:52px;letter-spacing:4px;opacity:0;transition:opacity 1.2s}#whiteout .l2{font:italic 26px Georgia;color:#7a0000;margin-top:18px;opacity:0;transition:opacity 1.2s}';
 (document.head||document.body).appendChild(st);
 if(FIRSTRUN){document.body.classList.add('firsttime');const g=$('go');if(g){g.dataset.full=g.textContent;g.textContent='START';}}})();
function easyFirst(){D=DIFF[0];inv.map=true;picks.forEach(k=>{if(k.type==='map'&&!k.taken){k.taken=true;k.o.visible=false;}});
 try{setGen(GEN[1],true);setGen(GEN[2],true);}catch(e){}GEN[1].on=true;GEN[2].on=true;gens=2;stones+=4;inv.oil=1;hud();
 setTimeout(()=>{if(mode==='play'&&EZ1)msg('Two generators are already running. Find the LAST one — check your map (M) — crank it, then run to the front gate.',8);},7000);}
// ===================== THE UNDERWAY — Voss's smuggling tunnels =====================
const UX=-H-70,UG={on:false,ride:null,pump:0,lx:null,lz:null,handT:0,handDone:false,seenT:0,seen:false,carX:UX-9};
const UGR={hall:[UX-6,UX+6,-32,-16],cor:[UX-1.5,UX+1.5,-16,14],cell:[UX+1.5,UX+8,3,10],gap:[UX-1,UX+1,14,20],shrine:[UX-6,UX+6,20,30],tun:[UX-190,UX-6,26,30]};
const inR=(r,x,z)=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3];
(function(){const wm=darkStoneM,T2=.4;
 const wall=(x0,x1,z0,z1,h)=>{const w=x1-x0,d=z1-z0;const m=wbx(w,h||3.4,d,(x0+x1)/2,(h||3.4)/2,(z0+z1)/2,wm,.05);scene.add(m);boxes.push({x0,x1,z0,z1});};
 // room with openings: op = {n:[a,b],s:[a,b],e:[a,b],w:[a,b]} (ranges along that wall)
 const room=(r,op,h)=>{const [x0,x1,z0,z1]=r;op=op||{};
  const hseg=(z,a,b,gap)=>{if(!gap){wall(a,b,z-T2/2,z+T2/2,h);return;}if(gap[0]>a)wall(a,gap[0],z-T2/2,z+T2/2,h);if(gap[1]<b)wall(gap[1],b,z-T2/2,z+T2/2,h);};
  const vseg=(x,a,b,gap)=>{if(!gap){wall(x-T2/2,x+T2/2,a,b,h);return;}if(gap[0]>a)wall(x-T2/2,x+T2/2,a,gap[0],h);if(gap[1]<b)wall(x-T2/2,x+T2/2,gap[1],b,h);};
  hseg(z0,x0,x1,op.s);hseg(z1,x0,x1,op.n);vseg(x0,z0,z1,op.w);vseg(x1,z0,z1,op.e);};
 room(UGR.hall,{n:[UX-1.5,UX+1.5]});
 room(UGR.cor,{s:[UX-1.5,UX+1.5],n:[UX-1,UX+1],e:[5,8]});
 room(UGR.cell,{w:[5,8]});
 room(UGR.gap,{s:[UX-1,UX+1],n:[UX-1,UX+1]},1.4);
 room(UGR.shrine,{s:[UX-1,UX+1],w:[26,30]});
 room(UGR.tun,{e:[26,30]},4);
 // floor + ceiling
 const fm=new T.MeshStandardMaterial({map:TG.map,color:0x3a3530,roughness:1});const fl=new T.Mesh(new T.PlaneGeometry(220,80),fm);fl.rotation.x=-Math.PI/2;fl.position.set(UX-90,.005,0);scene.add(fl);
 const cm=new T.MeshStandardMaterial({color:0x14110e,roughness:1,side:T.DoubleSide});const ce=new T.Mesh(new T.PlaneGeometry(220,80),cm);ce.rotation.x=Math.PI/2;ce.position.set(UX-90,3.4,0);scene.add(ce);
 scene.add(bx(2.2,.2,6,UX,1.4,17,darkStoneM));
 const ce2=new T.Mesh(new T.PlaneGeometry(190,4.4),cm);ce2.rotation.x=Math.PI/2;ce2.position.set(UX-98,4,28);scene.add(ce2);
 // stairs back up
 for(let i=0;i<8;i++)scene.add(bx(3,.25,.5,UX,i*.4+.12,-31.6+i*.0,darkStoneM));
 // smuggler's hall: crates of stolen grave goods, a table, lanterns
 for(let i=0;i<9;i++){const c=bx(rr(.8,1.3),rr(.6,1),rr(.8,1.2),UX+rr(-5,-2.5)*(i%2?1:-1)*(i%2?-1:1),.4,-30+i*1.5,woodM);scene.add(c);}
 scene.add(bx(2.4,.1,1.2,UX+3,.85,-22,woodM));[[-1,-.5],[1,-.5],[-1,.5],[1,.5]].forEach(q=>scene.add(cyl(.05,.05,.85,UX+3+q[0],.42,-22+q[1],woodM,5)));boxes.push({x0:UX+1.8,x1:UX+4.2,z0:-22.6,z1:-21.4});
 [[UX-5.6,-24],[UX+5.6,-20],[UX,-17],[UX+5,2.6],[UX-5.6,25],[UX+5.6,25]].forEach(q=>{const g=glow(q[0],2.2,q[1],0xffa040,1.4,.85);g.userData.ug=1;});
 // the flooded passage
 const wtr=new T.Mesh(new T.PlaneGeometry(3,13),new T.MeshStandardMaterial({color:0x080c10,metalness:.9,roughness:.15,transparent:true,opacity:.92}));wtr.rotation.x=-Math.PI/2;wtr.position.set(UX,.32,7);scene.add(wtr);
 // Elias's cell: chains, scratched tally marks, a tape recorder
 {const t=tex(256,(x,s2)=>{x.fillStyle='#2a2622';x.fillRect(0,0,s2,s2);x.strokeStyle='rgba(220,210,190,.6)';x.lineWidth=2;for(let g=0;g<3;g++){for(let i=0;i<4;i++){x.beginPath();x.moveTo(40+g*70+i*10,90);x.lineTo(40+g*70+i*10,150);x.stroke();}x.beginPath();x.moveTo(34+g*70,140);x.lineTo(78+g*70,100);x.stroke();}x.font='bold 22px Georgia';x.fillStyle='rgba(220,210,190,.7)';x.fillText('M. — I AM SORRY',40,200);},0);
  const m=new T.Mesh(new T.PlaneGeometry(3,3),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(UX+7.78,1.6,6.5);m.rotation.y=-Math.PI/2;scene.add(m);
  for(let i=0;i<2;i++)scene.add(limb(V(UX+7.8,2.6,5.5+i*2),V(UX+7.5,1.1,5.8+i*2),.02,.02,ironM,4));scene.add(bx(.35,.18,.25,UX+5,.5,4,blackM));scene.add(bx(1,.5,.6,UX+5,.25,4,woodM));}
 // the shrine: lanterns of every watchman before you
 for(let i=0;i<5;i++){const x=UX-4+i*2;scene.add(bx(.25,.35,.25,x,2,29.75,ironM));const g=glow(x,2,29.6,i<4?0xff9040:0x403020,.6,i<4?.8:0);g.userData.ug=1;}
 {const t=tex(256,(x,s2)=>{x.fillStyle='#1a1410';x.fillRect(0,0,s2,s2);x.fillStyle='#c8a860';x.font='bold 17px Georgia';x.textAlign='center';['1962 — T. REED','1979 — W. PIKE','2003 — D. ORTIZ','2011 — S. KOWALSKI','TONIGHT — ______'].forEach((l,i)=>x.fillText(l,128,50+i*40));},0);const m=new T.Mesh(new T.PlaneGeometry(2.4,2.4),new T.MeshLambertMaterial({map:t}));m.position.set(UX,1.3,29.78);m.rotation.y=Math.PI;scene.add(m);}
 // the rail tunnel + handcar + daylight at the end
 const rm=new T.MeshStandardMaterial({color:0x5a4a3a,metalness:.7,roughness:.5});[-.7,.7].forEach(o=>scene.add(bx(190,.1,.08,UX-98,.08,28+o,rm)));
 {const sg=new T.BoxGeometry(.22,.08,2),im=new T.InstancedMesh(sg,woodM,170),o=new T.Object3D();for(let i=0;i<170;i++){o.position.set(UX-8-i*1.1,.04,28);o.updateMatrix();im.setMatrixAt(i,o.matrix);}im.frustumCulled=false;scene.add(im);}
 const car=new T.Group();car.add(bx(1.8,.15,1.6,0,.5,0,woodM));[[-.6,.7],[.6,.7],[-.6,-.7],[.6,-.7]].forEach(q=>{const w=cyl(.22,.22,.08,q[0],.25,q[1],ironM,10);w.rotation.x=Math.PI/2;car.add(w);});car.add(cyl(.05,.05,1,0,1,0,ironM,5));const bar=bx(1.6,.06,.06,0,1.5,0,ironM);car.add(bar);car.userData.bar=bar;car.position.set(UG.carX,0,28);scene.add(car);UG.car=car;
 for(let k=0;k<10;k++){const g=glow(UX-150+k*3,1.8,28,0xffffff,4+k*.4,.12);g.material.fog=true;g.userData.ug=1;}
 {const d=glow(UX-192,2,28,0xfff8e8,14,.95);d.material.fog=false;UG.day=d;}
})();
function enterUG(){if(mode!=='play')return;const f=$('fade');f.style.opacity=1;try{sfx.creak();nz({type:'lowpass',f:200,g:.6,dur:1.2,a:.2});}catch(e){}
 setTimeout(()=>{P.x=UX;P.z=-29;P.yaw=Math.PI;P.pitch=0;P.hidden=null;UG.on=true;CAT.on=true;catAmb(true);f.style.opacity=0;lore('underway');
  if(!TH.ug1){TH.ug1=1;msg('Under the Voss sarcophagus: a stairway, going DOWN. Lanterns are still burning down here. Somebody comes here.',6);}award('underway1');},800);}
function exitUG(){const f=$('fade');f.style.opacity=1;try{sfx.creak();}catch(e){}setTimeout(()=>{P.x=MAUS.x+2.2;P.z=MAUS.z;P.yaw=Math.PI/2;UG.on=false;CAT.on=false;catAmb(false);f.style.opacity=0;msg('You climb back up into the mausoleum.',2.5);},700);}
function startRide(){UG.ride={x:UG.carX,v:2,t:0,monOn:false,monX:0};UG.pump=0;P.yaw=Math.PI/2;msg('MASH SPACE to pump the handcar! Go, GO!',3);try{sfx.crank();}catch(e){}}
// acts
acts.push({x:MAUS.x+3.6,z:MAUS.z-.6,r:1.6,hold:2.5,label:()=>inv.vkey?'Unlock the iron hatch in the floor and go DOWN (the Underway)':'An iron hatch in the floor with a skull-shaped keyhole.',can:()=>inv.vkey&&!UG.on,done(){enterUG();}});
acts.push({x:UX,z:-30.4,r:1.6,hold:.5,label:()=>UG.on&&!UG.ride?'Climb back up the stairs':null,can:()=>UG.on&&!UG.ride,done(){exitUG();}});
acts.push({x:UX+3,z:-21,r:1.6,hold:0,label:()=>UG.on?'Read the smuggler’s ledger':null,can:()=>UG.on,done(){readNote('THE UNDERWAY LEDGER','Every grave in Hollow Rest that had anything worth taking, listed by row. Every one ticked.\nAt the back, a different list, in Henry Voss’s neat hand:\n“It does not eat what is already dead. It wants them warm. One watchman a season keeps it in the yard and out of the Row. Advert in the paper — young, no family, cash.”');lore('ugledger');}});
acts.push({x:UX+5,z:4.8,r:1.4,hold:0,label:()=>UG.on?'Press PLAY on the old tape recorder':null,can:()=>UG.on,done(){const t='Day three. He keeps me in the dark and brings me water and asks me where the ledger is. Margaret hid it. I will not tell him. He says tomorrow we go to the chapel, to dig. I know what he is going to dig. If anybody finds this… tell Annie her father did not run away.';readNote('TAPE 6 — ELIAS MARROW, LAST RECORDING',t);eliasVoice(t);lore('cell');}});
acts.push({x:UX,z:28.6,r:1.6,hold:0,label:()=>UG.on?'Read the brass plates under the lanterns':null,can:()=>UG.on,done(){readNote('THE WATCHMEN','Five lanterns, five brass plates.\n1962 — T. Reed.  1979 — W. Pike (crossed out, “RAN” written next to it).  2003 — D. Ortiz.  2011 — S. Kowalski.\nThe fifth plate is blank. Its lantern is unlit. It is waiting for tonight’s watchman.\nIt is waiting for YOU.');lore('watchmen');}});
acts.push({x:UG.carX+1.2,z:28,r:1.8,hold:1.5,label:()=>UG.on&&!UG.ride?'Climb onto the handcar and pump it (VERY loud) — out through the freight tunnel':null,can:()=>UG.on&&!UG.ride,done(){startRide();}});
// ---- inside ----
(function(){const G=new T.Group();G.visible=false;scene.add(G);HS.g=G;const X=HL,h=2.65;
 const paper=(function(){const t=tex(512,(x,s)=>{x.fillStyle='#4a4a34';x.fillRect(0,0,s,s);for(let i=0;i<8;i++){x.fillStyle=i%2?'rgba(28,30,18,.35)':'rgba(120,112,70,.10)';x.fillRect(i*s/8,0,s/8,s);}
   for(let r=0;r<6;r++)for(let c=0;c<4;c++){const cx=(c+.5+(r%2)*.5)*s/4,cy=(r+.5)*s/6;x.strokeStyle='rgba(18,18,8,.55)';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy,17,30,0,0,7);x.stroke();x.beginPath();x.moveTo(cx,cy-38);x.bezierCurveTo(cx+28,cy-14,cx-28,cy+14,cx,cy+38);x.stroke();x.fillStyle='rgba(120,100,50,.3)';x.beginPath();x.arc(cx,cy,6,0,7);x.fill();}
   for(let i=0;i<16;i++){const px=R()*s,w=rr(6,40),g=x.createLinearGradient(0,0,0,s);g.addColorStop(0,'rgba(12,9,4,'+rr(.3,.75)+')');g.addColorStop(rr(.4,.95),'rgba(12,9,4,0)');x.fillStyle=g;x.fillRect(px,0,w,s);}speck(x,s,900,['#15140c','#6a6244','#2a1a0c'],.6,3);},1);t.wrapS=t.wrapT=T.RepeatWrapping;return t;})();
 const wm=new T.MeshStandardMaterial({map:paper,roughness:.95,side:T.DoubleSide}),pm=new T.MeshStandardMaterial({map:TW,color:0x4a3626,roughness:.7,side:T.DoubleSide}),fm=new T.MeshStandardMaterial({map:TW,color:0x54402c,roughness:.55}),cm=new T.MeshStandardMaterial({map:TS.map,color:0x35312a,roughness:1,side:T.DoubleSide});HS.mats=[wm,pm,fm,cm];
 const quad=(x0,y0,z0,x1,y1,z1,mat,u)=>{const L=Math.hypot(x1-x0,z1-z0),q=new T.PlaneGeometry(L,y1-y0),a=q.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,a.getX(i)*L/u,a.getY(i)*(y1-y0)/u);const m=new T.Mesh(q,mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.receiveShadow=true;G.add(m);return m;};
 // a wall with a dark wooden lower half. nx,nz is the side you see it from
 const wall=(x0,z0,x1,z1,nx,nz,o)=>{x0+=X;x1+=X;o=o||{};quad(x0,.95,z0,x1,h,z1,wm,2.2);quad(x0+nx*.012,0,z0+nz*.012,x1+nx*.012,.95,z1+nz*.012,pm,1.4);
  const L=Math.hypot(x1-x0,z1-z0),hz=Math.abs(x1-x0)>Math.abs(z1-z0);[[.95,.07,.05],[.08,.16,.05],[h-.05,.1,.07]].forEach(q=>{const b=bx(hz?L:q[2],q[1],hz?q[2]:L,(x0+x1)/2+nx*.02,q[0],(z0+z1)/2+nz*.02,pm);G.add(b);});
  if(!o.nb)boxes.push({x0:Math.min(x0,x1)-(nx>0?.3:nx<0?0:0),x1:Math.max(x0,x1)+(nx<0?.3:0),z0:Math.min(z0,z1)-(nz>0?.3:0),z1:Math.max(z0,z1)+(nz<0?.3:0)});};
 // near closet, long hall, corner, second hall, far closet
 wall(-1,2.2,-1,-13,1,0);wall(1,2.2,1,-5.5,-1,0);wall(1,-6.4,1,-11,-1,0);wall(-1,-13,4.2,-13,0,1);wall(5.8,-13,13.2,-13,0,1);wall(1,-11,13.2,-11,0,-1);
 quad(X+4.2,0,-13,X+5.8,.95,-13,pm,1.4);quad(X+4.2,2.15,-13,X+5.8,h,-13,wm,2.2);quad(X+1,2.1,-6.4,X+1,h,-5.5,wm,2.2);boxes.push({x0:X+4.2,x1:X+5.8,z0:-13.3,z1:-13});
 const flat=(x0,x1,z0,z1,y,mat,up)=>{const w=x1-x0,d=z1-z0,q=new T.PlaneGeometry(w,d),a=q.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,a.getX(i)*w/1.6,a.getY(i)*d/1.6);const m=new T.Mesh(q,mat);m.rotation.x=up?-Math.PI/2:Math.PI/2;m.position.set(X+(x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;G.add(m);};
 flat(-1,1,-13,2.2,.02,fm,1);flat(1,13.2,-13,-11,.02,fm,1);flat(-1,1,-13,2.2,h,cm);flat(1,13.2,-13,-11,h,cm);flat(1,3.6,-7.6,-4.3,.02,cm,1);flat(1,3.6,-7.6,-4.3,h,cm);
 const rug=new T.Mesh(new T.PlaneGeometry(1.05,9.6),new T.MeshStandardMaterial({color:0x3a1210,roughness:1,map:clothT}));rug.rotation.x=-Math.PI/2;rug.position.set(X,.03,-5.6);rug.receiveShadow=true;G.add(rug);const rug2=rug.clone();rug2.rotation.z=Math.PI/2;rug2.position.set(X+5.8,.031,-12);G.add(rug2);
 // doors. Each closet looks the same, so moving you from one to the other cannot be seen
 const frame=(x,z,ry)=>{const f=new T.Group();[-.55,.55].forEach(q=>f.add(bx(.12,2.2,.16,q,1.1,0,pm)));f.add(bx(1.22,.14,.16,0,2.2,0,pm));f.position.set(X+x,0,z);f.rotation.y=ry;G.add(f);};
 const side=(x,z,ry)=>{const f=new T.Group();[-.8,.8].forEach(q=>f.add(bx(.42,2.2,.08,q,1.1,0,pm)));f.add(bx(2,h-2.2,.08,0,2.2+(h-2.2)/2,0,wm));f.position.set(X+x,0,z);f.rotation.y=ry;G.add(f);};
 const leaf=(w)=>{const p=new T.Group(),m=bx(w,2.12,.07,w/2,1.07,0,pm);p.add(m);[[.28,1.6],[.72,1.6],[.28,.55],[.72,.55]].forEach(q=>p.add(bx(w*.3,.72,.09,w*q[0],q[1],0,pm)));const k=new T.Mesh(new T.SphereGeometry(.04,8,6),new T.MeshStandardMaterial({color:0x8a6a30,metalness:.8,roughness:.35}));k.position.set(w-.1,1.02,.08);p.add(k);const k2=k.clone();k2.position.z=-.08;p.add(k2);return p;};
 const mk=(x,z,ry,open)=>{frame(x,z,ry);side(x,z,ry);const p=leaf(.98),o=new T.Group();o.position.set(X+x,0,z);o.rotation.y=ry;p.position.x=-.49;o.add(p);G.add(o);const hz=Math.abs(Math.sin(ry))<.5,b=hz?{x0:X+x-1,x1:X+x+1,z0:z-.06,z1:z+.06}:{x0:X+x-.06,x1:X+x+.06,z0:z-1,z1:z+1};b.door=true;boxes.push(b);
  // the panels either side of the door stay solid when it opens
  (hz?[{x0:X+x-1,x1:X+x-.5,z0:z-.06,z1:z+.06},{x0:X+x+.5,x1:X+x+1,z0:z-.06,z1:z+.06}]:[{x0:X+x-.06,x1:X+x+.06,z0:z-1,z1:z-.5},{x0:X+x-.06,x1:X+x+.06,z0:z+.5,z1:z+1}]).forEach(q=>boxes.push(q));return {x:X+x,z,p,b,t:0,want:0,sg:open};};
 HS.near=mk(0,0,0,1.75);HS.far=mk(11,-12,-Math.PI/2,1.75);HS.closets=[mk(0,2.2,0,0).p,mk(13.2,-12,-Math.PI/2,0).p];
 // the side room, never more than a crack
 {frame(1,-5.95,Math.PI/2);const p=leaf(.88),o=new T.Group();o.position.set(X+1,0,-5.51);o.rotation.y=Math.PI/2;o.add(p);G.add(o);const bb={x0:X+.97,x1:X+1.3,z0:-6.4,z1:-5.5,off:false};boxes.push(bb,{x0:X+3.5,x1:X+3.9,z0:-7.7,z1:-4.2},{x0:X+1,x1:X+3.7,z0:-7.9,z1:-7.5},{x0:X+1,x1:X+3.7,z0:-4.4,z1:-4});HS.bath={p,t:0,want:0,b:bb};
  quad(X+3.6,0,-7.6,X+3.6,h,-4.3,cm,2);quad(X+1.02,0,-7.6,X+3.6,h,-7.6,cm,2);quad(X+1.02,0,-4.3,X+3.6,h,-4.3,cm,2);G.add(bx(.5,.14,.7,X+3.3,.85,-6,new T.MeshStandardMaterial({color:0x8a8678,roughness:.3})));}
 // window
 {const f=(w,hh,x,y)=>G.add(bx(w,hh,.14,X+x,y,-13,pm));f(1.7,.09,5,.95);f(1.7,.09,5,2.15);f(.09,1.25,4.2,1.55);f(.09,1.25,5.8,1.55);f(.05,1.2,5,1.55);f(1.6,.05,5,1.55);
  const gl=new T.Mesh(new T.PlaneGeometry(1.6,1.2),new T.MeshStandardMaterial({color:0x0a1016,roughness:.08,metalness:.2,transparent:true,opacity:.42,depthWrite:false}));gl.position.set(X+5,1.55,-13.01);G.add(gl);}
 // portraits, redrawn every time round
 HS.pics=[[-.965,-2.4,Math.PI/2,.62,.8],[-.965,-4.9,Math.PI/2,.62,.8],[0,-12.96,0,.95,1.25],[2.6,-11.04,Math.PI,.62,.8],[8.2,-11.04,Math.PI,.62,.8]].map((q,i)=>{const c=document.createElement('canvas');c.width=192;c.height=256;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const o=new T.Group();o.add(bx(q[3]+.14,q[4]+.14,.05,0,0,0,new T.MeshStandardMaterial({color:0x5a4218,metalness:.55,roughness:.45})));const m=new T.Mesh(new T.PlaneGeometry(q[3],q[4]),new T.MeshStandardMaterial({map:t,roughness:.6}));m.position.z=.03;o.add(m);o.position.set(X+q[0],1.62,q[1]);o.rotation.y=q[2];G.add(o);return {c,t,o,i,big:i===2};});
 // hall table with the telephone, and the clock
 const ph=new T.MeshStandardMaterial({color:0x0c0c0c,roughness:.25});G.add(bx(.34,.05,1,X-.8,.82,-9.2,pm));[[-.92,-9.6],[-.68,-9.6],[-.92,-8.8],[-.68,-8.8]].forEach(q=>G.add(bx(.04,.82,.04,X+q[0],.41,q[1],pm)));G.add(bx(.2,.1,.24,X-.8,.9,-9.2,ph));HS.rec=bx(.07,.06,.34,X-.8,.99,-9.2,ph);G.add(HS.rec);boxes.push({x0:X-1,x1:X-.62,z0:-9.7,z1:-8.7});
 {const c=new T.Group();c.add(bx(.46,2.1,.3,0,1.05,0,pm));c.add(bx(.56,.12,.36,0,2.12,0,pm));const d=document.createElement('canvas');d.width=d.height=128;const t=new T.CanvasTexture(d);HS.clk={d,t};const f=new T.Mesh(new T.CircleGeometry(.17,24),new T.MeshStandardMaterial({map:t,roughness:.6}));f.position.set(0,1.75,.156);c.add(f);const p=new T.Group();p.position.set(0,1.45,.16);p.add(bx(.015,.6,.01,0,-.3,0,ironM));const w=cyl(.06,.06,.015,0,-.6,0,new T.MeshStandardMaterial({color:0x9a7a38,metalness:.8,roughness:.3}),14);w.rotation.x=Math.PI/2;p.add(w);c.add(p);HS.pendO=p;c.position.set(X-.72,0,-12.72);c.rotation.y=.78;G.add(c);boxes.push({x0:X-1,x1:X-.5,z0:-13,z1:-12.5});}
 // hanging lamps
 HS.lamps=[[0,-12],[7.2,-12]].map(q=>{const p=new T.Group();p.position.set(X+q[0],h,q[1]);p.add(bx(.015,.5,.015,0,-.25,0,ironM));const s=new T.Mesh(new T.CylinderGeometry(.06,.17,.16,12,1,true),new T.MeshStandardMaterial({color:0x4a3a20,side:T.DoubleSide,roughness:.8}));s.position.y=-.55;p.add(s);const b=new T.Mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:0xffd090}));b.position.y=-.6;p.add(b);G.add(p);return {p,b,on:1};});
 // words on the wall, only there on one of the walks
 {const t=tex(512,(x,s)=>{x.clearRect(0,0,s,s);x.fillStyle='#5a0a08';x.textAlign='center';x.font='bold 82px Georgia';['IT IS','BEHIND YOU','DO NOT','TURN ROUND'].forEach((l,i)=>{x.save();x.translate(s/2+rr(-10,10),100+i*105);x.rotate(rr(-.05,.05));x.fillText(l,0,0,470);x.restore();});for(let i=0;i<26;i++){const px=rr(50,460),py=rr(90,420);x.fillRect(px,py,rr(2,5),rr(20,90));}},1);
  const m=new T.Mesh(new T.PlaneGeometry(1.7,1.6),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.material.color.setHex(0x8a5a50);m.position.set(X+.96,1.6,-2.9);m.rotation.y=-Math.PI/2;G.add(m);HS.words=m;}
 // it only shows when you are in there, so it costs nothing outside
 G.traverse(o=>{if(o.isMesh)o.castShadow=false;});
 // near-closet and far-closet are the same shape: x=11+d in the far one is z=2.2-d in the near one
 })();
function hsPortrait(p,st){const c=p.c,x=c.getContext('2d'),w=192,h=256,i=p.i;x.save();const g=x.createRadialGradient(96,110,10,96,130,170);g.addColorStop(0,'#4a3c28');g.addColorStop(1,'#0c0906');x.fillStyle=g;x.fillRect(0,0,w,h);
 const wo=i%2===1,face='#b49a7c';x.fillStyle=wo?'#1c1420':'#12100e';x.beginPath();x.ellipse(96,262,82,92,0,0,7);x.fill();x.fillStyle='#c4b8a0';x.beginPath();x.moveTo(78,180);x.lineTo(114,180);x.lineTo(96,212);x.fill();
 if(st==='you'){x.fillStyle='#16243a';x.beginPath();x.ellipse(96,262,86,94,0,0,7);x.fill();}
 x.fillStyle='#1a120c';x.beginPath();x.ellipse(96,100,wo?54:46,wo?66:54,0,0,7);x.fill();if(wo)x.fillRect(46,100,100,60);
 const f=x.createRadialGradient(84,104,8,96,116,60);f.addColorStop(0,face);f.addColorStop(1,'#4c3a2a');x.fillStyle=f;x.beginPath();x.ellipse(96,118,36,st==='scream'?62:48,0,0,7);x.fill();
 x.fillStyle='rgba(20,10,5,.55)';[80,112].forEach(e=>{x.beginPath();x.ellipse(e,108,10,6,0,0,7);x.fill();});
 if(st==='ok'){[80,112].forEach(e=>{x.fillStyle='#0a0604';x.beginPath();x.arc(e,108,4,0,7);x.fill();x.fillStyle='#d8d0c0';x.fillRect(e+1,106,1.6,1.6);});}
 else if(st==='eyes'||st==='scream'){[80,112].forEach(e=>{x.fillStyle='#000';x.beginPath();x.ellipse(e,108,11,st==='scream'?15:11,0,0,7);x.fill();for(let k=0;k<4;k++)x.fillRect(e-8+k*5,110,2.5,rr(20,70));});}
 x.strokeStyle='rgba(40,20,10,.6)';x.lineWidth=3;x.beginPath();x.moveTo(97,112);x.lineTo(92,130);x.lineTo(100,132);x.stroke();
 if(st==='scream'){x.fillStyle='#000';x.beginPath();x.ellipse(96,152,16,27,0,0,7);x.fill();}else if(st!=='you'){x.beginPath();x.moveTo(84,146);x.lineTo(108,146);x.stroke();}
 if(st==='you'){x.fillStyle='#b49a7c';x.beginPath();x.ellipse(96,120,34,45,0,0,7);x.fill();x.fillStyle='#10182a';x.beginPath();x.ellipse(96,82,46,20,0,0,7);x.fill();x.fillRect(48,82,96,9);x.fillStyle='#d8c890';x.textAlign='center';x.font='bold 15px Georgia';x.fillText('THE WATCHMAN, 1821',96,246);}
 for(let k=0;k<60;k++){x.fillStyle='rgba(0,0,0,'+rr(.05,.25)+')';x.fillRect(R()*w,R()*h,rr(1,22),1);}
 x.restore();p.t.needsUpdate=true;p.o.visible=st!=='none';}
function hsClock(hh,mm){const x=HS.clk.d.getContext('2d');x.fillStyle='#c8bc98';x.fillRect(0,0,128,128);x.strokeStyle='#16100a';for(let i=0;i<12;i++){const a=i*Math.PI/6;x.lineWidth=i%3?2:5;x.beginPath();x.moveTo(64+Math.sin(a)*50,64-Math.cos(a)*50);x.lineTo(64+Math.sin(a)*58,64-Math.cos(a)*58);x.stroke();}[[(hh+mm/60)*Math.PI/6,28,5],[mm*Math.PI/30,44,3]].forEach(q=>{x.lineWidth=q[2];x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.sin(q[0])*q[1],64-Math.cos(q[0])*q[1]);x.stroke();});HS.clk.t.needsUpdate=true;}
const HSV=['hs_step','hs_lantern','hs_noturn','hs_read','hs_run','hs_end','h_phone_get_out_of_the_house_it_is'],HSW={hs_step:'“Henry? Is that you on the step?”',hs_lantern:'“There is somebody in the hall. He has a lantern.”',hs_noturn:'“Do not turn round, love.”',hs_read:'“You should not have read it, Margaret.”',hs_run:'“Run.”'};
// a clean way in and out: the picture goes dark, the change happens while it is dark, the picture comes back
const VE={ph:0,a:0,w:0,fn:null,o:.4,i:.7,el:null};
function veil(fn,o,i){if(VE.ph===1||VE.ph===2)return false;VE.ph=1;VE.fn=fn;VE.o=o||.4;VE.i=i||.75;return true;}
function veilIn(i){if(VE.ph===1||VE.ph===2)return;VE.ph=3;VE.a=1;VE.i=i||.6;updVeil(0);}
function updVeil(dt){if(!VE.ph)return;if(!VE.el){VE.el=document.createElement('div');VE.el.id='veil';VE.el.style.cssText='position:fixed;inset:0;background:#000;pointer-events:none;z-index:7;opacity:0';document.body.appendChild(VE.el);}
 if(VE.ph<3&&mode!=='play'){if(mode==='pause'||mode==='inv')return;VE.ph=0;VE.a=0;VE.fn=null;HS.out=0;}
 else if(VE.ph===1){VE.a=Math.min(1,VE.a+dt/VE.o);if(VE.a>=1){VE.ph=2;VE.w=.22;const f=VE.fn;VE.fn=null;if(f)f();}}
 else if(VE.ph===2){VE.w-=dt;if(VE.w<=0)VE.ph=3;}
 else if(VE.ph===3){VE.a=Math.max(0,VE.a-dt/VE.i);if(VE.a<=0)VE.ph=0;}
 VE.el.style.opacity=VE.a*VE.a*(3-2*VE.a);}
// short help that is always shown, even though the other messages are hidden
function tip(t,s){if(DS.on||mode==='js')return;const e=$('goal');e.textContent=t;e.style.opacity=1;clearTimeout(goalT);goalT=setTimeout(()=>{e.style.opacity=0;},(s||5)*1000);}
function hsSay(k,x,y,z,g){const b=MVB[k];if(b&&typeof b!=='string')mimicPlay(b,x,y,z,1,g||2);else mvLoad(k);if(HSW[k])msg(HSW[k],3.2);}
function hsPan(x,y,z){return makePan(x,y,z)||wet;}
function hsMon(x,z,ry,y,flip){mon.visible=true;mon.position.set(x,y||0,z);mon.rotation.set(0,ry,flip?Math.PI:0);}
function hsHide(){mon.position.set(HL,-40,-40);mon.rotation.z=0;}
// what each walk through the hall looks like
function hsDress(){const n=HS.n;HS.ev={};HS.t=0;HS.chase=0;HS.dark=0;hsHide();
 const st=[['ok','ok','ok','ok','ok'],['ok','eyes','ok','eyes','ok'],['eyes','eyes','eyes','eyes','eyes'],['none','none','scream','none','none'],['scream','scream','you','scream','scream'],['none','none','none','none','none'],['none','none','you','none','none']][n];HS.pics.forEach((p,i)=>{hsPortrait(p,st[i]);p.o.rotation.z=n===2||n===4?[.12,-.2,Math.PI,.16,-.3][i]*(n===2&&i===2?0:1):0;});
 hsClock(...[[11,58],[3,0],[3,0],[3,1],[3,0],[3,0],[11,59]][n]);HS.words.visible=n===3;HS.bath.want=n===4?.42:0;HS.bath.t=n===4?.42:0;
 const col=[0xffb060,0xffa850,0x9ab0c8,0xc89a60,0xff2010,0x000000,0xffc880][n];HS.col=col;HS.pw=[1.15,.95,.6,.5,.95,0,1.25][n];HS.lamps.forEach(l=>{l.b.material.color.setHex(n===5?0x080604:col);l.on=1;});HS.rec.position.y=n===3?.55:.99;HS.rec.rotation.z=n===3?1:0;
 HS.near.lock=false;HS.far.want=0;HS.far.b.off=false;}
function enterHouse(ret){if(HS.on||mode!=='play')return;HSV.forEach(mvLoad);if(veil(()=>hsIn(ret)))try{sfx.door();}catch(e){}}
function hsIn(ret){if(HS.on||mode!=='play')return;HS.on=true;HS.out=0;HS.used++;HS.ret=ret;dirReset();DIR.st=null;shiftOff&&SHF.on&&shiftDrop(false);
 HS.sv={x:mon.position.x,z:mon.position.z,ry:mon.rotation.y};try{nz({type:'lowpass',f:120,g:.5,dur:1.4,a:.3});}catch(e){}
 HS.L=[0,1].map(i=>CAT.lights[i].L);HS.Lp=HS.L.map(l=>l.position.clone());UG.on=true;CAT.on=true;UG.lx=null;catAmb(true);scene.fog.density=.06;if(GH.on)CAT.lights.forEach(l=>{if(l.L&&!HS.L.includes(l.L)){l.L.visible=true;l.L.intensity=0;}});HS.L.forEach(l=>{l.visible=true;});HS.g.visible=true;ambLevel(.02,.2);
 P.x=HL;P.z=1.2;P.yaw=0;P.pitch=0;P.hidden=null;P.vx=P.vz=0;HS.n=GH.on&&!ret.inf&&GH.hsR||0;HS.near.want=HS.near.t=0;HS.near.b.off=false;HS.far.t=0;hsDress();HS.inf=!!ret.inf;if(HS.inf)infStart();moon.shadow.needsUpdate=true;
 setTimeout(()=>{if(HS.on&&!ret.inf)msg(ret.door?'This is not the room that was here before.':'The front door shuts by itself. It smells like dust, and her perfume.',5);},650);lore('house');}
// every way out of the house, death and the main menu included, goes through catAmb(false), which calls this
function houseOff(){if(!HS.on)return;HS.on=false;HS.inf=false;INF.g.visible=false;HS.g.visible=false;HS.L.forEach((l,i)=>{l.position.copy(HS.Lp[i]);l.color.setHex(0xff9a40);l.visible=false;});HS.cd=0;mon.rotation.set(0,HS.sv.ry,0);mon.position.set(HS.sv.x,0,HS.sv.z);rig.rotation.set(0,0,0);rig.position.set(0,0,0);M.path=null;M.state='wander';M.timer=0;M.wind=0;M.last.copy(mon.position);ambLevel(1,2);}
function exitHouse(){if(HS.out)return;const ok=veil(()=>{HS.out=0;if(!HS.on)return;const r=HS.ret;UG.on=false;CAT.on=false;catAmb(false);P.x=r.x;P.z=r.z;P.yaw=r.yaw;P.pitch=0;resolve(P,.38);if(GH.on){ghAmb();const q=ghFar();mon.position.set(q.x,0,q.z);M.target.set(q.x,0,q.z);if(!r.inf&&HS.ev.coin)HS.doneG=1;else ghShift(24);}else if(Math.hypot(mon.position.x-P.x,mon.position.z-P.z)<30){const a=Math.atan2(mon.position.z-P.z,mon.position.x-P.x);mon.position.set(Math.max(-E,Math.min(E,P.x+Math.cos(a)*38)),0,Math.max(-E,Math.min(E,P.z+Math.sin(a)*38)));resolve(mon.position,.48);}dirReset();if(GH.on)tip(HS.doneG?'You are back in the house.':r.inf?'You got out of the hallway.':'You left the hallway. The door is still there.',4);msg(GH.on?(r.inf?'You are back. This is not the room you walked into.':'You are back in the house. The door behind you is only painted on.'):'You are outside. Your watch says one minute has passed.',5);});if(ok){HS.out=1;try{sfx.door();}catch(e){}}}
// sometimes the door you open is not the door you opened
function houseGrab(d){if(HS.on||HS.used||HS.pend||EZ1||TUT.on||D.practice||monDead||!dirOK()||P.bike||nukeT>0||monIsClose(18)||elapsed<100||DSC.on||CROWS.fly)return false;if(elapsed<330&&Math.random()>.4)return false;HS.pend=1;const l=Math.hypot(P.x-d.x,P.z-d.z)||1,rt={x:P.x,z:P.z,yaw:P.yaw+Math.PI,door:d};ambLevel(.01,.1);
 setTimeout(()=>{HS.pend=0;if(!dirOK()||HS.on||Math.hypot(P.x-d.x,P.z-d.z)>4){ambLevel(1,1);return;}setDoor(d,false);rt.inf=Math.random()<.3?1:0;enterHouse(rt);},420);return true;}
function hsDoors(dt){for(const d of [HS.near,HS.far]){d.t+=(d.want-d.t)*Math.min(1,dt*(d.want?4.5:16));d.p.rotation.y=d.sg*d.t;}const b=HS.bath;b.t+=(b.want-b.t)*Math.min(1,dt*(b.want>1?22:3));b.p.rotation.y=-b.t;b.b.off=b.t>.7;}
function hsOpen(d,o,loud){d.want=o?1:0;d.b.off=!!o;try{if(o){sfx.creak();}else{sfx.door();if(loud)sfx.slam();}}catch(e){}}
function hsScare(){hsHide();const ok=jumpFace('fake');if(!ok)faceFlash();}
function hsBehind(){// are you looking back the way you came?
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),B=P.x>HL+1.05;return B?fx<-.35:fz>.35;}
function updHouse(dt){HS.t+=dt;if(HS.inf)return updInf(dt);const n=HS.n,t=HS.t,E1=HS.ev,X=HL,u=P.x-X,B=u>1.02,along=B?13+u:-P.z,once=k=>E1[k]?false:(E1[k]=1),r2=Math.random;
 hemi.intensity=.05;moon.intensity=0;hsDoors(dt);HS.g.visible=true;
 // lights
 HS.dark=Math.max(0,HS.dark-dt);HS.lamps.forEach((l,i)=>{const sw=n===0?.02:n===4?.32:.1;l.p.rotation.z=Math.sin(t*1.9+i)*sw;l.p.rotation.x=Math.cos(t*1.6+i)*sw*.7;const fl=n===0||n===6?1:(sn(t*11,i*7)>.62?.25:1)*(.88+.12*Math.sin(t*37)),L=HS.L[i];L.color.setHex(HS.col||0xffa040);L.intensity=HS.dark>0?0:HS.pw*fl*1.25;L.distance=9;const a=l.p.rotation;L.position.set(l.p.position.x+Math.sin(a.z)*.62,2,l.p.position.z-Math.sin(a.x)*.62);l.b.visible=HS.dark<=0;});


 // sound of the house: a clock, boards, a breath in the walls
 if(n===0||n===6)pulse(HS.ck||(HS.ck={}),dt,1,()=>{try{nz({f:HS.tk?2300:1800,q:9,g:.16,dur:.03,dest:hsPan(X-.7,1.6,-12.7)});HS.tk=!HS.tk;}catch(e){}});
 hsPend(n===0||n===6?Math.sin(t*Math.PI)*.16:n===5?0:.12);
 pulse(HS.bd||(HS.bd={}),dt,n>2?rr(4,7):rr(7,12),()=>{try{const q=hsPan(X+rr(-1,8),2.6,rr(-12,0));nz({type:'lowpass',f:rr(160,320),q:3,g:.25,dur:rr(.2,.5),dest:q});if(n>1&&r2()<.5)vox({f:58,f2:47,dur:1.6,g:.1,a:.5,fm:[500,1100],br:1.4,q:2,dest:q});}catch(e){}});
 // doors: the near one shuts and locks behind you, the far one leads back to the start
 if(P.z<-1.15&&!HS.near.lock){HS.near.lock=true;if(HS.near.want)hsOpen(HS.near,0,n>1);}
 if(u>11.75){if(HS.far.want){hsOpen(HS.far,0,n>0);HS.go=.5;}if(HS.go>0){HS.go-=dt;if(HS.go<=0){if(n>=6&&(!GH.on||HS.ev.coin)){exitHouse();HS.go=9;}else{const d=u-11,l=P.z+12;P.x=X+l;P.z=2.2-d;P.yaw+=Math.PI/2;{const vx=P.vx;P.vx=P.vz;P.vz=-vx;}HS.near.t=HS.near.want=0;HS.near.b.off=false;if(HS.n<6){HS.n++;if(GH.on&&HS.n>=4)GH.hsR=4;}else tip('Something shines in the frame of your portrait. Take it first.',6);hsDress();}}}}
 let pd=99;
 if(n===0){if(along>9&&once('v'))hsSay('hs_step',X+9,1.6,-12,2.2);}
 if(n===1){if(along>4&&once('k')){try{for(let i=0;i<3;i++)nz({type:'lowpass',f:210,g:1.1,dur:.12,at:i*.42,dest:hsPan(X+1.2,1.2,-5.9)});}catch(e){}caption('knocking, from inside the side room');}if(along>5.5&&once('ring'))HS.ring=1;
  if(HS.ring)pulse(HS.rg||(HS.rg={_p:9}),dt,2.4,()=>{try{const q=hsPan(X-.8,1,-9.2);if(!smp('ring',.6,{dest:q,fix:1,dur:1.5}))for(let i=0;i<14;i++)tone({f:i%2?1180:940,g:.12,dur:.05,at:i*.055,dest:q});}catch(e){}});if(along>15&&HS.ring){HS.ring=0;}
  if(along>19&&once('l'))hsSay('hs_lantern',X,1.6,-12,2);}
 if(n===2){// it is on the ceiling at the far end
  if(!E1.up){hsMon(X+9,-12,-Math.PI/2,2.62,1);animGallop(t*1.2);head.rotation.set(-.3,Math.sin(t*1.4)*.2,0);jaw.rotation.x=.15;pd=Math.abs(P.x-mon.position.x)+Math.abs(P.z+12);
   if(B||P.z<-11){E1.see=(E1.see||0)+dt;if(E1.see>.9){head.rotation.set(-.2,0,2.6);if(once('hd'))try{nz({f:1900,q:6,g:.5,dur:.08});sfx.rattle(.8);}catch(e){}}if(E1.see>2||u>4.6){E1.up=1;E1.run=0;try{sfx.scrabble();}catch(e){}}}}
  else if(E1.up===1){E1.run+=dt;mon.position.x=X+9-E1.run*9;M.phase+=dt*30;animGallop(M.phase);head.rotation.set(-.4,0,0);jaw.rotation.x=.9;if(once('dk')){try{sfx.screech();}catch(e){}}if(mon.position.x<P.x+1.2||E1.run>.9){E1.up=2;HS.dark=1.7;hsHide();shakeT=.5;try{sfx.whoosh();}catch(e){}caption('it went over your head');}}}
 if(n===3){if(along>1.4&&once('w'))hsSay('hs_noturn',P.x,1.7,P.z-2,2);
  if(along>3&&!E1.hit){pulse(HS.br||(HS.br={}),dt,2.1,()=>{try{const bx_=Math.sin(P.yaw),bz=Math.cos(P.yaw);vox({f:62,f2:50,dur:1.4,g:.5,a:.25,fm:[700,1500],br:1.3,q:2,dest:hsPan(P.x+bx_*1.1,1.5,P.z+bz*1.1)});}catch(e){}});
   if((P.vx*P.vx+P.vz*P.vz)>.4)pulse(HS.st||(HS.st={}),dt,.47,()=>{try{nz({type:'lowpass',f:260,g:.22,dur:.09,dest:hsPan(P.x+Math.sin(P.yaw)*1.6,0,P.z+Math.cos(P.yaw)*1.6)});}catch(e){}});
   if(hsBehind()){E1.hit=1;hsScare();}else if(along>21&&once('lb')){const q=hsPan(P.x-1,1.7,P.z+.3);smp('mbreath',1.2,{dest:q,rate:.8});smp('mclick',1.1,{dest:q,rate:.8,at:.7});caption('something clicks its throat, right behind you');}}}
 if(n===4){// the red walk: a crack of door, and the window
  if(!E1.slam){hsMon(X+2,-5.95,-Math.PI/2);rig.rotation.set(-.95,0,0);rig.position.set(0,.1,0);head.rotation.set(.85,Math.sin(t)*.05,.4);jaw.rotation.x=.12;
   const dx=X+1-P.x,dz=-5.95-P.z,d=Math.hypot(dx,dz),look=(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/(d||1);if(d<2.4&&look>.75)E1.lk=(E1.lk||0)+dt;if(once('rd'))hsSay('hs_read',X+2.4,1.5,-5.9,1.8);
   if(E1.lk>1.1&&d<1.9){E1.slam=1;HS.bath.want=0;hsScare();}else if(P.z<-7.6){E1.slam=1;HS.bath.want=0;hsHide();try{sfx.slam();}catch(e){}shakeT=.3;}}
  else if(u>3.2&&!E1.win){E1.win=1;E1.wt=0;hsMon(X+5,-13.75,0);try{sfx.crash();sfx.screech();}catch(e){}shakeT=.9;stat('scares',1);jsFlash(0);setTimeout(()=>{const o=jsOverlay();o.style.transition='opacity .5s';o.style.opacity=0;},90);}
  else if(E1.win===1){E1.wt+=dt;const q=E1.wt;mon.rotation.y=Math.atan2(P.x-mon.position.x,P.z-mon.position.z)*.8;rig.rotation.set(-1.02,0,0);rig.position.set(0,.28,0);head.rotation.set(.9,sn(q*21,3)*.08,.5+sn(q*17,5)*.15);jaw.rotation.x=.5+Math.sin(q*30)*.08;arms.forEach((a,i)=>{const s=a.userData.s;a.rotation.set(-1.7+Math.max(0,Math.sin(q*13+i*2))*.35,s*.35,0);});if(q<1.7)pulse(HS.wn||(HS.wn={}),dt,.24,()=>{try{nz({type:'lowpass',f:700,g:.7,dur:.09,dest:hsPan(X+5,1.6,-13)});}catch(e){}});if(q>1.9){E1.win=2;HS.dark=.8;hsHide();}}}
 if(n===5){// no light but yours, and it is coming
  if(!E1.ch&&along>7.5){E1.ch=1;E1.c=0;hsMon(X,-.7,Math.PI);HS.chase=.9;try{sfx.crash();sfx.screech();}catch(e){}shakeT=.8;hsSay('hs_run',P.x,1.7,P.z-1,2.6);hsOpen(HS.far,1);HS.far.auto=1;}
  if(HS.chase>0&&M.stun>0){M.stun-=dt;pd=99;poseRear(.35,t);head.rotation.set(-.9,sn(t*15,1)*.6,sn(t*17,3)*.6);}
  else if(HS.chase>0){HS.chase+=dt;const q=HS.chase;if(q>1.5){const mB=mon.position.x>X+.9||mon.position.z<-11.4,tx=mB?(B?P.x:X+1.3):B||P.z<-11.4?X:P.x,tz=mB?-12+(B?P.z+12:0):B||P.z<-11.4?-12:P.z,dx=tx-mon.position.x,dz=tz-mon.position.z,d=Math.hypot(dx,dz)||1,sp=Math.min(d,dt*(1-.1*Math.min(3,GH.hsD||0))*[4.1,4.5,4.9][Math.max(0,Math.min(2,(D&&D.n==='Nightmare')?2:(D&&D.n==='Easy')?0:1))]);mon.position.x+=dx/d*sp;mon.position.z+=dz/d*sp;let df=Math.atan2(dx,dz)-mon.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));mon.rotation.y+=df*Math.min(1,dt*12);M.phase+=dt*24;animGallop(M.phase);head.rotation.set(-.45,0,sn(t*13,5)*.2);jaw.rotation.x=.8;pulse(HS.ft||(HS.ft={}),dt,.17,()=>{try{nz({type:'lowpass',f:480,g:.4,dur:.09,dest:hsPan(mon.position.x,0,mon.position.z)});}catch(e){}});}
   else{poseRear(.6,t);head.rotation.z=sn(t*19,2)*.3;}
   pd=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);if(pd<6)shakeT=Math.max(shakeT,.12);
   if(HS.far.want===0&&u>11.5){HS.chase=0;hsHide();shakeT=.7;try{for(let i=0;i<4;i++)nz({type:'lowpass',f:240,g:1.2,dur:.12,at:.15+i*.16});}catch(e){}}
   else if(pd<1.05){HS.chase=0;if(EZ1){hsScare();}else{GH.hsD=(GH.hsD||0)+1;DIE.k='drag';caught();if(mode==='play')hsHide();}return pd;}}}
 if(n===6){if(along>4&&once('e')){const b=MVB.hs_end;if(b&&typeof b!=='string')mimicPlay(b,X+1,1.6,-12,1,2.4);msg('“This was my house. Every night it starts again, and nobody comes. But you came. Take the coin. Give it back.”',9);}}
 return pd;}
acts.push({x:HL+1,z:-5.95,r:1.6,hold:0,label:()=>HS.on&&!HS.inf&&HS.bath.want<.9?'Open the door':null,can:()=>true,done(){if(HS.n===4&&!HS.ev.slam){HS.ev.slam=1;HS.bath.want=0;hsScare();return;}HS.bath.want=.99;const q=hsPan(HL+1,1.1,-5.95);smp('latch',.6,{dest:q});smp('creak',1,{dest:q,rate:.5,at:.1});}});
function hsPend(a){HS.pendA=a;const o=HS.pendO;if(o)o.rotation.z=a;}
acts.push({x:HOUSE.x+(HOUSE.x<0?3.9:-3.9),z:HOUSE.z,r:1.8,hold:.6,label:()=>HS.on||TUT.on?null:monDead||D.practice?'The Voss house. The door is nailed shut.':HS.used>1?'The Voss house. There is no door handle any more.':'Open the front door of the Voss house',can:()=>!monDead&&!D.practice&&HS.used<2&&M.state!=='hunt'&&!VB.on,done(){enterHouse({x:HS.front.out,z:HS.front.z,yaw:HS.front.yaw});}});
acts.push({x:HL,z:0,r:1.7,hold:0,label:()=>HS.on&&!HS.inf&&!HS.near.want?(HS.near.lock?'Open the door and leave':'Open the door'):null,can:()=>HS.on,done(){hsOpen(HS.near,1);if(HS.near.lock)later(420,()=>{if(HS.on&&!HS.inf)exitHouse();});}});
acts.push({x:HL+11,z:-12,r:1.7,hold:0,label:()=>HS.on&&!HS.inf&&!HS.far.want&&P.x<HL+11?'Open the door':null,can:()=>true,done(){hsOpen(HS.far,1);}});
acts.push({x:HL-.7,z:-9.2,r:1.4,hold:0,label:()=>HS.on&&HS.ring?'Answer the telephone':null,can:()=>true,done(){HS.ring=0;sfx.clunk();smp('static',.35,{at:.2});setTimeout(()=>{if(!HS.on)return;const b=MVB.h_phone_get_out_of_the_house_it_is;telPlay(b,HL-.7,1.2,-9.2,2.6);msg('“Get out of the house. It is under the floor.”',4);later(3600,()=>{if(HS.on){try{for(let i=0;i<3;i++)nz({type:'lowpass',f:170,g:1.3,dur:.14,at:i*.3,dest:hsPan(P.x,-.3,P.z)});}catch(e){}caption('knocking, from under your feet');}});},500);}});
acts.push({x:HL,z:-12.6,r:1.5,hold:.8,label:()=>HS.on&&HS.n===6&&!HS.ev.coin?(GH.on?'Take the badge from the frame of your own portrait':'Take the silver coin from the frame of your own portrait'):null,can:()=>true,done(){HS.ev.coin=1;if(GH.on)ghCoin(null);else{ST2.coins++;hud();}try{tone({f:1800,g:.1,dur:.5});tone({f:2700,g:.06,dur:.6,at:.04});}catch(e){}if(!GH.on)msg('One silver coin. This is what they paid you not to answer.',5);}});

// ===================== THE HOUSE: a machine of glass, twelve dead watchers, and you =====================
// The walls slide. Rooms are different when you come back. The dead stand in the glass and only the raised lantern shows them properly.
const GH={sel:true,on:false,g:null,n:13,cs:3.2,x0:H+62,z0:-120,h:3,ED:[],pass:{},cells:[],rooms:[],c:0,need:6,sh:0,warn:0,mv:0,end:0,rn:0,inf:0,bang:12,told:{}};try{if(localStorage.getItem('crawler_yardtest')==='1')GH.sel=false;}catch(e){}
const ghC=(i,j)=>({x:GH.x0+(i+.5)*GH.cs,z:GH.z0+(j+.5)*GH.cs}),GHM=ghC(6,6);
const GDEAD=[['ABEL MARROW, 1821','Gravedigger. Buried awake. He rang for nine nights.','crouch'],['JOSIAH VOSS, 1921','He took the first coin. They locked him in with the rest.','stand'],['PRYCE, 1962','Watchman. He thought it was a dog.','press'],['REED, 1962','Watchman, down below. He followed the lanterns.','hang'],['LUSK, 1979','Watchman. He stopped to tie his boot.','stand'],['MARGARET, 1986','She read the book. This was her house.','woman'],['ANNIE, 1987','Nine years old. She rang back.','child'],['OKAFOR, 1998','Watchman. He went alone, and he sang so he would not be afraid.','press'],['ORTIZ, 2003','Watchman, down below. He nearly made the gate.','fall'],['HALE, 2011','Watchman. She heard her own voice call her.','press'],['KOWALSKI, 2011','Watchman. The last name in the book.','hang']];
(function(){const G=new T.Group();G.visible=false;scene.add(G);GH.g=G;const N=GH.n,cs=GH.cs,h=GH.h,W=N*cs,X=GH.x0,Z=GH.z0;
 const brass=new T.MeshStandardMaterial({color:0x7a5c2c,metalness:.75,roughness:.42}),dark=new T.MeshStandardMaterial({map:TR.map,color:0x3c3a38,metalness:.6,roughness:.6}),wood=new T.MeshStandardMaterial({map:TW,color:0x3e2c20,roughness:.75});GH.m={brass,dark,wood};surf(brass,'metal');surf(dark,'metal');surf(wood,'wood');
 // glass: dirty, scratched, and written on
 const pane=k=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='rgba(96,128,124,.13)';x.fillRect(0,0,512,512);for(let i=0;i<70;i++){x.strokeStyle='rgba(190,220,210,'+rr(.04,.16)+')';x.lineWidth=rr(.5,2);x.beginPath();const a=R()*512,b=R()*512;x.moveTo(a,b);x.lineTo(a+rr(-60,60),b+rr(-60,60));x.stroke();}
  for(let i=0;i<14;i++){const g=x.createRadialGradient(0,0,2,0,0,rr(30,90));g.addColorStop(0,'rgba(60,70,56,.22)');g.addColorStop(1,'rgba(60,70,56,0)');x.save();x.translate(R()*512,R()*512);x.fillStyle=g;x.fillRect(-90,-90,180,180);x.restore();}
  if(k){x.fillStyle='rgba(90,8,4,.55)';[[120,150],[350,330]].forEach(q=>{x.beginPath();x.ellipse(q[0],q[1],20,24,0,0,7);x.fill();for(let f=0;f<5;f++){x.beginPath();x.ellipse(q[0]-24+f*12,q[1]-38-(f%4)*4,5,17,(f-2)*.14,0,7);x.fill();}x.fillRect(q[0]-8,q[1]+10,4,rr(40,90));});}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.12,metalness:.1,emissive:0x0c1614,side:T.DoubleSide});};
 const NE=N*(N-1)*2,box=new T.BoxGeometry(1,1,1);
 // wallpaper, panelling, pictures, doors, books: an old family house
 const mk=(w,f)=>{const c=document.createElement('canvas');c.width=w;c.height=512;f(c.getContext('2d'),w,512);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return new T.MeshStandardMaterial({map:t,roughness:.8});};
 const paper=(x,w,s)=>{x.fillStyle='#4b2a26';x.fillRect(0,0,w,s);for(let i=0;i<w;i+=64){x.fillStyle='rgba(20,8,8,.25)';x.fillRect(i,0,32,s);}x.strokeStyle=x.fillStyle='rgba(190,150,90,.34)';x.lineWidth=2;for(let i=16;i<w;i+=32)for(let j=20;j<330;j+=52){const y=j+((i-16)/32%2)*26;x.beginPath();x.ellipse(i,y,5,11,0,0,7);x.stroke();x.beginPath();x.arc(i-8,y+13,6,3.4,6.2);x.arc(i+8,y+13,6,3.2,6);x.stroke();}for(let i=0;i<7;i++){const y=R()*200,q=R()*w,G2=x.createLinearGradient(0,y,0,y+rr(90,200));G2.addColorStop(0,'rgba(10,6,3,.5)');G2.addColorStop(1,'rgba(10,6,3,0)');x.fillStyle=G2;x.fillRect(q,y,rr(4,26),200);}speck(x,Math.max(w,s),1300,['#1c0e0a','#5d3a30'],.35,3);};
 const wains=(x,w,s,n)=>{x.fillStyle='#2a160c';x.fillRect(0,340,w,s-340);for(let i=0;i<260;i++){x.fillStyle='rgba('+(R()<.5?'12,6,3':'84,48,26')+',.16)';x.fillRect(R()*w,340+R()*170,rr(20,90),1.5);}x.fillStyle='#3d2314';x.fillRect(0,336,w,14);x.fillStyle='#0f0703';x.fillRect(0,350,w,3);const pw=w/n;for(let i=0;i<n;i++){x.strokeStyle='#0d0603';x.lineWidth=5;x.strokeRect(i*pw+12,370,pw-24,112);x.strokeStyle='rgba(130,80,44,.5)';x.lineWidth=2;x.strokeRect(i*pw+17,375,pw-34,102);}x.fillStyle='#1a0d06';x.fillRect(0,496,w,16);};
 const face=(x,X2,Y,S2,k)=>{x.fillStyle='#6b4a20';x.fillRect(X2-S2*.62,Y-S2*.8,S2*1.24,S2*1.6);x.strokeStyle='#c29a4c';x.lineWidth=3;x.strokeRect(X2-S2*.57,Y-S2*.75,S2*1.14,S2*1.5);x.fillStyle='#15100c';x.fillRect(X2-S2*.48,Y-S2*.65,S2*.96,S2*1.3);x.fillStyle='#070505';x.beginPath();x.ellipse(X2,Y+S2*.6,S2*.38,S2*.4,0,3.14,6.28);x.fill();x.fillStyle=k?'#8a7c68':'#a08c74';x.beginPath();x.ellipse(X2,Y-S2*.08,S2*.18,S2*.26,0,0,7);x.fill();x.fillStyle='#050303';[-1,1].forEach(e=>{x.beginPath();x.ellipse(X2+e*S2*.07,Y-S2*.12,S2*.04,S2*(k?.06:.035),0,0,7);x.fill();});x.beginPath();x.ellipse(X2,Y+S2*.07,S2*(k?.05:.06),S2*(k?.09:.012),0,0,7);x.fill();};
 const wallM=[0,1].map(k=>mk(512,(x,w,s)=>{paper(x,w,s);wains(x,w,s,4);if(k)[[256,170,120]].forEach(q=>face(x,q[0],q[1],q[2],1));else{face(x,150,150,74,0);face(x,360,175,88,1);}}));
 const doorM=mk(400,(x,w,s)=>{x.fillStyle='#331a0d';x.fillRect(0,0,w,s);for(let i=0;i<500;i++){x.fillStyle='rgba('+(R()<.5?'10,5,2':'96,54,28')+',.14)';x.fillRect(R()*w,R()*s,2,rr(30,140));}[0,1].forEach(q=>{[[24,130],[190,100],[320,160]].forEach(z=>{const X2=q*w/2+26;x.strokeStyle='#0b0502';x.lineWidth=7;x.strokeRect(X2,z[0],w/2-52,z[1]);x.strokeStyle='rgba(150,92,50,.5)';x.lineWidth=2;x.strokeRect(X2+6,z[0]+6,w/2-64,z[1]-12);});x.fillStyle='#b48c40';x.beginPath();x.arc(w/2+(q?14:-14),306,8,0,7);x.fill();});x.fillStyle='#060301';x.fillRect(w/2-2,0,4,s);});
 const bookM=mk(512,(x,w,s)=>{x.fillStyle='#0c0603';x.fillRect(0,0,w,s);for(let j=0;j<6;j++){let i=12;while(i<w-20){const b=rr(9,24),q=rr(48,68);if(R()<.93){x.fillStyle=['#3e1412','#1c2a22','#2c2415','#1a1c30','#4a3a1e','#241010'][R()*6|0];x.fillRect(i,j*84+76-q,b-1,q);x.fillStyle='rgba(200,160,80,.4)';x.fillRect(i+1,j*84+88-q,b-3,2);x.fillRect(i+1,j*84+62,b-3,2);}i+=b;}x.fillStyle='#371d0f';x.fillRect(0,j*84+76,w,9);}x.fillStyle='#371d0f';x.fillRect(0,0,10,s);x.fillRect(w-10,0,10,s);});
 const stubM=mk(64,(x,w,s)=>{paper(x,w,s);wains(x,w,s,1);x.fillStyle='rgba(12,5,4,.42)';x.fillRect(0,0,w,s);}),maho=surf(new T.MeshStandardMaterial({map:TW,color:0x6a3a20,roughness:.74}),'wood');surf(stubM,'paper',{s:1.5,h:1.4,g:.5,c:.5});wallM.forEach(m=>surf(m,'paper',{s:1.5,h:1.4,g:.5,c:.5}));surf(doorM,'wood',{h:.8});surf(bookM,'cloth',{s:6,h:.6,g:.4});GH.m.maho=maho;
 GH.OW=2.3;GH.OH=2.32;const wallP=mk(512,(x,w,s)=>{paper(x,w,s);wains(x,w,s,4);});GH.m.pic=mk(400,(x,w,s)=>{x.fillStyle='#0d0a07';x.fillRect(0,0,w,s);const q=x.createRadialGradient(200,210,30,200,230,300);q.addColorStop(0,'rgba(80,58,34,.75)');q.addColorStop(1,'rgba(10,6,4,0)');x.fillStyle=q;x.fillRect(0,0,w,s);x.fillStyle='#080607';x.beginPath();x.ellipse(200,530,170,190,0,3.14,6.29);x.fill();x.fillStyle='#b8a890';x.beginPath();x.moveTo(170,352);x.lineTo(200,400);x.lineTo(232,352);x.fill();const f=x.createRadialGradient(185,200,10,200,225,120);f.addColorStop(0,'#b59a7c');f.addColorStop(.7,'#7d6248');f.addColorStop(1,'#2e2018');x.fillStyle=f;x.beginPath();x.ellipse(200,230,82,118,0,0,7);x.fill();x.fillStyle='#120b07';x.beginPath();x.ellipse(200,150,92,64,0,3.05,6.4);x.fill();[-1,1].forEach(e=>{const g2=x.createRadialGradient(200+e*34,215,2,200+e*34,215,26);g2.addColorStop(0,'#000');g2.addColorStop(.6,'rgba(8,4,3,.95)');g2.addColorStop(1,'rgba(20,10,6,0)');x.fillStyle=g2;x.fillRect(170+e*34,185,60,60);x.fillStyle='rgba(230,214,190,.8)';x.fillRect(199+e*34,213,3,3);});x.strokeStyle='#1c0f0a';x.lineWidth=5;x.beginPath();x.moveTo(166,300);x.quadraticCurveTo(200,292,234,300);x.stroke();x.strokeStyle='rgba(20,12,8,.35)';x.lineWidth=1;for(let i=0;i<60;i++){x.beginPath();const a=R()*w,b=R()*s;x.moveTo(a,b);x.lineTo(a+rr(-26,26),b+rr(-26,26));x.stroke();}});GH.m.paper=mk(512,(x,w,s)=>{x.save();x.scale(1,s/336);paper(x,w,336);x.restore();});GH.im=[pane(0),pane(1),wallM[1],wallP,doorM,bookM].map((m,k)=>{const im=new T.InstancedMesh(k<2?new T.PlaneGeometry(1,1):box,m,NE);if(k>1)m.color.setHex(0x8c7a74);im.frustumCulled=false;im.receiveShadow=k>1;im.renderOrder=k<2?3:0;G.add(im);return im;});
 GH.stub=new T.InstancedMesh(box,stubM,NE*2);GH.lint=new T.InstancedMesh(box,new T.MeshStandardMaterial({color:0x100705,roughness:.95}),NE);GH.rail=new T.InstancedMesh(box,maho,NE*4);GH.post=new T.InstancedMesh(new T.BoxGeometry(.24,h,.24),maho,(N+1)*(N+1));[GH.rail,GH.post,GH.stub,GH.lint].forEach(m=>{m.frustumCulled=false;m.receiveShadow=true;G.add(m);});
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(const d of [0,1]){const a=i+(d?0:1),b=j+(d?1:0);if(a>=N||b>=N)continue;const p=ghC(i,j),x=p.x+(d?0:cs/2),z=p.z+(d?cs/2:0),q={i,j,a,b,d,x,z,k:GH.ED.length,tp:0,kind:'free',y:0,want:0,b0:{x0:x-(d?cs/2:.07),x1:x+(d?cs/2:.07),z0:z-(d?.07:cs/2),z1:z+(d?.07:cs/2),off:true}};q.st=[-1,1].map(s=>{const w=(cs-GH.OW)/2,c=s*(cs-w)/2,X2=x+(d?c:0),Z2=z+(d?0:c),b={x0:X2-(d?w/2:.07),x1:X2+(d?w/2:.07),z0:Z2-(d?.07:w/2),z1:Z2+(d?.07:w/2),off:true};boxes.push(b);return b;});boxes.push(q.b0);GH.ED.push(q);}
 GH.at={};GH.ED.forEach(e=>{GH.at[CAT.key(e.i,e.j,e.a,e.b)]=e;});
 // shell
 const pl=(w,d,x,y,z,rx,ry,m,u)=>{const g=new T.PlaneGeometry(w,d),a=g.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,a.getX(i)*w/u,a.getY(i)*d/u);const q=new T.Mesh(g,m);q.rotation.set(rx,ry,0);q.position.set(x,y,z);q.receiveShadow=true;G.add(q);return q;};
 const tile=tex(512,(x,s)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=((i+j)%2?20:44)+rr(-5,5)|0;x.fillStyle='rgb('+v+','+v+','+(v*.95|0)+')';x.fillRect(i*s/4,j*s/4,s/4,s/4);}speck(x,s,2200,['#0a0a09','#3a3630','#201410'],.5,3);x.strokeStyle='#050505';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*s/4,0);x.lineTo(i*s/4,s);x.moveTo(0,i*s/4);x.lineTo(s,i*s/4);x.stroke();}for(let i=0;i<7;i++){x.fillStyle='rgba(50,8,4,.35)';x.beginPath();x.ellipse(R()*s,R()*s,rr(12,50),rr(6,26),R()*3,0,7);x.fill();}},1);tile.wrapS=tile.wrapT=T.RepeatWrapping;
 const parq=tex(512,(x,s)=>{for(let i=0;i<8;i++)for(let j=0;j<4;j++){const v=rr(.7,1.15);x.fillStyle='rgb('+(74*v|0)+','+(42*v|0)+','+(24*v|0)+')';const o=(i%2)*s/8;x.fillRect((j*s/4+o)%s,i*s/8,s/4,s/8);x.fillRect((j*s/4+o)%s-s,i*s/8,s/4,s/8);x.fillStyle='#120804';x.fillRect((j*s/4+o)%s,i*s/8,3,s/8);}for(let i=0;i<8;i++){x.fillStyle='#120804';x.fillRect(0,i*s/8,s,3);}for(let i=0;i<700;i++){x.fillStyle='rgba(10,5,2,.14)';x.fillRect(R()*s,R()*s,rr(20,90),1.5);}},1);parq.wrapS=parq.wrapT=T.RepeatWrapping;
 pl(W,W,X+W/2,.02,Z+W/2,-Math.PI/2,0,surf(new T.MeshStandardMaterial({map:parq,roughness:.5,metalness:.05}),'plain',{s:.9,h:1.6,g:.6,c:.45}),1.6);pl(cs*3,cs*3,X+W/2,.03,Z+W/2,-Math.PI/2,0,surf(new T.MeshStandardMaterial({map:tile,roughness:.34,metalness:.15}),'stone',{s:.7,h:.5,g:.6,c:.7}),3.2);
 const plas=tex(256,(x,s)=>{x.fillStyle='#6a6052';x.fillRect(0,0,s,s);speck(x,s,900,['#4a4236','#7a7060'],.4,4);for(let i=0;i<5;i++){const a=R()*s,b=R()*s,q=x.createRadialGradient(a,b,4,a,b,rr(30,70));q.addColorStop(0,'rgba(50,30,12,.5)');q.addColorStop(1,'rgba(50,30,12,0)');x.fillStyle=q;x.fillRect(0,0,s,s);}},1);plas.wrapS=plas.wrapT=T.RepeatWrapping;pl(W,W,X+W/2,h,Z+W/2,Math.PI/2,0,surf(new T.MeshStandardMaterial({map:plas,color:0x6a6058,roughness:1}),'stone',{s:.6,h:1,g:.7,c:.9}),3.2);
 const shell=mk(512,(x,w,s)=>{paper(x,w,s);wains(x,w,s,4);});shell.color.setHex(0x8c7a74);shell.map.wrapS=T.RepeatWrapping;
 // tall windows with curtains, and the front door you came in by
 {const w=new T.Group(),gl=new T.MeshBasicMaterial({map:nightTex()}),cu=new T.MeshStandardMaterial({map:clothT,color:0x5a1614,roughness:1});const win=(x,z,ry)=>{const q=new T.Group();q.add(bx(1.2,1.9,.03,0,1.65,.02,gl));[-.62,0,.62].forEach(a=>q.add(bx(.07,2,.08,a,1.65,.04,maho)));[.7,1.65,2.62].forEach(b=>q.add(bx(1.3,.07,.08,0,b,.04,maho)));[-.72,.72].forEach(a=>{for(let k=0;k<4;k++)q.add(bx(.1,2.45,.08+(k%2)*.05,a+(k-1.5)*.1,1.55,.1,cu));});q.add(bx(1.9,.06,.06,0,2.8,.13,brass));q.position.set(x,0,z);q.rotation.y=ry;w.add(q);(GH.wins=GH.wins||[]).push({x,z,ry});};
  for(let k=1;k<N;k+=2){const a=(k+.5)*cs;win(X+a,Z,0);win(X+W,Z+a,-Math.PI/2);if(Math.abs(k-6)>1)win(X+a,Z+W,Math.PI);}
  const fd=new T.Group();fd.add(bx(1.9,2.4,.1,0,1.2,0,doorM));[-1.02,1.02].forEach(a=>fd.add(bx(.16,2.6,.18,a,1.3,.02,maho)));fd.add(bx(2.3,.2,.2,0,2.6,.02,maho));fd.position.set(X+6.5*cs,0,Z+W-.03);fd.rotation.y=Math.PI;G.add(ghMerge(w));}
 [[W/2,0,0],[W/2,W,Math.PI],[0,W/2,Math.PI/2],[W,W/2,-Math.PI/2]].forEach(q=>pl(W,h,X+q[0],h/2,Z+q[1],0,q[2],shell,3));boxes.push({x0:X-.5,x1:X,z0:Z-.5,z1:Z+W+.5},{x0:X+W,x1:X+W+.5,z0:Z-.5,z1:Z+W+.5},{x0:X-.5,x1:X+W+.5,z0:Z-.5,z1:Z},{x0:X-.5,x1:X+W+.5,z0:Z+W,z1:Z+W+.5});
 BLD.push({x0:X-1,x1:X+W+1,z0:Z-1,z1:Z+W+1,cat:1});
 // cogs in the ceiling, turning when the walls move
 const cog=(r,n)=>{const s=new T.Shape();for(let i=0;i<n*4;i++){const a=i/(n*4)*6.283,q=(i%4<2)?r:r*.86;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}const o=new T.Path();o.absarc(0,0,r*.55,0,6.283,true);s.holes.push(o);const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false});g.rotateX(Math.PI/2);return g;};
 const cg=[cog(.9,14),cog(.55,10)];GH.cogs=[];for(let i=0;i<7;i++){const m=new T.Mesh(cg[i%2],brass);m.position.set(GHM.x+Math.sin(i*.9)*(i?1.3:0),h-.03-(i%2)*.09,GHM.z+Math.cos(i*.9)*(i?1.3:0));m.userData.v=(i%2?-1.6:1);G.add(m);GH.cogs.push(m);}
 // the heart of the house: rings inside rings, and the bell
 {const M2=new T.Group();M2.position.set(GHM.x,0,GHM.z);G.add(M2);GH.core=M2;M2.add(cyl(1.25,1.45,.3,0,.15,0,dark,24));M2.add(cyl(.9,1,.22,0,.4,0,brass,20));GH.rings=[1.28,1.08,.9].map((r,i)=>{const o=new T.Mesh(new T.TorusGeometry(r,.035,6,40),brass);o.position.y=1.72;M2.add(o);for(let k=0;k<8;k++){const b=bx(.05,.16,.09,Math.cos(k*.785)*r,Math.sin(k*.785)*r,0,brass);o.add(b);}return o;});
  const pr=[[.02,.5],[.1,.49],[.17,.42],[.2,.24],[.24,.1],[.34,0],[.36,-.03]].map(q=>new T.Vector2(q[0],q[1]));const be=new T.Group();be.position.set(0,2.15,0);const bm=new T.Mesh(new T.LatheGeometry(pr,22),new T.MeshStandardMaterial({color:0x9aa0a4,metalness:.9,roughness:.3,side:T.DoubleSide}));bm.position.y=-.55;be.add(bm);const cl=new T.Mesh(new T.SphereGeometry(.05,8,6),dark);cl.position.y=-.58;be.add(cl);M2.add(be);GH.bell=be;M2.add(cyl(.02,.02,.9,0,2.6,0,dark,6));
  GH.slots=[];for(let i=0;i<GH.need;i++){const a=i/GH.need*6.283,c=new T.Mesh(new T.CylinderGeometry(.085,.085,.02,16),new T.MeshStandardMaterial({color:0xe8ecf0,metalness:.8,roughness:.2,emissive:0x40484c}));c.position.set(Math.cos(a)*.72,.53,Math.sin(a)*.72);M2.add(c);GH.slots.push(c);}
  GH.cb={x:GHM.x,z:GHM.z,r:1.35};circles.push(GH.cb);}
 GH.hsd=(function(){const g=new T.Group();g.add(bx(1.25,2.3,.1,0,1.15,0,GH.m.wood));g.add(bx(.98,2.1,.14,0,1.05,.02,woodM));const k=new T.Mesh(new T.SphereGeometry(.045,8,6),brass);k.position.set(.38,1.02,.12);g.add(k);G.add(g);return g;})();
 GH.start={i:6,j:12};})();
GH.rugs=(function(){const t=tex(256,(x,s)=>{x.fillStyle='#4a1012';x.fillRect(0,0,s,s);x.strokeStyle='#a07c3c';x.lineWidth=5;x.strokeRect(12,12,s-24,s-24);x.lineWidth=2;x.strokeRect(26,26,s-52,s-52);for(let i=0;i<5;i++){x.beginPath();x.arc(s/2,s/2,18+i*17,0,7);x.stroke();}for(let i=0;i<12;i++){const a=i*.5236;x.beginPath();x.ellipse(s/2+Math.cos(a)*62,s/2+Math.sin(a)*62,8,18,a,0,7);x.stroke();}speck(x,s,2600,['#1c0606','#6a2a20'],.35,2);x.fillStyle='rgba(14,2,2,.5)';x.beginPath();x.ellipse(170,150,38,24,.5,0,7);x.fill();},1);const g=new T.PlaneGeometry(2.1,2.1);g.rotateX(-Math.PI/2);const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({map:t,roughness:1}),60);m.frustumCulled=false;m.receiveShadow=true;GH.g.add(m);return m;})();
const GPROP=[];(function(){const w=GH.m.maho,b=GH.m.brass,cl=new T.MeshStandardMaterial({map:clothT,color:0x3c1a18,roughness:1}),lm=new T.MeshBasicMaterial({color:0xffc888}),gn=new T.MeshStandardMaterial({color:0x1c2414,roughness:1}),F={
 lamp(g){g.add(cyl(.02,.02,.5,0,1.05,0,b,8));g.add(cyl(.12,.2,.2,0,1.38,0,lm,14));g.add(cyl(.3,.3,.04,0,.78,0,w,16));g.add(cyl(.04,.06,.76,0,.38,0,w,8));g.add(cyl(.18,.22,.04,0,.02,0,w,12));},
 clock(g){g.add(bx(.46,2.1,.3,0,1.05,0,w));g.add(bx(.56,.12,.36,0,2.14,0,w));const f=new T.Mesh(new T.CircleGeometry(.16,20),new T.MeshStandardMaterial({color:0xb8a888}));f.position.set(0,1.76,.16);g.add(f);g.add(bx(.26,.9,.02,0,1,.155,blackM));g.add(bx(.02,.6,.02,0,1.1,.17,b));},
 chair(g){g.add(bx(.7,.22,.62,0,.34,0,cl));g.add(bx(.7,.8,.16,0,.72,-.28,cl));[-.33,.33].forEach(x=>g.add(bx(.14,.36,.62,x,.52,0,cl)));[-.28,.28].forEach(x=>[-.24,.24].forEach(z=>g.add(bx(.06,.24,.06,x,.12,z,w))));},
 coat(g){g.add(cyl(.025,.035,1.8,0,.9,0,w,8));g.add(cyl(.2,.24,.04,0,.02,0,w,12));const n0=g.children.length;setTimeout(()=>{g.userData.old=g.children.slice(n0);(GH.coatG=GH.coatG||[]).push(g);},0);const c=new T.Mesh(org(new T.CylinderGeometry(.13,.3,1.15,12,6),.05,4,5),blackM);c.position.y=1.12;g.add(c);g.add(cyl(.12,.13,.12,0,1.86,0,blackM,12));g.add(cyl(.22,.22,.015,0,1.8,0,blackM,14));},
 table(g){g.add(bx(.8,.05,.4,0,.78,0,w));[-.35,.35].forEach(x=>[-.15,.15].forEach(z=>g.add(bx(.05,.76,.05,x,.38,z,w))));g.add(cyl(.07,.05,.26,0,.93,0,b,10));for(let i=0;i<6;i++){const q=cyl(.006,.008,.4,Math.sin(i)*.06,1.2,Math.cos(i*1.7)*.05,gn,4);q.rotation.set(rr(-.5,.5),0,rr(-.5,.5));g.add(q);}},
 piano(g){g.add(bx(1.1,1.15,.42,0,.57,-.05,w));g.add(bx(1.1,.07,.3,0,.7,.24,w));g.add(bx(1,.03,.16,0,.745,.28,new T.MeshStandardMaterial({color:0xb8ac90})));for(let i=0;i<12;i++)g.add(bx(.03,.04,.09,-.45+i*.082,.765,.25,blackM));}};
 const base={};Object.keys(F).forEach(k=>{const g=new T.Group();F[k](g);base[k]=ghMerge(g);});['lamp','lamp','lamp','lamp','lamp','lamp','lamp','clock','clock','clock','clock','chair','chair','chair','chair','chair','chair','coat','coat','coat','coat','table','table','table','table','table','piano','piano'].forEach(k=>{const g=base[k].clone();GH.g.add(g);const c={x:-999,z:-999,r:k==='piano'?.38:.3};circles.push(c);GPROP.push({k,g,c});});})();
function ghMerge(root){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),by=new Map();root.traverse(m=>{if(!m.isMesh)return;let g=m.geometry.clone();if(g.index)g=g.toNonIndexed();g.applyMatrix4(inv.clone().multiply(m.matrixWorld));if(!by.has(m.material))by.set(m.material,[]);by.get(m.material).push(g);});const o=new T.Group();by.forEach((L,mt)=>{const g=new T.BufferGeometry();[['position',3],['normal',3],['uv',2]].forEach(q=>{let n=0;L.forEach(k=>{n+=k.attributes.position.count*q[1];});const a=new Float32Array(n);let i=0;L.forEach(k=>{const s=k.attributes[q[0]];if(s)a.set(s.array,i);i+=k.attributes.position.count*q[1];});g.setAttribute(q[0],new T.BufferAttribute(a,q[1]));});const m=new T.Mesh(g,mt);m.receiveShadow=true;o.add(m);});return o;}
function ghFurnish(){const o=new T.Object3D(),free=[];for(let i=0;i<GH.n;i++)for(let j=0;j<GH.n;j++)if(!GH.own[i+','+j])free.push([i,j]);free.sort(()=>Math.random()-.5);for(let i=0;i<60;i++){const q=i<7?null:free[i-7];if(i<7&&GH.rl[i]&&i!==1){const c=ghC(GH.rl[i][0],GH.rl[i][1]);o.position.set(c.x+GH.cs/2,.035,c.z+GH.cs/2);o.scale.setScalar(2.1);}else if(q&&i<44){const c=ghC(q[0],q[1]);o.position.set(c.x,.032,c.z);o.scale.setScalar(1);}else o.scale.setScalar(0);o.updateMatrix();GH.rugs.setMatrixAt(i,o.matrix);}GH.rugs.instanceMatrix.needsUpdate=true;
 GPROP.forEach((p,i)=>{const q=free[i%free.length],c=ghC(q[0],q[1]),a=Math.random()<.5?-1:1,b=Math.random()<.5?-1:1,m=GH.cs/2-(p.k==='piano'?.62:.46);p.c.x=c.x+a*m;p.c.z=c.z+b*m;p.g.position.set(p.c.x,0,p.c.z);p.g.rotation.y=p.k==='piano'?(b>0?Math.PI:0):Math.atan2(-a,-b);});}
// ---- the furniture of rooms that do not stay the same ----
const RSET=[];(function(){const w=GH.m.maho,b=GH.m.brass,cl=new T.MeshStandardMaterial({map:clothT,color:0x9a948a,roughness:1}),rd=new T.MeshStandardMaterial({color:0x1a0403,roughness:.95}),add=(n,f)=>{const g=new T.Group();g.visible=false;GH.g.add(g);const s={n,g,up:null};f(g,s);RSET.push(s);};
 const chair=(x,z,ry,p)=>{const g=new T.Group();g.add(bx(.44,.05,.44,0,.46,0,w));g.add(bx(.44,.62,.05,0,.8,-.2,w));[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(q=>g.add(bx(.045,.46,.045,q[0],.23,q[1],w)));g.position.set(x,0,z);g.rotation.y=ry;p.add(g);(GH.chG=GH.chG||[]).push(g);return g;};GH.chair=chair;
 const table=(p,L)=>{const n0=p.children.length;setTimeout(()=>{(GH.tbG=GH.tbG||[]).push({g:p,m:p.children.slice(n0,n0+5)});},0);p.add(bx(1.1,.07,L,0,.78,0,w));[[-.45,-L/2+.1],[.45,-L/2+.1],[-.45,L/2-.1],[.45,L/2-.1]].forEach(q=>p.add(bx(.09,.78,.09,q[0],.39,q[1],w)));};
 const doll=(x,z,p,s)=>{const g=new T.Group(),sk=new T.MeshStandardMaterial({color:0xd8c8b0,roughness:.35});const hd=new T.Mesh(new T.SphereGeometry(.1,12,10),sk);hd.position.y=.42;g.add(hd);[-.035,.035].forEach(e=>{const q=new T.Mesh(new T.SphereGeometry(.02,8,6),blackM);q.position.set(e,.43,.088);g.add(q);});g.add(cyl(.05,.13,.3,0,.2,0,rd,10));g.position.set(x,s||0,z);p.add(g);g.userData.hd=hd;return g;};
 add('nursery',(g,s)=>{const cr=new T.Group();cr.add(bx(1,.05,1.6,0,.42,0,w));for(let i=0;i<11;i++)[-.5,.5].forEach(x=>cr.add(bx(.03,.6,.03,x,.72,-.78+i*.156,w)));[-.5,.5].forEach(x=>cr.add(bx(.05,.05,1.6,x,1.03,0,w)));cr.position.set(-1.5,0,-1.4);g.add(cr);const rc=chair(1.3,-1.2,.6,g);const ds=[doll(-.2,-1.9,g),doll(.4,-2,g),doll(1.9,.8,g),doll(-1.5,-1.4,g,.44)];s.up=t=>{rc.rotation.x=Math.sin(t*2.1)*.16;ds.forEach(d=>{d.rotation.y=Math.atan2(P.x-g.position.x-d.position.x,P.z-g.position.z-d.position.z);});};});
 add('dinner',(g,s)=>{table(g,3.2);for(let i=0;i<3;i++){chair(-.95,-1.1+i*1.1,Math.PI/2,g);chair(.95,-1.1+i*1.1,-Math.PI/2,g);}for(let i=0;i<6;i++)g.add(cyl(.13,.1,.02,i%2?.32:-.32,.83,-1.1+(i>>1)*1.1,cl,14));for(let i=0;i<3;i++)g.add(cyl(.02,.02,.22,0,.92,-1+i,cl,6));s.folk=[[-.95,-1.1,1.57],[.95,0,-1.57],[-.95,1.1,1.57],[0,-2.2,0]];});
 add('bedroom',(g,s)=>{g.add(bx(1.5,.4,2.1,0,.3,-1.2,w));g.add(bx(1.5,1.2,.08,0,.6,-2.25,w));const sh=new T.Mesh(org(new T.SphereGeometry(1,18,12),.05,3,3),cl);sh.scale.set(.42,.26,.95);sh.position.set(0,.58,-1.15);g.add(sh);g.add(bx(1.46,.1,2,0,.52,-1.2,cl));g.add(bx(.45,.55,.45,1.1,.27,-1.9,w));s.up=(t,dt,d)=>{if(d<2.3&&!s.f){s.f=1;s.ft=0;}if(s.f){s.ft+=dt;const q=s.ft;sh.scale.y=q<1.1?.26+Math.sin(q*9)*.03:Math.max(.01,.26-(q-1.1)*2);if(q>1.1&&s.f===1){s.f=2;try{sfx.breath();sfx.creak();}catch(e){}caption('something slides under the bed');}}};s.re=()=>{s.f=0;sh.scale.y=.26;};});
 add('figures',(g,s)=>{s.folk=[[-1.8,-1.8,0],[-.7,-2.1,0],[.5,-1.9,0],[1.7,-2,0],[-1.2,-.7,0],[1.1,-.6,0]];s.creep=1;});
 add('chairs',(g,s)=>{for(let i=0;i<9;i++){const a=i/9*6.283;chair(Math.sin(a)*1.9,Math.cos(a)*1.9,a+Math.PI,g);}const c=chair(0,0,0,g);s.up=()=>{c.rotation.y=Math.atan2(P.x-g.position.x,P.z-g.position.z);};});
 add('you',(g,s)=>{s.folk=[[0,-1.3,Math.PI]];s.folkYou=1;g.add(bx(.12,.2,.12,.8,.1,-.2,b));});
 add('ceiling',(g,s)=>{const u=new T.Group();u.rotation.z=Math.PI;u.position.y=GH.h;table(u,2.2);chair(-.95,0,Math.PI/2,u);chair(.95,.5,-Math.PI/2,u);chair(.95,-.6,-Math.PI/2,u);g.add(u);s.folk=[[-.95,.9,0,'flip']];});
 add('stairs',(g,s)=>{const q=new T.Group();for(let i=0;i<12;i++){q.add(bx(1.5,.25*(i+1),.3,0,.125*(i+1),1.2-i*.3,w));q.add(bx(.8,.012,.31,0,.25*(i+1)+.006,1.2-i*.3,rd));[-.72,.72].forEach(x=>q.add(bx(.04,.8,.04,x,.25*(i+1)+.4,1.2-i*.3,w)));}[-.72,.72].forEach(x=>{const b2=bx(.08,.08,4.7,x,2.42,-.45,w);b2.rotation.x=.695;q.add(b2);});g.add(ghMerge(q));s.cir=[0,-.6,1];});
 add('bath',(g,s)=>{const wh=new T.MeshStandardMaterial({color:0x34312a,roughness:.35}),wt=new T.MeshStandardMaterial({color:0x160403,roughness:.06,metalness:.4}),q=new T.Group();[-.4,.4].forEach(x=>q.add(bx(.08,.5,1.8,x,.42,-1,wh)));[-1.86,-.14].forEach(z=>q.add(bx(.88,.56,.08,0,.45,z,wh)));q.add(bx(.8,.06,1.7,0,.2,-1,wh));q.add(cyl(.02,.02,.5,0,.95,-1.86,b,8));q.add(bx(.6,.14,.45,1.8,.8,-1.6,wh));q.add(cyl(.07,.1,.75,1.8,.38,-1.6,wh,10));q.add(bx(.6,.8,.03,1.8,1.6,-2.2,b));g.add(ghMerge(q));const wa=bx(.74,.02,1.66,0,.56,-1,wt);g.add(wa);const h2=new T.Mesh(new T.SphereGeometry(.12,14,10),blackM);h2.position.set(0,.4,-1.5);g.add(h2);s.up=(t,dt,d)=>{const k=d<3.2&&d>1.9?1:0;h2.position.y+=((k?.63:.4)-h2.position.y)*dt*1.2;pulse(s,dt,1.6,()=>{if(d<8)try{tone({f:1300,f2:700,g:.12,dur:.09,dest:hsPan(g.position.x,.6,g.position.z)});}catch(e){}});};});
 add('parlour',(g,s)=>{const q=new T.Group(),br=new T.MeshStandardMaterial({color:0x0e0705,roughness:1});q.add(bx(1.9,1.3,.4,0,.65,-2.4,br));q.add(bx(2.2,.1,.55,0,1.34,-2.35,w));q.add(bx(.9,1,.06,0,2,-2.52,w));q.add(bx(1.8,.4,.8,0,.32,.3,rd));q.add(bx(1.8,.6,.18,0,.7,.7,rd));[-.85,.85].forEach(x=>q.add(bx(.18,.6,.8,x,.4,.3,rd)));g.add(ghMerge(q));g.add(bx(.9,.8,.42,0,.42,-2.39,blackM));const f=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xff7a28,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending}));f.position.set(0,.4,-2.1);g.add(f);s.folk=[[0,.35,Math.PI,'sit']];s.up=(t,dt)=>{f.scale.set(.9+sn(t*8,3)*.2,.7+sn(t*9,1)*.3,1);};});
 add('clocks',(g,s)=>{const ps=[];for(let i=0;i<7;i++){const c=new T.Group(),a=-1.2+i*.4;c.add(bx(.44,2,.28,0,1,0,w));const f=new T.Mesh(new T.CircleGeometry(.16,20),cl);f.position.set(0,1.68,.146);c.add(f);const p=new T.Group();p.position.set(0,1.4,.16);p.add(bx(.014,.55,.01,0,-.27,0,b));const d=cyl(.055,.055,.014,0,-.55,0,b,12);d.rotation.x=Math.PI/2;p.add(d);c.add(p);c.position.set(Math.sin(a)*2.3,0,-Math.cos(a)*2.3);c.rotation.y=-a;g.add(c);ps.push(p);}
  s.up=(t,dt,d)=>{const on=d>2.4;ps.forEach((p,i)=>{p.rotation.z=on?Math.sin(t*3.14+i*.35)*.2:0;});if(on&&d<9)pulse(s,dt,.5,()=>{try{nz({f:s.k?2300:1700,q:9,g:.3,dur:.03,dest:hsPan(g.position.x,1.6,g.position.z)});s.k=!s.k;}catch(e){}});if(!on&&!s.f){s.f=1;caption('every clock stops at once');}};s.re=()=>{s.f=0;};});
})();
// ---- the dead: the game's own people, frozen into place and turned to glass ----
function ghBake(root,pose){pose&&pose(1);root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),P2=[],I2=[],v=new T.Vector3();let n=0;root.traverse(m=>{if(!m.isSkinnedMesh||m.userData.shell!==undefined||!m.userData.bm)return;const g=m.geometry,c=g.attributes.position.count,mt=inv.clone().multiply(m.matrixWorld);m.skeleton.update();for(let i=0;i<c;i++){m.boneTransform(i,v);v.applyMatrix4(mt);P2.push(v.x,v.y,v.z);}if(g.index)for(let i=0;i<g.index.count;i++)I2.push(g.index.getX(i)+n);else for(let i=0;i<c;i++)I2.push(i+n);n+=c;});pose&&pose(0);if(!n)return null;const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P2,3));o.setIndex(I2);o.computeVertexNormals();return o;}
function ghGeos(){if(GH.geo)return true;if(!BM.crawler||BM.ppl.length<BMN()||!handFP)return false;const S0=(o,f)=>{const u=o.userData,sv=[u.ra,u.la,u.hd].map(q=>q&&q.rotation.clone());return on=>{if(on)f(u);else [u.ra,u.la,u.hd].forEach((q,i)=>{if(q)q.rotation.copy(sv[i]);});};};const pr=u=>{u.ra.rotation.set(-.5,.2,0);u.la.rotation.set(-.62,-.2,0);u.hd.rotation.set(.1,0,.35);},hg=u=>{u.ra.rotation.set(1.25,0,0);u.la.rotation.set(1.35,0,0);u.hd.rotation.set(.75,.2,.5);},st=u=>{u.ra.rotation.set(1.3,.1,0);u.la.rotation.set(1.25,-.1,0);u.hd.rotation.set(-.1,0,.6);};
 const v=root=>{const p=root.position.clone(),r=root.rotation.clone();root.position.set(0,0,0);root.rotation.set(0,0,0);return ()=>{root.position.copy(p);root.rotation.copy(r);};},b=(o,f)=>{const u=v(o),g=ghBake(o,f&&S0(o,f));u();return g;};
 const mp=()=>{const u=v(mon),a=rig.rotation.clone(),q=rig.position.clone(),hh=head.rotation.clone();rig.rotation.set(-.55,0,0);rig.position.set(0,.3,0);head.rotation.set(.5,0,.5);TL.pl=0;TL.S=null;tlDrive(0);const g=ghBake(mon);rig.rotation.copy(a);rig.position.copy(q);head.rotation.copy(hh);u();return g;};
 try{GH.geo={press:b(pl,pr),hang:b(pl,hg),stand:b(voss,st),crouch:mp(),fall:b(pl,hg),you:b(pl,st)};GH.geo.woman=GH.geo.child=GH.geo.press;}catch(e){console.error('ghosts',e);GH.geo={};}return true;}
const ghMat=()=>new T.MeshStandardMaterial({color:0xaab8b0,emissive:0x2a3e3a,roughness:.75,transparent:true,opacity:.2});
let RFOLK=[];
function ghFolk(r){r.fk.forEach(f=>{f.visible=f.userData.on=false;});const s=r.set;if(!s||!s.folk||!GH.geo||(GH.c<1&&(s.n==='dinner'||s.n==='parlour')))return;const mt=s.folkYou?GH.mYou:GH.mFolk;s.folk.forEach((q,i)=>{let f=r.fk[i];if(!f){f=new T.Mesh(GH.geo.stand,mt);f.castShadow=true;GH.g.add(f);r.fk.push(f);}f.material=mt;f.geometry=s.folkYou?GH.geo.you:(s.n==='dinner'?GH.geo.hang:[GH.geo.stand,GH.geo.you][i%2])||GH.geo.stand;f.visible=f.userData.on=true;f.rotation.set(0,q[2],0);f.position.set(r.x+q[0],0,r.z+q[1]);if(q[3]==='lie'){f.rotation.set(-Math.PI/2,0,q[2]);f.position.y=.16;}if(q[3]==='sit'){f.geometry=GH.geo.hang||f.geometry;f.position.y=.08;}if(q[3]==='flip'){f.rotation.z=Math.PI;f.position.y=GH.h;}});}
function ghDress(r){r.cir=r.cir||(()=>{const P9=GH.cpool||(GH.cpool=[]);let c=P9.find(c=>!GH.rooms.some(q=>q.cir===c));if(!c){c={x:-999,z:-999,r:1,mv:1};P9.push(c);MVC.push(c);}return c;})();const LV={figures:2,ceiling:3,you:4,stairs:1},used=GH.rooms.map(q=>q.set),o=r.anc?RSET.filter(s=>s.n===r.anc):RSET.filter(s=>!s.anc&&!used.includes(s)&&s!==r.last&&(LV[s.n]||0)<=GH.c);const s=o[(Math.random()*o.length)|0]||r.set;if(!s)return;if(r.set)r.set.g.visible=false;r.last=r.set;r.set=s;s.g.visible=true;s.g.position.set(r.x,0,r.z);s.g.rotation.y=0;if(s.re)s.re();const q=s.cir;r.cir.x=q?r.x+q[0]:-999;r.cir.z=q?r.z+q[1]:-999;r.cir.r=q?q[2]:1;ghFolk(r);}
// ---- laying out a new house each time ----
function ghBuild(){const N=GH.n,K=CAT.key,rn=a=>(Math.random()*a)|0,own={},id=(i,j)=>i+','+j;let ok=false;
 for(let tr=0;tr<400&&!ok;tr++){for(const k in own)delete own[k];for(let i=5;i<8;i++)for(let j=5;j<8;j++)own[id(i,j)]='mid';
  const rooms=[],rput=(i,j)=>{[0,1].forEach(a=>[0,1].forEach(b=>{own[id(i+a,j+b)]='r'+rooms.length;}));rooms.push([i,j]);};rput(5,11);rput(11,0);for(let t=0;t<300&&rooms.length<7;t++){const i=rn(N-1),j=rn(N-1);if([0,1].some(a=>[0,1].some(b=>own[id(i+a,j+b)])))continue;rput(i,j);}if(rooms.length<7)continue;
  const gs=[];for(let t=0;t<0;t++){const i=rn(N),j=rn(N);let bad=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const o=own[id(i+a,j+b)];if(o&&(o[0]==='g'||a===0||b===0))bad=true;}if(bad)continue;own[id(i,j)]='g'+gs.length;gs.push([i,j]);}const sf=[];for(let t=0;t<400&&sf.length<2;t++){const i=1+rn(N-2),j=sf.length?1+rn(4):8+rn(4);let bad=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if((a===0||b===0)&&own[id(i+a,j+b)])bad=true;if(bad)continue;own[id(i,j)]='s'+sf.length;const q=[[1,0],[-1,0],[0,1],[0,-1]][rn(4)];sf.push([i,j,i+q[0],j+q[1]]);}if(sf.length<2)continue;
  const par={},f=k=>{while(par[k]!==k)k=par[k];return k;};for(let i=0;i<N;i++)for(let j=0;j<N;j++)par[id(i,j)]=id(i,j);const join=(a,b)=>{const x=f(a),y=f(b);if(x===y)return false;par[x]=y;return true;};
  const free=[],door={};GH.ED.forEach(e=>{const A=id(e.i,e.j),B=id(e.a,e.b),a=own[A]||'',b=own[B]||'';e.sealed=false;if(a[0]==='g'||b[0]==='g'){e.kind='cell';e.want=0;}else if(/^s\d/.test(a)||/^s\d/.test(b)){e.kind='safe';const s=sf[+(/^s\d/.test(a)?a:b)[1]],o=/^s\d/.test(a)?B:A;e.want=o===id(s[2],s[3])?1:0;if(e.want)join(A,B);}else if(a&&a===b){e.kind='none';e.want=1;join(A,B);}else if(a[0]==='r'||b[0]==='r'){e.kind='room';e.want=0;(a[0]==='r'?[a]:[]).concat(b[0]==='r'?[b]:[]).forEach(r=>{if(!(a[0]==='r'&&b[0]==='r'))(door[r]=door[r]||[]).push(e);});}else{e.kind='free';e.want=0;free.push(e);}});
  let bad=false;for(let r=0;r<rooms.length;r++){const d=(door['r'+r]||[]).sort(()=>Math.random()-.5);if(d.length<2){bad=true;break;}d.slice(0,2).forEach(e=>{e.kind='door';e.want=1;join(id(e.i,e.j),id(e.a,e.b));});}if(bad)continue;
  free.sort(()=>Math.random()-.5).forEach(e=>{e.want=join(id(e.i,e.j),id(e.a,e.b))||Math.random()<.24?1:0;});
  const r0=f('6,12');ok=true;for(let i=0;i<N&&ok;i++)for(let j=0;j<N;j++)if((own[id(i,j)]||'')[0]!=='g'&&f(id(i,j))!==r0){ok=false;break;}
  if(ok){GH.safes=sf.map(s=>{const a=ghC(s[0],s[1]),b=ghC(s[2],s[3]);return{i:s[0],j:s[1],oi:s[2],oj:s[3],x:a.x,z:a.z,ox:b.x,oz:b.z,burn:80,lit:true};});GH.own=own;GH.gs=gs;GH.rl=rooms;}}
 if(!ok)return false;for(const k in GH.pass)delete GH.pass[k];GH.ED.forEach(e=>{e.y=e.want;e.b0.off=!!e.want;const q=Math.random();e.nr=false;e.hs=e.hs||0;e.tp=e.kind==='cell'?(e.k&1):e.kind==='safe'?2:e.kind==='room'?(q<.35?2:q<.65?3:5):q<.44?2:q<.60?3:q<.85?4:5;e.hole=0;if(e.want)GH.pass[K(e.i,e.j,e.a,e.b)]=1;});
 // posts and rails, but none inside a room or around the bell
 const o=new T.Object3D();let n=0;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const a=own[id(i-1,j-1)]||'',c=own[id(i,j)]||'',b=own[id(i-1,j)]||'',d=own[id(i,j-1)]||'';o.position.set(GH.x0+i*GH.cs,GH.h/2,GH.z0+j*GH.cs);o.rotation.set(0,0,0);o.scale.setScalar(a&&a===b&&b===c&&c===d?0:1);o.updateMatrix();GH.post.setMatrixAt(n++,o.matrix);}GH.post.instanceMatrix.needsUpdate=true;
 n=0;const put=(im,k,x,y,z,a,b2,c)=>{o.position.set(x,y,z);o.scale.set(a,b2,c);o.updateMatrix();im.setMatrixAt(k,o.matrix);};GH.ED.forEach((e,k)=>{const s=e.kind==='none'?0:1,D2=e.d,w=(GH.cs-GH.OW)/2,h=GH.h,T3=.13,ax=v=>D2?[e.x+v,e.z]:[e.x,e.z+v],sz=(l,y,t)=>D2?[l*s,y*s,t*s]:[t*s,y*s,l*s];[-1,1].forEach((q,i)=>{const p=ax(q*(GH.cs-w)/2);put(GH.stub,k*2+i,p[0],h/2,p[1],...sz(w,h,T3));e.st[i].off=!s;const c=ax(q*(GH.OW/2+.03));put(GH.rail,k*4+i,c[0],GH.OH/2,c[1],...sz(.09,GH.OH,.2));});put(GH.lint,k,e.x,(h+GH.OH)/2,e.z,...sz(GH.OW,h-GH.OH,T3));put(GH.rail,k*4+2,e.x,GH.OH+.05,e.z,...sz(GH.OW+.2,.11,.22));put(GH.rail,k*4+3,e.x,h-.05,e.z,...sz(GH.cs,.1,.22));});[GH.rail,GH.stub,GH.lint].forEach(m=>{m.instanceMatrix.needsUpdate=true;});ghFurnish();
 GH.ED.forEach(ghPane);GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});return true;}
const GO=new T.Object3D();function ghPane(e){const md=GH.hm&&e.nr&&e.tp>1;if(GH.hm&&e.nr)GH.hd=1;for(let k=0;k<GH.im.length;k++){const s=!md&&k===(e.tp===6?2:e.tp)&&e.y<.985?1:0,H2=GH.OH,W2=GH.OW;GO.position.set(e.x+(e.jit||0),H2/2-e.y*(H2+.05),e.z+(e.jit||0));GO.rotation.set(0,k<2&&!e.d?Math.PI/2:0,0);if(k<2)GO.scale.set(W2*s,H2*s,s);else GO.scale.set((e.d?W2:.1)*s,H2*s,(e.d?.1:W2)*s);GO.updateMatrix();GH.im[k].setMatrixAt(e.k,GO.matrix);}}
// close walls swap to the sculpted models, far ones stay simple, so it looks good and still runs fast
// which squares of the house can be seen from here: looks along 72 directions, walls stop it and glass does not
function ghSee(px,pz){const N=GH.n,cs=GH.cs,V=GH.vis=GH.vis||new Uint8Array(N*N);if(!GH.em){GH.em={};GH.ED.forEach(e=>{GH.em[e.i+','+e.j+','+e.d]=e;});}V.fill(0);const wall=e=>e&&e.kind!=='none'&&e.tp>1&&!e.hole&&e.y<.05,fx=(px-GH.x0)/cs,fz=(pz-GH.z0)/cs;
 for(let o=0;o<5;o++){const ox=Math.max(.02,Math.min(N-.02,fx+[0,.22,-.22,0,0][o])),oz=Math.max(.02,Math.min(N-.02,fz+[0,0,0,.22,-.22][o]));if(o&&(Math.floor(ox)!==Math.floor(fx)||Math.floor(oz)!==Math.floor(fz)))continue;
  for(let a=0;a<72;a++){const dx=Math.cos(a*.08727+.013),dz=Math.sin(a*.08727+.013);let i=Math.floor(ox),j=Math.floor(oz);const sx=dx>0?1:-1,sz=dz>0?1:-1,ax=Math.abs(1/dx),az=Math.abs(1/dz);let tx=(dx>0?i+1-ox:ox-i)*ax,tz=(dz>0?j+1-oz:oz-j)*az;
   for(let s=0;s<2*N;s++){V[i*N+j]=1;let e;if(tx<tz){e=GH.em[(sx>0?i:i-1)+','+j+',0'];i+=sx;tx+=ax;}else{e=GH.em[i+','+(sz>0?j:j-1)+',1'];j+=sz;tz+=az;}if(i<0||j<0||i>=N||j>=N||wall(e))break;}}}
 const W=GH.vd=GH.vd||new Uint8Array(N*N);W.set(V);for(const e of GH.ED){if(wall(e)||Math.hypot(e.x-px,e.z-pz)>8.5)continue;const a=e.i*N+e.j,b=e.a*N+e.b;if(e.a<0||e.b<0||e.a>=N||e.b>=N||e.i<0||e.j<0)continue;if(V[a])W[b]=1;if(V[b])W[a]=1;}}
const ghSeenC=(x,z,m,V)=>{const N=GH.n;V=V||GH.vis;if(!V)return true;const i0=Math.floor((x-m-GH.x0)/GH.cs),i1=Math.floor((x+m-GH.x0)/GH.cs),j0=Math.floor((z-m-GH.z0)/GH.cs),j1=Math.floor((z+m-GH.z0)/GH.cs);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)if(i<0||j<0||i>=N||j>=N||V[i*N+j])return true;return false;};
// people, monsters and furniture behind walls are left out of the picture
// inside the view, with room to spare for turning. m = how far the thing reaches from its centre
const FRU=new T.Frustum(),FRS=new T.Sphere(),FRM=new T.Matrix4(),FRD=new T.Vector3();
// the real shape of the view, tilted head and all. w widens it with distance, so nothing starts to exist while you can see it
function ghFru(){camera.updateMatrixWorld();FRM.multiplyMatrices(camera.projectionMatrix,FRM.copy(camera.matrixWorld).invert());FRU.setFromProjectionMatrix(FRM);}
function ghCone(x,z,m,px,pz,w){const d=Math.hypot(x-px,z-pz);if(d<m+1.2)return true;FRS.center.set(x,1.5,z);FRS.radius=Math.hypot(m,1.6)+d*w;return FRU.intersectsSphere(FRS);}
function ghDraw(){if(!GH.hm)return;ghFru();camera.getWorldDirection(FRD);const px=camera.position.x,pz=camera.position.z,L=GH.dl||(GH.dl={x:0,y:0,z:0,px:1e9,pz:0,f:0});
 if(!GH.hd&&FRD.x*L.x+FRD.y*L.y+FRD.z*L.z>.992&&Math.hypot(px-L.px,pz-L.pz)<.3&&Math.abs(camera.fov-L.f)<.6)return;GH.hd=0;L.x=FRD.x;L.y=FRD.y;L.z=FRD.z;L.px=px;L.pz=pz;L.f=camera.fov;
 const cR=[13,20,34][GQ],n=[0,0,0,0,0,0,0],o=GO;let nc=0;for(const e of GH.ED){if(!e.nr||!ghCone(e.x,e.z,1.7,px,pz,.17))continue;o.rotation.set(0,e.d?0:Math.PI/2,0);o.scale.setScalar(1);o.position.set(e.x,0,e.z);o.updateMatrix();if(Math.hypot(e.x-px,e.z-pz)<cR){GH.cs3.forEach(m=>m.setMatrixAt(nc,o.matrix));nc++;}if(e.tp<2||e.y>=.985)continue;o.position.set(e.x+(e.jit||0),-e.y*(GH.OH+.05),e.z+(e.jit||0));o.updateMatrix();const q=n[e.tp]++;GH.hm[e.tp].forEach(m=>m.setMatrixAt(q,e.npic&&(m.material===HMAT.canvas||m.material===HMAT.brass)?NOM:o.matrix));}
 GH.cs3.forEach(m=>{m.count=nc;m.instanceMatrix.needsUpdate=true;});for(let k=2;k<7;k++)GH.hm[k].forEach(m=>{m.count=n[k];m.visible=n[k]>0;m.instanceMatrix.needsUpdate=true;});}
// the graveyard is far away and cannot be seen from inside. Anything that has been moved since is left alone
let OUTL=null;function ghOut(){OUTL=[];const s=new T.Sphere(),hx=GH.x0+GH.n*GH.cs/2,hz=GH.z0+GH.n*GH.cs/2;for(const o of scene.children){if(!o.isMesh&&!o.isGroup||o===GH.g||o===mon||o===skyG)continue;let ok=true;const L=[];o.updateMatrixWorld(true);o.traverse(m=>{if(m.isLight||m.isInstancedMesh||m.isSkinnedMesh||m.isSprite||m.isPoints||m.isLine||m.isCamera)ok=false;else if(m.isMesh&&ok){if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();s.copy(m.geometry.boundingSphere).applyMatrix4(m.matrixWorld);if(!(Math.hypot(s.center.x-hx,s.center.z-hz)-s.radius>GH.n*GH.cs*.71+6))ok=false;}});if(ok)OUTL.push([o,o.position.x,o.position.z]);}}
const HID=[];function ghHide(){GH.fv=Math.atan(Math.tan(camera.fov*.00873)*camera.aspect);const cx=camera.position.x,cz=camera.position.z,ghSeen=(x,z,m)=>ghSeenC(x,z,m,GH.vd)&&ghCone(x,z,m,cx,cz,.12);HID.length=0;if(GH.g&&GH.g.visible)ghDraw();if(!GH.on||!GH.hm||HS.on||mode!=='play'||!GH.g.visible)return;const h=o=>{if(o&&o.visible){o.visible=false;HID.push(o);}};if(!OUTL)ghOut();for(const q of OUTL)if(q[0].visible&&q[0].position.x===q[1]&&q[0].position.z===q[2])h(q[0]);if(!ghSeen(mon.position.x,mon.position.z,1.7))h(mon);GH.cells.forEach(c=>{if(c.m&&!ghSeen(c.x,c.z,1))h(c.m);});GPROP.forEach(p=>{if(!ghSeen(p.c.x,p.c.z,1.2))h(p.g);});GH.rooms.forEach(r=>{if(r.set&&!ghSeen(r.x,r.z,GH.cs*1.4)){h(r.set.g);r.fk.forEach(h);}});}
function ghShow(){for(const o of HID)o.visible=true;HID.length=0;}
function ghLod(force,px,pz){if(!GH.hm)return;px=px===undefined?(EYV.on?mon.position.x:P.x):px;pz=pz===undefined?(EYV.on?mon.position.z:P.z):pz;const c=Math.round(px/.4)+','+Math.round(pz/.4),n9=performance.now();if(force||c!==GH.lc||GH.mv>0&&n9-(GH.lt9||0)>250){GH.lc=c;GH.lt9=n9;ghSee(px,pz);const R2=[24,34,60][GQ],V=GH.vd,N=GH.n;let ch=false;GH.ED.forEach(e=>{const d9=Math.hypot(e.x-px,e.z-pz),nr=e.kind!=='none'&&(d9<2.6||d9<R2&&(V[e.i*N+e.j]||V[e.a*N+e.b])>0);if(nr===!!e.nr&&!force)return;e.nr=nr;ch=true;ghPane(e);});if(ch){GH.hd=1;GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});}}}
const porT=new T.TextureLoader().load('models/portraits.jpg');porT.encoding=T.sRGBEncoding;porT.anisotropy=4;
function porMat(m){m.color.setRGB(.95,.9,.84);m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_INSTANCING\nvec2 pq=vec2(instanceMatrix[3].x*.373+normal.z*.27,instanceMatrix[3].z*.291-normal.z*.21);\n#else\nvec2 pq=vec2(.1,.6);\n#endif\nvUv=clamp(vUv,vec2(.01),vec2(.99))*.5+.5*vec2(step(.5,fract(pq.x)),step(.5,fract(pq.y)));');};return m;}
const phoT=new T.TextureLoader().load('models/photo.jpg');phoT.encoding=T.sRGBEncoding;phoT.anisotropy=4;
const HWHAT={chair:{cloth:'leather'},coat:{plain:'wool'},shade:{plain:'wool'},stag:{plain:'cloth'}};const HMAT={};function hmMat(k){if(HMAT[k])return HMAT[k];const S3=(o)=>new T.MeshStandardMaterial(Object.assign({vertexColors:true},o));const m=k==='wood'?S3({map:TW,color:0x6a3a20,roughness:.66}):k==='paper'?S3({map:GH.m.paper.map,color:0x8c7a74,roughness:.8}):k==='canvas'?porMat(S3({map:porT,roughness:.86})):k==='brass'?S3({color:0x9a7434,metalness:.8,roughness:.34}):k==='iron'?S3({color:0x1c1c20,metalness:.7,roughness:.5}):k==='black'?new T.MeshStandardMaterial({color:0x020202,roughness:.3}):k==='wax'?S3({color:0x8a7a58,roughness:.5,emissive:0x2a1606}):k==='flame'?new T.MeshBasicMaterial({color:0xffb040}):k==='mirror'?new T.MeshStandardMaterial({color:0x1a2226,metalness:.95,roughness:.12}):k==='cloth'||k==='wool'||k==='burlap'?S3({color:0x8a8a8a,roughness:1}):k==='glass'?S3({color:0x9a9a9a,roughness:.14,metalness:.25}):k==='leather'?S3({color:0x8a8a8a,roughness:.52}):k==='stone'?S3({color:0x8a8a8a,roughness:.95}):k==='rubber'?S3({color:0xb0b0b0,roughness:.34}):k==='gold'?S3({color:0xe0a030,metalness:.85,roughness:.24,emissive:0x2a1800}):k==='paper2'?S3({color:0x8a8a8a,roughness:.95}):k==='photo'?S3({map:phoT,color:0x9a9a9a,roughness:.45}):S3({color:0x9a9a9a,roughness:.6});const sk={wood:'wood',paper:'paper',brass:'metal',iron:'metal',wax:'wax',cloth:'cloth',plain:'plain',wool:'cloth',burlap:'burlap',glass:'glass',leather:'leather',stone:'stone',rubber:'rubber',gold:'metal',paper2:'paper'}[k];if(sk)surf(m,sk,k==='stone'?{s:9,h:.35}:k==='gold'?{s:9,h:.8,g:.25}:null);return HMAT[k]=m;}
const NOM=new T.Matrix4().makeScale(0,0,0);const HGEO={};function hmGeo(n){if(HGEO[n])return HGEO[n];const D3=window.HMODELS&&window.HMODELS[n];if(!D3)return null;const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer);};const o=[];for(const mt in D3){const d=D3[mt],g=new T.BufferGeometry(),p=Float32Array.from(dec(d.p,Int16Array),v=>v/8000);let uv=Float32Array.from(dec(d.u,Int16Array),v=>v/4000);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(dec(d.n,Int8Array),v=>v/127),3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(dec(d.c,Uint8Array),3,true));g.setIndex(new T.BufferAttribute(dec(d.i,Uint16Array),1));o.push([g,hmMat(HWHAT[n]&&HWHAT[n][mt]||mt)]);}return HGEO[n]=o;}
function hmNew(n){const G=new T.Group();(hmGeo(n)||[]).forEach(q=>{const m=new T.Mesh(q[0],q[1]);m.receiveShadow=true;m.castShadow=['chair','wardrobe','doll','bed','clock','bath','fireplace','coat','peek'].includes(n)&&['wood','cloth','plain','wool','leather'].some(k=>q[1]===HMAT[k]);G.add(m);});const gs={chair:[1.25,1.2],wardrobe:[1.9,1.3],doll:[.6,.75],bed:[2.7,3],clock:[1,.9],bath:[2.2,1.3],fireplace:[2.7,1.2]}[n];if(gs)groundShadow(G,gs[0],gs[1]);return G;}
(function(){const s=document.createElement('script');s.src='models/h_house.js';s.onload=()=>{try{hmBuild();}catch(e){console.error('house models',e);}};document.head.appendChild(s);})();
// the hallways are part of the same house: same carved doors, same paper
function hallDress(){const H=hmSplit();if(!H)return;const leaf=(p,w)=>{p.children.slice().forEach(c=>p.remove(c));const g=new T.Group();H[0].forEach(q=>{const m=new T.Mesh(q[0],q[1]);m.position.x=1.15;g.add(m);});g.scale.set(w/1.15,.915,1);p.add(g);};INF.dr.forEach(d=>leaf(d.lf,.98));HS.closets.concat([HS.near.p,HS.far.p]).forEach(p=>leaf(p,.98));leaf(HS.bath.p,.88);
 const wm=HS.mats[0],t=GH.m.paper.map.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;wm.map=t;wm.color.setHex(0x9a8680);wm.needsUpdate=true;}
function hmBuild(){const NE=GH.ED.length,z=new T.Matrix4().makeScale(0,0,0),inst=n=>hmGeo(n).map(q=>{const m=new T.InstancedMesh(q[0],q[1],NE);m.count=0;m.frustumCulled=false;m.receiveShadow=true;GH.g.add(m);return m;});GH.hm=[null,null,inst('wall'),inst('faces'),inst('door'),inst('books'),inst('holew')];GH.cs3=inst('case');
 GPROP.forEach(p=>{if(p.k==='clock'||p.k==='chair'){while(p.g.children.length)p.g.remove(p.g.children[0]);p.g.add(hmNew(p.k));}if(p.k==='table'){const c=hmNew('candles');c.position.set(.22,.8,0);c.scale.setScalar(.8);p.g.add(c);}});
 const set=n=>RSET.find(s=>s.n===n),wipe=s=>s.g.children.slice().forEach(c=>{c.visible=false;}),put=(s,n,x,y,z2,ry,k)=>{const m=hmNew(n);m.position.set(x,y,z2);m.rotation.y=ry||0;m.scale.setScalar(k||1);s.g.add(m);return m;};
 {const s=set('bedroom');wipe(s);put(s,'bed',0,0,-1.45);put(s,'wardrobe',2.2,0,-1.9,-.5);put(s,'candles',-1.3,0,-2.2);}
 {const s=set('bath'),keep=s.g.children.slice(1);s.g.children[0].visible=false;put(s,'bath',0,0,-1,0,1.15);put(s,'mirror',1.9,1.5,-2.95+.0);s.mir=1;put(s,'candles',.9,0,-1.9,0,.8);}
 {const s=set('parlour'),f=s.g.children[2];wipe(s);if(f)f.visible=true;s.g.children.forEach(c=>{if(c.isSprite)c.visible=true;});put(s,'fireplace',0,0,-2.72);put(s,'stag',0,2.15,-2.95);put(s,'chair',0,0,.1,Math.PI);put(s,'chair',1.5,0,-.7,-2.2);put(s,'clock',-2.2,0,-2.7);}
 {const s=set('nursery');s.dl=[];wipe(s);s.g.children[0].visible=true;s.g.children[1].visible=true;[[-.2,-1.9],[.4,-2],[1.9,.8],[-1.5,-1.4,.44],[1.3,-1.15,.5],[.1,-2.4,0]].forEach(q=>{const d=put(s,'doll',q[0],q[2]||0,q[1],0,1.15);s.dl.push(d);});const up=s.up;s.up=(t,dt,d)=>{up(t,dt,d);s.dl.forEach(q=>{q.rotation.y=Math.atan2(P.x-s.g.position.x-q.position.x,P.z-s.g.position.z-q.position.z);});};}
 {const s=set('clocks');for(let i=0;i<7;i++){const a=-1.2+i*.4;put(s,'clock',Math.sin(a)*2.45,0,-Math.cos(a)*2.45,-a);}s.g.children.slice(0,7).forEach(c=>{c.visible=false;});}
 {const s=set('dinner');put(s,'candles',0,.82,0);}
 GH.chn=[0,1,2,3,4,5,6].map(()=>{const c=hmNew('chandelier');c.scale.setScalar(1.25);c.position.y=GH.h;c.visible=false;GH.g.add(c);return c;});GH.lc=null;later(400,ghWarm);GH.wdm=[0,1,2,3,4].map(()=>{const w=hmNew('wardrobe');w.visible=false;GH.g.add(w);return w;});GH.dollM=hmNew('doll');GH.dollM.scale.setScalar(1.25);GH.dollM.visible=false;GH.g.add(GH.dollM);
 GH.safeM=[0,1].map(()=>{const g=new T.Group();[[.9,.9],[-.95,.8],[.8,-.95],[-.9,-.9]].forEach((q,i)=>{const c=hmNew('candles');c.position.set(q[0],0,q[1]);c.rotation.y=i*1.4;c.scale.setScalar(1.15);g.add(c);});const ch=hmNew('chair');ch.position.set(0,0,-1);g.add(ch);const r2=new T.Mesh(new T.RingGeometry(1.28,1.4,48),new T.MeshStandardMaterial({color:0xb8b4aa,roughness:1}));r2.rotation.x=-Math.PI/2;r2.position.y=.04;g.add(r2);g.visible=false;GH.g.add(g);return g;});
 hallDress();ghItemBuild();anchorModels();figBuild();if(GH.gs)GH.ED.forEach(ghPane);if(GH.on){ghPlace();ghLod(true);}}
// ---- safe rooms, and wardrobes to hide in ----
const GBX=[0,1,2,3,4].map(()=>{const b={x0:-999,x1:-999,z0:-999,z1:-999,off:true};boxes.push(b);return b;});
function ghPlace(){(GH.safes||[]).forEach((s,i)=>{if(!GH.safeM)return;const m=GH.safeM[i];m.visible=true;m.position.set(s.x,0,s.z);m.rotation.y=Math.atan2(s.ox-s.x,s.oz-s.z);});if(GH.chn)GH.rooms.forEach((r,i)=>{const c=GH.chn[i];if(c){c.position.set(r.x,GH.h,r.z);c.visible=r.anc!=='cellar';}});
 if(GH.wd&&GH.wdm&&!GH.wdDone){GH.wdDone=1;const N=GH.n,cs=GH.cs,W=N*cs,o=[];for(let k=0;k<N;k+=2){const a=(k+.5)*cs;[[GH.x0+a,GH.z0+.3,0,k,0],[GH.x0+W-.3,GH.z0+a,-Math.PI/2,12,k],[GH.x0+a,GH.z0+W-.3,Math.PI,k,12]].forEach(q=>{if(GH.reach[q[3]+','+q[4]]&&!GH.own[q[3]+','+q[4]])o.push(q);});}o.sort(()=>Math.random()-.5);GH.wd.forEach((h,i)=>{const q=o[i],m=GH.wdm[i],b=GBX[i];if(!q){m.visible=false;h.hx=h.hz=h.ex=h.ez=-999;b.off=true;return;}const fx=Math.sin(q[2]),fz=Math.cos(q[2]);m.visible=true;m.position.set(q[0],0,q[1]);m.rotation.y=q[2];h.hx=q[0];h.hz=q[1];h.ex=q[0]+fx*1.05;h.ez=q[1]+fz*1.05;h.off=false;h.used=0;h.occ=Math.random()<.14;const wx=Math.abs(fz)>.5?.56:.28,wz=Math.abs(fz)>.5?.28:.56;Object.assign(b,{x0:q[0]-wx,x1:q[0]+wx,z0:q[1]-wz,z1:q[1]+wz,off:false});});}}
function ghSafe(dt){GH.safeIn=null;for(const s of GH.safes||[]){const inn=Math.hypot(P.x-s.x,P.z-s.z)<1.75&&Math.abs(P.x-s.x)<1.6&&Math.abs(P.z-s.z)<1.6;if(inn&&s.lit){s.burn-=dt;GH.safeIn=s;if(!s.seen){s.seen=1;msg('A SAFE ROOM. The salt keeps it out while the candles burn. You will wake up here.',6);try{tone({f:392,g:.09,dur:2.4});tone({f:523,g:.07,dur:2.6,at:.3});}catch(e){}}GH.save=s;P.stam=Math.min(1,(P.stam||0)+dt*.4);if(s.burn<14&&!s.w){s.w=1;msg('The candles are nearly out.',3);}if(s.burn<=0){s.lit=false;s.w=0;GH.safeIn=null;msg('The candles went out. It is not safe here any more.',4);try{nz({f:900,q:1,g:.5,dur:.5});}catch(e){}caption('something exhales in the doorway');}}else if(!inn){s.burn=Math.min(80,s.burn+dt*.7);if(!s.lit&&s.burn>45){s.lit=true;}}
  const m=GH.safeM&&GH.safeM[GH.safes.indexOf(s)];if(m&&s.fl!==s.lit){s.fl=s.lit;m.traverse(o=>{if(o.material===HMAT.flame)o.visible=s.lit;});}}
 if(GH.safeIn){const s=GH.safeIn;DIR.rest=Math.max(DIR.rest,6);if(M.state==='hunt'&&Math.hypot(mon.position.x-s.ox,mon.position.z-s.oz)<2.2){M.state='search';M.timer=7;M.center.set(s.ox,0,s.oz);M.target.copy(M.center);M.path=null;try{sfx.rattle();}catch(e){}caption('it cannot cross the salt');}const dx=mon.position.x-s.x,dz=mon.position.z-s.z;if(Math.abs(dx)<1.75&&Math.abs(dz)<1.75){mon.position.x=s.ox;mon.position.z=s.oz;}}}
// ---- scares that belong to a place. Each one has a reason, most of the time nothing happens, and they share one clock so they never pile up ----
const GSC={cd:26,pt:0,pe:null,n:0,mt:0,bt:0,run:null,march:0,grab:0,doll:null};
const gscOK=()=>dirOK()&&!EZ1&&!monDead&&!monIsClose(9)&&GSC.cd<=0&&!HS.on&&!GH.warn&&GH.mv<=0;
function gscDone(k){GSC.cd=rr(38,80)/SCARE;GSC.n++;dirCalm();DIR.big=Math.max(DIR.big,26);LIFE.t=Math.max(LIFE.t,9);}
(function(){const t=new T.TextureLoader().load('models/face.jpg');t.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.PlaneGeometry(.56,.74),new T.MeshBasicMaterial({map:t,color:0x8a7868,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));m.visible=false;m.renderOrder=4;GH.g.add(m);GSC.pic=m;})();
function updGsc(dt){GSC.cd-=dt;if(GD.turn&&GD.turn.done&&cnOK()&&!CN.st&&!GSC.pp){GSC.pt2=(GSC.pt2===undefined?5:GSC.pt2)-dt;if(GSC.pt2<=0){GSC.pt2=rr(7,14);if(peekStart())GSC.cd=Math.max(GSC.cd,12);}}const t=elapsed,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),ok=gscOK();
 // stare at a portrait and it becomes something else. Sometimes it gets out
 {let b=null;if(Math.abs(P.pitch)<.6)for(const e of GH.ED){if(e.tp!==2||e.want||e.y>0)continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d<3.3&&d>.6&&(dx*fx+dz*fz)/d>.95&&(!b||d<b.d))b={e,d};}
  const pc=GSC.pic;if(b&&(ok||GSC.pe===b.e)){if(GSC.pe!==b.e){GSC.pe=b.e;GSC.pt=0;GSC.pn=rr(1.3,5.2);GSC.pl=1;}GSC.pt+=dt;const e=b.e,s=e.d?Math.sign(P.z-e.z)||1:Math.sign(P.x-e.x)||1;pc.visible=GSC.pt>1;pc.position.set(e.x+(e.d?0:s*.13),1.62,e.z+(e.d?s*.13:0));pc.rotation.y=e.d?(s>0?0:Math.PI):s*Math.PI/2;pc.material.opacity=Math.min(.55,Math.max(0,(GSC.pt-1)/3.4));const k=1+Math.max(0,GSC.pt-GSC.pn+.5)*.3;pc.scale.setScalar(k);if(GSC.pt>1.05&&!GSC.ph){GSC.ph=1;preDip(.04,.4);}
   if(GSC.pt>GSC.pn){pc.visible=false;GSC.pe=null;GSC.ph=0;if(scareRoll(.5)){gscDone('portrait');anyFace();}else{gscDone('portrait');if(Math.random()<.5)GH.flash=.5;ambLevel(1,2);caption('the picture is only a picture');}}}else if(GSC.pe){GSC.pe=null;pc.visible=false;if(GSC.ph&&SCRL.late<=0&&Math.random()<.35){SCRL.late=rr(.4,2.6);SCRL.wait=3;}if(GSC.ph){GSC.ph=0;ambLevel(1,2);GSC.cd=Math.max(GSC.cd,8);}}}
 // the bathroom mirror, and the thing under the bed
 for(const r of GH.rooms){if(!r.in||!r.set)continue;const n=r.set.n;if(n==='bath'){const mx=r.x+1.9,mz=r.z-2.95,dx=mx-P.x,dz=mz-P.z,d=Math.hypot(dx,dz);const see=d<3.4&&(dx*fx+dz*fz)/d>.94;if(see&&(ok||GSC.mt>0)){GSC.mt+=dt;const pc=GSC.pic;if(GSC.mt>1.1){pc.visible=true;pc.position.set(mx,1.5,mz+.04);pc.rotation.y=0;pc.scale.setScalar(1);pc.material.opacity=Math.min(.8,(GSC.mt-1.1)*.9);}if(GSC.mt>(GSC.mn=GSC.mn||rr(1.5,4.6))){GSC.mt=0;GSC.mn=0;pc.visible=false;gscDone('mirror');if(scareRoll(.55)){if(Math.random()<.6)P.yaw+=Math.PI;anyFace();}}}else if(GSC.mt>0){GSC.mt=0;GSC.pic.visible=false;}}
  if(n==='bedroom'&&ok&&Math.hypot(P.x-r.x,P.z-(r.z-1.4))<1.75){GSC.bt+=dt;if(GSC.bt>1.5&&!r.bed){r.bed=1;GSC.bt=0;if(Math.random()<.7){GSC.grab=1.5;GSC.gx=P.x+(r.x-P.x)*.3;GSC.gz=P.z+(r.z-1.4-P.z)*.3;gscDone('bed');shakeT=.9;P.vx=P.vz=0;try{sfx.scare();sfx.creak();}catch(e){}jsFlash(0);setTimeout(()=>{const o=jsOverlay();o.style.transition='opacity .5s';o.style.opacity=0;},90);P.pitch=-.75;caption('A HAND, FROM UNDER THE BED');stat('scares',1);noiseLvl=.7;hear(P,9);}}}else if(n==='bedroom')GSC.bt=0;}
 if(GSC.grab>0){GSC.grab-=dt;const q=GSC.grab;gArm.visible=q>0;gArm.position.set(GSC.gx,q>1.3?-1+(1.5-q)/.2*1.05:q<.35?.05-(.35-q)*3:.05,GSC.gz);gArm.rotation.y=Math.atan2(P.x-GSC.gx,P.z-GSC.gz);if(q>.4){P.x+=(GSC.gx-P.x)*dt*.8;P.z+=(GSC.gz-P.z)*dt*.8;}if(q<=0)gArm.visible=false;}
 // something crosses the hallway ahead of you, too fast
 if(GSC.run){const q=GSC.run;q.t+=dt;const m=GSC.rm,k=q.t/.62;m.position.set(q.x+q.dx*(k*9.6-4.8),.02+Math.abs(Math.sin(k*19))*.07,q.z+q.dz*(k*9.6-4.8));m.rotation.set(0,Math.atan2(q.dx,q.dz),Math.sin(k*17)*.14);if(k>=1){m.visible=false;GSC.run=null;}}
 // the lights go out one by one, from the far end, towards you
 if(GSC.march>0){GSC.march+=dt;if(GSC.march>4.6){GSC.march=0;ambLevel(1,2);}else pulse(GSC,dt,.62,()=>{try{nz({f:2400,q:6,g:.5,dur:.05,dest:hsPan(P.x+fx*(9-GSC.march*2.4),2.4,P.z+fz*(9-GSC.march*2.4))});nz({type:'lowpass',f:160,g:.8,dur:.14});}catch(e){}});if(GSC.march>3.5&&!GSC.mk){GSC.mk=1;if(scareRoll(.5))setTimeout(()=>{if(dirOK()&&!monIsClose(6)){GSC.march=0;ambLevel(1,2);anyFace();}},rr(0,3200));}}
 // the doll: it only moves when you are not looking
 if(GSC.doll){const d=GSC.doll,m=GH.dollM,dx=d.x-P.x,dz=d.z-P.z,q=Math.hypot(dx,dz),see=q<13&&(dx*fx+dz*fz)/(q||1)>.55&&clearLine(P.x,P.z,P.x+dx*.86,P.z+dz*.86);d.t+=dt;m.visible=true;m.position.set(d.x,0,d.z);if(!see){m.rotation.y=Math.atan2(-dx,-dz);d.m+=dt;if(d.m>1.6&&q>1.5){d.m=0;const p=catPath(d.x,d.z,P.x,P.z);if(p&&p.length>2){const k=p[Math.min(2,p.length-2)];d.x=k.x;d.z=k.z;}else if(q>1.7){d.x=P.x+dx/q*1.35;d.z=P.z+dz/q*1.35;}d.st++;if(q<8)try{tone({f:1180,f2:1240,g:.05,dur:.12,dest:hsPan(d.x,.4,d.z)});tone({f:1480,f2:1400,g:.05,dur:.2,at:.14,dest:hsPan(d.x,.4,d.z)});}catch(e){}}}
  else{d.s+=dt;if(d.s<dt*1.5&&!GH.told.d){GH.told.d=1;later(900,()=>msg('That doll was in the nursery.',4));}if(q<2.3&&d.st>1){d.c+=dt;if(d.c>.9){m.visible=false;GSC.doll=null;if(gscOK()||GSC.cd<30){gscDone('doll');if(scareRoll(.55))anyFace();else{GH.flash=1.2;caption('a child, laughing, inside the wall');}}}}}
  if(d.t>95||GH.safeIn||M.state==='hunt'){GSC.doll=null;m.visible=false;}}
 if(ok&&GSC.cd<=0){pulse(GSC.k||(GSC.k={}),dt,2.6,()=>{if(Math.random()>.4+GH.c*.06)return;const a=[];const c=catCell(P.x,P.z),d=Math.abs(fx)>Math.abs(fz)?[Math.sign(fx),0]:[0,Math.sign(fz)],pq=[d[1],d[0]];let i=c[0],j=c[1];for(let k=1;k<5;k++){if(!GH.pass[CAT.key(i,j,i+d[0],j+d[1])])break;i+=d[0];j+=d[1];if(k>1&&GH.pass[CAT.key(i,j,i+pq[0],j+pq[1])]&&GH.pass[CAT.key(i,j,i-pq[0],j-pq[1])]){a.push(['run',ghC(i,j)]);break;}}
   if(GH.c>=1&&dirAhead(5))a.push(['march']);if(dirAhead(8.6)&&!GH.rooms.some(r=>r.in))a.push(['chalk'],['chalk']);if(!a.length||P.hidden)return;const q=a[(Math.random()*a.length)|0];if(q[0]==='chalk'){chalkStart();return;}if(q[0]==='run'&&GH.geo&&GH.geo.crouch){if(!GSC.rm){GSC.rm=new T.Mesh(GH.geo.crouch,new T.MeshStandardMaterial({color:0x2a211c,roughness:.7}));GH.g.add(GSC.rm);}const s=Math.random()<.5?1:-1;GSC.rm.visible=true;GSC.run={x:q[1].x,z:q[1].z,dx:pq[0]*s,dz:pq[1]*s,t:0};GSC.cd=rr(26,55)/SCARE;GSC.n++;try{for(let k=0;k<8;k++)nz({type:'lowpass',f:rr(300,620),g:.9,dur:.05,at:k*.07,dest:hsPan(q[1].x,.4,q[1].z)});sfx.sting(.8);}catch(e){}caption('something runs past');}else if(q[0]==='march'){GSC.march=.01;GSC.mk=0;gscDone('march');preDip(.03,.5);caption('a light bulb pops');}});}}
function gscReset(){figReset();if(DS.on)dsEnd();DS.gap=rr(45,100);DS.soon=0;PT.c=undefined;WIB.f=0;GSC.pic.material.blending=T.NormalBlending;GSC.pic.material.color.setHex(0x8a7868);Object.assign(WT,{on:0,cd:rr(60,95),force:0});FR.on=0;Object.assign(GSC,{cd:rr(20,34),pt:0,pe:null,n:0,mt:0,bt:0,run:null,march:0,grab:0,doll:null,mk:0,ph:0});GSC.pic.visible=false;if(GSC.rm)GSC.rm.visible=false;if(GH.dollM)GH.dollM.visible=false;gArm.visible=false;}
const GJ={};function ghJoined(){const N=GH.n;if(!GJ.nb){GJ.k=[];GJ.nb=[];GJ.full={};GJ.s=new Uint8Array(N*N);GJ.q=new Int16Array(N*N);for(let i=0;i<N;i++)for(let j=0;j<N;j++){GJ.k.push(i+','+j);GJ.full[i+','+j]=1;const L=[];for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){const a=i+d[0],b=j+d[1];if(a>=0&&b>=0&&a<N&&b<N)L.push(a*N+b,CAT.key(i,j,a,b));}GJ.nb.push(L);}}
 const S=GJ.s,Q=GJ.q,ps=GH.pass;S.fill(0);let n=0,h=0;Q[n++]=6*N+6;S[6*N+6]=1;while(h<n){const L=GJ.nb[Q[h++]];for(let m=0;m<L.length;m+=2)if(!S[L[m]]&&ps[L[m+1]]){S[L[m]]=1;Q[n++]=L[m];}}
 if(n===N*N)GH.reach=GJ.full;else{const o={};for(let m=0;m<n;m++)o[GJ.k[Q[m]]]=1;GH.reach=o;}return n;}
// ---- the last bell: the dead walk out and stand around it ----
function ghEndDead(){GH.cells.forEach(c=>{if(c.m)GH.g.remove(c.m);});GH.cells=[];if(!GH.geo)return;for(let i=0;i<9;i++){const a=i/9*6.283+.35,x=GHM.x+Math.sin(a)*4.1,z=GHM.z+Math.cos(a)*4.1;if(Math.hypot(x-P.x,z-P.z)<1.3)continue;const g=GH.geo[['press','stand','fall','you'][i%4]]||GH.geo.stand;if(!g)continue;const c={i,q:[0,0],x,z,px:x,pz:z,name:'',say:'',a:0,gone:false,t:0,has:false,m:new T.Mesh(g,new T.MeshStandardMaterial({color:0x141a18,emissive:0x040706,roughness:.95,transparent:true,opacity:.55}))};c.m.position.set(x,0,z);c.m.scale.setScalar([1,.94,.72][i%3]);c.m.renderOrder=2;GH.g.add(c.m);GH.cells.push(c);}}
// ---- the house changes wherever you are not looking ----
// true when the player could see this spot: inside the view with room to spare, and no wall in between
function ghEye(x,z,m,i,j,a,b){const d=Math.hypot(x-P.x,z-P.z);if(d<1.7)return true;ghFru();if(!ghCone(x,z,m,camera.position.x,camera.position.z,.3))return false;if(i===undefined)return ghSeenC(x,z,m);const V=GH.vis,N=GH.n;return !V||!!(V[i*N+j]||V[a*N+b]);}
const ghEyeE=e=>ghEye(e.x,e.z,1.3,e.i,e.j,e.a,e.b);
function ghSnap(e){e.y=e.want;e.fast=0;e.b0.off=!!e.want;ghPane(e);GH.lc=null;GH.hd=1;}
// open or close one wall, never cutting anything off
function ghFlip(e){if(e.want&&monOn(e))return false;const key=CAT.key(e.i,e.j,e.a,e.b);if(e.want){const all=ghJoined();delete GH.pass[key];if(ghJoined()<all){GH.pass[key]=1;ghJoined();return false;}e.want=0;e.tp=[2,2,3,3,4,4,5][(Math.random()*7)|0];}else{holesDrop(e);e.want=1;GH.pass[key]=1;ghJoined();}ghSnap(e);return true;}
// the door of the room you are in is suddenly in another wall
function ghDoorMove(r){const L=GD.list.filter(d=>d.e&&d.r===r&&!d.to&&d.a===0&&!d.b&&!ghEyeE(d.e)&&Math.hypot(d.e.x-mon.position.x,d.e.z-mon.position.z)>3.2);if(!L.length)return false;const d=L[(Math.random()*L.length)|0],e=d.e,F=GH.ED.filter(f=>{if(f.kind!=='room'||f.y!==f.want||f.want||ghEyeE(f))return false;const A=gdIn(r,f.i,f.j),B=gdIn(r,f.a,f.b);if(A===B)return false;const o=A?f.a+','+f.b:f.i+','+f.j;return !GH.own[o]&&GH.reach[o];});if(!F.length)return false;const f=F[(Math.random()*F.length)|0],k1=CAT.key(e.i,e.j,e.a,e.b),k2=CAT.key(f.i,f.j,f.a,f.b),all=ghJoined();delete GH.pass[k1];GH.pass[k2]=1;if(ghJoined()<all){GH.pass[k1]=1;delete GH.pass[k2];ghJoined();return false;}
 e.kind='room';e.want=0;e.gd=null;e.tp=[2,3,5][(Math.random()*3)|0];ghSnap(e);f.kind='door';f.want=1;f.gd=d;ghSnap(f);d.e=f;f.b0.off=false;d.g.position.set(f.x,0,f.z);d.g.rotation.y=f.d?0:Math.PI/2;gdSet(d);return true;}
function ghPropMove(){const p=GPROP[(Math.random()*GPROP.length)|0];if(!p||ghEye(p.c.x,p.c.z,.8))return false;const K2=Object.keys(GH.reach).filter(k=>!GH.own[k]);for(let t=0;t<8;t++){const q=K2[(Math.random()*K2.length)|0].split(',').map(Number),c=ghC(q[0],q[1]),a=Math.random()<.5?-1:1,b=Math.random()<.5?-1:1,m=GH.cs/2-(p.k==='piano'?.62:.46),x=c.x+a*m,z=c.z+b*m;if(ghEye(x,z,.8)||Math.hypot(x-P.x,z-P.z)<2.2||Math.hypot(x-mon.position.x,z-mon.position.z)<2||GPROP.some(o=>o!==p&&Math.hypot(o.c.x-x,o.c.z-z)<1.3))continue;p.c.x=x;p.c.z=z;p.g.position.set(x,0,z);p.g.rotation.y=p.k==='piano'?(b>0?Math.PI:0):Math.atan2(-a,-b);return true;}return false;}
const DRF={t:4,yaw:0,turn:0,rt:0,n:0,near:0};
function ghDrift(dt){if(GH.end||HS.on||mode!=='play'||!GH.vis)return;DRF.rt-=dt;const w=Math.abs(Math.atan2(Math.sin(P.yaw-DRF.yaw),Math.cos(P.yaw-DRF.yaw)));DRF.yaw=P.yaw;DRF.turn+=w;DRF.t-=dt;const big=DRF.turn>.95;if(DRF.t>0&&!(big&&DRF.t<1))return;DRF.t=M.state==='hunt'?rr(1.8,2.8):rr(.7,1.4);DRF.turn=0;ghSee(P.x,P.z);for(const d of GD.list)if(fdIdle(d)&&fdBack(d))break;
 const mp=mon.position,ok=GH.ED.filter(e=>e.kind==='free'&&e.y===e.want&&!e.fast&&Math.hypot(e.x-mp.x,e.z-mp.z)>2.7&&!ghEyeE(e)),nr=ok.filter(e=>Math.hypot(e.x-P.x,e.z-P.z)<7).sort(()=>Math.random()-.5),fr=ok.filter(e=>!nr.includes(e)).sort(()=>Math.random()-.5);let k=0,cl=null;
 for(const e of nr.slice(0,big?6:3))if(ghFlip(e)){k++;cl=e;}for(const e of fr.slice(0,5))if(ghFlip(e))k++;
 const r=GH.rooms.find(q=>q.in);if(r&&!r.anc&&DRF.rt<=0&&!GH.safeIn){const d=Math.hypot(r.x-P.x,r.z-P.z);if(big&&Math.random()<.6&&ghDoorMove(r)){DRF.rt=rr(5,9);k++;}else if(d>1.75&&!ghEye(r.x,r.z,1.9)&&M.state!=='hunt'){DRF.rt=rr(6,10);ghDress(r);k++;}}
 const o=GH.rooms.filter(q=>!q.in&&!q.anc&&!ghEye(q.x,q.z,GH.cs*.9));if(o.length&&Math.random()<.5)ghDress(o[(Math.random()*o.length)|0]);if(Math.random()<.7)ghPropMove();if(Math.random()<.4)holesPick();
 if(k){ghJoined();M.pt=0;GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});DRF.n+=k;if(cl&&Math.random()<.05)smp('creak',.3,{dest:hsPan(cl.x,1.8,cl.z),rate:rr(.5,.8)});if(cl&&big&&!GH.told.v&&elapsed>14){GH.told.v=1;later(900,()=>msg('That wall was not there before. It only moves when you are not looking.',5.5));}}}
// ---- the walls move ----
function ghShift(n,snap){const all=ghJoined();let k=0;const E2=GH.ED.filter(e=>e.kind==='free').sort(()=>Math.random()-.5);for(const e of E2){if(k>=(n||30))break;if(Math.hypot(e.x-P.x,e.z-P.z)<2.3||Math.hypot(e.x-mon.position.x,e.z-mon.position.z)<2.6||ghEyeE(e))continue;const key=CAT.key(e.i,e.j,e.a,e.b);if(e.want){delete GH.pass[key];if(ghJoined()<all){GH.pass[key]=1;continue;}e.want=0;}else{e.want=1;GH.pass[key]=1;holesDrop(e);}k++;ghSnap(e);}ghJoined();M.path=null;GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});if(snap){holesPick();return;}GH.mv=2.2;M.frz=Math.max(M.frz||0,2.3);later(2300,()=>{if(GH.on&&!GH.end)holesPick();});shakeT=Math.max(shakeT,.5);if(SB.grind){for(let i=0;i<3;i++)smp('grind',1,{at:i*.55,rate:rr(.45,.7)});for(let i=0;i<5;i++)smp('creak',.9,{at:.2+i*.36,rate:rr(.4,.7)});smp('chain',.6,{at:.3,rate:.6});caption('gears, inside every wall');return;}
 try{for(let i=0;i<9;i++){nz({f:rr(300,900),q:3,g:.55,dur:.14,at:i*.2});nz({type:'lowpass',f:110,g:.6,dur:.25,at:i*.2+.06});}tone({f:44,f2:30,g:.6,dur:2.2});}catch(e){}caption('gears, inside every wall');}
function ghNear(i,j){let b=[i,j],bd=1e9;for(const k in GH.reach){const q=k.split(',').map(Number),d=Math.abs(q[0]-i)+Math.abs(q[1]-j);if(d<bd){bd=d;b=q;}}return ghC(b[0],b[1]);}
function ghWarm(){if(!GH.sel)return;if(!GH.geo&&!ghGeos()){setTimeout(ghWarm,500);return;}if(GH.warm)return;GH.warm=1;try{cnWarm();sackMan();}catch(e){}try{const vis=CAT.lights.filter(l=>l.L).map(l=>[l.L,l.L.visible]),gv=GH.g.visible;GH.g.visible=true;vis.forEach(q=>{q[0].visible=true;});const y=[S].concat(scene.children.filter(o=>o.isInstancedMesh)).filter(o=>o.visible);y.forEach(o=>{scene.remove(o);});renderer.compile(scene,camera);const tx=new Set();GH.g.traverse(o=>{const m=o.material;if(m)['map','normalMap','roughnessMap'].forEach(k=>{if(m[k]&&m[k].image)tx.add(m[k]);});});tx.forEach(t=>renderer.initTexture(t));y.forEach(o=>scene.add(o));vis.forEach(q=>{q[0].visible=q[1];});GH.g.visible=gv;}catch(e){console.warn('warm',e);}}
function ghFar(){let b=null,bd=-1;for(const k in GH.reach){const q=k.split(',').map(Number),c=ghC(q[0],q[1]),d=Math.hypot(c.x-P.x,c.z-P.z)+Math.random()*8;if(d>bd){bd=d;b=c;}}return b||GHM;}
function ghAmb(){CAT.on=true;CAT.monIn=true;CAT.followT=0;UG.on=false;catAmb(true);scene.fog.density=.068;scene.fog.color.setHex(0x040202);GH.g.visible=true;if(!GH.out){GH.out=[S].concat(scene.children.filter(o=>o.isInstancedMesh)).filter(o=>o.visible);GH.out.forEach(o=>{o.visible=false;});}}
function ghStart(){if(!GH.sel||D.practice||D.tut||EZ1)return false;if(!ghBuild())return false;GH.sv={x0:CAT.x0,z0:CAT.z0,cs:CAT.cs,n:CAT.n,pass:CAT.pass,far:CAT.far,burned:CAT.burned,L:CAT.lights.map(l=>l.L&&l.L.position.clone())};if(!cutL.parent)scene.add(cutL);GH.on=true;Object.assign(CAT,{x0:GH.x0,z0:GH.z0,cs:GH.cs,n:GH.n,pass:GH.pass,burned:true});document.body.classList.add('ghm');
 Object.assign(GH,{c:0,end:0,mv:0,warn:0,sh:rr(30,40),rn:0,inf:0,infN:0,hsR:0,hsD:0,bang:rr(9,16),told:{},flash:0});ghAmb();ghJoined();ghGeos();GH.mFolk=GH.mFolk||new T.MeshStandardMaterial({color:0x120f0d,roughness:.95});GH.mYou=GH.mYou||new T.MeshStandardMaterial({color:0x0a0f1a,roughness:.95});
 const coins=[];GH.cells.forEach(c=>{if(c.m)GH.g.remove(c.m);if(c.coin)GH.g.remove(c.coin);});
 GH.cells=GH.gs.map((q,i)=>{const p=ghC(q[0],q[1]),d=GDEAD[i],c={i,q,x:p.x,z:p.z,name:d?d[0]:'THE NIGHT WATCHMAN, 1821',say:d?d[1]:'The cell is empty. The glass was broken from the inside.',a:0,gone:!d,t:0,has:coins.includes(i),px:p.x,pz:p.z};
  if(d&&GH.geo){const g=GH.geo[d[2]]||GH.geo.stand;if(g){c.m=new T.Mesh(g,ghMat());const k=d[2]==='child'?.72:d[2]==='woman'?.94:1;c.m.scale.setScalar(k);c.m.position.set(c.x,0,c.z);if(d[2]==='hang'){c.m.rotation.z=Math.PI;c.m.position.y=GH.h-.1;c.flip=1;}c.m.renderOrder=2;GH.g.add(c.m);}}
  if(c.has){c.coin=new T.Group();c.coin.add(cyl(.2,.26,.8,0,.4,0,GH.m.dark,10));const k=new T.Mesh(GH.slots[0].geometry,GH.slots[0].material);k.scale.setScalar(1.3);k.rotation.x=1.2;k.position.y=.95;c.coin.add(k);c.coin.userData.k=k;const g=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xcfe4ff,transparent:true,opacity:.55,depthWrite:false}));g.scale.set(1.1,1.1,1);g.position.y=.95;c.coin.add(g);const s=q[0]<6?.8:-.8;c.coin.position.set(c.x+s,0,c.z+(q[1]<6?.8:-.8));GH.g.add(c.coin);}return c;});
 GH.rooms.forEach(r=>{r.fk.forEach(f=>GH.g.remove(f));if(r.set)r.set.g.visible=false;});RSET.forEach(s=>{s.g.visible=false;});GH.rooms=[];GH.rl.forEach((q,ri)=>{const a=ghC(q[0],q[1]);const r={anc:['foyer','cellar'][ri]||null,i:q[0],j:q[1],x:a.x+GH.cs/2,z:a.z+GH.cs/2,fk:[],in:false,n:0,set:null,last:null};GH.rooms.push(r);ghDress(r);});ghItems();
 {const js=[1,2,3,4,8,9,10,11].filter(j=>GH.reach['0,'+j]&&(GH.own['0,'+j]||'')[0]!=='r');const j=js.length?js[(Math.random()*js.length)|0]:null,c=j!==null?ghC(0,j):ghC(6,12);GH.hsd.position.set(j!==null?GH.x0+.06:c.x,0,j!==null?c.z:GH.z0+GH.n*GH.cs-.06);GH.hsd.rotation.y=j!==null?Math.PI/2:Math.PI;GH.hsdA=j!==null?{x:GH.x0+.5,z:c.z,ox:GH.x0+1.5,oz:c.z,yaw:-Math.PI/2}:{x:c.x,z:c.z+1.1,ox:c.x,oz:c.z,yaw:0};GHACT.x=GH.hsdA.x;GHACT.z=GH.hsdA.z;}
 ['hv_0','hv_1','hv_2','hv_3','hv_4','hv_5','hv_6','hv_7'].forEach((k,i)=>setTimeout(()=>mvLoad(k),i*700));Object.assign(LIFE,{t:rr(14,20),steps:0,rat:null,last:'',said:0});later(5200,()=>{if(GH.on&&!GH.c)hvSay('hv_0',P.x,1.7,P.z-2);});GH.save=null;GH.wdDone=0;gscReset();if(GH.wd)ghPlace();gdPlace();holesPick(true);Object.assign(DRF,{t:6,yaw:P.yaw,turn:0,rt:10,n:0});bloodReset();Object.assign(GD,{turn:null,trap:20,back:rr(30,50),told:{}});['ga_1','ga_2','ga_3','ga_4','ga_5','ga_6'].forEach(mvLoad);GH.lc=null;GH.slots.forEach(s=>{s.visible=false;});GH.bell.rotation.set(0,0,0);
 const ks=Object.keys(GH.reach).filter(k=>!GH.own[k]).sort(()=>Math.random()-.5);['oil','oil','oil','energy','salt','flare','holy','cam'].forEach((t,i)=>{const q=ks[i].split(',').map(Number),c=ghC(q[0],q[1]);addPick(t,c.x+rr(-.7,.7),c.z+rr(-.7,.7));});for(let i=8;i<Math.min(ks.length,18);i++){const q=ks[i].split(',').map(Number),c=ghC(q[0],q[1]);addRock(c.x+rr(-.8,.8),c.z+rr(-.8,.8));}RK.n=0;stones=Math.max(stones,4);
 Q4.organDone=Q4.kidsDone=Q4.bloodDone=true;ghWake(true);return true;}
function ghWake(first){if(!GH.on)return;M.stun=0;M.stN=0;M.hd=0;wtOff();if(first){BIGS[0]=BIGS[1]=0;fearReset();GH.lost=0;}ghAmb();const s=ghC(6,12);P.x=GH.rooms[0].x;P.z=GH.rooms[0].z+.9;P.yaw=0;if(GH.save&&!first){const q=GH.save;P.x=q.x;P.z=q.z;P.yaw=Math.atan2(-(q.ox-q.x),-(q.oz-q.z));q.burn=80;q.lit=true;}gscReset();ghLod(true);P.pitch=0;P.vx=P.vz=0;const f=ghFar();mon.rotation.set(0,0,0);mon.position.set(f.x,0,f.z);M.state='wander';M.timer=4;M.path=null;M.target.set(f.x,0,f.z);M.last.copy(mon.position);if(!first){for(let k=0;k<3;k++)ghShift(70,true);GH.rooms.forEach(q=>{if(!q.anc&&!q.in)ghDress(q);});GH.lost=(GH.lost||0)+1;if(GH.lost<3)later(6500,()=>{if(GH.on&&mode==='play')tip('The house moved while you were dead. The way you knew is gone.',5);});GH.dth=(GH.dthN===night-1?(GH.dth||0):0)+1;GH.dthN=night;M.calm=Math.max(M.calm||0,Math.min(48,12+GH.dth*10));M.state='wander';M.path=null;M.anger=0;{let far=null;for(let i=0;i<GH.n;i++)for(let j=0;j<GH.n;j++){if(GH.own[i+','+j])continue;const c=ghC(i,j),d=Math.hypot(c.x-P.x,c.z-P.z);if(!far||d>far.d)far={x:c.x,z:c.z,d};}if(far){mon.position.set(far.x,0,far.z);M.last.copy(mon.position);M.target.set(far.x,0,far.z);}};}GH.sh=Math.max(GH.sh,16);hud();if(first){later(700,()=>{try{for(let i=0;i<4;i++){nz({type:'lowpass',f:420,g:1.5,dur:.12,at:i*.42});nz({f:1500,q:3,g:.4,dur:.05,at:i*.42});}}catch(e){}shakeT=.35;msg('Somebody is nailing the front door shut. From the outside.',4.5);});}}
function ghOff(){if(!GH.on)return;wtOff();GH.on=false;QT.o=QT.h='';$('obj').classList.remove('old');$('hand').classList.remove('old');document.querySelector('#hud .box:last-child').classList.remove('old');$('slats').style.display='none';SLT=0;document.body.classList.remove('inward');if(GH.out){GH.out.forEach(o=>{o.visible=true;});GH.out=null;}GH.safeIn=null;gscReset();GBX.forEach(b=>{b.off=true;});(GH.wd||[]).forEach(h=>{h.hx=h.hz=h.ex=h.ez=-999;h.off=true;});GH.end=0;frozen=false;const s=GH.sv;Object.assign(CAT,{x0:s.x0,z0:s.z0,cs:s.cs,n:s.n,pass:s.pass,far:s.far,burned:s.burned,monIn:false,on:false});if(HS.on)houseOff();catAmb(false);CAT.lights.forEach((l,i)=>{if(l.L){l.L.position.copy(s.L[i]);l.L.color.setHex(0xff9a40);l.L.distance=8;}});GH.g.visible=false;scene.fog.color.setHex(0x05070a);document.body.classList.remove('ghm');}
// ---- the six things to find. Five wait in the rooms, the last one is behind the wooden door ----
const ITK=[['musicbox','the music box','Margaret’s music box. It is still warm, as if somebody just closed it.'],['doll','the doll','Annie’s doll. It was facing the wall when you came in.'],['photo','the family photograph','The family photograph. One face has been scratched out.'],['watch','the pocket watch','A dead watchman’s pocket watch. It stopped the minute you came in.'],['eyejar','the jar','Grandpa kept an eye in a jar. It turns to look at you.'],['badge','the badge','A night watchman’s badge, 1821. The name on it is yours.']];
function ghItemM(k,s){const m=hmNew(k);m.traverse(o=>{if(o.isMesh)o.castShadow=false;});m.scale.setScalar(s);return m;}
function ghItems(){(GH.items||[]).forEach(q=>GH.g.remove(q.g));GH.got={};const rs=GH.rooms.filter(r=>r.anc!=='foyer').sort(()=>Math.random()-.5);
 GH.items=ITK.slice(0,5).map((q,i)=>{const r=rs[i%rs.length],s=i<rs.length?1:-1,g=new T.Group(),t={i,r,g,k:q[0],has:true,x:r.x+2.3*s,z:r.z+2.3*s,built:false};g.position.set(t.x,0,t.z);const h=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xffd9a0,transparent:true,opacity:.3,depthWrite:false}));h.scale.set(.95,.95,1);h.position.y=.92;g.add(h);t.halo=h;GH.g.add(g);return t;});ghItemBuild();}
function ghItemBuild(){if(!window.HMODELS)return;(GH.items||[]).forEach(t=>{if(t.built)return;t.built=true;t.g.add(ghItemM('stand',1));t.m=ghItemM(t.k,t.k==='doll'?.6:1.35);t.m.position.y=.72;t.m.rotation.y=Math.atan2(t.r.x-t.x,t.r.z-t.z);t.g.add(t.m);});
 if(!GH.slotB){GH.slotB=1;GH.slots.forEach((s,i)=>{const m=ghItemM(ITK[i][0],i===1?.42:.95);s.material=new T.MeshBasicMaterial({visible:false});m.position.y=-.01;m.rotation.y=Math.atan2(s.position.x,s.position.z);s.add(m);});}}
function ghItemUpd(dt){const lf=raise>.5;for(const t of GH.items||[]){if(!t.has)continue;const d=Math.hypot(t.x-P.x,t.z-P.z);t.g.visible=d<17;if(!t.g.visible)continue;if(d<5)t.seen=1;t.halo.material.opacity=(lf?.42:.26)+.08*Math.sin(performance.now()/500+t.i);
  if(t.m&&(t.k==='eyejar'||t.k==='doll')){const w=Math.atan2(P.x-t.x,P.z-t.z);let a=w-t.m.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));t.m.rotation.y+=a*Math.min(1,dt*(t.k==='doll'?.7:3));}
  if(d<6&&(t.st=(t.st||0)-dt)<0){t.st=t.k==='watch'?1:rr(11,18);try{if(t.k==='watch'){if(d<3.5)nz({f:3400,q:9,g:.09,dur:.03,dest:hsPan(t.x,.9,t.z)});}else if(t.k==='musicbox')[1319,1175,988].forEach((f,i)=>tone({f,g:.05,dur:.7,at:i*.42,dest:hsPan(t.x,.9,t.z)}));}catch(e){}}}}
function ghTake(t){if(t.k==='eyejar')later(2200,()=>{eyvStart(4.6);later(400,()=>tip('The eye opens. You see what it sees. Stand still for 5 seconds to look again.',6));});t.has=false;t.g.visible=false;ghCoin(t);hear(P,9);later(3600,()=>ghStir(GH.c));}
// each thing you take wakes something different, and it builds
function ghStir(n){if(!GH.on||GH.end||HS.on)return;const bk=(d,h)=>hsPan(P.x+Math.sin(P.yaw)*d,h||1.2,P.z+Math.cos(P.yaw)*d);
 if(n===1){GH.flash=3.2;smp('latch',.9,{fix:1,rate:.6});later(1100,()=>{const q=bk(2.4);try{[659,784,880,784,659,587,523].forEach((f,i)=>tone({f:f*2,f2:f*2*(i>4?.92:1),g:.11,dur:.7,at:i*(.3+i*.05),dest:q}));}catch(e){}caption('something is playing, right behind you');});}
 else if(n===2){GD.list.forEach(d=>{if(d.e&&d.to)gdShut(d,true);});for(let i=0;i<7;i++){const q=hsPan(P.x+rr(-9,9),1.2,P.z+rr(-9,9));smp('slam',1.1,{dest:q,at:i*.16+rr(0,.06),rate:rr(.7,.95)});smp('dclose',1,{dest:q,at:i*.16,rate:.8});}shakeT=.7;caption('every door in the house slams');}
 else if(n===3){smp('snap',1,{fix:1,rate:.5});smp('slam',.8,{fix:1,rate:.5});GH.flash=15;msg('Every light in the house goes out.',4);later(6500,()=>{const q=bk(1.4,1.6);try{vox({f:66,f2:52,dur:1.6,g:.55,a:.25,fm:[700,1500],br:1.3,q:2,dest:q});}catch(e){}caption('breathing, behind you');});}
 else if(n===4){GH.sw=9;LIFE.steps=14;LIFE.sx=P.x;LIFE.sz=P.z-7;shakeT=.4;smp('grind',.8,{fix:1,rate:.4,lp:500});caption('something heavy walks across the floor above you');}
 else if(n===5)WT.force=1;}
// ---- inside a wardrobe: you look out through the slats ----
let SLT=0;const QT={o:'',ot:0,h:'',ht:0,n:0};
function quietHud(dt){if(!GH.on)return;const o=$('obj'),a=$('hand');if(o.textContent!==QT.o){QT.o=o.textContent;QT.ot=9;}if(a.textContent!==QT.h){QT.h=a.textContent;QT.ht=6;}if(P.sneak||noiseLvl>.06)QT.n=3;QT.ot-=dt;QT.ht-=dt;QT.n-=dt;
 o.classList.toggle('old',QT.ot<=0);a.classList.toggle('old',QT.ht<=0);const b=document.querySelector('#hud .box:last-child');if(b)b.classList.toggle('old',QT.n<=0&&!P.hidden&&!P.hb);}
function updSlats(){const h=P.hidden,on=!!(h&&h.gh&&GH.on),e=$('slats');if(on!==!!SLT){SLT=on?1:0;e.style.display=on?'block':'none';document.body.classList.toggle('inward',on);}
 if(GH.wdm)GH.wdm.forEach((w,i)=>{if(on&&GH.wd[i]===h){w.visible=false;SLT=2;}else if(w.userData.hid)w.visible=true;w.userData.hid=on&&GH.wd[i]===h;});}
// ---- the Watcher: the lights blink, and it is standing at the end of the hall. It waits to see what you do ----
const WT={on:0,t:0,cd:75,force:0,un:0};
function watchTry(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),ax=Math.abs(fx)>Math.abs(fz);if(Math.max(Math.abs(fx),Math.abs(fz))<.9||GH.rooms.some(r=>r.in))return false;const d=ax?[Math.sign(fx),0]:[0,Math.sign(fz)];let [i,j]=catCell(P.x,P.z),b=null;for(let k=1;k<=3;k++){if(!GH.pass[CAT.key(i,j,i+d[0],j+d[1])])break;i+=d[0];j+=d[1];if(GH.own[i+','+j])break;if(k===3)b=ghC(i,j);}
 if(b){b={x:b.x-d[0]*1,z:b.z-d[1]*1};}
 if(!b||!clearLine(P.x,P.z,b.x,b.z))return false;WT.on=1;WT.t=0;WT.un=0;WT.force=0;WT.cd=rr(100,170)/SCARE;gscDone('watch');GH.flash=.9;smp('latch',.8,{fix:1,rate:.5});M.state='wander';M.pause=9;M.calm=9;M.eatT=0;M.path=null;M.voice=9;M.wind=0;M.scent=0;WT.x=b.x;WT.z=b.z;return true;}
function wtOff(){if(!WT.vis)return;WT.vis=false;WT.on=0;WT.m.visible=false;M.calm=0;(BM.cskin||[]).concat(EYES).forEach(m=>{m.visible=true;});}
function watchBody(){const s=WT.on===2&&GH.on&&!HS.on&&(mode==='play'||mode==='pause'||mode==='inv');if(s&&!WT.m){if(!hmGeo('watcher')){return;}const g=hmNew('watcher'),a=hmNew('watcharm');a.position.set(.25,1.88,0);g.add(a);lit(g,1.35,0x040405);WT.a=a;WT.m=g;GH.g.add(g);g.visible=false;}
 if(!WT.m)return;if(s!==!!WT.vis){WT.vis=s;WT.m.visible=s;(BM.cskin||[]).concat(EYES).forEach(m=>{m.visible=!s;});if(s){WT.pt=0;WT.a.quaternion.set(0,0,0,1);WT.dir=null;}}
 if(!s)return;const m=WT.m,mp=mon.position;m.position.set(mp.x,0,mp.z);m.rotation.y=Math.atan2(P.x-mp.x,P.z-mp.z);m.rotation.z=Math.sin(elapsed*.6)*.012+(FE.step>0&&FE.step<.5?.09:0);
 if(WT.sn>1.8&&!WT.dir){const w=ghNext();if(w&&w.length>1){const e=ghC(...w[Math.min(w.length-1,4)]),o=w[w.length-1],c=ghC(o[0],o[1]);WT.dir=new T.Vector3(c.x-mp.x,-.25,c.z-mp.z).normalize();WT.dir.y=-.12;smp('creak',.7,{dest:hsPan(mp.x,1.8,mp.z),rate:.6});caption('it lifts its arm and points');if(!GH.told.wp){GH.told.wp=1;tip('It is pointing at something you need. Do not go closer, and do not look away.',4.5);}}}
 if(WT.dir){WT.pt=Math.min(1,(WT.pt||0)+dt0*.8);const y=m.rotation.y,l=new T.Vector3(WT.dir.x*Math.cos(y)-WT.dir.z*Math.sin(y),WT.dir.y,WT.dir.x*Math.sin(y)+WT.dir.z*Math.cos(y)).normalize(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),l),k=WT.pt*WT.pt*(3-2*WT.pt);WT.a.quaternion.set(0,0,0,1).slerp(q,k);}}
function updWatch(dt){dt0=dt;updWatch1(dt);watchBody();}
let dt0=0;
function updWatch1(dt){if(!WT.on){WT.cd-=dt;if((WT.cd<=0&&GH.c>=1&&gscOK()||WT.force&&dirOK()&&!monIsClose(9))&&M.state==='wander')pulse(WT,dt,.35,watchTry);return;}
 WT.t+=dt;const mp=mon.position;if(WT.on===1){if(WT.t<.45)return;WT.on=2;mp.set(WT.x,0,WT.z);M.last.copy(mp);M.wdx=undefined;M.target.copy(mp);mon.rotation.y=Math.atan2(P.x-mp.x,P.z-mp.z);M.tall=TALLT-2.05;STD.on=0;AP.ly=mon.rotation.y;return;}
 if(M.state==='hunt'){WT.on=0;return;}if(GH.c>=4&&!GH.told.wst&&WT.t>2&&WT.sn>1){GH.told.wst=1;FE.step=.001;smp('thud',1.5,{dest:panner,rate:.55});smp('snap',.9,{dest:panner,rate:.6,at:.12});shakeT=Math.max(shakeT,.3);}if(FE.step>0&&FE.step<.5){const u=Math.min(dt,.5-FE.step),w=Math.hypot(P.x-mp.x,P.z-mp.z)||1;FE.step+=u;mp.x+=(P.x-mp.x)/w*u*2.1;mp.z+=(P.z-mp.z)/w*u*2.1;}const dx=mp.x-P.x,dz=mp.z-P.z,d=Math.hypot(dx,dz),see=(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/(d||1)>.55&&clearLine(P.x,P.z,mp.x,mp.z);WT.un=see?0:WT.un+dt;WT.sn=see?(WT.sn||0)+dt:0;M.pause=Math.max(M.pause,.3);M.target.copy(mp);
 if(WT.un>.5||P.hidden){WT.on=0;M.calm=0;M.pause=0;M.tall=Math.min(M.tall,.34);M.state='search';M.timer=6;M.center.set(P.x,0,P.z);M.target.copy(M.center);M.path=null;return;}
 M.tall=Math.max(M.tall,1);if(d<5.6||WT.t>9||WT.sn>6.5){WT.on=0;M.calm=0;M.pause=0;if(d<5.6){M.tall=.34;M.state='search';M.timer=7;M.center.set(P.x,0,P.z);M.target.copy(M.center);M.path=null;M.wind=.3;try{sfx.screech();}catch(e){}caption('it drops to its hands and comes to where you are');}else{GH.flash=.8;smp('latch',.8,{fix:1,rate:.5});addRock(mp.x,mp.z);{const f=ghFar();mp.set(f.x,0,f.z);M.last.copy(mp);M.tall=0;M.state='wander';M.timer=5;M.path=null;M.target.copy(mp);M.wdx=undefined;}}WT.n=(WT.n||0)+1;}}
// ---- the last run: the bell calls from the middle of the house, and it always knows roughly where you are ----
const FR={on:0,t:0,b:0};
function updFinal(dt){if(GH.c<GH.need||GH.end||HS.on){if(GH.c<GH.need)FR.on=0;return;}if(!FR.on){FR.on=1;FR.t=9;FR.b=1.5;msg('It knows what you are carrying. RUN TO THE BELL.',5);GH.flash=1.2;}
 FR.b-=dt;if(FR.b<=0){FR.b=5.5;const d=Math.hypot(GHM.x-P.x,GHM.z-P.z)||1;smp('bell',1,{dest:hsPan(P.x+(GHM.x-P.x)/d*Math.min(d,6),1.8,P.z+(GHM.z-P.z)/d*Math.min(d,6)),rate:.5});caption('the bell, from the middle of the house');}
 FR.t-=dt;if(FR.t<=0){FR.t=rr(17,25);if(!GH.safeIn&&!P.hidden&&M.state!=='hunt'&&!(M.calm>0))hear(P,999);}}
function ghCoin(c){GH.got[c?c.i:5]=1;GH.c++;if(GH.c===GH.need)later(2300,()=>{if(GH.on&&!GH.end&&bigScream(1))shakeT=Math.max(shakeT,.8);});later(6200,()=>{if(GH.on&&!GH.end)hvSay('hv_'+GH.c,P.x+1.5,1.7,P.z);});GH.slots.forEach((s,i)=>{s.visible=!!GH.got[i];});try{smp('keyp',.6,{rate:.85});smp('latch',.4,{rate:.8});tone({f:110,f2:70,g:.3,dur:1.4});}catch(e){}msg(ITK[c?c.i:5][2],4.6);hud();const T2=['','One. Somewhere in the house, it stopped to listen.','Two. The walls are moving faster now.','Three. You have held these before.','Four. You remember a bell.','Five. The last one is behind the wooden door. It was not here a moment ago.','Six. That is all of them. Take them to the bell, in the middle of the house.'][GH.c];later(5000,()=>{if(GH.on&&!GH.end)msg(T2,6);});GH.sh=Math.min(GH.sh,c?3.6:9);}
const GHACT={x:0,z:0,r:1.7,hold:.8,label:()=>GH.on&&!HS.on?(HS.doneG?'Open the door':'Open the last door. It was not here a moment ago'):null,can:()=>HS.doneG||!(M.state==='hunt'&&monIsClose(9)),done(){if(HS.doneG&&GH.infN){backIn(GH.hsdA.ox,GH.hsdA.oz,GH.hsdA.yaw+Math.PI);return;}if(HS.doneG)GH.infN=1;enterHouse({inf:HS.doneG?1:0,x:GH.hsdA.ox,z:GH.hsdA.oz,yaw:GH.hsdA.yaw});}};acts.push(GHACT);
for(let i=0;i<5;i++)acts.push({get x(){const t=GH.items&&GH.items[i];return t&&t.has?t.x:-999;},get z(){const t=GH.items&&GH.items[i];return t&&t.has?t.z:-999;},r:2.1,hold:.35,label:()=>{const t=GH.items&&GH.items[i];return GH.on&&!HS.on&&t&&t.has?'Take '+ITK[i][1]:null;},can:()=>true,done(){ghTake(GH.items[i]);}});
acts.push({x:GHM.x,z:GHM.z,r:2.6,hold:3,label:()=>GH.on&&!HS.on&&!GH.end?(GH.c>=GH.need?'Give them back and RING THE BELL':'Six empty places around the bell. You have '+GH.c):null,can:()=>GH.c>=GH.need,done(){GH.end=.01;try{sfx.bell();}catch(e){}ambLevel(.02,.2);dirReset();if(SHF.on)shiftDrop(false);}});
const GLT=[];
// a lamp keeps its place until it is far down the list, fades out, and only then lights somewhere new
function lampPick(Ls,dt){const id=q=>q.x.toFixed(1)+','+q.z.toFixed(1),n=Ls.length,by={};GLT.forEach((q,i)=>{const k=id(q);if(by[k]===undefined)by[k]=i;});const used=new Set();
 Ls.forEach(L=>{const u=L.userData,i=u.id===undefined?-1:by[u.id];if(i===undefined||i<0){u.k=0;u.id=undefined;return;}u.q=GLT[i];u.go=i>n||used.has(u.id);if(!used.has(u.id))used.add(u.id);u.k=Math.max(0,Math.min(1,(u.k||0)+(u.go?-dt:dt)*2.2));if(u.go&&u.k<=0)u.id=undefined;});
 Ls.forEach(L=>{const u=L.userData;if(u.id!==undefined)return;let q=GLT.find(q=>!used.has(id(q)));if(!q)q=GLT[0];u.id=id(q);u.q=q;u.k=0;used.add(u.id);});}
function updGH(dt){if(!GH.on)return;if(P.x<GH.x0-1||P.z<GH.z0-1||P.x>GH.x0+GH.n*GH.cs+1||P.z>GH.z0+GH.n*GH.cs+1){if(!HS.on){P.x=GH.rooms[0].x;P.z=GH.rooms[0].z+.9;}}ghDrift(dt);const t=elapsed,mp=mon.position;hemi.intensity=GH.flash>0?.006:.018;if(HS.on)return;if(CAT.monIn!==true)CAT.monIn=true;
 // sliding panes
 let dirty=false;for(const e of GH.ED){if(e.y===e.want)continue;e.y+=Math.sign(e.want-e.y)*Math.min(Math.abs(e.want-e.y),dt*(e.fast||1)/(e.want?1.5:1.1));const near=Math.hypot(P.x-e.x,P.z-e.z)<2;if(!e.want&&e.y>.5&&(P.x>e.b0.x0-.45&&P.x<e.b0.x1+.45&&P.z>e.b0.z0-.45&&P.z<e.b0.z1+.45||!e.hole&&monOn(e))){e.want=1;GH.pass[CAT.key(e.i,e.j,e.a,e.b)]=1;}e.b0.off=e.y>.55;ghPane(e);dirty=true;if(near)shakeT=Math.max(shakeT,.05);}
 if(dirty)GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});GPROP.forEach(p=>{p.g.visible=true;});if(GH.mv>0)GH.mv-=dt;const spin=GH.mv>0?2.6:GH.warn?.9:.05;GH.cogs.forEach(c=>{c.rotation.y+=c.userData.v*spin*dt;});GH.rings.forEach((r,i)=>{r.rotation.x+=dt*(.16+spin*.5)*(i%2?-1:1);r.rotation.y+=dt*(.11+spin*.4)*(i+1)*.5;});
 // the bell warns you, then the house changes
 if(!GH.end){GH.sh-=dt;if(GH.sh<5&&!GH.warn){GH.warn=1;try{sfx.bell();smp('grind',.6,{rate:.4,lp:700,at:1.2,dest:hsPan(P.x+7,1,P.z)});smp('hgroan',.7,{at:.6,dest:hsPan(P.x-7,1,P.z)});smp('creak',.7,{rate:.45,at:2,dest:hsPan(P.x-5,2.6,P.z)});for(let i=0;i<5;i++)smp('woodlow',.8,{lp:700,at:2.4+i*.42,dest:hsPan(P.x-3+i*1.3,3.1,P.z-2)});}catch(e){}if(!GH.told.b){GH.told.b=1;msg('The bell. When it rings, the walls are about to move.',5);}}if(GH.warn)pulse(GH,dt,.5,()=>{try{nz({f:2100,q:9,g:.3,dur:.03});}catch(e){}});if(GH.warn)GH.bell.rotation.z=Math.sin(t*5)*.4;if(GH.sh<=0){GH.warn=0;GH.sh=GH.c>=GH.need?rr(10,15):rr(34,48)-GH.c*2.5;ghShift();}}
 // lights: the four nearest cells, or red while the walls move
 GLT.length=0;GLT.push({x:GHM.x,z:GHM.z,y:2.6,c:0xffa040,p:1.1});{const s=ghC(6,12);GLT.push({x:s.x,z:s.z,y:2.4,c:0xff9a40,p:.7});}for(const c of GH.cells)GLT.push({x:c.x,z:c.z,y:.35,c:c.gone?0x28503c:0x4aa890,p:.8});for(const t of GH.items||[])if(t.has)GLT.push({x:t.x,z:t.z,y:1.25,c:0xffc880,p:.8});for(const r of GH.rooms)GLT.push({x:r.x,z:r.z,y:2.5,c:r.anc==='cellar'?0xff4a18:0xffb468,p:r.anc==='foyer'?1:.75});for(const s of GH.safes||[])if(s.lit)GLT.push({x:s.x,z:s.z,y:1.1,c:0xffa850,p:1.8});GPROP.forEach(p=>{if(p.k==='lamp')GLT.push({x:p.c.x*.8+0+p.c.x*.2,z:p.c.z,y:1.7,c:0xffb060,p:1.15});});GLT.forEach(q=>{q.d=Math.hypot(q.x-P.x,q.z-P.z);});GLT.sort((a,b)=>a.d-b.d);
 const Ls=CAT.lights.filter(l=>l.L).map(l=>l.L),red=GH.mv>0||GH.warn;lampPick(Ls,dt);Ls.forEach((L,i)=>{const q=L.userData.q;L.visible=true;L.position.set(q.x,q.y,q.z);L.distance=9;L.color.setHex(red?0xff2414:q.c);L.intensity=q.p*(GH.lx||.3)*L.userData.k*(GH.flash>0?0:red?1.1+.6*Math.sin(t*9):sn(t*9,i*5+q.x)>.7?.35:1);});GH.flash=Math.max(0,(GH.flash||0)-dt);updSlats();quietHud(dt);if(WT.on===2||P.hidden&&M.insp){const L=Ls[3]||Ls[0],mx=mon.position,q=Math.hypot(P.x-mx.x,P.z-mx.z)||1;const lk=P.hidden?.75:1.3;if(P.hidden)P.pitch+=(.24-P.pitch)*Math.min(1,dt*1.5);L.position.set(mx.x+(P.x-mx.x)/q*lk,P.hidden?1.9:2.5,mx.z+(P.z-mx.z)/q*lk);L.color.setHex(0xffc890);L.intensity=GH.flash>0?0:1.15;}if(GH.sw>0){GH.sw-=dt;const a=Math.min(1,GH.sw/6)*.22;GH.chn.forEach((c,i)=>{c.rotation.z=GH.sw>0?Math.sin(t*2.6+i)*a:0;});}updWatch(dt);updFinal(dt);updLife(dt,Ls);ghSafe(dt);updGsc(dt);updHome(dt);updFig(dt);updCorner(dt);updFear(dt);if(GSC.march>0){const w=9.5-GSC.march*2.7;Ls.forEach((L,i)=>{if(L.userData.q.d>w)L.intensity=0;});}if(GH.safeIn){const k=GH.safeIn.burn<14?.6+.4*sn(t*13,2):1;const N0=Ls.reduce((a,b)=>b.userData.q.d<a.userData.q.d?b:a);N0.intensity=1.25*k*N0.userData.k;N0.color.setHex(0xffa850);}ghLod();CAT.lights.forEach(l=>{l.g.material.opacity=0;});
 ghItemUpd(dt);
 // the dead
 const lf=raise>.5,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);GH.bang-=dt;let near=null,nd=99;
 for(const c of GH.cells){const dx=c.x-P.x,dz=c.z-P.z,d=Math.hypot(dx,dz),see=(dx*fx+dz*fz)/(d||1)>.6;if(d<nd){nd=d;near=c;}
  if(c.rush){c.rush+=dt;const q=c.rush,m=c.m;if(m){m.material.opacity=Math.max(0,.95-Math.max(0,q-.35)*2.4);m.material.emissive.setHex(0x506a62);const tx=P.x+fx*.45,tz=P.z+fz*.45,k=Math.min(1,q/.32);m.position.set(c.px+(tx-c.px)*k*k,c.flip?GH.h-.1:GDEAD[c.i][2]==='crouch'?.7:0,c.pz+(tz-c.pz)*k*k);m.rotation.y=Math.atan2(P.x-m.position.x,P.z-m.position.z);if(!c.sn){c.sn=1;try{sfx.scare();sfx.screech();}catch(e){}shakeT=1;jsFlash(0);setTimeout(()=>{const o=jsOverlay();o.style.transition='opacity .6s';o.style.opacity=0;},100);stat('scares',1);}if(q>.8){m.visible=false;c.rush=0;}}else c.rush=0;continue;}
  if(!c.m||c.gone)continue;const m=c.m;if(!GH.end)m.visible=d<17;const wo=GH.end?.9:lf&&d<9?.85:d<4?.3:.13;c.a+=(wo-c.a)*Math.min(1,dt*(wo>c.a?3:1.4));m.material.opacity=c.a;
  // it only turns while you are not looking
  if((!see||c.slam)&&d<14){const w=Math.atan2(P.x-m.position.x,P.z-m.position.z);m.rotation.y=c.flip?-w:w;const r=c.slam?1.12:Math.min(1,Math.max(0,(8-d)/6)),l=d||1;c.px+=(c.x-dx/l*r*(Math.abs(dx/l)>Math.abs(dz/l)?1:1)-c.px)*Math.min(1,dt*(c.slam?22:1.2));c.pz+=(c.z-dz/l*r-c.pz)*Math.min(1,dt*(c.slam?22:1.2));const mx=GH.cs/2-.42;c.px=Math.max(c.x-mx,Math.min(c.x+mx,c.px));c.pz=Math.max(c.z-mx,Math.min(c.z+mx,c.pz));m.position.x=c.px;m.position.z=c.pz;}
  if(c.slam){c.slam-=dt;c.a=.95;m.position.x=c.px+sn(t*40,c.i)*.03;if(c.slam<=0)c.slam=0;}}
 if(near&&nd<3.4&&!GH.end){if(lf&&!near.told){near.told=1;msg(near.name+'. '+near.say,5.5);}else if(!GH.told.l&&!near.gone){GH.told.l=1;}
  if(!GH.safeIn&&!near.gone&&GH.bang<=0&&nd<3&&mode==='play'){GH.bang=rr(20,44)/SCARE;near.slam=.8;shakeT=.6;const q=hsPan(near.x,1.4,near.z);try{for(let i=0;i<3;i++)nz({type:'lowpass',f:520,g:1.3,dur:.1,at:i*.13,dest:q});nz({f:3200,q:3,g:.5,dur:.3,dest:q});sfx.sting(.7);}catch(e){}caption('hands, hitting the glass');}}
 // rooms that are different when you come back, and sometimes are not a room at all
 for(const r of GH.rooms){const dx=P.x-r.x,dz=P.z-r.z,d=Math.hypot(dx,dz),inn=Math.abs(dx)<GH.cs-.25&&Math.abs(dz)<GH.cs-.25;if(r.set){const v=d<17;if(r.set.g.visible!==v)r.set.g.visible=v;r.fk.forEach(f=>{f.visible=!!f.userData.on&&v;});}if(r.set&&d<12&&r.set.up)r.set.up(t,dt,d);
  if(r.set&&r.set.creep&&inn)r.fk.forEach((f,i)=>{if(!f.visible)return;const ax=P.x-f.position.x,az=P.z-f.position.z,l=Math.hypot(ax,az);if((-ax*fx-az*fz)/(l||1)<.45){f.rotation.y=Math.atan2(ax,az);if(l>1.15){const nx=f.position.x+ax/l*dt*1.5,nz2=f.position.z+az/l*dt*1.5;f.position.set(nx,0,nz2);r.mv=1;}}});
  else if(r.set&&r.set.folk&&inn&&r.set.n==='dinner'&&!r.look){r.look=1;setTimeout(()=>{if(r.in&&GH.on){r.fk.forEach(f=>{if(f.visible)f.rotation.y=Math.atan2(P.x-f.position.x,P.z-f.position.z);});try{nz({f:1700,q:6,g:.5,dur:.07});}catch(e){}GH.flash=.18;}},1600);}
  if(inn&&!r.in){r.in=true;r.n++;GH.rn++;ghEnter(r);if(r.n===2&&r.chg&&!GH.told.r){GH.told.r=1;later(500,()=>msg('This is not the same room.',4));}
   if(!r.anc&&!GH.end&&M.state!=='hunt'&&!monIsClose(7)&&!GH.infN&&!GH.infS&&(GH.rn>=6||GH.rn>=4&&Math.random()<.4)){GH.infN=GH.infS=1;enterHouse({x:P.x,z:P.z,yaw:P.yaw+Math.PI,inf:1});return;}}
  else if(!inn&&r.in&&d>GH.cs*1.5){r.in=false;r.look=0;r.bed=0;if(r.set&&r.set.n==='nursery'&&!GSC.doll&&GH.dollM&&M.state!=='hunt'&&Math.random()<.75){const c=catCell(P.x,P.z),o=Object.keys(GH.reach).map(k=>k.split(',').map(Number)).filter(q=>{const a=ghC(q[0],q[1]),d=Math.hypot(a.x-P.x,a.z-P.z);return d>6&&d<11&&!GH.own[q+''];}),q=o[(Math.random()*o.length)|0];if(q){const a=ghC(q[0],q[1]);GSC.doll={x:a.x,z:a.z,t:0,m:0,s:0,st:0,c:0};}}ghLeave(r);}}
 // the last bell: every wall goes down, and the dead leave one at a time
 if(GH.end){GH.end+=dt;const q=GH.end;M.state='wander';if(!GH.e1){GH.e1=1;ghEndDead();GH.ED.forEach(e=>{e.want=1;});mon.position.set(GHM.x-4.2,0,GHM.z);rig.rotation.set(0,0,0);later(900,()=>{const b=MVB.hs_end;msg('Every wall in the house goes down.',3);});}
  GH.bell.rotation.z=Math.sin(q*3)*.6*Math.exp(-q*.08);mon.rotation.y=Math.atan2(GHM.x-mp.x,GHM.z-mp.z);poseRear(.1,q*.5);head.rotation.set(.3*Math.min(1,q/3),0,.15);jaw.rotation.x=.1;
  const L=GH.cells.filter(c=>c.m&&!c.done&&c.m.visible);L.forEach(c=>{c.m.rotation.y=Math.atan2(GHM.x-c.m.position.x,GHM.z-c.m.position.z);});if(q>3.4)pulse(GH.ep||(GH.ep={}),dt,.62,()=>{const c=L[0];if(c){c.done=1;c.fd=1;}try{tone({f:520,f2:516,g:.16,dur:2.2});}catch(e){}});
  GH.cells.forEach(c=>{if(c.fd>0&&c.m){c.fd-=dt*.7;c.m.material.opacity=Math.max(0,c.fd);c.m.position.y+=dt*.35;if(c.fd<=0)c.m.visible=false;}});if(q>10.6&&!GH.e2){GH.e2=1;msg('It lies down. It is asleep.',3);}if(q>9)rig.position.y=-.12;if(q>12.2){$('fade').style.opacity=1;}if(q>13.4){GH.e1=GH.e2=0;GH.ep=null;$('fade').style.opacity=0;const el=GH.c;ghOff();showWin('house');}}
}
const LN=c=>new T.Color(c).convertSRGBToLinear();
// ===================== RECORDED SOUNDS (CC0, listed in tools/SOUNDS.md) =====================
const SB={},SLAST={};let SBUSY=false;
const SPK=[];[['sounds','SPACK'],['sounds2','SPACK2']].forEach(q=>{const s=document.createElement('script');s.src='models/'+q[0]+'.js';s.onload=()=>{SPK.push(window[q[1]]);delete window[q[1]];smpLoad();};document.head.appendChild(s);});
function smpLoad(){if(!actx)return;while(SPK.length){const pk=SPK.pop();SBUSY=true;for(const k in pk)pk[k].forEach(q=>{try{actx.decodeAudioData(b64buf(q[1])).then(b=>{(SB[k]=SB[k]||[]).push([q[0],b]);}).catch(()=>{});}catch(e){}});}}
// play one recording. g loudness, o: rate, at, dest, lp (muffled), dur, a (fade in)
const SCLEN={levy:1.25,scream:1.1,mscream:1.2};
function smp(k,g,o){if(SPK.length)smpLoad();const L=SB[k];if(!actx||actx.state!=='running'||!Array.isArray(L)||!L.length)return false;o=o||{};let i=(Math.random()*L.length)|0;if(i===SLAST[k]&&L.length>1)i=(i+1)%L.length;SLAST[k]=i;if(SCLEN[k]&&!(o.dur<=SCLEN[k]))o=Object.assign({},o,{dur:SCLEN[k]});const t=actx.currentTime+(o.at||0),s=actx.createBufferSource(),v=actx.createGain();s.buffer=L[i][1];s.playbackRate.value=(o.rate||1)*(o.fix?1:rr(.94,1.06));const p=Math.max(.0002,L[i][0]*g);v.gain.setValueAtTime(o.a?.0002:p,t);if(o.a)v.gain.linearRampToValueAtTime(p,t+o.a);const d=Math.min(o.dur||99,s.buffer.duration/s.playbackRate.value);if(SCLEN[k])v.gain.setValueAtTime(p,t+d*.62);if(o.dur)v.gain.linearRampToValueAtTime(.0002,t+d);let n=s;if(o.lp){const f=actx.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;n.connect(f);n=f;}n.connect(v);v.connect(o.dest||master);s.start(t);s.stop(t+d+.05);return true;}
// the recordings take over from the computer-made sounds. Until they are ready the old ones still play
const RSFX={
 step(old,v,leaf,wetS){const h=GH.on&&!HS.on;if(wetS||leaf&&!h)return old();if(!h&&['gravel','corn'].includes(SURF))return old();const g=v*1.25;if(h){const rug=GH.rooms&&GH.rooms.some(r=>r.anc!=='cellar'&&Math.hypot(P.x-r.x,P.z-r.z)<2),cel=GH.rooms&&GH.rooms.some(r=>r.anc==='cellar'&&r.in);if(cel)return smp('stone',g);if(rug)return smp('carpet',g*1.2);smp('wood',g);smp('woodlow',g*.8);if(Math.random()<.03)smp('creak',g*.7,{rate:.7,at:.05});return true;}
  return smp({wood:'wood',stone:'stone',snow:'snow'}[SURF]||'grass',g);},
 breath(old){return smp('mbreath',.7,{dest:panner,rate:.92})||smp('breath',.7,{dest:panner,rate:.8});},sniff(old){return smp('msniff',1,{dest:panner,rate:rr(.85,1)});},scratch(old){return smp('wscratch',.8,{dest:pan()});},whisper(old){return smp('swhis',.55,{dest:pan()});},
 screech(old){if(smp('mhurt',1.15,{dest:panner,rate:rr(.8,.95)})){smp('scream',.45,{dest:panner,rate:rr(.62,.8)});return true;}smp('scream',.75,{dest:panner,rate:rr(.62,.8)});smp('roar',.8,{dest:panner,rate:rr(.95,1.2)});return smp('hiss',.5,{dest:panner,rate:.8});},
 scrabble(old){if(smp('mfing',.9,{dest:panner,rate:rr(.8,1)}))return true;smp('claw',.6,{dest:panner,rate:rr(1.1,1.6)});return smp('claw',.45,{dest:panner,rate:rr(1.1,1.6),at:.06});},
 rattle(old,g,d){for(let i=0,t=0;i<9;i++){smp('snap',(g||.6)*.55*(1-i*.07),{dest:d||panner,rate:rr(.9,1.7),dur:.09,at:t});t+=rr(.03,.11);}return smp('groan',(g||.6)*.6,{dest:d||panner,rate:.55});},
 heart(){return true;}, sting(old,g){g=g||1;smp('slam',.8*g,{fix:1,rate:.7});return smp('scream',.6*g,{fix:1,rate:.75});},paper(old){return smp('page',.55);},
 creak(old){for(let i=0;i<4;i++)smp('creak',.75,{at:i*.75,rate:rr(.45,.7),dest:wet});return true;},thunder(old){return smp('thunder',.95);},laugh(old){return smp('slaugh',.42,{dest:pan()})||smp('laugh',.35,{dest:pan(),rate:1.15,lp:2600});},
 scrape(old){return smp('grind',.35,{dest:pan(),rate:.6});},knock(old){const d=pan();[0,.42,.84].forEach(t=>smp('thud',.7,{at:t,dest:d}));return true;},groan(old,g,d){return smp('groan',(g||.5)*1.1,{dest:d||wet,rate:rr(.6,.82)});},
 caw(old){[0,.6,1.1].forEach(t=>smp('crow',.6,{at:t,dest:wet}));return true;},bell(old){smp('bell',1.1,{rate:.42,fix:1});smp('bell',.6,{rate:.63,fix:1,dest:wet});old();return true;},
 clunk(old){return smp('latch',.6);},fall(old){smp('cloth',.6);return smp('slam',1);},die(old){smp('roar',1,{dest:panner,rate:.75});old();return true;},
 scare(old){smp('scream',1.25,{rate:1.08});smp('roar',1.1,{rate:.9});smp('slam',1.4,{rate:.7});smp('sting',1.2);smp('shit',1.25);smp('mscream',.8,{rate:rr(.85,1.05)});tone({f:64,f2:26,g:1.5,dur:1.5,a:.002});return true;},
 tear(old){smp('mbite',1.1);for(let i=0;i<4;i++)smp('squish',1,{at:i*.13,rate:rr(.6,.9)});smp('snap',1,{at:.2,rate:.7});return true;}
};
for(const k in RSFX){const o=sfx[k];if(!o)continue;sfx[k]=function(){const a=arguments;let done=false;const old=()=>{done=true;o.apply(sfx,a);};try{if(!SB.slam||!RSFX[k](old,...a)){if(!done)old();}}catch(e){if(!done)old();}};}

// ===================== DOORS, ANCHOR ROOMS AND A HOUSE THAT HUNTS =====================
const GD={list:[],turn:null,trap:20,back:30,told:{},blood:0,bn:0,lx:0,lz:0,hole:[]};
function hmSplit(){if(GD.half)return GD.half;const src=hmGeo('door');if(!src)return null;return GD.half=[-1,1].map(s=>src.map(q=>{const g=q[0],ix=g.index.array,p=g.attributes.position.array,o=[];for(let i=0;i<ix.length;i+=3){const x=(p[ix[i]*3]+p[ix[i+1]*3]+p[ix[i+2]*3])/3;if((x<0?-1:1)===s)o.push(ix[i],ix[i+1],ix[i+2]);}const n=new T.BufferGeometry();for(const a in g.attributes)n.setAttribute(a,g.attributes[a]);n.setIndex(o);n.boundingSphere=new T.Sphere(new T.Vector3(s*.58,1.16,0),1.45);return[n,q[1]];}));}
function gdMake(){const g=new T.Group(),lf=[-1,1].map((s,i)=>{const pv=new T.Group();pv.position.x=s*1.15;const H2=hmSplit();if(H2)H2[i].forEach(q=>{const m=new T.Mesh(q[0],q[1]);m.position.x=-s*1.15;m.receiveShadow=true;pv.add(m);});else pv.add(bx(1.13,2.3,.08,-s*.57,1.16,0,GH.m.maho));g.add(pv);return pv;});g.visible=false;GH.g.add(g);return{g,lf,e:null,a:0,to:0,sg:1,sp:3,t:0,b:0,hm:!!hmSplit()};}
function gdPlace(){const E2=GH.ED.filter(e=>e.kind==='door');while(GD.list.length<E2.length||GD.list.length<22)GD.list.push(gdMake());GD.list.forEach((d,i)=>{if(!d.hm&&hmSplit()){GH.g.remove(d.g);Object.assign(d,gdMake());}const e=E2[i]||null;d.e=e;d.a=d.to=0;d.b=0;d.fr=0;d.g.visible=false;if(!e)return;e.gd=d;d.g.position.set(e.x,0,e.z);d.g.rotation.y=e.d?0:Math.PI/2;e.b0.off=false;d.r=GH.rooms.find(r=>gdIn(r,e.i,e.j)||gdIn(r,e.a,e.b));gdSet(d);});}
const gdIn=(r,i,j)=>i>=r.i&&i<=r.i+1&&j>=r.j&&j<=r.j+1;
function gdSet(d){const q=d.a*1.72*d.sg;d.lf[0].rotation.y=q;d.lf[1].rotation.y=-q;}
const gdPan=d=>hsPan(d.e.x,1.2,d.e.z);
function gdOpen(d,who,hard){if(d.to)return;const e=d.e;d.sg=e.d?Math.sign(who.z-e.z)||1:Math.sign(who.x-e.x)||1;d.to=1;d.sp=hard?6:1.7;d.t=0;const q=gdPan(d);if(hard){smp('slam',1.2,{dest:q});smp('plank',1,{dest:q,rate:.8});}else{smp('latch',.55,{dest:q});smp('dopen',.9,{dest:q,at:.12,rate:.85});smp('creak',.8,{dest:q,at:.3,rate:.55});}}
function gdShut(d,slam){if(!d.to)return;d.to=0;d.sp=slam?7:1.8;d.t=0;const q=gdPan(d);if(slam)setTimeout(()=>{if(!d.to){smp('dclose',1.2,{dest:q,rate:.8});smp('slam',1,{dest:q,rate:.8});if(Math.hypot(d.e.x-P.x,d.e.z-P.z)<6)shakeT=Math.max(shakeT,.35);}},130);else{smp('creak',.6,{dest:q,rate:.6});smp('dclose',.8,{dest:q,at:.45});}}
for(let i=0;i<22;i++){const D2=()=>GD.list[i]&&GD.list[i].e?GD.list[i]:null;acts.push({get x(){const d=D2();return d?d.e.x:-999;},get z(){const d=D2();return d?d.e.z:-999;},r:2.1,hold:0,label:()=>{const d=D2();if(!d||!GH.on||HS.on||GH.end)return null;const q=Math.hypot(d.e.x-P.x,d.e.z-P.z);if(q>.7&&faceTo(d.e.x,d.e.z)<.4)return null;return d.to?(d.a>.9?'Close the door':null):'Open the door';},can:()=>true,done(){const d=D2();if(d.to){gdShut(d);hear(P,4);return;}gdOpen(d,P);hear(P,5);GD.used=d;
  if(gscOK()&&DIR.big<=0&&Math.random()<.13*SCARE){gscDone('door');setTimeout(()=>{if(dirOK()&&!monIsClose(6))jumpFace('fake');},380);}}});}
const faceTo=(x,z)=>{const dx=x-P.x,dz=z-P.z;return (-dx*Math.sin(P.yaw)-dz*Math.cos(P.yaw))/(Math.hypot(dx,dz)||1);};
let FDN=null;const fdOK=e=>e.tp===4&&e.kind==='free'&&!e.want&&e.y===0&&!e.hole;
function fdFind(){FDN=null;let b=2.1;if(HS.on||GH.end)return;for(const e of GH.ED){if(!fdOK(e))continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<b&&faceTo(e.x,e.z)>(d<.6?-.2:.45)){b=d;FDN=e;}}}
function fdBack(d){const e=d.e,k=CAT.key(e.i,e.j,e.a,e.b),all=ghJoined();delete GH.pass[k];if(ghJoined()<all){GH.pass[k]=1;ghJoined();return false;}e.kind='free';e.want=0;e.gd=null;e.tp=[2,3,4,4,5][(Math.random()*5)|0];ghSnap(e);d.e=null;d.fr=0;d.g.visible=false;return true;}
const fdIdle=d=>d.fr&&d.e&&!d.to&&d.a===0&&d.t>5&&Math.hypot(d.e.x-P.x,d.e.z-P.z)>4&&Math.hypot(d.e.x-mon.position.x,d.e.z-mon.position.z)>2.7&&!ghEyeE(d.e);
function fdOpen(e){let d=GD.list.find(q=>!q.e);if(!d){const o=GD.list.find(q=>fdIdle(q)&&fdBack(q));d=o||null;}if(!d||!fdOK(e))return;e.kind='door';e.want=1;ghSnap(e);e.b0.off=false;GH.pass[CAT.key(e.i,e.j,e.a,e.b)]=1;ghJoined();M.pt=0;Object.assign(d,{e,a:0,to:0,b:0,t:0,fr:1,r:null});e.gd=d;d.g.position.set(e.x,0,e.z);d.g.rotation.y=e.d?0:Math.PI/2;d.g.visible=true;gdSet(d);GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});gdOpen(d,P);hear(P,5);GD.used=d;FDN=null;
 if(gscOK()&&DIR.big<=0&&Math.random()<.13*SCARE){gscDone('door');setTimeout(()=>{if(dirOK()&&!monIsClose(6))jumpFace('fake');},380);}}
acts.push({get x(){return FDN&&fdOK(FDN)?FDN.x:-999;},get z(){return FDN&&fdOK(FDN)?FDN.z:-999;},r:2.1,hold:0,label:()=>GH.on&&!HS.on&&!GH.end&&FDN&&fdOK(FDN)?'Open the door':null,can:()=>true,done(){fdOpen(FDN);}});
acts.push({x:GH.x0+6.5*GH.cs,z:GH.z0+GH.n*GH.cs-.1,r:2,hold:.4,label:()=>GH.on&&!HS.on&&!GH.end&&faceTo(GH.x0+6.5*GH.cs,GH.z0+GH.n*GH.cs)>.6?'Open the front door':null,can:()=>true,done(){smp('chain',.6,{});smp('dopen',1,{rate:.7,at:.1});if(GH.infN){backIn(GH.x0+6.5*GH.cs,GH.z0+GH.n*GH.cs-1.5,0);return;}GH.infN=1;enterHouse({x:P.x,z:P.z,yaw:0,inf:1});}});
// the endless hallway comes once a game: after that these doors only lead back into the house
// what you see through the windows: moonlit clouds, bare trees, rain on the glass
function nightTex(){const c=document.createElement('canvas');c.width=192;c.height=304;const x=c.getContext('2d');let s=41;const R1=()=>(s=(s*16807)%2147483647)/2147483647;let q=x.createLinearGradient(0,0,0,304);q.addColorStop(0,'#05070b');q.addColorStop(.6,'#0d131b');q.addColorStop(1,'#06080a');x.fillStyle=q;x.fillRect(0,0,192,304);
 q=x.createRadialGradient(128,78,4,128,78,95);q.addColorStop(0,'rgba(150,165,180,.5)');q.addColorStop(.25,'rgba(80,95,112,.28)');q.addColorStop(1,'rgba(20,28,38,0)');x.fillStyle=q;x.fillRect(0,0,192,304);x.fillStyle='rgba(176,184,186,.8)';x.beginPath();x.arc(128,78,13,0,7);x.fill();
 for(let i=0;i<46;i++){const a=R1()*192,b=30+R1()*130,w=26+R1()*52;q=x.createRadialGradient(a,b,0,a,b,w);q.addColorStop(0,'rgba(6,9,13,.42)');q.addColorStop(1,'rgba(6,9,13,0)');x.fillStyle=q;x.save();x.translate(0,b*.62);x.scale(1,.38);x.fillRect(a-w,b-w,w*2,w*2);x.restore();}
 x.strokeStyle='#020303';x.lineCap='round';const br=(a,b,t,l,w)=>{if(w<.5)return;const e=a+Math.cos(t)*l,f=b+Math.sin(t)*l;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+e)/2+(R1()-.5)*l*.3,(b+f)/2,e,f);x.stroke();const n=2+(R1()<.4?1:0);for(let i=0;i<n;i++)br(e,f,t+(R1()-.5)*1.5,l*(.62+R1()*.2),w*.62);};br(38,306,-1.5,74,11);br(168,310,-1.75,52,7);
 x.fillStyle='#020303';x.beginPath();x.moveTo(0,304);for(let i=0;i<=16;i++)x.lineTo(i*12,272+Math.sin(i*1.3)*5+R1()*6);x.lineTo(192,304);x.fill();
 for(let i=0;i<90;i++){const a=R1()*192,b=R1()*304;x.strokeStyle='rgba(150,170,190,'+(.05+R1()*.13)+')';x.lineWidth=.8;x.beginPath();x.moveTo(a,b);x.lineTo(a-2,b+8+R1()*26);x.stroke();}
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t;}
function backIn(x,z,yaw){veil(()=>{P.x=x;P.z=z;P.yaw=yaw;P.pitch=0;P.vx=P.vz=0;tip('The door leads back into the house.',3.5);});}
// what the house does while you are shut in a room, and you can hear it doing it
function houseAwake(k){const q=(d,h)=>hsPan(P.x+rr(-d,d),h||1,P.z+rr(-d,d));smp('hshift',1*k,{dest:q(8)})||smp('grind',.85*k,{dest:q(8),rate:.5,lp:900});smp('grind',.6*k,{dest:q(9),rate:.38,lp:600,at:.8});for(let i=0;i<4;i++)smp('creak',.7*k,{dest:q(6,2.6),rate:rr(.4,.65),at:.2+i*rr(.35,.6)});for(let i=0;i<5;i++)smp('woodlow',.9*k,{dest:hsPan(P.x-3+i*1.3,3.1,P.z+2),at:.5+i*.42,rate:.8,lp:700});shakeT=Math.max(shakeT,.28);M.frz=Math.max(M.frz||0,rr(1.6,2.4));}
function ghEnter(r){GD.turn={r,t:0,shut:false,n:0};if(r.anc&&!GD.told[r.anc]){GD.told[r.anc]=1;later(700,()=>{if(r.anc==='cellar'){msg('The cellar. This room never moves.',4);gaSay('ga_6');}});}}
function ghLeave(r){r.look=0;if(GD.turn&&GD.turn.r===r)GD.turn=null;const ch=!r.anc&&(r.n<2||Math.random()<.6);r.chg=ch;if(ch||r.anc)ghDress(r);}
function ghTurn(r){const ch=!GD.told.t||Math.random()<.85;if(!ch){smp('creak',.4,{dest:hsPan(P.x+rr(-7,7),2.6,P.z+rr(-7,7)),rate:.5});caption('the house holds still');return;}houseAwake(1);caption('grinding, and footsteps. The house is moving outside this room');setTimeout(()=>{if(!GH.on||HS.on||!r.in)return;ghShift(46,true);GH.rooms.forEach(q=>{if(!q.in&&!q.anc&&Math.random()<.5)ghDress(q);});if(!GD.told.t){GD.told.t=1;GD.told.w=1;}},2100);}
// (the walls have no holes in them. The only hole is the one he punches, while you watch: see PUN)
const HOLEN=0;
(function(){const c2=document.createElement('canvas');c2.width=c2.height=128;const y=c2.getContext('2d');for(let i=0;i<26;i++){const a=Math.random()*6.3,d=Math.random()**1.6*52,r=(1-d/60)*rr(6,22);y.fillStyle='rgba('+(50+Math.random()*50|0)+',2,3,'+rr(.55,.95)+')';y.beginPath();y.ellipse(64+Math.cos(a)*d,64+Math.sin(a)*d,r,r*rr(.5,1),a,0,7);y.fill();}const t2=new T.CanvasTexture(c2);t2.encoding=T.sRGBEncoding;const g2=new T.PlaneGeometry(1,1);g2.rotateX(-Math.PI/2);GD.bm=new T.InstancedMesh(g2,new T.MeshStandardMaterial({map:t2,transparent:true,roughness:.18,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),70);GD.bm.frustumCulled=false;GH.g.add(GD.bm);})();
function holesPick(all){for(const e of GD.hole.slice())if(e!==GD.hl&&(all||!ghEyeE(e)))holesDrop(e);const ok=e=>e.kind==='free'&&!e.want&&e.y<=0;GD.hole=GH.ED.filter(e=>e.hole&&ok(e));GH.ED.forEach(e=>{if(e.hole&&!ok(e))holesDrop(e);});const L=GH.ED.filter(e=>!e.hole&&ok(e)&&e.tp>1&&(all||!ghEyeE(e))&&Math.hypot(e.x-P.x,e.z-P.z)>1.8).sort(()=>Math.random()-.5);while(GD.hole.length<HOLEN&&L.length){const e=L.pop();e.hole=1;e.tp=6;GD.hole.push(e);ghPane(e);}GH.holes={};GD.hole.forEach(e=>{GH.holes[CAT.key(e.i,e.j,e.a,e.b)]=1;});GH.hd=1;GH.lc=null;GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});}
function holesDrop(e){if(!e.hole)return;e.hole=0;e.tp=2;if(GH.holes)delete GH.holes[CAT.key(e.i,e.j,e.a,e.b)];const i=GD.hole.indexOf(e);if(i>=0)GD.hole.splice(i,1);ghPane(e);GH.hd=1;}
function bloodReset(){const z=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<70;i++)GD.bm.setMatrixAt(i,z);GD.bm.instanceMatrix.needsUpdate=true;}
// close a way in front of you, or open one behind you. It always leaves you a way out, and you hear it first
function edgeNear(open,front,lo,hi){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),o=[];for(const e of GH.ED){if(e.kind!=='free'||e.y!==e.want||!!e.want!==open||e.hole)continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d<lo||d>hi||Math.hypot(e.x-mon.position.x,e.z-mon.position.z)<1.9)continue;const c=(dx*fx+dz*fz)/d;if(front?c>.8:c<-.6)o.push([d,e]);}o.sort((a,b)=>a[0]-b[0]);return o.length?o[0][1]:null;}
function houseTrap(){const e=edgeNear(true,true,2.4,7);if(!e)return false;const all=ghJoined(),key=CAT.key(e.i,e.j,e.a,e.b);delete GH.pass[key];if(ghJoined()<all){GH.pass[key]=1;ghJoined();return false;}GH.pass[key]=1;ghJoined();const q=hsPan(e.x,1.2,e.z);smp('grind',1.1,{dest:q,rate:.75});smp('creak',.9,{dest:q,rate:.6});GH.flash=.25;caption('the wall ahead is moving');setTimeout(()=>{if(!GH.on||HS.on||e.want!==1||mode!=='play')return;const a2=ghJoined();delete GH.pass[key];if(ghJoined()<a2||Math.hypot(e.x-P.x,e.z-P.z)<1.5){GH.pass[key]=1;ghJoined();return;}e.want=0;e.fast=3.2;M.path=null;setTimeout(()=>{e.fast=0;smp('slam',1.3,{dest:q});shakeT=Math.max(shakeT,.6);},430);
  const c=catCell(P.x,P.z);let s=null;for(const f of GH.ED){if(f.kind==='free'&&!f.want&&f.y<=0&&f!==e&&(f.i===c[0]&&f.j===c[1]||f.a===c[0]&&f.b===c[1])){s=f;if(Math.random()<.4)break;}}if(s){holesDrop(s);s.want=1;s.fast=2.6;GH.pass[CAT.key(s.i,s.j,s.a,s.b)]=1;ghJoined();smp('grind',.8,{dest:hsPan(s.x,1.2,s.z),rate:.9,dur:1});}
  if(!GD.told.trap){GD.told.trap=1;msg('The house shut the way in front of you. Look for the one it opened.',4.5);}},520);return true;}
function houseBehind(){const e=edgeNear(false,false,1.1,4.2);if(!e)return false;holesDrop(e);const q=hsPan(e.x,1.2,e.z);smp('creak',1,{dest:q,rate:.45});smp('grind',.7,{dest:q,rate:.55,at:.2});caption('a doorway opens behind you');e.want=1;GH.pass[CAT.key(e.i,e.j,e.a,e.b)]=1;ghJoined();[1.3,1.75,2.2,2.6].forEach((t,i)=>smp('woodlow',.8,{dest:hsPan(e.x,.2,e.z),at:t,rate:.85}));if(GH.c>=2&&M.state==='wander'&&!monIsClose(9)){M.state='search';M.timer=9;M.center.set(e.x,0,e.z);M.target.copy(M.center);M.path=null;}return true;}
let gaT=null,gaW='';function gaSay(k,n){if(!n)gaW=k;else if(gaW!==k)return;const b=MVB[k];if(b&&b.duration){try{const s=actx.createBufferSource(),v=actx.createGain();s.buffer=b;v.gain.value=3.6;s.connect(v);v.connect(master);s.start();if(gaT)try{gaT.stop();}catch(e){}gaT=s;}catch(e){}}else{if(b==='bad')delete MVB[k];mvLoad(k);if((n||0)<25)setTimeout(()=>gaSay(k,(n||0)+1),160);}}
function updHome(dt){fdFind();const mp=mon.position,t=elapsed;
 // swinging doors
 for(const d of GD.list){const e=d.e;if(!e)continue;d.t+=dt;const pd=Math.hypot(e.x-P.x,e.z-P.z),along=Math.abs(e.d?P.x-e.x:P.z-e.z),off=Math.abs(e.d?P.z-e.z:P.x-e.x),mo=Math.hypot(e.x-mp.x,e.z-mp.z);d.g.visible=pd<18;
  if(d.a!==d.to){if(!d.to&&(off<.55&&along<1.3||mo<1.4)){d.to=1;}d.a+=Math.sign(d.to-d.a)*Math.min(Math.abs(d.to-d.a),dt*d.sp);gdSet(d);e.b0.off=d.a>.4;}
  if(d.to&&!d.b&&pd>5.5&&mo>2.5&&d.t>4)gdShut(d);
  if(!d.to&&mo<2.4&&!frozen&&M.path&&!(M.stun>0)){const n=M.path[Math.min(M.pi||0,M.path.length-1)],a=catCell(mp.x,mp.z)+'',b=n?catCell(n.x,n.z)+'':'',A=e.i+','+e.j,B=e.a+','+e.b;if(a===A&&b===B||a===B&&b===A){d.b+=dt;const hu=M.state==='hunt';if(hu)pulse(d,dt,.36,()=>{const q=gdPan(d);smp('thud',1.3,{dest:q,rate:.75});smp('claw',.7,{dest:q});if(pd<7)shakeT=Math.max(shakeT,.4);caption('it is at the door');});if(d.b>(hu?1.9:.8)){gdOpen(d,mp,hu);d.b=0;if(hu)sndT=1.2;}}}else if(d.b>0&&mo>3)d.b=0;}
 // shut in, then the house decides
 if(GD.turn){const q=GD.turn,r=q.r;if(!r.in)GD.turn=null;else{q.t+=dt;if(!q.shut&&q.t>.35){const L=GD.list.filter(d=>d.e&&(d.r===r||gdIn(r,d.e.i,d.e.j)||gdIn(r,d.e.a,d.e.b)));if(L.every(d=>Math.hypot(d.e.x-P.x,d.e.z-P.z)>1.25||!d.to)){L.forEach(d=>gdShut(d,true));q.shut=true;q.t=0;if(!GD.told.d){GD.told.d=1;later(400,()=>msg('The door shuts itself behind you.',3));}}}
  else if(q.shut&&!q.done&&q.t>1.1){q.done=1;if(M.state!=='hunt'&&GH.mv<=0)ghTurn(r);}}}
 if(GD.told.w&&!GH.rooms.some(r=>r.in)&&GD.told.w===1){GD.told.w=2;later(600,()=>msg('This is not the hallway you came from. The front hall and the cellar never move.',5.5));}
 // the house plays along with the hunt
 GD.trap-=dt;GD.back-=dt;const pd=Math.hypot(P.x-mp.x,P.z-mp.z),free=!GH.safeIn&&!GH.end&&!P.hidden&&GH.mv<=0&&!GH.rooms.some(r=>r.in);
 if(free&&M.state==='hunt'&&GH.c>=1&&GD.trap<=0&&pd>4&&pd<16&&(FP.spd||0)>.3){GD.trap=houseTrap()?rr(26,44)/SCARE:.6;}
 if(free&&M.state!=='hunt'&&GD.back<=0&&GH.c>=1&&gscOK()){if(houseBehind()){GD.back=rr(45,80)/SCARE;LIFE.t=Math.max(LIFE.t,8);}else GD.back=2;}
 // the ONLY warning is what you can hear: hands, claws, joints and breath, louder and closer, dull through a wall
 const mv=Math.hypot(mp.x-GD.lx,mp.z-GD.lz),hunting=M.state==='hunt';GD.wt=(GD.wt||0)-dt;if(GD.wt<=0){GD.wt=.25;GD.wall=(typeof clearLine==='function'&&pd<30&&!clearLine(mp.x,mp.z,P.x,P.z))?1:0;}
 const near=Math.max(0,1-pd/30),ga=(.1+2.5*Math.pow(near,1.7))*(GD.wall?.8:1),rt=GD.wall?.85:1,lp=GD.wall?900+1600*near:0;GD.ga=ga;GD.lp=lp;GD.rt=rt;GD.hr=hunting?30:17;
 if(mv>3){GD.lx=mp.x;GD.lz=mp.z;}else if(mv>(hunting?.8:.72)){GD.lx=mp.x;GD.lz=mp.z;if(!SB.mstep&&pd<(hunting?30:17)){smp('claw',.75*ga,{lp,dest:panner,rate:rr(.9,1.5)*rt});if(hunting||(GD.sd=!GD.sd))smp('thud',(hunting?.8:.42)*ga,{lp,dest:panner,rate:rr(1.25,1.6)*rt});}else if(!hunting&&pd<15&&Math.random()<.07)smp('mclick',.8*ga,{lp,dest:panner,rate:rr(.75,.95)*rt});else if(!hunting&&pd<12&&Math.random()<.07)smp('mfing',.7*ga,{lp,dest:panner,rate:rr(.7,.9)*rt});
  GD.dg=(GD.dg||0)+1;if(pd<22&&GD.dg%16===0)smp('cloth',.6*ga,{lp,dest:panner,rate:.6});
  if(++GD.bn%3===0){const o=GO,i=GD.blood++%70;o.position.set(mp.x+rr(-.25,.25),.042+i*.00005,mp.z+rr(-.25,.25));o.rotation.set(0,Math.random()*6,0);o.scale.setScalar(rr(.16,.6));o.updateMatrix();GD.bm.setMatrixAt(i,o.matrix);GD.bm.instanceMatrix.needsUpdate=true;}}
 GD.zt=(GD.zt||0)-dt;{const z=monDead||M.stun>0||SHF.on?0:pd<6.5?2:pd<14?1:0;if(z>(GD.zn||0)&&GD.zt<=0){GD.zt=z>1?14:22;if(z>1){smp('mgrowl',1.35,{dest:panner,rate:rr(.75,.9)})||smp('groan',1.3,{dest:panner,rate:.6,at:.12});smp('hiss',.8,{dest:panner,rate:.62});for(let i=0;i<4;i++)smp('snap',.8,{dest:panner,rate:rr(.8,1.4),at:.1+i*.12,dur:.1});caption('it is right here');}else{smp('mduck',1.1,{lp,dest:panner,rate:.7})||smp('groan',1.15,{lp,dest:panner,rate:.5});smp('woodlow',1.2,{lp,dest:panner,at:.35});smp('creak',.9,{lp,dest:panner,rate:.5,at:.5});caption('something heavy is close');}}GD.zn=z;}
 if(pd<14&&!(M.stun>0))pulse(GD.br||(GD.br={}),dt,hunting?1.9:2.6+pd*.16,()=>smp('mbreath',(hunting?1:.7)*ga,{dest:panner,rate:hunting?1.1:.85})||smp('breath',(hunting?1.1:.75)*ga,{dest:panner,rate:hunting?.85:.6}));
 // squeezing through a hole
 
 // freezes when the house moves, then lunges
 if(M.frz>0){M.frz-=dt;if(M.frz<=0){M.burst=Math.max(M.burst||0,1.3);if(pd<18){for(let i=0;i<4;i++)smp('snap',.8,{dest:panner,rate:rr(.9,1.5),at:i*.05,dur:.1});sfx.screech();}}}
 const cl=GH.rooms.find(r=>r.anc==='cellar');if(cl){const d=Math.hypot(cl.x-P.x,cl.z-P.z);if(d<8)pulse(GD.dr||(GD.dr={}),dt,5.2,()=>smp('drip',.5*(1-d/9),{dest:hsPan(cl.x+1,.2,cl.z+1)}));}
 const fo=GH.rooms.find(r=>r.anc==='foyer');if(fo){const d=Math.hypot(fo.x-P.x,fo.z-P.z);if(d<7)pulse(GD.ck||(GD.ck={}),dt,3.05,()=>smp('tick',.45*(1-d/8),{fix:1,dest:hsPan(fo.x-2.6,1.6,fo.z-2.4)}));}}
// the two rooms that never move: Grandpa's front hall, and his cellar
GH.stoneM=(()=>{const m=darkStoneM.clone();m.color=new T.Color(.17,.15,.135);['map','bumpMap'].forEach(k=>{if(m[k]){m[k]=m[k].clone();m[k].wrapS=m[k].wrapT=T.RepeatWrapping;m[k].repeat.set(3,2);m[k].needsUpdate=true;}});return m;})();
(function(){const w=GH.m.maho,ir=new T.MeshStandardMaterial({color:LN(0x17171a),metalness:.7,roughness:.55}),st=new T.MeshStandardMaterial({color:LN(0x2c2a28),roughness:1}),mk=(n,f)=>{const g=new T.Group();g.visible=false;GH.g.add(g);const s={n,g,up:null,anc:1};f(g,s);RSET.push(s);};
 const bxs=new T.MeshStandardMaterial({color:LN(0x6b4d2c),roughness:1}),tp=new T.MeshStandardMaterial({color:LN(0x9a8a62),roughness:.6});
 GH.mb=[];GH.movebox=(p,x,y,z,s,ry)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;g.userData.s=s;GH.mb.push(g);p.add(g);return g;};
 mk('foyer',(g,s)=>{[[-2.5,0,2.2,.62,.2],[-2.45,.5,2.25,.5,.6],[-1.75,0,2.45,.55,-.3],[2.55,0,1.1,.6,1.2]].forEach(q=>GH.movebox(g,...q));const h=new T.Group();h.add(cyl(.025,.03,1.75,0,.88,0,w,8));h.add(cyl(.22,.25,.05,0,.025,0,w,12));g.add(h);h.position.set(2.5,0,-2.4);s.coats=[];const cm=[0x14120f,0x1d1712,0x101418,0x1a1010,0x141a12,0x0c0c0e];for(let i=0;i<6;i++){const a=i*1.05,c=new T.Mesh(new T.CylinderGeometry(.09,.2,1.15,9),new T.MeshStandardMaterial({color:LN(cm[i]),roughness:1}));c.position.set(Math.cos(a)*.17,1.02,Math.sin(a)*.17);c.scale.z=.6;c.rotation.y=-a;c.visible=i<1;h.add(c);s.coats.push(c);}s.v=0;s.re=()=>{s.v++;s.coats.forEach((c,i)=>{c.visible=i<s.v;});if(s.v===3)later(800,()=>{});};});
 mk('cellar',(g,s)=>{const f=bx(6.2,.02,6.2,0,.035,0,GH.stoneM);g.add(f);g.add(bx(6.3,3,.06,0,1.5,-3.06,GH.stoneM));g.add(bx(.06,3,6.3,3.06,1.5,0,GH.stoneM));g.add(bx(6.3,.04,6.3,0,2.97,0,GH.stoneM));const gr=new T.Mesh(new T.PlaneGeometry(.5,.34),new T.MeshBasicMaterial({color:0xff5a18}));gr.position.set(-1.62,.55,-1.62);gr.rotation.y=Math.PI/4;g.add(gr);gr.visible=false;s.gr=gr;
  [[-1.2,2.75],[.4,2.65],[1.5,2.8]].forEach(q=>{const p=cyl(.05,.05,6.2,q[0],q[1],0,ir,8);p.rotation.x=Math.PI/2;g.add(p);});s.ch=[];for(let i=0;i<5;i++){const c=new T.Group();for(let k=0;k<9;k++){const l=new T.Mesh(new T.TorusGeometry(.035,.009,5,9),ir);l.position.y=-k*.068;l.rotation.y=k%2*1.57;c.add(l);}c.position.set(-.6+i*.62,2.95,1.6-(i%2)*.7);g.add(c);s.ch.push(c);}const pl2=new T.Mesh(new T.CircleGeometry(.5,24),new T.MeshStandardMaterial({color:LN(0x240202),roughness:.06,metalness:.2}));pl2.rotation.x=-Math.PI/2;pl2.position.set(1,.05,1);g.add(pl2);s.pool=pl2;s.re=()=>{pl2.scale.setScalar(.8+GH.c*.35);};
  s.up=(t)=>{gr.material.color.setHex(Math.sin(t*9)+Math.sin(t*23)>.4?0xff7a28:0xd84010);s.ch.forEach((c,i)=>{c.rotation.z=Math.sin(t*.9+i)*.05;});};});})();
function anchorModels(){GH.mb.forEach(g=>{const m=hmNew('mbox');m.scale.setScalar(g.userData.s);g.add(m);groundShadow(g,g.userData.s*1.7,g.userData.s*1.6,0,0,g.position.y>.1?.005:.045);});const F=RSET.find(s=>s.n==='foyer'),put=(s,n,x,y,z,ry,k)=>{const m=hmNew(n);m.position.set(x,y,z);m.rotation.y=ry||0;m.scale.setScalar(k||1);s.g.add(m);return m;};put(F,'door',0,0,3.1,Math.PI);put(F,'case',0,0,3.1);put(F,'clock',-2.7,0,-2.5,.7);put(F,'chair',2.45,0,2.3,-2.4);put(F,'stag',-3.0,2,.0,Math.PI/2);[[.75,.12],[1.25,-.1],[1.75,.08]].forEach(q=>{const b=bx(2.6,.17,.05,0,q[0],2.95,GH.m.wood||GH.m.maho);b.rotation.z=q[1];F.g.add(b);F.pl=F.pl||[];F.pl.push(b);});const C2=RSET.find(s=>s.n==='cellar');put(C2,'candles',2.3,0,2.4);put(C2,'boiler',-2.05,0,-2.05,Math.PI/4);groundShadow(C2.g,2.2,2.2,-2.05,-2.05,.06);put(C2,'jars',1.55,0,-2.78);put(C2,'mbox',2.5,0,.6,.4,.6);gdPlaceSafe();}
function gdPlaceSafe(){if(GH.gs&&GH.rooms&&GH.rooms.length)gdPlace();}

// ===================== THE OPENING: GRANDPA LEFT YOU THE HOUSE =====================
// painted backdrop for the opening: storm sky, moon, hills, a ruined church, layers of pine forest and mist
function extSky(g){const W=HI?4096:2048,H=W/4,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),u=W/4096;let sd=77;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},rg=(a,b)=>a+r()*(b-a);
 x.scale(u,u);let q=x.createLinearGradient(0,0,0,1024);[[0,'#04060c'],[.35,'#0b1220'],[.62,'#1c2a3a'],[.8,'#3a4a55'],[1,'#2a343c']].forEach(s=>q.addColorStop(s[0],s[1]));x.fillStyle=q;x.fillRect(0,0,4096,1024);
 const blob=(px,py,rx,ry,col,a)=>{x.save();x.translate(px,py);x.scale(1,ry/rx);const s=x.createRadialGradient(0,0,0,0,0,rx);s.addColorStop(0,'rgba('+col+','+a+')');s.addColorStop(1,'rgba('+col+',0)');x.fillStyle=s;x.fillRect(-rx,-rx,rx*2,rx*2);x.restore();};
 const MX=2560,MY=330;blob(MX,MY,620,520,'150,180,205',.5);x.fillStyle='#dfe6e2';x.beginPath();x.ellipse(MX,MY,50,60,0,0,7);x.fill();[[-18,-12,17],[20,8,22],[-8,26,12],[26,-26,9]].forEach(k=>blob(MX+k[0],MY+k[1],k[2],k[2],'120,132,138',.6));
 for(let i=0;i<260;i++){const y=rg(0,640),k=y/640,w=rg(120,460),px=rg(-200,4300),near=Math.max(0,1-Math.hypot(px-MX,(y-MY)*1.6)/900);blob(px,y,w,w*rg(.12,.24),r()<.62?'5,8,14':(60+near*110|0)+','+(76+near*115|0)+','+(94+near*115|0),rg(.12,.34));}
 for(let i=0;i<9;i++)blob(MX+rg(-190,190),MY+rg(10,70),rg(120,240),rg(10,20),'8,11,18',.62);
 const ridge=(base,amp,col,f)=>{const a=rg(0,9),b=rg(0,9),Y=t=>base+Math.sin(t*.0017*f+a)*amp+Math.sin(t*.0052*f+b)*amp*.35+Math.sin(t*.021*f+a)*amp*.07;x.fillStyle=col;x.beginPath();x.moveTo(0,1024);for(let t=0;t<=4096;t+=8)x.lineTo(t,Y(t));x.lineTo(4096,1024);x.fill();return Y;};
 const mist=(y,a,n)=>{for(let i=0;i<n;i++)blob(rg(0,4096),y+rg(-26,26),rg(260,620),rg(22,52),'128,150,160',a);};
 const pine=(px,py,h,col)=>{x.fillStyle=col;x.fillRect(px-h*.018,py-h*.96,h*.036,h);const n=9+(h/22|0);for(let i=0;i<n;i++){const k=i/n,y=py-h*(1-k*.88),w=h*(.03+.2*k)*rg(.65,1.15);x.beginPath();x.moveTo(px,y-h*.07);x.lineTo(px-w,y+h*.05*rg(.6,1.5));x.lineTo(px,y+h*.015);x.lineTo(px+w*rg(.7,1.1),y+h*.05*rg(.6,1.5));x.fill();}};
 ridge(640,54,'#27343f',1);mist(700,.13,16);const Y2=ridge(705,46,'#1b262f',1.5);
 // the ruined church on the hill, bell still hanging in the tower
 {x.save();const cx=1180,cy=Y2(1180)+22;blob(cx+60,cy-250,620,330,'96,122,142',.5);const hg=x.createLinearGradient(0,cy-30,0,cy+190);hg.addColorStop(0,'#0a1016');hg.addColorStop(1,'rgba(20,29,37,0)');x.fillStyle=hg;x.beginPath();x.moveTo(cx-620,cy+190);x.bezierCurveTo(cx-330,cy+120,cx-230,cy-16,cx-60,cy-16);x.lineTo(cx+350,cy-14);x.bezierCurveTo(cx+560,cy+6,cx+640,cy+130,cx+860,cy+190);x.fill();x.translate(cx,cy);x.scale(1.4,1.45);x.translate(-cx,-cy);x.fillStyle='#0a1016';x.fillRect(cx-34,cy-190,68,200);x.beginPath();x.moveTo(cx-42,cy-188);x.lineTo(cx-4,cy-310);x.lineTo(cx+6,cy-286);x.lineTo(cx+42,cy-188);x.fill();x.fillRect(cx+30,cy-92,190,100);x.beginPath();x.moveTo(cx+26,cy-90);x.lineTo(cx+70,cy-150);x.lineTo(cx+118,cy-146);x.lineTo(cx+132,cy-108);x.lineTo(cx+160,cy-128);x.lineTo(cx+226,cy-90);x.fill();x.fillStyle='#4a5c68';x.beginPath();x.arc(cx,cy-150,17,Math.PI,0);x.rect(cx-17,cy-150,34,36);x.fill();[70,118,166].forEach(d=>{x.beginPath();x.arc(cx+d,cy-54,8,Math.PI,0);x.rect(cx+d-8,cy-54,16,28);x.fill();});x.fillStyle='#0c1319';x.beginPath();x.moveTo(cx-10,cy-118);x.quadraticCurveTo(cx-7,cy-146,cx,cy-147);x.quadraticCurveTo(cx+7,cy-146,cx+10,cy-118);x.fill();x.strokeStyle='#10181f';x.lineWidth=4;x.beginPath();x.moveTo(cx-4,cy-306);x.lineTo(cx-4,cy-340);x.moveTo(cx-14,cy-328);x.lineTo(cx+6,cy-328);x.stroke();for(let i=0;i<22;i++){const px=cx+rg(-330,480),h=rg(12,28),yy=Y2(px)+6;x.fillStyle='#0a1016';if(r()<.4){x.fillRect(px-2,yy-h,4,h);x.fillRect(px-8,yy-h*.75,16,4);}else{x.beginPath();x.arc(px,yy-h+6,7,Math.PI,0);x.rect(px-7,yy-h+6,14,h);x.fill();}}x.restore();}
 for(let i=0;i<170;i++){const px=rg(0,4096);if(px>930&&px<1620)continue;pine(px,Y2(px)+14,rg(50,120),'#141e26');}mist(790,.16,18);
 const Y3=ridge(800,26,'#0d151b',2);for(let i=0;i<190;i++){const px=rg(0,4096);pine(px,Y3(px)+20,rg(80,190)*(px>900&&px<1600?.42:1),'#0c1319');}mist(868,.15,20);
 const Y4=ridge(890,14,'#05090c',3);for(let i=0;i<120;i++){const px=rg(0,4096);pine(px,Y4(px)+24,rg(90,250)*(px>880&&px<1620?.36:1),'#05090c');}mist(930,.1,16);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=T.RepeatWrapping;t.repeat.x=-1;t.offset.x=1;t.anisotropy=4;const A=Math.PI*1.16,R1=86,m=new T.Mesh(new T.CylinderGeometry(R1,R1,66,64,1,true,Math.PI-A/2,A),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false}));m.position.set(0,27,14);m.renderOrder=-1;g.add(m);
 // low mist that drifts across the yard
 const k=document.createElement('canvas');k.width=256;k.height=64;const y=k.getContext('2d');for(let i=0;i<34;i++){const px=36+r()*184,py=26+r()*18,w=14+r()*22,s=y.createRadialGradient(px,py,0,px,py,w);s.addColorStop(0,'rgba(150,170,180,.16)');s.addColorStop(1,'rgba(150,170,180,0)');y.fillStyle=s;y.fillRect(0,0,256,64);}const mt=new T.CanvasTexture(k),fogs=[];[[-14,-9,40],[16,-12,44],[-20,8,30],[19,7,28],[-13,20,20],[14,22,20]].forEach((p,i)=>{const f=new T.Mesh(new T.PlaneGeometry(p[2],6.5),new T.MeshBasicMaterial({map:mt,transparent:true,depthWrite:false,fog:false,opacity:.55}));f.position.set(p[0],1.7,p[1]);f.userData.x=p[0];f.userData.v=(i%2?1:-1)*(.5+i*.08);g.add(f);fogs.push(f);});
 return {m,fogs,at(t,fl){m.material.color.setScalar(1+fl*7);fogs.forEach(f=>{f.position.x=f.userData.x+f.userData.v*t;f.updateMatrix();f.updateMatrixWorld(true);});}};}
let EXT=null;function mkExt(){if(EXT)return EXT;const g=new T.Group(),X=440,Z=-320,wd=new T.MeshStandardMaterial({color:LN(0x23211f),roughness:.95}),dk=new T.MeshStandardMaterial({color:LN(0x100e0e),roughness:1}),tr=new T.MeshStandardMaterial({color:LN(0x3a3530),roughness:.9}),gd=new T.MeshStandardMaterial({color:LN(0x14160f),roughness:1}),pa=new T.MeshStandardMaterial({color:LN(0x2e2a25),roughness:1}),lit=new T.MeshBasicMaterial({color:0xffb45a}),off=new T.MeshStandardMaterial({color:LN(0x05070a),roughness:.15,metalness:.4});
 const fl=new T.Mesh(new T.PlaneGeometry(160,160),gd);fl.rotation.x=-Math.PI/2;g.add(fl);const p=new T.Mesh(new T.PlaneGeometry(3.4,46),pa);p.rotation.x=-Math.PI/2;p.position.set(0,.02,26);g.add(p);
 hmGeo('mansion').forEach(q=>{const m=new T.Mesh(q[0],q[1]===HMAT.wood?wood2:q[1]===HMAT.plain?plain2:q[1]);m.scale.setScalar(4);m.castShadow=m.receiveShadow=true;g.add(m);});fl.receiveShadow=p.receiveShadow=true;
 const L=new T.Mesh(new T.PlaneGeometry(1.0,1.66),lit.clone());L.position.set(-6.22,8.8,4.14);g.add(L);
 const sil=new T.Group();hmClip('shade',.78).forEach(m=>sil.add(m));sil.scale.set(.86,.86,.05);sil.position.set(-6.2,7.36,4.17);g.add(sil);
 const tree=(x,z,h)=>{const br=(px,py,pz,a,b,l,r,n)=>{const e=[px+Math.sin(a)*Math.sin(b)*l,py+Math.cos(b)*l,pz+Math.cos(a)*Math.sin(b)*l],m=cyl(r*.6,r,l,(px+e[0])/2,(py+e[1])/2,(pz+e[2])/2,dk,5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(e[0]-px,e[1]-py,e[2]-pz).normalize());g.add(m);if(n)for(let i=0;i<2+(n>2?1:0);i++)br(e[0],e[1],e[2],a+rr(-2,2),b+rr(.2,.75),l*.68,r*.6,n-1);};br(x,0,z,rr(0,6),.08,h,.2,3);};[[-9,12,3.4],[9.5,10,3.8],[-5.5,22,3],[6.5,25,3.6],[-12,4,4],[13,2,4]].forEach(q=>tree(...q));for(let i=0;i<34;i++){const x=(i<17?-1:1)*(1.9+((i%17)*.95));g.add(cyl(.02,.02,1.7,x,.85,34,dk,5));}[-1.9,1.9].forEach(x=>{g.add(bx(.62,.3,.62,x,.15,34,GH.stoneM));g.add(bx(.5,2.3,.5,x,1.3,34,GH.stoneM));g.add(bx(.66,.14,.66,x,2.5,34,GH.stoneM));const b=new T.Mesh(new T.SphereGeometry(.2,16,12),GH.stoneM);b.position.set(x,2.74,34);g.add(b);});
 const dr=hmNew('door');dr.position.set(0,.5,4.05);dr.scale.set(.8,1.02,1);g.add(dr);const cs=hmNew('case');cs.position.copy(dr.position);cs.scale.copy(dr.scale);g.add(cs);const bg=extSky(g);{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#8c8c86';x.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=40+Math.random()*150|0;x.fillStyle='rgba('+v+','+v+','+(v*.9|0)+',.32)';const s=1+Math.random()*7;x.fillRect(Math.random()*256,Math.random()*256,s,s*.6);}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(34,34);t.encoding=T.sRGBEncoding;t.anisotropy=4;gd.map=t;gd.color.multiplyScalar(2.2);const t2=t.clone();t2.needsUpdate=true;t2.repeat.set(1.6,20);pa.map=t2;pa.color.multiplyScalar(2);
 const gg=[];for(let i=0;i<1500;i++){const a=(Math.random()<.5?-1:1)*(2+Math.pow(Math.random(),1.5)*22),z=5+Math.random()*40,h=.16+Math.random()*.42,b=Math.random()*6.3,w=.05,l=(Math.random()-.5)*.3;gg.push(a-Math.cos(b)*w,0,z-Math.sin(b)*w,a+Math.cos(b)*w,0,z+Math.sin(b)*w,a+l,h,z+l);}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(gg,3));const n=new Float32Array(gg.length);for(let i=1;i<n.length;i+=3)n[i]=1;G.setAttribute('normal',new T.BufferAttribute(n,3));g.add(new T.Mesh(G,new T.MeshStandardMaterial({color:LN(0x35321f),roughness:1,side:T.DoubleSide})));
 [[-4.6,29,.12],[-7.4,27,-.1],[-6.1,23.6,.06],[-9.6,24,.2],[5.2,28.4,-.14],[8.2,27,.08],[4.6,21.5,.1],[8.8,20.6,-.18],[-4.3,18,-.07]].forEach((q,i)=>{const b=new T.Group(),h=.8+(i%3)*.22;b.add(bx(.62,h,.14,0,h/2,0,GH.stoneM));const k=new T.Mesh(new T.CylinderGeometry(.31,.31,.14,16),GH.stoneM);k.rotation.x=Math.PI/2;k.position.y=h;b.add(k);b.position.set(q[0],-.06,q[1]);b.rotation.set(q[2]*.6,q[2]*2,q[2]);b.traverse(o=>{o.castShadow=true;});g.add(b);});}g.position.set(X,0,Z);g.traverse(o=>{if(o.isMesh&&o.geometry.type==='CylinderGeometry')o.castShadow=true;});scene.add(g);g.updateMatrixWorld(true);g.traverse(o=>{o.matrixAutoUpdate=false;});return EXT={g,X,Z,L,sil,bg};}
function homeIntro(done){const E2=mkExt(),X=E2.X,Z=E2.Z,F=GH.rooms[0],fx=F.x,fz=F.z,fs=F.set,Ls=CAT.lights.filter(l=>l.L).map(l=>l.L),sv={d:scene.fog.density,c:scene.fog.color.getHex()};const lt=(i,x,y,z,c,p,d)=>{const L=Ls[i];if(!L)return;L.visible=true;L.position.set(x,y,z);L.color.setHex(c);L.intensity=p;L.distance=d;},none=()=>Ls.forEach(L=>{L.intensity=0;});
 const bolt=(t,a)=>{const d=t-a;return d<0||d>.75?0:d<.07?1:d<.14?.15:d<.22?.85:Math.max(0,.6-(d-.22)*1.15);},sky=(t,a)=>{const f=bolt(t,a);E2.bg.at(t,f);hemi.intensity=.95+f*6;};const ext=on=>{E2.g.visible=on;skyG.children.forEach(o=>{if(o.position.y>100&&o.position.y<200)o.visible=!on;});GH.g.visible=!on;scene.fog.density=on?.016:sv.d;scene.fog.color.setHex(on?0x0a0e16:sv.c);hemi.intensity=on?.95:.09;moon.intensity=on?1.5:0;if(on){moon.target.position.set(X,0,Z+12);moon.position.set(X-38,52,Z+62);}else{moon.target.position.set(0,0,0);moon.position.set(-60,90,-45);}moon.target.updateMatrixWorld();moon.shadow.needsUpdate=true;};const door=fs.g.children.filter(c=>Math.abs(c.position.z-3.1)<.01),pl2=fs.pl||[];mon.visible=true;mon.position.set(GH.x0+1.6,0,GH.z0+1.6);
 const fin=()=>{ext(false);E2.g.visible=false;moon.intensity=0;pl2.forEach(b=>{b.visible=true;});door.forEach(d=>{d.visible=true;});Ls.forEach(L=>{L.distance=9;});hemi.intensity=.055;scene.background.copy(SKY);if(gaT)try{gaT.stop();}catch(e){}done();};
 playCut([
  {dur:8,fi:1.4,sub:'“If you are reading this, then I am gone, and the house is yours. I’m sorry.”',start(){ext(true);none();lt(0,X,1.2,Z+30,0xfff0d0,2.2,30);lt(1,X,3,Z+6.5,0xffa050,.9,9);gaSay('ga_1');smp('wind',.5,{a:1});smp('owl',.3,{at:2.6,dest:wet});smp('thunder',.5,{at:5.6});},cam(k,t){sky(t,5);camAt([X+1.4-k*1.1,1.7+k*.2,Z+46-k*22],[X-k*1,4+k*1.5,Z]);Ls[0].position.z=Z+40-k*22;}},
  {dur:7.5,sub:'“I bought it cheap, the winter after the family disappeared. Nobody in town would tell me why.”',start(){ext(true);none();lt(0,X-1,1.4,Z+12,0xfff0d0,1.6,16);lt(1,X-6,8.8,Z+7,0xffa050,1.2,7);gaSay('ga_2');smp('thunder',.7,{at:4.6});},cam(k,t){sky(t+8,12.4);camAt([X-1.6-k*1.2,2.1,Z+15-k*2.2],[X-5+k*-.8,6+k*2.2,Z+4]);const on=t<4.7||t>4.8&&t<4.95;E2.L.material.color.setHex(on?0xffb45a:0x05070a);E2.sil.visible=on&&t>1.6;}},
  {dur:7.6,sub:'“The rooms do not stay where you left them. The front hall does. The cellar does. Trust those two.”',start(){ext(false);E2.L.material.color.setHex(0xffb45a);pl2.forEach(b=>{b.visible=false;});none();lt(0,fx,2.4,fz,0xffb468,0,10);lt(1,fx,1.5,fz+3,0x8fb0ff,1.1,6);gaSay('ga_3');smp('latch',.8);smp('dopen',1,{at:.3,rate:.8});smp('creak',.9,{at:.7,rate:.45});for(let i=0;i<5;i++)smp('wood',.6,{at:1.6+i*.75});},cam(k,t){ghLod(false,fx,fz);camAt([fx+.3,1.62,fz+2.85-k*1.5],[fx-.5+k*.7,1.35,fz-3]);if(Ls[0])Ls[0].intensity=t<1.8?0:t<2.5?(Math.sin(t*50)>0?.9:.1):.95;}},
  {dur:8.8,sub:'“I took six things from the dead, and that woke it. Find them. Bring them to the bell, and it will sleep.”',start(){ext(false);none();lt(0,fx,2.4,fz,0xffb468,.8,10);lt(1,fx-2.2,1.4,fz+1.6,0xffa850,.7,5);gaSay('ga_4');smp('page',.7);},cam(k,t){ghLod(false,fx,fz);camAt([fx-.9+k*.5,1.25,fz+1.2],[fx-2.3+k*4.4,.75+k*.55,fz+2.2-k*4.6]);}},
  {dur:7.2,fo:.5,sub:'“Light the candles. Keep the salt. And whatever knocks tonight… do not let it know you are home.”',start(){ext(false);none();pl2.forEach(b=>{b.visible=false;});lt(0,fx,2.4,fz,0xffb468,.8,10);gaSay('ga_5');smp('dclose',1.3,{at:.4,rate:.75});smp('slam',1.1,{at:.45});[3.6,4.1,4.6,5.1,5.6].forEach(t=>{smp('thud',1,{at:t,rate:.9});smp('latch',.5,{at:t+.02,rate:1.5});});},cam(k,t){ghLod(false,fx,fz);camAt([fx+.2,1.6,fz-1.4+k*1.2],[fx,1.35,fz+3.1]);[3.6,4.3,5.1].forEach((q,i)=>{if(pl2[i])pl2[i].visible=t>q;});if(t>3.6)shakeT=.12;if(t>.5&&Ls[0])Ls[0].intensity=t<.75?.1:.75;}}
 ],fin);}
// ===================== SCULPTED FIGURES, THE MANSION OUTSIDE, AND SHADOWS UNDER THINGS =====================
const wood2=new T.MeshStandardMaterial({map:TW,vertexColors:true,color:0xffffff,roughness:.92}),plain2=new T.MeshStandardMaterial({vertexColors:true,roughness:.9});
(function(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,63);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(.55,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);GH.blobM=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});GH.blobG=new T.PlaneGeometry(1,1);GH.blobG.rotateX(-Math.PI/2);})();
function groundShadow(g,w,d,x,z,y){const m=new T.Mesh(GH.blobG,GH.blobM);m.scale.set(w,1,d);m.position.set(x||0,y||.045,z||0);m.renderOrder=1;g.add(m);return m;}
function hmClip(n,y0){return hmGeo(n).map(q=>{const g=q[0],ix=g.index.array,p=g.attributes.position.array,o=[];for(let i=0;i<ix.length;i+=3)if(p[ix[i]*3+1]>y0&&p[ix[i+1]*3+1]>y0&&p[ix[i+2]*3+1]>y0)o.push(ix[i],ix[i+1],ix[i+2]);const c=new T.BufferGeometry();for(const a in g.attributes)c.setAttribute(a,g.attributes[a]);c.setIndex(o);return new T.Mesh(c,q[1]);});}
// the chalk face: at the far end of a dark hallway you only see its eyes and its teeth
(function(){const mk=op=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.strokeStyle='#cfd6dc';x.lineCap='round';const ch=(n,f,a,w)=>{for(let i=0;i<n;i++){const p=f(i/n);x.globalAlpha=a*rr(.3,1);x.lineWidth=rr(.5,w);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);x.stroke();}};
  ch(420,k=>{const a=rr(1.9,4.5),r=rr(168,204),b=a+rr(.03,.12);return[256+Math.cos(a)*r*.82,250+Math.sin(a)*r*1.12,256+Math.cos(b)*r*.82,250+Math.sin(b)*r*1.12];},.20,2);ch(200,k=>{const u=rr(-105,105),y=rr(66,112)+u*u*.004;return[256+u,y,256+u+rr(12,34),y+rr(-4,4)];},.14,1.6);
  [-1,1].forEach(s=>{const ex=256+s*66,ey=196-s*8;x.globalAlpha=.95;x.fillStyle='#d8dee2';x.beginPath();x.moveTo(ex-44,ey+6);x.quadraticCurveTo(ex-4,ey-32,ex+44,ey-4);x.quadraticCurveTo(ex+2,ey+27,ex-44,ey+6);x.fill();x.fillStyle='#000';x.beginPath();x.arc(ex+3,ey-2,15,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(ex+8,ey-8,3.4,0,7);x.fill();ch(60,k=>{const a=rr(0,6.28);return[ex+Math.cos(a)*46,ey+Math.sin(a)*27,ex+Math.cos(a)*rr(50,66),ey+Math.sin(a)*rr(30,42)];},.12,1.4);});
  const t=(u,y,h)=>{x.globalAlpha=.9;x.fillStyle='#ccd2d2';x.beginPath();x.moveTo(256+u-10,y);x.quadraticCurveTo(256+u-13,y+h*.5,256+u+rr(-3,3),y+h);x.quadraticCurveTo(256+u+13,y+h*.45,256+u+10,y);x.fill();};for(let i=0;i<8;i++){const u=-98+i*28,k=1-Math.abs(u)/150;t(u+rr(-4,4),300-k*14-op*8,rr(26,46)*(1+op*.4));t(u*.82+rr(-4,4),372+k*18+op*62,-rr(24,44)*(1+op*.4));}
  const q=new T.CanvasTexture(c);q.encoding=T.sRGBEncoding;return q;};GSC.cf=[mk(0),mk(1)];const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:GSC.cf[0],transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,opacity:0}));m.visible=false;GH.g.add(m);GSC.cm=m;})();
function swapIn(g,n,o){o=o||{};g.children.slice().forEach(c=>g.remove(c));const m=hmNew(n);m.rotation.y=o.ry||0;if(o.s)m.scale.set(...o.s);if(o.y)m.position.y=o.y;g.add(m);return m;}
function furnBuild(){GPROP.forEach(p=>{const n={lamp:'lamp',coat:'stand',table:'vase',piano:'piano'}[p.k];if(!n)return;swapIn(p.g,n);groundShadow(p.g,n==='piano'?2:1.05,n==='piano'?1.2:.85);if(n==='stand'){const c=hmNew('coat');c.position.set(.13,1.6,.02);c.rotation.y=Math.PI/2;c.scale.set(.9,.95,.75);p.g.add(c);}if(n==='vase'){const c=hmNew('candles');c.position.set(.25,.8,0);c.scale.setScalar(.7);p.g.add(c);}});
 (GH.chG||[]).forEach(g=>{swapIn(g,'dchair');groundShadow(g,.8,.8);});(GH.tbG||[]).forEach(q=>{q.m.forEach(c=>q.g.remove(c));if(q.g!==RSET.find(s=>s.n==='dinner').g){const t=hmNew('dtable');t.scale.z=.68;q.g.add(t);}});
 const D=RSET.find(s=>s.n==='dinner');D.g.children.slice().forEach(c=>{if(c.isMesh&&c.geometry.type==='CylinderGeometry')D.g.remove(c);});D.g.add(hmNew('dtable'));groundShadow(D.g,2,4.2);
 const N=RSET.find(s=>s.n==='nursery').g,cr=N.children[0];swapIn(cr,'crib');groundShadow(cr,1.4,2);const B=RSET.find(s=>s.n==='bedroom').g,nt=hmNew('night');nt.position.set(-1.3,0,-2.35);B.add(nt);B.children.forEach(c=>{if(c.isGroup&&c.visible&&Math.abs(c.position.x+1.3)<.01&&c!==nt)c.position.set(-1.3,.62,-2.35);});
 const C=GH.core;if(C){C.children.slice(0,2).forEach(c=>C.remove(c));C.add(hmNew('altar'));groundShadow(C,4.4,4.4);}}
function figBuild(){furnBuild();const s=GH.sil;s.children.slice(1).forEach(m=>s.remove(m));hmClip('shade',.78).forEach(m=>{m.scale.set(1,1,.16);m.position.set(0,-1.67,.05);s.add(m);});
 (GH.coatG||[]).forEach(g=>{g.userData.old.forEach(o=>g.remove(o));const c=hmNew('coat');c.position.set(0,1.72,.04);g.add(c);});
 GSC.pk=hmNew('peek');GSC.pk.visible=false;GH.g.add(GSC.pk);const F=RSET.find(q=>q.n==='foyer');F.coats.forEach((c,i)=>{const n=hmNew('coat');n.position.copy(c.position);n.position.y=1.62;n.position.multiply(new T.Vector3(1.15,1,1.15));n.rotation.y=Math.atan2(c.position.x,c.position.z);n.scale.set(.86,.92,.7);n.visible=c.visible;c.parent.add(n);c.parent.remove(c);F.coats[i]=n;});}
function peekStart(){if(GSC.pp||!GSC.pk)return false;const r=GH.rooms.find(r=>r.in&&r.anc!=='cellar');if(!r)return false;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let b=null,bd=-2;for(const d of GD.list){if(!d.e||d.to||d.a>0||d.r!==r)continue;const dx=d.e.x-P.x,dz=d.e.z-P.z,q=Math.hypot(dx,dz);if(q<2.2||q>5.6||Math.hypot(d.e.x-mon.position.x,d.e.z-mon.position.z)<4)continue;const c=(dx*fx+dz*fz)/q;if(c>bd){bd=c;b=d;}}if(!b)return false;const e=b.e,sg=e.d?Math.sign(P.z-e.z)||1:Math.sign(P.x-e.x)||1,k=GSC.pk;b.g.add(k);k.rotation.y=sg>0?0:Math.PI;k.position.set(sg*.8,0,-sg*.24);k.visible=true;GSC.pp={d:b,sg,t:0,s:0,out:0,q:0};const p=gdPan(b);smp('latch',.4,{dest:p});smp('creak',.85,{dest:p,rate:.38,at:.15});smp('creak',.6,{dest:p,rate:.45,at:1.1});preDip(.12,.8);caption('a door, opening slowly');return true;}
function peekEnd(){const q=GSC.pp;if(!q)return;GSC.pp=null;GSC.pk.visible=false;if(q.d.e&&!q.d.to){q.d.a=0;gdSet(q.d);}ambLevel(1,2.5);}
function updFig(dt){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),q=GSC.pp;
 if(q){const e=q.d.e;q.t+=dt;if(!e||q.d.to||GH.safeIn||mode!=='play')peekEnd();else{const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz)||1,see=(dx*fx+dz*fz)/d>.86;if(see&&q.out>.6)q.s+=dt;const back=q.s>1.7||q.t>9||d<1.7;q.out+=((back?0:1)-q.out)*Math.min(1,dt*(back?5:1.5));const o=q.sg>0?0:1;q.d.lf[o].rotation.y=(o?-1:1)*q.sg*1.25*Math.min(1,q.out*1.25);const k=GSC.pk;k.position.x=q.sg*(.80-.70*q.out);k.rotation.z=q.sg*(1-q.out)*-.22+Math.sin(q.t*13)*.004;if(!q.n&&q.s>0){q.n=1;smp('gasp',.6,{dest:gdPan(q.d),rate:.55});}
   if(back&&!q.b){q.b=1;const hit=q.s>0&&scareRoll(.42);gscDone('peek');if(hit){peekEnd();anyFace();return;}smp('creak',.7,{dest:gdPan(q.d),rate:.7});smp('dclose',.7,{dest:gdPan(q.d),at:.45});for(let i=0;i<6;i++)smp('woodlow',.8,{dest:gdPan(q.d),at:.7+i*.13,rate:1.25});caption('it was watching you');}
   if(back&&q.out<.03)peekEnd();}}
 const c=GSC.ch;if(c){c.t+=dt;const m=GSC.cm,d=Math.hypot(c.x-P.x,c.z-P.z);GH.flash=Math.max(GH.flash,.2);m.lookAt(camera.position.x,m.position.y,camera.position.z);if(!c.go){m.material.opacity=Math.min(.95,c.t*.45)*(.85+.15*sn(c.t*6,3));m.position.y=1.72+Math.sin(c.t*.7)*.03;if(c.end===undefined)c.end=rr(2,7);if(!c.no&&(d<4||c.t>c.end)&&!scareRoll(.6)){c.no=1;}if(c.no){c.no+=dt;m.material.opacity*=Math.max(0,1-(c.no-1)*3);if(c.no>1.33){m.visible=false;GSC.ch=null;ambLevel(1,3);}}else if(d<4||c.t>c.end||!dirOK()){c.go=.001;m.material.map=GSC.cf[1];smp('hiss',.9,{dest:hsPan(c.x,1.6,c.z),rate:.6});smp('snap',.8,{dest:hsPan(c.x,1.6,c.z),rate:.6});}}else{c.go+=dt;const k=c.go/.42;m.material.opacity=.95*(1-k*k*.3);m.position.x=c.x+(P.x-c.x)*k*.8;m.position.z=c.z+(P.z-c.z)*k*.8;if(k>=1){m.visible=false;GSC.ch=null;GH.flash=.7;shakeT=Math.max(shakeT,.7);smp('scream',.8,{rate:.8});ambLevel(1,3);}}}}
function chalkStart(){if(GSC.ch||!dirAhead(8.6)||GH.rooms.some(r=>r.in))return false;const x=P.x-Math.sin(P.yaw)*6.6,z=P.z-Math.cos(P.yaw)*6.6;if(Math.hypot(mon.position.x-x,mon.position.z-z)<5)return false;const m=GSC.cm;m.material.map=GSC.cf[0];m.material.opacity=0;m.position.set(x,1.72,z);m.visible=true;GSC.ch={x,z,t:0};gscDone('chalk');preDip(.03,.5);smp('breath',.6,{dest:hsPan(x,1.6,z),rate:.5,at:1.2});return true;}
function figReset(){peekEnd();cnReset();FE.fz=0;FE.acc=0;GSC.pt2=rr(4,9);if(GSC.cm){GSC.cm.visible=false;GSC.ch=null;}}
// ---- hallway corners: something leans out and looks at you, and something waits round the turn ----
// It has its own clock. It only ever uses a corner you cannot see round yet, and it gives up if the house closes that corner.
const CN={st:0,cd:16,t:0,n:0,last:'',k:null};
const cnOK=()=>dirOK()&&!EZ1&&!monDead&&!HS.on&&!WT.on&&!GSC.run&&!GSC.ch&&!GSC.doll&&GSC.march<=0&&!monIsClose(6);
const cgOK=()=>GH.on&&!HS.on&&!monDead&&!WT.on&&!SHF.on&&mode==='play'&&!P.hidden&&!P.down&&!GH.end&&!GSC.run&&M.state!=='hunt'&&!monIsClose(6);
function cnFind(k0,k1){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),ax=Math.abs(fx)>Math.abs(fz);if(Math.max(Math.abs(fx),Math.abs(fz))<.8)return null;const d=ax?[Math.sign(fx),0]:[0,Math.sign(fz)],N=GH.n,o=[];let [i,j]=catCell(P.x,P.z);if(GH.own[i+','+j])return null;
 for(let k=1;k<=k1;k++){const a=i+d[0],b=j+d[1];if(a<0||b<0||a>=N||b>=N||!GH.pass[CAT.key(i,j,a,b)]||GH.own[a+','+b])break;if(k>=k0)for(const s of [1,-1]){const q=[d[1]*s,d[0]*s],u=a+q[0],v=b+q[1];if(u<0||v<0||u>=N||v>=N||!GH.pass[CAT.key(a,b,u,v)]||GH.own[u+','+v]||GH.pass[CAT.key(i,j,i+q[0],j+q[1])])continue;const c=ghC(a,b),e=ghC(u,v);if(clearLine(P.x,P.z,c.x,c.z)&&clearLine(c.x,c.z,e.x,e.z))o.push({k,d,q,c,e,p:CAT.key(a,b,u,v)});}i=a;j=b;}
 return o.length?o[(Math.random()*o.length)|0]:null;}
const CNM={b:new T.MeshBasicMaterial({color:0x040303}),e:new T.MeshBasicMaterial({color:0xf4f0e0,fog:false})};
function cnDark(g){g.traverse(o=>{if(o.isMesh)o.material=o.material===HMAT.flame?CNM.e:o.material===HMAT.black?o.material:CNM.b;});}
// a frozen copy of the real monster, skin and all, in any pose
function cnBake(f){const sv=[rig,chest,head,jaw].map(o=>[o,o.rotation.clone(),o.position.clone()]),mp=mon.position.clone(),mr=mon.rotation.clone();mon.position.set(0,0,0);mon.rotation.set(0,0,0);const G=new T.Group();try{f();TL.S=null;TL.pl=0;TL.tick+=3;poseHands(f);tlDrive(0);mon.updateMatrixWorld(true);const v=new T.Vector3();mon.traverse(m=>{if(!m.isSkinnedMesh||!m.userData.bm||m.userData.shell!==undefined)return;const s=m.geometry,c=s.attributes.position.count,o=new Float32Array(c*3);m.skeleton.update();for(let i=0;i<c;i++){m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);v.toArray(o,i*3);}const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(o,3));for(const k of ['uv','color','uv2'])if(s.attributes[k])q.setAttribute(k,s.attributes[k]);if(s.index)q.setIndex(s.index);q.computeVertexNormals();const mt=m.material.clone();mt.skinning=false;mt.morphTargets=false;const e=new T.Mesh(q,mt);G.add(e);});EYES.forEach(e=>{const w=new T.Mesh(new T.SphereGeometry(.013,10,8),CNM.e);e.getWorldPosition(w.position);G.add(w);});}catch(e){console.error('corner',e);}
 sv.forEach(q=>{q[0].rotation.copy(q[1]);q[0].position.copy(q[2]);});mon.position.copy(mp);mon.rotation.copy(mr);mon.updateMatrixWorld(true);G.visible=false;GH.g.add(G);return G;}
function poseHands(f){f();TL.tick--;}
function cnWarm(){if(CN.pk||!BM.crawler)return;CN.m=CN.m||{};CN.pk=cnBake(()=>{poseRear(.62,1.1);head.rotation.order='YXZ';head.rotation.set(-.12,1.25,.42);jaw.rotation.x=.12;});CN.pk.traverse(o=>{if(o.material&&o.material.isMeshStandardMaterial)o.material.color.multiplyScalar(2.6);else if(o.isMesh)o.scale.setScalar(2.1);});CN.m.crouch=cnBake(()=>{rig.rotation.set(-.55,0,0);rig.position.set(0,.3,0);head.rotation.set(.5,0,.5);jaw.rotation.x=.3;});cnFig('shade');}
function cnFig(n){if(!CN.m)CN.m={};if(!CN.m.shade){const s=hmNew('shade');cnDark(s);[-1,1].forEach(k=>{const e=new T.Mesh(new T.SphereGeometry(.016,10,8),CNM.e);e.position.set(k*.042,1.8,.14);s.add(e);});s.visible=false;GH.g.add(s);CN.m.shade=s;}return CN.m[n]||CN.m.shade;}
function cnEnd(cd){if(CN.m)for(const k in CN.m)CN.m[k].visible=false;if(CN.pk)CN.pk.visible=false;if(CN.gd)CN.gd.visible=false;CN.g=0;CN.st=0;CN.k=null;CN.cd=cd;}
function cnReset(){if(CHL.g)CHL.g.visible=false;cnEnd(rr(12,22));CN.n=0;}
// ---- the shortest way to the next thing you need: cells from yours to it ----
function ghNext(){let t=[];if(GH.c>=GH.need)t=[catCell(GHM.x,GHM.z)];else{t=GH.items.filter(c=>c.has).map(c=>catCell(c.x,c.z)).filter(q=>GH.reach[q+'']);if(!t.length&&GH.hsdA)t=[catCell(GH.hsdA.ox,GH.hsdA.oz)];}if(!t.length)return null;const a=catCell(P.x,P.z),pr={},q=[a];pr[a+'']=0;const T2={};t.forEach(c=>{T2[c+'']=1;});
 while(q.length){const c=q.shift();if(T2[c+'']){const o=[c];let k=c;while(pr[k+'']){k=pr[k+''];o.unshift(k);}return o;}for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+d[0],c[1]+d[1]];if(pr[n+'']===undefined&&GH.pass[CAT.key(c[0],c[1],n[0],n[1])]){pr[n+'']=c;q.push(n);}}}return null;}
// the first turn on that way, if you are looking down the hall at it and cannot see round it yet
function cnGuide(){const w=ghNext();if(!w||w.length<3)return null;const d=[w[1][0]-w[0][0],w[1][1]-w[0][1]];if(-Math.sin(P.yaw)*d[0]-Math.cos(P.yaw)*d[1]<.8||GH.own[w[0]+''])return null;let k=1;while(k+1<w.length&&w[k+1][0]-w[k][0]===d[0]&&w[k+1][1]-w[k][1]===d[1])k++;if(k<2||k>3||k+1>=w.length)return null;
 const [a,b]=w[k],[u,v]=w[k+1],q=[u-a,v-b],h=w[k-1];for(let i=0;i<=k+1;i++)if(GH.own[w[i]+''])return null;if(GH.pass[CAT.key(h[0],h[1],h[0]+q[0],h[1]+q[1])])return null;const c=ghC(a,b),e=ghC(u,v);if(!clearLine(P.x,P.z,c.x,c.z)||!clearLine(c.x,c.z,e.x,e.z))return null;return {k,d,q,c,e,p:CAT.key(a,b,u,v)};}
// ---- the man in the sack. He is the one who helps: he shows you the turn to take, and leaves you something there ----
function lit(g,k,e){const M2=new Map();g.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial)return;let m=M2.get(o.material);if(!m){m=o.material.clone();m.color.multiplyScalar(k);if(o.material!==HMAT.black)m.emissive.setHex(e);M2.set(o.material,m);}o.material=m;});}
function sackMan(){if(CN.gd)return CN.gd;if(!hmGeo('sackman'))return null;const g=hmNew('sackman'),a=hmNew('sackarm');a.position.set(.185,1.29,0);a.rotation.order='YXZ';g.add(a);g.userData.arm=a;lit(g,1.35,0x050403);g.visible=false;GH.g.add(g);return CN.gd=g;}
function sackGift(c){if(CN.gift&&!CN.gift.taken&&Math.hypot(CN.gift.x-c.e.x,CN.gift.z-c.e.z)<1)return;const x=c.e.x-c.q[0]*.5,z=c.e.z-c.q[1]*.5;if(blocked(x,z,.2))return;const k=Math.random();CN.gift=k<.62||inv.oil>.8&&k<.8?addRock(x,z):addPick(k<.84?'oil':'energy',x,z);}
// can a body this wide go straight from here to there?
function wideLine(ax,az,bx2,bz2,pad){const d=Math.hypot(bx2-ax,bz2-az),n=Math.ceil(d/.2);for(let i=1;i<n;i++){const t=i/n;if((1-t)*d>.7&&blocked(ax+(bx2-ax)*t,az+(bz2-az)*t,pad))return false;}return true;}
// it does not come through the ceiling: it comes through a hole in it
const CHL={g:null};function ceilHole(x,z){if(!GH.on||HS.on)return;if(!CHL.g){const G=new T.Group(),b=new T.Mesh(new T.CircleGeometry(.62,18),new T.MeshBasicMaterial({color:0x000000}));b.rotation.x=Math.PI/2;G.add(b);const w=GH.m.maho;for(let i=0;i<16;i++){const a=i/16*6.283+rr(-.12,.12),l=rr(.22,.5),k=new T.Group();k.position.set(Math.cos(a)*.6,.0,Math.sin(a)*.6);k.rotation.set(0,-a+Math.PI,0);const s=bx(l,.022,rr(.05,.12),l/2,0,0,w);s.rotation.y=rr(-.25,.25);const h=new T.Group();h.rotation.z=-rr(.25,1.25);h.add(s);k.add(h);G.add(k);}GH.g.add(G);CHL.g=G;}
 CHL.g.position.set(x,GH.h-.03,z);CHL.g.rotation.y=Math.random()*6;CHL.g.visible=true;}
// wait round this corner
function cnArm(c,kind){CN.k=c;CN.st=2;CN.t=0;CN.sd=0;CN.kind=kind;const f=cnFig(kind);CN.f=f;CN.x=c.e.x-c.q[0]*.35;CN.z=c.e.z-c.q[1]*.35;f.position.set(CN.x,0,CN.z);f.rotation.set(0,Math.atan2(c.c.x-CN.x,c.c.z-CN.z),0);f.visible=true;}
function cnHit(){const x=CN.f?CN.f.position.x:CN.k.e.x,z=CN.f?CN.f.position.z:CN.k.e.z;P.yaw=Math.atan2(P.x-x,P.z-z);CN.n++;cnEnd(rr(34,72)/SCARE);GSC.cd=Math.max(GSC.cd,16);DIR.big=Math.max(DIR.big,24);DIR.ten=0;DIR.rest=Math.max(DIR.rest,9);LIFE.t=Math.max(LIFE.t,7);SCRL.run=Math.max(1,SCRL.run+1);jumpFace('fake');}
function updCorner(dt){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 if(!CN.st&&(CN.gc=(CN.gc===undefined?9:CN.gc)-dt)<=0&&!GSC.pp&&cgOK()&&!GH.rooms.some(r=>r.in))pulse(CN.gl||(CN.gl={}),dt,.2,()=>{const c=cnGuide(),m=c&&sackMan();if(c&&m){CN.gc=rr(24,42);CN.g=1;CN.k=c;CN.st=1;CN.t=CN.s=CN.o=0;CN.b=0;CN.sn=0;m.visible=true;}});
 if(!CN.st){CN.cd-=dt;if(CN.cd>0||GSC.pp||!cnOK()||GH.rooms.some(r=>r.in))return;pulse(CN.pl||(CN.pl={}),dt,.3,()=>{const pk=CN.last!=='peek'||Math.random()<.4,c=cnFind(pk?2:1,2);if(!c)return;if(pk){if(!CN.pk)return;CN.last='peek';CN.k=c;CN.st=1;CN.t=CN.s=CN.o=0;CN.b=0;CN.pk.visible=true;}else{const x=c.e.x-c.q[0]*.35,z=c.e.z-c.q[1]*.35;if(clearLine(P.x,P.z,x,z))return;CN.last='turn';cnArm(c,Math.random()<.5?'shade':'crouch');}});return;}
 CN.t+=dt;if(CN.st===5){const w=Math.cos(P.yaw-CN.y0);if(!cnOK()||CN.t>7){cnEnd(rr(16,30)/SCARE);return;}if(w<-.35){CN.f=null;CN.k={e:{x:P.x+fx*2,z:P.z+fz*2}};cnHit();}return;}
 const c=CN.k;if(!(CN.g?cgOK():cnOK())||!GH.pass[c.p]){cnEnd(rr(6,12));return;}
 const dc=Math.hypot(c.c.x-P.x,c.c.z-P.z);
 if(CN.st===1){const px=c.c.x-c.d[0]*1.6+c.q[0]*1.6,pz=c.c.z-c.d[1]*1.6+c.q[1]*1.6,dx=px-P.x,dz=pz-P.z,d=Math.hypot(dx,dz)||1,see=(dx*fx+dz*fz)/d>.8;if(see&&CN.o>.55){CN.s+=dt;if(!CN.sn){CN.sn=1;if(CN.g){const D=hsPan(px,1.6,pz);tone({f:620,f2:930,g:.09,dur:.3,a:.04,dest:D});tone({f:930,f2:700,g:.08,dur:.34,a:.04,at:.36,dest:D});caption('somebody whistles to you');}else smp('breath',.5,{dest:hsPan(px,1.6,pz),rate:.6});}}const back=CN.b||CN.s>(CN.g?3.1:1.15)||d<(CN.g?2.7:3.3)||CN.t>(CN.g?12:8);CN.o+=((back?0:1)-CN.o)*Math.min(1,dt*(back?11:2.4));const u=CN.g?1.05-1.75*CN.o:1.25-1.75*CN.o,m=CN.g?CN.gd:CN.pk;const of=CN.g?.98:1.2;m.position.set(px+c.d[0]*of+c.q[0]*u,0,pz+c.d[1]*of+c.q[1]*u);m.rotation.order='YXZ';m.rotation.set(0,Math.atan2(P.x-px,P.z-pz),0);const lx=Math.cos(m.rotation.y)*c.q[0]-Math.sin(m.rotation.y)*c.q[1];m.rotation.z=(lx>0?1:-1)*((CN.g?.2:.34)*CN.o+Math.sin(CN.t*(CN.g?1.7:13))*(CN.g?.02:.005));
  // the monster lies along the side hall and slides out nose first, its head already turned to you
  if(!CN.g){const y=Math.atan2(-c.q[0],-c.q[1]),sd=-(Math.cos(y)*c.d[0]-Math.sin(y)*c.d[1])>0?1:-1,v=1.95-1.3*CN.o;m.position.set(px+c.d[0]*1.12+c.q[0]*v,.02,pz+c.d[1]*1.12+c.q[1]*v);m.rotation.set(0,y+Math.sin(CN.t*13)*.006,0);m.scale.x=sd;}
  if(CN.g){const A=m.userData.arm,sd=lx>0?1:-1;m.scale.x=sd;const bk=CN.s>.35?Math.sin(CN.t*5.2):0;A.rotation.set(-1.25*CN.o+bk*.12,0,.55+bk*.42);if(CN.s>.3&&!GH.told.sack){GH.told.sack=1;tip('The man in the sack will not hurt you. He is showing you the way.',5);}}
  if(back&&!CN.b){CN.b=1;CN.sn=0;for(let i=0;i<5;i++)smp('woodlow',.75,{dest:hsPan(px+c.q[0]*(1+i*.5),.3,pz+c.q[1]*(1+i*.5)),at:.08+i*.1,rate:1.3});}
  if(CN.b&&CN.o<.05&&CN.g){if(CN.s>.4)sackGift(c);cnEnd(Math.max(CN.cd,8));return;}
  if(CN.b&&CN.o<.05){CN.pk.visible=false;if(CN.s>0&&d>1.4)cnArm(c,Math.random()<.5?'shade':'crouch'),CN.real=Math.random()<.68,CN.f.visible=CN.real;else cnEnd(rr(9,18)/SCARE);}return;}
 const f=CN.f,dx=f.position.x-P.x,dz=f.position.z-P.z,d=Math.hypot(dx,dz)||1,dot=(dx*fx+dz*fz)/d;
 if(CN.st===2){if(dc>11.5||CN.t>38){cnEnd(rr(8,16));return;}const cl=d<4.7&&clearLine(P.x,P.z,f.position.x,f.position.z);if(!cl)return;
  if(!f.visible){CN.st=5;CN.t=0;CN.y0=P.yaw;smp('breath',.8,{dest:hsPan(P.x-fx*.8,1.6,P.z-fz*.8),rate:.55,at:.9});return;}
  if(dot>.62){CN.st=3;CN.t=0;CN.h=Math.random()<.4?.06:rr(.25,.6);}else if(dc<1.3){CN.sd+=dt;if(CN.sd>.12){CN.st=4;CN.t=0;}}return;}
 if(CN.st===3){f.rotation.y=Math.atan2(-dx,-dz);f.rotation.z=Math.sin(CN.t*50)*.02;if(CN.t>CN.h){CN.st=4;CN.t=0;}return;}
 if(CN.st===4){const v=dt*17;if(d-v<1.15){cnHit();return;}{let hx=-dx,hz=-dz,h=d;if(!wideLine(f.position.x,f.position.z,P.x,P.z,.42)){const a=c.c.x-f.position.x,b=c.c.z-f.position.z,l=Math.hypot(a,b);if(l>.25){hx=a;hz=b;h=l;}}f.position.x+=hx/h*v;f.position.z+=hz/h*v;resolve(f.position,.38);}f.position.y=Math.abs(Math.sin(CN.t*26))*.08;f.rotation.set(.22,Math.atan2(-dx,-dz),Math.sin(CN.t*40)*.12);}}
// ===================== IT LEARNS =====================
// It remembers how you play: where you hide, that rocks are a trick, and which way you have to go next.
const BR={hide:0,wh:false,close:0,amb:50,told:{}};
function brReset(){BR.close=0;BR.amb=rr(35,60);BR.wh=false;EYV.on&&eyvStop();EYV.cd=30;}
// a place on your way that you cannot see from here, round a corner if there is one
function brSpot(){const w=ghNext();if(!w||w.length<4)return null;const safe=(i,j)=>(GH.safes||[]).some(s=>s.i===i&&s.j===j);for(let k=Math.min(7,w.length-1);k>=3;k--){const c=ghC(w[k][0],w[k][1]);if(safe(w[k][0],w[k][1])||Math.hypot(c.x-P.x,c.z-P.z)<7||clearLine(P.x,P.z,c.x,c.z))continue;
  for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[w[k][0]+d[0],w[k][1]+d[1]],on=w.some(q=>q[0]===n[0]&&q[1]===n[1]);if(on||safe(n[0],n[1])||!GH.reach[n+'']||!GH.pass[CAT.key(w[k][0],w[k][1],n[0],n[1])])continue;const e=ghC(n[0],n[1]);if(!clearLine(P.x,P.z,e.x,e.z)&&!blocked(e.x,e.z,.45))return e;}
  if(!blocked(c.x,c.z,.45))return c;}return null;}
function brWait(q,t){M.state='ambush';M.trav=0;M.target.set(q.x,0,q.z);M.timer=t;M.path=null;M.pause=0;}
function brTick(dt){if(!GH.on||HS.on||GH.end||monDead||mode!=='play'||TUT.on||D.practice||EZ1||SHF.on||DIR.st||M.stun>0)return;const mp=mon.position,pd=Math.hypot(mp.x-P.x,mp.z-P.z),st=M.state;
 if(P.hidden&&!BR.wh)BR.hide++;BR.wh=!!P.hidden;
 // it knows when to leave you alone, so you never know how long you have
 BR.close=Math.max(0,BR.close+(st==='hunt'?dt*.9:pd<9?dt:-dt*.5));
 if(BR.close>16&&st!=='hunt'&&!M.insp&&pd>3){BR.close=0;const f=ghFar();M.state='wander';M.target.set(f.x,0,f.z);M.timer=16;M.path=null;M.pause=0;BR.amb=Math.max(BR.amb,18);}
 BR.amb-=dt;if(BR.amb<=0&&st==='wander'&&pd>6&&!P.hidden&&dirOK()&&!(M.tall>0)&&!(M.calm>0)){BR.amb=5;const q=brSpot();if(q){BR.amb=rr(65,105);brWait(q,rr(13,22));}}}
// it lost you. Sometimes it only sounds like it is leaving
function brAfter(){const mp=mon.position,r=Math.random();M.pause=0;if(r<.26&&startCreep())return;M.anger=Math.min(5,(M.anger||0)+1);
 if(r<.6){const a=Math.atan2(mp.x-P.x,mp.z-P.z),s=Math.sin(a),c=Math.cos(a);for(let i=0;i<6;i++)smp('claw',.8*(1-i*.14),{dest:hsPan(P.x+s*(5+i*2.4),.2,P.z+c*(5+i*2.4)),at:.3+i*.42,rate:.9});caption('claws, going away');brWait(mp,rr(9,15));if(!BR.told.lie){BR.told.lie=1;later(5200,()=>tip('Can you still hear it breathing? Then it never left.',5));}return;}
 if(r<.82){const q=brSpot();if(q){brWait(q,rr(12,20));return;}}
 M.state='wander';M.timer=0;}
// ---------- more things it can be. Something in this house was not here before ----------
const DIS={g:{},m:null,last:''},DISN={sack:'IT WAS NEVER HIM',item:'IT WANTED YOU TO REACH FOR IT',chair:'IT WAS NEVER A CHAIR',clock:'IT WAS NEVER A CLOCK',wardrobe:'IT WAS NEVER A WARDROBE'};
function disPick(){if(!GH.on||HS.on||!GH.hm||Math.random()<.34)return '';const L=['sack','item','item','chair','clock','wardrobe'].filter(k=>k!==DIS.last&&(k!=='sack'||GH.told.sack));return L[(Math.random()*L.length)|0];}
function disMesh(k){let g=DIS.g[k];if(k==='item'){if(g){GH.g.remove(g);}const t=(GH.items||[]).filter(q=>q.has),kd=t.length?t[(Math.random()*t.length)|0].k:'musicbox';g=new T.Group();g.add(ghItemM('stand',1));const m=ghItemM(kd,kd==='doll'?.6:1.35);m.position.y=.72;g.add(m);const h=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xffd9a0,transparent:true,opacity:.3,depthWrite:false}));h.scale.set(.95,.95,1);h.position.y=.92;g.add(h);g.userData.h=h;}
 else if(!g){if(!hmGeo(k==='sack'?'sackman':k))return null;g=hmNew(k==='sack'?'sackman':k);if(k==='sack'){const a=hmNew('sackarm');a.position.set(.185,1.29,0);a.rotation.order='YXZ';g.add(a);g.userData.arm=a;lit(g,1.35,0x050403);}}
 if(!g.parent)GH.g.add(g);return DIS.g[k]=g;}
function disStart(k,q){const g=disMesh(k);if(!g)return false;DIS.last=SHF.f=k;DIS.m=g;DIS.sh=0;DIS.lt=0;g.visible=true;g.position.set(q.x,0,q.z);g.rotation.set(0,Math.atan2(P.x-q.x,P.z-q.z),0);g.scale.setScalar(1);pl.visible=false;pl.position.set(q.x,0,q.z);SHF.on=1;SHF.t=SHF.tt=SHF.seen=SHF.un=0;SHF.n++;mon.position.set(q.x,0,q.z);mon.visible=false;M.path=null;M.state='wander';return true;}
function disOff(){if(DIS.m){DIS.m.visible=false;DIS.m.scale.setScalar(1);DIS.m=null;}SHF.f='';}
function disEnd(){const x=pl.position.x,z=pl.position.z;shiftOff();mon.position.set(x,0,z);M.last.copy(mon.position);M.state='wander';M.timer=0;M.path=null;SHF.cd=rr(40,70);return 99;}
function disReveal(){const k=SHF.f,x=pl.position.x,z=pl.position.z;shiftOff();mon.position.set(x,0,z);mon.rotation.y=Math.atan2(P.x-x,P.z-z);M.last.copy(mon.position);SHF.cd=rr(60,100);M.path=null;hear(P,999);M.hd=1;M.state='hunt';M.wind=k==='item'?2.3:1.9;M.tall=0;shakeT=.7;stat('scares',1);dirCalm();DIR.big=Math.max(DIR.big,20);caption(DISN[k]);tip('RUN!',1.6);try{sfx.screech();smp('sting',1.1,{fix:1});for(let i=0;i<7;i++)smp('snap',.9,{dest:panner,at:i*.07,rate:rr(.8,1.5),dur:.09});if(k!=='item'&&k!=='sack')smp('plank',1.3,{dest:panner,rate:.7});camKick(12,.8,.35);}catch(e){}return 99;}
function updDis(dt){const g=DIS.m,k=SHF.f,q=pl.position,dx=P.x-q.x,dz=P.z-q.z,d=Math.hypot(dx,dz)||1,see=ghEye(q.x,q.z,.7),look=see&&(-dx*-Math.sin(P.yaw)+-dz*-Math.cos(P.yaw))/d>.6;SHF.t+=dt;
 if(M.state!=='wander')return disReveal();if(P.hidden||P.down||GH.safeIn&&!see||HS.on){if(!see||P.hidden||P.down||HS.on)return disEnd();}
 if(look&&d<13)SHF.seen+=dt;const br=Math.sin(SHF.t*1.7);
 if(k==='item'){g.userData.h.material.opacity=.3+.12*Math.sin(SHF.t*1.7);g.scale.set(1+br*.018,1+br*.03,1+br*.018);}
 else{g.scale.set(1+br*.010,1+br*.014,1+br*.010);
  if(k==='sack'){g.rotation.y=Math.atan2(dx,dz);const A=g.userData.arm;A.rotation.set(-1.25,0,.55+Math.sin(SHF.t*2.1)*.42);g.rotation.z=.10+Math.sin(SHF.t*.9)*.03;}
  // whenever you look away, it has moved
  else if(!see&&SHF.seen>.5&&d>3.6){DIS.lt+=dt;if(DIS.lt>1.3){DIS.lt=0;const x=q.x+dx/d*.95,z=q.z+dz/d*.95;if(!blocked(x,z,.62)&&clearLine(P.x,P.z,x,z)){q.set(x,0,z);g.position.copy(q);g.rotation.y=Math.atan2(dx,dz);smp('plank',.5,{dest:hsPan(x,.3,z),rate:.6,dur:.3});caption('wood, dragging on the floor');}}}
  else if(look&&d<4.5){DIS.sh-=dt;if(DIS.sh<=0)DIS.sh=rr(1.1,2.4);g.rotation.z=DIS.sh<.16?Math.sin(SHF.t*90)*.012:0;}}
 mon.position.set(q.x,0,q.z);mon.rotation.y=g.rotation.y;
 if(d<(k==='item'?1.75:k==='sack'?2.9:2.2)&&clearLine(P.x,P.z,q.x,q.z))return disReveal();
 if(!see&&(SHF.t>45||d>15))return disEnd();return 99;}
// ---------- look out of a window for too long and something looks back ----------
const WIB={t:0,n:0,f:0,w:null};later(9000,()=>{new T.TextureLoader().load('models/winface.jpg',t=>{t.encoding=T.sRGBEncoding;WIB.tx=t;});});
// he is outside, and he saw you look
function wibHit(b){const pc=GSC.pic;const nx=Math.sin(b.ry),nz=Math.cos(b.ry);WIB.nx=nx;WIB.nz=nz;WIB.b=b;if(WIB.tx){WIB.mp=WIB.mp||pc.material.map;pc.material.map=WIB.tx;}pc.material.blending=T.NormalBlending;pc.material.opacity=1;pc.material.color.setRGB(1.2,1.2,1.2);pc.material.needsUpdate=true;pc.visible=true;WIB.f=.8;wibFace(0);shakeT=Math.max(shakeT,1);GH.flash=.3;const D2=hsPan(b.x,1.6,b.z);smp('slam',1.6,{dest:D2,rate:.8});smp('glass',1.3,{dest:D2});smp('scream',1,{dest:D2,rate:1.1,dur:.8});smp('claw',1,{dest:D2,at:.35,rate:.7,dur:.4});try{sfx.thunder();camKick(12,.8,.35);}catch(e){}buzz([90,40,140]);caption('SOMETHING HITS THE WINDOW');stat('scares',1);noiseLvl=Math.max(noiseLvl,.6);}
function wibFace(t){const pc=GSC.pic,b=WIB.b,k=Math.min(1,t/.09);if(t>.55)pc.material.opacity=Math.max(0,1-(t-.55)/.25);const sx=Math.sin(t*70)*.012*Math.max(0,1-t*3);pc.position.set(b.x+WIB.nx*.038+WIB.nz*sx,1.65,b.z+WIB.nz*.038-WIB.nx*sx);pc.rotation.y=b.ry;pc.scale.set(2.05*(.9+k*.1),2.46*(.9+k*.1),1);}
function winTick(dt){const pc=GSC.pic;if(WIB.f>0){WIB.f-=dt;wibFace(.8-WIB.f);if(WIB.f<=0){pc.visible=false;if(WIB.mp)pc.material.map=WIB.mp;pc.material.color.setHex(0x8a7868);pc.material.opacity=1;pc.material.blending=T.NormalBlending;pc.material.needsUpdate=true;}return;}if(!GH.wins||!GH.on||HS.on||mode!=='play'||EZ1)return;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let b=null;if(Math.abs(P.pitch)<.6)for(const w of GH.wins){const dx=w.x-P.x,dz=w.z-P.z,d=Math.hypot(dx,dz);if(d<3&&d>.4&&(dx*fx+dz*fz)/d>.9){b=w;break;}}
 if(!b||!(gscOK()||WIB.w===b)){if(!b){WIB.w=null;WIB.t=0;}return;}if(WIB.w!==b){WIB.w=b;WIB.t=0;WIB.n=rr(1,3.4);WIB.go=Math.random()<.6;}WIB.t+=dt;if(WIB.t<WIB.n)return;WIB.w=null;WIB.t=0;gscDone('window');if(!WIB.go){try{sfx.thunder();}catch(e){}GH.flash=.4;return;}
 wibHit(b);}
// ---------- an ear to the door ----------
const EAR={t:0,cd:0};
function earTick(dt){EAR.cd-=dt;if(!GH.on||HS.on||mode!=='play'||P.hidden||P.down||(P.vx||0)**2+(P.vz||0)**2>.12){EAR.t=0;return;}let b=null;for(const d of GD.list){const e=d.e;if(!e||d.to||d.a>.05)continue;if(Math.hypot(e.x-P.x,e.z-P.z)<1.35&&faceTo(e.x,e.z)>.75){b=d;break;}}if(!b){EAR.t=0;return;}EAR.t+=dt;if(EAR.t<1.4||EAR.cd>0)return;EAR.cd=8;const e=b.e,s=e.d?Math.sign(e.z-P.z):Math.sign(e.x-P.x),mp=mon.position,on=(e.d?Math.sign(mp.z-e.z):Math.sign(mp.x-e.x))===s,d=Math.hypot(mp.x-e.x,mp.z-e.z),q=gdPan(b);
 if(!BR.told.ear){BR.told.ear=1;tip('You put your ear to the door.',3);}
 if(on&&d<10&&!monDead&&!SHF.on){[0,1.5].forEach(a=>smp('breath',1.5-d*.08,{dest:q,at:a,rate:.6,lp:900}));caption('breathing, on the other side of the door');}
 else if(Math.random()<.1){smp('claw',1,{dest:q,rate:.4});caption('one claw, on the other side. Then nothing');}
 else{smp('creak',.25,{dest:q,rate:.5});caption('nothing behind the door');}}
// ---------- the eye in the jar still belongs to it. It shows you what it sees ----------
const EYV={on:0,t:0,cd:30,st:0,sv:null};
function eyvStart(s){if(EYV.on||!GH.on||HS.on||SHF.on||monDead||mode!=='play'||DIR.st)return;EYV.on=1;EYV.t=s;EYV.n=0;document.body.classList.add('eyv');GH.lc=null;ghLod(true);smp('breath',1,{fix:1,rate:.5});smp('heart',.8,{fix:1});caption('you are looking through its eye');}
function eyvStop(){if(!EYV.on)return;EYV.on=0;EYV.cd=45;EYV.st=0;document.body.classList.remove('eyv');GH.lc=null;try{ghLod(true);}catch(e){}smp('gasp',.5,{fix:1});}
function eyvTick(dt){if(EYV.on){EYV.t-=dt;EYV.n+=dt;const mv=(P.vx||0)**2+(P.vz||0)**2>.3;if(EYV.t<=0||mode!=='play'||SHF.on||HS.on||P.down||(mv&&EYV.n>1)||M.state==='hunt'&&monIsClose(6))eyvStop();return;}
 EYV.cd-=dt;if(!GH.on||HS.on||!GH.got||!(GH.items||[]).some(t=>t.k==='eyejar'&&!t.has)){EYV.st=0;return;}if((P.vx||0)**2+(P.vz||0)**2>.05||P.hidden||M.state==='hunt'||monIsClose(5)){EYV.st=0;return;}EYV.st+=dt;if(EYV.st>5&&EYV.cd<=0){EYV.st=0;eyvStart(4);}}
function eyvIn(){if(!EYV.on||mode!=='play'||EYV.sv)return false;const c=camera,y=mon.rotation.y,s=Math.sin(y),k=Math.cos(y),mp=mon.position;if(!EYV.off){EYV.off=[];pl.traverse(o=>{if(o.isLight||o.isSprite)EYV.off.push(o);});}EYV.sv={li:lamp.intensity,pv:EYV.off.map(o=>o.visible),p:c.position.clone(),q:c.quaternion.clone(),f:c.fov,m:mon.visible,l:pl.visible,h:c.children.map(o=>[o,o.visible])};c.children.forEach(o=>{if(o!==lamp&&!o.isLight)o.visible=false;});EYV.off.forEach(o=>{o.visible=false;});lamp.intensity*=1.1;c.position.set(mp.x+s*.55,.95+Math.sin(elapsed*2.1)*.03,mp.z+k*.55);c.rotation.set(Math.sin(elapsed*1.3)*.05,y+Math.PI+Math.sin(elapsed*.9)*.16,Math.sin(elapsed*.7)*.22);c.fov=96;c.updateProjectionMatrix();c.updateMatrixWorld(true);mon.visible=false;
 if(!SHF.on){pl.visible=true;pl.position.set(P.x,0,P.z);pl.rotation.set(0,P.yaw+Math.PI,0);}return true;}
function eyvOut(){const v=EYV.sv;if(!v)return;EYV.sv=null;const c=camera;c.position.copy(v.p);c.quaternion.copy(v.q);c.fov=v.f;c.updateProjectionMatrix();c.updateMatrixWorld(true);v.h.forEach(q=>{q[0].visible=q[1];});mon.visible=v.m;pl.visible=v.l;lamp.intensity=v.li;EYV.off.forEach((o,i)=>{o.visible=v.pv[i];});}
// ===================== SECRETS =====================
const EGG={f:0,L:[],duck:null,dn:0,dt:0,kn:0,kt:0,ka:0,party:false,gold:false,hats:[],
 T:['“In this town, everyone sleeps with the light on.”','“Do not wake it before breakfast.”','“This is the only chicken in the house. It ran.”','“It was more scared of you. For about a second.”','“The person who hid this egg also screamed.”','“Knock three times on a wall. Be polite.”','The last one is warm. Something inside it knocks back.']};
try{EGG.f=+localStorage.getItem('crawler_eggs')||0;EGG.party=localStorage.getItem('crawler_party')==='1';EGG.gold=localStorage.getItem('crawler_gold')==='1'&&EGG.f===127;}catch(e){}
const eggN=()=>{let n=0;for(let i=0;i<7;i++)if(EGG.f>>i&1)n++;return n;};
function eggSave(k,v){try{localStorage.setItem(k,String(v));}catch(e){}}
function eggLbl(){const e=$('eggs');if(!e)return;const n=eggN();e.style.display=n?'block':'none';e.textContent=n<7?'🥚 '+n+' of 7 golden eggs':'🥚 All 7 golden eggs! Golden monster: '+(EGG.gold?'ON':'OFF');}
// three eggs you have not found yet are hidden each time, in the corners of rooms
function eggPlace(){EGG.L.forEach(q=>{GH.g.remove(q.g);const i=acts.indexOf(q.act);if(i>=0)acts.splice(i,1);});EGG.L=[];if(!hmGeo('egg'))return;const left=[0,1,2,3,4,5,6].filter(i=>!(EGG.f>>i&1)).sort(()=>Math.random()-.5).slice(0,3),rs=GH.rooms.filter(r=>r.anc!=='foyer').sort(()=>Math.random()-.5);left.forEach((n,i)=>{const r=rs[i%rs.length];if(!r)return;let p=null;for(const s of [[1,-1],[-1,1],[-1,-1],[1,1]].sort(()=>Math.random()-.5))for(const w of [2.65,2.3,1.9]){const x=r.x+s[0]*w,z=r.z+s[1]*w;if(!p&&!blocked(x,z,.1)&&!(GH.items||[]).some(t=>Math.hypot(t.x-x,t.z-z)<.9))p={x,z};}if(!p)return;const g=hmNew('egg');g.scale.setScalar(1.25);g.position.set(p.x,.03,p.z);g.rotation.set(0,Math.random()*6,.12);GH.g.add(g);const q={n,g,x:p.x,z:p.z};q.act={x:p.x,z:p.z,r:1.4,hold:0,label:()=>GH.on&&!HS.on&&q.g.visible?'Pick up the golden egg':null,can:()=>true,done(){eggGot(q);}};acts.push(q.act);EGG.L.push(q);});}
function eggGot(q){if(!q.g.visible)return;q.g.visible=false;EGG.f|=1<<q.n;eggSave('crawler_eggs',EGG.f);const n=eggN();[784,988,1175,1568].forEach((f,i)=>{try{tone({f,g:.06,dur:.35,at:i*.09});}catch(e){}});tip(EGG.T[n-1]+'  Golden egg '+n+' of 7.',6);eggLbl();if(n===7){EGG.gold=true;eggSave('crawler_gold',1);goldOn();later(6500,()=>tip('You found every golden egg. The monster is made of gold now. It is not any nicer. (Switch it off on the main menu.)',8));}}
function goldOn(){if(!BM.crawler)return;mon.traverse(o=>{if(!o.isSkinnedMesh||!o.userData.bm||o.userData.shell!==undefined)return;const m=o.material;if(!m||!m.isMeshStandardMaterial||/eye/i.test(m.name||''))return;if(!m.userData.gd)m.userData.gd=[m.color.getHex(),m.metalness,m.roughness,m.emissive.getHex()];const v=m.userData.gd;if(EGG.gold){m.color.setHex(0xffc23c);m.metalness=.55;m.roughness=.3;m.emissive.setHex(0x3a2400);}else{m.color.setHex(v[0]);m.metalness=v[1];m.roughness=v[2];m.emissive.setHex(v[3]);}});}
function hat(){const g=new T.Group(),c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');['#e0355a','#ffd23c','#2fb4e8','#6cd05a'].forEach((f,i)=>{x.fillStyle=f;x.fillRect(i*16,0,16,64);});const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const a=new T.Mesh(new T.ConeGeometry(.085,.24,20),new T.MeshStandardMaterial({map:t,roughness:.6,emissive:0x181008}));a.position.y=.12;g.add(a);const b=new T.Mesh(new T.SphereGeometry(.026,10,8),new T.MeshStandardMaterial({color:0xffffff,emissive:0x303030}));b.position.y=.25;g.add(b);return g;}
function partySet(on){EGG.party=on;eggSave('crawler_party',on?1:0);if(on&&!EGG.hats.length){const h=hat();h.position.set(0,.2,.1);h.scale.setScalar(1.5);head.add(h);EGG.hats.push(h);}if(on&&!EGG.hs&&sackMan()){const s=hat();s.position.set(.0,1.77,.01);s.rotation.z=-.1;CN.gd.add(s);EGG.hs=s;EGG.hats.push(s);}EGG.hats.forEach(h=>{h.visible=on;});}
function duckTick(dt){const b=GH.rooms.find(r=>r.set&&r.set.n==='bath');if(!EGG.duck){if(!hmGeo('duck'))return;const g=EGG.duck=hmNew('duck');g.visible=false;GH.g.add(g);EGG.dact={x:0,z:0,r:1.5,hold:0,label:()=>GH.on&&!HS.on&&g.visible?'Squeeze the rubber duck':null,can:()=>true,done(){EGG.dn++;const D2=hsPan(g.position.x,.5,g.position.z);const sq=(at,k)=>{try{tone({f:760*k,f2:1180*k,g:.16,dur:.11,at,dest:D2});tone({f:1120*k,f2:700*k,g:.13,dur:.13,at:at+.12,dest:D2});}catch(e){}};sq(0,1);caption('squeak');EGG.dt=1;hear({x:g.position.x,z:g.position.z},17);if(EGG.dn===3)tip('Squeak. You are not the only one who can hear that.',4);if(EGG.dn===7)tip('The duck is looking at the door.',4);if(EGG.dn===10)later(4200,()=>{const q=hsPan(P.x+Math.sin(P.yaw)*2.2,.5,P.z+Math.cos(P.yaw)*2.2);tone({f:560,f2:880,g:.16,dur:.13,dest:q});tone({f:820,f2:480,g:.13,dur:.2,at:.14,dest:q});caption('squeak, behind you');tip('Nobody squeezed it that time.',4);});}};acts.push(EGG.dact);}
 const g=EGG.duck;if(!b){g.visible=false;return;}const x=b.x+.52,z=b.z-1.86;g.visible=Math.hypot(x-P.x,z-P.z)<14;g.position.set(x,.735,z);EGG.dact.x=x;EGG.dact.z=z;if(EGG.dt>0){EGG.dt=Math.max(0,EGG.dt-dt*3);const k=Math.sin(EGG.dt*9)*EGG.dt*.3;g.scale.set(1.5+k,1.5-k,1.5+k);}else g.scale.setScalar(1.5);let a=Math.atan2(P.x-x,P.z-z)-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));if(!ghEye(x,z,.3))g.rotation.y+=a;}
// knock three times on a wall
function knock(){if(mode!=='play'||!GH.on||HS.on||P.hidden||EGG.ka>0||$('prompt').style.display!=='none'&&$('prompt').textContent)return;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if(clearLine(P.x,P.z,P.x+fx*1.15,P.z+fz*1.15))return;smp('woodlow',.9,{fix:1,rate:1.5});caption('you knock');noiseLvl=Math.max(noiseLvl,.3);EGG.kn=EGG.kt>0?EGG.kn+1:1;EGG.kt=1.6;if(EGG.kn>=3){EGG.kn=0;EGG.kt=0;EGG.ka=9;const x=P.x+fx*2.6,z=P.z+fz*2.6;later(2100,()=>{const D2=hsPan(x,1.3,z);[0,.42,.84].forEach(a=>smp('woodlow',1.1,{dest:D2,at:a,rate:1.35}));caption('three knocks, from inside the wall');});if(!BR.told.kn){BR.told.kn=1;later(4600,()=>tip('Something in the wall knocked back.',4));}}}
document.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat)knock();});
function eggTick(dt){if(EGG.kt>0)EGG.kt-=dt;if(EGG.ka>0)EGG.ka-=dt;if(!GH.on||HS.on||GH.end)return;duckTick(dt);if(EGG.for!==GH.items&&GH.items&&GH.rooms.length){EGG.for=GH.items;eggPlace();if(EGG.gold)goldOn();if(EGG.party)partySet(true);}for(const q of EGG.L)if(q.g.visible)q.g.rotation.y+=dt*.25;}
(function(){const K2=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','KeyB','KeyA'];let i=0,n=0;document.addEventListener('keydown',e=>{i=e.code===K2[i]?i+1:e.code===K2[0]?1:0;if(i===K2.length){i=0;partySet(!EGG.party);const s=EGG.party?'PARTY MODE. Even it wanted a hat.':'The party is over.';if(mode==='play')tip(s,4);const h=document.querySelector('.mt h2');if(h)h.textContent=s;}});
 const h=document.querySelector('.mt h1');if(h)h.addEventListener('click',()=>{n++;if(n===7)document.querySelector('.mt h2').textContent='It is counting too.';if(n===13){document.querySelector('.mt h2').textContent='Thirteen. You had to know.';try{initAudio();}catch(e){}setTimeout(()=>{try{faceFlash();}catch(e){}},900);}});
 const b=$('eggs');if(b)b.addEventListener('click',()=>{if(eggN()<7)return;EGG.gold=!EGG.gold;eggSave('crawler_gold',EGG.gold?1:0);goldOn();eggLbl();});eggLbl();})();
// ===================== DO NOT TRUST YOUR EARS =====================
const FE={sil:0,lie:70,quiet:0,hunts:0,acc:0,yaw:0,pit:0,fz:0,gr:0,step:0,lt:0,ln:0,clawT:0};
function fearReset(){Object.assign(FE,{lie:rr(55,95),quiet:0,hunts:0,acc:0,fz:0,gr:0,step:0,ln:0});}
// a hunt does not always announce itself. The first one does, so you learn the rule before it breaks
function huntCry(){FE.hunts++;FE.quiet=GH.on&&FE.hunts>1&&Math.random()<.38?1:0;return !FE.quiet;}
function updFear(dt){
 // nothing but it and you while it hunts
 const hs=GH.on&&!HS.on&&M.state==='hunt'&&!monDead&&mode==='play'?1:0;if(hs!==FE.sil&&actx&&AV){FE.sil=hs;try{const t=actx.currentTime;AV.gain.cancelScheduledValues(t);AV.gain.setTargetAtTime(hs?0:VOL,t,hs?.35:1.6);if(RNB&&hs){RNT=0;}}catch(e){}}
 if(!GH.on||HS.on||GH.end||mode!=='play')return;
 // the scream that means nothing: it learned what the scream does to you
 if(FE.hunts>0&&M.state!=='hunt'&&!P.hidden&&!GH.safeIn&&!(M.calm>0)&&!CN.st&&!GSC.pp){FE.lie-=dt;if(FE.lie<=0){FE.lie=rr(75,150)/SCARE;const a=Math.random()*6.283,q=rr(5,9);if(smp('levy',1.25,{dest:hsPan(P.x+Math.sin(a)*q,1.2,P.z+Math.cos(a)*q),rate:rr(.78,.88),dur:2.6})!==false){LEVT=performance.now()/1000;stat('lies',1);caption('it screams');}}}
 // arm's length: while it goes past, anything you do is a noise
 let dy=Math.abs(Math.atan2(Math.sin(P.yaw-FE.yaw),Math.cos(P.yaw-FE.yaw)))+Math.abs(P.pitch-FE.pit);if(dy>.6)dy=0;/* the game turned the view, not the player */FE.yaw=P.yaw;FE.pit=P.pitch;const mv=P.hidden?0:Math.hypot(P.vx||0,P.vz||0),d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);
 const near=!monDead&&!GH.safeIn&&!WT.on&&!SHF.on&&M.state!=='hunt'&&!(M.stun>0)&&(P.hidden?!!M.insp&&d<3:d<3.6&&clearLine(P.x,P.z,mon.position.x,mon.position.z));
 if(!near){FE.gr=Math.max(0,FE.gr-dt*.5);if(FE.fz){FE.fz=0;if(FE.fzs>2.2)caption('it goes on');}FE.acc=0;return;}
 if(!FE.fz){FE.fz=1;FE.fzs=0;FE.acc=0;FE.gr=1.25;if(!GH.told.fz){GH.told.fz=1;FE.gr=2.4;tip('DO NOT MOVE. It cannot see you, it can only hear you.',4);}if(!P.hidden&&M.state==='wander'&&d>1.5&&!(M.calm>0)){const u=(P.x-mon.position.x)/d,v=(P.z-mon.position.z)/d;M.target.set(P.x+u*3.4,0,P.z+v*3.4);M.path=null;M.pause=0;}}
 FE.fzs+=dt;if(FE.gr>0){FE.gr-=dt;return;}
 const push=P.hidden&&(K.KeyW||K.KeyA||K.KeyS||K.KeyD)?.7:0;FE.acc=Math.max(0,FE.acc-dt*.22)+dy*(isTouch?.35:P.hidden?.75:.6)+dt*(mv>.25?1.5+mv*.5:0)+dt*push;
 if(FE.acc>.42&&!FE.w){FE.w=1;smp('creak',.55,{fix:1,rate:1.2});noiseLvl=Math.max(noiseLvl,.35);M.pause=Math.max(M.pause||0,.5);caption('the floor creaks under you');}
 if(FE.acc<.1)FE.w=0;if(FE.acc>.95){FE.acc=0;FE.w=0;noiseLvl=.8;if(P.hidden){P.hb=false;M.insp&&(M.insp.t=99);}else hear(P,999);}}
// ---- the house is alive ----
// It starts out nearly an ordinary home. Every coin makes it worse, and most of what it does comes from beside you, not in front.
const HVW={hv_0:'"You found the way in. Everyone does. Listen for the bell. The bell means the walls are about to move."',hv_1:'"That was ours. This was a good house once. There was a piano. There were birthdays."',hv_2:'"The hallways are its veins. When you walk in them, it can feel you."',hv_3:'"Do not trust the bedrooms. A house watches you most carefully when you sleep."',hv_4:'"My father used to say the walls were only settling. They were breathing in."',hv_5:'"There is an empty grave under this floor. I read the name on it. I am so sorry. It is yours."',hv_6:'"It knows what you are carrying. Run to the bell. Run!"',hv_7:'"He is not behind you. Do not look."'};
function hvSay(k,x,y,z){const b=MVB[k];if(b&&typeof b!=='string')mimicPlay(b,x,y,z,.94,2.1);else mvLoad(k);if(HVW[k])msg(HVW[k],k==='hv_6'?4:6);}
const LIFE={t:18,steps:0,rat:null,last:'',said:0};
(function(){const g=new T.Group(),wh=new T.MeshBasicMaterial({color:0xb8cce8});const p=new T.Mesh(new T.PlaneGeometry(1.12,1.84),wh);g.add(p);const s=new T.Shape();s.moveTo(-.3,-.92);s.lineTo(-.3,.1);s.quadraticCurveTo(-.28,.3,-.08,.33);s.lineTo(-.07,.4);s.ellipse(.07,.13,.13,.18,-2.1,-1.05+6.283-1.05,false,0);s.lineTo(.08,.33);s.quadraticCurveTo(.28,.3,.3,.1);s.lineTo(.3,-.92);const m=new T.Mesh(new T.ShapeGeometry(s),blackM);m.position.z=.01;g.add(m);g.visible=false;GH.g.add(g);GH.sil=g;})();
const LIFEV={
 creak(){const x=P.x+rr(-6,6),z=P.z+rr(-6,6),q=hsPan(x,2.8,z);try{for(let i=0;i<7;i++)nz({f:rr(260,520),q:14,g:.5,dur:.07,at:i*rr(.05,.09),dest:q});}catch(e){}caption('a floorboard, somewhere');},
 piano(){const q=hsPan(P.x+rr(-15,15),1,P.z+rr(-15,15));if(!smp('piano',.45,{dest:q,fix:1,lp:1600}))return false;smp('piano',.4,{dest:q,at:1.5,fix:1,lp:1600});if(Math.random()<.5)smp('piano',.45,{dest:q,at:3.4,fix:1,rate:.94,lp:1600});caption('somebody presses a piano key, far away');},
 above(){if(smp('upstairs',.8,{dest:hsPan(P.x+rr(-4,4),3.2,P.z+rr(-4,4))})){caption('footsteps, upstairs. There is no upstairs');return;}LIFE.steps=8;LIFE.sx=P.x+rr(-4,4);LIFE.sz=P.z-5;LIFE.sd=0;caption('footsteps, upstairs. There is no upstairs');},
 door(){const q=hsPan(P.x+rr(-14,14),1.2,P.z+rr(-14,14));try{nz({type:'lowpass',f:240,g:1.6,dur:.3,dest:q});nz({f:900,q:2,g:.5,dur:.1,dest:q});}catch(e){}caption('a door slams, far away');},
 music(){const q=hsPan(P.x+rr(-9,9),1,P.z+rr(-9,9)),n=[659,784,880,784,659,587,523,587,659,494];try{n.forEach((f,i)=>tone({f:f*2,f2:f*2*(i>6?.94:1),g:.07,dur:.7,at:i*(.34+i*.03),dest:q}));}catch(e){}caption('a music box, slowing down');},
 rattle(){let b=null,bd=3.6;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(const e of GH.ED){if(e.want||e.y>0||e.tp<2||e.hole)continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d<bd&&d>1&&Math.abs((dx*fx+dz*fz)/d)<.75){bd=d;b=e;}}if(!b)return false;LIFE.rat={e:b,t:1.25};shakeT=.5;const q=hsPan(b.x,1.2,b.z);try{for(let i=0;i<5;i++)nz({type:'lowpass',f:330,g:1.5,dur:.12,at:i*.22,dest:q});nz({f:2400,q:4,g:.35,dur:.5,at:.1,dest:q});sfx.sting(.5);}catch(e){}caption(b.tp===4?'something is trying the door beside you':'something hits the other side of the wall');},
 dark(){GH.flash=2.8;try{nz({f:2600,q:5,g:.4,dur:.06});}catch(e){}setTimeout(()=>{if(!GH.on||mode!=='play')return;try{vox({f:66,f2:52,dur:1.4,g:.5,a:.25,fm:[700,1500],br:1.3,q:2,dest:hsPan(P.x+Math.sin(P.yaw)*1.2,1.6,P.z+Math.cos(P.yaw)*1.2)});}catch(e){}caption('breathing, behind you');},900);},
 window(){let b=null,bd=11;const N=GH.n,cs=GH.cs,W=N*cs,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(let k=1;k<N;k+=2){const a=(k+.5)*cs;[[GH.x0+a,GH.z0+.06,0],[GH.x0+W-.06,GH.z0+a,-Math.PI/2],[GH.x0+a,GH.z0+W-.06,Math.PI]].forEach((w,i)=>{if(i===2&&Math.abs(k-6)<=1)return;const dx=w[0]-P.x,dz=w[1]-P.z,d=Math.hypot(dx,dz);if(d<bd&&d>1.2&&(dx*fx+dz*fz)/d>.5&&clearLine(P.x,P.z,P.x+dx*.9,P.z+dz*.9)){bd=d;b=w;}});}if(!b)return false;GH.sil.position.set(b[0],1.65,b[1]);GH.sil.rotation.y=b[2];LIFE.sil=.9;try{nz({type:'lowpass',f:90,g:1.6,dur:2.6,at:.35});}catch(e){}caption('lightning. Somebody is at the window');},
 voice(){if(LIFE.said>1)return false;LIFE.said++;hvSay('hv_7',P.x+Math.sin(P.yaw)*2,1.6,P.z+Math.cos(P.yaw)*2);}
};
function updLife(dt,Ls){const c=GH.c,t=elapsed;if(GH.end||mode!=='play'||GH.safeIn)return;
 if(LIFE.sil>0){LIFE.sil-=dt;const q=LIFE.sil;GH.sil.visible=q>0&&(q>.72||q<.5&&q>.2);}else GH.sil.visible=false;
 if(LIFE.rat){const r=LIFE.rat;r.t-=dt;r.e.jit=r.t>0?Math.sin(t*70)*.05*(Math.sin(t*14)>-.2?1:.1):0;ghPane(r.e);GH.im[r.e.tp===6?2:r.e.tp].instanceMatrix.needsUpdate=true;if(r.t<=0){r.e.jit=0;LIFE.rat=null;}}
 if(LIFE.steps>0)pulse(LIFE,dt,.55,()=>{LIFE.steps--;LIFE.sz+=1.1;try{nz({type:'lowpass',f:130,g:1.3,dur:.14,dest:hsPan(LIFE.sx,3.2,LIFE.sz)});}catch(e){}});
 // it breathes, and near the bell you can hear its heart
 const d=Math.hypot(P.x-GHM.x,P.z-GHM.z);if(c>=2&&d<11)pulse(GH.hb||(GH.hb={}),dt,1.25-c*.09,()=>{const g=(1-d/12)*.9;try{tone({f:52,f2:36,g,dur:.16});tone({f:46,f2:32,g:g*.7,dur:.18,at:.24});}catch(e){}});
 if(c>=3&&GH.mv<=0&&!GH.warn){const b=.72+.28*Math.sin(t*1.15);Ls.forEach(L=>{L.intensity*=b;});pulse(GH.br||(GH.br={}),dt,5.46,()=>{try{nz({type:'lowpass',f:190,g:.24,dur:2.5});}catch(e){}});}
 if(c>=GH.need){pulse(GH.ch||(GH.ch={}),dt,6,()=>{hear(P,60);});}
 LIFE.t-=dt;if(LIFE.t>0||M.state==='hunt'||monIsClose(5)||SHF.on||DIR.st)return;LIFE.t=rr(42,84)/(1+c*.1)/Math.max(.4,SCARE);
 const o=['creak','creak','above','door','music','window','piano'].concat(c>=1?['rattle','rattle','window']:[],c>=2?['dark','voice']:[]).filter(k=>k!==LIFE.last);for(let i=0;i<5;i++){const k=o[(Math.random()*o.length)|0];if(LIFEV[k]()!==false){LIFE.last=k;break;}}}
// ---- the hallway with no end ----
const INF={x:HS.x,z:64,g:null,per:4,w:0,back:0,far:22,out:0};
(function(){const G=new T.Group();G.visible=false;scene.add(G);INF.g=G;const X=INF.x,[wm,pm,fm,cm]=HS.mats,L=56,Z=INF.z,q=(w,h2,x,y,z,rx,ry,m,u,v)=>{const g=new T.PlaneGeometry(w,h2),a=g.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,a.getX(i)*w/u,a.getY(i)*h2/(v||u));const o=new T.Mesh(g,m);o.rotation.set(rx,ry,0);o.position.set(x,y,z);o.receiveShadow=true;G.add(o);};
 // every repeat is exactly 4 metres, textures included, so the join never shows
 [1,-1].forEach(s=>{q(L,1.7,X+s,1.8,Z,0,-s*Math.PI/2,wm,2);q(L,.95,X+s*.988,.475,Z,0,-s*Math.PI/2,pm,1);G.add(bx(.05,.07,L,X+s*.98,.95,Z,pm));G.add(bx(.05,.16,L,X+s*.98,.08,Z,pm));});const fl=new T.PlaneGeometry(2,L),a=fl.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,a.getX(i),a.getY(i)*L/2);[[.02,-1,fm],[2.65,1,cm]].forEach(k=>{const o=new T.Mesh(fl,k[2]);o.rotation.x=k[1]*Math.PI/2;o.position.set(X,k[0],Z);G.add(o);});
 INF.dr=[];const blk=new T.MeshBasicMaterial({color:0x000000}),knM=new T.MeshStandardMaterial({color:0xb08a40,metalness:.8,roughness:.3});INF.bl=[];for(let k=-7;k<=7;k++){const z=Z+k*4;[-1,1].forEach(s=>{const d=new T.Group(),lf=new T.Group();lf.position.set(-.49,0,.0);lf.add(bx(.98,2.1,.05,.49,1.05,0,woodM));[[.27,1.55,.8],[.71,1.55,.8],[.27,.5,.6],[.71,.5,.6]].forEach(q=>lf.add(bx(.3,q[2],.07,q[0],q[1],0,pm)));const kn=new T.Mesh(new T.SphereGeometry(.05,10,8),knM);kn.position.set(.86,1.02,.07);lf.add(kn);d.add(lf);const bk=new T.Mesh(new T.PlaneGeometry(1,2.12),blk);bk.position.set(0,1.06,-.022);d.add(bk);[-.55,.55].forEach(e=>d.add(bx(.12,2.2,.1,e,1.1,0,pm)));d.add(bx(1.22,.14,.1,0,2.2,0,pm));d.position.set(X+s*.97,0,z);d.rotation.y=-s*Math.PI/2;G.add(d);INF.dr.push({lf,x:X+s*.97,z,a:0});});G.add(cyl(.08,.18,.14,X,2.5,z+2,HS.mats[1],10));const b=new T.Mesh(new T.SphereGeometry(.05,8,6),new T.MeshBasicMaterial({color:0xffc880}));b.position.set(X,2.4,z+2);G.add(b);INF.bl.push(b);}
 boxes.push({x0:X-1.4,x1:X-1,z0:Z-30,z1:Z+30},{x0:X+1,x1:X+1.4,z0:Z-30,z1:Z+30});const d=new T.Group();d.add(bx(2,2.65,.08,0,1.32,0,pm));d.add(bx(1,2.12,.14,0,1.06,0,woodM));const k=new T.Mesh(new T.SphereGeometry(.05,8,6),new T.MeshStandardMaterial({color:0xb08a40,metalness:.8,roughness:.3}));k.position.set(.38,1.02,.12);d.add(k);d.visible=false;G.add(d);INF.d=d;G.traverse(o=>{o.castShadow=false;});})();
function infStart(){HS.g.visible=false;INF.g.visible=true;Object.assign(INF,{w:0,back:0,far:21,out:0,t:0,lz:null,told:0,op:null,lp:0,hint:3.5,lure:0,br:0});INF.dr.forEach(d=>{d.a=0;d.lf.rotation.y=0;});INF.d.visible=false;P.x=INF.x;P.z=INF.z;P.yaw=0;HS.L.forEach(l=>{l.visible=true;l.color.setHex(0xffb060);l.distance=9;});if(!monDead){hsMon(INF.x,INF.z-21,Math.PI);}scene.fog.density=.085;}
function infDoor(){let b=null,bd=1.75;if(!HS.on||!HS.inf||INF.op)return null;for(const d of INF.dr){const l=Math.hypot(d.x-P.x,d.z-P.z);if(l<bd&&(-(d.x-P.x)*Math.sin(P.yaw)-(d.z-P.z)*Math.cos(P.yaw))/l>-.1){bd=l;b=d;}}return b;}
acts.push({get x(){const d=infDoor();return d?d.x:-999;},get z(){const d=infDoor();return d?d.z:-999;},r:1.8,hold:0,label:()=>infDoor()?'Open the door':null,can:()=>true,done(){const d=infDoor();if(!d)return;INF.op=d;INF.ot=0;const q=hsPan(d.x,1.1,d.z);smp('latch',.7,{dest:q});smp('dopen',1,{dest:q,at:.1,rate:.85});smp('creak',.9,{dest:q,at:.25,rate:.55});}});
function updInf(dt){INF.t+=dt;
 if(INF.op){INF.ot+=dt;INF.op.a=Math.min(1.25,INF.op.a+dt*1.9);INF.op.lf.rotation.y=-INF.op.a;if(INF.ot>.75&&!HS.out&&VE.ph!==1&&VE.ph!==2){
   // once, at most, the door leads back into the same hallway
   if(!INF.lp&&Math.random()<.35){veil(()=>{if(!HS.on||!HS.inf)return;infStart();INF.lp=1;INF.hint=9;tip('The same hallway. Try another door.',6);});}else exitHouse();}}
 INF.hint-=dt;if(INF.hint<=0&&!INF.op){INF.hint=11;tip('This hallway never ends. Open any door to get out.',5);}const t=INF.t,fz=-Math.cos(P.yaw);hemi.intensity=.05;moon.intensity=0;if(INF.lz!==null){const mv=INF.lz-P.z;if(!INF.d.visible)INF.w+=mv;}
 // walk far enough either way and you are quietly put back, one repeat at a time
 if(!INF.d.visible&&!INF.op){if(P.z<INF.z-2){P.z+=4;mon.position.z+=4;}if(P.z>INF.z+2){P.z-=4;mon.position.z-=4;}}INF.lz=P.z;
 const die=INF.w>12,k=Math.round((P.z-INF.z)/4);HS.L.forEach((l,i)=>{l.position.set(INF.x,2.2,INF.z+(i?-2:2)+(k*4));l.intensity=(sn(t*10,i*4)>.55?.3:1)*(die?.45:.95);});INF.bl.forEach((b,i)=>{b.visible=!die||i%2===0;});
 pulse(INF,dt,rr(5,9),()=>{try{for(let i=0;i<3;i++)nz({type:'lowpass',f:210,g:.8,dur:.1,at:i*.34,dest:hsPan(INF.x+1,1.2,P.z-rr(1,5))});}catch(e){}});
 if(INF.w>14&&INF.told<1){INF.told=1;msg('There is no end to this hallway.',4);}if(INF.w>26&&INF.told<2){INF.told=2;hsSay('hs_lantern',INF.x,1.6,P.z-6,1.8);}if(INF.w>34&&INF.told<3){INF.told=3;msg('It only goes on if you go forward.',5);}
 // it is standing at the end, and it does not go away when the hall repeats
 let pd=99;if(!monDead){const want=Math.max(3.2,21-Math.max(0,INF.w)*.42);const wz=P.z-want;if(!INF.d.visible){mon.position.x=INF.x;mon.position.z+=(wz-mon.position.z)*Math.min(1,dt*(fz<-.3?.0:6)+(mon.position.z<wz-.01?dt*3:0));}mon.rotation.y=0;poseRear(.85,t*.4);head.rotation.set(.9,0,.5+Math.sin(t*.8)*.06);jaw.rotation.x=.15;pd=P.z-mon.position.z;if(pd<2.1&&!INF.d.visible&&!INF.op){INF.w=8;mon.position.z=P.z-21;const o=mon.position.z;if(!jumpFace('fake'))faceFlash();INF.hit=1;}}
 // turn round, and there was always a door
 if(!INF.d.visible&&INF.w>9&&fz>.5){INF.d.visible=true;INF.d.position.set(INF.x,0,P.z+5.2);INF.d.rotation.y=Math.PI;try{sfx.creak();}catch(e){}INF.lure=0;}
 if(INF.d.visible){INF.lure=(INF.lure||0)+dt;const dz=INF.d.position.z;if(P.z>dz-.5)P.z=dz-.5;if(!monDead){mon.position.z=Math.min(P.z-1.6,mon.position.z+dt*2.2);if((INF.lure>2)&&!INF.br){INF.br=1;try{vox({f:62,f2:50,dur:1.5,g:.5,a:.25,fm:[700,1500],br:1.3,q:2,dest:hsPan(P.x,1.5,mon.position.z)});}catch(e){}caption('breathing, behind you');}if(INF.lure>9||fz<-.4&&INF.lure>1.2){INF.lure=-30;hsScare();mon.position.z=P.z-14;}}if(P.z>dz-.85){INF.br=0;exitHouse();}}
 return pd;}
function setMap(v){GH.sel=v;try{localStorage.removeItem('crawler_map');}catch(e){}document.querySelectorAll('.mpb').forEach(b=>b.classList.toggle('sel',(b.getAttribute('data-mp')==='house')===v));const n=$('mapn');if(n)n.textContent=v?'An old family house. Whatever you are not looking at can change.':'The old map. Ten endings, and the changing hallway hidden behind a door.';}
document.querySelectorAll('.mpb').forEach(b=>b.addEventListener('click',()=>setMap(b.getAttribute('data-mp')==='house')));setMap(GH.sel);
// ===================== THE DEEP STORY (every find fits the older notes: see tools/LORE.md) =====================
const REL={};try{Object.assign(REL,JSON.parse(localStorage.getItem('crawler_rel')||'{}'));}catch(e){}
const RELICS=[
 ['bell','CAST INTO THE BELL — 1791','“Cast for Hollow Rest, 1791. There is silver in me, given by the first mothers to bury a child here. One coin under the tongue, to buy their quiet. One ring for each, so that nobody goes down alone.”\n\nUnderneath, somebody has scratched: “Take the coin, and they wake up hungry.”','Read the words on the bell stand'],
 ['reg','BURIAL REGISTER — WINTER 1821','Fever. Forty dead in nine days. Today we buried the gravedigger himself, Abel Marrow. We were afraid, and we were quick. A cord was tied from his finger to the bell, as is the custom, in case a man should wake.\nFirst night. The bell rang. The watchman says it was the wind.\nNinth night. It is still ringing.\nTenth night. Quiet. God forgive us. He was awake.','Read the old burial register'],
 ['abel','THE OLDEST STONE','“Abel Marrow, gravedigger. 1821.”\n\nAn iron pipe runs down into the earth, with a cord inside it for a bell. The cord did not break. It was cut.\n\nUnder the date, a child has written in chalk: “I would have come.”','Read the oldest stone'],
 ['nameless','A STONE WITH NO NAME','“Here lies the night watchman. He heard the bell for nine nights, and he did not answer.”\n\nThe town paid him one silver coin to sit still, and buried it with him.\n\nThe grave is open. The dirt was thrown out from the inside. The boot prints that lead away from it are your size.','Look at the stone with no name'],
 ['josiah','JOSIAH VOSS — 1921','Every mouth in the old rows holds a silver coin. Dead men do not spend. I have opened thirty.\nTonight I opened the oldest, Abel Marrow. He was not lying down. He had been digging, all these years. I took the coin from his mouth, and he breathed in.\nHe wants the man who sat and listened. He cannot tell one watchman from another. So I have hired a watchman.','Read the oldest Voss diary'],
 ['marg','MARGARET’S LETTER — NEVER SENT','Elias, my love. I hid the ledger where Henry will never put his hand: inside the bell. He cannot bear the sound of it. Every coin, every grave, every watchman since his grandfather is in there. It is the only proof that they were ever people.\nTonight I will tell him it is finished. Kiss Annie for me.\nHe is here. I can hear his shovel on the step.','Read the letter hidden under the floorboard'],
 ['tape0','A TAPE WITH NO NUMBER — ELIAS MARROW','I put the numbers on these tapes tonight. Some of them are a year old now. My grandfather used to say there is always a Marrow under Hollow Rest. I thought he meant that we dig the graves. I heard it today, under the chapel floor. It was not growling. It was pulling on something, over and over. Like a man pulling a cord.','Play the tape with no number'],
 ['wall','CUT INTO THE VAULT WALL','i found margaret behind the bricks. he put his ring back on her hand.\nthere was an old thing in the dark beside me. so thin. it had a cord around its finger. it asked me why nobody came.\ni was starving. i did what i did. it did not fight me. it said thank you.\nnow i am hungry the way it was hungry. now i pull the cord.','Read the words cut into the wall'],
 ['dict','VOSS’S DICTAPHONE','You want to know why I never ran. It pays. One watchman, and the Row sleeps, and the silver stays mine. That is what I tell myself.\nBut when it has eaten, it talks. For one minute. It uses Margaret’s voice. It says: Henry, come to bed.\nI have fed it for forty years for that one minute.','Play Voss’s dictaphone'],
 ['winter','VOSS’S NOTE — THE WINTER AFTER HALE','Nobody answers the advert any more. People talk. So I opened the last old grave with silver in it. The one with no name.\nHe sat up when I took the coin. Polite fellow. He did not know what year it was. He asked me if the bell had stopped.\nI gave him a lantern. It kills him, and he wakes, and he asks me about the job.\nNobody will ever come looking for him. He was paid in advance.','Read the note nailed to the shed'],
 ['atape','ANNIE’S TAPE','Papa, this is your machine. Mr. Voss said I must not ring the bell any more. But you told me about Abel. He rang and rang, and nobody answered. That is the saddest thing I ever heard. So I am going to ring until you answer, Papa. Then you will know that somebody came.','Play the little tape by the grave'],
 ['two','THE HERMIT’S LIST','He hires two. One for the yard, and one for down below. That is why the books never match. Pryce and Reed. Lusk, and me. Bell and Ortiz. Hale and Kowalski. Okafor went alone. I ran. I came back in eighty-seven.\nSilver shuts its ears, because silver was the price of not listening. So give it back. Ring the bell, and then answer it.','Read the list nailed up by the hermit']];
const RELNEED=8,relN=()=>RELICS.filter(r=>REL[r[0]]).length,canAnswer=()=>!monDead&&!D.practice&&relN()>=RELNEED;
function relDone(r){const first=!REL[r[0]];REL[r[0]]=1;try{localStorage.setItem('crawler_rel',JSON.stringify(REL));}catch(e){}lore('r_'+r[0]);readNote(r[1],r[2]);
 if(first){const n=relN();later(1500,()=>msg(n===RELNEED?'You remember the bell. You remember NOT answering it. Take one silver coin to the bell — and answer.':'The old story: '+n+' of '+RELICS.length+' found.'+(n<RELNEED?' ('+(RELNEED-n)+' more and you will know how to end it.)':''),n===RELNEED?8:4));}}
function later(ms,fn){setTimeout(function go(){if(mode==='cut')return setTimeout(go,500);if(mode==='play')fn();},ms);}
let ABEL=null,NONAME=null;
(function(){RELICS.forEach(r=>LORE_ALL.push(['r_'+r[0],r[1]]));
 const free=(x,z,pad,far)=>{for(let q=0;q<160;q++){const a=q*2.4,d=Math.sqrt(q/160)*far,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(clear(X,Z,pad)&&!acts.some(A=>Math.hypot(A.x-X,A.z-Z)<1.6))return {x:X,z:Z};}return {x,z};};
 const paperT=tex(128,(x,s)=>{x.fillStyle='#cdbf98';x.fillRect(0,0,s,s);x.fillStyle='#3a2c1c';for(let i=0;i<9;i++)x.fillRect(12,16+i*11,(s-24)*(i%3===2?.6:.95),2.4);x.fillStyle='rgba(90,40,20,.35)';x.beginPath();x.arc(96,100,26,0,7);x.fill();},0),pm=new T.MeshStandardMaterial({map:paperT,roughness:1,side:T.DoubleSide,emissive:0x2a2418}),bk=new T.MeshStandardMaterial({color:0x17161a,roughness:.5}),red=new T.MeshBasicMaterial({color:0xff2a18,fog:false,toneMapped:false});
 const paper=(x,y,z,flat)=>{const m=new T.Mesh(new T.PlaneGeometry(.3,.4),pm);m.position.set(x,y,z);m.rotation.set(flat?-Math.PI/2:0,0,flat?.5:.06);scene.add(m);return m;},rec=(x,y,z)=>{const g=new T.Group();g.add(bx(.26,.08,.17,0,.04,0,bk));const l=new T.Mesh(new T.SphereGeometry(.01,6,6),red);l.position.set(.09,.09,.05);g.add(l);g.position.set(x,y,z);scene.add(g);return g;};
 const stone=(p,l,h)=>{const t=tex(256,(x,s)=>{stoneFn(x,s);x.fillStyle='#141311';x.textAlign='center';l.forEach((q,i)=>{x.font=(q[1]||24)+'px Georgia';x.fillStyle=q[2]||'#141311';x.fillText(q[0],s/2,72+i*44);});},0),m=new T.Mesh(new T.BoxGeometry(1,h,.24),[stoneM,stoneM,stoneM,stoneM,new T.MeshStandardMaterial({map:t,roughness:.95}),stoneM]);m.position.set(p.x,h/2-.05,p.z-1);m.rotation.set(-.09,0,.05);m.castShadow=true;scene.add(m);circles.push({x:p.x,z:p.z-1,r:.5});};
 const put=(k,x,z,r,extra)=>{const R0=RELICS.find(q=>q[0]===k);acts.push(Object.assign({x,z,r:r||1.6,hold:0,label:()=>R0[3],can:()=>true,done(){relDone(R0);}},extra||{}));};
 // the two oldest graves, side by side
 ABEL=free(-4,32,1.5,16);stone(ABEL,[['ABEL MARROW',30],['GRAVEDIGGER',20],['1821',30],['i would have come',17,'#e8e4d8']],1.5);
 {const pi=cyl(.035,.035,.75,ABEL.x+.3,.36,ABEL.z-.2,ironM,8);scene.add(pi);const bl=new T.Mesh(new T.CylinderGeometry(.03,.09,.13,12,1,true),new T.MeshStandardMaterial({color:0x8a7a50,metalness:.8,roughness:.4,side:T.DoubleSide}));bl.position.set(ABEL.x+.3,.83,ABEL.z-.2);scene.add(bl);}
 circles.push({x:ABEL.x+.3,z:ABEL.z-.2,r:.12});put('abel',ABEL.x,ABEL.z-.1,1.6);avoid.push({x:ABEL.x,z:ABEL.z,r:1.6});
 NONAME=free(ABEL.x+3,ABEL.z,1.4,14);stone(NONAME,[['THE NIGHT WATCHMAN',21],['HE HEARD THE BELL',19],['FOR NINE NIGHTS',19],['HE DID NOT ANSWER',19]],1.2);
 {const h=new T.Mesh(new T.PlaneGeometry(.9,1.7),blackM);h.rotation.x=-Math.PI/2;h.position.set(NONAME.x,.026,NONAME.z+.1);scene.add(h);[-1,1].forEach(s=>{const m=new T.Mesh(org(new T.SphereGeometry(.42,10,7),.2,7,1.5),new T.MeshLambertMaterial({map:groundT,color:0x5a4a3a}));m.scale.set(.8,.35,1.9);m.position.set(NONAME.x+s*.75,0,NONAME.z+.1);scene.add(m);});
  for(let i=0;i<7;i++){const f=new T.Mesh(new T.CircleGeometry(.09,10),blackM);f.scale.set(.6,1.5,1);f.rotation.x=-Math.PI/2;f.position.set(NONAME.x+(i%2?.13:-.13),.027,NONAME.z+1.2+i*.42);scene.add(f);}}
 put('nameless',NONAME.x,NONAME.z+.1,1.7);
 // the bell stand, the chapel, and the rest
 {const m=bx(.5,.3,.03,BELL.x+.8,1.25,BELL.z+.1,new T.MeshStandardMaterial({color:0x7a6630,metalness:.7,roughness:.45}));scene.add(m);}put('bell',BELL.x+1.5,BELL.z+.3,1.05);
 {const g=new T.Group();g.add(bx(.5,.9,.36,0,.45,0,woodM));g.add(bx(.42,.05,.3,0,.93,0,new T.MeshStandardMaterial({color:0x4a2018,roughness:.8})));const p=free(CH.x-1.5,CH.z-1.6,.45,2.6);g.position.set(p.x,0,p.z);scene.add(g);paper(p.x,.965,p.z,1);circles.push({x:p.x,z:p.z,r:.32});put('reg',p.x,p.z,1.4);}
 {const p=free(MAUS.x-1.2,MAUS.z+3.6,.4,3);paper(p.x,.03,p.z,1);put('josiah',p.x,p.z,1.4);}
 {const p=free(VILL[1][0]+1,VILL[1][1]-1,.35,2.2);paper(p.x,.03,p.z,1);put('marg',p.x,p.z,1.4);}
 {const p=free(SH.x-.2,SH.z-4.6,.5,5);rec(p.x,.35,p.z);scene.add(bx(.4,.35,.4,p.x,.175,p.z,woodM));circles.push({x:p.x,z:p.z,r:.28});put('tape0',p.x,p.z,1.4);
  const q=free(SH.x+3.4,SH.z-1,.5,5);scene.add(cyl(.05,.06,1.6,q.x,.8,q.z-.06,woodM,7));paper(q.x,1.3,q.z,0);circles.push({x:q.x,z:q.z-.06,r:.12});put('winter',q.x,q.z,1.5);}
 {const p=free(COT.x+1,COT.z+1,.35,2.2);rec(p.x,.32,p.z);scene.add(bx(.36,.32,.3,p.x,.16,p.z,woodM));put('dict',p.x,p.z,1.3);}
 {const p=free(AGRAVE.x+1.2,AGRAVE.z+.4,.35,3);rec(p.x,.02,p.z);put('atape',p.x,p.z,1.2);}
 {const p=free(CAB.x+2,CAB.z+3.4,.4,4);scene.add(cyl(.05,.06,1.6,p.x,.8,p.z-.06,woodM,7));paper(p.x,1.3,p.z,0);circles.push({x:p.x,z:p.z-.06,r:.12});put('two',p.x,p.z,1.5);}
 const wl=()=>catC(MARG.cell[0],MARG.cell[1]);acts.push({get x(){return wl().x+1;},get z(){return wl().z+1.1;},r:1,hold:0,label:()=>RELICS[7][3],can:()=>true,done(){relDone(RELICS[7]);}});
 acts.push({x:BELL.x-1.5,z:BELL.z+.3,r:1.25,hold:2.5,label:()=>!canAnswer()?null:inv.coins>0?'Give back the silver and ANSWER the bell':'Answer the bell (you need one silver coin)',can:()=>canAnswer()&&inv.coins>0,done(){inv.coins--;hud();sfx.bell();win('answer');}});
})();
// ---- picking up a paper plays its story, read out loud ----
let PCUT='',PSEEN={};
function nk(b){let h=5381;for(let i=0;i<b.length;i++)h=(h*33^b.charCodeAt(i))>>>0;return 'n_'+h.toString(36);}
const MEMP=new T.Group();{const c=document.createElement('canvas');c.width=256;c.height=340;MEMP.userData.c=c;MEMP.userData.t=new T.CanvasTexture(c);const m=new T.Mesh(new T.PlaneGeometry(.42,.56,8,8),new T.MeshBasicMaterial({map:MEMP.userData.t,side:T.DoubleSide,fog:false,transparent:true,depthTest:false,toneMapped:false}));const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*9)*.012+a.getY(i)*a.getY(i)*.12);m.renderOrder=999;MEMP.add(m);MEMP.userData.m=m;MEMP.visible=false;}
function memPaper(title,body){const c=MEMP.userData.c,x=c.getContext('2d');x.fillStyle='#cbbd96';x.fillRect(0,0,256,340);const g=x.createRadialGradient(128,170,60,128,170,220);g.addColorStop(0,'rgba(90,50,20,0)');g.addColorStop(1,'rgba(50,24,8,.75)');x.fillStyle=g;x.fillRect(0,0,256,340);x.fillStyle='#2c1c10';x.textAlign='center';
 const wrap=(s,f,y,lh,w,max)=>{x.font=f;let l='',n=0;for(const q of s.split(/\s+/)){if(x.measureText(l+q).width>w){x.fillText(l,128,y);y+=lh;l='';if(++n>=max)return y;}l+=q+' ';}x.fillText(l,128,y);return y+lh;};
 const y=wrap(title,'bold 17px Georgia',36,21,220,4);wrap(body,'italic 13px Georgia',y+10,17,216,14);MEMP.userData.t.needsUpdate=true;}
const MEMA=()=>[mon,voss,pl,girl];
function memScene(title,body){const s=title+' '+body,B=BELL,G=GRAVE,z0=-H+3,F=(o,x,z,r)=>{o.visible=true;o.position.set(x,0,z);o.rotation.set(0,r||0,0);},near=(X,Z,h)=>[[[X+2.6,1.5,Z+3.4],[X+1.4,1.3,Z+2.4],[X,h||.9,Z]],[[X-2.4,.5,Z+2.4],[X-1.5,.7,Z+2],[X,h||1,Z]],[[X+.5,3.6,Z+4],[X,2.4,Z+3],[X,.4,Z]]];
 const face=(a,b)=>{const f=pl.userData.face;if(f){f.fear=a;f.mouth=b;}},crawl=(X,Z,r)=>(t,dt)=>{const a=t*.32;mon.visible=true;mon.position.set(X+Math.sin(a)*r,0,Z+Math.cos(a)*r);mon.rotation.y=a+Math.PI/2;M.phase+=dt*5;animGallop(M.phase);};
 if(CAT.on||UG.on)return null;
 if(/CRYING GIRL|OLD TOM/.test(title))return null;
 if(/COFFIN LID|INSIDE THE LID/.test(title))return {dark:1,go(){F(mon,0,8,0);},up(t,dt){poseRear(.12,t*.6);const f=.5+.5*Math.sin(t*2.3)*Math.sin(t*.9);cutLight(.7,.9,9.9,.35+f*.7);},cams:[[[.7,.6,11],[.35,.75,10],[0,.8,8.6]],[[-1.2,.35,9.9],[-.7,.5,9.6],[0,.8,8.5]]]};
 if(/BELL —|CHILD|ANNIE/.test(title))return {go(){F(girl,B.x+.1,B.z+.8,.2);},up(t){bellMesh.rotation.z=Math.sin(t*2.4)*.34;if((t%2.6)<.02||!CUT.bl||t-CUT.bl>2.6){CUT.bl=t+.001;try{tone({f:520,f2:516,g:.05,dur:2});}catch(e){}}cutLight(B.x+1.4,2.4,B.z+2.2,.95);},cams:[[[B.x+2.6,1.5,B.z+3.4],[B.x+1.4,1.3,B.z+2.6],[B.x,1.3,B.z]],[[B.x-.3,.5,B.z+3.2],[B.x-.1,.6,B.z+2.5],[B.x,1.6,B.z]],[[B.x+.5,3.4,B.z+4],[B.x,2.4,B.z+3.2],[B.x,.9,B.z+.3]]]};
 if(/1821|OLDEST STONE/.test(title))return {go(){F(pl,ABEL.x-1.3,ABEL.z+.3,2.4);},up(t){cutLight(ABEL.x+1,1.6,ABEL.z+1.3,.95);},cams:[[[ABEL.x+2.4,1.5,ABEL.z+3],[ABEL.x+1.4,1.3,ABEL.z+2],[ABEL.x,.9,ABEL.z-.8]],[[ABEL.x+1.1,.5,ABEL.z+1.4],[ABEL.x+.7,.75,ABEL.z+.8],[ABEL.x+.2,.8,ABEL.z-.6]],[[ABEL.x+.4,3.2,ABEL.z+3.4],[ABEL.x,2.2,ABEL.z+2.6],[ABEL.x,.5,ABEL.z-.6]]]};
 if(/NO NAME|WINTER AFTER/.test(title))return {go(){F(pl,NONAME.x,NONAME.z+.1,0);pl.position.y=-1.5;F(voss,NONAME.x+1.6,NONAME.z+.9,-1.9);face(.2,0);},up(t){pl.position.y=-1.5+1.5*Math.min(1,Math.max(0,(t-5)/7));cutLight(NONAME.x+.6,1.7,NONAME.z+2.2,1);},cams:near(NONAME.x,NONAME.z,1)};
 if(/WEDDING|1986|MARGARET/.test(title))return {go(){F(pl,CH.x-7,CH.z,-Math.PI/2);F(girl,CH.x-7,CH.z+.75,-Math.PI/2);girl.scale.setScalar(.95);F(voss,CH.x-5.6,CH.z+2.4,-2);},up(t){cutLight(CH.x-9,2,CH.z+.6,1.05);},cams:[[[CH.x-11.5,1.6,CH.z+.6],[CH.x-9.6,1.5,CH.z+.5],[CH.x-7,1.3,CH.z+.4]],[[CH.x-8.2,1.5,CH.z+2.2],[CH.x-7.8,1.6,CH.z+2.3],[CH.x-5.6,1.6,CH.z+2.4]]]};
 if(/HERALD|FREIGHT|VAULT WALL|TAPE [1-5] |REGISTER|NO NUMBER|GRAVEDIGGER/.test(title)||/shotgun is in the safe/.test(body))return {go(){F(voss,G.x+1.5,G.z+.4,-Math.PI/2);},up(t){const u=voss.userData,q=Math.sin(t*1.9);u.ra.rotation.x=1.0+q*.5;u.la.rotation.x=1.3+q*.45;voss.rotation.x=.12+q*.1;if(q>.96&&!CUT.dg){CUT.dg=1;try{nz({f:700,q:1.2,g:.16,dur:.22});}catch(e){}}if(q<0)CUT.dg=0;cutLight(G.x+.2,1.9,G.z+2.4,.95);},cams:near(G.x+.7,G.z,1)};
 if(/LETTER ON THE TABLE|DESK|THE ROW|SUMMER/.test(title)){const v=VILL[0],up=crawl(v[0],v[1]+8,3.2);return {go(){},up(t,dt){up(t,dt);cutLight(v[0]+1,2.4,v[1]+9,.85);},cams:[[[v[0]+6,1.6,v[1]+13],[v[0]+4,1.5,v[1]+11],[v[0],1,v[1]+6]],[[v[0]-4,.5,v[1]+13],[v[0]-2,.6,v[1]+12.4],[v[0],.8,v[1]+7]]]};}
 if(/JOB ADVERT|LEDGER|DICTAPHONE|JOSIAH|FAMILY|DIARY|GAZETTE/.test(title))return {go(){F(voss,.4,z0,0);if(voss.userData.face)voss.userData.face.fear=0;},up(t){voss.userData.hd.rotation.y=Math.sin(t*.5)*.25;cutLight(1.6,2.1,z0+2,1);},cams:[[[1.8,1.7,z0+3.6],[1,1.65,z0+2],[.4,1.6,z0]],[[-1.6,.6,z0+2.2],[-1.1,.8,z0+1.9],[.4,1.5,z0]],[[.4,1.5,z0+6],[.4,1.6,z0+3.6],[.4,1.4,z0]]]};
 const up=crawl(0,2,4.2);return {go(){F(pl,0,2,0);face(.9,.15);},up(t,dt){up(t,dt);pl.rotation.y=Math.sin(t*.4)*.8;cutLight(.8,1.9,4,.95);},cams:near(0,2,1.2)};}
function paperCut(title,body){const keep=MEMA().map(o=>[o,o.visible,o.position.clone(),o.rotation.clone(),o.scale.clone()]),cp=camera.position.clone(),cq=camera.quaternion.clone(),ph=M.phase,fd=scene.fog?scene.fog.density:0,hdr=girl.userData.hd.rotation.x;
 const S0=memScene(title,body),lines=(body.replace(/\s*\n+\s*/g,' ').match(/[^.!?…]+[.!?…]+[”"’]*\s*|[^.!?…]+$/g)||[body]).reduce((a,s)=>{const l=a.length-1;if(l>=0&&(a[l].length+s.length<70))a[l]+=s;else a.push(s);return a;},[]),tot=lines.reduce((a,l)=>a+l.length+6,0);let sp=body.length/14,lead=2.6;PCUT=body;PSEEN[nk(body)]=1;memPaper(title,body);
 const sh={dur:lead+sp+1.2,fi:.5,fo:.6,start(){document.body.classList.add('mem');keep.forEach(k=>k[0].visible=false);if(S0&&S0.go)S0.go();camera.add(MEMP);if(!camera.parent)scene.add(camera);MEMP.visible=true;try{sfx.paper();}catch(e){}
   hvPlay(body,{pc:1,wait:lead-.6,quiet:1,on:d=>{sp=d;sh.dur=lead+d+1;}});},
  cam(k,t,dt){const w=7,c=S0?S0.cams:null;if(c){const i=Math.floor(t/w)%c.length,q=(t%w)/w,a=c[i];camAt(lerpV(a[0],a[1],q),a[2]);if(S0.up)S0.up(t,dt);}
   else{camera.position.copy(cp);camera.position.y+=Math.sin(t*.8)*.02;camera.quaternion.copy(cq);camera.rotateY(Math.sin(t*.22)*.3);cutLight(cp.x,cp.y+.5,cp.z,.8);}
   const e=Math.min(1,t/.6),o=t<lead?1:Math.max(0,1-(t-lead)/.8),z=1-(1-e)*(1-e);MEMP.visible=o>.01||!c;const side=!c&&t>lead;MEMP.position.set(side?.42:0,-.5+z*.47,side?-1.05:-.86+Math.min(t,lead)*.03);MEMP.rotation.set(-.12,side?-.3:Math.sin(t*.9)*.05,.03+Math.sin(t*.7)*.015);MEMP.userData.m.material.opacity=side?1:c?o:1;
   if(t>lead){let q=(t-lead)/sp*tot,i=0;while(i<lines.length-1&&q>lines[i].length+6){q-=lines[i].length+6;i++;}const el=$('sub');if(CUT.ln!==i){CUT.ln=i;el.textContent=lines[i].trim();el.style.opacity=1;}}else $('sub').style.opacity=0;}};
 playCut([sh],prev=>{PCUT='';hvStop();document.body.classList.remove('mem');MEMP.visible=false;camera.remove(MEMP);keep.forEach(k=>{k[0].visible=k[1];k[0].position.copy(k[2]);k[0].rotation.copy(k[3]);k[0].scale.copy(k[4]);});bellMesh.rotation.z=0;voss.userData.hd.rotation.y=0;M.phase=ph;rig.rotation.set(0,0,0);rig.position.set(0,0,0);camera.position.copy(cp);camera.quaternion.copy(cq);mode=prev;lockPointer();hud();setTimeout(()=>dirDid('paper'),rr(250,900));});}
// per-frame
function updUG(dt){if(mode!=='play'||!UG.on)return;
 // keep it dark
 hemi.intensity=.05;moon.intensity=0;rain.m.visible=false;
 // flooded passage: slow, splashy, and something under the water
 const inW=P.x>UX-1.5&&P.x<UX+1.5&&P.z>.5&&P.z<13.5;if(UG.lx!==null&&inW){P.x=UG.lx+(P.x-UG.lx)*.5;P.z=UG.lz+(P.z-UG.lz)*.5;if(Math.hypot(P.x-UG.lx,P.z-UG.lz)>.005)pulse(UG,dt,.5,()=>{try{nz({type:'lowpass',f:900,g:.15,dur:.3});}catch(e){}});
  if(!UG.handDone&&P.z>6.5){UG.handDone=true;if(!EZ1&&R()<.6){grab({cd:0},true);msg('A cold hand grabs your ankle from under the water!',3);}}}
 // the low crawl
 if(inR(UGR.gap,P.x,P.z)){camera.position.y=Math.min(camera.position.y,.75);if(UG.lx!==null){P.x=UG.lx+(P.x-UG.lx)*.55;P.z=UG.lz+(P.z-UG.lz)*.55;}if(!TH.ugGap){TH.ugGap=1;msg('The roof comes down low. You have to crawl. On your hands and knees. Like it does.',3.5);}}
 UG.lx=P.x;UG.lz=P.z;
 // a glimpse: it is down here somewhere
 if(!UG.seen&&inR(UGR.shrine,P.x,P.z)&&!monDead){UG.seen=true;try{const d=makePan(UX-9,1,28);sfx.scrabble&&sfx.scrabble();nz({type:'lowpass',f:300,g:.3,dur:1,dest:d||master});}catch(e){}caption('scrabbling, in the tunnel to the west');setTimeout(()=>{if(mode==='play'&&UG.on)msg('Something in the dark tunnel ahead. Then nothing.',3);},800);}
 // flicker the underway lanterns
 // the handcar ride
 const r=UG.ride;if(r){r.t+=dt;r.v+=UG.pump*1.5;UG.pump=0;r.v=Math.max(0,Math.min(15,r.v-dt*(1.5+r.v*.35)));r.x-=r.v*dt;UG.car.position.x=r.x;UG.car.userData.bar.rotation.z=Math.sin(r.t*r.v*.8)*.5;
  P.x=r.x+.1;P.z=28;camera.position.x=P.x;camera.position.z=P.z;
  pulse(r,dt,Math.max(.12,1.1-r.v*.065),()=>{try{nz({f:2200,q:4,g:.25,dur:.05});nz({type:'lowpass',f:200,g:.3,dur:.12,at:.04});}catch(e){}});
  if(!r.monOn&&r.t>3&&!monDead&&!EZ1){r.monOn=true;r.monX=r.x+16;mon.visible=true;try{sfx.screech();setTimeout(()=>{try{sfx.screech();}catch(e){}},700);}catch(e){}shakeT=.8;msg('IT FOUND THE TUNNEL. It is RIGHT BEHIND YOU. MASH SPACE!',3);}
  if(r.monOn){const ms=r.t<10?11.5:10;r.monX-=ms*dt;mon.position.set(r.monX,0,28);mon.rotation.y=-Math.PI/2;M.state='hunt';M.target.set(P.x,0,P.z);M.stun=0;const gap=r.monX-r.x;if(gap<5)shakeT=Math.max(shakeT,.3);if(gap<1.4){UG.ride=null;caught();return;}
   pulse(r.ms||(r.ms={}),dt,.3,()=>{try{nz({type:'lowpass',f:500,g:.25,dur:.15,dest:panner});}catch(e){}});}
  UG.day.material.opacity=Math.min(1,.4+(UG.carX-r.x)/180);
  if(r.x<UX-186){UG.ride=null;UG.on=false;CAT.on=false;catAmb(false);if(r.monOn)mon.position.set(0,0,-30);win('underway');}}}

tmk('features');
// ===== the sneak attack: it stalks up behind you in silence and pounces =====
const SNK={cd:rr(90,150),c1:false,c2:false,c3:false};
function startSneak(){if(EZ1||TUT.on||D.practice||P.hidden||monDead||CAT.on||CAT.monIn||UG.on||VB.on||night<1||M.state!=='wander')return false;M.state='sneak';M.snT=50;M.snFreeze=0;M.path=null;M.voice=99;SNK.c1=SNK.c2=SNK.c3=false;SNK.cd=rr(120,200);return true;}
function updSneak(dt){if(mode!=='play')return;SNK.cd-=dt;const mp=mon.position,pd=Math.hypot(mp.x-P.x,mp.z-P.z);
 if(M.state!=='sneak'){if(SNK.cd<=0&&M.state==='wander'&&pd>18&&pd<60&&R()<dt*.08)startSneak();return;}
 if(P.hidden){M.state='search';M.center.set(P.x,0,P.z);M.target.copy(M.center);M.timer=6;M.path=null;M.voice=2;return;}
 // small clues, if you are paying attention: a twig behind you, then another, then your lantern stutters
 if(!SNK.c1&&pd<13){SNK.c1=true;const d=makePan(mp.x,.1,mp.z);try{nz({f:3800,q:2,g:.16,dur:.05,dest:d||master});nz({f:2200,q:3,g:.1,dur:.04,at:.05,dest:d||master});}catch(e){}caption('a twig snaps somewhere');}
 if(!SNK.c2&&pd<6.5){SNK.c2=true;const d=makePan(mp.x,.1,mp.z);try{nz({type:'lowpass',f:600,g:.1,dur:.25,dest:d||master});}catch(e){}caption('something shifts in the grass');}
 if(pd<5&&R()<dt*4)lampOut=Math.max(lampOut,.08);
 if(M.snFreeze>0)return;
 // you turned and SAW it: it freezes like a statue… then it comes
 {const dx=mp.x-P.x,dz=mp.z-P.z,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if(pd<16&&(dx*fx+dz*fz)/(pd||1)>.55){M.snFreeze=1.3;try{sfx.behind();}catch(e){}if(!TH.snk1){TH.snk1=1;msg('It was right behind you — creeping. It has stopped dead. It knows you saw it.',3);}return;}}
 // it reached you without being seen: POUNCE
 if(pd<2.4){M.state='hunt';M.voice=0;if(!jumpFace('sneak')){M.target.set(P.x,0,P.z);M.wind=.2;}if(!TH.snk2){TH.snk2=1;setTimeout(()=>{if(mode==='play')msg('It snuck right up behind you. Listen for twigs. Watch your lantern. RUN!',3.5);},1100);}}}

// ===== scarier crawler =====
const SCY={was:'',tw:0,twT:rr(2,4),tz:0,bT:2};
const MT={cd:20,near:0,pick(a){return a[(Math.random()*a.length)|0];},say(lines,force){if(EZ1||TUT.on)return;if(!force&&MT.cd>0)return;MT.cd=rr(11,18);try{eliCry(lines);}catch(e){}}};
function updTalk(dt){if(mode!=='play'||monDead)return;MT.cd-=dt;const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);
 if(M.state==='hunt'){if(d<3.2&&MT.near<=0){MT.near=12;MT.say('find',true);}
  else if(d<20&&R()<dt/14)MT.say('chase');}
 else if((M.state==='search'||M.state==='wander')&&d<26&&R()<dt/45)MT.say(Math.random()<.5?'hum':'lost');
 if(MT.near>0)MT.near-=dt;}
function updScary(dt){try{updTalk(dt);}catch(e){}if(mode!=='play'||monDead)return;const hunt=M.state==='hunt';
 pupils.forEach(p=>{p.material.color.setHex(hunt?0xff2010:0xffffff);});EYES.forEach(e=>e.material.color.setHex(hunt||M.rage>0?0xff3018:0xfff2c8));
 if(hunt&&SCY.was!=='hunt'){try{const d=distN||master;vox({f:220,f2:680,dur:1.6,g:.3,a:.15,vib:9,vd:60,fm:[700,1800],q:4,br:.7,dest:d});vox({f:330,f2:900,dur:1.2,g:.2,a:.1,at:.25,fm:[900,2200],q:3,dest:panner});}catch(e){}}
 SCY.was=M.state;
 // the head snaps over to an impossible angle, holds, then snaps back
 SCY.twT-=dt;if(SCY.twT<=0){SCY.twT=hunt?rr(1.2,2.6):rr(4,9);SCY.tw=hunt?.7:.9;SCY.tz=(R()<.5?-1:1)*rr(1.2,1.75);}
 if(SCY.tw>0){SCY.tw-=dt;const k=Math.min(1,(SCY.tw>.55?(SCY.tw-.55)<.15?1:1:1))*Math.min(1,SCY.tw*8);head.rotation.z+=SCY.tz*k;}
 // erratic skittering bursts while it chases
 if(hunt){SCY.bT-=dt;if(SCY.bT<=0){SCY.bT=rr(1.8,3.6);M.burst=.45;}}M.burst=Math.max(0,(M.burst||0)-dt);}
function resetGame(){ghOff();shiftReset();DIE.k='';try{lantern.visible=true;}catch(e){}if(MOD.daily)RNG=mulberry(daySeed());dbgUsed=false;bossReset();dirReset();
 const ST=[[0,C-7],[-18,C-6],[16,C-7],[-C+7,8],[C-7,-4]];let st=ST[(R()*ST.length)|0];if(!clear(st[0],st[1],.8))st=ST[0];Object.assign(P,{boost:0,x:st[0],z:st[1],yaw:0,pitch:0,roll:0,sneak:false,stam:1,h:1.6,down:false,need:0,src:null,rise:0});$('bSneak').classList.remove('on');$('down').style.display='none';
 {let mx=0,mz=0,q=0;do{const a_=R()*6.28,d_=rr(50,80);mx=Math.max(-E+4,Math.min(E-4,P.x+Math.cos(a_)*d_));mz=Math.max(-E+4,Math.min(E-4,P.z+Math.sin(a_)*d_));}while((Math.hypot(mx-P.x,mz-P.z)<40||blocked(mx,mz,.6))&&q++<80);mon.position.set(mx,0,mz);}rig.rotation.set(0,0,0);rig.position.set(0,0,0);head.rotation.set(-.45,0,0);arms.concat(legs).forEach(a=>{a.rotation.set(0,0,0);a.userData.e.rotation.set(0,0,0);});
 Object.assign(M,{state:'wander',timer:10,voice:3,stuck:0,detour:0,hp:2,stun:0,deadT:0,pause:0,rearT:0,rk:0,lunge:0,lcd:0});M.target.set(rr(-30,30),0,rr(-30,10));M.last.copy(mon.position);
 Object.assign(inv,{energy:0,vkey:false,binoc:false,photos:0,coins:0,tapes:0,candles:0,watch:false,cutters:false,collar:false,ticket:false,dolls:0,toy:0,bottle:2,band:0,pick:false,holy:0,nv:false,nvb:1,cam:0,fire:0,flare:0,salt:0,oil:1,battery:false,c1:false,c2:false,trap:0,plank:0,boots:false,secret:false,box:0,map:false,shovel:false,safeKey:false,gun:false,ammo:0,fuel:false,tkey:false,pages:0});
 keys=0;stones=2;gens=0;noiseLvl=0;gate=0;gateOpening=false;gateL.rotation.y=0;gateR.rotation.y=0;elapsed=0;scareT=0;proj.on=false;proj.mesh.visible=false;eventT=rr(14,26);
 night=1;wake=false;P.hidden=null;VIS.g.fill(0);P.limp=0;bellDone={};AM.n=0;JR=0;M.tall=0;M.tallCd=undefined;PDU=0;FAKEU=0;DEATHP=null;M.anger=0;NV.on=false;corpses.forEach(c=>{c.g.visible=false;c.b.visible=false;});HUDS.st=0;HUDS.oil=0;goalLast='';PH.ring=0;PH.cd=rr(140,220);PH.uses=0;CAMT=0;camFP.visible=false;revs.forEach(r=>scene.remove(r.g));revs.length=0;M.mimT=undefined;P.rf=undefined;thunCover=0;stormT=rr(320,400);stormOn=0;P.breath=1;P.hb=false;P.gasp=0;REC.length=0;NE.length=0;DOORS.forEach(d=>{setDoor(d,false);d.t=0;d.barred=false;d.bar.visible=false;});HIDES.forEach(h=>{h.used=0;h.told=0;h.off=false;h.occ=false;});HIDES[(R()*CRYPTS.length)|0].off=true;{const c=HIDES.filter((h,i)=>i<CRYPTS.length&&!h.off);if(c.length)c[(R()*c.length)|0].occ=true;}M.heat=[];M.fav=null;mboxes.forEach(b=>{b.t=0;b.m.visible=false;});traps.forEach(t=>{t.on=false;t.m.visible=false;});wispUsed=false;wispT=0;wisp.visible=false;M.path=null;resetDawn();TH={};lampOut=0;tipI=0;secT=rr(50,80);behind=0;watchT=0;watcher.visible=false;benchMan.visible=true;bedArm.visible=false;bedT=0;nukeT=0;nukeCode=String(1000+Math.floor(R()*9000));stoneN=0;heardEver=false;winT=0;winFace.visible=false;chapelSeen=false;graveSeen={};gArm.visible=false;gArm.userData.t=0;ghost.visible=false;endDrive();
 monDead=false;killWay='';sel='stone';dug=false;safeOpen=false;breakerCd=0;bellCd=0;shotCd=0;splatDone=false;actCur=null;actProg=0;late=false;
 GEN.forEach(g=>setGen(g,false));powerAll(false);graveDirt.visible=true;graveHole.visible=false;graveMound.visible=false;pool.visible=false;lever.rotation.z=-.6;
 for(let i=0;i<BN;i++)bpos[i*3+1]=-10;bgeo.attributes.position.needsUpdate=true;$('blood').innerHTML='';
 crowReset();doorReset();crows.forEach(c=>{c.gone=false;c.fly=0;c.g.visible=true;c.g.position.set(c.x,c.h,c.z);c.g.rotation.set(0,R()*6,0);c.g.userData.w.forEach(q=>{q.visible=false;});});wires.forEach(w=>w.cd=0);
 zombies.forEach(z=>{z.state='off';z.g.visible=false;z.g.rotation.set(0,0,0);});hands.forEach(h=>{h.on=false;h.g.visible=false;});
 fcs.forEach(f=>{if(f.on)scene.remove(f.m);f.on=false;});flares.forEach(f=>{if(f.t>0)scene.remove(f.g);f.t=0;});salts.forEach(q=>{if(q.t>0)scene.remove(q.m);q.t=0;});crumbs.length=0;prints.forEach(m=>m.visible=false);
 while(pickGroup.children.length)pickGroup.remove(pickGroup.children[0]);picks=[];
 while(spots.length<70){const x=rr(-E+3,E-3),z=rr(-E+3,E-8);if(clear(x,z,1.2)&&!blocked(x,z,.6))spots.push([x,z]);}
 const sp=[[P.x+1.4,P.z-3]].concat(spots.slice().sort(()=>R()-.5)),types=['map'].concat(['energy','energy','key','key','key','page','page','page','page','page','page','shovel','fuel','tkey','box','box','trap','trap','plank','plank','boots','flare','salt','oil','oil','battery','cam','holy','nv','journal','journal','journal','pick']);
 types.forEach((t,i)=>{const s=sp[i%sp.length];let x,z,q=0;do{x=s[0]+rr(-.6,.6);z=s[1]+rr(-.6,.6);}while(blocked(x,z,.22)&&q++<10);addPick(t,x,z);});
 stonePicks.forEach(s=>s.visible=true);camera.fov=OPT.fov;camera.updateProjectionMatrix();
 dieClear();$('danger').style.opacity=0;$('prompt').style.display='none';
 if(D.practice){monDead=true;killWay='practice';mon.visible=false;}WG.on=false;WG.cd=rr(150,240);girl.visible=false;applyMods();RNG=Math.random;placeDolls();placeStory();SNK.cd=rr(90,150);if(UG.on){UG.on=false;CAT.on=false;catAmb(false);}UG.ride=null;UG.handDone=false;UG.seen=false;UG.lx=null;UG.car.position.x=UG.carX;if(Q4.moonC===undefined)Q4.moonC=moon.color.getHex();moon.color.setHex(Q4.moonC);if(Q4.ghostW){scene.remove(Q4.ghostW.g);}Object.assign(Q4,{echoCd:rr(70,110),echo:null,stunPrev:0,stunN:0,napCd:rr(60,120),guardCd:30,organDone:false,bloodDone:false,kidsDone:false,phoneDone:false,phoneT:0,gramT:0,gramDone:false,mirrorDone:false,ping:null,ghostW:null,ghostDone:false,turn:0,lx:null,lz:null});P.bike=false;BIKEFP.visible=false;BIKE.x=-80;BIKE.z=-92;BIKE.g.position.set(-80,0,-92);BIKE.g.visible=true;BIKEACT.x=-79.2;BIKEACT.z=-92;M.nap=0;M.rage=0;EYES.forEach(e=>e.material.color.setHex(0xfff2c8));TRN.stop=false;TRN.stopped=false;TRN.willStop=false;SIG.g.userData.lv.rotation.z=.4;P.bless=false;P.blessUsed=false;ALT.forEach(a=>{a.c.visible=false;a.g.material.opacity=0;});DOG.forever=false;FIRES.length=0;FBOMB.on=false;FBOMB.m.visible=false;M.trapWise=0;M.insp=null;LAKEM.visible=false;PROC.forEach(g=>g.visible=false);Object.assign(ST2,{coins:0,witch:false,witchDone:false,proc:null,procDone:false,lakeT:0,lakeDone:false,paDone:0,paT:rr(200,320),carOn:false,faceT:0});SMART.heartMsg=false;SMART.trapMsg=false;CRATES.forEach(c=>{c.open=false;c.g.children[1].rotation.z=0;c.g.children[1].position.y=.45;});WISPS.forEach((w,i)=>{w.on=i===0;w.gone=false;w.g.material.opacity=0;});HRAD.used=false;HRAD.t=0;TOWER.t=0;TOWER.rev=0;boatAt(0);TRN.on=false;TRN.g.visible=false;TRN.lt.intensity=0;TRN.cd=rr(150,240);CSCR.forEach(c=>{c.g.position.set(c.x,0,c.z);});ZCUR=-1;shC={x:1e9,z:1e9};rollWeather();DOLLREV=false;CHALK.forEach(c=>scene.remove(c.g));CHALK.length=0;BLOODD.forEach(b=>scene.remove(b));BLOODD.length=0;M.bleed=0;TOY.on=false;TOY.g.visible=false;BOT.on=false;BOT.m.visible=false;ORG.used=0;ORG.t=0;FRESH.forEach(f=>{f.dug=false;f.m.scale.y=.18;});WEBS.forEach(w=>{w.hit=false;w.m.visible=true;});DOG.on=false;DOG.g.visible=false;DOG.cd=1e12;P.pant=0;resetStory();CAT.on=false;CAT.monIn=false;CAT.followT=0;CAT.burned=false;M.weak=0;CAT.fire.forEach(f=>{f.t=0;f.g.material.opacity=0;});catLoot();HS.used=0;HS.doneG=0;HS.pend=0;HS.ring=0;TUT.on=false;if(TUT.mk)TUT.mk.visible=false;$('winh').textContent='YOU ESCAPED';if(D.tut)tutStart();hud();
}
let LEVT=-99;function monScream(){const n=performance.now()/1000;if(n-LEVT<16||monDead||!smp('levy',1.5,{dest:panner,rate:rr(.78,.88),dur:2.6}))return;LEVT=n;caption('it screams');}
function hear(pos,rad){if(!pos||!isFinite(pos.x)||!isFinite(pos.z)||!isFinite(rad))return false;if(UG.on&&!UG.ride)return false;if(M.calm>0&&pos===P)return false;if(M.state==='creep'&&(M.ck>=1||Math.hypot(pos.x-P.x,pos.z-P.z)<4))return false;if(inCatXZ(pos.x,pos.z)!==CAT.monIn&&rad<900)return false;if(monDead||mode!=='play')return false;if(rad<150){rad*=D.h*nHear()*(M.eatT>0?.55:1)*(WX==='rain'?.82:1)*(OPT.assist?.85:1)*(M.nap>0?.5:1)*(EZ1?.5:1);if(pos===P&&thunCover>0)rad*=.12;}const d=Math.hypot(mon.position.x-pos.x,mon.position.z-pos.z);if(d>rad){if(pos===P&&rad<150){recNoise(P.x,P.z,rad,false,false);NR.r=Math.max(NR.r,Math.min(rad,40));}return false;}
 if(pos===P){M.heat=M.heat||[];let hit=null;for(const q of M.heat)if(Math.hypot(q.x-P.x,q.z-P.z)<7){hit=q;break;}if(hit){hit.w++;hit.x=(hit.x+P.x)/2;hit.z=(hit.z+P.z)/2;}else{M.heat.push({x:P.x,z:P.z,w:1});if(M.heat.length>8)M.heat.sort((a,b)=>b.w-a.w).pop();}}
 const was=M.state;if(pos===P)NR.r=Math.max(NR.r,Math.min(rad,40));if(pos===P){recNoise(P.x,P.z,rad,true,was!=='hunt');if(was!=='hunt')stat('heard',1);}M.hd=pos===P?1:0;M.state='hunt';M.pause=0;M.target.set(pos.x+rr(-1,1)*d*.03+(pos===P&&night>=2?(P.vx||0)*.9:0),0,pos.z+rr(-1,1)*d*.03+(pos===P&&night>=2?(P.vz||0)*.9:0));M.detour=0;heardEver=true;if(was!=='hunt'){M.wind=was==='ambush'&&GH.on?1.5:GH.on?.95:.75;M.eatT=0;if(huntCry())sfx.sniff();M.voice=FE.quiet?3:1.6;sndT=1.6;if(!FE.quiet)later(700,()=>{if(M.state==='hunt'&&mode==='play')monScream();});}return true;}
function softHear(pos,rad){if(!pos||!isFinite(pos.x)||!isFinite(pos.z))return;if(monDead)return;if((M.state==='ambush'||M.state==='stalk')&&Math.hypot(mon.position.x-pos.x,mon.position.z-pos.z)<rad*D.h*.6){hear(pos,999);return;}if(M.state!=='wander')return;if(Math.hypot(mon.position.x-pos.x,mon.position.z-pos.z)<rad*D.h){M.state='search';M.timer=5;M.center.set(pos.x,0,pos.z);M.target.copy(M.center);}}
function drinkEnergy(){if(mode!=='play')return;if(!(inv.energy>0)){msg('You have no energy drinks.',1.6);return;}if(P.boost>3){msg('You are still buzzing from the last one.',1.8);return;}
 inv.energy--;P.boost=30;P.stam=1;P.limp=0;makeNoise(9);try{nz({type:'highpass',f:3000,q:.7,g:.45,dur:.32,a:.002});tone({f:900,f2:300,g:.05,dur:.06});for(let i=0;i<5;i++)nz({type:'lowpass',f:420,q:3,g:.35,dur:.13,at:.45+i*.27});}catch(e){}
 msg('You chug the energy drink. Your heart is pounding — RUN.',3);hud();}
function nearF(){if(monDead||GH.safeIn||M.stun>0||SHF.on||WT.on)return 1;const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);if(d>15)return 1;const k=Math.pow(1-d/15,1.3);return 1-k*(sn(elapsed*(9+k*13),3)>.35-k*.3?.8:.16);}
function makeNoise(rad){noiseLvl=Math.max(noiseLvl,Math.min(1,rad/30));hear(P,rad);}
function pulse(a,dt,ev,fn){a._p=(a._p||0)+dt;if(a._p>=ev){a._p=0;fn();}}
function kill(way){monDead=true;killWay=way;M.state='dead';M.deadT=0;sfx.die();$('danger').style.opacity=0;
 const st=$('state');st.textContent='IT IS DEAD';st.style.color='#888';if(way==='gun'||way==='zap'){bossArm();killCut(way);setTimeout(()=>{if(mode==='play')msg((way==='gun'?'It shrieks, folds, and goes still.':'The water lights up white. It stops moving.')+(inv.pages<6&&!D.practice?'  (Somewhere, a light comes on in Voss’s cottage. You never found all his pages — maybe that is for the best.)':''),6);},5200);}}
// late game: the dead start reaching up
function goLate(){if(late)return;late=true;return;let n=0,tr=0;while(n<hands.length&&tr<600){tr++;const x=rr(-E,E),z=rr(-E,E);if(Math.hypot(x-P.x,z-P.z)<8||!clear(x,z,.8))continue;const h=hands[n++];h.x=x;h.z=z;h.on=true;h.cd=0;h.up=0;h.g.visible=true;h.g.position.set(x,-.9,z);h.g.rotation.y=R()*6;}
 sfx.groan(.5);setTimeout(()=>sfx.groan(.4,pan()),700);setTimeout(()=>sfx.groan(.4,pan()),1500);msg('The ground is moving. Hands. Watch where you step.',5);}
function raiseGuards(){return;[[SH.x+6,SH.z-2],[SH.x+4.5,SH.z-5.5],[SH.x+7.5,SH.z+2.5]].forEach((p,i)=>{const z=zombies[i];z.x=p[0];z.z=p[1];z.state='rise';z.t=0;z.cd=0;z.g.visible=true;z.g.position.set(z.x,-1.9,z.z);z.g.rotation.set(0,R()*6,0);});
 setTimeout(()=>sfx.groan(.6),400);setTimeout(()=>sfx.groan(.5,pan()),1300);}
function grab(src,isZ){if(P.down||P.hidden||P.rise>0||mode!=='play')return;P.down=true;P.need=D.m;P.src=src;P.isZ=isZ;P.gt=0;actProg=0;hurt();sfx.fall();sfx.groan(.8);noiseLvl=1;hear(P,34);
 $('down').style.display='block';$('prompt').style.display='none';}
function struggle(){if(!P.down)return;P.need--;pop('down','pop');shakeT=Math.max(shakeT,.18);buzz(18);nz({f:500,q:1,g:.3,dur:.1});if(P.need<=0){P.down=false;P.rise=.9;$('down').style.display='none';if(P.isZ){P.src.state='stun';P.src.t=4;}else{P.src.cd=18;}msg('You tear free — but your ankle twists. You will limp for a while.',3);P.limp=45;}}

/* ---------- interactions ---------- */
acts.push({x:PH.x,z:PH.z+.9,r:2,hold:0,label:()=>PH.ring>0?'Answer the ringing phone':'A payphone. The receiver is warm.',can:()=>PH.ring>0,done(){answerPhone();}});
acts.push({x:WELL.x+1.15,z:WELL.z,r:1.2,hold:1.2,label:()=>CAT.on?null:'Climb down into the well (rope)',can:()=>true,done(){enterCat();}});
acts.push({get x(){return catC(0,3).x-.9;},get z(){return catC(0,3).z;},r:1.4,hold:1,label:()=>'Climb the ladder back up',can:()=>true,done(){exitCat();}});
acts.push({get x(){return catC(CAT.far[0],CAT.far[1]).x;},get z(){return catC(CAT.far[0],CAT.far[1]).z+1.3;},r:1.6,hold:2,label:()=>CAT.burned?'Its nest — ash':(inv.fire>0||inv.flare>0)?'Burn its nest (uses a firecracker or flare)':'The coffin Elias was buried alive in — clawed open from the inside, lined with rags and rat bones. It sleeps here. (You need fire.)',can:()=>!CAT.burned&&(inv.fire>0||inv.flare>0),done(){burnElias();}});
acts.push({get x(){return girl.position.x;},get z(){return girl.position.z;},r:2.2,hold:0,label:()=>(WG.on&&!WG.scr&&inv.secret&&ANNIE.step===0)?'Give her the letter':null,can:()=>true,done(){annieGive();}});
acts.push({x:TOM.x-.9,z:TOM.z+.5,r:1.5,hold:0,label:()=>TOM.n===0?'Someone is sitting in the corner…':'Whisper to Old Tom',can:()=>true,done(){talkTom();}});
acts.push({x:LBOX.x,z:LBOX.z+.5,r:1.3,hold:0,label:()=>LBOX.open?'Read Voss\u2019s ledger again':inv.pick?'Pick the lock on Voss\u2019s lockbox':'A locked metal box. You would need lockpicks.',can:()=>LBOX.open||inv.pick,done(){if(LBOX.open)openLedger();else openPick();}});
acts.push({x:ORG.x,z:ORG.z+.9,r:1.3,hold:0,label:()=>ORG.used>=night?'The organ — your hands are still shaking':'Play the old organ (VERY loud — it will come)',can:()=>ORG.used<night,done(){ORG.used=night;ORG.t=12;msg('You slam the keys. The whole chapel howls. Everything in Hollow Rest will come to this sound — so get out NOW.',4);award('organ');}});
const HIDES=[];HIDES.push({hx:MAUS.x+3.4,hz:MAUS.z+3.3,ex:MAUS.x+2.2,ez:MAUS.z+2.2,name:'Lie down inside the open sarcophagus'});HIDES.push({hx:CAB.x+1.6,hz:CAB.z+1.4,ex:CAB.x+.6,ez:CAB.z+.6,name:'Crawl under the hermit\u2019s bed'});CRYPTS.forEach(c=>HIDES.push({hx:c[0]-.75,hz:c[1]-.9,ex:c[0]+.45,ez:c[1]-.4,name:'Climb into the stone coffin and hide'}));
HIDES.push({hx:COT.x-2.5,hz:COT.z+2.4,ex:COT.x-2.5,ez:COT.z+1.5,name:'Hide inside the wardrobe'});HIDES.push({hx:SH.x-.5,hz:SH.z-1.85,ex:SH.x-.5,ez:SH.z-.8,name:'Crawl under the workbench and hide'});HIDES.push({hx:CH.x+3.1,hz:CH.z-2.3,ex:CH.x+2,ez:CH.z-2.3,name:'Crouch behind the altar and hide'});
acts.push({x:SCR.x,z:SCR.z,r:2,hold:0,label:()=>inv.c1?null:'Look at the scarecrow\'s back',can:()=>true,done(){inv.c1=true;sfx.paper();msg('Chalked on the sacking, half washed away: “FIELD RADIO — '+nukeCode.slice(0,2)+'__ — VOSS WILL NOT USE IT”',6);setTimeout(save,50);}});
acts.push({x:WELL.x,z:WELL.z,r:2.1,hold:2.5,label:()=>inv.c2?null:'Pull up the well bucket (creaks)',can:()=>true,tick(dt){pulse(this,dt,.8,()=>{sfx.door();noiseLvl=.6;hear(P,18);});},done(){inv.c2=true;sfx.clunk();msg('An army dog tag in the bucket. Scratched into the back: “…__'+nukeCode.slice(2)+'. God forgive me.”',6);setTimeout(save,50);}});
acts.push({x:RADIO.x,z:RADIO.z,r:1.5,hold:0,label:()=>nukeT>0?null:(inv.battery?'Hook up the battery and use the field radio':'An army field radio. Dead — it needs a battery.'),can:()=>inv.battery&&nukeT<=0,done(){openPad();}});
HIDES.push({hx:GRAVE.x,hz:GRAVE.z,ex:GRAVE.x+1.4,ez:GRAVE.z,name:'Lie down in the open grave and hide',grave:1});
GH.wd=[0,1,2,3,4].map(()=>({hx:-999,hz:-999,ex:-999,ez:-999,name:'Hide in the wardrobe',gh:1}));GH.wd.forEach(h=>HIDES.push(h));HIDES.forEach(h=>acts.push({hd:h.gh?h:null,get x(){return h.ex;},get z(){return h.ez;},r:1.5,hold:0,label:()=>(h.grave&&!dug)||(h.gh&&(!GH.on||HS.on||catCell(P.x,P.z)+''!==catCell(h.ex,h.ez)+''))?null:h.off?(h.used>=4?'Broken — you cannot hide here any more':'It is broken. No room to hide'):h.name+(h.used>=2?' (it creaks louder each time)':''),can:()=>!h.off&&(!h.grave||dug),done(){if(h.occ){h.occ=false;if(!jumpFace('occ',()=>grab({cd:0},true)))grab({cd:0},true);msg('Someone is already in there — and it grabs you!',3);return;}
  if((h.used||0)>=1&&!monDead&&!TUT.on&&!D.practice&&jsCd<=0&&R()<.45&&Math.hypot(mon.position.x-h.hx,mon.position.z-h.hz)<40){jsCd=45;jumpFace('reuse',()=>{grab({cd:0},false);msg('You hid here before. It remembered. It was WAITING in there.',4);});return;}P.hidden=h;h.used=(h.used||0)+1;M.fav=h;smp('wclose',.7)||sfx.creak();if(h.used>1)hear(P,(h.used-1)*4);if(h.used>=2)caption('it creaks louder every time');if(h.used>=4){h.off=true;setTimeout(()=>msg('Something splits as you pull it shut. This hiding place will not hold again.',4),600);}h.told=0;P.breath=1;P.x=h.hx;P.z=h.hz;if(h.gh)P.yaw=Math.atan2(-(h.ex-h.hx),-(h.ez-h.hz));$('prompt').style.display='none';msg(h.used>1?'You have hidden here before. If it comes searching, it may remember this place.':'Hidden. It cannot find you by touch — only by sound. E to climb out.',4.5);}}));
GEN.forEach(g=>acts.push({x:g.x,z:g.z,r:2.3,hold:4.5,label:()=>g.on?null:'Crank the generator (loud)',can:()=>true,
 tick(dt){pulse(this,dt,.8,()=>{sfx.crank();noiseLvl=.8;hear(g,26);});},
 done(){setGen(g,true);gens++;hud();setTimeout(save,50);sfx.genStart();hear(g,52);if(gens>=3){powerAll(true);msg('All three running. The gate has power — and so does the wire in the flooded hollow.',5);}else msg('Generator '+gens+' of 3 is running. It heard that. Move.',3.5);}}));
acts.push({x:GRAVE.x,z:GRAVE.z,r:2,hold:8,label:()=>dug?null:(inv.shovel?'Dig up Marrow\'s grave (loud)':'Fresh earth on E. Marrow\'s grave. You would need a shovel.'),can:()=>inv.shovel,
 tick(dt){pulse(this,dt,1,()=>{sfx.dig();noiseLvl=.85;hear(P,27);});},
 done(){dug=true;inv.safeKey=true;inv.secret=true;lore('letter');setTimeout(save,50);readNote('A CHILD’S LETTER','Papa. Mr. Voss says you are gone, but at night I hear you scratching under the chapel. I ring the bell so you know I am still here. I will keep ringing it until you come up. Annie.');graveDirt.visible=false;graveHole.visible=true;graveMound.visible=true;sfx.clunk();raiseGuards();goLate();msg('The coffin is empty — except for a small iron key and a child\'s folded letter (TAB to read). Far off, by the shed, something groans awake.',6);}});
acts.push({x:SAFE.x,z:SAFE.z,r:2,hold:3.5,label:()=>safeOpen?null:(inv.safeKey?'Unlock the safe':'A locked iron safe. No key.'),can:()=>inv.safeKey,
 tick(dt){pulse(this,dt,.9,()=>{sfx.clunk();noiseLvl=.5;hear(P,15);});},
 done(){safeOpen=true;inv.gun=true;inv.ammo=2;sel='gun';hud();setTimeout(save,50);sfx.clunk();msg('Marrow\'s shotgun. Only TWO shells. It takes two, close — do not miss. (2 = shotgun, 1 = stones)',5.5);}});
acts.push({x:BRK.x,z:BRK.z,r:2,hold:0,label:()=>monDead?null:(gens<3?'Breaker box — dead. Needs all 3 generators ('+gens+'/3)':(breakerCd>0?'Breaker recharging…':'Throw the breaker (electrify the hollow)')),can:()=>gens>=3&&breakerCd<=0,
 done(){sfx.zap();flashT=.5;lever.rotation.z=.6;setTimeout(()=>{lever.rotation.z=-.6;},900);const d=Math.hypot(mon.position.x-HOL.x,mon.position.z-HOL.z);
  if(d<HOL.r+.4)kill('zap');else{breakerCd=30;noiseLvl=1;hear(BRK,80);msg('Nothing was in the water. The breaker needs time — and it heard that.',4);}}});
acts.push({x:BELL.x,z:BELL.z,r:2,hold:0,label:()=>bellCd>0?null:'Ring the bell (it WILL come)',can:()=>true,done(){sfx.bell();bellCd=14;noiseLvl=1;hear(BELL,999);if(ANNIE.step===1)annieBell();else msg('The bell rolls across the whole graveyard.',3);}});
acts.push({x:TRUCK.x,z:TRUCK.z,r:3.3,hold:6.5,label:()=>(inv.fuel&&inv.tkey)?'Fuel up and start the truck (VERY loud)':'Old truck. Needs '+[inv.fuel?'':'a fuel can',inv.tkey?'':'its key'].filter(Boolean).join(' and ')+'.',can:()=>inv.fuel&&inv.tkey,
 tick(dt){pulse(this,dt,.7,()=>{sfx.engine();noiseLvl=1;hear(P,999);});},done(){startDrive();}});
acts.push({x:HATCH.x,z:HATCH.z,r:2.2,hold:5,label:()=>keys>=3?'Unlock the tunnel hatch':'Chapel tunnel hatch — three brass locks ('+keys+'/3 keys)',can:()=>keys>=3,
 tick(dt){pulse(this,dt,1,()=>{sfx.cans();noiseLvl=.6;hear(P,20);});},done(){win('tunnel');}});

/* ---------- input ---------- */
const K={};let joy={id:null,x0:0,y0:0,dx:0,dy:0},look={id:null,x:0,y:0},tRun=false,tUse=false;
function toggleSneak(){if(P.down)return;if(!P.sneak&&P.legT>0){tip('Your legs are shaking. You cannot crouch yet.',2);return;}P.sneak=!P.sneak;if(P.sneak){tRun=false;$('bRun').classList.remove('on');}$('bSneak').classList.toggle('on',P.sneak);msg(P.sneak?'Sneaking — silent':'Standing',1.1);}
const mboxes=[];for(let i=0;i<2;i++){const m=makePick('box');m.visible=false;scene.add(m);mboxes.push({m:m,t:0,p:0,x:0,z:0});}
const traps=[];for(let i=0;i<2;i++){const m=makePick('trap');m.visible=false;scene.add(m);traps.push({m:m,on:false,arm:0,x:0,z:0});}
function dropTrap(){if(mode!=='play'||P.down||P.hidden)return;if(inv.trap<=0){msg('No bear trap.',1.2);return;}const t=traps.find(q=>!q.on);if(!t)return;inv.trap--;t.on=true;t.arm=1;t.x=P.x-Math.sin(P.yaw)*.9;t.z=P.z-Math.cos(P.yaw)*.9;t.m.position.set(t.x,0,t.z);t.m.visible=true;sfx.clunk();hud();msg('Trap set. Lure it across.',2.5);}
function updTraps(dt){for(const t of traps){if(!t.on)continue;t.arm-=dt;if(t.arm<=0&&!monDead&&M.stun<=0&&Math.hypot(mon.position.x-t.x,mon.position.z-t.z)<1){t.on=false;t.m.visible=false;M.stun=6;M.trapWise=(M.trapWise||0)+1;sfx.crash();sfx.screech();sndT=2;msg('SNAP. The trap has it — for a few seconds.',3);}}}
const wisp=glow(0,-5,0,0xbfd8ff,.7,.9);wisp.visible=false;let wispT=0,wispUsed=false;const wv={x:0,z:0};
function askDead(){if(mode!=='play'||P.down||P.hidden)return;if(wispUsed){msg('The dead have already answered you tonight.',2);return;}let best=null,bd=1e9;const want={map:1,key:1,fuel:1,tkey:1,page:1,shovel:1};
 for(const k of picks)if(!k.taken&&want[k.type]){const d=Math.hypot(k.x-P.x,k.z-P.z);if(d<bd){bd=d;best=k;}}for(const g of GEN)if(!g.on){const d=Math.hypot(g.x-P.x,g.z-P.z);if(d<bd){bd=d;best=g;}}
 if(!best){msg('Nothing answers.',2);return;}wispUsed=true;const d=bd||1;wv.x=(best.x-P.x)/d*5;wv.z=(best.z-P.z)/d*5;wisp.position.set(P.x+wv.x*.3,1.2,P.z+wv.z*.3);wisp.visible=true;wispT=Math.min(9,d/5+1);sfx.whisper();msg('A pale light drifts toward something you need. Follow it. (Once per night.)',4.5);}
function addPick(t,x,z){const o=makePick(t);o.position.x=x;o.position.z=z;pickGroup.add(o);const k={type:t,o:o,x:x,z:z,r:1.9,hold:0,taken:false,label(){return this.taken?null:'Pick up '+NAMES[t];},can:()=>true,done(){take(this);}};picks.push(k);return k;}
function save(){if(mode!=='play'||D.practice||GH.on)return;try{localStorage.setItem('crawler_save',JSON.stringify({d:DIFF.indexOf(D),inv:inv,keys:keys,stones:stones,night:night,el:elapsed,dug:dug,safe:safeOpen,gens:GEN.map(g=>g.on),md:monDead,kw:killWay,late:late,picks:picks.filter(k=>!k.taken).map(k=>[k.type,k.x,k.z])}));}catch(e){}}
function cont(){let v=null;try{v=JSON.parse(localStorage.getItem('crawler_save'));}catch(e){}if(!v){begin();return;}D=DIFF[v.d]||DIFF[1];NOINTRO=true;begin();Object.assign(inv,v.inv);keys=v.keys;stones=v.stones;night=v.night;elapsed=v.el;dug=v.dug;safeOpen=v.safe;
 GEN.forEach((g,i)=>setGen(g,!!v.gens[i]));gens=v.gens.filter(Boolean).length;if(gens>=3)powerAll(true);if(dug){graveDirt.visible=false;graveHole.visible=true;graveMound.visible=true;}
 while(pickGroup.children.length)pickGroup.remove(pickGroup.children[0]);picks=[];v.picks.forEach(p=>addPick(p[0],p[1],p[2]));if(v.late)goLate();if(dug&&!safeOpen)raiseGuards();if(v.md){monDead=true;killWay=v.kw;mon.visible=false;}
 if(inv.gun)sel='gun';hud();msg('Night '+night+' of '+maxN()+'. You pick up where you left off.',5);applyNight(false);}
const fcs=[],flares=[],salts=[],crumbs=[],prints=[];let printI=0;
for(let i=0;i<30;i++){const m=new T.Mesh(new T.PlaneGeometry(.13,.3),new T.MeshBasicMaterial({color:0x140e08,transparent:true,opacity:.7,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);prints.push(m);}
function throwFire(){return;FP.thr=.45;if(mode!=='play'||P.down||P.hidden)return;if(inv.fire<=0){msg('No firecrackers.',1.2);return;}inv.fire--;hud();const m=makePick('fire');scene.add(m);const d=new T.Vector3();camera.getWorldDirection(d);m.position.copy(camera.position).addScaledVector(d,.5);const v=d.multiplyScalar(16);v.y+=4;
 const gl=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xffa040,transparent:true,depthWrite:false}));gl.scale.set(.4,.4,1);m.add(gl);fcs.push({m:m,v:v,on:true,t:0,n:0,gl:gl});sfx.whoosh();}
function fireFlare(){if(mode!=='play'||P.down||P.hidden)return;if(inv.flare<=0){msg('No flare.',1.2);return;}inv.flare--;hud();sfx.shot();noiseLvl=1;hear(P,30);const d=new T.Vector3();camera.getWorldDirection(d);
 const g=new T.Group();g.position.copy(camera.position).addScaledVector(d,.6);const sp=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xff3020,transparent:true,depthWrite:false,fog:false}));sp.scale.set(1.4,1.4,1);g.add(sp);const L=new T.PointLight(0xff3a20,2.6,22,1.4);g.add(L);scene.add(g);
 const v=d.multiplyScalar(26);v.y+=7;flares.push({g:g,v:v,L:L,sp:sp,t:28,land:false,ht:0});msg('The flare arcs over the graves and lights everything red.',3);}
function pourSalt(){if(mode!=='play'||P.down||P.hidden)return;if(inv.salt<=0){msg('No salt.',1.2);return;}inv.salt--;hud();const r=new T.Mesh(new T.RingGeometry(2.3,2.5,40),new T.MeshBasicMaterial({color:0xd8d4c8,transparent:true,opacity:.75,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.set(P.x,.04,P.z);scene.add(r);salts.push({m:r,x:P.x,z:P.z,t:50});sfx.paper();msg('You pour a ring of salt around yourself. The dead will not step over it.',4);}
function inSalt(x,z,pad){for(const q of salts)if(Math.hypot(x-q.x,z-q.z)<2.4+(pad||0))return q;return null;}
function updItems(dt){
 for(const f of fcs){if(!f.on)continue;if(f.n===0){f.v.y-=20*dt;f.m.position.addScaledVector(f.v,dt);if(f.m.position.y<=.03){f.m.position.y=.03;f.n=1;f.t=0;}}else{f.t+=dt;if(f.t>.24){f.t=0;f.n++;sfx.bang();hear(f.m.position,62);sndT=0;f.gl.scale.setScalar(rr(1.5,3.2));f.gl.material.opacity=1;}else f.gl.material.opacity*=.85;if(f.n>12){f.on=false;scene.remove(f.m);}}}
 for(const f of flares){if(f.t<=0)continue;if(!f.land){f.v.y-=12*dt;f.g.position.addScaledVector(f.v,dt);if(f.g.position.y<=.15){f.g.position.y=.15;f.land=true;}}else{f.t-=dt;f.ht-=dt;if(f.ht<=0){f.ht=3;hear(f.g.position,85);}f.L.intensity=2.2+R()*.8;f.sp.scale.setScalar(1.2+R()*.4);if(f.t<=0)scene.remove(f.g);}}
 for(const q of salts){if(q.t<=0)continue;q.t-=dt;if(q.t<6)q.m.material.opacity=q.t/8;if(q.t<=0)scene.remove(q.m);}}
function addPrint(){const m=prints[printI++%prints.length],side=(printI%2?1:-1)*.13;m.position.set(P.x+Math.cos(P.yaw)*side,.03,P.z-Math.sin(P.yaw)*side);m.rotation.z=P.yaw;m.visible=true;m.material.opacity=.7;}
const MBN=[659,622,523,494,440,415,392,523];
function dropBox(){if(mode!=='play'||P.down||P.hidden)return;if(inv.box<=0){msg('No music box.',1.2);return;}const b=mboxes.find(q=>q.t<=0);if(!b)return;inv.box--;b.t=16;b.p=1;b.x=P.x-Math.sin(P.yaw)*.7;b.z=P.z-Math.cos(P.yaw)*.7;b.m.position.set(b.x,0,b.z);b.m.visible=true;hud();msg('The music box starts to sing. Get away from it.',3);}
function updBoxes(dt){for(const b of mboxes){if(b.t<=0)continue;if(!monDead&&Math.hypot(mon.position.x-b.x,mon.position.z-b.z)<1.5){b.t=0;b.m.visible=false;try{sfx.crash();}catch(e){}caption('something smashed');if(Math.hypot(P.x-b.x,P.z-b.z)<30)msg('It found the music box — and smashed it to pieces.',3);M.state='search';M.timer=6;M.center.set(b.x,0,b.z);continue;}b.t-=dt;b.p+=dt;if(b.p>.55){b.p=0;const d=Math.hypot(P.x-b.x,P.z-b.z),f=MBN[(R()*MBN.length)|0]*rr(.98,1.02),g=Math.max(.01,.16*(1-d/40));tone({f:f,g:g,dur:1.3,a:.004,dest:wet});tone({type:'triangle',f:f*2.01,g:g*.3,dur:.6,dest:wet});hear(b,42);}if(b.t<=0)b.m.visible=false;}}
function openPad(){mode='pad';padStr='';try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}$('padd').textContent='_ _ _ _';$('pad').style.display='flex';sfx.stat();}
function closePad(){$('pad').style.display='none';if(mode==='pad'){mode='play';lockPointer();}}
function padKey(k){if(mode!=='pad')return;if(k==='C'){padStr='';}else if(k==='<'){padStr=padStr.slice(0,-1);}else if(k==='OK'){
  if(padStr===nukeCode){closePad();nukeT=90;sirT=0;sfx.stat();hear(RADIO,999);msg('Static. Then a flat voice: “Authentication accepted. Strike inbound on these coordinates. Ninety seconds.” GET INSIDE A STONE CRYPT.',8);return;}
  padStr='';sfx.stat();hear(RADIO,32);noiseLvl=1;$('padd').textContent='WRONG';setTimeout(()=>{if(mode==='pad')$('padd').textContent='_ _ _ _';},700);return;}
 else if(padStr.length<4)padStr+=k;$('padd').textContent=(padStr+'____').slice(0,4).split('').join(' ');sfx.clack();}
function inCrypt(){return CRYPTS.some(c=>Math.abs(P.x-c[0])<2&&Math.abs(P.z-c[1])<2.5);}
function nukeTick(dt){if(nukeT<=0)return;nukeT-=dt;sirT-=dt;if(sirT<=0){sirT=2.6;sfx.siren();}if(nukeT<=0){nukeT=0;if(inCrypt()||P.hidden){monDead=true;killWay='nuke';win('nuke');}else nukeDeath();}}
function nukeDeath(){mode='dead';P.hidden=null;try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}const f=$('flash');f.style.transition='none';f.style.background='#fff';f.style.opacity=1;sfx.nuke();
 setTimeout(()=>{f.style.transition='opacity 2s';f.style.opacity=0;setTimeout(()=>{f.style.background='';f.style.transition='';},2100);wake=night<maxN();$('deadh').textContent='VAPORIZED';$('retry').textContent=wake?'WAKE UP':'START OVER';$('deadsub').textContent='You were above ground when it hit.'+(wake?' Somehow, you wake at the gate. The radio still works.':'');$('dead').style.display='flex';},900);}
function toggleInv(){if(mode==='play'){mode='inv';try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}renderInv();$('inv').style.display='flex';for(const k in K)K[k]=false;}else if(mode==='inv'){mode='play';$('inv').style.display='none';lockPointer();dirDid('bag');}}
function useHand(){if(mode!=='play'||P.down)return;if(sel==='gun'&&inv.gun)fire();else throwStone();}
addEventListener('keydown',e=>{if(mode==='pick'){e.preventDefault();if(e.code==='KeyE'||e.code==='Space'||e.code==='Enter')pickTry();else if(e.code==='Escape')closePick();return;}if(mode==='pad'){e.preventDefault();if(/^Digit\d$|^Numpad\d$/.test(e.code))padKey(e.code.slice(-1));else if(e.code==='Backspace')padKey('<');else if(e.code==='Enter'||e.code==='NumpadEnter')padKey('OK');else if(e.code==='Escape')closePad();return;}
 if(mode==='cut'){if(e.code==='Space'||e.code==='Escape'||e.code==='Enter'){e.preventDefault();skipCut();}return;}
 if(e.code==='Tab'||e.code==='KeyI'){e.preventDefault();if(!e.repeat)toggleInv();return;}
 K[e.code]=true;if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();if(mode!=='play'||e.repeat)return;
 if(e.code==='Space')struggle();if(e.code==='KeyC')toggleSneak();if(e.code==='KeyT'||e.code==='KeyQ')useHand();
 if(e.code==='KeyE')eTap=true;if(e.code==='Digit3')dropBox();if(e.code==='Digit4')dropTrap();if(e.code==='Digit5')drinkEnergy();if(e.code==='Digit6')fireFlare();if(e.code==='Digit7')pourSalt();if(e.code==='Digit8'&&!DBG)snap();if(e.code==='KeyG'&&!DBG)throwBottle();if(e.code==='KeyY'&&!DBG)dropToy();if(e.code==='KeyB'&&!DBG)useBandage();if(e.code==='KeyK'&&!DBG)chalkMark();if(e.code==='KeyX'&&!DBG)throwBomb();if(e.code==='Space'&&UG.ride&&!e.repeat)UG.pump++;if(e.code==='KeyR'&&!DBG)quickTurn();if(e.code==='KeyO'&&!DBG)askRadio();if(e.code==='Digit9'&&!DBG)splashHoly();if(e.code==='Digit0'&&!DBG)toggleNV();if(e.code==='KeyP')document.body.classList.toggle('nohud');if(e.code==='KeyH')askDead();
 if(e.code==='Digit1'){sel='stone';hud();}if(e.code==='Digit2'&&inv.gun){sel='gun';hud();}});
window.__PZT=0;addEventListener('keyup',e=>{K[e.code]=false;if(e.code==='Escape'){if(mode==='play'){mode='pause';window.__PZT=performance.now();$('pause').style.display='flex';try{if(document.pointerLockElement)document.exitPointerLock();}catch(err){}}else if(mode==='pause'&&performance.now()-window.__PZT>450){$('pause').style.display='none';mode='play';try{initAudio();}catch(err){}try{lockPointer();}catch(err){}}}});
addEventListener('blur',()=>{for(const k in K)K[k]=false;mx=my=.5;});
document.addEventListener('mouseleave',()=>{mx=my=.5;});
canvas.addEventListener('mousedown',e=>{if(mode==='play'&&e.button===0&&!isTouch){if(document.pointerLockElement!==canvas)lockPointer();useHand();}});
addEventListener('mousemove',e=>{if(mode!=='play'||!(e.movementX||e.movementY))return;mx=e.clientX/innerWidth;my=e.clientY/innerHeight;if(Math.abs(e.movementX||0)>150||Math.abs(e.movementY||0)>150)return;
 const locked=document.pointerLockElement===canvas;if(!locked&&(isTouch||e.pointerType==='touch'))return;const k=.0023*SENS*(locked?1:1.15);P.yaw-=(e.movementX||0)*k;P.pitch-=(e.movementY||0)*k*(OPT.invY?-1:1);P.pitch=Math.max(-1.45,Math.min(1.45,P.pitch));});
document.addEventListener('mouseleave',()=>{mx=.5;my=.5;});addEventListener('blur',()=>{mx=.5;my=.5;});
document.addEventListener('pointerlockerror',()=>{if(!TH.lockF&&mode==='play'){TH.lockF=1;msg('Your browser will not let the game capture the mouse here. Move the cursor away from the middle to turn — back to the middle to stop.',7);}});
function lockPointer(){if(isTouch)return;try{const r=canvas.requestPointerLock();if(r&&r.catch)r.catch(()=>{});}catch(e){}}
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement===canvas){mx=.5;my=.5;if(!everLocked&&mode==='play')msg('Mouse captured — move it to look around. Esc frees it.',3.5);}if(document.pointerLockElement===canvas){everLocked=true;window.__LKH=1;}else if(mode!=='play')window.__LKH=0;else if(window.__LKH){window.__LKH=0;mode='pause';window.__PZT=performance.now();$('pause').style.display='flex';}});
// ---- a rock (or a bottle) to the head stuns it. Each hit in a row works a little less ----
const RK={a:new T.Vector3(),n:0};
function monHit(pp,v,dt,how){if(monDead||mode!=='play'||!(M.stun<=.2||!M.stun))return false;const sh=SHF.on,o=sh?pl.position:mon.position;if(!sh&&!mon.visible)return false;const top=WT.on===2?2.4:sh?1.95:.95+Math.min(1.6,(M.tall||0)),sp=v.length()*dt,k=Math.max(1,Math.ceil(sp/.3));let hit=false;
 for(let i=0;i<=k&&!hit;i++){const q=-i/k*dt,x=pp.x+v.x*q,y=pp.y+v.y*q,z=pp.z+v.z*q;hit=y<top+.15&&Math.hypot(x-o.x,z-o.z)<(sh?.55:.85);}if(!hit)return false;
 if(sh){shiftDrop(false);caption('its face splits open');}if(WT.on){WT.on=0;M.calm=0;M.pause=0;M.tall=.34;}M.stN=(M.stN||0)+1;M.stR=45;M.stun=Math.max(1.5,(how==='bottle'?5.5:4.2)-(M.stN-1)*.9);M.hd=0;M.hx=P.x;M.hz=P.z;M.path=null;M.wind=0;M.lunge=0;M.insp=null;M.eatT=0;RK.n++;
 HSTOP=.07;pop('hitm','go');shakeT=Math.max(shakeT,.3);bleed(pp.x,Math.max(.4,pp.y),pp.z,16,1.8);smp('thud',1,{fix:1,rate:1.3});smp('snap',.7,{fix:1,rate:.8,dur:.12});try{sfx.screech();}catch(e){}buzz(60);caption('it shrieks, stunned');
 tip(RK.n===1?'You stunned it! Get away, quietly. It will search where you were standing.':M.stN>2?'It is getting used to that.':'STUNNED! Move!',RK.n===1?4:1.8);return true;}
// a throw near the monster is nudged onto it, so it works with a thumb too
function rockAim(d){const sh=SHF.on,o=sh?pl.position:mon.position;if(monDead||(!sh&&!mon.visible))return false;RK.a.set(o.x,(sh?1.3:.55+Math.min(1.1,(M.tall||0)*.7)),o.z).sub(camera.position);const L=RK.a.length();if(L>13||L<.4||!clearLine(P.x,P.z,o.x,o.z))return false;const f=RK.a.clone().multiplyScalar(1/L),a=Math.hypot(d.x,d.z)||1,b=Math.hypot(f.x,f.z)||1;if((d.x*f.x+d.z*f.z)/(a*b)<.95)return false;const t=L/19;d.copy(RK.a).multiplyScalar(1/t);d.y+=10*t;return true;}
function rockSkin(){if(RK.sk)return;const a=hmGeo('rock');if(a){RK.sk=1;proj.mesh.geometry=a[0][0];proj.mesh.material=a[0][1];proj.mesh.castShadow=true;}if(hmGeo('bottle')){scene.remove(BOT.m);const v=BOT.m.visible;BOT.m=hmNew('bottle');BOT.m.visible=v;scene.add(BOT.m);}}
function rockMesh(){rockSkin();const m=new T.Mesh(proj.mesh.geometry,proj.mesh.material),g=new T.Group();m.position.y=.062;m.rotation.y=Math.random()*6;m.scale.setScalar(1.15);g.add(m);return g;}
function addRock(x,z){const o=rockMesh();o.position.set(x,0,z);pickGroup.add(o);const k={type:'stone',o,x,z,r:1.7,hold:0,taken:false,label(){return this.taken?null:'Pick up the rock';},can:()=>true,done(){this.taken=true;pickGroup.remove(o);stones++;hud();try{sfx.clack();}catch(e){}}};picks.push(k);return k;}
function rockLand(pp){if(!GH.on||HS.on)return;const x=pp.x,z=pp.z;if(x<GH.x0||z<GH.z0||x>GH.x0+GH.n*GH.cs||z>GH.z0+GH.n*GH.cs)return;const L=picks.filter(k=>k.type==='stone'&&!k.taken);if(L.length>16){L[0].taken=true;pickGroup.remove(L[0].o);}picks=picks.filter(k=>!(k.type==='stone'&&k.taken));addRock(x,z);proj.mesh.visible=false;}
function throwStone(){if(proj.on&&!proj.roll)return;if(stones<=0){tip(GH.on?'No rocks. Pick up the ones lying on the floor.':'No stones left — look under the dead trees',2);return;}stones--;FP.thr=.45;hud();
 const d=new T.Vector3();camera.getWorldDirection(d);proj.mesh.position.copy(camera.position).addScaledVector(d,.5);if(rockAim(d))proj.v.copy(d);else{proj.v.copy(d).multiplyScalar(17);proj.v.y+=3.5;}proj.hit=false;proj.on=true;proj.b=0;proj.roll=false;proj.mesh.visible=true;smp('throw',.8)||sfx.whoosh();}
const tmp=new T.Vector3(),hp=new T.Vector3();
function cone(x,y,z,range,base,spread){const cx=x-camera.position.x,cy=y-camera.position.y,cz=z-camera.position.z,t=cx*tmp.x+cy*tmp.y+cz*tmp.z;return t>0&&t<range&&Math.hypot(cx-tmp.x*t,cy-tmp.y*t,cz-tmp.z*t)<base+t*spread;}
function fire(){if(shotCd>0){if(shotCd<.3)FP.q=1;return;}if(inv.ammo<=0){msg('Empty.',1.2);sfx.clunk();shotCd=.4;return;}inv.ammo--;shotCd=1.3;muzzleT=.1;kick=1;FP.pumped=0;sfx.shot();shakeT=Math.max(shakeT,.45);pop('muz','go');buzz(70);{const d=new T.Vector3();camera.getWorldDirection(d);puff(camera.position.x+d.x*.9,camera.position.y+d.y*.9-.12,camera.position.z+d.z*.9,16,2.2,1);}noiseLvl=1;hud();P.pitch=Math.min(1.45,P.pitch+.12);
 camera.getWorldDirection(tmp);let hitZ=0;
 zombies.forEach(z=>{if((z.state==='chase'||z.state==='idle'||z.state==='stun'||z.state==='rise')&&cone(z.x,1.1,z.z,15,.5,.1)){z.state='dead';z.t=0;hitZ++;HSTOP=.06;pop('hitm','go');bleed(z.x,1.3,z.z,14,1.8);}});
 const hit=!monDead&&cone(mon.position.x,.6,mon.position.z,17,.6,.09);
 if(hit){M.hp--;HSTOP=.1;pop('hitm','go');shakeT=.8;bleed(mon.position.x,.7,mon.position.z,26,2.4);if(M.hp<=0)kill('gun');else{M.stun=2.2;sfx.screech();M.state='hunt';M.target.set(P.x,0,P.z);msg('You hit it. It is still moving.',2.5);}}
 else if(!monDead){hear(P,999);msg(hitZ?'One of the dead drops. The crawler heard the shot.':(inv.ammo>0?'Missed. Now it knows exactly where you are.':'Missed. That was the last shell.'),3);}}
{addEventListener('touchstart',()=>{if(!isTouch){isTouch=true;$('touch').style.display='block';hud();}},{passive:true});
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&isTouch&&Math.abs(e.movementX||0)+Math.abs(e.movementY||0)>2){isTouch=false;$('touch').style.display='none';hud();}},{passive:true});
 canvas.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches){if(t.clientX<innerWidth*.45&&joy.id===null){joy.id=t.identifier;joy.x0=t.clientX;joy.y0=t.clientY;joy.dx=joy.dy=0;const j=$('joy');j.style.display='block';j.style.left=(t.clientX-55)+'px';j.style.top=(t.clientY-55)+'px';}
  else if(look.id===null){look.id=t.identifier;look.x=t.clientX;look.y=t.clientY;}}},{passive:false});
 canvas.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(t.identifier===joy.id){joy.dx=Math.max(-1,Math.min(1,(t.clientX-joy.x0)/50));joy.dy=Math.max(-1,Math.min(1,(t.clientY-joy.y0)/50));$('joy').firstChild.style.transform='translate('+joy.dx*35+'px,'+joy.dy*35+'px)';}
  else if(t.identifier===look.id){P.yaw-=(t.clientX-look.x)*.0056*SENS;P.pitch-=(t.clientY-look.y)*.0046*SENS*(OPT.invY?-1:1);P.pitch=Math.max(-1.45,Math.min(1.45,P.pitch));look.x=t.clientX;look.y=t.clientY;}}},{passive:false});
 const end=e=>{for(const t of e.changedTouches){if(t.identifier===joy.id){joy.id=null;joy.dx=joy.dy=0;$('joy').style.display='none';}if(t.identifier===look.id)look.id=null;}};
 canvas.addEventListener('touchend',end);canvas.addEventListener('touchcancel',end);
 const tb=(id,fn)=>$(id).addEventListener('touchstart',e=>{e.preventDefault();fn();},{passive:false});
 tb('bThrow',useHand);tb('bSneak',toggleSneak);tb('bBag',toggleInv);
 tb('bRun',()=>{tRun=!tRun;if(tRun&&P.sneak)toggleSneak();$('bRun').classList.toggle('on',tRun);});
 tb('bBox',dropBox);
{const tc=$('touch');const mkb=(id,txt,css)=>{const d=document.createElement('div');d.className='tb';d.id=id;d.textContent=txt;d.style.cssText=css;tc.appendChild(d);return d;};
 const bb=mkb('bBreath','BREATH','');bb.addEventListener('touchstart',e=>{e.preventDefault();tBreath=true;},{passive:false});bb.addEventListener('touchend',()=>{tBreath=false;});bb.addEventListener('touchcancel',()=>{tBreath=false;});
 const bp=mkb('bPause','II','');tb('bPause',()=>{if(mode==='play'){mode='pause';$('pause').style.display='flex';}});
 const strip=document.createElement('div');strip.id='istrip';strip.style.cssText='';tc.appendChild(strip);
 const IT=[['energy','DRINK',()=>inv.energy>0,()=>drinkEnergy()],['trap','TRAP',()=>inv.trap>0,()=>dropTrap()],['fire','FIRE',()=>inv.fire>0,()=>throwFire()],['flare','FLARE',()=>inv.flare>0,()=>fireFlare()],['salt','SALT',()=>inv.salt>0,()=>pourSalt()],['cam','PHOTO',()=>inv.cam>0,()=>snap()],['bottle','BOTTLE',()=>inv.bottle>0,()=>throwBottle()],['dead','ASK',()=>!wispUsed&&!GH.on,()=>askDead()],['turn','TURN',()=>!GH.on,()=>quickTurn()],['holy','HOLY',()=>inv.holy>0,()=>splashHoly()],['nv','NIGHT',()=>inv.nv,()=>toggleNV()]];
 IT.forEach(q=>{const d=document.createElement('div');d.className='tb';d.textContent=q[1];d.style.cssText='position:relative;width:52px;height:52px;font-size:9px;display:none';d.addEventListener('touchstart',e=>{e.preventDefault();try{q[3]();}catch(er){}},{passive:false});strip.appendChild(d);q.push(d);});
 window.__istrip=()=>{IT.forEach(q=>{q[4].style.display=q[2]()?'flex':'none';});};}tb('bSwap',()=>{if(inv.gun){sel=sel==='gun'?'stone':'gun';hud();}});
 tb('bUse',()=>{if(P.down)struggle();else tUse=true;});['touchend','touchcancel'].forEach(q=>$('bUse').addEventListener(q,()=>{tUse=false;}));tb('bLight',()=>{tRaise=!tRaise;$('bLight').classList.toggle('on',tRaise);if(tRaise&&tRun){tRun=false;$('bRun').classList.remove('on');}});
 document.querySelectorAll('#touch .tb').forEach(b=>{b.addEventListener('touchstart',()=>{b.classList.add('hit');buzz(8);},{passive:true});['touchend','touchcancel'].forEach(q=>b.addEventListener(q,()=>b.classList.remove('hit')));});
}
document.querySelectorAll('.gfx').forEach(b=>b.addEventListener('click',()=>{setGfx(+b.getAttribute('data-g'));}));
let frozen=false,dbgUsed=false;addEventListener('keydown',e=>{if(!DBG||mode!=='play')return;dbgUsed=true;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 if(e.code==='KeyM'){frozen=true;mon.position.set(P.x+fx*2.6,0,P.z+fz*2.6);mon.rotation.y=Math.atan2(P.x-mon.position.x,P.z-mon.position.z);}
 if(e.code==='KeyN'){frozen=false;M.state='hunt';M.target.set(P.x+fx*60,0,P.z+fz*60);mon.position.set(P.x+fx*9-fz*3,0,P.z+fz*9+fx*3);}
 if(e.code==='KeyL')hemi.intensity=hemi.intensity>1?.27:2.6;
 if(e.code==='Home'){window.__slow=window.__slow===.12?1:.12;}
 if(e.code==='End'){e.preventDefault&&e.preventDefault();if(mode==='play')startPD();}
 if(e.code==='F8'){e.preventDefault&&e.preventDefault();jsCd=0;jumpFace('test');}
 if(e.code==='F9'){e.preventDefault&&e.preventDefault();ripDeath();}
 if(e.code==='F10'){e.preventDefault&&e.preventDefault();P.x=PLAT.x-4;P.z=RAILZ+7;P.yaw=0;P.pitch=0;TRN.stop=true;TRN.cd=0;frozen=true;mon.visible=false;}
 if(e.code==='F7'){e.preventDefault&&e.preventDefault();dug=true;graveHole.visible=true;trueEnding();}
 if(e.code==='KeyZ'){goLate();raiseGuards();zombies.forEach((z,i)=>{z.x=P.x+fx*4+(i-1)*1.2;z.z=P.z+fz*4;z.g.position.set(z.x,-1.9,z.z);});}
 if(e.code==='KeyH'){goLate();const h=hands[0];h.x=P.x+fx*1.6;h.z=P.z+fz*1.6;h.g.position.set(h.x,0,h.z);}
 if(e.code==='KeyG'){Object.assign(inv,{map:true,shovel:true,safeKey:true,gun:true,ammo:9,fuel:true,tkey:true,pages:6});keys=3;sel='gun';hud();}
 if(e.code==='KeyB'){P.x=CH.x-5.8;P.z=CH.z;P.yaw=-Math.PI/2;}if(e.code==='Equal'){FIRSTRUN=true;win('gate');}if(e.code==='F2'){e.preventDefault();inv.vkey=true;enterUG();}if(e.code==='F1'){e.preventDefault();window.__SHOW=null;M.calm=0;mon.position.set(P.x+Math.sin(P.yaw)*25,0,P.z+Math.cos(P.yaw)*25);M.state='wander';SNK.cd=0;startSneak();}if(e.code==='F3'){e.preventDefault();M.tall=TALLT;M.rearT=TALLT;}if(e.code==='F4'||e.code==='F6'){e.preventDefault();frozen=false;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);window.__SHOW={a:{x:P.x+fx*6-rx*7,z:P.z+fz*6-rz*7},b:{x:P.x+fx*6+rx*7,z:P.z+fz*6+rz*7},hunt:e.code==='F6',to:1};mon.position.set(window.__SHOW.a.x,0,window.__SHOW.a.z);M.calm=999;}if(e.code==='BracketLeft'){CREEP.cd=0;M.stun=0;mon.visible=true;mon.position.set(P.x+Math.sin(P.yaw)*14,0,P.z+Math.cos(P.yaw)*14);startCreep();}if(e.code==='BracketRight'){jsCd=0;jumpFace('test');}if(e.code==='KeyZ'){const L=[[LK.x-LK.r-5,LK.z,-Math.PI/2],[-90,10,Math.PI/2],[CORNA.x0+10,CORNA.z0+8,-2.4],[-86,-88,0],[MAUS.x-14,MAUS.z,-Math.PI/2],[TOWR.x,TOWR.z+5,0],[0,RAILZ+3,Math.PI/2]];window.__tz=((window.__tz||0)+1)%L.length;const q=L[window.__tz];P.x=q[0];P.z=q[1];P.yaw=q[2];P.pitch=0;}if(e.code==='KeyV')startDrive();if(e.code==='KeyU')faceFlash();if(e.code==='KeyY')behindYou();if(e.code==='KeyO'){P.x=SH.x+4;P.z=SH.z;P.yaw=Math.PI/2;}
 if(e.code==='BracketRight'){P.x=TRUCK.x-6;P.z=TRUCK.z+3;P.yaw=-1.1;}
 if(e.code==='KeyC'&&DBG){P.x=COT.x+5.2;P.z=COT.z;P.yaw=Math.PI/2;P.sneak=false;}
 if(e.code==='Digit7'){heardEver=true;M.center.set(P.x+3,0,P.z+3);M.heat=[{x:P.x,z:P.z,w:3}];afterSearch();}if(e.code==='Digit6'){heardEver=true;M.center.set(P.x+3,0,P.z+3);M.state='stalk';M.sk=0;M.trav=0;M.timer=1;M.target.copy(mon.position);}if(e.code==='KeyX'||e.code==='Period'){inv.pages=6;dug=true;graveHole.visible=true;graveDirt.visible=false;monDead=true;killWay='gun';mon.visible=false;M.state='dead';bossStart();if(e.code==='KeyX'){voss.position.set(GRAVE.x-9,0,GRAVE.z+.3);P.x=GRAVE.x+3.5;P.z=GRAVE.z+.3;P.yaw=Math.PI/2;P.pitch=-.05;VB.cd=3;}else{const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);voss.position.set(P.x+fx*2.6,0,P.z+fz*2.6);voss.rotation.y=Math.atan2(P.x-voss.position.x,P.z-voss.position.z);VB.cd=4;VB.stun=2.5;}}if(e.code==='Comma'){inv.cam=3;CAMT=0;snap();PH.cd=0;PH.ring=0;P.x=PH.x;P.z=PH.z+1.5;}if(e.code==='Slash'){answerPhone();}if(e.code==='Semicolon'){MOD.winter=!MOD.winter;MOD.blood=!MOD.blood;applyMods();WG.cd=0;WG.on=false;elapsed=Math.max(elapsed,300);}if(e.code==='Quote'&&WG.on){P.yaw=Math.atan2(-(girl.position.x-P.x),-(girl.position.z-P.z));P.pitch=0;}if(e.code==='BracketLeft'){D=DIFF[4];begin();}if(e.code==='Equal'&&TUT.on)tutNext();if(e.code==='Backslash'){if(CAT.on)exitCat();else{P.x=WELL.x+1.2;P.z=WELL.z;enterCat();}}if(e.code==='Semicolon'&&e.shiftKey){inv.secret=true;WG.on=true;WG.scr=false;WG.t=3;girl.visible=true;annieGive();setTimeout(annieBell,10);talkTom();talkTom();talkTom();talkTom();openPick();PICK.pos=PICK.zone;pickTry();PICK.pos=PICK.zone;pickTry();PICK.pos=PICK.zone;pickTry();}if(e.code==='Digit9')win('gate');if(e.code==='Digit0')win('tunnel');if(e.code==='Digit8'){inv.battery=true;nukeT=3;P.x=CRYPTS[0][0];P.z=CRYPTS[0][1];}if(e.code==='Minus')win('dawn');
 if(e.code==='KeyK')caught();if(e.code==='KeyJ'&&!monDead)kill('gun');});
document.querySelectorAll('.dif:not(.gfx):not(.rdb)').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.dif:not(.gfx):not(.rdb)').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');D=DIFF[+b.getAttribute('data-d')]||DIFF[1];}));
function respawn(){mx=my=.5;P.legs=1;P.legT=0;if(GH.on){P.x=GH.rooms[0].x;P.z=GH.rooms[0].z;}respawn1();if(GH.on){ghWake();ghWakeUp();}}
function respawn1(){dirReset();lantern.visible=true;if(UG.on){UG.on=false;UG.ride=null;CAT.on=false;catAmb(false);}const md=monDead,mp0=mon.position.clone(),mr0=mon.rotation.y;if(VB.on||VB.pend>0){VB.on=false;voss.visible=false;VB.pend=6;VB.hits=0;VB.st='walk';VB.stun=0;}wake=false;night++;initAudio();endDrive();Object.assign(P,{x:0,z:C-7,yaw:0,pitch:0,roll:0,sneak:false,stam:1,h:1.6,down:false,rise:0,hidden:null});$('bSneak').classList.remove('on');
 {let mx=0,mz=0,q=0;do{const a_=R()*6.28,d_=rr(50,80);mx=Math.max(-E+4,Math.min(E-4,P.x+Math.cos(a_)*d_));mz=Math.max(-E+4,Math.min(E-4,P.z+Math.sin(a_)*d_));}while((Math.hypot(mx-P.x,mz-P.z)<40||blocked(mx,mz,.6))&&q++<80);mon.position.set(mx,0,mz);}rig.rotation.set(0,0,0);rig.position.set(0,0,0);arms.concat(legs).forEach(a=>{a.rotation.set(0,0,0);a.userData.e.rotation.set(0,0,0);});Object.assign(M,{state:'wander',timer:8,voice:3,stun:0,pause:0,detour:0});M.target.set(0,0,-20);M.last.copy(mon.position);
 zombies.forEach(z=>{if(z.state==='chase'||z.state==='stun')z.state='idle';});hands.forEach(h=>h.cd=0);ghost.visible=false;behind=0;
 camera.fov=OPT.fov;camera.updateProjectionMatrix();dieClear();$('blood').innerHTML='';$('danger').style.opacity=0;$('dead').style.display='none';$('down').style.display='none';
 splatDone=false;scareT=0;noiseLvl=0;actProg=0;M.path=null;nukeT=0;wispUsed=false;mode='play';if(md){mon.position.copy(mp0);mon.rotation.y=mr0;M.state='dead';}layCorpse();lockPointer();hud();save();if(md)applyNight(true);else if(!GH.on)wakeCut(()=>{mode='play';lockPointer();applyNight(true);});}
let NOINTRO=false,introSeen=false;
function begin(){MIMK.forEach(mvLoad);try{if(localStorage.getItem('crawler_mic')==='1'&&!MIC.on)micOn().then(micText);}catch(e){}EZ1=FIRSTRUN&&!GH.sel;stat('games',1);setTimeout(()=>document.body.classList.toggle('nohud',!!MOD.hardcore),0);try{localStorage.removeItem('crawler_save');}catch(e){}initAudio();resetGame();if(EZ1)easyFirst();if(!ghStart())yardLoad();['start','dead','win','pause','inv'].forEach(i=>$(i).style.display='none');mode='play';lockPointer();
 const after=()=>{mode='play';lockPointer();setTimeout(()=>{if(mode==='play')msg('Nothing glows. Search with your lantern, press E to pick things up, TAB for your bag and the controls.',7);},900);};
 if(GH.on&&!NOINTRO&&!introSeen&&GH.hm&&D.d!==4){introSeen=true;try{homeIntro(after);}catch(e){console.error(e);CUT=null;mode='play';after();}}else if(NOINTRO||introSeen||GH.on||D.d===4||(TUT&&TUT.on)){NOINTRO=false;after();}else{introSeen=true;introCut(after);}}
{const pk=$('padk');['1','2','3','4','5','6','7','8','9','C','0','OK'].forEach(k=>{const b=document.createElement('button');b.textContent=k;b.addEventListener('click',()=>padKey(k));pk.appendChild(b);});}
try{['Easy','Normal','Nightmare'].forEach(n=>{const b=+localStorage.getItem('crawler_best_'+n);if(b&&b<60)localStorage.removeItem('crawler_best_'+n);});}catch(e){}
{const rb=$('resetrec');rb.addEventListener('click',()=>{try{['Easy','Normal','Nightmare'].forEach(n=>localStorage.removeItem('crawler_best_'+n));localStorage.removeItem('crawler_end');localStorage.removeItem('crawler_ach');}catch(e){}seen={};ach={};rb.textContent='RECORDS CLEARED';renderInv();});}
{const ce=$('captc');ce.checked=CAPT;ce.addEventListener('change',()=>{CAPT=ce.checked;try{localStorage.setItem('crawler_capt',CAPT?'1':'0');}catch(e){}});}
{const se=$('sens'),ve=$('vol');se.value=SENS;ve.value=VOL;se.addEventListener('input',()=>{SENS=+se.value||1;try{localStorage.setItem('crawler_sens',SENS);}catch(e){}});ve.addEventListener('input',()=>{VOL=+ve.value;if(master)(AV&&(AV.gain.value=VOL),master.gain.value=VOL);try{localStorage.setItem('crawler_vol',VOL);}catch(e){}});
 $('restart').addEventListener('click',()=>{$('inv').style.display='none';begin();});}
document.querySelectorAll('.mod').forEach(b=>b.addEventListener('click',()=>{const k=b.getAttribute('data-m');MOD[k]=!MOD[k];b.classList.toggle('on',MOD[k]);try{applyMods();}catch(e){}}));
{const sr=$('scarer'),sv=$('scarev'),lab=v=>v<.6?'rare':v<.9?'fewer':v<1.2?'normal':v<1.6?'more':'constant';if(sr){sr.value=SCARE;sv.textContent=lab(SCARE);sr.addEventListener('input',()=>{SCARE=+sr.value;sv.textContent=lab(SCARE);try{localStorage.setItem('crawler_scare',SCARE);}catch(e){}});}
 (function(){const ws=(id,f)=>{const el=$(id);if(el)f(el);};
 ws('o_timer',el=>{el.checked=OPT.timer;el.onchange=()=>{OPT.timer=el.checked;saveOpt();};});
 ws('o_invy',el=>{el.checked=OPT.invY;el.onchange=()=>{OPT.invY=el.checked;saveOpt();};});
 ws('o_shad',el=>{el.checked=OPT.shadows!==false;el.onchange=()=>{OPT.shadows=el.checked;saveOpt();applyGfx();};});ws('o_glow',el=>{el.checked=OPT.glow!==false;el.onchange=()=>{OPT.glow=el.checked;saveOpt();applyGfx();};});
 ws('o_shake',el=>{el.checked=OPT.shake!==false;el.onchange=()=>{OPT.shake=el.checked;saveOpt();};});ws('o_bob',el=>{el.checked=OPT.bob;el.onchange=()=>{OPT.bob=el.checked;saveOpt();};});
 ws('o_cross',el=>{el.checked=OPT.cross;document.body.classList.toggle('nocross',!OPT.cross);el.onchange=()=>{OPT.cross=el.checked;document.body.classList.toggle('nocross',!OPT.cross);saveOpt();};});
 ws('o_assist',el=>{el.checked=OPT.assist;el.onchange=()=>{OPT.assist=el.checked;saveOpt();};});
 ws('o_fov',el=>{el.value=OPT.fov;const lb=$('o_fovv');if(lb)lb.textContent=OPT.fov;el.oninput=()=>{OPT.fov=+el.value;if(lb)lb.textContent=OPT.fov;saveOpt();};});})();
 const bt=$('bigt');let big=false;try{big=localStorage.getItem('crawler_big')==='1';}catch(e){}if(bt){bt.checked=big;document.body.classList.toggle('bigt',big);bt.addEventListener('change',()=>{document.body.classList.toggle('bigt',bt.checked);try{localStorage.setItem('crawler_big',bt.checked?'1':'0');}catch(e){}});}
 const lc=$('lampc');if(lc){fillLampSel();lc.addEventListener('change',()=>{lampSel=lc.value;try{localStorage.setItem('crawler_lamp',lampSel);}catch(e){}applyLamp();});}applyLamp();
 const cb2=$('credb'),cr=$('cred');if(cb2&&cr)cb2.addEventListener('click',()=>{cr.style.display='block';const r=cr.querySelector('.roll');r.style.animation='none';void r.offsetWidth;r.style.animation='';
  setTimeout(()=>{if(cr.style.display!=='block')return;r.innerHTML+='';const p=document.createElement('p');p.style.cssText='position:absolute;left:0;right:0;top:45%;color:#888;font-style:italic';p.textContent='…somewhere under the chapel, something small starts to click.';cr.appendChild(p);try{initAudio();for(let i=0;i<8;i++)nz({f:rr(1800,2600),q:6,g:.2,dur:.04,at:1+i*rr(.25,.45)});}catch(e){}setTimeout(()=>{p.remove();cr.style.display='none';},6000);},26500);
  cr.onclick=()=>{cr.style.display='none';};});}
document.querySelectorAll('.dif[data-d]').forEach(b=>b.addEventListener('click',()=>{const n=$('difn');if(n)n.textContent={0:'It hears less. Best for a first try.',1:'The real game.',2:'It hears almost everything.',3:'Explore with no crawler.',4:'Teaches you the controls, step by step.'}[b.getAttribute('data-d')];}));$('go').addEventListener('click',begin);{const t0=performance.now(),iv=setInterval(()=>{if((BM.crawler&&voss.userData.ch&&pl.userData.ch)||performance.now()-t0>15000){clearInterval(iv);$('go').classList.remove('loading');}},150);}{const cb=$('cont');let has=false;cb.style.display=has?'inline-block':'none';cb.addEventListener('click',cont);}$('retry').addEventListener('click',()=>{if(wake)respawn();else begin();});$('again').addEventListener('click',begin);$('invclose').addEventListener('click',toggleInv);
function toMenu(){try{ghOff();}catch(e){}try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}try{endDrive();}catch(e){}if(UG.on){UG.on=false;UG.ride=null;}if(CAT.on){CAT.on=false;try{catAmb(false);}catch(e){}}if(PICK.el)PICK.el.style.display='none';capture=false;P.pitch=P.roll=0;resetGame();joy.id=look.id=null;tRun=tUse=tBreath=tRaise=false;for(const k in K)K[k]=false;
 ['dead','win','pause','inv','pad'].forEach(i=>$(i).style.display='none');document.body.classList.remove('nohud','cine');$('danger').style.opacity=0;camera.fov=OPT.fov;camera.updateProjectionMatrix();mode='menu';$('start').style.display='flex';let has=false;$('cont').style.display=has?'inline-block':'none';}
document.querySelectorAll('.tomenu').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.ask&&!b.dataset.sure){b.dataset.sure=1;b.textContent='SURE? TAP AGAIN';setTimeout(()=>{delete b.dataset.sure;b.textContent='MAIN MENU';},4000);return;}delete b.dataset.sure;b.textContent='MAIN MENU';toMenu();}));
{const k=document.querySelector('#inv .keys');if(k){k.classList.add('kb');const t=document.querySelector('#start .keys.tc');if(t)k.after(t.cloneNode(true));}}
$('resume').addEventListener('click',()=>{$('pause').style.display='none';mode='play';initAudio();lockPointer();});

/* ---------- update ---------- */
function updPlayer(dt){
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
 if(K.ArrowLeft)P.yaw+=dt*2;if(K.ArrowRight)P.yaw-=dt*2;
 if(!isTouch&&document.pointerLockElement!==canvas){const ex=(mx-.5)*2,ey=(my-.5)*2,ax=Math.min(1,Math.abs(ex)),ay=Math.min(1,Math.abs(ey)),dx0=.55,dy0=.6;if(ax>dx0)P.yaw-=Math.sign(ex)*Math.pow((ax-dx0)/(1-dx0),1.5)*3.2*SENS*dt;if(ay>dy0)P.pitch=Math.max(-1.45,Math.min(1.45,P.pitch-Math.sign(ey)*Math.pow((ay-dy0)/(1-dy0),1.5)*1.7*SENS*dt));
  const sr=$('stick');if(sr){sr.style.display='block';sr.style.left=(mx*100)+'%';sr.style.top=(my*100)+'%';sr.style.opacity=(ax>dx0||ay>dy0)?.55:.18;}}else{const sr=$('stick');if(sr)sr.style.display='none';}
 shotCd-=dt;muzzleT-=dt;if(FP.q&&shotCd<=0){FP.q=0;if(sel==='gun'&&inv.gun)fire();}kick=Math.max(0,kick-dt*3.2);
 const wantRaise=(!!K.KeyF||tRaise)&&!P.down;raise+=((wantRaise?1:0)-raise)*Math.min(1,dt*11);
 {// ---- first-person hands: inertia, bob, pendulum lantern, recoil + pump, equip, throw ----
  let dy=P.yaw-(FP.ly===undefined?P.yaw:FP.ly);dy=Math.atan2(Math.sin(dy),Math.cos(dy));const dp=P.pitch-(FP.lp===undefined?P.pitch:FP.lp);FP.ly=P.yaw;FP.lp=P.pitch;
  const vx=(P.x-(FP.lx===undefined?P.x:FP.lx))/Math.max(dt,1e-3),vz=(P.z-(FP.lz===undefined?P.z:FP.lz))/Math.max(dt,1e-3);FP.lx=P.x;FP.lz=P.z;
  const spd=Math.min(6,Math.hypot(vx,vz));FP.spd+=(spd-FP.spd)*Math.min(1,dt*8);if(mode==='play'&&spd<8)STATS.dist=(STATS.dist||0)+spd*dt;const fwd=(vx*-Math.sin(P.yaw)+vz*-Math.cos(P.yaw));const acc=(fwd-FP.lf)/Math.max(dt,1e-3);FP.lf=fwd;
  const yr=Math.max(-8,Math.min(8,dy/Math.max(dt,1e-3))),pr=Math.max(-8,Math.min(8,dp/Math.max(dt,1e-3)));
  FP.ox+=(-yr*.012-FP.ox)*Math.min(1,dt*10);FP.oy+=(-pr*.01-FP.oy)*Math.min(1,dt*10);
  // pendulum swing of the lantern (sideways from turning/strafing, forward/back from speeding up)
  FP.tv+=(-FP.th*46-FP.tv*3.2+yr*2.2)*dt;FP.th+=FP.tv*dt;FP.th=Math.max(-.6,Math.min(.6,FP.th));
  FP.fv+=(-FP.fh*40-FP.fv*3+Math.max(-30,Math.min(30,acc))*.06)*dt;FP.fh+=FP.fv*dt;FP.fh=Math.max(-.5,Math.min(.5,FP.fh));
  const bk=(OPT.bob?1:.15)*Math.min(1,FP.spd/3.4),run=FP.spd>4.5,bob=P.bob||0,bx=Math.sin(bob*.5)*.014*bk*(run?1.8:1),by=-Math.abs(Math.cos(bob*.5))*.012*bk*(run?2:1);
  FP.thr=Math.max(0,FP.thr-dt);const tq=FP.thr>0?Math.sin((1-FP.thr/.45)*Math.PI):0;
  const lx=.17-raise*.13+FP.ox+bx+tq*.05,ly=-.15+raise*.14+FP.oy+by-tq*.07-(P.hb?.03:0)+(P.down?-.12:0);
  PUN.low=(PUN.low||0)+((PUN.on&&PUN.st?1:0)-(PUN.low||0))*Math.min(1,dt*7);lantern.position.set(lx+PUN.low*.10,ly-PUN.low*.15,-.31+tq*.04);lantern.rotation.set(FP.fh*.9-tq*.4,0,FP.th+bx*3);
  // shotgun: kick back + muzzle climb, then rack the pump
  if(gunFP.visible&&!FP.gw)FP.gup=0;FP.gw=gunFP.visible;FP.gup=Math.min(1,FP.gup+dt*3.2);const gu=1-FP.gup,ge=gu*gu;
  let pump=0;if(shotCd<1.02&&shotCd>.5){const t=(1.02-shotCd)/.52;pump=Math.sin(t*Math.PI);if(!FP.pumped&&t>.2){FP.pumped=1;try{sfx.clack();}catch(e){}}}
  gunFP.position.set(-.13+FP.ox*.8+bx*.8,-.15+FP.oy*.8+by-ge*.3-pump*.015,-.275+kick*.09+pump*.05);gunFP.rotation.set(kick*.38-ge*.9+pump*.1,.06+FP.th*.15,pump*.22+bx*2);}
 lamp.distance=24+raise*18;
 inv.oil=Math.max(0,inv.oil-dt/(D.practice?9e9:520)*(1+raise*.8)*nOil());const of=inv.oil>0?Math.min(1,.4+inv.oil*1.4):.13;lamp.distance=(GH.on?11+raise*13:24+raise*18)*(inv.oil>0?1:.4);if(inv.oil<.15&&inv.oil>0&&!TH.oil){TH.oil=1;msg('The lantern is running dry. Find oil.',4);}if(inv.oil<=0&&!TH.oil0){TH.oil0=1;msg('The lantern is out of oil. Only a stub of wick is left burning.',4);}$('oil').style.width=(inv.oil*100)+'%';
 lamp.intensity=muzzleT>0?6:(2+raise*1+Math.sin(elapsed*13)*.08+R()*.1)*of*(MOD.dark?.07:1)*(GH.on?(.62+raise*.4)*nearF():1);if(MOD.dark)lamp.distance=Math.min(lamp.distance,7);
 {lantern.getWorldPosition(hp);for(let i=0;i<moths.length;i++){const a=elapsed*(2.2+i*.7)+i*2.1,m=moths[i];m.visible=inv.oil>0&&!P.hidden;m.position.set(hp.x+Math.cos(a)*(.45+i*.08),hp.y+.15+Math.sin(a*1.7)*.15,hp.z+Math.sin(a*1.3)*(.45+i*.07));if(m.position.distanceTo(camera.position)<.4)m.visible=false;}}if(DS.dark>0){DS.dark-=dt;lamp.intensity=.012;}else if(lampOut>0){lampOut-=dt;lamp.intensity=lampOut>.4?.04:R()*1.5;}if(PUN.on&&PUN.st>0&&!(DS.dark>0))lamp.intensity=Math.max(lamp.intensity,1.35);
 P.roll+=((P.down?.6:0)-P.roll)*Math.min(1,dt*7);
 if(P.down){P.gt+=dt;P.h+=(.38-P.h)*Math.min(1,dt*9);camera.position.set(P.x,P.h,P.z);camera.rotation.set(P.pitch*.4+.2,P.yaw,P.roll);
  $('down').textContent=(VB.on&&!P.isZ&&P.src&&P.src.vb?'VOSS KNOCKED YOU DOWN — GET UP! MASH ':'SOMETHING HAS YOUR FOOT — MASH ')+''+(isTouch?'USE':'SPACE')+'  ('+P.need+')';
  pulse(P,dt,1.25,()=>{sfx.groan(.7);noiseLvl=1;hear(P,34);});return [fx,fz];}
 if(P.hidden){const h=P.hidden,pdm=monDead?99:Math.hypot(mon.position.x-h.hx,mon.position.z-h.hz);camera.position.set(h.hx,h.gh?1.35:.5,h.hz);camera.rotation.set(P.pitch*.5,P.yaw,0);lamp.intensity=.1;lantern.visible=false;
  if(h.used>1&&!h.told&&!monDead&&M.state==='search'&&pdm<9){h.told=1;hear(P,999);msg('It remembers this hiding place. GET OUT.',3);}
  {const f=$('face');if(pdm<3.3&&!monDead&&!GH.on){f.className='fx slit';f.style.display='block';f.style.opacity=Math.min(.95,(3.3-pdm)*.9);f.style.backgroundPosition=(50+Math.sin(elapsed*.8)*9)+'% 28%';}else if(f.className.indexOf('slit')>=0){f.style.display='none';f.className='fx';}}
  P.hb=!!(K.Space||tUse||gpHold||tBreath)&&P.breath>0;if(K.Space||tUse||gpHold||tBreath){P.breath=Math.max(0,P.breath-dt/(GH.on?10:7));if(P.breath<=0){P.breath=.3;P.hb=false;K.Space=false;tUse=false;sfx.behind();if(!(M.insp&&M.insp.wait>0))hear(P,9);noiseLvl=.5;msg('You gasp for air.',1.5);}}
  else{P.breath=Math.min(1,P.breath+dt/3);if(pdm<3.6)pulse(h,dt,1.1,()=>{sfx.behind();if(!(M.insp&&M.insp.wait>0))hear(P,4);noiseLvl=.3;});}
  if(pdm<5&&!monDead&&M.state==='search'){h._s=(h._s||0)+dt;if(h._s>1.3){h._s=0;sfx.scratch();caption('scratching, very close');}}
  bfog.visible=!(K.Space||tUse||gpHold);bfog.material.opacity=Math.max(0,Math.sin(elapsed*1.6))*.32;
  $('down').style.display='block';$('down').textContent=M.insp&&M.insp.wait>0?'IT IS WAITING. DO NOT MOVE':pdm<7?'IT IS RIGHT THERE — HOLD '+(isTouch?'USE':'SPACE')+' TO HOLD YOUR BREATH':'HIDING — '+(isTouch?'tap USE':'press E')+' to climb out';$('stam').style.width=(P.breath*100)+'%';$('prompt').style.display='none';
  if(K.KeyE||eTap){K.KeyE=false;eTap=false;bfog.visible=false;{const f=$('face');f.style.display='none';f.className='fx';}smp('wopen',.6);P.hidden=null;P.x=h.ex;P.z=h.ez;P.sneak=true;setTimeout(()=>dirDid('hide'),200);$('bSneak').classList.add('on');lantern.visible=true;$('down').style.display='none';}
  return [fx,fz];}
 if(P.rise>0)P.rise-=dt;
 let f=0,s=0;if(K.KeyW||K.ArrowUp)f+=1;if(K.KeyS||K.KeyX||K.ArrowDown)f-=1;if(K.KeyD)s+=1;if(K.KeyA)s-=1;
 if(joy.id!==null){const jm=Math.hypot(joy.dx,joy.dy);if(jm>.14){const k=Math.min(1,(jm-.14)/.7)/jm;f=-joy.dy*k;s=joy.dx*k;}}
 {let gp=null;try{gp=navigator.getGamepads?navigator.getGamepads()[0]:null;}catch(e){}gpUse=gpRun=gpHold=false;if(gp&&gp.axes&&gp.buttons){const dzn=v=>Math.abs(v||0)>.18?v:0,bt=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),edge=i=>{const p=bt(i),o=gpPrev[i];gpPrev[i]=p;return p&&!o;};
  f-=dzn(gp.axes[1]);s+=dzn(gp.axes[0]);P.yaw-=dzn(gp.axes[2])*2.8*dt;P.pitch=Math.max(-1.45,Math.min(1.45,P.pitch-dzn(gp.axes[3])*1.9*dt));
  gpUse=bt(0);gpRun=bt(1)||bt(10);gpHold=bt(4);if(edge(2))toggleSneak();if(edge(7))useHand();if(edge(3))toggleInv();if(edge(4))struggle();if(edge(5)){if(inv.gun){sel=sel==='gun'?'stone':'gun';hud();}}if(edge(12))dropBox();if(edge(13))dropTrap();if(edge(14))askDead();}}
 let mag=Math.hypot(f,s);if(mag>1){f/=mag;s/=mag;mag=1;}
 {if(P.breath===undefined)P.breath=1;P.gasp=Math.max(0,(P.gasp||0)-dt);const want=(K.Space||gpHold||tBreath)&&!P.down&&P.rise<=0&&actProg<=0;
  if(want&&P.gasp<=0&&P.breath>.02){P.hb=true;P.breath=Math.max(0,P.breath-dt/7);f*=.3;s*=.3;mag*=.3;
   if(P.breath<=0){P.hb=false;P.gasp=1.5;sfx.behind();noiseLvl=.7;hear(P,13);msg('You gasp for air.',1.5);caption('you gasp');}}
  else{P.hb=false;P.breath=Math.min(1,P.breath+dt/3.2);}
  const dn=$('down');if(P.hb){dn.style.display='block';dn.textContent='HOLDING YOUR BREATH  '+'▮'.repeat(Math.ceil(P.breath*10))+'▯'.repeat(10-Math.ceil(P.breath*10));P.hbS=1;}else if(P.hbS){P.hbS=0;dn.style.display='none';}
  // it can hear you breathing when it is right on top of you
  if(!monDead&&!P.hb&&M.state!=='hunt'){const pm=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);if(pm<3.4){pulse(BRP,dt,1.6,()=>{sfx.behind();caption('your breathing');if(!GH.on||Math.hypot(P.vx||0,P.vz||0)>.25)hear(P,4.5);});
   if(!TH.br){TH.br=1;msg('It is right next to you. HOLD '+(isTouch?'USE':'SPACE')+' to hold your breath — and do not move.',5);}}else BRP._p=0;}else BRP._p=0;}
 if(actProg>0){f=0;s=0;mag=0;}
 const wantRun=(K.ShiftLeft||K.ShiftRight||tRun||gpRun)&&mag>.1&&!P.sneak&&raise<.3&&P.rise<=0,run=wantRun&&P.stam>.02;
 if(P.boost>0){P.boost=Math.max(0,P.boost-dt);P.stam=1;if(P.boost<=0)msg('The energy drink wore off.',2.2);}else if(run)P.stam=Math.max(0,P.stam-dt/12);else P.stam=Math.min(1,P.stam+dt/(mag>.1?8:4.5));
 // sneaking wears your legs out: first they slow down and crack, then they give up
 {if(P.legs===undefined)P.legs=1;P.legT=Math.max(0,(P.legT||0)-dt);if(P.sneak&&P.legT>0){P.sneak=false;$('bSneak').classList.remove('on');}
  if(P.sneak){P.legs=Math.max(0,P.legs-dt/(mag>.1?28:80));if(P.legs<.25){P.stam=Math.min(P.stam,.5+P.legs);if(!GH.told.lg){GH.told.lg=1;tip('Your legs are burning. Stand up and rest them, or your knees will give you away.',4.5);}P.roll+=Math.sin(elapsed*23)*.0016;if(mag>.1)pulse(P.lgP||(P.lgP={}),dt,3.2,()=>{smp('snap',.55,{fix:1,rate:rr(.8,1.1),dur:.09});caption('your knee cracks');makeNoise(4.5);});}
   if(P.legs<=0){P.sneak=false;P.legT=2.5;$('bSneak').classList.remove('on');smp('snap',.8,{fix:1,rate:.75,dur:.1});smp('thud',.7,{fix:1});shakeT=Math.max(shakeT,.25);makeNoise(8);tip('Your legs gave out!',2.5);caption('you stumble');}}
  else P.legs=Math.min(1,P.legs+dt/(mag>.1?8:5));}
 if(P.limp>0)P.limp-=dt;const sp=(P.sneak?(P.legs<.25?1.4:1.7):run?5.6:3.4)*(P.rise>0?.4:1)*(P.limp>0?.78:1),ox=P.x,oz=P.z;
 {const tvx=(fx*f+rx*s)*sp,tvz=(fz*f+rz*s)*sp,ka=1-Math.exp(-dt*(mag>.05?(run?13:18):24));P.vx=(P.vx||0)+(tvx-(P.vx||0))*ka;P.vz=(P.vz||0)+(tvz-(P.vz||0))*ka;P.x+=P.vx*dt;P.z+=P.vz*dt;P.strafe=(P.strafe||0)+(s*(run?1:.55)-(P.strafe||0))*Math.min(1,dt*6);P.runK=(P.runK||0)+((run&&mag>.1?1:0)-(P.runK||0))*Math.min(1,dt*4);}resolve(P,.38);
 const lim=H-.6;if(!CAT.on){P.x=Math.max(-lim,Math.min(lim,P.x));if(P.z>lim)P.z=lim;}
 if(!CAT.on&&P.z<-lim&&!(gate>.85&&Math.abs(P.x)<1.5))P.z=-lim;
 if(P.z<-H-1.8){win('gate');return null;}
 const moved=Math.hypot(P.x-ox,P.z-oz);P.crumb=(P.crumb||0)+moved;if(P.crumb>1.2){P.crumb=0;crumbs.push({x:P.x,z:P.z,t:elapsed});if(crumbs.length>40)crumbs.shift();}P.stepAcc+=moved;P.bob+=moved*(P.sneak?3.6:3);
 if(P.stepAcc>(P.sneak?1.3:run?2.2:1.8)){P.stepAcc=0;let leaf=false,wetS=false;for(const l of leaves)if(Math.hypot(P.x-l.x,P.z-l.z)<1.35){leaf=true;break;}for(const p of puddles)if(Math.hypot(P.x-p.x,P.z-p.z)<p.r){wetS=true;break;}
  if(P.mud>0||MOD.winter){if(P.mud>0)P.mud--;addPrint();}
  if(wetS){P.mud=10;sfx.step(.5,false,true);makeNoise(P.sneak?14:run?34:24);}
  else if(leaf){sfx.step(.5,true);makeNoise(P.sneak?12:run?34:22);}
  else if(P.sneak){sfx.step(.03,false);noiseLvl=Math.max(noiseLvl,.04);}
  else{sfx.step(run?.27:.1,false);if(run)puff(P.x+Math.sin(P.yaw)*.1,.06,P.z+Math.cos(P.yaw)*.1,3,.5,0);makeNoise(inv.boots?(run?18:6):(run?25:10));}}
 P.h+=((P.sneak?.95:1.6)-P.h)*Math.min(1,dt*13);{const wf=OPT.fov+(P.runK||0)*7;if(mode==='play'&&Math.abs(camera.fov-wf)>.05){camera.fov+=(wf-camera.fov)*Math.min(1,dt*6);camera.updateProjectionMatrix();}}
 camera.position.set(P.x,P.h+Math.sin(P.bob)*(P.sneak?.02:.045),P.z);camera.rotation.set(P.pitch+(FP.thr>0?Math.sin((1-FP.thr/.45)*Math.PI)*.03:0),P.yaw,P.roll+Math.sin(P.bob*.5)*(FP.spd>4.5?.02:.008)-FP.ox*.25-(P.strafe||0)*.022+(P.limp>0?Math.max(0,Math.sin(P.bob*.5))*.035*Math.min(1,FP.spd/2):0));if(shakeT>0){shakeT-=dt;if(OPT.shake!==false){const a=Math.min(1.3,shakeT),q=elapsed*46;camera.rotation.z+=sn(q,1)*.055*a;camera.rotation.x+=sn(q,4)*.038*a;camera.rotation.y+=sn(q,7)*.024*a;}}
 for(const st of stonePicks)if(st.visible&&Math.hypot(P.x-st.position.x,P.z-st.position.z)<1.5){st.visible=false;stones++;hud();msg('Picked up a stone',1.5);}
 if(!late&&(keys+gens>=1||inv.pages>=2||elapsed>150))goLate();
 // crows
 crowStare(dt);doorScare(dt);shiftTick(dt);mimicTick(dt);micTick(dt);
 for(const c of crows){if(CROWS.fly&&CROWS.fly.c===c)continue;if(!c.gone&&Math.hypot(P.x-c.x,P.z-c.z)<(P.sneak?2:4.6)){c.gone=true;c.fly=.01;sfx.caw();noiseLvl=.9;hear(c,29);msg('A crow screams and takes off.',2);}
  if(c.fly>0){c.g.userData.w.forEach(q=>{q.visible=true;});c.fly+=dt;c.g.position.y+=dt*3.2;c.g.position.x+=dt*4*Math.sin(c.h*9);c.g.position.z+=dt*4*Math.cos(c.h*9);const w=Math.sin(c.fly*26)*.9;c.g.userData.w[0].rotation.z=w;c.g.userData.w[1].rotation.z=-w;if(c.fly>4){c.fly=0;c.g.visible=false;}}}
 for(const w of wires){w.cd-=dt;if(w.cd>0)continue;const vx=w.bx-w.ax,vz=w.bz-w.az,t=Math.max(0,Math.min(1,((P.x-w.ax)*vx+(P.z-w.az)*vz)/(vx*vx+vz*vz)));
  if(Math.hypot(P.x-(w.ax+vx*t),P.z-(w.az+vz*t))<.4){w.cd=3;sfx.cans();noiseLvl=.9;hear(P,28);msg('Tin cans — a tripwire!',2);}}
 // hands in the dirt
 for(const h of hands){if(!h.on)continue;h.cd-=dt;const want=h.cd>0?-.9:0;h.g.position.y+=(want-h.g.position.y)*Math.min(1,dt*2);h.g.rotation.z=Math.sin(elapsed*1.7+h.x)*.25;h.g.rotation.x=Math.sin(elapsed*1.3+h.z)*.2;
  if(h.cd<=0&&h.g.position.y>-.15&&Math.hypot(P.x-h.x,P.z-h.z)<.8&&!inSalt(h.x,h.z))grab(h,false);}
 // interactions
 let best=null,bd=1e9,bl='';const inH=GH.on&&!HS.on,scan=a=>{const d=Math.hypot(P.x-a.x,P.z-a.z);if(d>=a.r)return;let s=d;if(inH){const q=a.hd||a,ax=q.hx!==undefined?q.hx:a.x,az=q.hz!==undefined?q.hz:a.z,l=Math.hypot(ax-P.x,az-P.z)||1,cs=l<.45?.5:((ax-P.x)*-Math.sin(P.yaw)+(az-P.z)*-Math.cos(P.yaw))/l;if(a.hd&&cs<.3)return;s=d/a.r+1-cs-(a.r>3?.4:0);}if(s<bd){const l=a.label();if(l&&!(inH&&/^(Look at the bones|Read the words cut|Climb the ladder|Its nest)|Climb the ladder back/.test(l))){best=a;bd=s;bl=l;}}};for(const a of picks)scan(a);if(!best||inH)for(const a of acts)scan(a);
 const pe=$('prompt');
 if(best&&!P.down){const can=best.can();pe.style.display='block';$('ptxt').textContent=(can?(isTouch?'[USE] ':'[E] ')+(best.hold?'Hold — ':''):'')+bl;
  if(can&&(K.KeyE||tUse||eTap||gpUse)){if(best!==actCur){actCur=best;actProg=0;}if(best.hold){actProg+=dt/best.hold;if(best.tick)best.tick(dt);}else actProg=1;
   if(actProg>=1){actProg=0;actCur=null;K.KeyE=false;tUse=false;eTap=false;best.done();if(mode!=='play')return null;}}
  else{actProg=0;actCur=null;}
  $('pbar').style.width=(actProg*100)+'%';}
 else{pe.style.display='none';actProg=0;actCur=null;}if(best!==FP.bs){FP.bs=best;if(best)pop('prompt','in');document.getElementById('ctr').classList.toggle('near',!!best);$('bUse').classList.toggle('can',!!best);}
 eTap=false;
 gateHint-=dt;breakerCd-=dt;bellCd-=dt;if(bellCd>12)bellMesh.rotation.z=Math.sin(elapsed*9)*.4*(bellCd-12)/2;
 if(!gateOpening&&Math.hypot(P.x,P.z+H)<3){if(gens>=3){gateOpening=true;sfx.creak();msg('The gate motor screams. IT HEARD THAT. GO!',4);noiseLvl=1;hear(P,999);}
  else if(gateHint<=0){msg('The electric gate is dead. Start all 3 generators ('+gens+'/3).',3);gateHint=5;}}
 if(gateOpening&&gate<1){gate=Math.min(1,gate+dt/4.5);gateL.rotation.y=gate*1.45;gateR.rotation.y=-gate*1.45;if(gate<1&&R()<dt*2)hear(P,999);}
 for(const g of GEN)if(g.on){g.t+=dt;if(g.t>2.2){g.t=0;softHear(g,28);const d=Math.hypot(P.x-g.x,P.z-g.z);if(d<22)sfx.hum(.16*(1-d/22));}}
 if(gens>=3)spark.material.opacity=R()<.3?1:.15;
 if(proj.on){if(!proj.roll)proj.v.y-=20*dt;proj.mesh.position.addScaledVector(proj.v,dt);const pp=proj.mesh.position;if(!proj.roll&&!proj.hit&&monHit(pp,proj.v,dt,'rock')){proj.hit=true;smp('rockm',1.1,{dest:panner});proj.b=1;proj.v.x*=-.15;proj.v.z*=-.15;proj.v.y=1.5;}proj.mesh.rotation.x+=dt*(proj.roll?Math.hypot(proj.v.x,proj.v.z)*7:9);if(pp.y<2.2&&(proj.v.x||proj.v.z)&&blocked(pp.x,pp.z,0)){pp.x-=proj.v.x*dt;pp.z-=proj.v.z*dt;const bx0=blocked(pp.x+proj.v.x*dt,pp.z,0),bz0=blocked(pp.x,pp.z+proj.v.z*dt,0);if(bx0)proj.v.x*=-.4;if(bz0)proj.v.z*=-.4;if(!bx0&&!bz0){proj.v.x*=-.4;proj.v.z*=-.4;}if(Math.hypot(proj.v.x,proj.v.z)>1.2)smp('rockw',.9,{dest:hsPan(pp.x,pp.y,pp.z)})||sfx.clack();}if(!proj.roll&&pp.y<=.09&&proj.v.y<0){pp.y=.09;if(!proj.b){let inW=false;for(const p of puddles)if(Math.hypot(pp.x-p.x,pp.z-p.z)<p.r)inW=true;if(inW)sfx.step(.5,false,true);else sfx.clack();puff(pp.x,.1,pp.z,10,inW?1.5:1,0);puff(pp.x,.1,pp.z,inW?0:4,1.6,1);
   stoneN++;if(stoneN>3&&!monDead&&R()<(GH.on?.4:.45)){if(GH.on){M.state='search';M.hd=0;M.center.set(P.x,0,P.z);M.target.copy(M.center);M.timer=9;M.path=null;}else hear(P,999);msg('It has learned that trick. It is coming for whoever threw it.',4);}else if(hear(pp,inW?40:34))msg(inW?'Splash. It heard that.':'It heard the stone…',2);else if(!monDead&&Math.hypot(pp.x-P.x,pp.z-P.z)>3)msg('Too far away for it to hear',1.5);}proj.b=(proj.b||0)+1;if(Math.abs(proj.v.y)>2.4&&proj.b<4){proj.v.y=-proj.v.y*.3;proj.v.x*=.6;proj.v.z*=.6;if(proj.b>1)try{sfx.step(.22);}catch(e){}}else{proj.v.y=0;proj.roll=true;}}if(proj.roll){pp.y=.09;proj.v.y=0;const f=Math.max(0,1-dt*3.2);proj.v.x*=f;proj.v.z*=f;if(Math.hypot(proj.v.x,proj.v.z)<.2){proj.on=false;proj.b=0;proj.roll=false;rockLand(pp);}}}
 return [fx,fz];
}
function updZombies(dt){for(const z of zombies){if(z.state==='off')continue;const g=z.g,u=g.userData;z.t+=dt;
 if(z.state==='rise'){const t=z.t;g.position.y=Math.min(0,-1.9+t*.55+Math.max(0,Math.sin(t*2.6))*.06);const c=Math.sin(t*2.6);u.la.rotation.x=-2.6+Math.max(0,c)*1.6+Math.sin(t*17)*.08;u.ra.rotation.x=-2.6+Math.max(0,-c)*1.6+Math.cos(t*17)*.08;g.rotation.x=.35*Math.min(1,-g.position.y);g.rotation.z=c*.12;u.hd.rotation.x=.5-Math.min(.4,t*.12);u.hd.rotation.z=Math.sin(t*1.3)*.4;if(g.position.y>=0){z.state='idle';z.t=0;g.rotation.set(0,g.rotation.y,0);}continue;}
 if(z.state==='dead'){g.rotation.x+=(-1.5-g.rotation.x)*Math.min(1,dt*5);g.position.y+=(.15-g.position.y)*Math.min(1,dt*5);continue;}
 const d=Math.hypot(P.x-z.x,P.z-z.z)||1,zr=route(z,P),dx=(zr.x-z.x)/(Math.hypot(zr.x-z.x,zr.z-z.z)||1)*d,dz=(zr.z-z.z)/(Math.hypot(zr.x-z.x,zr.z-z.z)||1)*d;z.cd-=dt;
 if(z.state==='stun'){g.rotation.x=-.35+Math.sin(elapsed*7)*.1;g.rotation.z=Math.sin(elapsed*3.3)*.15;u.la.rotation.x=2.4;u.ra.rotation.x=2.3;u.hd.rotation.x=.6;if(z.t<=0||(z.t-=2*dt)<=0){z.state='chase';g.rotation.x=0;}continue;}
 if(z.state==='idle'&&d<17){z.state='chase';sfx.groan(.5);}
 if(z.state==='chase'){if(d>30)z.state='idle';const sp=1.6*D.s;z.x+=dx/d*sp*dt;z.z+=dz/d*sp*dt;resolve(z,.4);{const q=inSalt(z.x,z.z,.3);if(q){const qx=z.x-q.x,qz=z.z-q.z,qd=Math.hypot(qx,qz)||1;z.x=q.x+qx/qd*2.75;z.z=q.z+qz/qd*2.75;}}z.ph+=dt*4.4;
  for(const o of zombies)if(o!==z&&o.state!=='off'&&o.state!=='dead'){const ox=z.x-o.x,oz=z.z-o.z,od=Math.hypot(ox,oz);if(od<.8&&od>.01){z.x+=ox/od*dt;z.z+=oz/od*dt;}}
  if(R()<dt*.25)sfx.groan(.35,pan());if(d<.95&&z.cd<=0){z.cd=3;grab(z,true);}}
 else z.ph+=dt*1.2;
 g.position.set(z.x,Math.abs(Math.sin(z.ph))*.03,z.z);let df=Math.atan2(dx,dz)-g.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));g.rotation.y+=df*Math.min(1,dt*3);
 {if(z.sd===undefined){z.sd=R();z.side=R()<.5?1:-1;z.snap=rr(2,6);z.reach=0;}
  const ph=z.ph,s=Math.sin(ph),k=z.state==='chase'?1:.3,good=Math.max(0,s),bad=Math.max(0,-s);
  // a limp: one leg swings, the other is dragged; the body drops onto the bad leg each step
  const gl=z.side>0?u.ll:u.rl,bl=z.side>0?u.rl:u.ll;gl.rotation.x=s*.6*k;bl.rotation.x=-s*.18*k-.12*k;bl.rotation.z=z.side*.12*k;
  g.position.y=-bad*.07*k+good*.02*k;g.rotation.z=z.side*(bad*.16-good*.04)*k+Math.sin(elapsed*.6+z.sd*9)*.03;g.rotation.x=(.1+good*.08)*k;
  // arms: dangling and swinging dead — until it gets close, then it reaches for you
  z.reach+=(((z.state==='chase'&&d<5)?1:0)-z.reach)*Math.min(1,dt*3);const tr=Math.sin(elapsed*23+z.sd*7)*.05*z.reach;
  const dla=-.15+Math.sin(ph*.5+z.sd)*.22*k,dra=-.35+Math.sin(ph*.5+2+z.sd)*.25*k;
  u.la.rotation.x=dla+(1.35-dla)*z.reach+tr;u.ra.rotation.x=dra+(1.25-dra)*z.reach-tr;u.la.rotation.z=.08*(1-z.reach);u.ra.rotation.z=-.08*(1-z.reach);
  if(blocked(z.x+Math.sin(g.rotation.y)*.75,z.z+Math.cos(g.rotation.y)*.75,.05)){u.la.rotation.x=1.3+Math.sin(elapsed*9)*.25;u.ra.rotation.x=1.25+Math.cos(elapsed*9)*.25;}
  // head lolls on a broken neck, and now and then snaps upright
  z.snap-=dt;if(z.snap<=0){z.snap=rr(2.5,7);z.sn=.35;}z.sn=Math.max(0,(z.sn||0)-dt);const sq=z.sn>0?Math.sin(z.sn/.35*Math.PI):0;
  u.hd.rotation.z=(.42+Math.sin(ph*.5)*.18)*z.side*(1-sq)+Math.sin(elapsed*31)*.03*sq;u.hd.rotation.x=(.28+Math.sin(ph*.8)*.12)*(1-sq)-.15*sq*(1-z.reach)-.25*z.reach;u.hd.rotation.y=Math.sin(elapsed*.4+z.sd*5)*.25*(1-z.reach);}}}

// ===== planted-feet crawl: every hand and foot is placed on the ground, the joints bend to reach it =====
const IKT={r:new T.Vector3(),hn:new T.Vector3(),pp:new T.Vector3(),el:new T.Vector3(),fd:new T.Vector3(),m:new T.Matrix4(),inv:new T.Matrix4(),t:new T.Vector3(),pole:new T.Vector3(),q:new T.Quaternion(),sh:new T.Vector3()};
function ikLimb(G,tgt,pole){const k=G.userData.ik;if(!k)return;const L1=k.L1,L2=k.L2,r=IKT.r.copy(tgt).sub(G.position);let d=r.length()||1e-4;const mx=L1+L2-.004,mn=Math.abs(L1-L2)+.02;if(d>mx){r.multiplyScalar(mx/d);d=mx;}else if(d<mn){r.multiplyScalar(mn/d);d=mn;}
 const hn=IKT.hn.copy(r).divideScalar(d),a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a));
 const pp=IKT.pp.copy(pole).addScaledVector(hn,-pole.dot(hn));if(pp.lengthSq()<1e-6)pp.set(0,1,0);pp.normalize();
 const el=IKT.el.copy(hn).multiplyScalar(a).addScaledVector(pp,h);
 G.quaternion.setFromUnitVectors(k.u0,IKT.t.copy(el).normalize());
 const fd=IKT.fd.copy(r).sub(el).normalize().applyQuaternion(IKT.q.copy(G.quaternion).invert());G.userData.e.quaternion.setFromUnitVectors(k.f0,fd);
 if(G.userData.f)G.userData.f.rotation.set(0,0,0);}
// a joint in the middle of its back: everything in front of it (ribs, arms, head) can curl
const CORE=arms[0].parent,chest=new T.Group(),CHP=new T.Vector3(0,.47,-.14);chest.position.copy(CHP);CORE.add(chest);[head,...arms].forEach(o=>{o.position.sub(CHP);chest.add(o);});
const mMat=()=>{rig.updateMatrix();CORE.updateMatrix();chest.updateMatrix();IKT.m.multiplyMatrices(rig.matrix,CORE.matrix);IKT.m2=IKT.m2||new T.Matrix4();IKT.inv2=IKT.inv2||new T.Matrix4();IKT.inv.copy(IKT.m).invert();IKT.m2.multiplyMatrices(IKT.m,chest.matrix);IKT.inv2.copy(IKT.m2).invert();};
// standing up. s: 0 on all fours, 1 upright. The hips stay over the feet, the back uncurls after them, the head comes last
const STD={s:0,on:0,t:0,hy:0,arm:0,at:2,ai:0,ak:0,sl:0},TALLT=5.2;
const sst=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
function standK(u){const e=TALLT-u;if(e<.34)return Math.max(0,1-Math.pow(1-Math.max(0,e)/.34,1.7));
 return u<.3?-.1*sst(0,.3,u):u<.8?-.1+.62*sst(.3,.8,u):u<1?.52-.03*Math.sin((u-.8)/.2*Math.PI):u<1.6?.52+.54*sst(1,1.6,u):1.06-.06*sst(1.6,2.1,u);}
function standBody(s,t){STD.s=s;if(Math.abs(s)<.002)return;const L0=legs[0].userData.ik,LR=L0?L0.L1+L0.L2:.9,hy=.05+legs[0].position.y,hz=legs[0].position.z,up=Math.max(0,s);
 const br=Math.sin(t*1.9),sh=Math.sin(t*.62)*sst(.7,1,s),a=-1.16*s+.05*br*up*.4,c=.62*Math.sin(Math.PI*Math.min(1,up*.72))+.13*up+.035*br*up;
 const ty=hy+(LR*.9-hy)*up-(s<0?-s*.9:0)-Math.abs(sh)*.02*up+br*.006*up,tz=hz+(-.36-hz)*up,cs=Math.cos(a),sn2=Math.sin(a);
 rig.rotation.x+=a;rig.rotation.z+=sh*.05;rig.rotation.y+=sh*.07;rig.position.x+=sh*.05;rig.position.y+=ty-(cs*hy-sn2*hz);rig.position.z=tz-(sn2*hy+cs*hz);
 chest.rotation.x+=c;chest.rotation.z-=sh*.09;chest.rotation.y+=Math.sin(t*.47+1)*.12*up;STD.pitch=a+c;}
function standHead(s,t){if(s<=.002)return;const k=Math.min(1,s*1.5),late=sst(.55,1.02,s),h=head.rotation;
 // the head hangs until the body is up, then it rolls up to look
 h.x+=((.95-1.2*late)-STD.pitch-h.x)*k;if(!(t<STD.nt)||STD.nt-t>3){STD.nt=t+rr(.35,2.4);STD.tz=rr(-.3,.3)+(Math.random()<.3?(Math.random()<.5?-.5:.5):0);STD.ty=rr(-.4,.4);if(late>.9&&mode==='play'&&Math.random()<.5)smp('snap',.3,{dest:panner,rate:rr(1,1.5),dur:.08});}
 const e=1-Math.exp(-Math.min(.05,Math.max(0,t-(STD.lt||t)))*24);STD.lt=t;STD.cz=(STD.cz||0)+((STD.tz||0)-(STD.cz||0))*e;STD.cy=(STD.cy||0)+((STD.ty||0)-(STD.cy||0))*e;
 h.z+=(STD.cz+Math.sin(t*1.9)*.012-h.z)*k*.9;h.y+=(STD.cy-h.y)*k*(1-late*.4);}
const GAIT_W=[.25,.75,0,.5],GAIT_G=[0,.1,.5,.6];// order: arm L, arm R, leg L, leg R
function ikPose(gb,mv,ph,S,tm){mMat();S=S||0;tm=tm===undefined?elapsed:tm;
 const cyc=ph/(Math.PI*2),stride=2*Math.PI/(5.4+(3.9-5.4)*gb),beta=.72+(.45-.72)*gb,lift=.17+.13*gb;
 const limbs=[arms[0],arms[1],legs[0],legs[1]];
 limbs.forEach((G,i)=>{const sd=G.userData.s,isArm=i<2,off=GAIT_W[i]+(GAIT_G[i]-GAIT_W[i])*gb;let t=((cyc+off)%1+1)%1,z=0,y=0;
  if(t<beta){z=(.5-t/beta)*beta*stride;}else{let u=(t-beta)/(1-beta);u=Math.min(1,u*1.35);u=1-Math.pow(1-u,2.6);z=(-.5+u)*beta*stride*(1+.18*Math.sin(Math.PI*u));y=Math.sin(Math.PI*Math.pow(u,.8))*lift;}
  const tg=IKT.t.set(sd*(isArm?.46:.42),y*mv,(isArm?.74:-.74)+z*mv);
  IKT.pole.set(sd*(1-.35*(1-gb)),(isArm?1.5:1.25)-(isArm?.75:.45)*gb,isArm?-.45:.3);
  if(S>.002){if(isArm){ // one hand peels off the floor, then the other; they end up hanging past the knees
    const q=sst(i?.34:.12,i?.8:.6,S),kk=G.userData.ik,AR=kk?kk.L1+kk.L2:1,sh=IKT.sh.copy(G.position).applyMatrix4(IKT.m2),w=tm*(1.05+i*.13)+i*2.1,rch=(STD.ai===i?STD.ak:0);
    const hx=sh.x+sd*(.13+.02*Math.sin(w)),hy=sh.y-AR*(.93-.38*rch)+.012*Math.sin(w*1.7),hz=sh.z+.1+.05*Math.sin(w*.8)+rch*.62+(rch>0?sn(tm*17,i)*.02*rch:0);
    tg.x+=(hx-tg.x)*q;tg.y+=(Math.max(.03,hy)-tg.y)*q+Math.sin(Math.PI*q)*.1;tg.z+=(hz-tg.z)*q;IKT.pole.lerp(IKT.sh.set(sd*.55,-.1+rch*-.5,-1),q);
   }else{ // each foot takes one step in under the hips and stays there
    const q=sst(i===2?.14:.42,i===2?.4:.7,S);tg.x+=(sd*.19-tg.x)*q;tg.z+=((i===2?-.26:-.5)-tg.z)*q;tg.y=tg.y*(1-q)+Math.sin(Math.PI*q)*.13;IKT.pole.lerp(IKT.sh.set(sd*.42,.25,1),q);}}
  tg.applyMatrix4(isArm?IKT.inv2:IKT.inv);{const d=isArm?IKT.m2:IKT.m;if(S>.002){IKT.sh.copy(IKT.pole).transformDirection(isArm?IKT.inv2:IKT.inv);IKT.pole.lerp(IKT.sh,Math.min(1,S*4));}}
  ikLimb(G,tg,IKT.pole);});}
// both hands reach out of the dark for you, one on each side of its face
function grabPose(dist,h,t){mMat();arms.forEach((G,i)=>{const sd=G.userData.s,w=sn(t*19,i*5+2)*.03;IKT.t.set(sd*(.34+w),h-.42+w+(i?.10:0),dist-.34+w);tlHand(i,(sd*(.21+w)),(h-.30+w+(i?.12:0))/TLU,(dist-.30+w)/TLU,1);IKT.t.applyMatrix4(IKT.inv2);IKT.pole.set(sd,.2,-.5);ikLimb(G,IKT.t,IKT.pole);});}
function crawlLimb(G,ph,A,lift){const sd=G.userData.s,c0=Math.cos(ph),c=Math.sign(c0)*Math.pow(Math.abs(c0),.4),l=Math.pow(Math.max(0,-Math.sin(ph)),.55);G.rotation.set(-l*lift*.35,-sd*A*c,sd*l*lift);G.userData.e.rotation.set(-l*lift*.7,0,sd*l*lift*.25);if(G.userData.f)G.userData.f.rotation.set(l*lift*.6,0,0);}
function gaitLimb(G,ph,A,B,lead){const c=Math.cos(ph),lift=Math.max(0,-Math.sin(ph));if(G.userData.f)G.userData.f.rotation.x=B*lift*lift*1.1;G.rotation.x=-A*c+(lead||0);G.rotation.z=-G.userData.s*lift*.18;G.userData.e.rotation.x=-B*lift*lift;}
function guardPoint(){if(GH.on)return null;if(gens>=2&&gens<3){const g=GEN.find(q=>!q.on);if(g)return {x:g.x+2,z:g.z+2};}if(keys>=2)return {x:CH.x,z:CH.z};if(inv.fuel||inv.tkey)return {x:TRUCK.x,z:TRUCK.z};return null;}
function afterSearch(){if(GH.on)return brAfter();const r=R(),mp=mon.position;M.pause=0;if(R()<.4&&Math.hypot(mp.x-P.x,mp.z-P.z)<45&&startCreep())return;M.anger=Math.min(5,(M.anger||0)+1);if(M.anger===3&&!TH.ang){TH.ang=1;msg('It is getting angrier every time it loses you. Faster. Searching longer.',4.5);}
 if(heardEver&&r<.3){M.state='stalk';M.sk=0;M.trav=0;M.timer=7;const a=Math.atan2(mp.z-M.center.z,mp.x-M.center.x)+rr(-.6,.6);M.target.set(Math.max(-E,Math.min(E,M.center.x+Math.cos(a)*14)),0,Math.max(-E,Math.min(E,M.center.z+Math.sin(a)*14)));sfx.rattle(.7);caption('clicking, moving away');return;}
 if(heardEver&&r<.6){let best=null,bd=1e9;const cand=[];GEN.forEach(g=>{if(!g.on)cand.push({x:g.x+2,z:g.z+2});});if(M.fav)cand.push({x:M.fav.ex,z:M.fav.ez});(M.heat||[]).forEach(q=>{if(q.w>=2)cand.push(q);});if(!dug)cand.push({x:OGR[0][0]+2,z:OGR[0][1]});
  for(const c of cand){const d=Math.hypot(c.x-P.x,c.z-P.z)+rr(0,10);if(d>6&&d<bd&&!blocked(c.x,c.z,.6)){bd=d;best=c;}}
  if(best){M.state='ambush';M.trav=0;M.target.set(Math.max(-E,Math.min(E,best.x)),0,Math.max(-E,Math.min(E,best.z)));M.timer=rr(14,24);return;}}
 M.state='wander';M.timer=0;}

const AP={nk:0,nl:0,nz:0,nw:0,yr:0,ly:0,h:[0,0,0],v:[0,0,0],sq:0,j:0,jv:0,fz:0,fzT:4};
function spring(o,k,to,w,z,dt){const s=o[k]&&o[k].v!==undefined?o[k]:(o[k]={x:to,v:0});dt=Math.min(.033,dt);s.v+=(w*w*(to-s.x)-2*z*w*s.v)*dt;s.x+=s.v*dt;return s.x;}
// weight: it rocks back when it stops, digs in when it starts, drops onto each hand, and the shoulder over that hand rises
function animLife(dt,gb,mv,ph){const mp=mon.position,A=AP;if(A.ox===undefined||Math.hypot(mp.x-A.ox,mp.z-A.oz)>1){A.ox=mp.x;A.oz=mp.z;}
 const v=dt>0?Math.min(10,Math.hypot(mp.x-A.ox,mp.z-A.oz)/dt):0,o=A.sv||0;A.ox=mp.x;A.oz=mp.z;A.sv=o+(v-o)*Math.min(1,dt*7);const ac=dt>0?Math.max(-9,Math.min(9,(A.sv-o)/dt)):0,sg=spring(A,'sg',-ac*.016,10,.32,dt);
 const n=Math.floor(ph/Math.PI);if(n!==A.pn){A.pn=n;if(mv>.3){spring(A,'dr',0,16,.34,0);A.dr.v-=(.55+.5*gb)*mv;A.rl=A.rl||{x:0,v:0};A.rl.v+=(n%2?1:-1)*(.55+.3*gb)*mv;}}
 const dr=spring(A,'dr',0,16,.34,dt),rl=spring(A,'rl',0,12,.36,dt),hl=spring(A,'hl',-A.yr*.12,9,.35,dt);
 rig.rotation.x+=sg;rig.position.y+=dr;rig.rotation.z+=rl;chest.rotation.z-=rl*.8;chest.rotation.x+=dr*1.2;head.rotation.x+=-sg*1.3-dr*2.2;head.rotation.z+=hl-rl*.6;
 arms.forEach((a,i)=>{if(a.userData.y0===undefined)a.userData.y0=a.position.y;a.position.y=a.userData.y0+.04*mv*(1-gb*.4)*Math.max(0,Math.sin(ph+(i?Math.PI:0)));});}
function animBody(dt,gb,mv,ph,wind){let d=mon.rotation.y-AP.ly;AP.ly=mon.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));const yr=Math.max(-3,Math.min(3,dt>0?d/dt:0));AP.yr+=(yr-AP.yr)*Math.min(1,dt*7);
 // the whole body bends into a turn and each shoulder sinks as that hand takes the weight
 rig.rotation.z-=AP.yr*(.05+.07*gb);rig.rotation.y+=AP.yr*.06;rig.position.x=Math.sin(ph)*.035*mv*(1-gb*.4)-AP.yr*.02;
 rig.position.y-=(.018+.02*(1-gb))*mv*(1+Math.cos(ph*2))*.5;rig.rotation.x+=Math.sin(ph*2+.7)*.045*gb*mv;
 // low predator crouch just before it moves again
 AP.sq+=((wind?1:0)-AP.sq)*Math.min(1,dt*9);rig.position.y-=AP.sq*.05;}
function animHead(dt,gb,mv){const h=head.rotation,still=AP.fz>0,hunt=M.state==='hunt'||M.wind>0;
 AP.nz+=((still?AP.nk:0)-AP.nz)*Math.min(1,dt*(still?26:9));h.z+=AP.nz;
 // while frozen it slowly turns its face towards you, whatever its body is doing
 AP.nw+=((still&&AP.nl||hunt||STD.s>.85?1:0)-AP.nw)*Math.min(1,dt*(hunt?12:STD.s>.85?2.2:5));if(AP.nw>.01&&!P.hidden){let a=Math.atan2(P.x-mon.position.x,P.z-mon.position.z)-mon.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<2.2)h.y+=(Math.max(-1.5,Math.min(1.5,a))-h.y)*AP.nw;}
 if(hunt)h.z+=sn(elapsed*13,5)*.16;
 jaw.rotation.x+=hunt?.12:still?-.5:-.42+.06*Math.sin(elapsed*2.3);
 const t=[h.x-rig.rotation.x*.55*(1-Math.min(1,Math.abs(STD.s)*4)),h.y+AP.yr*.13-rig.rotation.y*.6,h.z-rig.rotation.z*.7],k=230,c=17,n=Math.max(1,Math.ceil(dt/.012)),q=dt/n;
 for(let s=0;s<n;s++)for(let i=0;i<3;i++){AP.v[i]+=((t[i]-AP.h[i])*k-AP.v[i]*c)*q;AP.h[i]+=AP.v[i]*q;}
 for(let i=0;i<3;i++)if(!isFinite(AP.h[i])||Math.abs(AP.h[i]-t[i])>1.6){AP.h[i]=t[i];AP.v[i]=0;}
 h.set(AP.h[0],AP.h[1],AP.h[2]);
 // the loose jaw swings with the head and chatters when it is listening
 const jt=jaw.rotation.x+Math.min(.16,Math.abs(AP.v[0])*.018)+(M.pause>0?Math.max(0,Math.sin(elapsed*2.2)-.75)*Math.abs(Math.sin(elapsed*42))*.5:0);AP.jv+=((jt-AP.j)*260-AP.jv*20)*Math.min(dt,.03);AP.j+=AP.jv*Math.min(dt,.03);if(!isFinite(AP.j)){AP.j=jt;AP.jv=0;}jaw.rotation.x=Math.max(-.6,Math.min(.5,AP.j));}
function updMonster(dt){chest.rotation.set(0,0,0);STD.s=0;
 if(TUT.on&&TUT.hold){mon.visible=false;return;}if(M.state!=='wander')M.eatT=0;if(M.state!=='hunt')M.hd=0;TL.pl=1;M.stR=Math.max(0,(M.stR||0)-dt);if(M.stR<=0)M.stN=0;const mp=mon.position;let sp;const pd0=Math.hypot(mp.x-P.x,mp.z-P.z);
 M.twT-=dt;if(M.twT<=0){M.twT=rr(.05,.12);M.tw=rr(-1,1);}
 M.tiltT-=dt;if(M.tiltT<=0){M.tiltT=rr(.7,2.2);M.tiltG=rr(-.75,.75);}M.tilt+=(M.tiltG-M.tilt)*Math.min(1,dt*14);
 if(M.stun>0){M.stun-=dt;rig.rotation.set(-.5+M.tw*.3,M.tw*.4,M.tw*.5);rig.position.y=.15;head.rotation.set(-.9,M.tw,M.tw);jaw.rotation.x=1;arms[0].rotation.x=-.8+M.tw*.4;arms[1].rotation.x=-.8-M.tw*.4;
  if(R()<dt*8)bleed(mp.x,.5,mp.z,3,1);if(M.stun<=0){if(GH.on){M.state='search';M.timer=6;M.hd=0;M.center.set(M.hx===undefined?mp.x:M.hx,0,M.hz===undefined?mp.z:M.hz);M.target.copy(M.center);M.path=null;caption('it shakes its head and starts listening');}else{M.state='hunt';M.target.set(P.x,0,P.z);}sfx.screech();}
  return pd0;}
 if(PUN.on){punUpd(dt);if(PUN.on||mode!=='play')return pd0;}else punTry(dt,pd0);
 const prog=(GH.on?GH.c*.9:keys+gens)*.11;
 if(mode==='play'&&!monDead&&!CAT.on&&!CAT.monIn&&!TUT.on){if(pd0>22&&M.state==='wander')M.farT=(M.farT||0)+dt;else if(pd0<16)M.farT=0;if(M.farT>(EZ1?45:65)){M.farT=0;M.eatT=0;M.pause=0;const a=R()*6.28,r=rr(4,9);M.target.set(P.x+Math.cos(a)*r,0,P.z+Math.sin(a)*r);M.timer=25;M.path=null;M.pa=1;M.scent=12;if(pd0<70){try{sfx.screech();caption('a distant shriek');}catch(e){}}}}
 if(M.state==='wander'){sp=1.9;M.timer-=dt;if(M.scent>0){M.scent-=dt;M.timer=Math.max(M.timer,1);M.pause=0;}if(M.eatT>0){M.eatT-=dt;sp=0;pulse(M,dt,.33,()=>{nz({f:rr(250,700),q:2.5,g:.35,dur:.07,dest:panner});if(R()<.4)nz({type:'lowpass',f:300,g:.4,dur:.12,dest:panner});});if(M.eatT<=0)M.pause=0;}else if((M.eatCd=(M.eatCd||0)-dt)<=0&&!(M.eatT>0)&&heardEver&&pd0>12&&pd0<40&&R()<dt*.006){M.eatT=M.eatDur=rr(5,8);M.eatCd=60;caption('wet chewing');if(!TH.eat){TH.eat=1;msg('Hear that? It is eating something. While it eats, it is not listening as hard — move.',5);}}else if(M.pause>0){M.pause-=dt;sp=0;}else if(R()<dt*(nightRule()>=5?.04:.14)){M.pause=rr(1.2,2.6);if(GH.on&&!(M.tall>0)&&R()<.28){M.tall=TALLT;M.pause=TALLT+.2;}}if(nightRule()>=5)sp=2.6;
  if(CAT.monIn&&(M.timer<=0||mp.distanceTo(M.target)<1.2)){const c=R()<.5&&CAT.on?{x:P.x+rr(-6,6),z:P.z+rr(-6,6)}:catRandCell();M.target.set(c.x,0,c.z);M.timer=rr(6,12);}
  else if(M.timer<=0||mp.distanceTo(M.target)<1.2){const hot=M.heat&&M.heat.length?M.heat.reduce((a,b)=>b.w>a.w?b:a):null;const gp=guardPoint();if(gp&&R()<.2){M.target.set(gp.x+rr(-3,3),0,gp.z+rr(-3,3));if(!TH.guard&&Math.hypot(gp.x-P.x,gp.z-P.z)<35){TH.guard=1;setTimeout(()=>{if(mode==='play')msg('It has worked out where you are trying to go. It is starting to guard it.',4.5);},4000);}}else if(hot&&hot.w>=2&&R()<.3){M.target.set(hot.x+rr(-3,3),0,hot.z+rr(-3,3));}else if(M.fav&&R()<.18){M.target.set(M.fav.ex,0,M.fav.ez);}else if(R()<(nightRule()>=5?.85:.5)){const a=R()*6.28,d=rr(8,24);M.target.set(P.x+Math.cos(a)*d,0,P.z+Math.sin(a)*d);}else{const a_=R()*6.28,d_=rr(18,55);M.target.set(P.x+Math.cos(a_)*d_,0,P.z+Math.sin(a_)*d_);}M.target.x=Math.max(-H+4,Math.min(H-4,M.target.x));M.target.z=Math.max(-H+4,Math.min(H-4,M.target.z));M.timer=rr(8,16);}}
 else if(M.state==='hunt'){sp=(6.6+prog+(night-1)*.4)*(GH.on?.95:1)*D.s*(MOD.blood?1.15:1)*(1+(M.anger||0)*.03)*(MOD.endless?1+Math.min(.35,elapsed/1800):1)*(M.hp<2?.78:1)*(M.weak?.82:1);M.lcd=(M.lcd||0)-dt;if(pd0<3.8&&!P.hidden&&!P.hb&&(M.hd||!GH.on)){M.target.set(P.x,0,P.z);if(!TH.near){TH.near=1;}}{const td=mp.distanceTo(M.target);if(M.lunge>0){M.lunge-=dt;sp*=1.5;}else if(M.lcd<=0&&td<7&&td>2.2){M.lunge=.8;M.lcd=5;sfx.screech();sndT=1.6;if(Math.hypot(mp.x-P.x,mp.z-P.z)<12)shakeT=.6;}}if(M.wind>0){M.wind-=dt;sp=0;if(M.wind<=0){sfx.screech();caption('shrieking');sndT=1.6;shakeT=Math.max(shakeT,pd0<15?.4:0);}}if(M.wind<=0&&mp.distanceTo(M.target)<1.1){M.state='search';M.timer=8.5+(M.anger||0)*1.5;M.center.copy(M.target);sfx.rattle();}}
 else if(M.state==='search'){sp=3.2;M.timer-=dt;if(M.rearT>0){M.rearT-=dt;sp=0;}if(mp.distanceTo(M.target)<.9){let cb=null;for(let q=crumbs.length-1;q>=0;q--){const c=crumbs[q];if(c.t>(M.lastCrumb||0)&&elapsed-c.t<25&&Math.hypot(c.x-mp.x,c.z-mp.z)<6.5){cb=c;break;}}
  if(cb){M.lastCrumb=cb.t;M.sniffT=1.1;M.target.set(cb.x,0,cb.z);M.timer=Math.max(M.timer,4);sfx.sniff();caption('sniffing');if(!TH.sniff&&Math.hypot(mp.x-P.x,mp.z-P.z)<22){TH.sniff=1;msg('It has found your trail. It is following your footsteps by smell.',4);}}else{M.rearT=1.4;const a=R()*6.28,d=rr(1.5,6.5);M.target.set(M.center.x+Math.cos(a)*d,0,M.center.z+Math.sin(a)*d);}}if(M.timer<=0)afterSearch();}
 else if(M.state==='stalk'){M.trav=(M.trav||0)+dt;if(M.trav>40){M.state='wander';M.voice=2;M.timer=0;}else if(M.sk===0){sp=3.6;M.timer-=dt;if(M.timer<=0||mp.distanceTo(M.target)<1.2){M.sk=1;M.timer=rr(16,22);M.target.copy(M.center);M.voice=99;if(!TH.st&&pd0<30){TH.st=1;setTimeout(()=>{if(mode==='play'&&M.state==='stalk')msg('It went quiet. That is worse.',3.5);},2500);}}}else{sp=1.4;M.voice=99;M.timer-=dt;if(mp.distanceTo(M.target)<1){M.pause=1;sp=0;}if(M.timer<=0){M.state='wander';M.voice=3;M.timer=0;}}}
 else if(M.state==='ambush'){M.voice=99;M.trav=(M.trav||0)+dt;if(mp.distanceTo(M.target)>1&&M.trav<25){sp=3.1;}else{sp=0;M.pause=1;M.timer-=dt;if(M.timer<=0){M.state='wander';M.voice=2;M.pause=0;M.timer=0;}}}
 else if(M.state==='sneak'){M.voice=99;M.snT=(M.snT||0)-dt;const b=creepBehindPoint(1.6);M.target.set(b.x,0,b.z);
  if(M.snFreeze>0){M.snFreeze-=dt;sp=0;M.target.set(mp.x,0,mp.z);mon.rotation.y=Math.atan2(P.x-mp.x,P.z-mp.z);if(M.snFreeze<=0){M.state=GH.on?'search':'hunt';M.timer=5;M.center.set(P.x,0,P.z);M.target.set(P.x,0,P.z);M.wind=.45;M.path=null;M.voice=0;try{sfx.screech();}catch(e){}shakeT=.5;}}
  else{sp=pd0>14?3.4:2.1;if(M.snT<=0){M.state='wander';M.voice=2;M.timer=0;}}}
 else if(M.state==='creep'){M.voice=99;M.ckT-=dt;
  if(M.ck===0){const b=creepBehindPoint(2.2);M.target.set(b.x,0,b.z);sp=Math.max(3.2,(FP.spd||0)*4+1.4);const dB=Math.hypot(mp.x-b.x,mp.z-b.z);if(dB<1.1){M.ck=1;M.ckT=rr(2.5,5);}if(M.ckT<=0){M.state='wander';M.voice=2;M.timer=0;}}
  else if(M.ck===1){const b=creepBehindPoint(1.9);M.target.set(b.x,0,b.z);const dB=Math.hypot(mp.x-b.x,mp.z-b.z);sp=Math.min(6,dB*3+(FP.spd||0)*3);if(M.ckT<=0&&dB<1.6){M.ck=2;M.ckT2=7;sp=0;eliCry('near');}}
  else{sp=0;M.target.set(mp.x,0,mp.z);}}
 // it never just walks: it scuttles in bursts, then stops dead and listens with its neck bent wrong
 if((M.state==='wander'||M.state==='search'||M.state==='stalk')&&sp>0){AP.fzT-=dt;if(AP.fz>0){AP.fz-=dt;sp=0;if(AP.fz<=0)AP.fzT=rr(.7,2.1);}else if(AP.fzT<=0){AP.fz=rr(.22,.75);AP.nk=R()<.55?(R()<.5?-1:1)*rr(.9,1.5):0;AP.nl=R()<.6?1:0;if(pd0<18)try{nz({f:rr(1700,2600),q:8,g:.22,dur:.045,dest:panner});nz({f:rr(1200,1900),q:8,g:.16,dur:.04,at:.07,dest:panner});}catch(e){}}else sp*=1.55;}else{AP.fz=0;}
 // in the house it can only want places inside the house, and it gives up a hunt it cannot finish
 if(GH.on&&!HS.on){const W=GH.n*GH.cs,q=M.target;if(!isFinite(q.x+q.z)||q.x<GH.x0-3||q.x>GH.x0+W+3||q.z<GH.z0-3||q.z>GH.z0+W+3){const f=ghFar();q.set(f.x,0,f.z);M.path=null;M.pt=0;if(M.state==='hunt'){M.state='search';M.timer=5;M.center.copy(q);}}else{q.x=Math.max(GH.x0+.7,Math.min(GH.x0+W-.7,q.x));q.z=Math.max(GH.z0+.7,Math.min(GH.z0+W-.7,q.z));}
  if(M.state==='hunt'&&(M.wdn||0)>=5){M.state='search';M.timer=4;M.center.copy(mp);M.target.copy(mp);M.path=null;M.wdn=0;}}
 M.pt=(M.pt||0)-dt;M.pa=(M.pa||0)+dt;if(M.pa>.35&&(!M.path||M.pt<=0||Math.hypot(M.pgx-M.target.x,M.pgz-M.target.z)>1.2)){M.pa=0;M.path=findPath(mp.x,mp.z,M.target.x,M.target.z);M.pi=1;M.pt=M.path?1.2:2.5;M.pgx=M.target.x;M.pgz=M.target.z;}
 let rt=M.target;if(M.path&&M.path.length>1){while(M.pi<M.path.length-1&&Math.hypot(M.path[M.pi].x-mp.x,M.path[M.pi].z-mp.z)<.6)M.pi++;let k=GH.on?M.pi:Math.min(M.path.length-1,M.pi+7);while(k>M.pi&&!clearLine(mp.x,mp.z,M.path[k].x,M.path[k].z))k--;rt=M.path[k];}
 let dx=rt.x-mp.x,dz=rt.z-mp.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;
 if(M.detour>0){M.detour-=dt;const tx=-dz*M.detSide,tz=dx*M.detSide;dx=dx*.2+tx;dz=dz*.2+tz;const n=Math.hypot(dx,dz)||1;dx/=n;dz/=n;}
 if(!isFinite(mp.x+mp.z)){const f=GH.on?ghFar():{x:0,z:0};mp.set(f.x,0,f.z);dx=dz=0;M.path=null;M.target.set(f.x,0,f.z);M.last.copy(mp);M.wdx=undefined;}
 if(GH.on&&M.frz>0)sp=0;
 if(sp>0)sp*=(EZ1?.55:1)*1.2*(pd0>30?Math.min(2.6,1+(pd0-30)/35):1)*(1+.05*Math.max(0,night-1))*(ST2.witch?1.15:1)*(M.rage>0?1.25:1)*(M.burst>0?1.55:1);const step=Math.min(sp*dt,d);if(GH.on)monGo(mp,dx*step,dz*step);else{mp.x+=dx*step;mp.z+=dz*step;resolve(mp,.48);}if(!GH.on){const yy=mon.rotation.y,fxm=Math.sin(yy),fzm=Math.cos(yy),a={x:mp.x+fxm*.7,z:mp.z+fzm*.7},b={x:mp.x-fxm*.7,z:mp.z-fzm*.7};resolve(a,.34);resolve(b,.34);mp.x=(a.x+b.x)/2;mp.z=(a.z+b.z)/2;}
 for(const dr of DOORS){if(!dr.open&&sp>0&&Math.hypot(mp.x-dr.x,mp.z-dr.z)<1.5){dr.bash+=dt;pulse(dr,dt,.42,()=>{sfx.slam();sndT=1.2;});if(dr.bash>(dr.barred?7:1.8)){setDoor(dr,true);dr.barred=false;dr.bar.visible=false;sfx.crash();msg('It smashes the door open.',2);}}else if(dr.bash>0)dr.bash=Math.max(0,dr.bash-dt*.5);}
 if(!CAT.monIn){mp.x=Math.max(-H+1.2,Math.min(H-1.2,mp.x));mp.z=Math.max(-H+1.2,Math.min(H-1.2,mp.z));}
 {M.wd=(M.wd||0)+dt;if(M.wdx===undefined){M.wdx=mp.x;M.wdz=mp.z;}if(M.wd>1.4){const mv=Math.hypot(mp.x-M.wdx,mp.z-M.wdz),want=sp>0&&d>1.3&&!(M.eatT>0)&&!(M.pause>0)&&!(M.wind>0)&&!(M.rearT>0);
 if(want&&mv<.45){M.wdn=(M.wdn||0)+1;M.path=null;M.pa=1;M.pt=0;M.detSide=-(M.detSide||1);M.detour=1.1;
  const inC=typeof inCatXZ==='function'&&inCatXZ(mp.x,mp.z);
  if(!inC&&M.wdn>=2){const ci=gi(mp.x),cj=gi(mp.z);if(grid[cj*GN+ci]){const fc=freeCell(ci,cj);if(fc){const nx=-H+(fc[0]+.5)*GS,nz=-H+(fc[1]+.5)*GS;if(Math.hypot(nx-mp.x,nz-mp.z)<3.2){mp.x=nx;mp.z=nz;}}}}
  if(M.wdn>=3){if(M.state==='wander'||M.state==='stalk'||M.state==='ambush'){M.timer=0;const a=R()*6.28;M.target.set(mp.x+Math.cos(a)*10,0,mp.z+Math.sin(a)*10);}else if(M.state==='search'){M.timer=Math.min(M.timer,.5);}}
  if(!inC&&M.wdn>=4){let ok=false;for(let k=0;k<24&&!ok;k++){const a=R()*6.28,r=1+R()*3.5,nx=mp.x+Math.cos(a)*r,nz=mp.z+Math.sin(a)*r;const ci=gi(nx),cj=gi(nz);if(grid[cj*GN+ci])continue;const pth=findPath(nx,nz,M.target.x,M.target.z);if(pth&&(pd0>9||k>12)){mp.x=nx;mp.z=nz;M.path=pth;M.pi=1;M.pt=1.2;M.pgx=M.target.x;M.pgz=M.target.z;ok=true;}}if(ok)M.wdn=1;}
 }else M.wdn=0;M.wd=0;M.wdx=mp.x;M.wdz=mp.z;}}
 M.stuck+=dt;if(M.stuck>.5){const mv=mp.distanceTo(M.last);if(sp>0&&mv<sp*.5*.3&&d>1.5&&!M.path){M.detour=1.1;M.detSide=R()<.5?1:-1;}M.last.copy(mp);M.stuck=0;}
 if(sp>0){const want=Math.atan2(dx,dz);let df=want-mon.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));mon.rotation.y+=df*Math.min(1,dt*(M.state==='hunt'?GH.on?10:7:3.5));}
 if(GH.on&&!HS.on)monBody(mp,dt);
 const prev=M.phase,hunt=M.state==='hunt',wind=M.wind>0;{const ps=wind?3.4:hunt?(M.lunge>0?3.2:2.2):1;pupils.forEach(p=>p.scale.setScalar(ps));}
 // one continuous gait: a slow diagonal crawl that blends into a rotary gallop, never snapping between them
 M.gb=(M.gb===undefined?0:M.gb)+(((hunt&&!wind)?1:0)-(M.gb||0))*Math.min(1,dt*3.2);const gb=M.gb,L=(a,b)=>a+(b-a)*gb;
 M.mv=(M.mv||0)+((sp>0?1:0)-(M.mv||0))*Math.min(1,dt*5);const mv=M.mv;
 M.phase+=step*L(5.4,3.9);const ph=M.phase,pz=M.pause>0&&gb<.5;
 // low, sprawled crawl: elbows and knees out, hands planted ahead, dragging the body; the spine swings side to side like a lizard
 {const sw=L(.44,.62),lf=L(.55,.75);crawlLimb(arms[0],ph,sw,lf);crawlLimb(legs[1],ph+.45,sw*.85,lf*.7);crawlLimb(arms[1],ph+Math.PI,sw,lf);crawlLimb(legs[0],ph+Math.PI+.45,sw*.85,lf*.7);
  const br=Math.sin(elapsed*2.1)*.012,und=Math.sin(ph)*L(.03,.05);
  rig.rotation.set(Math.sin(ph*2)*L(.02,.05)*mv+(1-mv)*br*.6,und*mv,-und*.35*mv+(1-mv)*Math.sin(elapsed*.7)*.02);rig.position.y=(Math.abs(Math.sin(ph*2))*L(.018,.045))*mv+(1-mv)*(.01+br*.5);
  head.position.x=-und*.08*mv;chest.rotation.y=-und*1.7*mv;chest.rotation.z=und*.7*mv;chest.rotation.x=(1-mv)*br*1.4;}
 // head: crawl look-around vs gallop level-and-tilted, blended
 {const chx=pz?-.75:-.45+Math.sin(elapsed*.9)*.1,chy=pz?Math.sin(elapsed*.8)*.9:Math.sin(elapsed*.6)*.5,chz=pz?M.tilt*3.6:M.tilt*.6;
  const ghx=-.8-rig.rotation.x*.95,ghy=M.tilt*.25+(M.lunge>0?M.tw*.3:0),ghz=M.tilt;
  head.rotation.set(L(chx,ghx),L(chy,ghy),L(chz,ghz));
  jaw.rotation.x=L(.25+Math.max(0,Math.sin(elapsed*1.7))*.25,.75+Math.sin(elapsed*23)*.06+(M.lunge>0?.55:0));}
 // head tracks the last thing it heard
 {let rel=Math.atan2(M.target.x-mp.x,M.target.z-mp.z)-mon.rotation.y;rel=Math.atan2(Math.sin(rel),Math.cos(rel));rel=Math.max(-.95,Math.min(.95,rel));
  M.hy=(M.hy||0)+(rel*L(.85,.35)-(M.hy||0))*Math.min(1,dt*(wind?16:4));head.rotation.y+=M.hy;}
 // sudden spasms
 M.jerk=(M.jerk||0)-dt;if(M.jerk<=0){M.jerk=rr(2.5,7);M.jk=.18;M.jd=rr(-1,1);}if(M.jk>0){M.jk-=dt;const q=M.jk/.18;head.rotation.z+=M.jd*.55*q;head.rotation.x+=Math.abs(M.jd)*.25*q;arms[M.jd>0?0:1].rotation.z+=.25*q;}
 // sniffing the ground
 if(M.sniffT>0){M.sniffT-=dt;const q=Math.min(1,M.sniffT*3);head.rotation.x+=(-1.2-head.rotation.x)*q+Math.sin(elapsed*31)*.04;head.rotation.y=Math.sin(elapsed*7)*.3*q+head.rotation.y*(1-q);jaw.rotation.x=.12;rig.rotation.x+=.18*q;}
 // eating
 if(M.eatT>0){const q=Math.min(1,M.eatT*1.5,(M.eatDur-M.eatT+.01)*3);rig.rotation.x+=.28*q;rig.position.y-=.05*q;head.rotation.x+=(-1.25+Math.sin(elapsed*14)*.12+M.tw*.12-head.rotation.x)*q;head.rotation.z+=Math.sin(elapsed*5)*.3*q;
  jaw.rotation.x=.15+Math.abs(Math.sin(elapsed*9))*.7*q;arms[0].rotation.x+=(.5+Math.sin(elapsed*6)*.3)*q;arms[1].rotation.x+=(.5+Math.sin(elapsed*6+2)*.3)*q;arms.forEach(a=>{a.userData.e.rotation.x-=.6*q;});}
 // rear up and listen (only while crawling)
 M.rk=(M.rk||0)+(((M.pause>0||M.rearT>0)&&gb<.5&&!(M.tall>0)&&!(M.wind>0)?1:0)-(M.rk||0))*Math.min(1,dt*3.6);if(M.rk<.004)M.rk=0;let SS=.5*M.rk*(1-gb);
 // wind-up before the charge: freeze, rise, head snaps to the sound, jaw unhinges, everything shakes
 if(wind){const q=1-M.wind/.75;rig.rotation.x=-.32*Math.min(1,q*3);rig.position.y=.18+.08*Math.min(1,q*3);head.rotation.x=-.35+M.tw*.06;head.rotation.z=M.tw*.22;jaw.rotation.x=.2+q*1.05;
  arms.forEach((a,i)=>{a.rotation.x=.25+M.tw*.05;a.rotation.z=(i?-1:1)*.12;a.userData.e.rotation.x=-.35;});legs.forEach(l=>{l.rotation.x=-.2;});}
 if(M.tall>0){M.tall-=dt;const u=TALLT-M.tall;SS=Math.max(standK(u),SS*(1-Math.min(1,u*4)));if(M.state==='hunt'&&M.tall>.34)M.tall=.34;
  // bones cracking on the way up, both hands hitting the floor on the way down
  if(!STD.on){STD.on=1;STD.sl=0;STD.at=rr(2.3,2.9);STD.ai=R()<.5?0:1;STD.ck=0;}if(u>.35&&u<1.7)pulse(STD,dt,.2,()=>{try{smp('snap',.5,{dest:panner,rate:rr(.7,1.3),dur:.1});}catch(e){}});if(M.tall<.06&&!STD.sl){STD.sl=1;try{smp('thud',1.2,{dest:panner,rate:.7});smp('claw',.7,{dest:panner,rate:.9});}catch(e){}if(pd0<9)shakeT=Math.max(shakeT,.35);AP.sq=1.6;}
  // while it is up, one long arm slowly feels the air in front of it
  STD.ak=sst(STD.at,STD.at+.7,u)*(1-sst(STD.at+1.2,STD.at+1.8,u));}else{STD.on=0;STD.ak=0;}
 animBody(dt,gb,mv,ph,wind);if(!wind&&dt>0)animLife(dt,gb,mv,ph);if(!wind){standBody(SS,elapsed);standHead(SS,elapsed);}try{ikPose(gb,mv,ph+.32*Math.sin(ph*2)*(1-gb),wind?0:SS);}catch(e){}
 jaw.rotation.x*=wind?.6:.4;animHead(dt,gb,mv);
 
 M.voice-=dt;if(M.voice<=0){sndT=1.4;if(hunt){M.voice=GH.on?rr(2.8,4.8):rr(1.3,2.2);if(R()<.5){sfx.screech();caption('shrieking');}else{sfx.rattle(.8);caption('clicking');}}else{M.voice=GH.on?rr(9,18):rr(2,5);if(R()<.7){sfx.rattle(.6);caption('clicking');}else{sfx.breath();caption('breathing');}}}
 const pd=Math.hypot(mp.x-P.x,mp.z-P.z);if(M.state==='hunt'&&(M.hd||!GH.on)){if(pd<1.4&&!wallBetween(mp.x,mp.z,P.x,P.z)&&(!P.hidden||Math.hypot(M.target.x-P.x,M.target.z-P.z)<1.7))caught();}
  else if(pd<1.05&&!P.hidden&&mode==='play'&&!wallBetween(mp.x,mp.z,P.x,P.z)){const ux=(P.x-mp.x)/(pd||1),uz=(P.z-mp.z)/(pd||1);P.x=mp.x+ux*1.12;P.z=mp.z+uz*1.12;resolve(P,.38);shakeT=Math.max(shakeT,.25);
   if((M.bumpT||0)<=0){M.bumpT=2.5;M.jk=.18;M.jd=R()<.5?-1:1;try{sfx.sniff();}catch(e){}
    if(!GH.on&&(M.state==='search'||M.state==='ambush')){M.state='hunt';M.target.set(P.x,0,P.z);M.wind=.9;M.path=null;caption('it felt you');msg('It brushed against you — and it NOTICED. RUN!',2.5);}
    else{M.pause=Math.max(M.pause||0,.8);caption('it brushed past you');if(!TH.bump){TH.bump=1;msg('It brushed right past you… it does not know you are here. Do not make a sound.',4);}}}}
  M.bumpT=(M.bumpT||0)-dt;return pd;
}
function updDeath(dt){M.deadT+=dt;const t=M.deadT,mp=mon.position;let jn=0;const j=()=>sn(t*11,(jn++)*1.37),all=arms.concat(legs);
 if(t<1.6){if(killWay==='gun'){rig.rotation.set(-.38+j()*.18,j()*.3,j()*.35);rig.position.y=.12;head.rotation.set(-.7+j()*.3,j()*.8,j()*.6);jaw.rotation.x=1.1;arms[0].rotation.set(-1.2+j()*.5,.4,0);arms[1].rotation.set(-1.2+j()*.5,-.4,0);if(R()<dt*14)bleed(mp.x,.7,mp.z,5,1.8);}
  else{rig.rotation.set(j()*.5,j()*.5,j()*.6);rig.position.y=.18+j()*.08;head.rotation.set(j(),j(),j());jaw.rotation.x=.75+j()*.3;all.forEach(a=>{a.rotation.set(j()*.8,j()*.6,0);a.userData.e.rotation.x=j();});flashT=Math.max(flashT,.13);spark.material.opacity=1;if(R()<dt*8)bleed(mp.x,.5,mp.z,2,1);}}
 else{const k=Math.min(1,dt*4);rig.rotation.x+=(0-rig.rotation.x)*k;rig.rotation.y+=(0-rig.rotation.y)*k;rig.rotation.z+=(1.5-rig.rotation.z)*k;rig.position.y+=(.22-rig.position.y)*k;
  const tw=t<6?Math.max(0,Math.sin(t*2.1))**8*sn(t*9,3)*.5:0;arms[0].rotation.set(-.4+tw,-.9,0);arms[1].rotation.set(-.4-tw,.9,0);legs[0].rotation.set(.3,.5+tw,0);legs[1].rotation.set(.3,-.5,0);all.forEach(a=>a.userData.e.rotation.x+=(-1.1-a.userData.e.rotation.x)*k);head.rotation.x+=(.3-head.rotation.x)*k;head.rotation.y+=tw;jaw.rotation.x=.7;
  pool.visible=true;pool.position.set(mp.x,.03,mp.z);const s=Math.min(1.9,(t-1.6)*.35);pool.scale.set(s,s*.8,1);}
}
function caught(){if(GH.on&&!HS.on&&mode==='play'&&!PUN.kill&&wallBetween(mon.position.x,mon.position.z,P.x,P.z))return;wtOff();if(GH.on&&GH.safeIn&&!HS.on)return;if(mode!=='play'&&mode!=='drive')return;if(TUT.on){tutCaught();return;}if(P.bless&&mode==='play'){P.bless=false;P.blessUsed=true;ALT.forEach(a=>{a.g.material.opacity=0;});flashT=.9;M.stun=5;const mx=mon.position.x-P.x,mz=mon.position.z-P.z,md=Math.hypot(mx,mz)||1;if(GH.on){const c=clearSpot(P.x,P.z,mx/md,mz/md,5);mon.position.set(c.x,0,c.z);}else{mon.position.x=P.x+mx/md*5;mon.position.z=P.z+mz/md*5;resolve(mon.position,.48);}M.state='search';M.center.set(P.x,0,P.z);M.target.copy(M.center);M.timer=5;M.path=null;try{sfx.screech();tone({f:784,g:.1,dur:1.5});}catch(e){}msg('The candlelight FLARES out of you — it shrieks and lets go! (The blessing is used up.) RUN.',4);return;}DEATHP={x:P.x,z:P.z};const CH0=mode==='play'&&GH.on&&!HS.on&&P.hidden&&P.hidden.gh?P.hidden:null;if(mode==='play'&&!CH0&&!PDU&&R()<.2&&!D.practice&&!VB.on&&!MOD.endless&&!MOD.one){PDU=1;startPD();return;}P.hidden=null;bfog.visible=false;{const f=$('face');f.style.display='none';f.className='fx';}if(CH0){splatDone=false;$('msg').style.opacity=0;$('prompt').style.display='none';$('down').style.display='none';gunFP.visible=false;$('obj').textContent='';$('mini').style.display='none';ghost.visible=false;P.h=1.5;window.__SCF=null;DIE.hd=CH0;M.insp=null;LB.on=0;startDie();duck(.8);return;}LB.on=0;mode='scare';scareT=0;splatDone=false;window.__SCF=null;SPRE=.4;duck(.4);$('msg').style.opacity=0;$('prompt').style.display='none';}
let SPRE=0;function scareBoom(){SPRE=0;if(DK.t>0)duckEnd();sfx.scare();smp('sting',1.3,{fix:1});camKick(17,1,.42);try{if(!EZ1&&!SHF.say)eliCry('get',{flat:1,g:1.2,at:.1});}catch(e){}try{const d=distN||master;vox({f:rr(300,400),f2:rr(1000,1400),dur:1.4,g:.55,a:.003,vib:43,vd:220,fm:[900,2400],q:2,dest:d});nz({f:1100,q:.4,g:1,dur:.5,a:.001,dest:d});}catch(e){}jsFlash(1);
 P.yaw=openYaw(2);const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);window.__SCF=[fx,fz];mon.position.set(P.x+fx*1.9,0,P.z+fz*1.9);mon.rotation.y=Math.atan2(-fx,-fz);try{const d=distN||master;for(let i=0;i<4;i++)vox({f:rr(480,700),f2:rr(1200,1700),dur:1.7,g:.42,a:.004,vib:28+i*8,vd:280,fm:[1000,2600],q:2,at:i*.03,dest:d});tone({type:'sawtooth',f:2400,f2:700,g:.25,dur:1.4,a:.005});vox({f:140,f2:70,dur:1.3,g:.6,a:.02,fm:[500,1100],q:3,br:.9,at:.75,dest:d});nz({type:'lowpass',f:200,g:1.2,dur:.4,a:.001,at:.12});}catch(e){}shakeT=1.4;
 rig.rotation.set(-1,0,0);rig.position.set(0,.06,0);arms[0].rotation.set(-.9,.5,0);arms[1].rotation.set(-.9,-.5,0);arms.forEach(a=>a.userData.e.rotation.x=-.3);jaw.rotation.x=1.1;
 P.h=1.5;$('msg').style.opacity=0;$('prompt').style.display='none';$('down').style.display='none';gunFP.visible=false;$('obj').textContent='';$('mini').style.display='none';ghost.visible=false;}
/* ---------- impact effects: one small particle pool, one draw call ---------- */
let HSTOP=0;const JN=140,JPOS=new Float32Array(JN*3),JCOL=new Float32Array(JN*3),JP=[];for(let i=0;i<JN;i++){JPOS[i*3+1]=-50;JP.push({t:0,l:1,x:0,y:0,z:0,g:0,r:0,gr:0,b:0});}
const JG=new T.BufferGeometry();JG.setAttribute('position',new T.BufferAttribute(JPOS,3));JG.setAttribute('color',new T.BufferAttribute(JCOL,3));
const JPT=new T.Points(JG,new T.PointsMaterial({size:.042,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,map:tex(32,(x,s2)=>{x.clearRect(0,0,s2,s2);const q=x.createRadialGradient(s2/2,s2/2,0,s2/2,s2/2,s2/2);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,s2,s2);},0)}));JPT.frustumCulled=false;JPT.visible=false;scene.add(JPT);let JI=0,JLIVE=0;
// kind: 0 dust, 1 sparks, 2 pickup glint
function puff(x,y,z,n,pw,kind){for(let k=0;k<n;k++){JI=(JI+1)%JN;const q=JP[JI],c=[[.17,.14,.10],[1,.62,.2],[.95,.78,.42]][kind||0],v=rr(.6,1.1);JPOS[JI*3]=x+rr(-.05,.05);JPOS[JI*3+1]=y;JPOS[JI*3+2]=z+rr(-.05,.05);q.l=q.t=kind===1?rr(.25,.6):rr(.45,.9);q.x=rr(-1,1)*pw;q.y=rr(.3,1.2)*pw;q.z=rr(-1,1)*pw;q.g=kind===1?9:kind===2?-.6:1.6;q.r=c[0]*v;q.gr=c[1]*v;q.b=c[2]*v;}JLIVE=1;JPT.visible=true;}
function juiceTick(dt){if(!JLIVE)return;let any=0;for(let i=0;i<JN;i++){const q=JP[i];if(q.t<=0)continue;q.t-=dt;const a=Math.max(0,q.t/q.l);q.y-=q.g*dt;JPOS[i*3]+=q.x*dt;JPOS[i*3+1]=Math.max(.02,JPOS[i*3+1]+q.y*dt);JPOS[i*3+2]+=q.z*dt;JCOL[i*3]=q.r*a;JCOL[i*3+1]=q.gr*a;JCOL[i*3+2]=q.b*a;if(q.t>0)any=1;else JPOS[i*3+1]=-50;}JG.attributes.position.needsUpdate=true;JG.attributes.color.needsUpdate=true;JLIVE=any;JPT.visible=!!any;}
function buzz(ms){try{if(isTouch&&OPT.shake!==false&&navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
function pop(id,c){const e=$(id);if(!e)return;e.classList.remove(c);void e.offsetWidth;e.classList.add(c);}
function hurt(){pop('hurt','go');shakeT=Math.max(shakeT,.7);HSTOP=.05;buzz([60,40,60]);}
function uiTick(up){try{if(actx&&actx.state==='running'){tone({type:'triangle',f:up?520:360,f2:up?700:250,g:.12,dur:.06});nz({f:2600,q:3,g:.07,dur:.025});}}catch(e){}buzz(6);}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,summary');if(b&&b.id!=='sndt')uiTick(1);});
// the counters: whatever goes up gets a pop, a glint where you stand and a small sound
const CNT={};function cntJuice(){const v={kc:keys,gc:gens,pc:inv.pages,hand:stones+inv.ammo+(inv.bottle||0)+(inv.energy||0)+(inv.trap||0)+(inv.box||0)+(inv.flare||0)+(inv.salt||0)};const live=mode==='play'&&elapsed>.5;for(const k in v){if(live&&CNT[k]!==undefined&&v[k]>CNT[k]&&v[k]-CNT[k]<9){pop(k,'pop');const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);puff(P.x+fx*.9,1.05,P.z+fz*.9,k==='gc'?26:12,k==='gc'?1.8:.7,k==='gc'?1:2);buzz(k==='hand'?12:[20,30,40]);try{if(k==='gc')shakeT=Math.max(shakeT,.35);else if(k!=='hand')[660,990].forEach((f,i)=>tone({type:'triangle',f:f,g:.09,dur:.35,at:i*.07,dest:wet}));}catch(e){}if(k==='pc')pop('pgfly','go');}CNT[k]=v[k];}}
function sn(t,s){return Math.sin(t+s)*.5+Math.sin(t*2.31+s*1.7)*.3+Math.sin(t*4.73+s*2.9)*.2;}
function bodyResolve(){const mp=mon.position;if(UG&&UG.on)return;for(let it=0;it<2;it++){const fx=Math.sin(mon.rotation.y),fz=Math.cos(mon.rotation.y);
 if(GH.on)monRes(mp);else{for(const k of [.78,-.72,.4,-.35]){const q={x:mp.x+fx*k,z:mp.z+fz*k},ox=q.x,oz=q.z;resolve(q,.3);mp.x+=q.x-ox;mp.z+=q.z-oz;}resolve(mp,.48);}}}
function yawRoom(a,far){const fx=-Math.sin(a),fz=-Math.cos(a);let d=.45;for(;d<=far;d+=.15)if(blocked(P.x+fx*d,P.z+fz*d,d<.8?.3:.55))break;return d;}
// the way to face so the whole monster fits in front of you: as near to where you look as the walls allow
function openYaw(dist){const far=Math.max(dist+.9,2.7);let b=P.yaw,bl=yawRoom(b,far);if(bl>=far)return b;let bs=bl;for(let i=1;i<=12;i++)for(const sg of [1,-1]){const a=P.yaw+sg*i*.26,l=yawRoom(a,far),s=Math.min(l,far)-i*.03;if(l>=far)return a;if(s>bs){bs=s;b=a;}}return b;}
function updScare(dt){if(SPRE>0){SPRE-=dt;lamp.intensity*=.9+Math.random()*.16;camera.fov+=dt*9;camera.updateProjectionMatrix();if(SPRE<=0)scareBoom();return;}scareT+=dt;const sh=.05+scareT*.07;if(window.__SCF&&mode==='scare'){const pre=Math.min(1,scareT/.12),k0=Math.max(0,Math.min(1,(scareT-.1)/.3)),k=k0*k0*(3-2*k0),dd=scareT<.1?1.9+.2*Math.sin(pre*Math.PI*.5):2.1-k*1.38;mon.position.set(P.x+window.__SCF[0]*dd,Math.sin(k0*Math.PI)*.16,P.z+window.__SCF[1]*dd);}mon.updateMatrixWorld(true);
 camera.position.set(P.x+sn(scareT*17,1)*sh,P.h+sn(scareT*19,2)*sh-Math.max(0,scareT-.7)*.5,P.z+sn(scareT*16,3)*sh);
 head.rotation.set(0,0,0);head.lookAt(camera.position);head.rotateZ(sn(scareT*24,4)*.14);head.getWorldPosition(hp);
 camera.lookAt(hp.x,hp.y-.03,hp.z);camera.fov+=(34-camera.fov)*Math.min(1,dt*9);camera.updateProjectionMatrix();
 jaw.rotation.x=Math.min(.42,-.5+scareT*4.5)+Math.sin(scareT*37)*.04;head.scale.setScalar(.8+.22*Math.min(1,scareT/.5));rig.position.y=.06+Math.sin(scareT*13)*.02;try{grabPose(Math.hypot(mon.position.x-P.x,mon.position.z-P.z),P.h-mon.position.y,scareT);}catch(e){}lamp.intensity=1.5+sn(scareT*14,6)*.6;
 $('danger').style.opacity=Math.min(1,scareT*3);{const el=jsOverlay();el.style.opacity=(.65+.35*Math.sin(scareT*20))*Math.max(.3,1-scareT);camera.rotation.z+=sn(scareT*8,7)*.05*(1+scareT*1.5);}
 
 if(scareT>1.15&&mode==='scare')startDie();
}
function doDead(){if(mode!=='tear')return;plStop();$('sub').style.opacity=0;try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}let endl=null;stat('deaths',1);saveStats();if(MOD.endless&&!dbgUsed){let b=0;try{b=+localStorage.getItem('crawler_endless')||0;}catch(e){}if(elapsed>b){try{localStorage.setItem('crawler_endless',Math.round(elapsed));}catch(e){}}endl=()=>{$('deadsub').textContent='ENDLESS — you lasted '+Math.floor(elapsed/60)+':'+String(Math.floor(elapsed%60)).padStart(2,'0')+'.  Best: '+Math.floor(Math.max(b,elapsed)/60)+':'+String(Math.floor(Math.max(b,elapsed)%60)).padStart(2,'0');};}mode='dead';wake=night<maxN();if(!wake){try{localStorage.removeItem('crawler_save');}catch(e){}}$('deadh').textContent=window.__rip?(wake?'NIGHT '+night+' — YOU LOOKED':'YOU LOOKED'):wake?'NIGHT '+night+' — YOU DIED':'YOU DIED';$('retry').textContent=wake?'WAKE UP':'START OVER';$('deadsub').textContent=(wake?(GH.on?'You wake up in the house. You still have everything you found. ':'You wake at the gate, whole again, with everything you found. ')+''+(maxN()-night)+(maxN()-night>1?' nights':' night')+' left.  ':'There are no more nights.  ')+(window.__rip?'It was right behind you the whole time. When it tells you to look… DON\'T.':['It heard you.','Too loud.','It never saw you. It didn\'t need to.','Next time, don\'t run.'][(R()*4)|0])+(GH.on?'  Found: '+GH.c+' / 6':'');if(endl)endl();$('dead').style.display='flex';showReplay();window.__rip=false;setTimeout(dieClear,60);}
function win(route){if(mode==='cut'||mode==='win')return;if(MOD.endless&&route!=='nuke'){if(!TH.endl||elapsed-TH.endl>8){TH.endl=elapsed;msg('ENDLESS — there is no way out. Only how long you last.',3);}return;}if(dawnOn&&route==='gate')route='dawn';try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}$('mini').style.display='none';$('obj').textContent='';P.hidden=null;
 const alive=!monDead,shots=endingShots(route,alive);playCut(shots,()=>{pl.visible=false;voss.visible=false;cleanupNuke();showWin(route);});}
function cleanupNuke(){if(nukeG){scene.remove(nukeG);nukeG=null;}scene.fog.density=.05;}
let nukeG=null;

const cutL=new T.PointLight(0xffb070,0,11,1.3);function cutLight(x,y,z,i,c){cutL.position.set(x,y,z);cutL.intensity=i;cutL.color.setHex(c||0xffb070);}
{const sk=$('skip');['click','touchstart'].forEach(ev=>sk.addEventListener(ev,e=>{e.preventDefault();e.stopPropagation();if(mode==='cut')skipCut();},{passive:false}));}
// the opening: Voss locks you in
function introCut(done){const v=voss.userData,p=pl.userData,G=-H,mp=mon.position.clone(),mr=mon.rotation.y;let ph=0;const vis=()=>{voss.visible=true;pl.visible=false;};
 const hv=o=>{if(v.shovel)v.shovel.visible=o;},vface=()=>{v.hd.rotation.set(.02,0,0);voss.rotation.set(0,0,0);};
 const clean=()=>{voss.visible=false;pl.visible=false;hv(true);p.face.fear=0;p.face.mouth=0;mon.position.copy(mp);mon.rotation.y=mr;rig.rotation.set(0,0,0);rig.position.set(0,0,0);head.rotation.set(-.45,0,0);p.hd.rotation.set(.04,0,0);};
 playCut([
  {dur:5.5,fi:1.4,sub:'Hollow Rest Cemetery.  11:42 PM.',start(){vis();hv(false);voss.position.set(.25,0,G-.75);vface();voss.rotation.y=0;gateL.rotation.y=0;gateR.rotation.y=0;[1.2,2.1,2.7,3.6].forEach(a=>setTimeout(()=>{if(CUT)try{sfx.clunk();}catch(e){}},a*1000));},
   cam(k,t){v.la.rotation.x=.55+Math.sin(t*5)*.12;v.ra.rotation.x=.5+Math.sin(t*5+1.6)*.14;v.la.rotation.z=-.25;v.ra.rotation.z=.25;v.hd.rotation.set(.3,Math.sin(t*.9)*.08,0);cutLight(1.4,2.1,G+1.6,1.5);camMove([5.5,4.6,G+13],[1.3,1.75,G+3.6],[0,1.6,G],[.15,1.35,G-.6],k);}},
  {dur:5.2,fov:34,sub:'VOSS: “Whatever you hear tonight… do not answer it.”',start(){vis();voss.position.set(.25,0,G-.75);v.talk=3.6;try{vossVoice('Whatever you hear tonight, do not answer it.');}catch(e){}},
   cam(k,t){v.hd.rotation.set(-.06+Math.sin(t*1.1)*.03,.12-k*.1,Math.sin(t*.8)*.05);cutLight(-.5,1.25,G+.55,1.1,0xff9a50);camMove([.46,1.60,G+.62],[.36,1.62,G+.22],[.25,1.60,G-.7],[.25,1.61,G-.7],k);},end(){v.la.rotation.z=0;v.ra.rotation.z=0;}},
  {dur:4.6,fov:38,sub:'He does not look back.',start(){voss.visible=true;hv(true);voss.position.set(.6,0,G-3);voss.rotation.y=Math.PI;pl.visible=true;pl.position.set(-.5,0,G+3.2);pl.rotation.set(0,Math.PI,0);p.hd.rotation.set(0,0,0);},
   cam(k,t,dt){ph+=dt*4.6;vossWalk(ph);voss.position.z=G-3-t*1.05;voss.rotation.y=Math.PI;p.la.rotation.x=1.5;p.ra.rotation.x=1.2;cutLight(.4,2,G-1.4,.7,0x9fb4ff);camMove([.35,1.72,G+5.4],[.2,1.7,G+4.9],[.1,1.45,G-2],[.2,1.35,G-4],k);}},
  {dur:5,fov:30,sub:'Click.   Click.   Click.',start(){voss.visible=false;pl.visible=true;pl.position.set(-.5,0,G+3.2);pl.rotation.set(0,0,0);p.face.fear=0;p.face.mouth=0;[.9,1.35,1.8,2.7,3.0].forEach(a=>setTimeout(()=>{if(CUT)try{nz({f:rr(1700,2500),q:7,g:.35,dur:.05,dest:wet});}catch(e){}},a*1000));},
   cam(k,t){const a=Math.max(0,Math.min(1,(t-1)/.35));p.hd.rotation.set(-.02,.75*a*(t<2.9?1:1-Math.min(1,(t-2.9)/.2)*1.7),0);p.face.fear=Math.min(1,Math.max(0,t-1)*1.6);p.face.mouth=Math.min(.3,Math.max(0,t-2.6)*.4);p.la.rotation.x=1.5;p.ra.rotation.x=1.2;cutLight(.25,1.35,G+4.1,.8);camMove([-.35,1.62,G+4.75],[-.42,1.63,G+4.35],[-.5,1.6,G+3.2],[-.5,1.61,G+3.2],k);}},
  {dur:5.4,fo:0,fov:46,sub:'It cannot see you.',sub2:'It can hear everything.',start(){p.face.fear=1;p.face.mouth=.15;pl.position.set(.3,0,G+3.2);pl.rotation.set(0,.4,0);rig.rotation.set(0,0,0);rig.position.set(0,0,0);},
   cam(k,t,dt){const X=-4.6+Math.min(t,3.1)*1.45;mon.position.set(X,0,G+9.5);mon.rotation.y=Math.PI/2;if(t<3.1){M.phase+=dt*7;ikPose(0,1,M.phase,0);head.rotation.set(-.35,Math.sin(t*2)*.3,0);jaw.rotation.x=.1;}else{const a=Math.min(1,(t-3.1)/.12);head.rotation.set(-.2,-1.5*a,.6*a);jaw.rotation.x=.1+Math.max(0,t-4)*.35;if(!CUT.sn){CUT.sn=1;try{nz({f:1900,q:5,g:.6,dur:.09});}catch(e){}}}
    cutLight(-1.2,1.5,G+12.2,1.0,0xa8bcff);camMove([-.9,.42,G+14.6],[-.6,.5,G+13.9],[-.4,.8,G+7],[-.1,.75,G+7],k);}},
  {dur:.75,fi:0,fo:.12,fov:52,start(){pl.visible=false;if(SCARE>.6)try{sfx.scare();}catch(e){}},cam(k,t){const q=Math.min(1,t/.2);cutLight(-.6,1.1,G+13.6,1.6,0xffc0a0);rig.rotation.set(-.5,0,0);head.rotation.set(.15,0,.3);jaw.rotation.x=1;mon.rotation.y=0;mon.position.set(-.6,-.35,G+9.5+q*2.35);camAt([-.6+Math.sin(t*50)*.02,.75,G+13.9],[-.6,.72,G+10]);}}
 ],()=>{clean();done();});}
// you wake up: somebody is looking down at you
// in the house: you come to on the floor. Something is leaning over you. You blink, and it is gone
let WKN=0;const deathsN=()=>WKN;function ghWakeUp(){const x=P.x,z=P.z,back=mon.position.clone(),ry=mon.rotation.y,end=()=>{mon.position.copy(back);mon.position.y=0;mon.rotation.y=ry;rig.rotation.set(0,0,0);chest.rotation.set(0,0,0);M.last.copy(back);mode='play';lockPointer();applyNight(true);};
 const cp=corpses.filter(c=>c.g.visible&&Math.hypot(c.g.position.x-x,c.g.position.z-z)<3);cp.forEach(c=>{c.g.visible=false;});
 const lid=t=>t<.6?1:t<1.1?1-(t-.6)/.5*.75:t<1.4?.25+(t-1.1)/.3*.75:t<1.9?1-(t-1.4)/.5:t<3.1?0:t<3.22?(t-3.1)/.12:t<3.5?1:Math.max(0,1-(t-3.5)/.35);
 let wk=0;playCut([{dur:7.6,fi:0,fo:.25,fov:64,sub:'',start(){mon.visible=true;try{sfx.breath();}catch(e){}hvSay&&0;},cam(k,t){const on=t<3.2,dx=-Math.sin(P.yaw),dz=-Math.cos(P.yaw);if(on){mon.position.set(x+dx*1.75,0,z+dz*1.75);mon.rotation.y=Math.atan2(-dx,-dz);poseRear(.32,t*.8);head.rotation.set(.75,Math.sin(t*1.3)*.1,Math.sin(t*.9)*.18);jaw.rotation.x=.25+.2*Math.max(0,Math.sin(t*2.2));}else mon.position.copy(back);cutLight(x-dz*.7+dx*.4,1.25,z+dx*.7+dz*.4,on?.95:.5,0xffc890);if(t>3.75&&!wk){wk=1;try{sfx.groan&&0;}catch(e){}WKN=((WKN||0)%4)+1;plSay('y_wake'+(deathsN()<2?1:WKN),1);}const q=on?0:t-3.3,r=on?0:sst(.5,2,q),b=on?0:Math.exp(-Math.max(0,q-.4)*1.1)*Math.sin(q*5)*.05,yw=on?0:sst(1.6,2.3,q)*.75-sst(2.7,3.6,q)*1.35+sst(3.8,4.3,q)*.6,c=Math.cos(yw),s0=Math.sin(yw),lx=dx*c+dz*s0,lz=dz*c-dx*s0;camAt([x-dx*.3,.3+r*.62+b,z-dz*.3],[x-dx*.3+lx*(1.05+r*2),1.35-r*.45-sst(1.2,1.6,q)*(1-sst(1.9,2.4,q))*.5,z-dz*.3+lz*(1.05+r*2)]);if(!on)camera.rotateZ(b*1.5+.1*(1-r));}}],end);
 const s=CUT&&CUT.shots[0];if(s){s.fi=0;s.fo=0;s.lid=lid;}}
function wakeCut(done){const v=voss.userData,x=P.x,z=P.z;if(v.shovel)v.shovel.visible=false;
 const lid=t=>t<.5?1:t<.95?1-(t-.5)/.45*.8:t<1.25?.2+(t-.95)/.3*.8:t<1.7?1-(t-1.25)/.45:t<3?0:t<3.15?(t-3)/.15:t<3.45?1:Math.max(0,1-(t-3.45)/.3);
 const fin=()=>{voss.visible=false;voss.rotation.set(0,0,0);v.hd.rotation.set(.12,0,0);v.pose=0;if(v.ch)v.ch.rotation.x=.1;if(v.shovel)v.shovel.visible=true;done();};
 if(EZ1){if(v.shovel)v.shovel.visible=true;done();return;}
 playCut([{dur:4.6,fi:0,fo:.25,fov:62,sub:'',start(){voss.visible=true;voss.position.set(x,0,z-.72);voss.rotation.set(0,0,0);try{sfx.breath();}catch(e){}},
  cam(k,t){v.pose=1;if(v.ch)v.ch.rotation.x=1.0;v.hd.rotation.set(.12,Math.sin(t*.9)*.06,.12);v.la.rotation.x=1;v.ra.rotation.x=1;if(t>3.05)voss.visible=false;cutLight(x+.55,.75,z+.1,t>3.05?.25:.8);voss.updateMatrixWorld(true);v.hd.getWorldPosition(cv1);camAt([x+.12,.42,z+.12],[cv1.x,cv1.y+.10,cv1.z+.03]);}}],fin);
 const s=CUT&&CUT.shots[0];if(s){s.fi=0;s.fo=0;s.lid=lid;}}
function endingShots(route,alive){const sh=[];let ph=0;
 if(route==='answer'){const B=BELL,sit=(t,b)=>{poseRear(.1,t*.5);head.rotation.set(.5*b,Math.sin(t*.7)*.12,.15);jaw.rotation.x=.12;},swing=t=>{bellMesh.rotation.z=Math.sin(t*2.6)*.5*Math.exp(-t*.18);},stand=()=>{pl.visible=true;pl.position.set(B.x-1.7,0,B.z+1.5);pl.rotation.set(0,Math.PI/2,0);const f=pl.userData.face;if(f){f.fear=.5;f.mouth=0;}};
  sh.push({dur:6.5,sub:'You put the silver back inside the bell. And you ring it.',sub2:'One coin. Two hundred years late.',start(){stand();voss.visible=false;mon.visible=false;girl.visible=false;try{sfx.bell();}catch(e){}hvPlay('You put the silver back inside the bell. And you ring it.',{quiet:1});},cam(k,t){swing(t);cutLight(B.x-.6,1.9,B.z+2.4,1.1);camMove([B.x+3,1.2,B.z+4.4],[B.x+1.4,1.7,B.z+3.4],[B.x-.6,1.5,B.z+.6],[B.x-.3,2,B.z],k);}});
  sh.push({dur:6.5,sub:'It comes. It always comes.',sub2:'This time, you do not run.',start(){mon.visible=true;hvPlay('It comes. It always comes. This time, you do not run.',{quiet:1});},cam(k,t,dt){const z=Math.max(B.z+1.5,B.z+17-t*3.6);mon.position.set(B.x+1.5,0,z);if(z>B.z+1.6){M.phase+=dt*13;animGallop(M.phase);mon.rotation.y=Math.PI;}else{mon.rotation.y=-Math.PI/2-.1;sit(t,.2);}cutLight(B.x-.4,1.8,B.z+3,1.1);camMove([B.x-3.2,1.5,B.z-1.6],[B.x-2.9,1.6,B.z-1.2],[B.x+.6,1,B.z+5],[B.x+.4,1,B.z+2],k);}});
  sh.push({dur:7,fov:44,sub:'“Why did nobody come?”',start(){mon.rotation.y=-Math.PI/2;mon.position.set(B.x+1.5,0,B.z+1.5);hvPlay('Why did nobody come?',{quiet:1});},cam(k,t){sit(t,.1);const q=Math.max(0,Math.sin(t*2));if(arms[0])arms[0].rotation.x=.5+q*.5;cutLight(B.x-.5,1.5,B.z+2.7,1);camMove([B.x-1.6,1.25,B.z+2.5],[B.x-.7,1.1,B.z+2.2],[B.x+1.2,.9,B.z+1.5],[B.x+1.2,.95,B.z+1.5],k);}});
  sh.push({dur:11.5,fov:44,sub:'“I heard you, Abel. I heard you for nine nights. They paid me not to answer.”',sub2:'“I am sorry. I am here now. And I hear you too, Elias.”',start(){hvPlay('I heard you, Abel. I heard you for nine nights. They paid me not to answer. I am sorry. I am here now. And I hear you too, Elias.',{quiet:1});},cam(k,t){sit(t,.35);const f=pl.userData.face;if(f)f.mouth=.08+.12*Math.abs(Math.sin(t*7))*(t<10?1:0);cutLight(B.x-.4,1.8,B.z+2.9,1.1);camMove([B.x+.5,1.5,B.z+2.9],[B.x-.1,1.6,B.z+2.5],[B.x-1.7,1.55,B.z+1.5],[B.x-1.7,1.6,B.z+1.5],k);}});
  sh.push({dur:8,sub:'“Papa? You can stop now. Somebody came.”',start(){girl.visible=true;girl.position.set(B.x+.35,0,B.z+.55);girl.rotation.set(0,.9,0);hvPlay('Papa? You can stop now. Somebody came.',{quiet:1});},cam(k,t){sit(t,.35+k*.75);mon.position.y=-k*.12;cutLight(B.x,1.7,B.z+3,1.1,0xffd0a0);camMove([B.x-1.1,1,B.z+4],[B.x-.6,.9,B.z+3.4],[B.x+.8,.8,B.z+1.1],[B.x+.9,.7,B.z+1.1],k);},end(){girl.visible=false;}});
  sh.push({dur:7.5,sub:'“Thank you.”',sub2:'Dawn. Nothing is clicking. Nothing is hungry.',start(){dawnOn=true;dawnDome.visible=true;mon.visible=false;mon.position.y=0;hvPlay('Thank you.',{quiet:1});},cam(k,t){cutLight(B.x-2,3,B.z+4,.6,0xffc890);camMove([B.x-3.4,1.3,B.z+5.4],[B.x-4.6,2.8,B.z+8],[B.x-.5,1.5,B.z],[B.x-.5,1.6,B.z],k);}});
  sh.push({dur:7,sub:'The gate is open. There was never a chain on it for you.',sub2:'Only a coin.',start(){pl.position.set(0,0,-H+6);pl.rotation.set(0,Math.PI,0);gateL.rotation.y=1.45;gateR.rotation.y=-1.45;hvPlay('The gate is open. There was never a chain on it for you. Only a coin.',{quiet:1});},cam(k,t,dt){ph+=dt*5;plWalk(ph);pl.position.z=-H+6-t*1.5;camMove([.8,1.7,-H+11],[.4,3.4,-H+12],[0,1.3,-H+3],[0,1.2,-H-8],k);}});
  return sh;}
 if(route==='gate'||route==='dawn'){const dawn=route==='dawn';
  sh.push({dur:6,sub:dawn?'Six o’clock. Grey light over Hollow Rest.':'You run.',start(){pl.visible=true;pl.position.set(0,0,-H+4);pl.rotation.set(0,Math.PI,0);if(dawn){voss.visible=true;voss.position.set(2,0,-H-2.5);voss.rotation.y=-.6;}if(alive){mon.visible=true;mon.position.set(-3,0,-H+20);}},
   cam(k,t,dt){ph+=dt*6;plWalk(ph);pl.position.z=-H+4-k*13;camMove(dawn?[0,3,-H+16]:[5,2.3,-H-14],dawn?[0,13,-H+26]:[4,2.6,-H-15],[0,1.2,-H+1],[0,1,-H-6],k);
    if(alive){mon.position.z=Math.min(-H+1.3,-H+20-t*4.6);mon.position.x=-3+t*.6;M.phase+=dt*16;animGallop(M.phase);mon.rotation.y=Math.PI;}
    if(!dawn&&t>2.6&&t<3.6){const g=1.45*(1-(t-2.6));gateL.rotation.y=Math.max(0,g);gateR.rotation.y=-Math.max(0,g);if(!CUT.cl&&t>3.3){CUT.cl=1;sfx.crash();}}}});
  if(alive&&!dawn)sh.splice(0,0,{dur:3,fov:42,sub:'Do not look back.',start(){pl.visible=true;pl.rotation.set(0,Math.PI,0);mon.visible=true;const f=pl.userData.face;if(f){f.fear=1;f.mouth=.55;}},cam(k,t,dt){ph+=dt*11;plWalk(ph);const z=-H+22-t*5.2;pl.position.x=0;pl.position.z=z;M.phase+=dt*17;animGallop(M.phase);mon.rotation.y=Math.PI;mon.position.set(.9+Math.sin(t*3)*.3,0,z+5.2-t*.7);head.rotation.set(-.3,Math.sin(t*9)*.15,0);jaw.rotation.x=.6;cutLight(-.8,1.8,z-1.6,1.1);camAt([-.55,1.55,z-2.3],[.25,1.25,z+1]);},end(){const f=pl.userData.face;if(f){f.mouth=.2;}}});
  if(alive)sh.push({dur:4.5,sub:dawn?'Behind the bars, something drags itself back toward the chapel.':'It hits the iron and stops. It cannot follow you. Not yet.',start(){mon.position.set(0,0,-H+1.4);mon.rotation.y=Math.PI;gateL.rotation.y=dawn?1.45:0;gateR.rotation.y=dawn?-1.45:0;},cam(k,t){poseRear(Math.min(1,t*1.5),t);camMove([1.8,.6,-H-3.2],[1.2,.9,-H-2.6],[0,1.4,-H+1.4],[0,1.7,-H+1.4],k);}});
  else sh.push({dur:4,sub:'Behind you, nothing moves among the graves.',cam(k){camMove([0,2,-H-2],[0,6,-H-4],[0,1,-H+20],[0,1,-H+30],k);}});
  sh.push({dur:5,sub:dawn?'Voss cannot look at you. You walk past him into the morning.':'You do not stop running until you see streetlights.',start(){pl.position.set(0,0,-H-5);pl.rotation.set(0,Math.PI,0);},cam(k,t,dt){ph+=dt*6;plWalk(ph);pl.position.z=-H-5-k*6;camMove([3.4,2.1,-H-13.5],[3,2.6,-H-15],[0,1.2,-H-6],[0,1.4,-H-11],k);}});}
 else if(route==='tunnel'){
  sh.push({dur:4,sub:'The hatch drops shut above you.',start(){pl.visible=true;pl.position.set(HATCH.x,0,HATCH.z);pl.rotation.set(0,-Math.PI/2,0);},cam(k){pl.position.y=-k*1.9;camMove([CH.x-1.6,1.5,CH.z+2.6],[CH.x-1,1.2,CH.z+2.2],[HATCH.x,.3,HATCH.z],[HATCH.x,0,HATCH.z],k);}});
  if(alive)sh.push({dur:6,sub:'It comes in through the chapel door.',sub2:'It scratches at the boards for a long, long time.',start(){pl.visible=false;mon.visible=true;mon.position.set(CH.x-4.6,0,CH.z);mon.rotation.y=Math.PI/2;},cam(k,t,dt){if(t<3){mon.position.x=CH.x-4.6+t*2.1;M.phase+=dt*10;animGallop(M.phase);}else{poseRear(Math.min(1,(t-3)*1.2),t);if(((t*6)|0)%4===0&&!CUT.sc){CUT.sc=1;sfx.scratch();}if(((t*6)|0)%4===1)CUT.sc=0;}camMove([CH.x+2.4,.4,CH.z+2.6],[CH.x+2.6,.3,CH.z+1.8],[CH.x-1,1,CH.z],[HATCH.x,1.4,HATCH.z],k);}});
  else sh.push({dur:4,sub:'Nothing follows.',start(){pl.visible=false;},cam(k){camMove([CH.x-2,1.4,CH.z+2.5],[HATCH.x-.6,.8,HATCH.z+.6],[HATCH.x,0,HATCH.z],[HATCH.x,0,HATCH.z],k);}});
  sh.push({dur:4.5,sub:'The tunnel is low. You have to crawl. You try not to think about that.',start(){$('fade').style.opacity=1;},cam(k){camAt([CH.x,1,CH.z],[CH.x,1,CH.z+1]);},end(){$('fade').style.opacity=0;}});}
 else if(route==='truck'){const tl=[glow(0,0,0,0xff2010,1.2,.95),glow(0,0,0,0xff2010,1.2,.95)];tl.forEach(g=>{g.material.fog=false;});
  sh.push({dur:6,sub:'The trees thin out. Streetlights.',cam(k,t){const x=DR.x+t*22;tl[0].position.set(x,1,RD.z+DR.lat-.7);tl[1].position.set(x,1,RD.z+DR.lat+.7);camMove([DR.x-6,3,RD.z+5],[DR.x-4,7,RD.z+4],[DR.x+10,1,RD.z],[DR.x+90,1,RD.z],k);},end(){tl.forEach(g=>scene.remove(g));}});
  if(alive)sh.push({dur:4.5,sub:'In the mirror, something stands in the middle of the road and watches you go.',start(){mon.visible=true;mon.position.set(DR.x-40,0,RD.z);mon.rotation.y=Math.PI/2;},cam(k,t){poseRear(1,t);camMove([DR.x-24,1.6,RD.z+.5],[DR.x-27,1.5,RD.z+.4],[DR.x-40,1.6,RD.z],[DR.x-40,1.8,RD.z],k);}});
  else if(killWay==='truck')sh.push({dur:4,sub:'Back on the road, it does not get up.',start(){mon.visible=true;},cam(k){const m=mon.position;camMove([m.x+5,1.2,m.z+3],[m.x+3,2.2,m.z+2],[m.x,.3,m.z],[m.x,.2,m.z],k);}});}
 else if(route==='nuke'){const c0=CRYPTS[0];
  sh.push({dur:4.5,sub:'Something bright is falling out of the clouds.',start(){scene.fog.density=.008;pl.visible=false;mon.visible=false;
    nukeG=new T.Group();scene.add(nukeG);const puffs=[];for(let i=0;i<170;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xffffff,fog:false,transparent:true,depthWrite:false,opacity:0}));sp.userData={kind:i<45?'stem':i<125?'cap':'ring',a:R()*6.28,b:R()*6.28,r:Math.sqrt(R()),s:rr(.7,1.35)};nukeG.add(sp);puffs.push(sp);}
    const streak=new T.Sprite(new T.SpriteMaterial({map:mistT,color:0xfff8e0,fog:false,transparent:true,depthWrite:false}));streak.scale.set(5,5,1);const sl=new T.PointLight(0xffffff,0,400,1);streak.add(sl);nukeG.add(streak);nukeG.userData={puffs:puffs,streak:streak,sl:sl};},
   cam(k,t){camMove([-62,7,62],[-66,8,66],[0,24,0],[0,30,0],k);const u=nukeG.userData,y=320-k*318;u.streak.position.set(14-k*14,y,-40+k*40);u.sl.intensity=k*4;}});
  sh.push({dur:9,start(){const u=nukeG.userData;u.streak.visible=false;u.sl.intensity=0;const f=$('flash');f.style.transition='none';f.style.background='#fff';f.style.opacity=1;sfx.nuke();hemi.intensity=6;},
   cam(k,t){const u=nukeG.userData,sh2=Math.max(0,1.4-t)*1.8;camAt([-115+rr(-sh2,sh2),16+rr(-sh2,sh2),115],[0,26+t*5,0]);$('flash').style.opacity=Math.max(0,1-t*.7);hemi.intensity=.27+Math.max(0,5.5-t*1.2);
    const h=Math.min(100,t*15+2),R0=9+t*3.4,fb=t<1.3;
    for(const p of u.puffs){const q=p.userData;let x,y,z,sz,heat=Math.max(0,1-t/5.5),op=.9;
     if(fb){const f=(t/1.3)*16;x=Math.cos(q.a)*Math.sin(q.b)*f*q.r;y=f*.7+Math.cos(q.b)*f*q.r;z=Math.sin(q.a)*Math.sin(q.b)*f*q.r;sz=f*.9*q.s;heat=1;}
     else if(q.kind==='stem'){y=q.r*h;const rad=(2.5+(1-q.r)*5+t*.35);x=Math.cos(q.a)*rad*.55;z=Math.sin(q.a)*rad*.55;sz=(5+t*.7)*q.s;heat*=.8;}
     else if(q.kind==='cap'){const b=q.b+t*.7;x=Math.cos(q.a)*(R0*.62+Math.cos(b)*R0*.42*q.r);z=Math.sin(q.a)*(R0*.62+Math.cos(b)*R0*.42*q.r);y=h+Math.sin(b)*R0*.36*q.r+R0*.15;sz=R0*.55*q.s;heat*=(1-q.r*.5);}
     else{const r2=(t-1.3)*26*(.8+q.r*.4);x=Math.cos(q.a)*r2;z=Math.sin(q.a)*r2;y=1.5+q.r*3;sz=(5+t*1.3)*q.s;op=Math.max(0,.75-t*.09);heat*=.5;}
     p.position.set(x,y,z);p.scale.set(sz,sz,1);p.material.opacity=op;p.material.color.setHSL(.06+.08*heat,.35+.6*heat,Math.min(.92,.13+.62*heat));}},
   end(){$('flash').style.transition='';$('flash').style.background='';$('flash').style.opacity=0;hemi.intensity=.27;}});
  sh.push({dur:5.5,sub:'Deep in the crypt the ground rolls like the sea.',sub2:'When you finally push the lid open, Hollow Rest is a glass crater — and nothing is clicking any more.',start(){$('fade').style.opacity=1;},cam(){camAt([c0[0],1,c0[1]],[c0[0],1,c0[1]+1]);},end(){$('fade').style.opacity=0;}});}
 if(route==='train'){sh.push({dur:4.5,sub:'The doors slide open by themselves. Inside it is warm, and quiet.',sub2:'Every seat is taken. None of them turn around.',start(){TRN.g.visible=true;},cam(){camAt([PLAT.x+5,1.8,PLAT.z+6],[TRN.x-TRN.dir*12,2,RAILZ]);}});}
 if(route==='underway'){sh.push({dur:5,sub:'Daylight.',sub2:'In the tunnel mouth behind you, something pale stops at the edge of the light. It cannot follow you out here.',start(){},cam(){camAt([UX-200,2,28.5],[UX-170,1.2,28]);}});}
 if(route==='woods'){sh.push({dur:4.5,sub:'The wire snaps. You squeeze through and run.',sub2:'Behind you, something hits the fence hard enough to bend it.',start(){},cam(){camAt([FENCE.x+3,1.6,FENCE.z+1],[FENCE.x-12,1.3,FENCE.z]);}});}
 return sh;}
function killCut(way){const m=mon.position,a0=Math.atan2(P.x-m.x,P.z-m.z);M.deadT=0;
 playCut([{dur:5,sub:way==='gun'?'':'',start(){},cam(k,t,dt){updDeath(dt*(t<2.2?.45:1));const q=k*k*(3-2*k),a=a0+q*1.6,r=3.8-q*.7;camAt([m.x+Math.sin(a)*r,1.25+q*1.1,m.z+Math.cos(a)*r],[m.x,.55-q*.2,m.z]);}}],(prev)=>{mode=prev;lockPointer();hud();});}
function truckKillCut(){const m=mon.position;playCut([{dur:3.5,sub:'',cam(k,t,dt){updDeath(dt);camMove([m.x+7,2,m.z+3],[m.x+4,1.3,m.z+2],[m.x,.4,m.z],[m.x,.3,m.z],k);}}],(prev)=>{mode='drive';lantern.visible=false;cab.visible=true;});}
function showWin(route){mode='win';if(FIRSTRUN){FIRSTRUN=false;EZ1=false;document.body.classList.remove('firsttime');try{localStorage.setItem('crawler_first_done','1');}catch(e){}}try{if(!dbgUsed)localStorage.setItem('crawler_last',route);}catch(e){}if(MOD.halloween&&!dbgUsed)award('halloween');stat('escapes',1);if(elapsed>(STATS.longest||0)&&!dbgUsed)STATS.longest=Math.round(elapsed);saveStats();endDrive();$('mini').style.display='none';$('obj').textContent='';try{if(document.exitPointerLock)document.exitPointerLock();}catch(e){}const m=Math.floor(elapsed/60),s=Math.floor(elapsed%60),RK=night<=1?(m<12?'THE GHOST. It never touched you.':'THE NIGHT WATCHMAN. You lived through it in one night.'):night===2?'THE SURVIVOR. It only got you once.':night===3?'THE STUBBORN ONE. It got you twice.':'THE HAUNTED. The house knows your name now.';
 $('prompt').style.display='none';
 if(dawnOn&&route==='gate')route='dawn';
 $('winh').textContent=route==='house'?'THE THIRTEENTH':route==='answer'?'YOU ANSWERED':'YOU ESCAPED';$('winsub').textContent={house:'Eleven dead were kept in that house, and one place was empty. It was yours. In 1821 they paid you to sit still and not hear the bell. Tonight you gave the dead their things back, and you rang it yourself. The walls went down. Pryce, Reed, Lusk, Okafor, Ortiz, Hale, Kowalski. Annie. Margaret. Abel. They went out one at a time, and not one of them looked back. You sit down by the bell with your lantern. Somebody should keep watch.',answer:'You were the night watchman of 1821. They paid you one silver coin not to hear a man calling for help. Two hundred years later you gave it back, and you answered. Abel Marrow is asleep. Elias Marrow is asleep. In the ledger from inside the bell, the last line has changed. It used to say “did not see dawn”. Now it says: “He came.”',true:'The dead of Hollow Rest kept Voss. You leave Annie’s letter on her father’s grave, and for the first time in forty years, nothing under the chapel is hungry.',nuke:'You make it to the edge of town before the sirens start. On the radio they call it a gas main. You know better.',dawn:'Voss stands at the open gate with the chain in his hands. He cannot look at you. You walk past him into the morning.',gate:'You squeeze through the gate before it finishes opening and you do not stop running.',truck:'The trees thin out. Streetlights. A town that has no idea what it has been feeding.',tunnel:'The hatch drops shut above you. The tunnel is low — you have to crawl. You try not to think about that.',train:'The ghost train carries you out through the dark. Every seat is taken. None of the passengers turn around. At dawn you wake up alone on a bench, in a station that closed in 1987.',woods:'The hermit\u2019s path winds through the dead woods to a road. Headlights. A truck stops. You do not look back. Not once.',underway:'The handcar bursts out of the hillside into grey dawn light and rolls, and rolls, down the old line toward the town. Behind you, in the mouth of the tunnel, something pale stops at the edge of the daylight — and does not follow.'}[route];
 $('winstat').textContent='Your rank: '+RK+'  ·  Time '+m+':'+(s<10?'0':'')+s+'  ·  '+D.n+(MOD.daily?' · DAILY '+dayKey():'')+(MOD.blood?' · Blood Moon':'')+(MOD.one?' · One Life':'')+(MOD.dark?' · No Lantern':'')+(MOD.winter?' · Winter':'')+(route==='house'?'  ·  Things found 6/6  ·  ':'  ·  Pages '+inv.pages+'/6  ·  ')+(route==='answer'||route==='house'?'It is asleep.':monDead?(killWay==='nuke'?'You called in an airstrike on it.':killWay==='dawn'?'It went back underground at dawn.':killWay==='practice'?'Practice run — no crawler.':killWay==='gun'?'You shot it dead.':killWay==='truck'?'You ran it down on the road.':'You electrocuted it.'):'It is still in there, clicking in the dark.')+(route==='house'?'':route==='answer'?'  You left the ledger on the sheriff\'s desk.':inv.pages>=6?'  You left Voss\'s diary on the sheriff\'s desk.':'  Nobody will believe you without proof — you never found all the pages.');
 {const f=LORE_ALL.filter(l=>LORE[l[0]]).length;$('winstat').textContent+='  ·  Secrets uncovered: '+f+'/'+LORE_ALL.length;if(f>=LORE_ALL.length&&!dbgUsed)award('truth');if(route==='train')award('trainout');if(route==='woods')award('woodsout');}
 if(ANNIE.step>=2)$('winsub').textContent+='  At the gate you feel a small cold hand let go of yours. When you look back, a little girl is sitting under the bell, and something enormous is curled at her feet — listening.';
 if(inv.secret&&inv.pages>=6)$('winsub').textContent+='  Before you left, you tied Annie\'s letter to the bell rope. Behind you the bell rang once — and something under the chapel answered it, softly.';
 if(!dbgUsed){const anyMod=MOD.blood||MOD.one||MOD.dark||MOD.winter;const bk=MOD.daily?'crawler_daily_'+dayKey():anyMod?'crawler_mod_'+D.n:'crawler_best_'+D.n;let b=0;try{b=+localStorage.getItem(bk)||0;if(!D.practice&&(!b||elapsed<b)){b=elapsed;localStorage.setItem(bk,b);}localStorage.removeItem('crawler_save');}catch(e){}if(b)$('winstat').textContent+='  ·  Best '+Math.floor(b/60)+':'+(Math.floor(b%60)<10?'0':'')+Math.floor(b%60);}
 if(!D.practice&&!dbgUsed){award('esc');if(night===1)award('night1');if(monDead&&killWay!=='dawn')award('kill');if(killWay==='truck')award('ram');if(route==='dawn')award('dawn');if(inv.pages>=6)award('pages');if(inv.secret)award('secret');if(route==='nuke')award('nuke');if(route==='true')award('true');if(!heardEver)award('ghost');}
 if(!D.practice&&!dbgUsed)seen[route+(monDead&&killWay!=='dawn'&&route!=='nuke'?'+kill':'')]=1;try{localStorage.setItem('crawler_end',JSON.stringify(seen));}catch(e){}$('winstat').textContent+='  ·  Nights used '+night+'/'+maxN()+'  ·  Endings found '+Object.keys(seen).length+'/11'+(inv.secret?'  ·  Secret letter found':'');
 $('win').style.display='flex';sfx.chime();}

function apparition(){const a=P.yaw+rr(-.6,.6),d=rr(14,20);ghost.position.set(P.x-Math.sin(a)*d,1.15,P.z-Math.cos(a)*d);ghost.visible=true;ghostT=5;sfx.sob();}
const EV=['ghost','ghost','thunder','wail','whisper','musicbox','laugh','sob','scrape','knock','behind','whisper','sob'];
let lastT=performance.now(),menuA=0;
let audT=0,perfA=1/60,perfT=0,perfLv=0;
// ---------- graphics quality: 0 FASTEST, 1 LOW, 2 HIGH. perfLv steps it down further by itself if the game is still slow ----------
// Render distance: anything further than this is left out. The fog hides the edge.
const LODS=[];let LODX=1e9,LODZ=1e9,RDIST=1;try{const v=localStorage.getItem('crawler_rd');if(v==='0'||v==='1'||v==='2')RDIST=+v;}catch(e){}
const rdMul=()=>[.7,1,1.35][RDIST];
function qNow(){return GQ;}
// big one-piece scenery is cut into map squares, so only the squares you can see are drawn
function splitBig(){const big=[];scene.children.forEach(m=>{if(m.type!=='Mesh'||m.isInstancedMesh||m.isSkinnedMesh||Array.isArray(m.material)||m.children.length)return;const g=m.geometry,n=(g.index?g.index.count:g.attributes.position?g.attributes.position.count:0)/3;if(n<1500)return;g.computeBoundingBox();const b=g.boundingBox;if(Math.max(b.max.x-b.min.x,b.max.z-b.min.z)>45&&!(g.groups&&g.groups.length>1)&&g.drawRange.count===Infinity)big.push(m);});
 big.forEach(m=>{const g=m.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,cells={},G=30;for(let i=0;i<n;i+=3){const a=ix?ix.getX(i):i,b=ix?ix.getX(i+1):i+1,c=ix?ix.getX(i+2):i+2,k=Math.floor((p.getX(a)+p.getX(b)+p.getX(c))/3/G)+','+Math.floor((p.getZ(a)+p.getZ(b)+p.getZ(c))/3/G);(cells[k]=cells[k]||[]).push(a,b,c);}
  for(const k in cells){const q=new T.BufferGeometry();for(const at in g.attributes)q.setAttribute(at,g.attributes[at]);const I=cells[k];q.setIndex(p.count>65535?new T.Uint32BufferAttribute(I,1):new T.Uint16BufferAttribute(I,1));const bb=new T.Box3(),v=new T.Vector3();for(let i=0;i<I.length;i++)bb.expandByPoint(v.fromBufferAttribute(p,I[i]));q.boundingBox=bb;q.boundingSphere=bb.getBoundingSphere(new T.Sphere());
   const c=new T.Mesh(q,m.material);c.castShadow=m.castShadow;c.receiveShadow=m.receiveShadow;c.renderOrder=m.renderOrder;m.add(c);}m.geometry=new T.BufferGeometry();m.geometry.setAttribute('position',new T.Float32BufferAttribute([0,0,0],3));m.geometry.setDrawRange(0,0);m.castShadow=false;});}
// people and the crawler are skipped completely while they are out of view
const BMS=[],BFR=new T.Frustum(),BMX=new T.Matrix4(),BSP=new T.Sphere(new T.Vector3(),2.6);
function bmCull(){camera.updateMatrixWorld();BMX.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);BFR.setFromProjectionMatrix(BMX);const c=camera.matrixWorld.elements;for(const e of BMS){e.p.updateWorldMatrix(true,false);const w=e.p.matrixWorld.elements;BSP.center.set(w[12],w[13]+.8,w[14]);const d=Math.hypot(w[12]-c[12],w[14]-c[14]),on=d<7||(d<camera.far&&BFR.intersectsSphere(BSP));e.m.layers.mask=on?1:0;}}
function lodInit(){try{splitBig();}catch(e){console.warn(e);}const ims=[];scene.children.forEach(m=>{if(m.isInstancedMesh&&!m.material.isMeshBasicMaterial&&(m.count>=60||m.geometry.userData.lo)&&m.position.lengthSq()===0)ims.push(m);});
 ims.forEach(m=>{const g=m.geometry,lo=g.userData.lo,p=g.attributes.position;let y=0;for(let i=0;i<p.count;i++)y=Math.max(y,p.getY(i));
  const e={m:m,n:m.count,sn:0,kind:m===GRASS?'grass':lo?'tree':y<.2?'small':'far',mt:m.instanceMatrix.array.slice(),cl:m.instanceColor?m.instanceColor.array.slice():null,lo:null};
  if(lo){e.lo=new T.InstancedMesh(lo,m.material,m.count);e.lo.castShadow=true;e.lo.receiveShadow=true;e.lo.frustumCulled=false;scene.add(e.lo);}m.frustumCulled=false;LODS.push(e);});
 // The lantern's shadow is drawn in six directions, so it only gets things near you. The moon's shadow is drawn separately and rarely.
 const SM=renderer.shadowMap,base=SM.render;SM.render=function(ls,s,c){const L=ls.filter(l=>l===lamp),O=ls.filter(l=>l!==lamp);if(O.length)base.call(SM,O,s,c);if(!L.length||!lamp.shadow.needsUpdate)return;
  const was=LODS.map(e=>{const w=[e.m.count,e.m.visible,e.lo&&e.lo.count,e.lo&&e.lo.visible];if(e.lo){e.lo.count=e.sn;e.lo.visible=e.sn>0;}else{e.m.count=e.sn;e.m.visible=e.sn>0;}return w;});
  try{base.call(SM,L,s,c);}finally{LODS.forEach((e,i)=>{const w=was[i];e.m.count=w[0];e.m.visible=w[1];if(e.lo){e.lo.count=w[2];e.lo.visible=w[3];}});}};}
function lodUpd(){const x=camera.position.x,z=camera.position.z;if(Math.abs(x-LODX)+Math.abs(z-LODZ)<2.5)return;LODX=x;LODZ=z;const q=qNow(),k0=rdMul(),near=[0,7,10][q]**2,far=(Math.max(40,Math.min(400,[2.1,2.5,3][q]/(scene.fog.density||.05)))*k0)**2,gr=([0,22,45][q]*k0)**2,sm=([10,18,28][q]*k0)**2;
 for(const e of LODS){const A=e.m.instanceMatrix.array,B=e.lo&&e.lo.instanceMatrix.array,C=e.cl&&e.m.instanceColor.array,S=e.mt,lim=e.kind==='grass'?gr:e.kind==='small'?sm:far;let a=0,b=0;e.sn=0;
  for(let pass=0;pass<2;pass++){for(let i=0;i<e.n;i++){const k=i*16,dx=S[k+12]-x,dz=S[k+14]-z,d=dx*dx+dz*dz;if((d<121)!==(pass===0)||d>lim||S[k+13]<-1)continue;let D=A,o=0;if(e.lo&&d>=near){D=B;o=b++;}else{o=a++;if(C){C[o*3]=e.cl[i*3];C[o*3+1]=e.cl[i*3+1];C[o*3+2]=e.cl[i*3+2];}}
   o*=16;for(let j=0;j<16;j++)D[o+j]=S[k+j];}if(!pass)e.sn=e.lo?b:a;}
  e.m.count=a;e.m.visible=a>0;e.m.instanceMatrix.updateRange.count=Math.max(16,a*16);e.m.instanceMatrix.needsUpdate=true;if(C){e.m.instanceColor.updateRange.count=Math.max(3,a*3);e.m.instanceColor.needsUpdate=true;}
  if(e.lo){e.lo.count=b;e.lo.visible=b>0;e.lo.instanceMatrix.updateRange.count=Math.max(16,b*16);e.lo.instanceMatrix.needsUpdate=true;}}}
// the lantern shadow only needs redrawing when you, or something close to you, moves
const LSH={x:0,z:0,y:0,n:0};function lampDue(){LSH.n++;const mv=Math.abs(P.x-LSH.x)+Math.abs(P.z-LSH.z)+Math.abs(P.yaw-LSH.y)*.4,by=mode!=='play'||Math.hypot(mon.position.x-P.x,mon.position.z-P.z)<18||voss.visible;if(LSH.n<(by?3:[3,4,5,6][perfLv])||(mv<.03&&!by&&LSH.n<60))return false;LSH.x=P.x;LSH.z=P.z;LSH.y=P.yaw;LSH.n=0;return true;}
const QMAP=['normalMap','bumpMap','roughnessMap'];let QBARE=false;
function applyGfx(){const q=qNow();SDET.low=q===0;SDET.on.value=SDET.k>4&&q>0?1:0;HI=q===2;try{renderer.toneMappingExposure=HI&&OPT.glow!==false?1.15:1.9;const px=innerWidth*innerHeight,cap=Math.min(1,Math.sqrt([7e5,1.4e6,1.8e6][q]/px));renderer.setPixelRatio(Math.max(.45,Math.min([.75,1,1][q],cap)*[1,.88,.76,.66][perfLv]));renderer.setSize(innerWidth,innerHeight);if(COMP&&HI){COMP.setPixelRatio(renderer.getPixelRatio());COMP.setSize(innerWidth,innerHeight);}}catch(e){}
 lamp.castShadow=HI&&OPT.shadows!==false;moon.castShadow=q>0&&OPT.shadows!==false;const ms=q===2?2048:1024;if(moon.shadow.mapSize.x!==ms){moon.shadow.mapSize.set(ms,ms);if(moon.shadow.map){moon.shadow.map.dispose();moon.shadow.map=null;}}moon.shadow.needsUpdate=true;
 mists.forEach((s,i)=>{s.visible=q===2||(q===1&&i%2===0);});document.body.classList.toggle('lowfx',q<2);
 const bare=q===0,seen=new Set();scene.traverse(o=>{if(o.userData.shell!==undefined)o.visible=q===2||o.userData.shell%2===0;if(bare===QBARE&&!bare)return;[].concat(o.material||[]).forEach(m=>{if(seen.has(m)||!m.isMeshStandardMaterial)return;seen.add(m);const U=m.userData;if(bare){if(U.qm)return;U.qm={};QMAP.forEach(k=>{if(m[k]){U.qm[k]=m[k];m[k]=null;m.needsUpdate=true;}});}else if(U.qm){for(const k in U.qm){m[k]=U.qm[k];m.needsUpdate=true;}U.qm=null;}});});QBARE=bare;
 document.querySelectorAll('.gfx').forEach(b=>b.classList.toggle('sel',+b.getAttribute('data-g')===GQ));LODX=1e9;}
function setRd(v){RDIST=v;try{localStorage.setItem('crawler_rd',String(v));}catch(e){}document.querySelectorAll('.rdb').forEach(b=>b.classList.toggle('sel',+b.getAttribute('data-r')===v));LODX=1e9;}
function setGfx(q){GQ=q;perfLv=0;perfT=0;perfA=1/60;try{localStorage.setItem('crawler_gfx',String(q));localStorage.removeItem('crawler_perf2');}catch(e){}applyGfx();}
document.querySelectorAll('.rdb').forEach(b=>b.addEventListener('click',()=>setRd(+b.getAttribute('data-r'))));setRd(RDIST);
// Frame counter for the maker of the game only: open the page with #fps at the end of the link, or hold Shift and press = three times
let FPSE=null,FPSN=0,FPST=0,FPSK=0;function fpsShow(on){if(on&&!FPSE){FPSE=document.createElement('div');FPSE.style.cssText='position:fixed;left:50%;top:4px;z-index:99;color:#7f7;font:bold 13px monospace;background:rgba(0,0,0,.6);padding:2px 8px;pointer-events:none';document.body.appendChild(FPSE);}else if(!on&&FPSE){FPSE.remove();FPSE=null;}}
if(location.hash==='#fps')fpsShow(true);addEventListener('keydown',e=>{if(e.code==='Equal'&&e.shiftKey){if(++FPSK>=3){FPSK=0;fpsShow(!FPSE);}}else if(e.key!=='Shift')FPSK=0;});
function fpsTick(now){FPSN++;if(now-FPST<500)return;const f=Math.round(FPSN*1000/(now-FPST));FPST=now;FPSN=0;if(FPSE)FPSE.textContent=f+' FPS · '+canvas.width+'x'+canvas.height+' · '+['FASTEST','LOW','HIGH'][GQ]+(perfLv?' -'+perfLv:'');}
const PUP={t:0,n:0};function setPerf(lv){perfLv=lv;applyGfx();}
try{const pl=+localStorage.getItem('crawler_perf2');if(pl>0&&pl<4)setTimeout(()=>setPerf(Math.min(2,pl)),0);}catch(e){}let FRN=0;try{$('sndt').addEventListener('click',sndTest);document.querySelectorAll('.sfix').forEach(b=>{b.dataset.t=b.textContent;b.addEventListener('click',e=>{e.stopPropagation();sndFix();});b.addEventListener('pointerdown',e=>e.stopPropagation());});addEventListener('keydown',e=>{if(e.code==='KeyN'&&!e.repeat&&(mode==='play'||mode==='cut')&&GH.on)sndFix();});}catch(e){}let LKH=null;function lookHint(){if(!LKH){LKH=document.createElement('div');LKH.style.cssText='position:fixed;left:50%;top:58%;transform:translateX(-50%);z-index:6;pointer-events:none;color:#e8dcc0;font:15px Georgia;background:rgba(0,0,0,.55);padding:6px 14px;border:1px solid #6a5a40;border-radius:4px;display:none';LKH.textContent='Click the game to look around with your mouse or touchpad';document.body.appendChild(LKH);}const show=mode==='play'&&!isTouch&&document.pointerLockElement!==canvas&&elapsed>7&&!TH.lockF;LKH.style.display=show?'block':'none';}

// ===================== BLENDER MODELS (made with tools/blender) =====================
// Each model is skinned to the groups the game already animates, so every old animation still works. If one fails to load the old body stays.
const BM={m:{},wait:{},ppl:[],crawler:null};
function bmLoad(name,cb){if(BM.m[name]){cb(BM.m[name]);return;}(BM.wait[name]=BM.wait[name]||[]).push(cb);if(BM.wait[name].length>1||!T.GLTFLoader)return;
 const sc=document.createElement('script');sc.src='models/h_'+name+'.js';sc.onerror=()=>console.warn('model missing: '+name);
 sc.onload=()=>{try{const buf=b64buf(window.ZDATA[name]),info=window.ZINFO[name];delete window.ZDATA[name];const cib=window.createImageBitmap;try{window.createImageBitmap=undefined;}catch(e){}new T.GLTFLoader().parse(buf,'',gl=>{try{const parts=[];gl.scene.traverse(o=>{if(!o.isSkinnedMesh)return;parts.push({geo:o.geometry,mat:o.material,dict:o.morphTargetDictionary,names:o.skeleton.bones.map(b=>b.name),kind:/hair/.test(o.material.name)?'hair':/eye/.test(o.material.name)?'eye':'body'});});parts.forEach(q=>{if(q.kind==='body')surf(q.mat,'skin',name==='longone'?{s:7,h:1.5,g:.42}:{s:11,h:.4,g:.18});});
   BM.m[name]={parts:parts,info:info};BM.wait[name].forEach(f=>{try{f(BM.m[name]);}catch(e){console.warn(e);}});BM.wait[name]=[];}catch(e){console.warn(e);}},e=>console.warn(e));try{window.createImageBitmap=cib;}catch(e){}}catch(e){console.warn(e);}};document.head.appendChild(sc);}
function bmSkin(md,bones,parent,o){const inv={},J=md.info.j,out=[];for(const n in bones)inv[n]=new T.Matrix4().makeTranslation(-J[n][0],-J[n][1],-J[n][2]);
 const add=(p,mat)=>{const m=new T.SkinnedMesh(p.geo,mat);m.morphTargetDictionary=p.dict;m.bind(new T.Skeleton(p.names.map(n=>bones[n]),p.names.map(n=>inv[n])),new T.Matrix4());m.frustumCulled=false;m.castShadow=p.kind==='body';m.userData.bm=1;parent.add(m);BMS.push({m:m,p:parent});out.push(m);return m;};
 md.parts.forEach(p=>{if(p.kind==='hair'){const N=HI?10:5;p.sh=p.sh||{};for(let k=0;k<N;k++)add(p,p.sh[k]||(p.sh[k]=hairMat(p.mat,(k+.5)/N,!!p.geo.morphAttributes.position,md.info.hair))).userData.shell=N>5?k:0;}
  else{const c=o&&o.tint,mt=c||o&&o.rough?p.mat.clone():p.mat;if(c)mt.color.setHex(c);if(o&&o.rough)mt.roughness=mt.roughnessMap?1:o.rough;mt.skinning=true;mt.morphTargets=!!p.geo.morphAttributes.position;add(p,mt);}});return out;}
function hairMat(src,t,morph,col){const m=new T.MeshStandardMaterial({color:new T.Color(col[0],col[1],col[2]).convertSRGBToLinear(),roughness:.75,skinning:true,morphTargets:morph,side:T.DoubleSide});
 m.onBeforeCompile=hairShader;m.userData.t={value:t};return m;}
function hairShader(s){s.uniforms.uSh=this.userData.t;
 s.vertexShader='attribute vec2 uv2;varying vec2 vHu;varying float vHm;uniform float uSh;\n'+s.vertexShader.replace('#include <begin_vertex>','vHu=uv;vHm=uv2.x;vec3 transformed=position+normal*.0012+(normal*(1.-.5*uSh)+vec3(0.,-.75,-.05)*uSh)*((1.-uv2.y)*.1*uSh);');
 s.fragmentShader='varying vec2 vHu;varying float vHm;uniform float uSh;\nfloat hH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float hN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hH(i),hH(i+vec2(1.,0.)),f.x),mix(hH(i+vec2(0.,1.)),hH(i+1.),f.x),f.y);}\n'+s.fragmentShader.replace('#include <color_fragment>','float hv=hN(vHu*vec2(520.,34.)+vec2(uSh*1.5,0.))*.75+hN(vHu*vec2(150.,12.))*.25;if(hv<.22+.42*uSh+(1.-smoothstep(.1,.85,vHm))*.6)discard;diffuseColor.rgb*=(.30+.75*uSh)*(.7+.6*hv);');}
const bmF=(z,x)=>{const X=x.clone().addScaledVector(z,-x.dot(z)).normalize(),Y=new T.Vector3().crossVectors(z,X);return new T.Matrix4().makeBasis(X,Y,z);};
function bmPerson(g,name,o){o=o||{};bmLoad(name,md=>{const u=g.userData,I=md.info,J=n=>new T.Vector3().fromArray(I.j[n]),bones={},keep=new Set();
 (u.shovel?[u.shovel]:[]).concat(o.keep||[]).forEach(k=>k.traverse(q=>keep.add(q)));g.traverse(m=>{if(m.isMesh&&!keep.has(m)){m.visible=false;m.castShadow=false;}});
 const B=(n,p,pos,q)=>{const b=new T.Bone();b.position.copy(pos);if(q)b.quaternion.copy(q);p.add(b);bones[n]=b;return b;},Z=new T.Vector3();
 const ch=new T.Group();ch.position.copy(J('chest'));ch.rotation.x=o.stoop||0;g.add(ch);u.ch=ch;B('hip',g,J('hip'));B('chest',ch,Z);
 u.hd.position.copy(J('hd')).sub(J('chest'));ch.add(u.hd);B('hd',u.hd,Z);u.elb={};u.kne={};
 [['ll','lls'],['rl','rls']].forEach(k=>{const G=u[k[0]];G.position.copy(J(k[0]));B(k[0],G,Z);const E=new T.Group();E.position.copy(J(k[1])).sub(J(k[0]));G.add(E);B(k[1],E,Z);u.kne[k[0]]=E;E.userData={p:G.rotation.x,f:0};});
 [['la',-1],['ra',1]].forEach(k=>{const n=k[0],s=k[1],G=u[n],a=J(n),e=J(n+'f'),w=new T.Vector3().fromArray(I.wrist[n]),pm=new T.Vector3().fromArray(I.palm[n]),tgt=bmF(new T.Vector3(0,0,1),new T.Vector3(-s,0,0));
  const fr=d=>new T.Quaternion().setFromRotationMatrix(tgt.clone().multiply(bmF(d.clone().normalize(),pm).transpose())),d1=e.clone().sub(a),q1=fr(d1),d2=w.clone().sub(e),q2=fr(d2);
  G.position.copy(a).sub(J('chest'));ch.add(G);B(n,G,Z,q1);const E=new T.Group();E.position.set(0,0,d1.length());E.rotation.x=-((o.bend&&o.bend[n])||.28);G.add(E);B(n+'f',E,Z,q2);E.userData.b=E.rotation.x;
  const h=new T.Vector3().fromArray(I.hand[n]).sub(e).applyQuaternion(q2);E.userData.h=h;u.elb[n]=E;});
 if(u.shovel){const E=u.elb.ra;E.add(u.shovel);u.shovel.position.copy(E.userData.h);u.shovel.quaternion.identity();}
 (o.carry||[]).forEach(c=>{const E=u.elb.ra;E.add(c);c.position.copy(E.userData.h);c.rotation.x=o.hang||0;});
 u.skin=bmSkin(md,bones,g,o);u.blT=2;u.hip=bones.hip;u.headB=bones.hd;u.chx=ch.position.x;u.stoop0=o.stoop||0;u.still=!!o.still;BM.ppl.push(g);if(o.done)o.done(g);});}
// knees, elbows, breathing, blinking and talking are worked out from the old limb swings
function updPeople(dt){if(handFP){handFP.visible=mode==='play'||mode==='inv'||mode==='pause';handFP.rotation.x=raise*.55;}for(const g of BM.ppl){if(!g.visible||!g.parent)continue;const u=g.userData;if(u.dead)continue;
 for(const k in u.kne){const E=u.kne[k],G=u[k],d=E.userData,v=dt>0?(G.rotation.x-d.p)/dt:0;d.p=G.rotation.x;const w=Math.max(0,Math.min(1.15,-v*.28))+Math.max(0,-G.rotation.x-.6)*1.6;d.f+=(w-d.f)*Math.min(1,dt*12);if(u.km&&performance.now()-u.km.t<120)d.f=u.km[k];E.rotation.x=.06+d.f;}
 for(const k in u.elb){const E=u.elb[k],r=u[k].rotation.x;E.rotation.x=E.userData.b*(r<.2?.45:1)-(k==='la'?Math.max(0,1.45-r)*.35*(r>.4?1:0):0);}
 const sw=(u.rl.rotation.x-u.ll.rotation.x)*.5;u.swv=(u.swv||0)+((dt>0?Math.abs(sw-(u.sw0||0))/dt:0)-(u.swv||0))*Math.min(1,dt*4);u.sw0=sw;const run=Math.min(1,u.swv*.22),idle=1-Math.min(1,u.swv*1.2);
 if(!u.still){u.ch.rotation.y=sw*.34;u.ch.rotation.z=-sw*.05+Math.sin(elapsed2*.55+g.id)*.018*idle;u.ch.position.x=u.chx+Math.sin(elapsed2*.55+g.id)*.012*idle;u.ch.rotation.x+=((u.stoop0+run*.16)-u.ch.rotation.x)*Math.min(1,dt*3)*(u.pose?0:1);u.hip.rotation.y=-sw*.22;u.hip.rotation.z=sw*.05;u.headB.rotation.y=-sw*.30+Math.sin(elapsed2*.37+g.id*2)*.07*idle;u.headB.rotation.x=-run*.10+Math.sin(elapsed2*.8+g.id)*.015;}
 const br=Math.sin(elapsed2*2.1+g.id)*.5+.5;u.ch.scale.set(1+br*.006,1,1+br*.014);
 u.blT-=dt;const bl=u.blT<.14?Math.sin(Math.max(0,u.blT)/.14*Math.PI):0;if(u.blT<=0)u.blT=1.6+Math.random()*4;u.talk=Math.max(0,(u.talk||0)-dt);
 const mo=u.talk>0?Math.max(0,Math.sin(elapsed2*17)*.35+Math.sin(elapsed2*7.3)*.3+.12):u.face.mouth;u.mo=(u.mo||0)+(mo-(u.mo||0))*Math.min(1,dt*18);
 for(const m of u.skin){const d=m.morphTargetDictionary,f=m.morphTargetInfluences;if(!d||!f)continue;if('blink' in d)f[d.blink]=Math.max(bl,u.face.blink);if('mouth' in d)f[d.mouth]=u.mo;if('fear' in d)f[d.fear]=u.face.fear;}}}
let elapsed2=0;
// hand the front half of the torso over to the chest joint, with a soft bend between the ribs and the hips
function chestSkin(md){if(md.info.j.chest)return;const c0=md.info.j.core;md.info.j.chest=[c0[0]+CHP.x,c0[1]+CHP.y,c0[2]+CHP.z];const zc=md.info.j.chest[2];md.parts.forEach(p=>{const ci=p.names.indexOf('core');if(ci<0||!p.geo.attributes.skinIndex)return;const n=p.names.length;p.names=p.names.concat('chest');const I=p.geo.attributes.skinIndex,W=p.geo.attributes.skinWeight,X=p.geo.attributes.position;
 const g4=(A,i)=>[A.getX(i),A.getY(i),A.getZ(i),A.getW(i)];for(let i=0;i<X.count;i++){const id=g4(I,i),w=g4(W,i),q=sst(-.2,.2,X.getZ(i)-zc);if(q<=0)continue;for(let k=0;k<4;k++){if(id[k]!==ci||w[k]<=0)continue;if(q>=1){id[k]=n;continue;}let f=-1;for(let m=0;m<4;m++)if(w[m]<=0){f=m;break;}if(f<0){if(q>.5)id[k]=n;continue;}id[f]=n;w[f]=w[k]*q;w[k]*=1-q;break;}I.setXYZW(i,...id);W.setXYZW(i,...w);}I.needsUpdate=W.needsUpdate=true;});}
// ===================== THE THROAT CRAWLER =====================
// While his head hangs upside down he is only listening. When it cracks the right way up, he has heard you.
// He is taller than the house. The body is solved fresh every frame in the monster's own space (1 unit = 1.35 m):
// feet that stay where they are put, a back that folds, a neck of ten bones that loops like rope.
const TLU=1.35,TL={ok:false,hk:[1,1],wl:null,g:new T.Group(),b:{},J:{},tick:0,pl:0,ht:[0,1].map(()=>({t:new T.Vector3(),f:-9})),rf:-9,rk:0,ph:0,foot:[0,1].map(()=>({x:0,z:0,y:0,sx:0,sz:0,up:false,a:0})),S:null,ey:[0,1].map(()=>({x:0,y:0,tx:0,ty:0,t:0})),drum:0,drT:0,hold:0,hurt:0,mir:0,run:0,bs:{},lx:0,lz:0};
const tlV=()=>new T.Vector3(),TT={u:tlV(),p:tlV(),a:tlV(),c:tlV(),d:tlV(),e:tlV(),f:tlV(),m:new T.Matrix4(),n:new T.Matrix4(),q:new T.Quaternion(),r:new T.Quaternion(),eu:new T.Euler(0,0,0,'YXZ'),up:new T.Vector3(0,1,0),im:new T.Matrix4(),hp:tlV(),hq:new T.Quaternion(),hs:tlV(),hz:tlV(),w:tlV()};
const EB={hip:tlV(),ch:tlV(),nb:tlV(),nt:tlV(),p1:tlV(),p2:tlV(),qh:new T.Quaternion(),qc:new T.Quaternion(),pts:Array.from({length:25},tlV),nd:tlV(),arch:0,ws:1,yl:9,tg:[tlV(),tlV()],ft:[tlV(),tlV()],ang:[0,0],curl:[.35,.35],pole:[tlV(),tlV()],hd:tlV(),hq:new T.Quaternion(),jaw:0,hs:1};
function tlBase(m,u,p){const y=TT.a.copy(u).normalize(),z=TT.c.copy(p).addScaledVector(y,-p.dot(y));if(z.lengthSq()<1e-8)z.set(y.y,-y.x,0);z.normalize();return m.makeBasis(TT.d.crossVectors(y,z),y,z);}
// the turn that takes a bone lying along u0 (bending towards p0) to one lying along u1 (bending towards p1)
function tlTurn(q,u0,p0,u1,p1){tlBase(TT.m,u0,p0).transpose();tlBase(TT.n,u1,p1);return q.setFromRotationMatrix(TT.n.multiply(TT.m));}
function tlLimb(A2,root,tgt,pole,o){const L1=o.L1,L2=o.L2,r=TT.e.copy(tgt).sub(root);let d=r.length()||1e-4;const mx=(L1+L2)*.998,mn=Math.abs(L1-L2)+.05;if(d>mx){r.multiplyScalar(mx/d);d=mx;}else if(d<mn){r.multiplyScalar(mn/d);d=mn;}
 const hn=TT.f.copy(r).divideScalar(d),a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a)),pp=TT.p.copy(pole).addScaledVector(hn,-pole.dot(hn));if(pp.lengthSq()<1e-6)pp.set(0,0,1);pp.normalize();
 const el=TT.w.copy(hn).multiplyScalar(a).addScaledVector(pp,h),pq=o.pq.copy(pp);A2.position.copy(root);tlTurn(A2.quaternion,o.u0,o.p0,el,pq);const B=o.B;B.position.copy(root).add(el);o.end.copy(root).add(r);TT.u.copy(o.end).sub(B.position);tlTurn(B.quaternion,o.f0,o.p0,TT.u,pq);}
function bmCrawler(){bmLoad('longone',md=>{const j=md.info.j,J=TL.J,b=TL.b;mon.add(TL.g);for(const n in j){J[n]=new T.Vector3().fromArray(j[n]);const o=new T.Bone();o.position.copy(J[n]);TL.g.add(o);b[n]=o;}
 const mk=(r,e,w,p,A2,B)=>({L1:J[r].distanceTo(J[e]),L2:J[e].distanceTo(J[w]),u0:J[e].clone().sub(J[r]).normalize(),f0:J[w].clone().sub(J[e]).normalize(),p0:p,B,end:tlV(),pq:tlV()});
 TL.arm=[0,1].map(i=>mk('a'+i,'a'+i+'e','a'+i+'h',new T.Vector3(0,0,-1),b['a'+i],b['a'+i+'e']));TL.leg=[0,1].map(i=>mk('l'+i,'l'+i+'e','l'+i+'h',new T.Vector3(0,0,1),b['l'+i],b['l'+i+'e']));
 TL.N=0;while(J['n'+TL.N])TL.N++;const N=TL.N;TL.nl=J.n1.distanceTo(J.n0);TL.NT=J['n'+(N-1)].clone().multiplyScalar(2).sub(J['n'+(N-2)]);TL.off=TL.NT.clone().sub(J.head);TL.NL=TL.nl*N;
 pupils.forEach(p=>{p.visible=false;});EYES.forEach((e,i)=>{const s=i?1:0;b.head.add(e);e.position.copy(J['e'+s]).sub(J.head);e.position.z+=.034;e.scale.set(.012,.012,1);});
 for(let i=0;i<2;i++)for(let f=0;f<5;f++){const o=b['g'+i+f+'a'];if(o)o.userData.f=1;}
 BM.crawler=b;BM.cskin=bmSkin(md,b,mon,{rough:.55});BM.cskin.forEach(m=>cutMat(m.material));TL.ok=true;tlDrive(0);});}
// ===================== FLESH: every bone and every muscle =====================
// Fingers with three joints each, toes, ribs that open when he breathes in, shoulder blades that slide, muscles that swell when they pull,
// brows and cheeks, and now and then something that goes down all of that long throat.
const FL={ph:0,br:0,gt:3,gu:-1,gd:-1,tt:.5,tw:{},ra:[0,0],cu:[0,1].map(()=>[.3,.3,.3,.3,.3]),fk:[0,1].map(()=>[0,0,0,0,0]),mb:[0,0],mf:[0,0],mq:[0,0],mc:[0,0],jg:[0,0],jp:null,v:tlV(),w:tlV(),x:tlV(),y:tlV(),z:tlV(),q:new T.Quaternion(),e:new T.Euler(),cp:[],sj:0,cur:[0,0]};
const FLB=['mb','mt','mf','mq','mc'];
// push a point out of a capsule. Gives back how deep it was
function tlOut(p,a,c,r){const u=FL.x.copy(c).sub(a),w=FL.y.copy(p).sub(a),t=Math.max(0,Math.min(1,w.dot(u)/(u.lengthSq()||1e-9)));w.addScaledVector(u,-t);const d=w.length();if(d>=r)return 0;if(d<1e-4)w.set(0,0,1);else w.divideScalar(d);p.addScaledVector(w,r-d);return r-d;}
// push the piece of neck between two joints off a bone
function tlSeg(p,q,a,c,r,fp,fq){const u=FL.x.copy(q).sub(p),v=FL.y.copy(c).sub(a),w=FL.z.copy(p).sub(a),A=u.dot(u)||1e-9,B=u.dot(v),C=v.dot(v)||1e-9,D=u.dot(w),E=v.dot(w),den=A*C-B*B;let s=den<1e-9?.5:Math.max(0,Math.min(1,(B*E-C*D)/den)),t=Math.max(0,Math.min(1,(B*s+E)/C));s=Math.max(0,Math.min(1,(B*t-D)/A));w.addScaledVector(u,s).addScaledVector(v,-t);const d=w.length();if(d>=r||d<1e-4)return;w.multiplyScalar((r-d)/d);if(fp)p.addScaledVector(w,fq?1.15-s*.5:1/Math.max(.35,1-s));if(fq)q.addScaledVector(w,fp?.65+s*.5:1/Math.max(.35,s));}
// the neck as a rope with thickness: it lies on his chest, round his arms and over itself, never inside
function tlRope(jt,N,dt){const B=EB,b=TL.b;if(!FL.jp){FL.jp=jt.map(p=>p.clone());FL.js=false;}const P0=FL.jp,R=.050,k0=dt>0?1-Math.exp(-dt*17):1;let far=false;for(let k=1;k<N;k++)if(P0[k].distanceToSquared(jt[k])>.5)far=true;for(let k=1;k<N;k++)if(far||!FL.js)P0[k].copy(jt[k]);else P0[k].lerp(jt[k],k0);FL.js=true;P0[0].copy(jt[0]);P0[N].copy(jt[N]);
 const hc=FL.v.set(0,.03,-.015).multiplyScalar(B.hs).applyQuaternion(B.hq).add(B.hd),l=TL.nl,h1=FL.h1||(FL.h1=tlV()),h2=FL.h2||(FL.h2=tlV());h1.set(0,.075,-.02).multiplyScalar(B.hs).applyQuaternion(B.hq).add(B.hd);h2.set(0,-.20,.03).multiplyScalar(B.hs).applyQuaternion(B.hq).add(B.hd);
 for(let it=0;it<7;it++){for(let k=1;k<N;k++){const p=P0[k];if(k>1){tlOut(p,B.ch,B.nb,.100+R);tlOut(p,B.hip,B.ch,.085+R);}{const q=P0[k+1],fq=k+1<N;if(k<N-2){tlSeg(p,q,hc,h1,.112*B.hs+R,true,fq);tlSeg(p,q,hc,h2,.072*B.hs+R,true,fq);}for(let s=0;s<2;s++){tlSeg(p,q,b['a'+s].position,b['a'+s+'e'].position,.034+R,true,fq);tlSeg(p,q,b['a'+s+'e'].position,b['a'+s+'h'].position,.026+R,true,fq);tlSeg(p,q,b['a'+s+'h'].position,b['a'+s+'f'].position,.036+R,true,fq);}}if(k<N-1)tlOut(p,hc,FL.w.copy(hc).addScalar(1e-5),.105*B.hs+R*.8);
   for(let j=k+2;j<N;j++){const q=P0[j],w=FL.w.copy(q).sub(p),d=w.length(),m=j===k+2?.095:.112;if(d<m&&d>1e-5){w.multiplyScalar((m-d)/d*.5);p.sub(w);q.add(w);}}
   for(let j=0;j<N;j++){if(j>=k-2&&j<=k+1)continue;const d=tlOut(p,P0[j],P0[j+1],.100);}}
  for(let k=0;k<N;k++){const p=P0[k],q=P0[k+1],w=FL.w.copy(q).sub(p),d=w.length()||1e-5;w.multiplyScalar((d-l)/d*.5);if(k>0)p.add(w);if(k<N-1)q.sub(w);}}
 for(let k=1;k<N;k++){const p=P0[k],y=tlCeil(p.x,p.z)-.055;if(p.y>y)p.y=y;if(p.y<.08)p.y=.08;jt[k].copy(p);}}
// elbows out of the ribs, hands off his own body
function tlArmOut(k,n,sh,o1){const B=EB,b=TL.b,sd=k?1:-1,ax=FL.ax||(FL.ax=tlV());ax.set(sd,0,-.25).applyQuaternion(B.qc);for(let it=0;it<7;it++){const e2=tlLimb(b[n],sh,B.tg[k],B.pole[k],Object.assign(o1,{B:b[n+'e']}));const el=b[n+'e'].position;let deep=0,dt2=0;for(const t of [0,.25,.5,.75,1,1.25]){const p=FL.v.copy(el).lerp(o1.end,t),r=t>=1?.05:.028,s=FL.w.copy(p),d=Math.max(tlOut(p,B.ch,B.nb,.106+r),tlOut(p,B.hip,B.ch,.106+r));if(d>.004){s.subVectors(p,s);deep=Math.max(deep,d);B.pole[k].normalize().addScaledVector(ax,.35+d*3);if(t>.4){dt2=Math.max(dt2,d);B.tg[k].addScaledVector(s,t>.8?1.05:.7).addScaledVector(ax,d*.35);}}}if(deep<.005)break;}}
function tlFlesh(dt){const b=TL.b,J=TL.J,B=EB,t=elapsed,F=FL,hu=(M.state==='hunt'||DS.on&&DS.face>0||mode==='js'||mode==='tear')&&!(M.stun>0),q=F.q,e=F.e,hold=Math.min(1,TL.hold||0),K1=Math.min(1,dt*9);if(!b.g00a)return;
 const fol=(n,pn,ex,ey,ez,sx,sy,sz,ox,oy,oz,k)=>{const o=b[n],p=b[pn];k=k||1;o.position.copy(J[n]).sub(J[pn]);o.position.x+=ox||0;o.position.y+=oy||0;o.position.z+=oz||0;o.position.multiplyScalar(k).applyQuaternion(p.quaternion).add(p.position);o.quaternion.copy(p.quaternion).multiply(q.setFromEuler(e.set(ex,ey,ez)));o.scale.set(sx*k,sy*k,sz*k);};
 // breath: slow when he listens, panting when he runs, held when he hides
 F.rate=(F.rate||.3)+((hu?1.15:M.stun>0?.8:.27)-(F.rate||.3))*Math.min(1,dt*1.5);F.ph+=dt*F.rate*(1-hold*.95);const w=F.ph%1,br=w<.42?sst(0,.42,w):1-sst(.42,1,w),am=hu?1.35:1;F.br+=(br*am-F.br)*Math.min(1,dt*20);
 for(let s=0;s<2;s++){const g=s?1:-1;fol('rb'+s,'chest',-.05*F.br,g*.05*F.br,g*.055*F.br,1+.075*F.br,1+.02*F.br,1+.085*F.br,g*.004*F.br,.008*F.br,.004*F.br);}
 fol('bly','hip',0,0,0,1-.05*F.br,1,1.06-.22*F.br+(M.stun>0?.05*Math.sin(t*9):0),0,0,-.004*F.br);
 // a muscle jumps under the skin somewhere
 F.tt-=dt;if(F.tt<=0){F.tt=hu?rr(.08,.35):rr(.3,1.9);const n=MT.pick(FLB)+(Math.random()<.5?0:1);F.tw[n]=1;if(Math.random()<.6)F.fk[Math.random()<.5?0:1][(Math.random()*5)|0]=rr(-.45,.7);}for(const n in F.tw){F.tw[n]-=dt*7;if(F.tw[n]<=0)delete F.tw[n];}const tw=n=>F.tw[n]?Math.sin(F.tw[n]*9.4)*.10:0;
 for(let k=0;k<2;k++){const g=k?1:-1,a='a'+k,up=F.v.copy(b[a+'e'].position).sub(b[a].position).normalize(),fo=F.w.copy(b[a+'h'].position).sub(b[a+'e'].position).normalize(),bend=Math.acos(Math.max(-1,Math.min(1,up.dot(fo)))),th=F.x.set(0,-1,0).applyQuaternion(B.qc),ra=Math.acos(Math.max(-1,Math.min(1,up.dot(th))));
  F.ra[k]+=(ra-F.ra[k])*K1;const R1=F.ra[k],fw=up.dot(F.y.set(0,0,1).applyQuaternion(B.qc));
  // the shoulder girdle goes with the arm
  fol('sc'+k,'chest',-.10*fw,g*.22*fw,g*.20*R1,1,1,1,g*.010*R1,.006*R1,-.006*R1+.010*fw);fol('cl'+k,'chest',0,-g*.14*fw,g*.12*R1,1,1,1,0,.004*R1,0);
  // arms: the front swells when it bends, the back when it reaches, the forearm when the hand closes
  const pull=Math.min(1,bend/1.9),ex=Math.max(0,1-bend/.7)*Math.min(1,R1/1.1),cu=B.curl[k],gr=Math.min(1,Math.abs(cu)/1.3);F.mb[k]+=(pull-F.mb[k])*K1;F.mf[k]+=(Math.max(gr,ex*.6)-F.mf[k])*K1;F.cur[k]+=(ex-F.cur[k])*K1;const mb=F.mb[k],mf=F.mf[k];
  fol('mb'+k,a,0,0,0,1+.34*mb+tw('mb'+k),1-.16*mb,1+.55*mb+tw('mb'+k),0,.030*mb,.007*mb);fol('mt'+k,a,0,0,0,1+.30*F.cur[k]+tw('mt'+k),1,1+.45*F.cur[k]+tw('mt'+k),0,.012*F.cur[k],-.004*F.cur[k]);fol('mf'+k,a+'e',0,.10*Math.sin(t*2+k),0,1+.30*mf+tw('mf'+k),1-.06*mf,1+.34*mf+tw('mf'+k),0,.012*mf,0);
  // five fingers, three joints each. They never do the same thing at the same time
  const dr=TL.drum>0&&k===(TL.drK||0);for(let f=0;f<5;f++){F.fk[k][f]*=Math.exp(-dt*7);const idle=cu>1.2?.03*Math.sin(t*23+f):hu?.13*Math.sin(t*(4.6+f*.7)+f*1.7+k):.13*Math.sin(t*(.7+f*.13)+f*1.1+k*2),want=cu+idle+F.fk[k][f]*(cu>1.2?.2:1)-(dr?.55*Math.max(0,Math.sin(t*15-f*1.05)):0);F.cu[k][f]+=(want-F.cu[k][f])*Math.min(1,dt*(hu?26:13-f*1.3));
   const c=F.cu[k][f],c0=Math.max(-.5,c),bc=Math.max(-.12,c),cl=Math.min(1,Math.max(0,c)),n='g'+k+f;if(f<4){const sp=(f-1.5)*(hu&&cu<.8?.07:.015)-(f-1.5)*.17*cl;fol(n+'a',a+'h',c0*.62,0,sp,1,1,1);fol(n+'b',n+'a',bc*.88+.10,0,0,1,1,1);fol(n+'c',n+'b',bc*.66+.20,0,0,1,1,1);}
   else{fol(n+'a',a+'h',c0*.35,0,g*c0*.42,1,1,1);fol(n+'b',n+'a',bc*.35,0,g*bc*.40,1,1,1);fol(n+'c',n+'b',bc*.45+.05,0,g*bc*.25,1,1,1);}}
  // legs: the thigh takes the weight, the calf pushes off, the toes grip
  const l='l'+k,t1=F.v.copy(b[l+'e'].position).sub(b[l].position).normalize(),s1=F.w.copy(b[l+'h'].position).sub(b[l+'e'].position).normalize(),kb=Math.acos(Math.max(-1,Math.min(1,t1.dot(s1)))),ft=TL.foot[k],dn=ft.up?0:1,hl=Math.max(0,ft.p||0);
  F.mq[k]+=((dn?.35+Math.min(1,kb/1.2)*.65:.1)-F.mq[k])*Math.min(1,dt*12);F.mc[k]+=((dn?Math.min(1,.25+hl*2.4):.05)-F.mc[k])*Math.min(1,dt*14);if(dn&&!F['d'+k])F.jg[k]=1;F['d'+k]=dn;F.jg[k]*=Math.exp(-dt*7);const ji=F.jg[k]*Math.sin(F.jg[k]*22)*.10;
  fol('mq'+k,l,0,0,0,1+.24*F.mq[k]+ji+tw('mq'+k),1-.05*F.mq[k],1+.30*F.mq[k]+ji+tw('mq'+k),0,.012*F.mq[k]+ji*.05,.003*F.mq[k]);fol('mc'+k,l+'e',0,0,0,1+.38*F.mc[k]+ji*.7+tw('mc'+k),1-.10*F.mc[k],1+.42*F.mc[k]+ji*.7+tw('mc'+k),0,.030*F.mc[k],-.004*F.mc[k]);
  fol('to'+k,l+'h',-Math.max(-.5,Math.min(.8,ft.p||0))*.95+(dn&&hl<.02?.10*Math.max(0,Math.sin(t*1.3+k*2)):ft.up?.28:0),0,0,1,1,1);
  // the face
  const jw=Math.max(0,B.jaw||0),an=hu?1:0;F.an=(F.an||0)+(an-(F.an||0))*Math.min(1,dt*3);const v1=F.an,tb=Math.sin(t*3.1+k*2.4)*.004*(1-v1);fol('bw'+k,'head',.10*v1,0,-g*(.16*v1-.10*(1-v1)*Math.max(0,Math.sin(t*.6+k*1.9))),1,1,1+.10*v1,-g*.003*v1,-.007*v1+tb+jw*.004,.003*v1,B.hs);fol('ck'+k,'head',-jw*.10,0,g*jw*.05,1-.06*Math.min(1,jw),1+.10*Math.min(1.2,jw),1,-g*.004*jw,-.010*jw+Math.sin(t*17+k)*.0012*v1,0,B.hs);}
 // something goes down the throat, or comes up it before he screams
 F.gt-=dt;if(F.gu<0&&F.gt<=0){F.gt=rr(4,13);F.gu=0;F.gd=Math.random()<.75?-1:1;}if(F.gu>=0){F.gu+=dt/(F.gd>0?.55:1.5);if(F.gu>1.25)F.gu=-1;}
 const N=TL.N,p0=F.gu<0?-9:F.gd<0?N-.5-F.gu*(N+1):F.gu*(N+1)-1,st=Math.min(1,Math.max(0,(B.nb.distanceTo(B.nt)/TL.NL-.55)/.42));for(let k=0;k<N;k++){const o=b['n'+k],g=.40*Math.exp(-((k-p0)*(k-p0))/.55),sw=(jwv=>.10*Math.min(1,jwv)*(1+.5*Math.sin(t*38+k)))(Math.max(0,(B.jaw||0)-.55)),x=1+g+sw-.10*st+.02*Math.sin(t*2.2-k*.7);o.scale.x=x;o.scale.z=x*(1+g*.25);}}
// ---- turn the numbers in EB into bones ----
// is there a wall between his chest and this spot (his units)? His hands fold back instead of going into it
function tlWall(x,z,ox,oz){const L=TL.wl;if(!L||!L.length)return false;const mp=mon.position,c=Math.cos(mon.rotation.y),s=Math.sin(mon.rotation.y),w=(a,b)=>[mp.x+(a*c+b*s)*TLU,mp.z+(b*c-a*s)*TLU],p=w(x,z),o=w(ox,oz);for(let i=0;i<L.length;i++)if(segBox(o[0],o[1],p[0],p[1],L[i]))return true;return false;}
function tlSolve(){const b=TL.b,J=TL.J,B=EB;
 b.hip.position.copy(B.hip);b.hip.quaternion.copy(B.qh);
 b.chest.position.copy(TT.a.copy(J.chest).sub(J.hip).applyQuaternion(B.qh).add(B.hip));b.chest.quaternion.copy(B.qc);B.ch.copy(b.chest.position);
 const at=(n)=>TT.w.copy(J[n]).sub(J.chest).applyQuaternion(B.qc).add(B.ch);
 B.nb.copy(at('n0'));tlOut(B.hd,B.ch,B.nb,.205);tlOut(B.hd,B.hip,B.ch,.195);B.nt.copy(TL.off).multiplyScalar(B.hs).applyQuaternion(B.hq).add(B.hd);
 // the neck is broken in four places. It is exactly as long as his neck is, so whatever he does not need is folded into zigzags;
 // when the head goes for you the folds open and it shoots out straight. No fold ever goes through a ceiling or a lintel
 const N=TL.N,t0=TT.hz.set(0,1,.10).normalize().applyQuaternion(B.qc).clone(),t1=TT.u.set(0,1,.25).normalize().applyQuaternion(B.hq).clone(),d=B.nb.distanceTo(B.nt);if(B.arch>0)t1.lerp(B.nd,B.arch).normalize();
 const Z=TL.zz||(TL.zz=[2,4,6,8].map((n,i)=>({n,t:n/10,sg:i%2?1:-1,a:0,v:0,to:0,c:0,g:1})));
 const sd=TT.p.set(B.nt.z-B.nb.z,0,-(B.nt.x-B.nb.x));if(sd.lengthSq()<1e-4)sd.set(1,0,0);sd.normalize();const Sx=sd.x,Sz=sd.z,fx=-sd.z,fz=sd.x,h=Math.min(.34,.10+d*.14),co=TL.co||(TL.co=[0,1,2,3,4,5].map(tlV));
 B.p1.copy(B.nb).addScaledVector(t0,h);B.p2.copy(B.nt).addScaledVector(t1,-h*.8);co[0].copy(B.nb);co[5].copy(B.nt);
 const cur=w=>{let L=0;for(let i=0;i<4;i++){const z=Z[i],t=z.t,k=1-t,p=co[i+1];p.set(0,0,0).addScaledVector(B.nb,k*k*k).addScaledVector(B.p1,3*k*k*t).addScaledVector(B.p2,3*k*t*t).addScaledVector(B.nt,t*t*t);const e=w*z.sg*z.g,c=Math.cos(z.a),s2=Math.sin(z.a);p.x+=(Sx*c+fx*s2*.45)*e;p.z+=(Sz*c+fz*s2*.45)*e;p.y+=s2*e*.8;const y=tlCeil(p.x,p.z);if(p.y>y-.14)p.y=y-.14*Math.exp(-(p.y-(y-.14))/.14);if(p.y<.5)p.y=.5;L+=p.distanceTo(co[i]);}return L+co[5].distanceTo(co[4]);};
 let L=0;if(d>TL.NL*.985)L=cur(0);else{let lo=0,hi=.75;L=cur(hi);if(L>TL.NL)for(let k=0;k<10;k++){const m=(lo+hi)/2;L=cur(m);if(L>TL.NL)hi=m;else lo=m;}}
 const jt=TL.jt||(TL.jt=Array.from({length:N+1},tlV));{const cl=[0];for(let i=0;i<5;i++)cl.push(cl[i]+co[i].distanceTo(co[i+1]));for(let k=0;k<=N;k++){const w=k/N*5,i=Math.min(4,Math.floor(w));jt[k].copy(co[i]).lerp(co[i+1],w-i);}tlRope(jt,N,TL.dt||0);}
 // carried along bone by bone, so it never twists up; the turn that is left over is shared out down its whole length
 {const up=TT.c,q=TT.r.copy(B.qc);for(let k=0;k<N;k++){const o=b['n'+k];up.copy(jt[k+1]).sub(jt[k]);const l=up.length();up.divideScalar(l||1);TT.u.copy(TT.up).applyQuaternion(q);TT.q.setFromUnitVectors(TT.u,up);q.premultiply(TT.q);o.position.copy(jt[k]);o.quaternion.copy(q);o.scale.set(1,Math.max(.6,Math.min(1.5,l/TL.nl)),1);}
  TT.w.copy(TT.up).applyQuaternion(q);TT.a.set(0,0,1).applyQuaternion(B.hq);TT.a.addScaledVector(TT.w,-TT.a.dot(TT.w));TT.u.set(0,0,1).applyQuaternion(q);if(TT.a.lengthSq()>.04){TT.a.normalize();const s=TT.d.crossVectors(TT.u,TT.a).dot(TT.w),a=Math.atan2(s,TT.u.dot(TT.a));let da=a-(TL.tw||0);while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;TL.tw=Math.max(-4,Math.min(4,(TL.tw||0)+da));}for(let k=0;k<N;k++){const o=b['n'+k];o.quaternion.multiply(TT.q.setFromAxisAngle(TT.up,(TL.tw||0)*(k+1)/N));}}
 b.head.position.copy(B.hd);b.head.quaternion.copy(B.hq);b.head.scale.setScalar(B.hs);b.jaw.position.copy(J.jaw).sub(J.head).multiplyScalar(B.hs).applyQuaternion(B.hq).add(B.hd);b.jaw.quaternion.copy(B.hq).multiply(TT.q.setFromAxisAngle(TT.c.set(1,0,0),B.jaw));b.jaw.scale.setScalar(B.hs);
 [0,1].forEach(k=>{const e=TL.ey[k],o=b['e'+k];o.position.copy(J['e'+k]).sub(J.head).multiplyScalar(B.hs).applyQuaternion(B.hq).add(B.hd);TT.eu.set(e.x,e.y,0);o.quaternion.copy(B.hq).multiply(TT.q.setFromEuler(TT.eu));o.scale.setScalar(B.hs);
  const o1=TL.arm[k],n='a'+k,sh=TT.hp.copy(at(n)).clone(),fl=B.fl||0;{const u=Math.min(2.4,FL.ra[k]);sh.y+=.012*u;}let hk=B.wl?Math.min(1,(TL.hk[k]||1)+(TL.dt||0)*2.2):1;const gx=B.tg[k].x,gz=B.tg[k].z,ox=B.ch.x*.6+(k?.19:-.19),oz=B.ch.z*.6+.2;if(hk<1){B.tg[k].x=ox+(gx-ox)*hk;B.tg[k].z=oz+(gz-oz)*hk;}
  tlArmOut(k,n,sh,o1);
  // solve the arm; if a finger would go through the floor, a sill or a ceiling, move the whole hand and solve it again
  for(let it=0,pu=0;it<9;it++){tlLimb(b[n],sh,B.tg[k],B.pole[k],Object.assign(o1,{B:b[n+'e']}));const h=b[n+'h'],f=b[n+'f'];h.position.copy(o1.end);h.quaternion.copy(b[n+'e'].quaternion);if(B.ang[k]!==null){TT.eu.set(B.ang[k],B.hy||0,0);h.quaternion.slerp(TT.q.setFromEuler(TT.eu),.85);}else h.quaternion.multiply(TT.q.setFromAxisAngle(TT.c.set(1,0,0),.12));
   f.position.copy(J[n+'f']).sub(J[n+'h']).applyQuaternion(h.quaternion).add(h.position);f.quaternion.copy(h.quaternion).multiply(TT.q.setFromAxisAngle(TT.c.set(1,0,0),B.curl[k]));
   if(it>7)break;let up=0,wl=false;for(let q=0;q<5;q++){TT.c.set([-.12,.12,0,0,0][q],[-.46,-.46,-.54,-.25,0][q],[.03,.03,.06,0,0][q]).applyQuaternion(f.quaternion).add(f.position);up=Math.max(up,fl+tlSill(TT.c.x,TT.c.z)+.022-TT.c.y);if(B.wl&&!wl)wl=tlWall(TT.c.x,TT.c.z,ox,oz);}
   if(B.wl&&!wl){const E=b[n+'e'].position;wl=tlWall(E.x,E.z,ox,oz);if(wl)B.pole[k].x*=.4;}
   if(wl&&hk>.12){hk=Math.max(.1,hk-.14);B.tg[k].x=ox+(gx-ox)*hk;B.tg[k].z=oz+(gz-oz)*hk;B.tg[k].y=Math.max(B.tg[k].y,sh.y-1.12);if(B.ang[k]!==null)B.ang[k]=B.ang[k]*.6;}else if(up<.004||pu++>1)break;
   if(up>=.004)B.tg[k].y=Math.min(B.tg[k].y+up*1.05,sh.y+.5);}
  TL.hk[k]=hk;
  const l=TL.leg[k],m='l'+k;TT.hp.copy(J[m]).sub(J.hip).applyQuaternion(B.qh).add(B.hip);const F=B.ft[k];TT.hz.set((k?1:-1)*.28,.12,1);tlLimb(b[m],TT.hp,F,TT.hz,Object.assign(l,{B:b[m+'e']}));const w=b[m+'h'];w.position.copy(l.end);TT.eu.set(TL.foot[k].p||0,TL.foot[k].a||0,0);w.quaternion.setFromEuler(TT.eu);});
 b.bell.position.copy(at('bell'));TT.eu.set(TL.bs.x||0,0,TL.bs.z||0);b.bell.quaternion.setFromEuler(TT.eu);tlFlesh(TL.dt||0);}
// ---- feet: each one is put down in the world and stays there until it has to move ----
function tlFeet(dt,hx,hz,flY){const mp=mon.position,yw=mon.rotation.y,c=Math.cos(yw),s=Math.sin(yw),wx=mp.x+(hx*c+hz*s)*TLU,wz=mp.z+(hz*c-hx*s)*TLU,F=TL.foot;
 let vx=wx-TL.lx,vz=wz-TL.lz;const jump=Math.hypot(vx,vz)>1.1||!isFinite(vx+vz);TL.lx=wx;TL.lz=wz;const side=k=>{const o=(k?1:-1)*.135*TLU;return [wx+c*o,wz-s*o];};
 if(jump||dt<=0){F.forEach((f,k)=>{if(jump||!isFinite(f.x)||Math.hypot(f.x-wx,f.z-wz)>1.6){const q=side(k);f.x=q[0]+s*(k?.16:-.14);f.z=q[1]+c*(k?.16:-.14);f.y=0;f.up=false;f.a=0;f.p=0;}});TL.sp=0;}
 else{const d=Math.hypot(vx,vz),v=d/dt;TL.sp=(TL.sp||0)+(Math.min(12,v)-(TL.sp||0))*Math.min(1,dt*8);const sp=TL.sp;TL.run+=(Math.max(0,Math.min(1,(sp-2.8)/3.6))-TL.run)*Math.min(1,dt*4);const run=TL.run,cyc=1.75+2.5*run,be=.62-.2*run;if(d>1e-4){TL.vx=(TL.vx||0)*.8+vx/d*.2;TL.vz=(TL.vz||0)*.8+vz/d*.2;}
  let ad=d/cyc;const far=F.some((f,k)=>{const q=side(k);return !f.up&&Math.hypot(f.x-q[0],f.z-q[1])>.42;});if(sp<.5&&(F.some(f=>f.up)||far))ad=Math.max(ad,dt*1.25);TL.ph=(TL.ph+ad)%1;const go=Math.min(1,sp/.6);
  F.forEach((f,k)=>{const u=(TL.ph+k*.5)%1;if(u<be){if(f.up){f.up=false;f.y=0;tlStep(k,sp);}f.p=u/be>.72&&sp>.4?(u/be-.72)*1.6*(1+run):0;}else{if(!f.up){f.up=true;f.sx=f.x;f.sz=f.z;f.sa=f.a;}const w=(u-be)/(1-be),q=side(k),n=((1-u)+be*.5)*cyc*go,tx=q[0]+(TL.vx||0)*n,tz=q[1]+(TL.vz||0)*n,e=w*w*(3-2*w);f.x=f.sx+(tx-f.sx)*e;f.z=f.sz+(tz-f.sz)*e;f.y=Math.sin(w*Math.PI)*(.10+.20*run+.05*go);f.p=(.65*(1-w)-.25*Math.sin(w*Math.PI))*go;}
   if(Math.hypot(f.x-wx,f.z-wz)>2.6){const q=side(k);f.x=q[0];f.z=q[1];f.y=0;f.up=false;}});}
 // a smashed wall still has a sill: he puts a foot on it and steps over
 const HL2=GH.on&&!HS.on?GD.hole:[];
 F.forEach((f,k)=>{const dx=(f.x-mp.x)/TLU,dz=(f.z-mp.z)/TLU;let sl=0;for(const e of HL2){if(!e.hole||e.want)continue;const a=Math.abs(e.d?f.z-e.z:f.x-e.x),l=Math.abs(e.d?f.x-e.x:f.z-e.z);if(l<1.1&&a<.62)sl=Math.max(sl,1-sst(.16,.62,a));}f.sl=(f.sl||0)+(sl-(f.sl||0))*(dt>0?Math.min(1,dt*22):1);EB.ft[k].set(dx*c-dz*s,flY+.052+f.sl*.42+f.y*(1-f.sl*.5)+Math.sin(Math.max(0,f.p||0))*.10,dx*s+dz*c);f.a=(k?1:-1)*.12;});}
function tlStep(k,sp){if(mode!=='play'||!TL.pl0||!actx)return;const d=Math.hypot(mon.position.x-P.x,mon.position.z-P.z);const hs=GH.on&&!HS.on;if(d>(hs?GD.hr||17:16))return;const q=TL.hold>.5?.18:1,ga=hs?GD.ga||.3:.55;try{smp(sp>3?'mrun':'mstep',(sp>3?1.05:.85)*ga*q,{lp:hs&&GD.lp||0,dest:panner,rate:rr(.84,1)*(hs&&GD.rt||1)})||smp('thud',Math.min(.6,.16+sp*.06)*q,{dest:panner,rate:rr(.62,.8),dur:.3});if(sp<4&&Math.random()<.4)smp('creak',.3*q,{dest:panner,rate:rr(.6,.9),dur:.5});if(TL.hold<.4&&d<11&&k)tlBell(.05+.05*Math.min(1,sp/5));TL.bs.vz=(TL.bs.vz||0)+(k?1:-1)*(1+sp*.3);TL.bs.vx=(TL.bs.vx||0)-(.6+sp*.25);}catch(e){}}
function tlBell(g){try{const f=1870*rr(.985,1.015);tone({type:'sine',f,g,dur:.9,dest:panner});tone({type:'sine',f:f*2.71,g:g*.45,dur:.45,dest:panner});tone({type:'sine',f:f*5.1,g:g*.18,dur:.16,dest:panner});}catch(e){}}
// ---- how much room is over his head here (his units)? Doorways and broken walls are low ----
const TLT={open:2.32/TLU,hole:2.04/TLU,ceil:3/TLU};
function tlNear(){const L=TL.ne||(TL.ne=[]);L.length=0;if(GH.on&&!HS.on){const mp=mon.position;for(const e of GH.ED){if(!(e.want||e.hole)||e.kind==='none')continue;if(Math.abs(e.x-mp.x)<4.4&&Math.abs(e.z-mp.z)<4.4)L.push(e);}}}
// the most room there is at this spot, less c (how far the thing you are asking for sticks up)
function tlRoom(x,z,c,w){if(HS&&HS.on)return TLT.open+.12-c;if(!GH.on)return 3.6-c;let y=TLT.ceil-c;const L=TL.ne||[];for(let i=0;i<L.length;i++){const e=L[i],dx=Math.abs(e.x-x),dz=Math.abs(e.z-z),a=e.d?dz:dx,l=e.d?dx:dz;if(a>1.3||l>1.6)continue;const t=(e.hole&&!e.want?TLT.hole:TLT.open)-c;if(t<y)y=Math.min(y,t+(TLT.ceil-c-t)*sst(w||.20,1.15,a));}return y;}
function tlSill(x,z){const L=TL.ne||[];if(!L.length||HS.on||!GH.on)return 0;const mp=mon.position,c=TL.cy2,s=TL.sy2,wx=mp.x+(x*c+z*s)*TLU,wz=mp.z+(z*c-x*s)*TLU;let y=0;for(let i=0;i<L.length;i++){const e=L[i];if(!e.hole||e.want)continue;const a=Math.abs(e.d?wz-e.z:wx-e.x),l=Math.abs(e.d?wx-e.x:wz-e.z);if(l<1.4&&a<.6)y=Math.max(y,.44*(1-sst(.16,.6,a)));}return y;}
function tlCeil(x,z){const mp=mon.position,c=TL.cy2,s=TL.sy2;return tlRoom(mp.x+(x*c+z*s)*TLU,mp.z+(z*c-x*s)*TLU,.075,.16);}
function tlDoor(x,z){let b=null,bd=1.7;if(!GH.on||HS.on)return null;for(const e of GH.ED){if(!e.want||e.kind==='none')continue;const a=Math.abs(e.d?e.z-z:e.x-x),l=Math.abs(e.d?e.x-x:e.z-z);if(l>1.1||a>bd)continue;bd=a;b=e;}return b;}
// free space in front of his chest, in his units
function tlAhead(x,z,fx,fz,R2){if(!GH.on||HS.on)return R2;const L=edNear(x,z,R2*TLU+.3);let s=.1;for(;s<R2;s+=.1){const a=x+fx*s*TLU,c=z+fz*s*TLU;let h=false;for(const b of L)if(a>b.x0-.12&&a<b.x1+.12&&c>b.z0-.12&&c<b.z1+.12){h=true;break;}if(h)break;}return s;}
const tlLoc=(v,x,y,z)=>{const dx=(x-mon.position.x)/TLU,dz=(z-mon.position.z)/TLU,c=Math.cos(mon.rotation.y),s=Math.sin(mon.rotation.y);return v.set(dx*c-dz*s,(y-mon.position.y)/TLU,dx*s+dz*c);};
// ---- moving about the house by himself ----
// TL.up: 0 = the head hangs upside down, he is only listening. 1 = the right way up: he has heard you.
// TL.bk: 1 = the neck hangs down his back and the head dangles behind him
function tlPlay(dt){const B=EB,mp=mon.position,yw=mon.rotation.y,fx=Math.sin(yw),fz=Math.cos(yw),W=(x,z)=>[mp.x+(x*fz+z*fx)*TLU,mp.z+(z*fz-x*fx)*TLU],hunt=(M.state==='hunt'||DS.on&&DS.face>0)&&!(M.wind>0),wind=M.wind>0,stun=M.stun>0,run=TL.run,t=elapsed,pd=Math.hypot(mp.x-P.x,mp.z-P.z);
 const S=TL.S||(TL.S={hy:1.04,hz:-.3,p:.6,x:0,y:1.6,z:.65,yaw:0,pit:.1,rol:0,lean:0,ex:0});const pn=PUN.on?PUN:null,cr=W(0,S.hz+.15),rc=tlRoom(cr[0],cr[1],0),kB=1-Math.max(0,Math.min(1,(rc-1.40)/.82)),still=(M.pause>0||AP.fz>0||M.rearT>0)&&!hunt&&!DS.on,sly=(M.state==='sneak'||M.state==='creep'||M.state==='ambush'||M.state==='stalk')&&!hunt,calm=!hunt&&!wind&&!stun&&!pn;
 const eat=M.eatT>0?Math.min(1,M.eatT*1.5,(M.eatDur-M.eatT+.01)*2):0,sn2=M.sniffT>0?Math.min(1,M.sniffT*3):0,tl=M.tall>0?Math.min(1,(TALLT-M.tall)*1.2,M.tall*2.5):0;
 TL.mir+=((still&&pd<8&&!P.hidden&&P.sneak&&clearLine(mp.x,mp.z,P.x,P.z)?1:0)-TL.mir)*Math.min(1,dt*2.5);
 // is the head up? It takes a moment to come round, and everybody in the house hears it do it
 {const to=(hunt||wind||pn)?1:0,was=TL.up||0;TL.up=was+Math.max(-dt*.9,Math.min(dt*(wind?2.6:4),to-was));if(to&&was<.05&&TL.up>=.05-1e-9&&pd<16){for(let i=0;i<5;i++){if(!i&&smp('mneck',1.15,{dest:panner,rate:rr(.8,1)}))break;smp('snap',1.1-i*.1,{dest:panner,rate:.55+i*.13,at:i*.085});}}}
 TL.bT=(TL.bT===undefined?rr(4,9):TL.bT)-dt;if(TL.bT<=0){TL.bw=TL.bw?0:1;TL.bT=TL.bw?rr(7,14):rr(9,18);if(calm&&pd<13){smp('mneck',.75,{dest:panner,rate:.75})||smp('snap',.7,{dest:panner,rate:.6});smp('creak',.4,{dest:panner,rate:.7,dur:.5});}}
 const bw=calm&&TL.bw&&!eat&&!sn2&&!tl&&!TL.mir&&!sly?1:0;TL.bk=(TL.bk||0)+Math.max(-dt*(calm?.75:3.2),Math.min(dt*.75,bw-(TL.bk||0)));const bk=sst(0,1,TL.bk),up=sst(0,1,TL.up);
 const G={hy:1.06-.10*run-.13*kB-.30*TL.mir-.12*eat+.12*tl*(1-kB)-(sly?.10:0),p:.50+.32*run+.80*kB+.30*eat-.36*tl*(1-kB)+(sly?.16:0)-.26*bk*(1-kB),x:.20*Math.sin(t*.43),y:1.50-(sly?.16:0)-.50*TL.mir,z:.80,yaw:AP.h[1]*.7,pit:-.10,rol:0,lean:-AP.yr*.03*(1+run),ex:0};
 let rate=5+6*run;
 // hunting: the folds open and close as he runs, the head shoots forward with every stride
 if(hunt){const st=Math.sin(TL.ph*Math.PI*4);G.y=1.46+.10*st;G.z=1.02+.20*st;G.x=.14*Math.sin(TL.ph*Math.PI*2);G.pit=.06;G.rol=.16*Math.sin(TL.ph*Math.PI*2+1);G.yaw=AP.h[1]*.4;rate=14;}
 if(still){G.x=.20*Math.sin(t*.37)+(AP.nk?AP.nk*.16:0);G.z=.74+.12*Math.sin(t*.53);G.yaw+=.28*Math.sin(t*.61);G.rol+=.22*Math.sin(t*.29)+(M.tilt||0)*.5;}
 if(tl){G.y=1.92-.30;G.z=.52;G.x=.34*Math.sin(t*.5+1);G.rol=.45*Math.sin(t*.7)*tl;}
 if(eat){G.y+=(.62+.05*Math.sin(t*9)-G.y)*eat;G.z=.86;G.rol+=.3*Math.sin(t*5);}
 if(sn2){G.y+=(.98+.14*Math.sin(t*2.6)-G.y)*sn2;G.x=.36*Math.sin(t*3.1);}
 if(wind){const q=1-M.wind/.75;rate=12;G.hy=1.0;G.p=.32+.1*q;G.y=1.70;G.z=.16;G.pit=-.10+sn(t*22,1)*.10;G.rol=M.tw*.30;}
 if(M.lunge>0){G.z+=.34;G.y-=.10;rate=16;}
 if(stun){rate=10;G.hy=.80;G.p=.95+M.tw*.12;G.y=1.05+sn(t*9,2)*.08;G.z=.58;G.x=M.tw*.22;G.pit=.5;G.rol=M.tw*.7;G.yaw=M.tw*.7;}
 if(pn){rate=11;G.hy=.98;G.p=.55;G.yaw=0;if(pn.st===0){G.y=1.58;G.z=.40;G.x=-.14*pn.sd;G.rol=.55*pn.sd;G.pit=.05;}else{G.p=.72;G.y=1.38;G.z=.50;G.x=-.24*pn.sd;G.rol=.30*pn.sd+sn(t*17,3)*.1;}}
 if(TL.hurt>0&&!stun)TL.hurt-=dt;
 // he looks at what he is after, and the head stops short of it
 if(hunt&&!P.hidden){tlLoc(TT.w,P.x,1.5,P.z);if(TT.w.z>.2&&Math.abs(TT.w.x)<TT.w.z*1.2){G.z=Math.min(G.z,Math.max(.12,TT.w.z-.42));G.yaw=Math.max(-.8,Math.min(.8,Math.atan2(TT.w.x-S.x,Math.max(.2,TT.w.z-S.z))));G.x+=Math.max(-.35,Math.min(.35,TT.w.x*.6));}}
 for(const k in G){const v=(k==='rol'||k==='yaw'?rate*1.3:rate);S[k]+=(G[k]-S[k])*(1-Math.exp(-v*dt));if(!isFinite(S[k]))S[k]=G[k];}
 S.hz=-.30-.10*run+.04*kB;
 // from hanging down the back, up and over, to hanging in front
 let hx=S.x*(1-bk*.6),hz=S.z*(1-bk)+(S.hz-.42-.06*Math.sin(t*1.3))*bk,hy=S.y+(1.16-S.y)*bk+Math.sin(bk*Math.PI)*.55;
 // nothing of him goes into a wall: the head keeps the length of a hand away from it
 {const c0=W(0,S.hz+.05);const lim=(tx,tz)=>{const q=W(tx,tz),dx=q[0]-c0[0],dz=q[1]-c0[1],d=Math.hypot(dx,dz)/TLU;if(d<.05)return 1;const R2=tlAhead(c0[0],c0[1],dx/d/TLU,dz/d/TLU,d+.22);return Math.min(1,Math.max(.12,(R2-.20)/d));};const k=lim(hx,hz);S.k=S.k===undefined?k:k<S.k?S.k+(k-S.k)*Math.min(1,dt*18):S.k+(k-S.k)*Math.min(1,dt*6);S.k=Math.min(S.k,k+.06);hx*=S.k;hz=S.hz+.05+(hz-S.hz-.05)*S.k;}
 // upside down his chin is on top, the right way up it is his skull
 const inv=1-up*(1-bk),q0=W(hx,hz),hr=Math.min(tlRoom(q0[0],q0[1],.27+.09*inv,.36),2.4);hy=Math.min(hy,hr);
 const pz=TL.ph*Math.PI*4,mv=Math.min(1,(TL.sp||0)/.8),bob=-Math.cos(pz)*.026*(1+run)*mv,sw=Math.sin(TL.ph*Math.PI*2)*.055*mv*(1-run*.5),br=Math.sin(t*(hunt?6:1.7))*.012,hit=Math.pow(Math.max(0,Math.cos(pz+.5)),4)*mv;
 B.fl=0;tlFeet(dt,0,S.hz,0);B.hip.set(sw,S.hy+bob,S.hz);
 // hips and shoulders turn against each other, the back gives with every step
 TT.eu.set(S.p*.45+hit*.03,sw*2.6,S.lean-sw*1.3);B.qh.setFromEuler(TT.eu);TT.eu.set(S.p+br+bob*.8+hit*.05*(1+run),-sw*3.4,S.lean+sw*1.7);B.qc.setFromEuler(TT.eu);
 // the head is a weight on a rope: it lags, swings and settles
 if(!TL.pd)TL.pd={x:{x:0,v:0},y:{x:0,v:0},z:{x:0,v:0}};const lg=1-.75*up,PX=spring(TL.pd,'x',-(TL.acx||0)*.05*lg-sw*1.5,7,.22,dt),PY=spring(TL.pd,'y',-hit*.10*lg,13,.25,dt),PZ=spring(TL.pd,'z',-((TL.sp||0)-(TL.sp1||0))*.10*lg,6,.2,dt);TL.sp1=(TL.sp1||0)+((TL.sp||0)-(TL.sp1||0))*Math.min(1,dt*2);TL.acx=AP.yr;
 B.hd.set(hx+Math.max(-.14,Math.min(.14,PX)),hy+Math.max(-.12,Math.min(.03,PY))+(hunt?sn(t*13,2)*.014:0),hz+Math.max(-.15,Math.min(.15,PZ))*S.k);
 {const roll=Math.PI*(1-up)*(1-bk)+S.rol,pit=S.pit-Math.PI*bk*1.0;TT.eu.set(pit+PZ*1.6,S.yaw,roll+PX*1.4+(hunt?sn(t*12,4)*.05:0));B.hq.setFromEuler(TT.eu);B.hs=1;}
 B.arch=1-up;B.nd.set(0,-1,.25*(1-2*bk)).normalize();
 // the broken places shift by themselves, one at a time, with a crack
 (TL.zz||[]).forEach((z,i)=>{z.c-=dt;if(z.c<=0){z.c=rr(1.2,5)*(hunt?.35:1);z.to=rr(-.35,.35)+(hunt?0:(z.sg>0?.85:.55));z.gt=rr(.75,1.35);if(calm&&pd<9&&Math.random()<.45)smp('snap',.42,{dest:panner,rate:rr(.7,1.3),dur:.1});}z.a=spring(z,'sa',z.to,17,.38,dt);z.g+=((z.gt||1)-z.g)*Math.min(1,dt*9);});
 B.jaw=wind?.42+sn(t*31,1)*.03:hunt?.16+.10*Math.sin(t*7)+(M.lunge>0?.24:0):stun?.38:eat?.05+.2*Math.abs(Math.sin(t*9)):-.20+.05*Math.sin(t*1.3)+Math.max(0,AP.j+.45)*.12+(still&&Math.sin(t*2.2)>.8?.09*Math.abs(Math.sin(t*40)):0);
 // ---- arms ----
 TT.u.set(0,0,0);const sh=k=>TT.w.copy(TL.J['a'+k]).sub(TL.J.chest).applyQuaternion(B.qc).add(TT.hz.copy(TL.J.chest).sub(TL.J.hip).applyQuaternion(B.qh).add(B.hip));
 TL.hold+=((sly?1:0)-TL.hold)*Math.min(1,dt*3);const dr=(!pn&&!stun&&!wind)?tlDoor(cr[0],cr[1]):null;TL.wall=null;
 [0,1].forEach(k=>{const s=k?1:-1,o=sh(k),sx=o.x,sy=o.y,sz=o.z,a=Math.sin(TL.ph*Math.PI*2+(k?Math.PI:0)),g=B.tg[k];B.ang[k]=null;let cu=.30+.12*Math.sin(t*1.1+k*2);B.pole[k].set(s*.55,-.1,-1);
  g.set(sx+s*(.10+.03*Math.sin(t*.7+k)),Math.max(.50,sy-1.18)+.02*Math.sin(t*.9+k*3)+Math.max(0,Math.cos(TL.ph*Math.PI*2+(k?Math.PI:0)))*.13*mv,sz+.16+a*.34*mv);B.ang[k]=-.62-.30*a*mv;
  if(run>.02||hunt){const q=Math.max(run,hunt?.75:0);TT.c.set(sx+s*(.05+.10*Math.sin(t*3+k*2)),sy-.18+a*.20*mv+sn(t*8,k*4)*.03,sz+.86+a*.26*mv);g.lerp(TT.c,q);if(q>.5)B.ang[k]=-1.15+a*.25;cu=.15-.25*q+.35*Math.max(0,Math.sin(t*6+k*2));}
  if(TL.hold>.02&&!k){g.lerp(TT.c.copy(TL.b.bell.position).add(TT.d.set(-.06,.26,.10)),TL.hold);cu=cu+(1.0-cu)*TL.hold;}
  if(eat){TT.c.set(s*(.20+.03*Math.sin(t*6+k)),.56+.06*Math.sin(t*7+k*2),S.hz+1.05);g.lerp(TT.c,eat);cu=.9;}
  if(wind){g.set(sx+s*.55,sy-.05+M.tw*.05,sz+.35);B.ang[k]=-.9;cu=-.3;}
  if(stun||TL.hurt>0){const q=stun?1:Math.min(1,TL.hurt*2);TT.c.copy(B.hd).add(TT.d.set(s*.16,.30+M.tw*.03,.14));g.lerp(TT.c,q);B.pole[k].set(s*1.2,-.6,.3);cu=.8;}
  // he holds on to a door frame while he folds himself through it
  if(dr){const ax=(dr.d?dr.z-cr[1]:dr.x-cr[0]),ah=(dr.d?ax*fz:ax*fx),q=sst(1.25,.75,ah)*sst(-.75,-.30,ah);if(q>.01&&Math.abs(dr.d?fz:fx)>.6){const lx=dr.d?fz:-fx,o2=(GH.OW/2+.02)*s*Math.sign(lx||1),wx=dr.d?dr.x+o2:dr.x,wz=dr.d?dr.z:dr.z+o2;tlLoc(TT.c,wx,1.34+.20*k,wz);if(TT.c.distanceTo(TT.d.set(sx,sy,sz))<1.35){g.lerp(TT.c,q);cu+=(1.05-cu)*q;B.pole[k].set(s*.35,-1,-.5);if(q>.8&&!TL['gr'+k]){TL['gr'+k]=1;if(pd<12&&TL.hold<.5)smp('claw',.35,{dest:panner,rate:rr(.6,.85),dur:.35});}}}else TL['gr'+k]=0;}
  // listening: long fingers drumming on the nearest wall
  if(still&&!eat&&!tl&&!sn2&&TL.hold<.3){const wl=W(s*1.0,S.hz+.55),R0=tlAhead(cr[0],cr[1],(wl[0]-cr[0])/1.35,(wl[1]-cr[1])/1.35,1.25);if(R0<1.05&&(TL.wall===null||TL.wall===k)){TL.wall=k;const q=TL.dq=Math.min(1,(TL.dq||0)+dt*1.6);TT.c.set(s*(R0*.80),Math.min(1.35,sy+.02),S.hz+.55);g.lerp(TT.c,q);B.pole[k].set(s*.4,-1,-.4);TL.drT-=dt;if(TL.drT<=0&&q>.9){TL.drT=rr(1.2,2.8);TL.drum=.5;if(pd<13&&!smp('mfing',.5,{dest:panner}))for(let i=0;i<4;i++)smp('claw',.30,{dest:panner,rate:rr(1.5,1.8),dur:.05,at:i*.085});}if(TL.drum>0)TL.drum-=dt;cu=.25+(TL.drum>0?.35*Math.sin(TL.drum*74):0);}}
  if(pn&&k===pn.k)punArm(g,k,sx,sy,sz);else if(pn){g.set(s*.52,.62,S.hz-.05);B.ang[k]=-.15;cu=.5;}
  B.curl[k]+=((pn&&k===pn.k?pn.cu:cu)-B.curl[k])*Math.min(1,dt*16);});if(TL.wall===null)TL.dq=0;
 if(pn&&pn.eye>0){const q=Math.min(1,pn.eye/.09),k=.62-.26*q+.012*sn(t*30,2);tlLoc(B.hd,pn.x-pn.nx*k,PHY-.02+.01*sn(t*23,5),pn.z-pn.nz*k);TT.eu.set(0,0,.12*sn(t*9,1)+(pn.sd||1)*.16);B.hq.setFromEuler(TT.eu);B.jaw=.10+.35*Math.max(0,Math.sin(t*16));}
 tlEyes(dt,hunt||wind||pn||pd<5&&!P.hidden,B);}
// ---- a scene: something else has decided where his face should be. The rest of him arranges itself behind it ----
function tlScene(dt){const B=EB,t=elapsed,sc=mon.scale.x||TLU;mon.updateMatrixWorld(true);TT.im.copy(mon.matrixWorld).invert().multiply(head.matrixWorld).decompose(B.hd,B.hq,TT.hs);B.hs=Math.max(.6,Math.min(1.4,TT.hs.x/.8));const fresh=k=>TL.tick-TL.ht[k].f<=1,fl=Math.abs(mon.position.y)<2?-mon.position.y/sc:0;TL.S=null;B.fl=fl;
 B.arch=0;tlNear();TL.up=1;TL.bk=0;(TL.zz||[]).forEach((z,i)=>{z.a=(i%2?.3:-.3)+.25*Math.sin(t*1.3+i*2);z.g=1+.3*Math.sin(t*.9+i*3);});const up=TT.u.set(0,1,0).applyQuaternion(B.hq).y,h=B.hd.y-fl;B.jaw=Math.max(-.22,Math.min(.55,(jaw.rotation.x+.05)*.55));
 if(up<-.35){ // hanging head first out of the ceiling
  const z=B.hd.z,y=B.hd.y;TT.eu.set(Math.PI-.10,Math.PI,0);B.qh.setFromEuler(TT.eu);B.qc.copy(B.qh);TT.a.copy(TL.J.n0).sub(TL.J.chest).applyQuaternion(B.qc).add(TT.c.copy(TL.J.chest).sub(TL.J.hip).applyQuaternion(B.qh));B.hip.set(0,y+.80,z-.05).sub(TT.a);[0,1].forEach(k=>{const s=k?1:-1;B.ft[k].set(s*.1,B.hip.y+1.1,z);TL.foot[k].p=0;B.tg[k].set(B.hd.x+s*(.34+.03*Math.sin(t*9+k)),y-.12+.05*Math.sin(t*7+k*2),z+.30);B.pole[k].set(s,.2,-.6);B.ang[k]=-1.3;B.curl[k]=.5;});tlEyes(dt,true,B);return;}
 const rear=TL.tick-TL.rf<=1&&TL.rk>.5,out=!GH.on;let nby,hy;
 if(rear&&out){const q=TL.rk;B.hd.y+=(2.42-B.hd.y)*q;B.hd.z=.10;nby=1.74;hy=1.17;}else{nby=Math.max(1.12,Math.min(1.52,h+.20));if(h>1.5)nby=1.52;hy=Math.max(.80,Math.min(1.08,nby-.36));}
 const hh=B.hd.y-fl,dy=hh-nby,dz=rear&&out?.12:Math.sqrt(Math.max(.03,.60*.60-dy*dy)),nz=B.hd.z-dz,p=Math.acos(Math.max(.15,Math.min(.985,(nby-hy)/.605)));
 TT.eu.set(p*.55,0,0);B.qh.setFromEuler(TT.eu);TT.eu.set(p*1.12,0,B.hd.x*.25);B.qc.setFromEuler(TT.eu);TT.a.copy(TL.J.n0).sub(TL.J.chest).applyQuaternion(B.qc).add(TT.c.copy(TL.J.chest).sub(TL.J.hip).applyQuaternion(B.qh));B.hip.set(B.hd.x*.55,fl+nby,nz).sub(TT.a);B.hip.x=B.hd.x*.45;
 tlFeet(dt,B.hip.x,B.hip.z-.02,fl);
 [0,1].forEach(k=>{const s=k?1:-1,g=B.tg[k];B.pole[k].set(s*.8,.25,-.8);B.ang[k]=null;let cu=.35+.15*Math.sin(t*2+k*2);if(fresh(k)){g.copy(TL.ht[k].t);const q=TL.ht[k].reach;B.ang[k]=q?-1.25:-1.45;cu=q?.25+.35*Math.sin(t*11+k*2):.75;}
  else if(hh<1.05){g.set(B.hd.x*.5+s*.46,fl+.075,B.hd.z-.22+(k?.10:-.06));B.ang[k]=-1.5;cu=-.12;B.pole[k].set(s*1.1,.8,-.5);}
  else{g.set(s*(.30+.02*Math.sin(t*.9+k)),fl+Math.max(.50,nby-1.20),nz+.16+.05*Math.sin(t*.7+k*2));B.ang[k]=-.6;}
  B.curl[k]+=(cu-B.curl[k])*.4;});tlEyes(dt,true,B);}
// ---- his eyes: each wanders by itself, until he hears you ----
function tlEyes(dt,on,B){TL.ey.forEach((e,k)=>{e.t-=dt;if(e.t<=0){e.t=on?rr(.08,.5):rr(.25,1.9);e.tx=rr(-.28,.30);e.ty=rr(-.5,.5);}let tx=e.tx,ty=e.ty;if(on){tlLoc(TT.w,camera.position.x,camera.position.y,camera.position.z).sub(B.hd).applyQuaternion(TT.q.copy(B.hq).invert());const l=TT.w.length()||1;tx=Math.max(-.55,Math.min(.55,-Math.asin(TT.w.y/l)))+e.tx*.07;ty=Math.max(-.7,Math.min(.7,Math.atan2(TT.w.x,Math.max(.01,TT.w.z))))+e.ty*.07;}const q=1-Math.exp(-dt*(on?22:30));e.x+=(tx-e.x)*q;e.y+=(ty-e.y)*q;});}
const TLSTOP={pause:1,inv:1,pad:1,menu:0};
let CLN=false;function tlDrive(dt){chkUpd(Math.min(.05,dt));pcfUpd(Math.min(.05,dt));plTick(dt);{const c=mode==='js'||mode==='tear'||PUN.eye>0||WIB.f>0;if(c!==CLN){CLN=c;document.body.classList.toggle('clean',c);}}if(!TL.ok)return;TL.tick++;if(TLSTOP[mode]&&TL.S)return;dt=Math.min(.05,Math.max(0,dt));
 {const b=TL.bs,q=Math.min(.03,dt);['x','z'].forEach(k=>{const v='v'+k;b[k]=b[k]||0;b[v]=(b[v]||0)+(-b[k]*70-b[v]*2.6)*q;b[k]=Math.max(-.8,Math.min(.8,b[k]+b[v]*q));});if(TL.hold>.5)b.x=b.z=0;}
 try{TL.dt=dt;TL.cy2=Math.cos(mon.rotation.y);TL.sy2=Math.sin(mon.rotation.y);tlNear();TL.wl=GH.on&&!HS.on&&(TL.pl||mode==='js')&&!PUN.on?edNear(mon.position.x,mon.position.z,2.4):null;EB.wl=!!TL.wl;TL.pl0=TL.pl;if(mode==='js'||mode==='tear')TL.pl=0;if(TL.pl){TL.pl=0;if(NK.on)tlNeck(dt);else tlPlay(dt);}else tlScene(dt);tlSolve();}catch(e){if(!TL.er){TL.er=1;console.error('elias',e);}}}
// ===================== HE IS STANDING BEHIND YOU =====================
// No music, no bang, no warning. Everything goes quiet. Then a hand comes over your shoulder, or his neck bends over the top of your head
// and his face hangs down in front of yours, upside down, and only looks. Sometimes he screams. Sometimes he just goes away again
// ===================== THE DECK: EIGHT DIFFERENT SCARES =====================
// What the really frightening ones have in common: you never get the same one twice in a row, nothing warns you, he is really there and really
// covers the ground, and very often it is something you did yourself (you looked back, you kept staring, you walked on).
const DS={on:0,k:'',t:0,s:0,deck:[],last:'',raw:0,n:0,ox:0,oz:0,yaw:0,face:0,dark:0,hist:[]};
const DSK=['rush','lights','twice','yank','pass','gone','drop','lunge','glass'];
function dsWin(){let b=null,q=4.6;for(const w of GH.wins||[]){const d=Math.hypot(w.x-P.x,w.z-P.z),nx=Math.sin(w.ry),nz=Math.cos(w.ry);if(d<q&&d>.7&&(P.x-w.x)*nx+(P.z-w.z)*nz>.4&&clearLine(P.x,P.z,w.x+nx*.35,w.z+nz*.35)){q=d;b=w;}}return b;}
function dsAhead(yaw,mx){const fx=-Math.sin(yaw),fz=-Math.cos(yaw);let k=.6;for(;k<=mx;k+=.3)if(blocked(P.x+fx*k,P.z+fz*k,.42))break;return k-.6;}
function dsSide(){for(const s of Math.random()<.5?[1,-1]:[-1,1])for(const a of [1.7,2.1,1.35,2.5])if(yawRoom(P.yaw+s*a,2.2)>=1.9)return P.yaw+s*a;return null;}
function dsCross(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),d=Math.abs(fx)>Math.abs(fz)?[Math.sign(fx),0]:[0,Math.sign(fz)],q=[d[1],d[0]],c=catCell(P.x,P.z);let i=c[0],j=c[1];if(Math.max(Math.abs(fx),Math.abs(fz))<.86)return null;for(let k=1;k<4;k++){if(!GH.pass[CAT.key(i,j,i+d[0],j+d[1])])return null;i+=d[0];j+=d[1];if(GH.pass[CAT.key(i,j,i+q[0],j+q[1])]&&GH.pass[CAT.key(i,j,i-q[0],j-q[1])]){const p=ghC(i,j),s=Math.random()<.5?1:-1;return {x:p.x,z:p.z,dx:q[0]*s,dz:q[1]*s};}}return null;}
function dsCan(k){const a=dsAhead(P.yaw,9);if(k==='rush'||k==='gone')return a>=5.2;if(k==='lights')return a>=4.6;if(k==='twice')return yawRoom(P.yaw,2.2)>=1.9;if(k==='yank')return dsSide()!==null;if(k==='pass')return !!dsCross();if(k==='glass')return !!dsWin();if(k==='drop')return a>=1;return true;}
// the next card that fits where you are standing
function dsNext(){if(!DS.deck.length){DS.deck=DSK.slice().sort(()=>Math.random()-.5);if(DS.deck[0]===DS.last)DS.deck.push(DS.deck.shift());}for(let i=0;i<DS.deck.length;i++)if(dsCan(DS.deck[i]))return DS.deck.splice(i,1)[0];const o=DSK.filter(k=>k!==DS.last&&dsCan(k));return o.length?o[(Math.random()*o.length)|0]:'lunge';}
// timed like the films: now and then a second one while you are still shaking, now and then so long a silence that you believe it is over
function dsGap(){const u=Math.random();return (u<.20?rr(14,34):u<.72?rr(65,165):rr(190,300))/SCARE;}
function dsRaw(k,f){DS.raw=1;try{const ok=jumpFace(k);if(ok&&f)f();return ok;}finally{DS.raw=0;}}
function dsPlay(want){if(DS.on||NK.on||!GH.on||HS.on||GH.end||mode!=='play'||monDead||TUT.on)return false;const k=want||dsNext();DS.last=k;DS.n++;DS.gap=Math.max(DS.gap||0,dsGap());DIR.big=Math.max(DIR.big,45);DS.hist.push(k);stat('scares',1);
 if(k==='lunge'||k==='drop')return dsRaw(k==='drop'?'drop':'fake',()=>dsVoice(.5));
 Object.assign(DS,{on:1,k,t:0,s:0,ox:mon.position.x,oz:mon.position.z,yaw:P.yaw,face:0,c:null,far:0});M.path=null;M.insp=null;M.hd=0;M.tall=0;M.wind=0;M.state='creep';GH.sh=Math.max(GH.sh||0,12);DRF.t=Math.max(DRF.t,7);TL.S=null;TL.lx=1e9;NK.cd=Math.max(NK.cd,40);
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 if(k==='rush'||k==='gone'){const d=Math.min(8.6,dsAhead(P.yaw,9));dsPut(P.x+fx*d,P.z+fz*d);DS.face=1;DS.w=rr(1.1,3.2);DS.d=d;}
 else if(k==='lights'){DS.dark=.42;smp('match',.25,{rate:1.4,dur:.2});dsHide();DS.d=Math.min(6.2,dsAhead(P.yaw,7));}
 else if(k==='twice'){dsHide();const q=hsPan(P.x-fx*1.7,.6,P.z-fz*1.7);smp('mstep',.9,{dest:q})||smp('woodlow',.9,{dest:q});smp('mstep',.95,{dest:q,at:.62});smp('mbreath',.8,{dest:q,at:1.0});caption('a footstep, right behind you');}
 else if(k==='glass'){dsHide();DS.c=dsWin();DS.w=.3;DS.n2=0;if(!DS.c){dsEnd();return false;}}
 else if(k==='yank'){dsHide();DS.to=dsSide();DS.w=rr(.05,1.4);}
 else if(k==='pass'){const c=DS.c=dsCross();if(!c){dsEnd();return false;}DS.w=0;dsPut(c.x-c.dx*3.1,c.z-c.dz*3.1);mon.rotation.y=Math.atan2(c.dx,c.dz);}
 return true;}
function dsPut(x,z){mon.position.set(x,0,z);mon.rotation.y=Math.atan2(P.x-x,P.z-z);M.last.copy(mon.position);TL.S=null;TL.lx=1e9;}
function dsHide(){DS.hid=1;mon.position.set(DS.ox,-30,DS.oz);M.last.copy(mon.position);}
function dsShow(x,z){DS.hid=0;dsPut(x,z);}
function dsEnd(){if(!DS.on)return;DS.on=0;DS.face=0;DS.hid=0;mon.visible=true;mon.position.set(DS.ox,0,DS.oz);M.last.copy(mon.position);M.state='wander';M.timer=0;M.path=null;M.voice=rr(4,9);TL.S=null;TL.lx=1e9;}
// it lands: the face, this time for a reason
function dsHit(quiet){const ox=DS.ox,oz=DS.oz;mon.visible=true;DS.on=0;DS.face=0;DS.hid=0;mon.position.y=0;M.state='wander';M.timer=0;if(dsRaw('fake',()=>{JS.ox=ox;JS.oz=oz;if(JS.qt>0&&!quiet){JS.qt=0;if(JS.boom)JS.boom();}}))dsVoice(.7);else{mon.position.set(ox,0,oz);M.last.copy(mon.position);}}
function dsVoice(p){if(Math.random()<p)later(rr(950,1350),()=>{if(mode==='play'||mode==='js')plSay(MT.pick(['y_jesus','y_omg','y_no','y_god']),.95);});else later(700,()=>smp('gasp',.9));}
function dsTick(dt){const D=DS,mp=mon.position;D.t+=dt;TL.pl=1;AP.sv=0;M.tall=0;M.wind=0;M.pause=.5;mon.visible=!D.hid;rig.rotation.set(0,0,0);rig.position.set(0,0,0);
 if(mode!=='play'||P.hidden||P.down||GH.safeIn||GH.end||HS.on||SHF.on||M.stun>0){dsEnd();return 9;}
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),dx=mp.x-P.x,dz=mp.z-P.z,d=Math.hypot(dx,dz)||1,see=(dx*fx+dz*fz)/d;let dy=P.yaw-D.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
 if(D.k==='rush'||D.k==='gone'){
  if(D.s===0){mon.rotation.y=Math.atan2(-dx,-dz);if(see<.25)D.far+=dt;else if(D.far>.35&&d>3.4){D.far=0;const nd=Math.max(2.8,d*.55);dsPut(P.x+dx/d*nd,P.z+dz/d*nd);if(!clearLine(P.x,P.z,mp.x,mp.z)){dsEnd();return 9;}D.w=Math.min(D.w,D.t+rr(.25,.9));}else D.far=0;
   if(!clearLine(P.x,P.z,mp.x,mp.z)||D.t>9){dsEnd();return 9;}if(see>.6&&(D.t>D.w||d<4.2)){D.s=1;D.st=0;}return d;}
  D.st+=dt;const v=Math.min(15,4+D.st*42),st=Math.min(v*dt,Math.max(0,d-1.0));monGo(mp,-dx/d*st,-dz/d*st);mon.rotation.y=Math.atan2(-dx,-dz);M.last.copy(mp);const n=Math.floor(D.st*9);if(n!==D.fn){D.fn=n;smp('mrun',1.1,{dest:panner,fix:1})||smp('woodlow',1.1,{dest:panner});shakeT=Math.max(shakeT,Math.min(.5,1.6/d));}
  if(d<1.35){if(D.k==='rush'){dsHit();return 9;}
   // or the light goes out at the last moment, something goes past, and there is nobody
   lampOut=1.5;jsFlash(0);{const o=jsOverlay();setTimeout(()=>{o.style.transition='opacity .4s';o.style.opacity=0;},160);}smp('sting',1.15,{fix:1});smp('scream',1.05,{rate:.8,dest:hsPan(P.x-fx*1.2,1.5,P.z-fz*1.2)});smp('cloth',1.4,{rate:.7});camKick(12,1,.5);buzz([120,30,120]);dsEnd();dsVoice(.6);return 9;}
  if(D.st>1.6){dsEnd();return 9;}return d;}
 if(D.k==='lights'){// every time the lantern comes back he is nearer
  const T1=[.42,1.12,1.50,1.95,2.25],ax=D.yaw,f2x=-Math.sin(ax),f2z=-Math.cos(ax);if(D.s===0&&D.t>T1[0]*.6){D.s=1;D.face=1;dsShow(P.x+f2x*D.d,P.z+f2z*D.d);}
  if(D.s===1&&D.t>T1[1]){D.s=2;DS.dark=T1[2]-T1[1]+.02;smp('match',.25,{rate:1.5,dur:.15});dsHide();}
  if(D.s===2&&D.t>T1[2]-.06){D.s=3;const m=Math.max(1.7,D.d*.45);dsShow(P.x+f2x*m,P.z+f2z*m);smp('snap',.8,{dest:panner,rate:.6});}
  if(D.s===3&&D.t>T1[3]){D.s=4;DS.dark=T1[4]-T1[3]+.02;dsHide();}
  if(D.s===4&&D.t>T1[4]){if(Math.random()<.7||Math.abs(dy)>1.2)dsHit();else{dsEnd();SCRL.late=rr(1.4,4);SCRL.wait=8;}return 9;}
  if(!D.hid)mon.rotation.y=Math.atan2(P.x-mp.x,P.z-mp.z);return 9;}
 if(D.k==='twice'){// you look behind you. Nothing. You turn back
  if(D.s===0){if(Math.abs(dy)>1.9){D.s=1;D.t1=D.t;}else if(D.t>7){dsEnd();return 9;}}
  else if(Math.abs(dy)<1.0){dsHit();return 9;}else if(D.t-D.t1>8){dsEnd();return 9;}return 9;}
 if(D.k==='glass'){// a finger taps on the window. If you look, he is there
  const b=D.c,wx=b.x-P.x,wz=b.z-P.z,wd=Math.hypot(wx,wz)||1;if(wd>6.5||D.t>11){dsEnd();return 9;}if((wx*fx+wz*fz)/wd>.84&&D.t>.9){dsEnd();wibHit(b);dsVoice(.8);return 9;}
  if(D.t>D.w&&D.n2<4){D.n2++;D.w=D.t+rr(1.7,2.6);const q=hsPan(b.x,1.6,b.z);for(let i=0;i<3;i++)smp('claw',.55+.12*D.n2,{dest:q,rate:1.5,dur:.06,at:i*.17})||smp('snap',.5,{dest:q,rate:1.6,at:i*.17});if(D.n2===1)caption('something taps on the glass');}return 9;}
 if(D.k==='yank'){// something takes hold of you and turns you round
  if(D.t<D.w)return 9;if(D.s===0){D.s=1;D.y0=P.yaw;D.ty=0;smp('mgrab',1.2,{fix:1})||smp('cloth',1.4,{rate:.6});smp('cloth',1.2,{rate:.8});buzz(90);P.vx=P.vz=0;}
  D.ty+=dt;let q=D.to-D.y0;q=Math.atan2(Math.sin(q),Math.cos(q));const e=Math.min(1,D.ty/.17);P.yaw=D.y0+q*(1-(1-e)*(1-e));shakeT=Math.max(shakeT,.5);if(e>=1){dsHit();return 9;}return 9;}
 if(D.k==='pass'){// he runs across right in front of you and does not even look
  const c=D.c,v=8.5*dt,r=(mp.x-c.x)*c.dx+(mp.z-c.z)*c.dz;monGo(mp,c.dx*v,c.dz*v);mon.rotation.y=Math.atan2(c.dx,c.dz);M.last.copy(mp);const n=Math.floor(D.t*8);if(n!==D.fn){D.fn=n;smp('mrun',1.25,{dest:panner,fix:1})||smp('woodlow',1.2,{dest:panner});shakeT=Math.max(shakeT,.35);}
  if(r>-.6&&!D.s){D.s=1;smp('sting',.7,{fix:1});camKick(6,.6,.2);}if(r>3||D.t>1.6){dsEnd();if(Math.random()<.6)later(rr(500,900),()=>plSay(MT.pick(['y_what','y_omg']),.8));if(Math.random()<.45){SCRL.late=rr(2,6);SCRL.wait=9;}return 9;}return d;}
 dsEnd();return 9;}
const NK={on:false,cd:rr(45,90),t:0,k:'head',sd:1,yaw:0,ox:0,oz:0,n:0,u:0,h:0,hold:1,snp:0,out:0,hit:0};
function nkStart(kind){const sx=Math.sin(P.yaw),sz=Math.cos(P.yaw);for(let k=.4;k<=1.1;k+=.2)if(blocked(P.x+sx*k,P.z+sz*k,.36))return false;for(let k=.3;k<=1.1;k+=.2)if(blocked(P.x-sx*k,P.z-sz*k,.32))return false;
 for(const e of GH.ED){if(!e.want||e.kind==='none'||Math.abs(e.x-P.x)>1.8||Math.abs(e.z-P.z)>1.8)continue;const a=Math.abs(e.d?e.z-P.z:e.x-P.x),al=Math.abs(e.d?sz:sx);if(a<(al>.5?1.25:.55))return false;}
 Object.assign(NK,{on:true,t:0,k:kind||(NK.n%3===0?'head':MT.pick(['hand','both','head','both'])),sd:-1/*the lantern is on the other side*/,yaw:P.yaw,ox:mon.position.x,oz:mon.position.z,n:NK.n+1,u:0,h:0,snp:0,out:0,hit:Math.random()<.62?1:0,hold:rr(.55,2.1),st:M.state});
 NK.h0=NK.k==='both'?3.1:1.1;mon.position.set(P.x+sx*1.02,0,P.z+sz*1.02);mon.rotation.y=P.yaw+Math.PI;M.last.copy(mon.position);M.state='creep';M.path=null;M.insp=null;M.hd=0;GH.sh=Math.max(GH.sh||0,12);TL.lx=1e9;duck(14);return true;}
function nkEnd(back){if(!NK.on)return;NK.on=false;NK.cd=rr(80,170)/SCARE;TL.S=null;TL.lx=1e9;if(back){mon.position.set(NK.ox,0,NK.oz);M.state='wander';M.timer=0;M.path=null;M.voice=rr(4,9);M.last.copy(mon.position);}DK.nx=null;duckEnd();}
function nkHit(kind){const ox=NK.ox,oz=NK.oz;NK.on=false;NK.cd=rr(110,200)/SCARE;TL.S=null;TL.lx=1e9;DK.nx=null;duckEnd();M.state='search';M.timer=6;M.center.set(P.x,0,P.z);M.target.copy(M.center);
 if(kind==='look')P.yaw=Math.atan2(-(mon.position.x-P.x),-(mon.position.z-P.z));NK.over=1;const ok=jumpFace(kind);NK.over=0;if(ok){JS.ox=ox;JS.oz=oz;}else{mon.position.set(ox,0,oz);M.last.copy(mon.position);}}
function nkTick(dt){const n=NK;n.t+=dt;TL.pl=1;AP.sv=0;M.tall=0;M.wind=0;mon.visible=true;rig.rotation.set(0,0,0);rig.position.set(0,0,0);
 if(mode!=='play'||P.hidden||GH.safeIn||GH.end||HS.on||SHF.on||M.stun>0){nkEnd(true);return 9;}
 let dy=P.yaw-n.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
 // he walks when you walk. If you turn round, there he is
 if(Math.abs(dy)>.95&&n.t>.9){const mx=mon.position.x-P.x,mz=mon.position.z-P.z,d=Math.hypot(mx,mz)||1;if((mx*-Math.sin(P.yaw)+mz*-Math.cos(P.yaw))/d>.35){if(n.hit||Math.random()<.5)nkHit('look');else{GH.flash=.35;lampOut=.6;smp('snap',.8,{dest:panner,rate:.6});nkEnd(true);}return 9;}}else if(Math.abs(dy)<.5)n.yaw+=dy*Math.min(1,dt*2.5);
 const sx=Math.sin(n.yaw),sz=Math.cos(n.yaw),tx=P.x+sx*1.02,tz=P.z+sz*1.02,q=1-Math.exp(-dt*7);monGo(mon.position,(tx-mon.position.x)*q,(tz-mon.position.z)*q);mon.rotation.y=n.yaw+Math.PI;M.last.copy(mon.position);if(Math.hypot(tx-mon.position.x,tz-mon.position.z)>.55){nkEnd(true);return 9;}
 const t=n.t,sd=n.sd;if(n.snp===0&&t>.55){n.snp=1;smp('mbreath',.6,{dest:panner,rate:.8})||smp('breath',.55,{dest:panner,rate:.5,fix:1});}
 if(n.k!=='head'){n.h+=((t>1&&t<3.0?1:0)-n.h)*Math.min(1,dt*(t<3?2.1:7));if(n.snp===1&&t>1.5){n.snp=2;smp('cloth',.6,{rate:.7});caption('something touches your shoulder');buzz(60);}if(n.k==='hand'&&t>3.6){nkEnd(true);if(n.hit&&Math.random()<.5&&SCRL.late<=0){SCRL.late=rr(1.5,6);SCRL.wait=9;}return 9;}}
 if(n.k!=='hand'&&t>n.h0){const a=t-n.h0;if(!n.out){n.u=Math.min(1,n.u+dt/1.9);const c=Math.floor(n.u*7);if(c!==n.ck){n.ck=c;smp('snap',.22+.05*c,{dest:panner,rate:rr(.6,.9),dur:.12});}
   if(n.u>=1&&n.snp<5){n.snp=5;tlBell(.06);n.see=0;caption('…');}if(n.u>=1){n.see+=dt;if(n.see>n.hold){if(n.hit){nkHit('drop');return 9;}n.out=1;smp('mneck',.8,{dest:panner,rate:.75})||smp('snap',.7,{dest:panner,rate:.5});}}}
  else{n.u-=dt*3.4;if(n.u<=0){n.u=0;nkEnd(true);return 9;}}if(a>9){nkEnd(true);return 9;}}
 return Math.hypot(mon.position.x-P.x,mon.position.z-P.z);}
// his body while he does it, in his own units
function tlNeck(dt){const B=EB,n=NK,t=elapsed,cy=camera.position.y||P.h;TL.S=null;TL.up=0;TL.bk=0;B.fl=0;const loc=(v,f,u,r)=>{const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);return tlLoc(v,P.x+fx*f-fz*r,u,P.z+fz*f+fx*r);};
 const e=sst(0,1,n.u),R=GH.h?GH.h-.42:2.55;
 // over the top: shoulder, crown of your head, then down in front of your eyes
 const A=TT.a.copy(loc(TT.c,-.62,1.95,-.10*n.sd)),C=loc(TT.d,.02,Math.min(R,cy+.95),0).clone(),D=loc(TT.w,.80,cy+.13+.02*Math.sin(t*1.3),.05*Math.sin(t*.9)).clone(),k=1-e;
 B.hd.set(0,0,0).addScaledVector(A,k*k*k).addScaledVector(C,3*k*k*e+3*k*e*e*.62).addScaledVector(D,e*e*e+3*k*e*e*.38);
 const see=n.u>=1?Math.min(1,(n.see||0)*1.2):0;TT.eu.set(.35+(Math.PI-.42)*e,Math.atan2(Math.sin(P.yaw-n.yaw),Math.cos(P.yaw-n.yaw))*e,(.20*Math.sin(t*1.1)+.55*n.sd*see*Math.sin(Math.min(1.57,(n.see||0)*1.1)))*e);B.hq.setFromEuler(TT.eu);B.hs=1;B.arch=e;B.nd.set(0,-1,-.15);
 (TL.zz||[]).forEach((z,i)=>{z.a+=((i%2?.35:-.35)-z.a)*Math.min(1,dt*3);z.g+=(.55-z.g)*Math.min(1,dt*4);});
 B.jaw=-.20+(n.u>=1?.10*Math.min(1,n.see/n.hold)+.03*Math.sin(t*26)*see:0);
 const hz=-.30;tlFeet(dt,0,hz,0);B.hip.set(0,1.02,hz);TT.eu.set(.14,0,0);B.qh.setFromEuler(TT.eu);TT.eu.set(.30+.03*Math.sin(t*1.7),0,0);B.qc.setFromEuler(TT.eu);
 [0,1].forEach(k2=>{const s=k2?1:-1,g=B.tg[k2],mine=(k2?-1:1)===n.sd,h=mine?sst(0,1,n.h):0;g.set(s*.34,.62,hz+.36);B.ang[k2]=-.62;let cu=.3;B.pole[k2].set(s*.6,-.2,-1);if(h>0){g.lerp(loc(TT.c,.24,cy-.17+.012*Math.sin(t*2),.31*n.sd),h);B.ang[k2]=-.62-.88*h;cu=.3+.38*h+.10*Math.sin(t*3.1);B.pole[k2].set(s*.9,.8,-.6);}B.curl[k2]+=(cu-B.curl[k2])*Math.min(1,dt*9);});tlEyes(dt,n.u>.35,B);}
// ---- he has manners: he always knocks three times. Then he comes through the wall ----
const PUN={on:false,cd:5,e:null,t:0,st:0,k:1,sd:1,cu:1.5,n:0,x:0,z:0,nx:0,nz:0,h:new T.Vector3(),told:0,cnt:0},PKN=[.12,.52,.92],PBR=1.55;
const PHY=1.42; // how high his fist comes through
// the wall cracks a little more with every knock
const PCK=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const y=c.getContext('2d');let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;y.lineCap='round';
 const go=(x,z,a,l,w)=>{for(let i=0;i<9&&w>.35;i++){a+=(R()-.5)*.9;const u=x+Math.cos(a)*l,v=z+Math.sin(a)*l;y.strokeStyle='rgba(12,7,5,.95)';y.lineWidth=w;y.beginPath();y.moveTo(x,z);y.lineTo(u,v);y.stroke();y.strokeStyle='rgba(225,205,180,.28)';y.lineWidth=w*.45;y.beginPath();y.moveTo(x+w*.6,z+w*.6);y.lineTo(u+w*.6,v+w*.6);y.stroke();if(R()<.34)go(u,v,a+(R()<.5?-1:1)*(.5+R()*.6),l*.7,w*.6);x=u;z=v;w*=.8;}};
 const f=y.createRadialGradient(128,128,2,128,128,46);f.addColorStop(0,'rgba(10,6,4,.85)');f.addColorStop(.5,'rgba(20,12,9,.45)');f.addColorStop(1,'rgba(20,12,9,0)');y.fillStyle=f;y.fillRect(0,0,256,256);for(let i=0;i<13;i++)go(128+Math.cos(i*.483)*6,128+Math.sin(i*.483)*6,i*.483+(R()-.5)*.3,13,4.2);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.PlaneGeometry(1.15,1.15),new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-4}));m.visible=false;scene.add(m);return m;})();
// pieces of the wall: they fly, bounce once, and stay on the floor
// Broken pieces are pieces of the thing that broke: flakes with the real wallpaper on the front and raw board behind, and splinters of the same wood
const CHK={m:null,p:[],on:0,i:0,k:[]};
function chkMake(){if(CHK.k.length||!GH.m||!hmGeo('wall'))return;const RW=[[.46,.30,.16],[.38,.24,.12],[.30,.18,.09],[.52,.37,.22]],mk=(geo,mat,n,wood)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.receiveShadow=true;m.visible=false;scene.add(m);const K={m,n,b:CHK.p.length};for(let i=0;i<n;i++)CHK.p.push({l:0,x:0,y:-9,z:0,vx:0,vy:0,vz:0,a:0,b:0,wa:0,wb:0,s:0,k:1,wood});CHK.k.push(K);};
 const geo=(v,ix,uv,col,gr)=>{const q=new T.BufferGeometry(),P2=[],U=[],C=[];ix.forEach((a,i)=>{P2.push(...v[a]);U.push(...(uv?uv(v[a]):[v[a][0]*.1,v[a][1]*.1]));C.push(...col(i));});q.setAttribute('position',new T.Float32BufferAttribute(P2,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.computeVertexNormals();if(gr)gr.forEach((a,i)=>q.addGroup(a[0],a[1],i));return q;};
 for(let f=0;f<4;f++){const n=5+f%3,v=[],ix=[],bk=[],u0=rr(-.2,.2),v0=rr(1.2,1.65),sz=.035;for(let s=0;s<2;s++)for(let i=0;i<n;i++){const a=i/n*6.283+rr(-.3,.3)*(s?0:1),q=s?0:rr(.55,1.15);if(s)v.push([v[i][0]*rr(.7,1),v[i][1]*rr(.7,1),-.34]);else v.push([Math.cos(a)*q,Math.sin(a)*q*.8,0]);}
  for(let i=1;i<n-1;i++)ix.push(0,i,i+1);for(let i=1;i<n-1;i++)bk.push(n,n+i+1,n+i);for(let i=0;i<n;i++){const j=(i+1)%n;bk.push(i,n+i,j,j,n+i,n+j);}
  const w=RW[f];mk(geo(v,ix.concat(bk),p=>[(u0+p[0]*sz)/GH.OW+.5,(v0-.84+p[1]*sz)/(GH.OH-.84)],i=>i<ix.length?[1,1,1]:w.map(q=>q*(.7+.3*((i/3|0)%2))),[[0,ix.length],[ix.length,bk.length]]),[hmMat('paper'),hmMat('plain')],11,0);}
 for(let f=0;f<3;f++){const v=[[-1,-.10,-.05],[-1,.09,-.05],[-1,.07,.06],[-1,-.08,.06],[.35,-.05,-.03],[.4,.06,-.03],[.3,.04,.04],[1.1,rr(-.06,.06),0]],ix=[0,1,2,0,2,3,0,4,5,0,5,1,1,5,6,1,6,2,2,6,3,3,6,4,3,4,0,4,7,5,5,7,6,6,7,4],w=RW[(f*2+1)%4];mk(geo(v,ix,null,i=>w.map(q=>q*(.75+.35*((i/3|0)%3)/2))),hmMat('plain'),10,1);}}
// the picture that hung on that wall: it jumps off the nail, hits the floor and tips over
const PCF={m:null,t:-1,s:0,b:0};
function pcfDrop(e,x,z,nx,nz){if(!PCF.m){const L=hmGeo('picf');if(!L)return;PCF.m=new T.Group();PCF.uv=null;L.forEach(q=>{const cv=q[1]===HMAT.canvas,m=new T.Mesh(cv?q[0].clone():q[0],cv?new T.MeshStandardMaterial({map:porT,roughness:.86,color:0xe0d6c8,vertexColors:!!q[0].attributes.color}):q[1]);if(cv){const A=m.geometry.attributes.position;PCF.u0=new Float32Array(A.count*2);for(let i=0;i<A.count;i++){PCF.u0[i*2]=A.getX(i)/.56+.5;PCF.u0[i*2+1]=A.getY(i)/.74+.5;}PCF.uv=new T.BufferAttribute(new Float32Array(PCF.u0.length),2);m.geometry.setAttribute('uv',PCF.uv);}PCF.m.add(m);});scene.add(PCF.m);}
 const s=nx+nz>0?1:-1,fr=v=>v-Math.floor(v),a=fr(e.x*.373+s*.27)>=.5?.5:0,b=fr(e.z*.291-s*.21)>=.5?.5:0;if(PCF.uv){for(let i=0;i<PCF.u0.length;i+=2){PCF.uv.array[i]=Math.min(.99,Math.max(.01,PCF.u0[i]))*.5+a;PCF.uv.array[i+1]=Math.min(.99,Math.max(.01,PCF.u0[i+1]))*.5+b;}PCF.uv.needsUpdate=true;}
 if(PCF.e)PCF.e.npic=0;e.npic=1;GH.hd=1;Object.assign(PCF,{e,t:0,s:0,x,z,nx,nz,w:rr(-.5,.5)});PCF.m.visible=true;PCF.m.rotation.order='YXZ';}
function pcfUpd(dt){const q=PCF;if(q.t<0)return;q.t+=dt;const t=q.t,T1=.47,k=Math.min(1,t/T1),y=Math.max(.42,1.62-4.9*t*t*1.08),o=.10+.34*k,b=t<T1?0:Math.min(1,(t-T1)/.42),a=b*b*Math.PI/2;
 if(!q.s&&t>=T1){q.s=1;smp('shatter',.6,{dest:hsPan(q.x+q.nx*.4,.2,q.z+q.nz*.4),rate:.8});}if(q.s===1&&b>=1){q.s=2;smp('plank',.8,{dest:hsPan(q.x+q.nx*.8,.1,q.z+q.nz*.8),rate:1.1,dur:.2});}
 const f=o+Math.sin(a)*.42;q.m.position.set(q.x+q.nx*f,Math.max(.035,y*Math.cos(a)),q.z+q.nz*f);q.m.rotation.set(a,Math.atan2(q.nx,q.nz),q.w*(t<T1?k*.35:.35*(1-b)));if(t>26&&!ghEye(q.x+q.nx,q.z+q.nz,.8)&&!ghEyeE(q.e)||!GH.on||HS.on){q.t=-1;q.m.visible=false;q.e.npic=0;q.e=null;GH.hd=1;}}
function chkBurst(x,y,z,nx,nz,n,pw,only){chkMake();if(!CHK.k.length)return;for(let i=0;i<n;i++){let q=null;const w=only==='wood'?1:Math.random()<.42?1:0;for(let t=0;t<CHK.p.length;t++){q=CHK.p[CHK.i=(CHK.i+1)%CHK.p.length];if(q.wood===w&&(q.l<=0||t>70))break;}const sd=rr(-1,1),big=Math.random()<.3?rr(1.1,1.7):rr(.35,1);Object.assign(q,{l:26,x:x+nx*.09+(nz?sd*.16:0),y:y+rr(-.17,.17),z:z+nz*.09+(nx?sd*.16:0),vx:nx*rr(.4,2.6)*pw+(nz?sd*1.3*pw:0),vz:nz*rr(.4,2.6)*pw+(nx?sd*1.3*pw:0),vy:rr(-.4,2)*pw,a:rr(0,6),b:rr(0,6),c:rr(-1.4,1.4),wa:rr(-14,14),wb:rr(-14,14),s:(q.wood?rr(.05,.10):.040)*big,k:rr(.8,1.1),nx,nz,wx:x,wz:z});}CHK.on=1;}
const CHO=new T.Object3D();CHO.rotation.order='YXZ';function chkUpd(dt){if(!CHK.on)return;let live=0;for(const K of CHK.k){let n=0;for(let i=K.b;i<K.b+K.n;i++){const q=CHK.p[i];if(q.l<=0)continue;live++;q.l-=dt;const f0=q.wood?.012:.006;
  if(q.y>f0||q.vy>0){q.vy-=9.8*dt;const dr=q.wood?0:Math.min(1,dt*1.6);q.vx-=q.vx*dr;q.vz-=q.vz*dr;if(!q.wood&&q.vy<-2.6)q.vy=-2.6;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const o=(q.x-q.wx)*q.nx+(q.z-q.wz)*q.nz;if(o<.1){q.x+=q.nx*(.1-o);q.z+=q.nz*(.1-o);}q.a+=q.wa*dt;q.b+=q.wb*dt*.4;
   if(q.y<=f0){q.y=f0;if(q.vy<-1.2){q.vy*=q.wood?-.32:-.12;q.vx*=.5;q.vz*=.5;q.wa*=.4;q.wb*=.4;}else q.vy=0;}}
  // and then it lies down flat, the way a flake or a stick does
  else if(!q.wood){const w=Math.PI*(Math.round(q.a/Math.PI-.5)+.5);q.a+=(w-q.a)*Math.min(1,dt*14);}else q.a+=(0-q.a%6.283)*Math.min(1,dt*12);
  CHO.position.set(q.x,q.y,q.z);if(q.y<=f0)q.c*=1-Math.min(1,dt*12);else q.c+=q.wb*dt*.5;CHO.rotation.set(q.a,q.b,q.c);const s=q.s*Math.min(1,q.l);CHO.scale.set(s,s*q.k,q.wood?s:.035);CHO.updateMatrix();K.m.setMatrixAt(n++,CHO.matrix);}
  K.m.count=n;K.m.visible=n>0;K.m.instanceMatrix.needsUpdate=true;}if(!live)CHK.on=0;}
function punWall(){const mp=mon.position;for(const e of GH.ED){if(e.kind!=='free'||e.want||e.y>0||e.hole||e.tp!==2)continue;const a0=e.d?mp.z-e.z:mp.x-e.x,a1=e.d?P.z-e.z:P.x-e.x;if(a0*a1>=0||Math.abs(a0)<.25||Math.abs(a0)>2.1||Math.abs(a1)>1.45)continue;const l0=e.d?mp.x-e.x:mp.z-e.z,l1=e.d?P.x-e.x:P.z-e.z,l=l0+(l1-l0)*Math.abs(a0)/(Math.abs(a0)+Math.abs(a1));if(Math.abs(l)>GH.OW/2-.42||Math.abs(l1)>1.15)continue;
 if(edNear((mp.x+P.x)/2,(mp.z+P.z)/2,2).some(b=>b!==e.b0&&segBox(mp.x,mp.z,P.x,P.z,b)))continue;return {e,l,s:Math.sign(a1)};}return null;}
function punTry(dt,pd){PUN.cd-=dt;if(PUN.cd>0||!GH.on||HS.on||GH.end||EZ1||TUT.on||monDead||M.state!=='hunt'||!M.hd||M.wind>0||P.hidden||GH.safeIn||pd>3.3||mode!=='play'||P.bless)return false;PUN.cd=.12;const w=punWall();if(!w)return false;const e=w.e;
 PUN.on=true;PUN.e=e;PUN.t=0;PUN.st=0;PUN.n=0;PUN.cnt++;PUN.nx=e.d?0:w.s;PUN.nz=e.d?w.s:0;PUN.x=e.x;PUN.z=e.z;PUN.k=Math.random()<.5?0:1;PUN.sd=PUN.k?1:-1;PUN.cu=1.6;PUN.grab=0;PUN.eye=0;PUN.h.set(PUN.x-PUN.nx*.4,PHY,PUN.z-PUN.nz*.4);M.path=null;return true;}
function punEnd(cd){PUN.on=false;PCK.visible=false;PUN.cd=cd;PUN.grab=0;PUN.e=null;if(M.state==='hunt'){M.path=null;M.pa=1;M.pt=0;}}
function punUpd(dt){const e=PUN.e,mp=mon.position,p=PUN,t0=p.t;if(M.stun>0||!GH.on||HS.on||monDead||!e||M.state!=='hunt'&&!p.grab){punEnd(4);return;}p.t+=dt;const t=p.t,q=1-Math.exp(-dt*9);
 {const ox=mp.x,oz=mp.z,sd=p.st?.70:.98,tx=p.x-p.nx*sd,tz=p.z-p.nz*sd;monGo(mp,(tx-ox)*q,(tz-oz)*q);let d=Math.atan2(p.nx,p.nz)-mon.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));mon.rotation.y+=d*q;}AP.sv=0;
 const px=hsPan(p.x+p.nx*.1,1.4,p.z+p.nz*.1),side=(P.x-p.x)*p.nx+(P.z-p.z)*p.nz;
 if(p.st===0){while(p.n<3&&t>=PKN[p.n]){p.n++;smp('plank',1.15,{dest:px,rate:.62,dur:.16});smp('wthump',.9,{dest:px,rate:1.25})||smp('thud',1.25,{dest:px,rate:1.15,dur:.2});shakeT=Math.max(shakeT,.14+.1*p.n);buzz(18+p.n*12);PCK.visible=true;PCK.position.set(p.x+p.nx*.074,PHY,p.z+p.nz*.074);PCK.rotation.set(0,Math.atan2(p.nx,p.nz),0);PCK.scale.setScalar([0,.30,.58,1][p.n]);chkBurst(p.x,PHY,p.z,p.nx,p.nz,p.n*2,.35);if(p.n===1&&!e.npic)try{pcfDrop(e,p.x,p.z,p.nx,p.nz);}catch(er){}caption(p.n<3?'knock.':'knock.  knock.  knock.');}
  if(t>=PBR){p.st=1;PCK.visible=false;chkBurst(p.x,PHY,p.z,p.nx,p.nz,54,1.25);GD.hl=e;GD.hole.slice().forEach(h=>{if(h!==e&&!ghEyeE(h))holesDrop(h);});e.hole=1;e.tp=6;if(!GD.hole.includes(e))GD.hole.push(e);GH.holes=GH.holes||{};GH.holes[CAT.key(e.i,e.j,e.a,e.b)]=1;ghPane(e);GH.hd=1;GH.lc=null;GH.im.forEach(m=>{m.instanceMatrix.needsUpdate=true;});
   smp('slam',1.5,{dest:px,fix:1,rate:.75});smp('wbreak',1.6,{dest:px,fix:1});smp('wdeb',1,{dest:px,at:.35});smp('wreach',1,{dest:px,at:.45});smp('plank',1.2,{dest:px,rate:.8});smp('plank',1.2,{dest:px,rate:.55,at:.07});smp('shatter',.5,{dest:px,rate:.6,at:.03});smp('roar',1.0,{dest:px,rate:.72,at:.06});for(let i=0;i<4;i++)smp('woodlow',.5,{dest:px,rate:rr(.8,1.3),at:.35+i*.17});
   const d=Math.hypot(P.x-p.x,P.z-p.z);if(d<4)camKick(d<2?13:6,.8,.3);shakeT=Math.max(shakeT,d<3?1:.5);buzz([120,40,60]);caption('it comes through the wall');}}
 else if(p.st===1){const a=t-PBR,lat=(P.x-p.x)*(p.nz?1:0)+(P.z-p.z)*(p.nx?1:0),reach=a<.56?Math.max(.30,Math.min(.62,side-.52)):a<2.0?Math.min(1.28,Math.max(.35,side)):Math.max(-.6,1.0-(a-2.0)*2.6),LM=.06+.5*Math.max(0,reach),L=Math.max(-LM,Math.min(LM,a<.56?0:a<1?lat:lat*.5+.55*Math.sin(a*6))),y=a<.56?PHY:PHY-.06+.12*Math.sin(a*5),tx=p.x+p.nx*reach+(p.nz?L:0),tz=p.z+p.nz*reach+(p.nx?L:0),v=a<.16?16:a<.56?1.2:a<1?6:3.2,dx=tx-p.h.x,dy=y-p.h.y,dz=tz-p.h.z,d=Math.hypot(dx,dy,dz)||1,s=Math.min(1,v*dt/d);p.h.x+=dx*s;p.h.y+=dy*s;p.h.z+=dz*s;if(a<.7)lamp.intensity=Math.max(lamp.intensity,1.9);p.cu=a<.50?1.6:a<.66?-.55+.10*Math.sin(a*60):-.25+.5*Math.max(0,Math.sin(a*13));
  if(Math.floor(a*3)!==Math.floor((a-dt)*3)&&a>.2&&a<2.1)smp('claw',.7,{dest:px,rate:rr(.7,1),dur:.25});
  if(a>.56&&a<2.0&&side>0&&!P.hidden&&Math.hypot(P.x-p.h.x,P.z-p.h.z)<(a<1?.52:.40)){p.st=2;p.grab=1;p.gt=0;p.gx=P.x;p.gz=P.z;p.gy=P.yaw;p.cu=1.2;monScream();smp('mgrab',1.3,{fix:1});smp('squish',1.1,{fix:1,rate:.7});smp('sting',1.1,{fix:1});smp('cloth',1.3,{rate:.6});try{plSay('y_off',1);}catch(er){}camKick(12,1,.35);buzz([200]);caption('it has you');}
  else if(a>2.55){punEnd(rr(7,12));if(!p.told){p.told=1;tip('Three knocks. Then he comes through the wall. Get away from it!',5);}return;}}
 else{p.gt+=dt;const k=Math.min(1,p.gt/.62),w=1-Math.pow(1-k,2),jx=p.x+p.nx*.62,jz=p.z+p.nz*.62;P.x=p.gx+(jx-p.gx)*w+sn(t*31,1)*.02;P.z=p.gz+(jz-p.gz)*w+sn(t*29,4)*.02;let d=Math.atan2(p.nx,p.nz)-p.gy;d=Math.atan2(Math.sin(d),Math.cos(d));P.yaw=p.gy+d*Math.min(1,k*1.7);shakeT=Math.max(shakeT,.5);p.h.set(P.x-p.nx*.40,1.44+sn(t*23,2)*.015,P.z-p.nz*.40);p.cu=.95;
  {const v=Math.atan2(PHY-.02-P.h,.62);P.pitch+=(v-P.pitch)*Math.min(1,k);}
  // and then he looks through the hole to see what he has got
  if(k>=1&&!p.eye){p.eye=.001;camKick(20,1,.5);smp('sting',1.3,{fix:1});eliCry('get',{flat:1,g:1.1,at:.05});buzz([160,40,220]);}
  if(p.eye){p.eye+=dt;lamp.intensity=Math.max(lamp.intensity,1.7);if(p.eye>.95){p.eye=0;PUN.on=false;PUN.cd=8;PUN.grab=0;M.wdn=0;PUN.kill=1;veilIn(.45);try{caught();}finally{PUN.kill=0;}}}}}
// where the arm is, while he does it
function punArm(g,k,sx,sy,sz){const s=k?1:-1;if(PUN.st===0){const t=PUN.t,n=PKN.reduce((a,b)=>Math.max(a,Math.exp(-Math.pow((t-b)/.055,2))),0),bk=sst(.86,1.16,t);g.set(sx*.7-s*.02,sy-.10+.10*bk,sz+.30+.30*n-.42*bk);EB.ang[k]=-1.5-.3*bk;EB.pole[k].set(s*1.2,.1,-.8);if(t<.9){const w=.98/TLU-.17;g.z=Math.min(w-.07,g.z+.12);}}
 else{tlLoc(TT.c,PUN.h.x,PUN.h.y,PUN.h.z);g.copy(TT.c);EB.ang[k]=-1.45;
  // the forearm goes through the middle of the hole, so the elbow has to be straight behind it
  const H=tlLoc(TT.d,PUN.x,PHY,PUN.z),L2=TL.arm[k].L2,vx=H.x-g.x,vy=H.y-g.y,vz=H.z-g.z,l=Math.hypot(vx,vy,vz)||1;if(g.z>H.z+.02)EB.pole[k].set(g.x+vx/l*L2-(sx+g.x)/2,g.y+vy/l*L2-(sy+g.y)/2,g.z+vz/l*L2-(sz+g.z)/2);else EB.pole[k].set(s*1,.35,-.5);}}
// ---- his voice is not words any more: a throat a metre long, with a bell on it ----
function eliCry(kind,o){if(!actx)return;o=o||{};const d=o.flat?undefined:monPan()||panner,g=o.g||1,at=o.at||0;try{
 if(kind==='get'){smp('mscream',1.25*g,{dest:d,rate:rr(.82,1.02),at,fix:1});smp('mneck',1*g,{dest:d,at});smp('scream',.6*g,{dest:d,rate:rr(.52,.62),at,fix:1});smp('roar',1.1*g,{dest:d,rate:rr(.8,1),at,fix:1});smp('snap',.9*g,{dest:d,rate:.6,at:at+.05});caption('a scream from somewhere above you');}
 else if(kind==='find'){smp('snap',.9*g,{dest:d,rate:.55,at});smp('snap',.7*g,{dest:d,rate:.8,at:at+.16});smp('mgrowl',1.15*g,{dest:d,rate:rr(.85,1),at:at+.2,fix:1})||smp('groan',1.1*g,{dest:d,rate:rr(.6,.72),at:at+.2,fix:1});caption('a long, low croak');}
 else if(kind==='near'){smp('mbreath',1.15*g,{dest:d,rate:.85,at,fix:1})||smp('breath',1.2*g,{dest:d,rate:.55,at,fix:1});smp('snap',.6*g,{dest:d,rate:.75,at:at+.9});later(300,()=>tlBell(.05));caption('something breathes out, just above your head');}
 else if(kind==='lost'){smp('mduck',.8*g,{dest:d,rate:.8,at})||smp('groan',.7*g,{dest:d,rate:rr(.46,.54),at,dur:1.6});if(!smp('mneck',1*g,{dest:d,rate:.8,at:at+.5}))for(let i=0;i<4;i++)smp('snap',.5*g,{dest:d,rate:.6+i*.12,at:at+.5+i*.16});caption('its neck cracks, one bone at a time');}
 else if(kind==='chase'){smp('mgrowl',1.1*g,{dest:d,rate:rr(1,1.15),at});smp('hiss',.6*g,{dest:d,rate:rr(.6,.75),at});smp('breath',1*g,{dest:d,rate:.8,at:at+.35});smp('claw',.8*g,{dest:d,rate:.8,at:at+.2,dur:.4});caption('it is right behind you');}
 else if(kind==='hum'){if(!smp('mclick',1.1*g,{dest:d,rate:rr(.8,1),at}))for(let i=0;i<7;i++)smp('snap',(.28+.04*i)*g,{dest:d,rate:.9-i*.05,at:at+i*(.20-.018*i),dur:.09});smp('breath',.6*g,{dest:d,rate:.45,at:at+1});caption('something clicks its throat');}
 else if(kind==='knock'){[0,.42,.84].forEach(t=>{smp('wthump',.55*g,{dest:d,rate:1.35,at:at+t});smp('plank',.9*g,{dest:d,rate:.7,dur:.15,at:at+t});smp('thud',.8*g,{dest:d,rate:1.25,dur:.18,at:at+t});});caption('knock.  knock.  knock.');}}catch(e){}}
function mkLantern(){const g=new T.Group(),mt=new T.MeshStandardMaterial({color:0x4a4238,metalness:.7,roughness:.5}),gl=new T.MeshBasicMaterial({color:0xffc070,transparent:true,opacity:.75});const add=(ge,m,y)=>{const o=new T.Mesh(ge,m);o.position.y=y;g.add(o);return o;};
 add(new T.CylinderGeometry(.045,.055,.03,12),mt,-.25);add(new T.CylinderGeometry(.036,.036,.10,12),gl,-.185);add(new T.CylinderGeometry(.02,.048,.04,12),mt,-.115);add(new T.TorusGeometry(.055,.004,5,16),mt,-.06);[0,1,2,3].forEach(i=>{const b=add(new T.CylinderGeometry(.003,.003,.12,4),mt,-.185);b.position.x=Math.cos(i*Math.PI/2)*.043;b.position.z=Math.sin(i*Math.PI/2)*.043;});return g;}
let handFP=null;
function mkHandFP(){bmLoad('player',md=>{const I=md.info,bones={},root=new T.Group(),e=new T.Vector3().fromArray(I.j.raf),w=new T.Vector3().fromArray(I.wrist.ra),pm=new T.Vector3().fromArray(I.palm.ra),h=new T.Vector3().fromArray(I.hand.ra).sub(e);
 // only the right forearm is kept; everything else folds to a point inside the sleeve
 for(const n in I.j){const b=new T.Bone();if(n!=='raf')b.scale.setScalar(1e-5);root.add(b);bones[n]=b;}
 const q=new T.Quaternion().setFromRotationMatrix(bmF(new T.Vector3(.30,.66,-.69).normalize(),new T.Vector3(1,.1,-.1)).multiply(bmF(w.sub(e).normalize(),pm).transpose()));root.quaternion.copy(q);root.position.copy(h.applyQuaternion(q)).negate();
 const body={parts:md.parts.filter(p=>p.kind==='body'),info:I};bmSkin(body,bones,root,{rough:.85}).forEach(m=>{m.castShadow=false;m.receiveShadow=false;m.material.color.setScalar(1.7);});handFP=new T.Group();handFP.add(root);handFP.scale.set(-1.55,1.55,1.55);handFP.position.set(0,.145,0);lantern.add(handFP);});}
function loadBlenderModels(){const again=()=>{if(BM.crawler&&BM.ppl.length>=BMN()&&handFP){applyGfx();if(mode==='menu')try{renderer.compile(scene,camera);}catch(e){}}else setTimeout(again,500);};setTimeout(again,500);mkHandFP();bmCrawler();
 bmPerson(voss,'voss',{stoop:.10,bend:{ra:1.0,la:.35}});
 {const L=mkLantern(),r=pl.userData.ra,ex=r.children.filter(c=>c.isLight||c.isSprite);ex.forEach(c=>{L.add(c);c.position.set(0,-.185,0);});r.add(L);bmPerson(pl,'player',{keep:[L],carry:[L],hang:-.62,bend:{ra:.55,la:.3}});}
 if(TOM.g&&!GH.sel)bmPerson(TOM.g,'tom',{stoop:.12,bend:{ra:.7,la:.7}});}
const BMN=()=>GH.sel?2:3;let YARDL=false;function yardLoad(){if(YARDL)return;YARDL=true;loadZombieModels();if(GH.sel&&TOM.g)bmPerson(TOM.g,'tom',{stoop:.12,bend:{ra:.7,la:.7}});}

let LOSTG=0,FRB=0;const FERS={};
function rescue(){try{if(CUT){const c=CUT;CUT=null;document.body.classList.remove('cine');$('cutfade').style.opacity=0;$('sub').style.opacity=0;lantern.visible=true;if(c.done)c.done(c.prev);if(mode==='cut')mode='play';}else if(['tear','scare','rip'].includes(mode))doDead();else if(mode==='js'){mode='play';mon.position.y=0;mon.rotation.z=0;rig.rotation.set(0,0,0);rig.position.set(0,0,0);jsOverlay().style.opacity=0;camera.fov=OPT.fov;camera.updateProjectionMatrix();}}catch(e){if(mode==='cut'||mode==='js')mode='play';}}
(function(){let el=null,tm=0;const cv=renderer.domElement,box=t=>{if(!el){el=document.createElement('div');el.style.cssText='position:fixed;inset:0;z-index:300;background:#000;color:#cbb;display:flex;align-items:center;justify-content:center;text-align:center;font:20px Georgia,serif;padding:24px;cursor:pointer';document.body.appendChild(el);el.addEventListener('click',()=>{if(LOSTG>1)location.reload();});}el.style.display=t?'flex':'none';el.textContent=t||'';};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();LOSTG=1;try{localStorage.setItem('crawler_perf2','3');}catch(_){}box('The picture stopped. Fixing it…');clearTimeout(tm);tm=setTimeout(()=>{if(LOSTG){LOSTG=2;box('Your graphics ran out of room. Click here to start again. Closing other tabs helps.');}},6000);});
 cv.addEventListener('webglcontextrestored',()=>{LOSTG=0;clearTimeout(tm);box('');try{setPerf(Math.min(3,perfLv+1));moon.shadow.needsUpdate=true;lamp.shadow.needsUpdate=true;}catch(_){}});})();
function frame(now){requestAnimationFrame(frame);if(LOSTG)return;try{frame1(now);FRB=0;}catch(e){FRB++;const k=String(e&&e.message);if(!FERS[k]){FERS[k]=1;setTimeout(()=>{throw e;});}if(FRB>25){FRB=0;rescue();}}}
function frame1(now){try{const cl=document.body.classList;cl.toggle('nomsg',!(TUT.on||EZ1));cl.toggle('menu',mode==='menu');cl.toggle('bigt',$('goal').style.opacity==='1');cl.toggle('dying',mode==='tear'||mode==='scare'||mode==='rip');cl.toggle('panel',['inv','pause','dead','win','pad','pick','fake'].includes(mode));cl.toggle('touch',isTouch||(mobile&&mode==='menu'));}catch(e){}try{lookHint();}catch(e){}try{sndHint();}catch(e){}FRN++;if(FRN===1||FRN===2||FRN===30)tmk('frame'+FRN);if(lamp.castShadow&&lampDue())lamp.shadow.needsUpdate=true;try{const MS=window.__MS||(window.__MS={x:1e9,z:1e9,t:0});MS.t+=1;if(Math.hypot(P.x-MS.x,P.z-MS.z)>7||MS.t>600){MS.x=P.x;MS.z=P.z;MS.t=0;const ox=Math.round(P.x/2)*2,oz=Math.round(P.z/2)*2;moon.position.set(ox-60,90,oz-45);moon.target.position.set(ox,0,oz);moon.target.updateMatrixWorld();moon.shadow.needsUpdate=true;}}catch(e){}try{updCompass();updQ4dead();}catch(e){}if(actx&&(audT+=1)>45){audT=0;if(actx.state!=='running'&&actx.state!=='closed'){try{actx.resume();}catch(e){}}}let dt=Math.max(0,Math.min(.05,(now-lastT)/1000))*(window.__slow||1);lastT=now;try{updVeil(dt);}catch(e){}if(HSTOP>0){HSTOP-=dt;dt*=.06;}try{juiceTick(dt);}catch(e){}try{rainTick(dt);}catch(e){}try{tenseTick(dt);}catch(e){}
 {const v=17*dt,p=rain.pos;for(let i=0;i<rain.N;i++){p[i*6+1]-=v;p[i*6+4]-=v;if(p[i*6+4]<0){const y=12+R();p[i*6+1]=y;p[i*6+4]=y-.55;}}rain.g.attributes.position.needsUpdate=true;rain.m.position.set(camera.position.x,0,camera.position.z);let ins=false;if(mode==='play')for(const b of BLD)if(P.x>b.x0&&P.x<b.x1&&P.z>b.z0&&P.z<b.z1)ins=true;rain.m.visible=!ins&&!(GH.on&&!(EXT&&EXT.g.visible))&&!MOD.winter&&(WX!=='clear'||!!(EXT&&EXT.g.visible));if(SNOW){SNOW.visible=MOD.winter;if(MOD.winter){const sp=SNOW.geometry.attributes.position,a=sp.array;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(1.1+(i%7)*.08);a[i]+=Math.sin(elapsed*.7+i)*dt*.3;if(a[i+1]<0)a[i+1]+=12;}sp.needsUpdate=true;SNOW.position.set(Math.round(camera.position.x/4)*4,0,Math.round(camera.position.z/4)*4);}}}
 for(const d of DOORS){d.t+=((d.open?1:0)-d.t)*Math.min(1,dt*6);d.piv.rotation.y=d.ry0+d.delta*d.t;}
 for(const m of mists){m.position.x+=m.userData.v*dt;const dx=m.position.x-P.x,dz=m.position.z-P.z;if(dx>55)m.position.x-=110;if(dx<-55)m.position.x+=110;if(dz>55)m.position.z-=110;if(dz<-55)m.position.z+=110;}
 let any=false;for(let i=0;i<BN;i++){if(bpos[i*3+1]>.03){any=true;bvel[i].y-=9*dt;bpos[i*3]+=bvel[i].x*dt;bpos[i*3+1]+=bvel[i].y*dt;bpos[i*3+2]+=bvel[i].z*dt;if(bpos[i*3+1]<=.03)bpos[i*3+1]=.03;}}if(any)bgeo.attributes.position.needsUpdate=true;
 if(mode==='menu'){menuA+=dt*.05;if(GH.sel&&ghGeos()){if(!GH.reach){ghBuild();ghJoined();}GH.g.visible=true;const q=menuA*1.3;camera.position.set(GHM.x+Math.sin(q)*3.9,1.62,GHM.z+Math.cos(q)*3.9);camera.lookAt(GHM.x+Math.sin(q+2.5)*4,1.45,GHM.z+Math.cos(q+2.5)*4);GH.rings.forEach((r,i)=>{r.rotation.x+=dt*.3*(i%2?-1:1);r.rotation.y+=dt*.2;});ghLod(false,camera.position.x,camera.position.z);mon.position.set(GHM.x-3.6,0,GHM.z-3.6);mon.rotation.y=Math.atan2(camera.position.x-mon.position.x,camera.position.z-mon.position.z);}else{GH.g.visible=false;camera.position.set(Math.sin(menuA)*30,2.2,Math.cos(menuA)*30+6);camera.lookAt(0,1.5,0);mon.position.set(6,0,-4);}}
 else if(mode==='play'&&(VE.ph===1||VE.ph===2)){}
 else if(mode==='play'){elapsed+=dt;recTick(dt);const f=updPlayer(dt);if(mode==='play'){let pd=99;if(HS.on)pd=updHouse(dt);else if(GH.end)pd=99;else if(monDead){chest.rotation.set(0,0,0);updDeath(dt);}else if(DIR.st)updStage(dt);else if(SHF.on)pd=updShift(dt);else if(!frozen)pd=NK.on?nkTick(dt):DS.on?dsTick(dt):updMonster(dt);try{if(!monDead&&!DIR.st&&!SHF.on&&!NK.on&&!DS.on&&mode==='play')bodyResolve();}catch(e){}if(mode==='play'){updZombies(dt);updZombieAnims(dt);}if(mode==='play')updVoss(dt);updExtras(dt);updGirl(dt);updWorld(dt);updCat(dt);updAmbient(dt);updPack(dt);updZones(dt);updCreep(dt);lbTick(dt);campTick(dt);brTick(dt);earTick(dt);winTick(dt);eyvTick(dt);eggTick(dt);intcTick(dt);updSneak(dt);updScary(dt);updSmart(dt);updQ4(dt);updUG(dt);updGH(dt);if(window.__SHOW){const S2=window.__SHOW,t=S2.to?S2.b:S2.a;if(Math.hypot(mon.position.x-t.x,mon.position.z-t.z)<1)S2.to=1-S2.to;M.state=S2.hunt?'hunt':'wander';M.target.set(t.x,0,t.z);M.timer=99;M.pause=0;M.stun=0;M.path=null;M.wind=0;}if(M.state==='wander'&&elapsed>150&&R()<dt*.006&&Math.hypot(mon.position.x-P.x,mon.position.z-P.z)<40)startCreep();try{updFX(dt);}catch(e){if(!window.__fxe){window.__fxe=1;console.error(e);}}{const tm=$('srt');if(tm){tm.style.display=OPT.timer&&mode==='play'?'block':'none';if(OPT.timer){const t=elapsed;tm.textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+Math.floor(t*10%10);}}}updManq(dt);if(M.calm>0)M.calm-=dt;if(f)updAudioPos(f[0],f[1]);
   if(sndT>0&&!monDead&&pd<55){sndT-=dt;const a=Math.atan2(mon.position.x-P.x,mon.position.z-P.z),fa=Math.atan2(-Math.sin(P.yaw),-Math.cos(P.yaw)),e=$('snd');e.style.opacity=Math.min(1,sndT*1.5);e.style.transform='rotate('+(fa-a)+'rad)';}else $('snd').style.opacity=0;
   {const nr=monDead?0:Math.max(0,1-pd/26);if(nr>.55&&!P.hidden){camera.fov=OPT.fov+Math.sin(elapsed*10)*(nr-.55)*5;camera.updateProjectionMatrix();fovD=true;}else if(fovD){camera.fov=OPT.fov;camera.updateProjectionMatrix();fovD=false;}}
   if(mode==='play'&&!monDead){const near=Math.max(0,1-pd/26);heartT-=dt;if(near>0&&heartT<=0){sfx.heart(.15+near*.75);heartT=1.15-near*.75;if(near>.35)rumble(near);}
    $('danger').style.opacity=Math.min(.9,near*near*.8+(M.state==='hunt'?.25:0));
    const st=$('state');if(M.stun>0){st.textContent='IT IS HURT';st.style.color='#f84';}else if(M.state==='hunt'){st.textContent='IT HEARD SOMETHING';st.style.color='#f44';}else if(M.state==='search'){st.textContent='IT IS SEARCHING';st.style.color='#e9a13a';}else if(M.state==='ambush'||(M.state==='stalk'&&M.sk===1)){st.textContent='IT HAS GONE QUIET';st.style.color='#b8b';}else if(M.state==='creep'){st.textContent='IT HAS GONE SILENT';st.style.color='#b8b';}else if(SHF.on){st.textContent='IT HAS GONE SILENT';st.style.color='#b8b';}else{st.textContent=M.pause>0?'IT IS LISTENING':'IT IS WANDERING';st.style.color='#9a9';}}
   noiseLvl=Math.max(0,noiseLvl-dt*.9);$('noise').style.width=(noiseLvl*100)+'%';$('noise').style.background=thunCover>0?'#4af':'';$('stam').style.width=((P.sneak?Math.min(P.stam,P.legs===undefined?1:P.legs):P.stam)*100)+'%';$('stam').style.background=P.boost>0?(P.boost<5&&((elapsed*6)|0)%2?'#9a7':'#3f6'):'';if(P.boost>0)HUDS.st=1;if(P.stam<.97)HUDS.st=1;if(inv.oil<.8||elapsed>240)HUDS.oil=1;$('stamw').style.display=HUDS.st?'block':'none';$('oilw').style.display=HUDS.oil?'block':'none';
   miniT-=dt;if(miniT<=0){miniT=.25;const mc=$('mini');mc.style.display=inv.map?'block':'none';if(inv.map)drawMap(mc,150,false);}
   updBoxes(dt);updTraps(dt);updItems(dt);if(wispT>0){wispT-=dt;wisp.position.x+=wv.x*dt;wisp.position.z+=wv.z*dt;wisp.position.y=1.2+Math.sin(elapsed*4)*.15;wisp.material.opacity=Math.min(.9,wispT);if(wispT<=0)wisp.visible=false;}
   nukeTick(dt);dawnTick(dt);thoughts();updWatcher(dt);updProps(dt);secrets(dt);objT-=dt;if(objT<=0){objT=.5;const ob=objective();$('obj').textContent=ob;showGoal(ob);}if(!MOD.hardcore&&tipI<TIPS.length&&elapsed>TIPS[tipI][0]){if(msgT<=0)msg(TIPS[tipI][1],5);tipI++;}
   updStorm(dt);eventT-=dt;if(eventT<=0){eventT=GH.on?rr(35,70):rr(12,30);const e=EV[(R()*EV.length)|0];if(e==='thunder'){flashT=.5;thunCover=2.8;if(!monDead){sndT=2.5;if(!TH.l){TH.l=1;msg('The lightning showed you where it is — watch the red mark.',3.5);}}}if(e==='ghost')apparition();else if(late&&R()<.35)sfx.groan(.3,pan());else sfx[e]();}
   if(ghostT>0){ghostT-=dt;if(Math.hypot(ghost.position.x-P.x,ghost.position.z-P.z)<9)ghostT=Math.min(ghostT,.25);ghost.material.opacity=Math.max(0,Math.min(.9,ghostT*4,(5-ghostT)*2));if(ghostT<=0)ghost.visible=false;}
  }}
 else if(mode==='cut')updCut(dt);
 else if(mode==='drive'){elapsed+=dt;updDrive(dt);objT-=dt;if(objT<=0){objT=.5;$('obj').textContent=objective();}}
 else if(mode!=='cut')chest.rotation.set(0,0,0);
 if(mode==='tear')updDie(dt);
 else if(mode==='scare')updScare(dt);
 else if(mode==='js')updJS(dt);
 else if(mode==='rip')updRip(dt);
 else if(mode==='pdead')updPD(dt);
 else if(mode==='pick')updPick(dt);
 try{const fd=scene.fog&&scene.fog.density?scene.fog.density:.05,fw=Math.max([60,80,110][qNow()]*rdMul(),Math.min(700,2.6/fd));if(Math.abs(fw-camera.far)/camera.far>.04){camera.far=fw;camera.updateProjectionMatrix();skyG.scale.setScalar(Math.min(1,fw*.9/520));}}catch(e){}
try{elapsed2+=dt;updPeople(dt);}catch(e){if(!window.__ppe){window.__ppe=1;console.error(e);}}updFear(dt);updNV(dt);updTut(dt);if(mode==='play'){perfA+=(dt-perfA)*.05;perfT=perfA>1/40?perfT+dt:0;if(perfT>2.5&&perfLv<3){perfT=0;perfA=1/60;setPerf(perfLv+1);try{localStorage.setItem('crawler_perf2',String(perfLv));}catch(e){}if(perfLv===1)msg('Lowered the graphics a little to keep the game smooth.',3);PUP.t=0;}/* sharpen again when there is speed to spare, at most twice */if(perfLv>0&&perfA<1/57&&PUP.n<2){PUP.t+=dt;if(PUP.t>25){PUP.t=0;PUP.n++;setPerf(perfLv-1);}}else PUP.t=0;}if((statT+=dt)>10){statT=0;saveStats();}
 if(flashT>0){flashT-=dt;const k=(flashT>.38||(flashT>.12&&flashT<.24))?1:0;hemi.intensity=hemiBase+k*3;$('flash').style.opacity=k*.1;scene.background.copy(SKY).lerp(SKYF,k);if(flashT<=0){hemi.intensity=hemiBase;$('flash').style.opacity=0;scene.background.copy(SKY);}}
 if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').style.opacity=0;}if(capT>0){capT-=dt;if(capT<=0)$('capt').style.opacity=0;}
 skyG.position.set(camera.position.x,0,camera.position.z);if(grassSh)grassSh.uniforms.uT.value=now*.001;
 lodUpd();bmCull();renderFrame(now);fpsTick(now);try{sndWatch();}catch(e){}
}
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(actx&&actx.state!=='running'&&actx.state!=='closed'){try{actx.resume();}catch(e){}}},true));document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play'){mode='pause';try{$('pause').style.display='flex';}catch(e){}}if(!document.hidden&&actx){try{actx.resume();}catch(e){}}});
tmk('script-end');RNG=Math.random;window.__started=1;resetGame();tmk('reset');
try{const A=Math.min(mobile?4:8,renderer.capabilities.getMaxAnisotropy?renderer.capabilities.getMaxAnisotropy():1),seen=new Set();if(A>1)scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms){if(!m||seen.has(m))continue;seen.add(m);for(const k of ['map','normalMap','bumpMap','roughnessMap','emissiveMap']){const t=m[k];if(t&&t.isTexture&&t.anisotropy<A){t.anisotropy=A;t.needsUpdate=true;}}}});}catch(e){}lodInit();initPost();applyGfx();loadBlenderModels();if(GH.sel)setTimeout(ghWarm,600);else yardLoad();tmk('post');requestAnimationFrame(frame);
};
const VER='v1-'+__boot.toString().length;let done=false;
function saveCache(){try{const r=indexedDB.open('crawler_cache',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('v');}catch(e){}};r.onsuccess=()=>{try{const tx=r.result.transaction('v','readwrite'),st=tx.objectStore('v');st.clear();st.put(window.__COUT,VER);}catch(e){}};}catch(e){}}
const go=c=>{if(done)return;done=true;__boot(c||null);if(!c&&window.indexedDB)setTimeout(saveCache,5000);};
try{if(!window.indexedDB)throw 0;const r=indexedDB.open('crawler_cache',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('v');}catch(e){}};r.onerror=()=>go(null);r.onblocked=()=>go(null);
 r.onsuccess=()=>{try{const g=r.result.transaction('v','readonly').objectStore('v').get(VER);g.onsuccess=()=>go(g.result||null);g.onerror=()=>go(null);}catch(e){go(null);}};setTimeout(()=>go(null),1500);}catch(e){go(null);}
})();
