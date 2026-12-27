/* Two people at one mixer: faders are always shared, playback only between those in FULL COOP */
(()=>{
const box=document.querySelector('.desks');if(!box)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const level=[78,64,70,58],BAR=4*60/115;
const desks=[...box.querySelectorAll('.desk')].map(el=>({el,coop:true,on:false,at:9,fd:[...el.querySelectorAll('.fd')],pl:el.querySelector('.pl'),pos:el.querySelector('.pos'),gh:el.querySelector('.ghost'),modes:[...el.querySelectorAll('.mode button')]}));
const words=box.dataset;
const db=v=>v<=0?'-∞':((v-80)*(v>80?.3:.45)).toFixed(1).replace('-0.0','0.0');
const show=i=>desks.forEach(d=>{const f=d.fd[i];f.style.setProperty('--v',level[i]);f.setAttribute('aria-valuenow',Math.round(level[i]));f.setAttribute('aria-valuetext',db(level[i])+' dB');f.parentNode.querySelector('.db').textContent=db(level[i])});
/* the pointer of the one who moves the fader, seen by the other */
const timers=[0,0];
const point=(from,i)=>{const d=desks[1-from],r=d.fd[i].getBoundingClientRect(),o=d.el.getBoundingClientRect();
 d.gh.style.transform=`translate(${Math.min(r.left-o.left+r.width/2+4,o.width-104)}px,${r.top-o.top+r.height*(1-level[i]/100)+2}px)`;d.gh.classList.add('on');
 clearTimeout(timers[from]);timers[from]=setTimeout(()=>d.gh.classList.remove('on'),1100)};
const set=(from,i,v)=>{level[i]=Math.min(100,Math.max(0,v));show(i);point(from,i)};
const paint=d=>{d.pl.setAttribute('aria-pressed',d.on);d.pl.setAttribute('aria-label',d.on?words.stop:words.play);d.pl.innerHTML=d.on?'<svg viewBox="0 0 16 16"><path d="M2 2h12v12H2z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg>';
 d.modes.forEach((b,k)=>b.setAttribute('aria-pressed',d.coop===(k===0)))};
let touched=false,seen=false,last=0;
desks.forEach((d,n)=>{const other=desks[1-n];
 d.pl.addEventListener('click',()=>{touched=true;const on=!d.on;(d.coop&&other.coop?desks:[d]).forEach(x=>{x.on=on;paint(x)});run()});
 d.modes.forEach((b,k)=>b.addEventListener('click',()=>{touched=true;d.coop=k===0;if(d.coop&&other.coop){d.on=other.on;d.at=other.at}desks.forEach(paint);run()}));
 d.fd.forEach((f,i)=>{
  const move=e=>{const r=f.getBoundingClientRect();set(n,i,(r.bottom-e.clientY)/r.height*100)};
  f.addEventListener('pointerdown',e=>{touched=true;f.setPointerCapture(e.pointerId);move(e)});
  f.addEventListener('pointermove',e=>{if(f.hasPointerCapture(e.pointerId))move(e)});
  f.addEventListener('keydown',e=>{const s={ArrowUp:2,ArrowRight:2,ArrowDown:-2,ArrowLeft:-2,PageUp:10,PageDown:-10}[e.key],v=e.key==='Home'?0:e.key==='End'?100:s&&level[i]+s;
   if(v===undefined)return;e.preventDefault();touched=true;set(n,i,v)})})});
/* until somebody touches it, the two take turns moving a fader */
const acts=[[0,1,88],[1,3,76],[0,1,64],[1,0,66],[0,2,56],[1,3,58],[1,0,78],[0,2,70]];
let act=0,since=0,start=0,frame=0;
const step=now=>{const dt=Math.min(100,now-last)/1000;last=now;
 desks.forEach(d=>{if(d.on)d.at+=dt/BAR;const beat=(d.at%1)*4;
  d.pos.textContent=String(Math.floor(d.at)).padStart(3,'0')+'.'+(1+Math.floor(beat));
  d.fd.forEach((f,i)=>{const hit=[1-beat%1,((beat+1)%2)<1?1-beat%1:.1,.55+.35*Math.sin(d.at*9),.6+.3*Math.sin(d.at*5+2)][i];f.style.setProperty('--m',d.on?Math.max(0,hit*level[i]/112).toFixed(3):0)})});
 if(!touched&&!calm.matches){since+=dt;const [who,i,to]=acts[act%acts.length];
  if(since>1.6){if(!start)start=level[i]+.001;const k=Math.min(1,(since-1.6)/1.1),e=k*k*(3-2*k);set(who,i,start+(to-start)*e);if(k===1){act++;since=0;start=0}}}
 frame=seen&&(desks.some(d=>d.on)||(!touched&&!calm.matches))?requestAnimationFrame(step):0};
const run=()=>{if(!frame){last=performance.now();frame=requestAnimationFrame(step)}};
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)run()}).observe(box);
desks.forEach(paint);level.forEach((_,i)=>show(i));
})();
/* the language links keep the place on the page */
document.querySelectorAll('.langs a').forEach(a=>a.addEventListener('click',()=>{
 const s=[...document.querySelectorAll('section[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight*.5).pop();if(s)a.href=a.href.split('#')[0]+'#'+s.id}));
