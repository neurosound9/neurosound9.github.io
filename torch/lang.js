/* the language links keep the place on the page */
document.querySelectorAll('.langs a').forEach(a=>a.addEventListener('click',()=>{
 const s=[...document.querySelectorAll('section[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight*.5).pop();if(s)a.href=a.href.split('#')[0]+'#'+s.id}));
