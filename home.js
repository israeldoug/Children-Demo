(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('nav');
  const btn = document.querySelector('.menu-btn');

  // Mobile menu
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  });

  // Nav highlight follows scroll
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

  // Reveal on scroll (CSS already shows everything for no-JS and reduced motion)
  const ro = new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

  // Counters: real number lives in the HTML; JS only animates it
  if (!rm) document.querySelectorAll('.count').forEach(el => {
    const target = +el.dataset.target;
    el.textContent = '0';
    const io = new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min((now - t0) / 1200, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .6 });
    io.observe(el);
  });

  // Gallery buttons
  const g = document.getElementById('gallery');
  document.querySelectorAll('[data-scroll]').forEach(b => b.addEventListener('click', () => {
    g.scrollBy({ left: g.clientWidth * .8 * b.dataset.scroll, behavior: rm ? 'auto' : 'smooth' });
  }));

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
