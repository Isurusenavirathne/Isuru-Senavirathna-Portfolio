(()=>{'use strict';
document.documentElement.classList.add('js');
const r=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Theme */
const tb=document.getElementById('themeBtn');
const syncThemeBtn=()=>{if(tb)tb.setAttribute('aria-label',r.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme')};
syncThemeBtn();
if(tb)tb.addEventListener('click',()=>{const cur=r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  const n=cur==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}syncThemeBtn()});
/* Mobile menu */
const mb=document.getElementById('menuBtn'),nav=document.getElementById('primaryNav');
if(mb&&nav){const close=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')};
  mb.addEventListener('click',()=>{const open=nav.classList.toggle('open');mb.setAttribute('aria-expanded',String(open));
    if(open){const f=nav.querySelector('a');if(f)f.focus()}});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();mb.focus()}});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.site-head'))close()})}
/* Year */
const y=document.getElementById('year');if(y)y.textContent=String(new Date().getFullYear());
/* Reveal */
const io=(!reduce&&'IntersectionObserver'in window)?new IntersectionObserver(es=>{es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px 8% 0px'}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
/* Scroll progress + back to top (single rAF handler) */
const prog=document.getElementById('progress'),toTop=document.getElementById('toTop');let tick=false;
const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;
  if(prog&&!reduce){const h=document.documentElement,max=h.scrollHeight-innerHeight;
    prog.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')'}
  if(toTop)toTop.classList.toggle('show',scrollY>600);
  document.querySelectorAll('.timeline li').forEach(li=>{
    li.classList.toggle('reached',li.getBoundingClientRect().top<innerHeight*.72)})})};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(toTop)toTop.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
/* Scrollspy */
const navLinks=[...document.querySelectorAll('#primaryNav a[href^="#"]')];
if(navLinks.length&&'IntersectionObserver'in window){const byId=new Map(navLinks.map(a=>[a.hash.slice(1),a]));
  const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;
    navLinks.forEach(a=>a.removeAttribute('aria-current'));const a=byId.get(e.target.id);
    if(a)a.setAttribute('aria-current','true')})},{rootMargin:'-35% 0px -58% 0px'});
  byId.forEach((a,id)=>{const el=document.getElementById(id);if(el)spy.observe(el)})}
/* Pause SVG packets for reduced motion */
if(reduce){const svg=document.querySelector('.topology');if(svg&&svg.pauseAnimations)svg.pauseAnimations()}
/* Contact form — honest static behaviour: composes a WhatsApp message; nothing is
   sent by this site itself and no delivery is claimed. */
const cf=document.getElementById('contactForm');
if(cf){const st=document.getElementById('formStatus');
  const build=()=>{const d=new FormData(cf);
    return 'Hello Isuru,\n\nName: '+String(d.get('name')||'').trim()+'\nEmail: '+
      String(d.get('email')||'').trim()+'\nSubject: '+String(d.get('subject')||'')+
      '\n\n'+String(d.get('message')||'').trim()};
  const valid=()=>{let ok=true,first=null;
    cf.querySelectorAll('[required]').forEach(f=>{const bad=!f.value.trim()||
      (f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.setAttribute('aria-invalid',bad?'true':'false');if(bad){ok=false;first=first||f}});
    if(!ok){st.textContent='Please complete the highlighted fields with a valid email.';first.focus()}return ok};
  cf.addEventListener('submit',e=>{e.preventDefault();if(!valid())return;
    st.textContent='Opening WhatsApp with your message — press send there to deliver it.';
    window.open('https://wa.me/94775775359?text='+encodeURIComponent(build()),'_blank','noopener')});
  const cp=document.getElementById('copyMsg');
  if(cp)cp.addEventListener('click',async()=>{if(!valid())return;
    try{await navigator.clipboard.writeText(build());st.textContent='Message copied — paste it anywhere to send.'}
    catch(e){st.textContent='Copy failed in this browser; use Send via WhatsApp instead.'}})}
})();
