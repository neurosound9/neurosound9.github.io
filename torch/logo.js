/* The burning torch, drawn and moving as in the program (drawTorch in Look.cpp) */
(()=>{
const svg=document.getElementById('torchLogo');if(!svg)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const fs=svg.querySelector('.fs'),fb=svg.querySelector('.fb'),still=[fs,fb].map(p=>p.getAttribute('d'));
const sparks=[[5,0,'#f0603a'],[19.5,.45,'#ffb03b'],[12.5,.7,'#f0603a']].map(([x,shift,c])=>{const p=svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg','path'));p.setAttribute('fill',c);return{p,x,shift}});
const path=a=>'M'+a.map(([x,y])=>x+' '+y.toFixed(2)).join('L')+'Z';
const draw=t=>{
 const turn=(n,s)=>Math.sin(2*Math.PI*(n*t/2.4+s)),tip=(n,s,h)=>h*(.62*turn(n,s)+.38*turn(n+1,s*2.7));
 const a=tip(2,0,1.7),b=tip(3,.33,1.3),c=tip(2,.61,1.5),seam=Math.max(6,6+tip(1,.1,1.4));
 fs.setAttribute('d',path([[9,-a],[16,7-a],[16,11],[13.5,13.5],[10,13.5],[7.5,16],[7.5,20],[10,22.5],[13,22.5],[seam,27],[6,27],[2,23],[2,14],[9,7]]));
 fb.setAttribute('d',path([[15.5,6.5-b],[18.5,9.5-b],[18.5,11.5],[20,10],[20,8-c],[23,11-c],[23,23],[17,29],[8,29],[6,27],[seam,27],[13,22.5],[14,22.5],[16.5,20],[16.5,16],[14,13.5],[13.5,13.5],[15.5,11.5]]));
 sparks.forEach(({p,x,shift})=>{const life=(t/2.4+shift)%1,y=7-life*13,s=.9*(1-life)*Math.min(1,life*6);
  p.setAttribute('d','M'+x+' '+(y-s).toFixed(2)+'l'+s.toFixed(2)+' '+s.toFixed(2)+' '+(-s).toFixed(2)+' '+s.toFixed(2)+' '+(-s).toFixed(2)+' '+(-s).toFixed(2)+'Z')})};
let seconds=0,last=0,frame=0,seen=false;
const step=now=>{frame=requestAnimationFrame(step);if(now-last<30)return;seconds+=Math.min(100,now-last)/1000;last=now;draw(seconds)};
/* burns only while it is on the screen, and stands still for those who asked for less motion */
const update=()=>{cancelAnimationFrame(frame);frame=0;
 if(calm.matches){fs.setAttribute('d',still[0]);fb.setAttribute('d',still[1]);sparks.forEach(s=>s.p.setAttribute('d',''));return}
 if(seen){last=performance.now();frame=requestAnimationFrame(step)}};
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;update()}).observe(svg);
calm.addEventListener('change',update);
})();
