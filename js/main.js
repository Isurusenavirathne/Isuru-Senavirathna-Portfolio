(() => {
  'use strict';
  const root = document.documentElement;
  const btn = document.getElementById('themeBtn');
  if (btn) btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = (!reduce && 'IntersectionObserver' in window) ? new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  const toTop = document.getElementById('toTop');
  if (toTop) {
    addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  }
})();
