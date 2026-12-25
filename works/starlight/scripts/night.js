const $=id=>document.getElementById(id), body=document.body;
const scene=$('scene'),world=$('world'),poster=$('poster'),dust=$('dust'),fx=dust.getContext('2d');
const hand=$('hand'),sound=$('sound'),full=$('full'),swatch=$('palette'),wish=$('wish');
const labels=[...document.querySelectorAll('[data-scene]')];
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const music=new Audio();music.loop=true;music.preload='none';music.volume=.77;music.src='audio/frostletter.mp3';
let playing=false, choice=false, visible=true, musicEpoch=0;
const clips=new Map();
function playFx(name){
 if(!playing||!visible)return;
 if(!clips.has(name))clips.set(name,new Audio('audio/'+name+'.mp3'));
 const clip=clips.get(name);clip.volume=.68;clip.currentTime=0;clip.play().catch(()=>{});
}
function icon(button,title,symbol){
 button.title=title;button.setAttribute('aria-label',title);
 if(symbol)button.querySelector('use').setAttribute('href','#'+symbol);
}
function volume(on){
 const token=++musicEpoch;playing=on;
 sound.setAttribute('aria-pressed',String(on));
 icon(sound,on?'关闭声音':'开启声音',on?'volume':'mute');
 if(on){music.play().catch(()=>{if(token===musicEpoch)volume(false)})}
 else{music.pause();for(const a of clips.values())a.pause()}
}
function unlock(){if(!choice){choice=true;volume(true)}}
sound.onclick=()=>{choice=true;volume(!playing)};
let timeout;
function notice(s,ms=3400){
 clearTimeout(timeout);$('notice').textContent=s;
 $('notice').classList.toggle('show',!!s);
 if(s)timeout=setTimeout(()=>notice(''),ms);
}
const control=new CarolControl(playFx);
control.enabled=false;control.lettering=false;control.flight=4.79;
let keys=new Set(),pointer=null ,pending=null,input=null,handState='off',session=0;
function handleStatus(state,msg){
 handState=state;
 hand.classList.toggle('loading',state==='loading');
 hand.setAttribute('aria-pressed',String(state==='active'||state==='loading'));
 icon(hand,state==='loading'?'取消开启摄像头':state==='active'?'关闭摄像头手势':'开启摄像头手势');
 control.enabled=state==='active';
 if(!control.enabled){pending=null;hand.classList.remove('detecting')}
 notice(state==='active'?'手势已开启，画面仅在本机处理':msg, state==='loading'?10000:3000);
}
hand.onclick=async()=>{
 const tag=++session;
 if(handState==='active'||handState==='loading'){
   if(input)input.stop();else handleStatus('off','');return;
 }
 handleStatus('loading','正在准备手势识别…');
 try{
   const {HandInput}=await import('../../../shared/hands/hand.js');
   if(tag!==session)return;
   if(!input)input=new HandInput({onPoints(points){
       pending=points;control.aspect=input.aspect;
       hand.classList.toggle('detecting',points.length===21)
   },onStatus:handleStatus});
   await input.start();
 }catch{if(tag===session)handleStatus('error','手势加载失败，请直接触控或稍后重试。')}
};
if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled) full.hidden=true;
function isFull(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
full.onclick=async()=>{try{
 if(isFull()){await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}
 else{const e=document.documentElement;await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}
}catch{notice('请使用系统浏览器的全屏功能。')}};
for(const e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{
 icon(full,isFull()?'退出全屏':'全屏',isFull()?'collapse':'expand');adjust()
});
let W,H,tall=false,stageW,stageH,field=[],sparks=[],comets=[],ratio=1;
let desiredWidth=1280,cap=3840,gpu=null,loaded=false,failed=false,rendererBusy=false;
function adjust(){
 W=innerWidth;H=innerHeight;tall=W/H<1.08;
 stageW=tall?Math.min(2.33*W,1.56*H):Math.max(W,Math.min(1.65*H,W*1.32));
 if(W/H>1.95)stageW=1.95*H;
 stageH=stageW*9/16;
 const middle=H*(tall?.483:.495);
 const titleY=tall?Math.max(100,Math.min(middle-.414*stageH,H*.20)):Math.max(32,middle-.402*stageH);
 const css=body.style;
 css.setProperty('--title',titleY+'px');css.setProperty('--lift',middle+'px');css.setProperty('--land',stageW+'px');
 const mobile=matchMedia('(pointer:coarse)').matches||W<850;
 let want=Math.min(mobile?1440:3840,stageW*Math.min(1.5,devicePixelRatio||1));
 desiredWidth=want<1030?960:want<1570?1280:want<2250?1920:want<3100?2560:3840;
 ratio=Math.min(devicePixelRatio||1,1.75);
 dust.width=Math.floor(W*ratio);dust.height=Math.floor(H*ratio);fx.setTransform(ratio,0,0,ratio,0,0);
 const count=Math.floor((W*H)/4600)+100;
 field=Array.from({length:count},(_,i)=>({x:Math.random()*W,y:Math.random()*H,k:Math.random()*6,r:i%15===1?1.6:Math.random()*.93+.24}));
 resizeWorld()
}
function resizeWorld(){
 let w=Math.min(desiredWidth,cap);
 if(world.width!==w){world.width=w;world.height=w*9/16}
}
let resetResize;
addEventListener('resize',()=>{clearTimeout(resetResize);resetResize=setTimeout(adjust,110)});
adjust();
let currentScene=-1,currentColor=-1;
function updateUI(){
 const n=control.scene,blue=!!control.theme;
 if(n===currentScene&&currentColor===blue)return;
 currentScene=n;currentColor=blue;
 labels.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 body.dataset.view=String(n);
 $('greeting').setAttribute('aria-hidden',n!==0);$('snowtitle').setAttribute('aria-hidden',n!==2);
 body.classList.toggle('blue',blue);
 icon(swatch,blue?'切换至松绿':'切换至冰蓝');
 if(!loaded){
   const path=[blue?'images/blue.webp':'images/holly.webp','images/sky.webp','images/ice.webp'][n];
   if(poster.getAttribute('src')!==path)poster.src=path;
   poster.style.filter=n&&!blue?'hue-rotate(-54deg)':'';
 }
}
function cut(key){unlock();keys.add(key)}
labels.forEach((b,i)=>b.onclick=()=>cut(String(i+1)));
swatch.onclick=()=>cut('c');
function starburst(x,y,n=10){
 if(reduced)n=Math.min(n,3);
 for(let i=0;i<n&&sparks.length<100;i++){
   const a=Math.random()*Math.PI*2,v=15+Math.random()*64;
   sparks.push({x,y,dx:Math.cos(a)*v,dy:Math.sin(a)*v,t:0,d:.3+Math.random()*.72,r:.6+Math.random()*1.5})
 }
}
let lastWish=-2;
function streak(t){
 if(t-lastWish<.6)return;
 lastWish=t;
 for(let i=0;i<(tall?3:2);i++)comets.push({t:t+i*.22,x:(.77+.23*Math.random())*W,y:(.08+i*.085)*H,l:(.49+.26*Math.random())*Math.min(W,1.3*H)});
}
wish.onclick=()=>{cut('s');streak(time)};
let press=null, dragX=0, dragY=0;
function move(e){
 pointer={x:Math.max(0,Math.min(1,e.clientX/W)),y:1-Math.max(0,Math.min(1,e.clientY/H))};
 dragX=(pointer.x-.5);dragY=(pointer.y-.5);
}
scene.onpointerdown=e=>{
 if(e.button!==0||press)return;
 unlock();scene.setPointerCapture(e.pointerId);press={id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),moved:false};move(e);starburst(e.clientX,e.clientY,14)
};
scene.onpointermove=e=>{
 if(!press||press.id!==e.pointerId)return;
 if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)press.moved=true;
 move(e);starburst(e.clientX,e.clientY,3)
};
scene.onpointerup=e=>{
 if(!press||press.id!==e.pointerId)return;
 if(!press.moved&&performance.now()-press.start<420)cut('n');
 press=pointer=null;
};
scene.onpointercancel=scene.onlostpointercapture=()=>{press=pointer=null};
addEventListener('keydown',e=>{
 if($('letter').open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='h')hand.click();else if(k==='f')full.click();else if(k==='m')sound.click();else if(k==='s')wish.click();
 else if(['c','n','1','2','3','r'].includes(k))cut(k);
 else if(k==='arrowright')cut('n');
 else if(k==='arrowleft')cut(String((control.scene+2)%3+1))
});
function drawDust(t,dt){
 fx.clearRect(0,0,W,H);
 const blue=control.palette[1]>.5;
 fx.fillStyle=blue?'#def6ff':'#fff2ca';
 for(const s of field){
   const f=reduced?s.k:s.k+t;
   const y=(s.y+(reduced?0:t*(3+s.r*3)))%H,x=s.x+Math.sin(f*.31)*6;
   const k=Math.abs(y-H*.48)/stageH;
   fx.globalAlpha=(k>.34?.46:.17)*(.65+.33*Math.sin(f*1.52));
   fx.beginPath();fx.arc(x,y,s.r,0,6.29);fx.fill();
   if(s.r>1.4&&k>.29){fx.fillRect(x-.4,y-5,.8,10);fx.fillRect(x-4,y-.4,8,.8)}
 }
 fx.globalCompositeOperation='lighter';
 for(let i=sparks.length-1;i>=0;i--){
   const a=sparks[i];a.t+=dt;
   if(a.t>=a.d){sparks.splice(i,1);continue}
   a.x+=a.dx*dt;a.y+=a.dy*dt;a.dy+=54*dt;fx.globalAlpha=1-a.t/a.d;
   fx.beginPath();fx.arc(a.x,a.y,a.r,0,Math.PI*2);fx.fill()
 }
 for(let i=comets.length-1;i>=0;i--){
   const a=comets[i],p=(t-a.t)/1.32;if(p<0)continue;
   if(p>=1){comets.splice(i,1);continue}
   const x=a.x-p*a.l,y=a.y+a.l*.46*p;
   fx.globalAlpha=Math.sin(Math.PI*p);
   const g=fx.createLinearGradient(x,y,x+a.l*.46,y-a.l*.21);
   g.addColorStop(0,'#fff1c6');g.addColorStop(1,'#ffe7aa00');fx.strokeStyle=g;
   fx.lineWidth=1.6;fx.beginPath();fx.moveTo(x,y);fx.lineTo(x+a.l*.46,y-a.l*.21);fx.stroke();
   fx.shadowBlur=15;fx.shadowColor='#fff1ac';fx.beginPath();fx.arc(x,y,2.6,0,6.29);fx.fill();fx.shadowBlur=0;
 }
 fx.globalAlpha=1;fx.globalCompositeOperation='source-over';
}
let last=0,time=0,timing=0,frames=0,wait=0;
function fallback(err){
 console.warn('静态兼容模式',err?.message||'');failed=true;loaded=false;
 body.classList.remove('rendered');currentScene=-1;updateUI();
}
async function prepare(){
 if(rendererBusy)return;
 rendererBusy=true;
 try{
   gpu=new CarolRenderer(world);await gpu.init();loaded=true;failed=false;wait=time+1;
 }catch(err){fallback(err)}
 finally{rendererBusy=false}
}
world.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
world.addEventListener('webglcontextrestored',()=>{cap=960;resizeWorld();prepare()});
function frame(t){
 const delta=last?Math.min((t-last)*.001,.12):0;last=t;time+=delta;
 const oldShot=control.shoot;
 const values=control.step(time,pending,pointer,keys);
 keys.clear();pending=null;updateUI();
 if(oldShot!==control.shoot&&tall)streak(time);
 if(loaded){
   try{
    gpu.draw(values);
    if(!body.classList.contains('rendered'))body.classList.add('rendered');
    if(time>wait&&delta>0){
     timing+=delta;frames++;
     if(timing>2.8){
       if(frames/timing<24&&world.width>960){
         cap=world.width>2560?2560:world.width>1920?1920:world.width>1280?1280:960;
         resizeWorld();wait=time+1;
       }
       frames=timing=0;
     }
    }
   }catch(err){fallback(err)}
 }else{
   if(!pointer){dragX*=.944;dragY*=.944}
   const theta=control.scene?4*dragX:0;
   poster.style.transform='scale(1.055) translate('+1.9*dragX+'%,'+(-2*dragY)+'%) rotate('+theta+'deg)';
 }
 drawDust(time,delta);
 requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{
 visible=!document.hidden;last=0;press=pointer=null;
 if(!visible){music.pause();for(const c of clips.values())c.pause()}
 else if(playing)volume(true)
});
window.addEventListener('pagehide',()=>{music.pause();input?.stop()});
updateUI();requestAnimationFrame(frame);prepare();
