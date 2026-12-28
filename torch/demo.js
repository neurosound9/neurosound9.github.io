/* Two people at one mixer: faders are always shared, playback only between those in FULL COOP */
(()=>{
const box=document.querySelector('.desks');if(!box)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const level=[78,64,70,58,66,66,54,46],BAR=4*60/115;
const desks=[...box.querySelectorAll('.desk')].map(el=>({el,coop:true,on:false,at:9,page:0,strips:el.querySelector('.strips'),view:el.querySelector('.view'),range:el.querySelector('.range'),arrows:[...el.querySelectorAll('.pager button')],fd:[...el.querySelectorAll('.fd')],pl:el.querySelector('.pl'),pos:el.querySelector('.pos'),gh:el.querySelector('.ghost'),modes:[...el.querySelectorAll('.mode button')]}));
const words=box.dataset;
const db=v=>v<=0?'-∞':((v-80)*(v>80?.3:.45)).toFixed(1).replace('-0.0','0.0');
const show=i=>desks.forEach(d=>{const f=d.fd[i];f.style.setProperty('--v',level[i]);f.setAttribute('aria-valuenow',Math.round(level[i]));f.setAttribute('aria-valuetext',db(level[i])+' dB');f.parentNode.querySelector('.db').textContent=db(level[i])});
/* the pointer of the one who moves the fader, seen by the other */
const timers=[0,0];
const point=(from,i)=>{const d=desks[1-from];if((i/4|0)!==d.page)return d.gh.classList.remove('on');const r=d.fd[i].getBoundingClientRect(),o=d.el.getBoundingClientRect();
 d.gh.style.transform=`translate(${Math.min(r.left-o.left+r.width/2+4,o.width-104)}px,${r.top-o.top+r.height*(1-level[i]/100)+2}px)`;d.gh.classList.add('on');
 clearTimeout(timers[from]);timers[from]=setTimeout(()=>d.gh.classList.remove('on'),1100)};
const set=(from,i,v)=>{level[i]=Math.min(100,Math.max(0,v));show(i);point(from,i)};
const paint=d=>{d.pl.setAttribute('aria-pressed',d.on);d.pl.setAttribute('aria-label',d.on?words.stop:words.play);d.pl.innerHTML=d.on?'<svg viewBox="0 0 16 16"><path d="M2 2h12v12H2z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg>';
 d.strips.style.transform=`translateX(${-100*d.page}%)`;d.range.textContent=d.page?'5–8':'1–4';d.arrows[0].disabled=!d.page;d.arrows[1].disabled=!!d.page;
 [...d.strips.children].forEach((s,i)=>s.inert=(i/4|0)!==d.page);
 d.modes.forEach((b,k)=>b.setAttribute('aria-pressed',d.coop===(k===0)))};
let touched=false,seen=false,last=0;
/* turning the channels reaches both only while both are in FULL COOP */
const turn=(n,page)=>{const d=desks[n],o=desks[1-n];(d.coop&&o.coop?desks:[d]).forEach(x=>{x.page=page;x.gh.classList.remove('on');paint(x)})};
desks.forEach((d,n)=>{const other=desks[1-n];
 d.pl.addEventListener('click',()=>{touched=true;const on=!d.on;(d.coop&&other.coop?desks:[d]).forEach(x=>{x.on=on;paint(x)});run()});
 d.modes.forEach((b,k)=>b.addEventListener('click',()=>{touched=true;d.coop=k===0;if(d.coop&&other.coop){d.on=other.on;d.at=other.at;d.page=other.page}desks.forEach(paint);run()}));
 d.arrows.forEach((b,k)=>b.addEventListener('click',()=>{touched=true;turn(n,k)}));
 /* a swipe anywhere on the strips, except on a fader, turns the page too */
 let from=null;d.view.addEventListener('pointerdown',e=>{from=e.target.closest('.fd')?null:e.clientX});
 d.view.addEventListener('pointerup',e=>{if(from!==null&&Math.abs(e.clientX-from)>40){touched=true;turn(n,e.clientX<from?1:0)}from=null});
 d.fd.forEach((f,i)=>{
  const move=e=>{const r=f.getBoundingClientRect();set(n,i,(r.bottom-e.clientY)/r.height*100)};
  f.addEventListener('pointerdown',e=>{touched=true;f.setPointerCapture(e.pointerId);move(e)});
  f.addEventListener('pointermove',e=>{if(f.hasPointerCapture(e.pointerId))move(e)});
  f.addEventListener('keydown',e=>{const s={ArrowUp:2,ArrowRight:2,ArrowDown:-2,ArrowLeft:-2,PageUp:10,PageDown:-10}[e.key],v=e.key==='Home'?0:e.key==='End'?100:s&&level[i]+s;
   if(v===undefined)return;e.preventDefault();touched=true;set(n,i,v)})})});
/* until somebody touches it, the two take turns moving a fader */
const acts=[[0,1,88],[1,3,76],[0,-1,1],[0,5,80],[1,6,70],[1,-1,0],[0,0,66],[1,2,56],[0,-1,1],[1,4,52],[0,7,62],[1,-1,0]];
let act=0,since=0,start=0,frame=0;
const step=now=>{const dt=Math.min(100,now-last)/1000;last=now;
 desks.forEach(d=>{if(d.on)d.at+=dt/BAR;const beat=(d.at%1)*4;
  d.pos.textContent=String(Math.floor(d.at)).padStart(3,'0')+'.'+(1+Math.floor(beat));
  d.fd.forEach((f,i)=>{const hit=[1-beat%1,((beat+1)%2)<1?1-beat%1:.1,.55+.35*Math.sin(d.at*9),.6+.3*Math.sin(d.at*5+2)][i];f.style.setProperty('--m',d.on?Math.max(0,hit*level[i]/112).toFixed(3):0)})});
 if(!touched&&!calm.matches){since+=dt;const [who,i,to]=acts[act%acts.length];
  if(since>1.6&&i<0){turn(who,to);act++;since=0}
  else if(since>1.6){if(!start)start=level[i]+.001;const k=Math.min(1,(since-1.6)/1.1),e=k*k*(3-2*k);set(who,i,start+(to-start)*e);if(k===1){act++;since=0;start=0}}}
 frame=seen&&(desks.some(d=>d.on)||(!touched&&!calm.matches))?requestAnimationFrame(step):0};
const run=()=>{if(!frame){last=performance.now();frame=requestAnimationFrame(step)}};
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)run()}).observe(box);
desks.forEach(paint);level.forEach((_,i)=>show(i));
})();
/* a link to something inside a closed block opens it */
const reveal=()=>{const d=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}};
addEventListener('hashchange',reveal);reveal();
/* the language links keep the place on the page */
document.querySelectorAll('.langs a').forEach(a=>a.addEventListener('click',()=>{
 const s=[...document.querySelectorAll('section[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight*.5).pop();if(s)a.href=a.href.split('#')[0]+'#'+s.id}));
