/* Abhishek's nav behaviour (his components/layout/navigation-bar.jsx: initNavMenus, initNavScrolled, initNavMore, initLangSwitch), ported
   to plain script for the Toppers page (user 2026-12-01, "use the same nav component as in the course page"). His markup comes from his
   course page with its All courses and Study materials panels already filled (toppers.html; .tools/toppers-abhi-nav/swap_nav.py); the
   Toppers panel, kept as one of his dropdowns ("Keep the dropdown"), is filled by js/toppers-page.js. window.abhiNav.close() shuts the
   panels; window.abhiNav.setDrawer(open) opens or shuts the phone drawer.
   2026-12-04: brought up to his updated nav (staging 57393d5; .tools/toppers-abhi-nav/swap_nav_1204.py): More takes Contact us first, the
   bar turns white while a panel is open (data-mega on #nav), and the phone drawer's menus (his DrawerMenu: All courses, Study materials
   and, here, Toppers) open one at a time and shut with the drawer. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.2, .7, .2, 1)';
  const MORE_GAP = 40, MORE_ORDER = ['contact', 'faq', 'batches', 'toppers'];
  const drawer = $('#drawer'), burger = $('#burger'), scrim = $('#megaScrim');
  const megas = [];

  const rise = (els, dy, step) => {
    if (reduce) return;
    els.forEach((el, i) => el.animate([{ opacity: 0, translate: `0 ${dy}px` }, { opacity: 1, translate: '0 0' }],
      { duration: 400, delay: i * step + 40, easing: EASE, fill: 'backwards' }));
  };

  const setDrawer = open => {
    if (!drawer || !burger) return;
    const was = !drawer.hidden;
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', open);
    if (!open) $$('[data-dm-btn]', drawer).forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (open && !was) {
      if (!reduce) drawer.animate([{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: EASE });
      rise([...drawer.children], 6, 25);
    }
  };

  // one dropdown: opens on hover (mouse), click (touch, keyboard) or ArrowDown; a mouse click on a dropdown with a page goes to that page
  const navMega = (wrap, btn, href) => {
    if (!wrap || !btn) return null;
    const isOpen = () => wrap.hasAttribute('data-open');
    const api = { isOpen, set: null };
    const set = open => {
      if (open) megas.forEach(m => m !== api && m.set(false));
      const was = isOpen();
      wrap.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', open);
      if (scrim) scrim.toggleAttribute('data-open', megas.some(m => m.isOpen()));
      const bar = $('#nav'); if (bar) bar.toggleAttribute('data-mega', megas.some(m => m.isOpen()));
      if (open && !was) rise($$('[data-mega-col]', wrap), 8, 35);
    };
    api.set = set;
    let t;
    btn.addEventListener('click', e => {
      if (href && e.detail > 0 && matchMedia('(hover: hover)').matches) { location.assign(href); return; }
      set(!isOpen());
    });
    wrap.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); set(true); } });
    wrap.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') t = setTimeout(() => set(false), 160); });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) set(false); });
    wrap.addEventListener('focusout', e => { if (!wrap.contains(e.relatedTarget)) set(false); });
    btn.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault(); set(true);
      const a = $('[data-mega-col] a', wrap); if (a) a.focus();
    });
    wrap.addEventListener('click', e => { if (e.target.closest('[data-mega-close]')) set(false); });
    megas.push(api);
    return api;
  };

  // ---------- initNavMenus
  if (drawer && burger) {
    burger.addEventListener('click', () => setDrawer(drawer.hidden));
    // (his drawer menus: one open at a time; a tap on an open one shuts it)
    const subs = $$('[data-dm-btn]', drawer);
    subs.forEach(b => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      subs.forEach(o => o.setAttribute('aria-expanded', String(o === b && open)));
      if (open) rise($$('section, a', $('#' + b.getAttribute('aria-controls'))), 6, 18);
    }));
    // (links in the drawer shut it; the Toppers menu's links are filled later, so this listens on the drawer)
    drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
  }
  navMega($('#explore'), $('#exploreBtn'), 'course-finder.html');
  navMega($('#toppersNav'), $('#toppersBtn'));
  navMega($('#studyNav'), $('#studyBtn'));
  addEventListener('keydown', e => { if (e.key === 'Escape') { megas.forEach(m => m.set(false)); setDrawer(false); } });

  // ---------- initNavScrolled: the bar's panel shows once the page has scrolled (data-top while at the very top)
  const nav = $('#nav');
  if (nav) {
    let tick = false;
    const update = () => { tick = false; nav.toggleAttribute('data-top', scrollY <= 2); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // ---------- initNavMore: links that don't fit move into More, the last ones first
  (() => {
    const wrap = $('#navMore'), btn = $('#moreBtn'), menu = $('#moreMenu'), links = $('#navLinks'), end = $('#navEnd');
    if (!wrap || !btn || !menu || !links || !end) return;
    const barLink = k => links.querySelector(`:scope > a[data-more="${k}"]`);
    const twin = k => menu.querySelector(`[data-more="${k}"]`);
    const isOpen = () => wrap.hasAttribute('data-open');
    const setOpen = open => {
      wrap.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', open);
      if (open) megas.forEach(m => m.set(false));
    };
    const free = () => {
      const kids = [...links.children].filter(e => !e.hidden && e.getClientRects().length && getComputedStyle(e).display !== 'none');
      const right = Math.max(...kids.map(e => e.getBoundingClientRect().right));
      return end.getBoundingClientRect().left - right;
    };
    const fit = () => {
      MORE_ORDER.forEach(k => { const b = barLink(k); if (b) b.removeAttribute('data-over'); const t = twin(k); if (t) t.hidden = true; });
      wrap.hidden = true;
      if (getComputedStyle(links).display !== 'none') {
        for (const k of MORE_ORDER) {
          if (free() >= MORE_GAP) break;
          const b = barLink(k); if (!b) continue;   // (Toppers is a dropdown here, not a link: it stays in the bar)
          b.setAttribute('data-over', '');
          const t = twin(k); if (t) t.hidden = false;
          wrap.hidden = false;
        }
      }
      if (wrap.hidden && isOpen()) setOpen(false);
    };
    let frame = 0;
    const refit = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };
    btn.addEventListener('click', e => { e.stopPropagation(); setOpen(!isOpen()); });
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', e => { if (isOpen() && !wrap.contains(e.target)) setOpen(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); } });
    wrap.addEventListener('focusout', e => { if (isOpen() && !wrap.contains(e.relatedTarget)) setOpen(false); });
    ['#exploreBtn', '#toppersBtn', '#studyBtn'].forEach(s => { const b = $(s); if (b) b.addEventListener('click', () => setOpen(false)); });
    addEventListener('resize', refit);
    if (document.fonts) document.fonts.ready.then(refit);
    fit();
  })();

  // ---------- initLangSwitch (his bar has none on the course page today; kept for when it comes back)
  $$('[data-lang-sw]').forEach(w => $$('button[data-lang]', w).forEach(b => b.addEventListener('click', () => {
    w.dataset.cur = b.dataset.lang;
    $$('button[data-lang]', w).forEach(x => x.setAttribute('aria-pressed', x === b));
  })));

  window.abhiNav = { close: () => megas.forEach(m => m.set(false)), setDrawer };
})();
