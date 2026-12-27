{
const $=(id)=>document.getElementById(id);
const esc=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* bilingual text: both languages are rendered, CSS shows one, so switching never re-renders or moves the page */
const L=(p)=>`<span class="en">${esc(p[0])}</span><span class="de">${esc(p[1])}</span>`;
const PH=(en,de)=>`<p class="ph">${L([en,de])}</p>`;
const L2=(en,de)=>L([en,de]);

/* meta per language and per section */
const META={
 en:{home:["Vlad Rybalkin: Audio Engineer, Studio Technology, Plugin Developer","Vlad Rybalkin, audio engineer, independent audio plugin developer and studio technology specialist in Germany: recording, mixing, mastering, studio design and 20 original DAW plugins."],
  engineering:["Audio Engineering: recording, mixing, mastering | Vlad Rybalkin","Recording, editing, mixing, mastering and live sound: more than ten years of professional audio engineering experience."],
  torch:["TORCH: multi-user DAW | Vlad Rybalkin","TORCH is a multi-user digital audio workstation: record, edit and mix together in one live project."],
  plugins:["Audio Plugin Development: 20 DAW plugins | Vlad Rybalkin","Neuro Audio: 20 original audio plugins for mixing, mastering and sound design, developed independently with JUCE."],
  work:["Selected Work and Credits | Vlad Rybalkin","Selected recording, mixing and mastering credits and studio projects."],
  about:["About and Qualifications | Vlad Rybalkin","Audio engineer and independent audio software developer. HOFA-College Audio Engineer Certificate."],
  contact:["Contact | Vlad Rybalkin","Contact Vlad Rybalkin about studio positions, recording, mixing, mastering, plugin collaborations and technical consulting."]},
 de:{home:["Vlad Rybalkin: Tontechniker, Studiotechnik, Plugin-Entwickler","Vlad Rybalkin, Tontechniker, unabhängiger Audio-Plugin-Entwickler und Studiotechnik-Spezialist in Deutschland: Aufnahme, Mischung, Mastering, Studiodesign und 19 eigene DAW-Plugins."],
  engineering:["Audio Engineering: Aufnahme, Mischung, Mastering | Vlad Rybalkin","Aufnahme, Editing, Mischung, Mastering und Live-Ton: über zehn Jahre Erfahrung in professioneller Tontechnik."],
  torch:["TORCH: Mehrbenutzer-DAW | Vlad Rybalkin","TORCH ist eine Mehrbenutzer-DAW: gemeinsam aufnehmen, schneiden und mischen in einem Live-Projekt."],
  plugins:["Audio-Plugin-Entwicklung: 20 DAW-Plugins | Vlad Rybalkin","Neuro Audio: 20 eigene Audio-Plugins für Mischung, Mastering und Sounddesign, unabhängig mit JUCE entwickelt."],
  work:["Ausgewählte Projekte und Credits | Vlad Rybalkin","Ausgewählte Aufnahme-, Mischungs- und Mastering-Credits sowie Studioprojekte."],
  about:["Über mich und Qualifikationen | Vlad Rybalkin","Tontechniker und unabhängiger Audio-Softwareentwickler. HOFA-College Zertifikat Audio Engineer."],
  contact:["Kontakt | Vlad Rybalkin","Kontakt zu Vlad Rybalkin für Stellen im Tonstudio, Aufnahme, Mischung, Mastering, Plugin-Kooperationen und technische Beratung."]}};
let lang='en',sec='home';
const metaDesc=document.querySelector('meta[name=description]');
const applyMeta=()=>{const m=META[lang][sec]||META[lang].home;document.title=m[0];metaDesc.content=m[1];const o=document.querySelector('meta[property="og:title"]');if(o)o.content=m[0]};
const setLang=(l)=>{lang=l;document.documentElement.classList.toggle('de',l==='de');document.documentElement.lang=l;
 document.querySelectorAll('[data-torch]').forEach(e=>e.href='../torch/'+(l==='de'?'de/':''));
 $('b-en').setAttribute('aria-pressed',l!=='de');$('b-de').setAttribute('aria-pressed',l==='de');
 try{localStorage.setItem('lang',l)}catch(e){}applyMeta();};
$('b-en').onclick=()=>setLang('en');$('b-de').onclick=()=>setLang('de');

/* links from one config */
const S=SITE.links;

$('mailLink').href='mailto:'+SITE.email;$('mailLink').textContent=SITE.email;

/* audio engineering: timeline, services */
$('svc').innerHTML=SERVICES.map(s=>`<article class="card"><h4>${L(s.t)}</h4><ul>${s.i.map(x=>`<li>${L(x)}</li>`).join('')}</ul></article>`).join('');

/* plugins */
const SHOWN=['NeuroTriarch','NeuroMod','NeuroTrig']; /* full data for all 20 stays in content.js; only these are shown, the rest live on the plugin site */
const LIST=PLUGINS.filter(p=>SHOWN.includes(p.id));
const P=Object.fromEntries(LIST.map(p=>[p.id,p]));
const feat=P.NeuroTriarch;
$('feat').innerHTML=`<div><span class="tagc">${L2('Featured project','Hervorgehobenes Projekt')}</span><h3 style="margin:0 0 8px;font-size:26px">NeuroTriarch</h3><p style="margin:0 0 12px">${L(feat.tag)}</p><p style="color:var(--mut);font-size:15px">${L(feat.d)}</p>
<p><button class="btn" data-p="NeuroTriarch">${L2('View details','Details ansehen')}</button></p></div>
<button class="pc" data-p="NeuroTriarch" aria-label="NeuroTriarch"><img src="img/NeuroTriarch.webp" width="${feat.w}" height="${feat.h}" alt="NeuroTriarch interface" loading="lazy"></button>`;

const dlg=$('dlg');let cur=null;
const order=()=>LIST;
const fill=(id)=>{const p=P[id];if(!p)return false;cur=id;$('dt').textContent=p.id;
 $('db').innerHTML=`<img src="img/${p.id}.webp" width="${p.w}" height="${p.h}" alt="${p.id} interface"><p style="margin:14px 0 4px"><span class="tagc">${L(GROUPS[p.g])}</span></p><p style="margin:0 0 6px;font-size:18px">${L(p.tag)}</p><p style="color:var(--mut)">${L(p.d)}</p>
 <h5 style="margin:16px 0 4px;color:var(--ac)">${L2('Key features','Hauptfunktionen')}</h5><ul style="color:var(--mut);padding-left:20px">${p.f.map(x=>`<li>${L(x)}</li>`).join('')}</ul>
 <div class="dl"><div><b>${L2('Status','Status')}</b>${L2('Early release','Frühe Version')}</div><div><b>${L2('Format','Format')}</b>VST3, Windows 64-bit · ${L2('AAX planned','AAX geplant')}</div><div><b>${L2('Distribution','Verbreitung')}</b>${L2('GitHub releases, source not published','GitHub-Releases, Quellcode nicht veröffentlicht')}</div></div>
 <div class="dl"><div class="ph"><b>${L2('Audio demo','Audiodemo')}</b>${L2('not yet added','noch nicht ergänzt')}</div><div class="ph"><b>${L2('Video demo','Videodemo')}</b>${L2('not yet added','noch nicht ergänzt')}</div></div>
 <p style="margin-top:16px"><a class="btn" href="https://github.com/neurosound9/${p.id}" target="_blank" rel="noopener">GitHub: ${p.id}</a></p>`;return true};
const open=(id)=>{if(!fill(id))return;if(!dlg.open)dlg.showModal();if(location.hash!=='#plugin-'+id)history.replaceState(null,'','#plugin-'+id);dlg.querySelector('.db').scrollTop=0;dlg.scrollTop=0};
const step=(d)=>{const o=order(),i=o.findIndex(p=>p.id===cur);open(o[(i+d+o.length)%o.length].id)};
document.addEventListener('click',(e)=>{const b=e.target.closest('[data-p]');if(b)open(b.dataset.p)});
$('dp').onclick=()=>step(-1);$('dn').onclick=()=>step(1);$('dx').onclick=()=>dlg.close();
dlg.addEventListener('close',()=>{if(location.hash.startsWith('#plugin-'))history.replaceState(null,'','#plugins')});
dlg.addEventListener('click',(e)=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',(e)=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
const route=()=>{const h=location.hash;if(h.startsWith('#plugin-')){const id=h.slice(8);if(P[id])open(id)}else if(dlg.open)dlg.close()};
addEventListener('hashchange',route);

/* studio gear and photos */

/* certificates */
$('certs').innerHTML=CERTS.map(c=>`<figure><a href="certs/hofa-${c.f}.webp" target="_blank" rel="noopener"><img src="certs/hofa-${c.f}.webp" width="744" height="1053" alt="HOFA-College certificate: ${esc(c.t[0])}" loading="lazy"></a><figcaption><b>${L(c.t)}</b><br>HOFA-College, ${esc(c.date)}</figcaption></figure>`).join('');
$('cbig').innerHTML=CERTS.map(c=>`<figure><a href="certs/hofa-${c.f}.webp" target="_blank" rel="noopener"><img src="certs/hofa-${c.f}.webp" alt="HOFA-College certificate: ${esc(c.t[0])}" loading="lazy"></a><figcaption><b>${L(c.t)}</b></figcaption></figure>`).join('');
$('certMore').onclick=()=>$('cdlg').showModal();$('cclose').onclick=()=>$('cdlg').close();
$('cdlg').addEventListener('click',e=>{if(e.target===$('cdlg'))$('cdlg').close()});

/* selected work */
/* nav highlight and per-section titles */
const links=[...document.querySelectorAll('#nav a')];
const io=new IntersectionObserver((es)=>{es.forEach(en=>{if(en.isIntersecting){sec=en.target.id==='directions'?'home':en.target.id;links.forEach(a=>a.classList.toggle('on',a.dataset.s===sec));applyMeta()}})},{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('header.hero,main>section').forEach(s=>io.observe(s));

let init='en';try{init=localStorage.getItem('lang')==='de'?'de':'en'}catch(e){}
setLang(init);route();

/* playlist card with track list; clicking a track (or "Play here") loads the embedded player */
(function(){const u=S.playlist2;if(!u)return;const lid=(/list=([^&]+)/.exec(u)||[])[1];const T=typeof TRACKS!=='undefined'?TRACKS:[];
const vw=(n)=>`<span class="en">${n.toLocaleString('en-US')} views</span><span class="de">${n.toLocaleString('de-DE')} Aufrufe</span>`;
const tot=T.reduce((a,x)=>a+(x.views||0),0);
$('playlists').innerHTML=`<article class="card"><div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between"><div><h4 style="margin:0 0 4px">Selected works</h4><p class="note" style="margin:0">${L(['YouTube Music playlist','YouTube-Music-Playlist'])}${tot?` · ${T.length} tracks · ${vw(tot)}`:''}</p></div><div style="display:flex;gap:10px;flex-wrap:wrap">${SITE.embedPlayer?`<button class="btn" type="button" id="plPlay"><span class="en">Play here</span><span class="de">Hier abspielen</span></button>`:''}<a class="btn" href="${esc(u)}" target="_blank" rel="noopener"><span class="en">Open in YouTube Music</span><span class="de">In YouTube Music öffnen</span></a></div></div><div class="plp"></div>`+
(T.length?`<details class="trkd"><summary><span class="en">Track list (${T.length})</span><span class="de">Titelliste (${T.length})</span></summary><ol class="trk">${T.map((x,i)=>`<li><button type="button" data-k="${i}" title="Play"><span class="tn">${i+1}</span><span class="tt"><b>${esc(x.a)}</b> · ${L(x.t)}${x.al?` <small>(${esc(x.al)})</small>`:''}${x.live?' <small>· Rakurs Records Live</small>':''}</span><span class="tv">${x.views?vw(x.views):''}</span><span class="tl">${x.len}</span></button></li>`).join('')}</ol><p class="note" style="margin:10px 0 0">${L(['Views on YouTube as of '+TRACKS_DATE+'. Click a track to play it.','Aufrufe auf YouTube, Stand '+TRACKS_DATE+'. Zum Abspielen auf einen Titel klicken.'])}</p></details>`:'')+`</article>`;
const plp=document.querySelector('#playlists .plp');
const play=(k)=>{const x=T[k];const f=document.createElement('iframe');
f.src='https://www.youtube-nocookie.com/embed/'+(x&&x.id?x.id+'?list='+lid+'&autoplay=1':'videoseries?list='+lid);f.title='Selected works';
f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
f.style.cssText='width:100%;aspect-ratio:16/9;max-height:460px;border:1px solid var(--line);border-radius:12px;background:#0b0d10;margin-top:14px';
const n=document.createElement('p');n.className='note';n.style.margin='8px 0 0';n.innerHTML='<span class="en">If the player stays empty, use “Open in YouTube Music”.</span><span class="de">Bleibt der Player leer, bitte „In YouTube Music öffnen“ nutzen.</span>';
plp.replaceChildren(f,n);document.querySelectorAll('#playlists .trk button').forEach(b=>b.classList.toggle('on',+b.dataset.k===k));
if(x)f.scrollIntoView({behavior:'smooth',block:'nearest'});};
const pb=$('plPlay');if(pb)pb.onclick=()=>{play(0);pb.hidden=true;};
document.querySelectorAll('#playlists .trk button').forEach(b=>b.onclick=()=>{if(!SITE.embedPlayer){const x=T[+b.dataset.k];window.open('https://music.youtube.com/watch?v='+x.id+'&list='+lid,'_blank','noopener');return;}play(+b.dataset.k);if(pb)pb.hidden=true;});})();
}
