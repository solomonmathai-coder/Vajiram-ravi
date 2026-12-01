/* The footer: Abhishek's (his repo's components/layout/Footer.jsx initFooterCurtain and lib/motion/page-motion.js), user 2026-11-27,
   "update the footer component in the toppers section with the latest footer from abhisheks repo"; its styles are css/abhi-footer.css.
   Wider than a phone it waits pinned behind the page (html.foot-curtain; --foot-off pins a footer taller than the window by its bottom
   edge) and is uncovered as the page scrolls off it: --foot-p runs 0 to 1, it settles from 92% to full size and a dark veil lifts (not
   under reduced motion). Its gold frame fades and settles in, and the logo and tagline rise in (.rv), once it is in view. */
(() => {
  const foot = document.getElementById('site-footer');
  if (!foot) return;
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window;

  const park = () => { root.style.setProperty('--foot-off', Math.min(0, innerHeight - foot.offsetHeight) + 'px'); root.classList.add('foot-curtain'); };
  park();
  addEventListener('resize', park); addEventListener('load', park);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(park);

  const items = foot.querySelectorAll('.rv');
  const show = () => items.forEach(e => e.classList.add('in'));
  if (still || !io) show();
  else { const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { show(); o.disconnect(); } }, { threshold: .05 }); o.observe(foot); }

  if (still) return;
  const page = foot.previousElementSibling && foot.previousElementSibling.tagName === 'MAIN' ? foot.previousElementSibling : document.querySelector('main');
  if (page) {
    let tick = 0, last = -1;
    const step = () => {
      tick = 0;
      const shown = innerHeight - page.getBoundingClientRect().bottom;
      const p = Math.round(Math.max(0, Math.min(1, shown / Math.min(innerHeight, foot.offsetHeight))) * 1000) / 1000;
      if (p === last) return;
      last = p;
      foot.style.setProperty('--foot-p', p);
      foot.toggleAttribute('data-zooming', p > 0 && p < 1);
    };
    addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(step); }, { passive: true });
    addEventListener('resize', step);
    step();
  }
  const frame = foot.querySelector('[data-foot-frame]');
  if (frame && io) {
    frame.classList.add('fb-anim');
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { frame.classList.add('is-in'); o.disconnect(); } }), { threshold: .15 });
    o.observe(foot);
  }
})();
