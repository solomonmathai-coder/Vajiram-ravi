/* The enrol card beside the page (user 2026-12-01, after Udemy's course page, "with a sticky card"): from 1280px wide the card stands in
   a rail at the right of the page that runs from the hero's top line to the bottom of the free session form in Talk to a counsellor; the card sticks inside it
   under the section tabs and leaves with the end of the page (css/cd-sticky.css). This keeps the rail's top and height in step with
   the page as it lays out (fonts, images, opened accordions). Below 1280px the rail is plain page flow. */
(() => {
  const main = document.querySelector('main.cd'), rail = document.getElementById('cdSkRail');
  const grid = document.querySelector('#top-hero .cd-hx__grid'), end = document.getElementById('cdForm') || document.getElementById('counsel') || (main && [...main.querySelectorAll(':scope > section')].pop());   // (to the end of Talk to a counsellor: user 2026-12-01 "the card can stop at here"; then its bottom level with the free session form's, user 2026-12-01 "the card should stop at the point where it align with the Book your free session today! card"; Contact us runs full width under it)
  if (!main || !rail || !grid || !end) return;
  const wide = matchMedia('(min-width: 1280px)');
  let raf = 0;
  // an element's top within <main>, as laid out: #counsel clips its overflow, and a scroll-into-view (or a focused field) can scroll it
  // inside, which lifts the form on screen; that inner scroll is added back so the rail keeps to the form's own place
  const yIn = el => {
    let y = el.getBoundingClientRect().top - main.getBoundingClientRect().top;
    for (let e = el.parentElement; e && e !== main; e = e.parentElement) y += e.scrollTop;
    return y;
  };
  const place = () => {
    raf = 0;
    if (!wide.matches) { rail.style.top = ''; rail.style.height = ''; return; }
    const t = yIn(grid), b = yIn(end) + end.getBoundingClientRect().height;
    rail.style.top = `${Math.round(t)}px`; rail.style.height = `${Math.max(0, Math.round(b - t))}px`;
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(place); };
  if ('ResizeObserver' in window) new ResizeObserver(ask).observe(main);
  addEventListener('resize', ask); addEventListener('load', ask);
  if (wide.addEventListener) wide.addEventListener('change', ask);
  if (document.fonts) document.fonts.ready.then(ask);
  place();
})();
