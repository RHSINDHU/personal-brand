// Scroll motion without a library: reveals, parallax, a pinned sideways gallery.
export function startMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const root = document.documentElement; root.classList.add('motion');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  const watch = () => document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
  const mo = new MutationObserver(watch); mo.observe(document.body, { childList: true, subtree: true }); watch();
  const seven = document.querySelector<HTMLElement>('.seven'), rail = seven?.querySelector('ul');
  let frame = 0, travel = 0;
  const size = () => {
    if (!seven || !rail) return;
    const pin = innerWidth > 1080 && innerHeight > 640; seven.classList.toggle('pin', pin);
    travel = pin ? rail.scrollWidth - rail.clientWidth : 0;
    seven.style.height = pin ? `${travel + innerHeight}px` : ''; if (!pin) rail.style.transform = ''; else rail.scrollLeft = 0;
  };
  const draw = () => {
    frame = 0;
    root.style.setProperty('--read', String(scrollY / Math.max(1, root.scrollHeight - innerHeight)));
    root.style.setProperty('--hero', String(Math.min(1, scrollY / innerHeight)));
    // Read every position first, then write, to avoid layout thrashing.
    const near = [...document.querySelectorAll<HTMLElement>('[data-par],[data-enter],[data-slide]')].map(el => [el, el.getBoundingClientRect()] as const).filter(([, r]) => r.bottom > -100 && r.top < innerHeight + 100);
    for (const [el, r] of near) {
      const mid = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      if (el.dataset.par) el.style.setProperty('--y', `${mid * -Number(el.dataset.par)}px`);
      if (el.dataset.slide) el.style.setProperty('--x', `${mid * Number(el.dataset.slide)}vw`);
      if ('enter' in el.dataset) el.style.setProperty('--e', String(Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.8)))));
    }
    if (travel && seven && rail) {
      const t = Math.min(1, Math.max(0, -seven.getBoundingClientRect().top / travel));
      rail.style.transform = `translateX(${-t * travel}px)`; dispatchEvent(new CustomEvent('look', { detail: Math.round(t * 6) }));
    }
  };
  const ask = () => { frame ||= requestAnimationFrame(draw); };
  const resize = () => { size(); ask(); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', resize); resize();
  return () => { io.disconnect(); mo.disconnect(); removeEventListener('scroll', ask); removeEventListener('resize', resize); root.classList.remove('motion'); };
}
