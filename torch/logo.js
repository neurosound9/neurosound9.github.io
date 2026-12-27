/* The burning torch, moving the same way as in the program (drawTorch in Look.cpp) */
(()=>{
const svg=document.getElementById('torchLogo');if(!svg)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v)=>Math.min(1,Math.max(0,v)),{sin,hypot,atan2,PI,floor}=Math;
const all=[...svg.querySelectorAll('path')].slice(0,3).map(el=>({el,rgb:el.getAttribute('fill').match(/\w\w/g).map(h=>parseInt(h,16)),still:el.getAttribute('d')}));
const flames=all.slice(0,2),ring=all[2],glowEl=svg.querySelector('.gl'),box=svg.querySelector('g');
const sparks=[0,1,2,3].map(()=>box.appendChild(document.createElementNS('http://www.w3.org/2000/svg','circle')));
/* commands of the flames: M, C, A and Z, all absolute */
flames.forEach(f=>f.cmd=[...f.still.matchAll(/([MCAZ])([^MCAZ]*)/g)].map(m=>[m[1],(m[2].match(/-?[\d.]+/g)||[]).map(Number)]));
const moved=(x,y,t,k)=>{
 const dx=x-257,dy=y-238,away=hypot(dx,dy),free=k*clamp((away-72)/90),up=clamp((330-y)/320),a=atan2(dy,dx);
 const lick=sin(a*3-t*5.1)*.6+sin(a*5+t*7.7)*.4,rise=sin(x*.021+t*6.3)*.6+sin(x*.043-t*9.1)*.4,lean=sin(y*.017+t*4.3)*.7+sin(y*.031+t*7.1)*.3,r=Math.max(1,away);
 return (x+free*(lean*26*up+lick*11*dx/r)).toFixed(1)+' '+(y+free*(rise*30*up*up+lick*9*dy/r)).toFixed(1)};
const draw=(t,k)=>{
 const glow=k*(.3+.12*(sin(t*8.3)+sin(t*13.7))),b=1/(1+.22*glow);
 glowEl.setAttribute('opacity',glow.toFixed(3));
 all.forEach(p=>p.el.setAttribute('fill','rgb('+p.rgb.map(c=>Math.round(255-b*(255-c)))+')'));
 flames.forEach(f=>f.el.setAttribute('d',f.cmd.map(([c,n])=>{
  if(c==='A')return'A'+n.slice(0,5).join(' ')+' '+moved(n[5],n[6],t,k);
  let o=c;for(let i=0;i<n.length;i+=2)o+=(i?' ':'')+moved(n[i],n[i+1],t,k);return o}).join('')));
 ring.el.setAttribute('transform','rotate('+((t*2.4%(2*PI))*k*180/PI).toFixed(2)+' 257 238)');
 sparks.forEach((s,i)=>{const n=t*.55+i*.27,life=n%1,turn=floor(n)*2.4+i;
  s.setAttribute('cx',(257+95*sin(turn)+24*sin(life*9+i)).toFixed(1));s.setAttribute('cy',(130-140*life).toFixed(1));
  s.setAttribute('r',(7.5*(1-life)).toFixed(2));s.setAttribute('opacity',((1-life)*k).toFixed(3))})};
let seconds=0,last=0,frame=0,seen=false;
const step=(now)=>{frame=requestAnimationFrame(step);if(now-last<30)return;seconds+=Math.min(100,now-last)/1000;last=now;draw(seconds,1)};
/* burns only while it is on the screen, and stands still for those who asked for less motion */
const update=()=>{cancelAnimationFrame(frame);frame=0;
 if(calm.matches){all.forEach(p=>p.el.setAttribute('d',p.still));ring.el.removeAttribute('transform');glowEl.setAttribute('opacity',0);sparks.forEach(s=>s.setAttribute('opacity',0));return}
 if(seen){last=performance.now();frame=requestAnimationFrame(step)}};
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;update()}).observe(svg);
calm.addEventListener('change',update);
})();
