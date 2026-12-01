/* The topper videos under "A decade of AIR 1s" (user 2026-12-01, "take the videos from the home page"): Abhishek's VideoStories rail
   (his components/ui/rail.js: the chevrons scroll one card and hide at the row's ends; the dots follow the card nearest the start, a tap
   on a dot brings its card in) and his Player as a plain <dialog> (a chosen video plays in it from youtube-nocookie; closing it empties
   it, which stops the video; a click on the dim ground around it closes it). Markup: .tools/toppers-abhi-nav/add_videos.py */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sec = $('#videos'); if (!sec) return;
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

  // ---------- his reveal on scroll (.rv gets .in when it comes into view; at once under reduced motion), which this page doesn't run
  // otherwise
  const rv = $$('.rv', sec);
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  // ---------- the rail
  const track = $('#vidRail'), prev = $('.cbtn--prev', sec), next = $('.cbtn--next', sec);
  if (track) {
    const cardStep = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
    const sync = () => { const max = track.scrollWidth - track.clientWidth;
      if (prev) prev.style.visibility = track.scrollLeft <= 2 ? 'hidden' : '';
      if (next) next.style.visibility = track.scrollLeft >= max - 2 ? 'hidden' : ''; };
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -cardStep(), behavior: smooth() }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: cardStep(), behavior: smooth() }));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && next) next.click(); if (e.key === 'ArrowLeft' && prev) prev.click(); });
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync, { passive: true }); sync(); setTimeout(sync, 600);
    const dots = $$('.rail__dots > button', sec), cards = [...track.children];
    if (dots.length) {
      const left = c => c.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
      const pad = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
      let cur = -1, tick = 0;
      const mark = () => { tick = 0; const x = track.scrollLeft + pad(); let k = 0;
        cards.forEach((c, i) => { if (Math.abs(left(c) - x) < Math.abs(left(cards[k]) - x)) k = i; });
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) k = cards.length - 1;
        if (k === cur) return; cur = k;
        dots.forEach((d, i) => { if (i === k) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }); };
      track.addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(mark); }, { passive: true });
      dots.forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: left(cards[i]) - pad(), behavior: smooth() })));
      addEventListener('resize', mark, { passive: true }); mark();
    }
  }

  // ---------- the player
  const dlg = $('#vidDlg'), tpl = $('#vidTpl');
  if (!dlg || !tpl || !track || typeof dlg.showModal !== 'function') return;
  const empty = () => dlg.querySelectorAll(':scope > :not(template)').forEach(n => n.parentNode.removeChild(n));
  track.addEventListener('click', e => {
    const b = e.target.closest('button[data-v-id]'); if (!b) return;
    const v = b.dataset;
    empty();
    dlg.appendChild(tpl.content.cloneNode(true));
    $('[data-v-air]', dlg).textContent = `AIR ${v.vRank}`;
    $('[data-v-who]', dlg).textContent = v.vName;
    $('[data-v-what]', dlg).textContent = v.vTitle;
    const f = $('iframe', dlg), title = `${v.vName}, AIR ${v.vRank}: ${v.vTitle}`;
    f.title = title; dlg.setAttribute('aria-label', title);
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.vId)}?autoplay=1&rel=0`;
    dlg.showModal();
  });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-v-close]')) dlg.close(); });
  dlg.addEventListener('close', () => { empty(); dlg.setAttribute('aria-label', 'Video'); });
})();
