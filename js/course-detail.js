/* The course detail page (course-detail.html, branch kevin-course-detail-page, 2026-11-26): the counsellor form (the homepage's Talk
   to us), the phone dock with Join now, and the reveal on scroll (the toppers row's arrows are kept for a row with #cdRail, none now).
   The nav is js/site-nav.js, as on the homepage; the footer is Abhishek's, with his curtain and frame reveal (at the end of this file). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = () => (reduce.matches ? 'auto' : 'smooth');

  // ---------- the nav: a mouse click on All courses goes to the course finder (hovering opens its panel; touch and keys open it)
  const exploreBtn = $('#exploreBtn');
  if (exploreBtn) exploreBtn.addEventListener('click', e => {
    if (e.pointerType === 'mouse') { e.preventDefault(); e.stopImmediatePropagation(); location.href = 'course-finder.html'; }
  }, true);

  // ---------- reveal on scroll
  const rv = $$('.cd [data-rv], .cd .rv, .cd .hx__stats, #site-footer .rv');   // (.rv: the homepage components, as on his page, his footer too; .hx__stats: his hero's numbers)
  if ('IntersectionObserver' in window && !reduce.matches) {
    const show = el => { el.classList.add('in'); if (el.classList.contains('hx__stats')) { el.classList.remove('is-pre'); el.classList.add('is-in'); } };
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => { el.classList.add('in'); el.classList.remove('is-pre'); el.classList.add('is-in'); });

  // ---------- the toppers row: the arrows move it by two portraits, and grey out at its ends
  const rail = $('#cdRail'), rb = $$('.cd-rail__b');
  if (rail && rb.length) {
    const step = () => { const c = $('.cd-tp', rail); return c ? (c.offsetWidth + 18) * 2 : 360; };
    const ends = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      rb.forEach(b => { b.disabled = +b.dataset.dir < 0 ? rail.scrollLeft <= 2 : rail.scrollLeft >= max - 2; });
    };
    rb.forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.dir * step(), behavior: smooth() })));
    rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
  }

  // ---------- the counsellor form: the homepage's Talk to us (components/sections/TalkToUs.jsx, initTalkToUs), its checks, messages and
  // behaviour: the programme and time pickers in the site's dropdown (js/custom-select.js), the mobile number cleaned as it is typed,
  // the first wrong field marked and named; with no endpoint set it says plainly that nothing was sent and gives the number to call
  const form = $('#cdForm');
  if (form) {
    const PHONE = '080-6220-6330';
    const MSG = {
      fName: 'Enter your name.',
      fPhone: 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
      fEmail: 'Enter an email like name@example.com, or leave it blank.',
      fProg: 'Choose a programme, or "Not sure yet".',
      fTime: 'Choose a time for the call.',
    };
    const field = Object.fromEntries(Object.keys(MSG).map(id => [id, $('#' + id)]));
    const { fName, fPhone, fTime } = field;
    const err = $('#fErr'), btn = $('#fBtn'), label = btn.firstChild;
    if (window.enhanceSelect) { window.enhanceSelect(field.fProg); window.enhanceSelect(fTime); }
    fPhone.addEventListener('input', () => { fPhone.value = fPhone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10})/, '').slice(0, 10); });
    const send = async (url, body) => {
      if (!url) throw new Error('not-configured');
      const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 12000);
      try {
        const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
        if (!r.ok) throw new Error('http-' + r.status);
      } finally { clearTimeout(t); }
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (btn.disabled) return;
      $$('[aria-invalid]', form).forEach(el => el.removeAttribute('aria-invalid'));
      fName.value = fName.value.trim();
      const bad = Object.values(field).find(el => !el.checkValidity());
      if (bad) { bad.setAttribute('aria-invalid', 'true'); err.textContent = MSG[bad.id]; bad.focus(); return; }
      err.textContent = ''; btn.disabled = true; btn.classList.add('is-loading'); label.textContent = 'Sending… ';
      const data = { ...Object.fromEntries(new FormData(form)), phone: '+91' + fPhone.value, source: 'course-detail: UPSC GS Course 2028' };
      try {
        await send(form.dataset.endpoint, data);
        $('#okMsg').textContent = `A counsellor will call +91 ${fPhone.value} in the ${fTime.value.split(',')[0].toLowerCase()}.`;
        form.classList.add('done'); $('#fOk').focus();
      } catch (ex) {
        err.textContent = ex.message === 'not-configured'
          ? `Online booking isn’t connected yet, so nothing was sent. Please call ${PHONE}, Monday to Saturday, 9 am to 7 pm.`
          : `We couldn’t send your request. Try again, or call ${PHONE}.`;
      } finally { btn.disabled = false; btn.classList.remove('is-loading'); label.textContent = 'Book a free session'; }
    });
  }

  // ---------- the enrol cards (the hero's and Admission's are the same card since 2026-11-27, tools/cd_hero.py): Mode and Plan as the
  // site's dropdowns (js/custom-select.js). Plan sets the fee on every card (each option carries its own); Mode shows the Classroom or the
  // LIVE-Online panel on every card (LIVE-Online is GS only, so Plan goes to GS only and is dimmed there). Both cards stay in step. Any
  // plan switch (.cd-plan, the older cards') still follows, and its left and right arrows move along it
  const plans = $$('.cd-plan'), modeSels = $$('[data-hx-mode]'), planSels = $$('[data-hx-plan]');
  const syncSel = (sels, v) => sels.forEach(s => { if (s.value !== v) { s.value = v; s.dispatchEvent(new Event('change')); } });   // (change: the dropdown's own button follows)
  const setPlan = name => {
    const opt = planSels.length ? [...planSels[0].options].find(o => o.value === name) : null;
    const seg = $(`.cd-plan .cd-seg__b[data-plan="${name}"]`);
    const fee = (opt && opt.dataset.fee) || (seg && seg.dataset.fee); if (!fee) return;
    plans.forEach(g => $$('.cd-seg__b', g).forEach(b => {
      const on = b.dataset.plan === name;
      b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1;
    }));
    $$('.cd-fee').forEach(f => { f.textContent = fee; });
    $$('.cd-enrol').forEach(e => { e.textContent = `Enrol now: ${name}`; });
    syncSel(planSels, name);
  };
  const setMode = mode => {
    syncSel(modeSels, mode);
    const online = mode === 'online';
    $$('.cd [data-hx-sel]').forEach(box => box.classList.toggle('is-online', online));
    $$('.cd [data-hx-panel]').forEach(p => { p.hidden = p.dataset.hxPanel !== mode; });
    planSels.forEach(s => s.setAttribute('aria-disabled', String(online)));
    if (online) setPlan('GS only');
  };
  if (window.enhanceSelect) [...modeSels, ...planSels].forEach(s => window.enhanceSelect(s));
  modeSels.forEach(s => s.addEventListener('change', () => setMode(s.value)));
  planSels.forEach(s => s.addEventListener('change', () => setPlan(s.value)));
  if (modeSels.length) setMode('classroom');
  plans.forEach(g => {
    g.addEventListener('click', e => { const b = e.target.closest('.cd-seg__b'); if (b) setPlan(b.dataset.plan); });
    g.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const bs = $$('.cd-seg__b', g), i = bs.findIndex(x => x.getAttribute('aria-checked') === 'true');
      const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length];
      setPlan(n.dataset.plan); n.focus();
    });
  });
  if (plans.length || planSels.length) setPlan('GS only');

  // ---------- tabs (What you get, the FAQs): the homepage's tray, the orange pill sliding to the chosen tab; click, or arrows / Home /
  // End along the tray, shows that tab's panel
  $$('.cd-tabs2').forEach(t => {
    const tray = $('.cd-tabs2__tray', t), ind = $('.cd-tabs2__ind', t), tabs = $$('[role="tab"]', t);
    const place = () => {
      const on = tabs.find(b => b.getAttribute('aria-selected') === 'true'); if (!on || !ind) return;
      ind.style.width = `${on.offsetWidth}px`; ind.style.height = `${on.offsetHeight}px`;
      ind.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop - 4}px)`;   // (both ways: on phones the tray is a grid)
    };
    const pick = (b, focus) => {
      tabs.forEach(x => {
        const on = x === b;
        x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        const pnl = document.getElementById(x.getAttribute('aria-controls')); if (pnl) pnl.hidden = !on;
      });
      place();
      if (focus) b.focus();
      if (tray.scrollWidth > tray.clientWidth) tray.scrollTo({ left: b.offsetLeft - (tray.clientWidth - b.offsetWidth) / 2, behavior: smooth() });
    };
    tabs.forEach(b => b.addEventListener('click', () => pick(b)));
    tray.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
        : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault(); pick(tabs[j], true);
    });
    addEventListener('resize', place);
    if (document.fonts) document.fonts.ready.then(place);
    place();
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('is-ready')));
  });

  // ---------- the homepage's tab bar (Abhishek's components/ui/Tabs.jsx, initTabs): the brand pill slides to the chosen tab (.has-ind on
  // the bar shows it), arrows / Home / End move along, the chosen tab is kept in view; each tab shows its own panel
  $$('.cd .tabs').filter(bar => !bar.closest('#toppers')).forEach(bar => {   // (not the Toppers year tabs: js/abhi-proof.js, his initTabs)
    const list = $('[role="tablist"]', bar), ind = $('.tabs__ind', list), all = $$('[role="tab"]', list);
    const current = () => all.find(t => t.getAttribute('aria-selected') === 'true');
    const place = () => { const t = current(); if (!t || !ind) return; ind.style.transform = `translateX(${t.offsetLeft}px)`; ind.style.width = `${t.offsetWidth}px`; bar.classList.add('has-ind'); };
    const centre = () => { const t = current(); if (!t || list.scrollWidth <= list.clientWidth) return;
      list.scrollTo({ left: list.scrollLeft + t.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - t.offsetWidth) / 2, behavior: smooth() }); };
    const choose = (t, focus) => {
      all.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        const pnl = document.getElementById(x.getAttribute('aria-controls')); if (pnl) pnl.hidden = !on; });
      place(); centre(); if (focus) t.focus();
    };
    all.forEach(t => t.addEventListener('click', () => choose(t)));
    list.addEventListener('keydown', e => {
      const i = all.indexOf(document.activeElement); if (i < 0) return;
      const j = e.key === 'ArrowRight' ? (i + 1) % all.length : e.key === 'ArrowLeft' ? (i - 1 + all.length) % all.length : e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : null;
      if (j === null) return; e.preventDefault(); choose(all[j], true);
    });
    addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place); place();
  });

  // ---------- the homepage's rails (Abhishek's components/ui/rail.js): the chevrons scroll one card and hide at their end of the row; on
  // phones the dots follow the card nearest the row's start, and a tap on a dot brings its card in
  $$('.cd .rail').forEach(rail => {
    const track = $('.rail__track', rail), prev = $('.cbtn--prev', rail), next = $('.cbtn--next', rail); if (!track) return;
    const cardStep = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
    const sync = () => { const max = track.scrollWidth - track.clientWidth;
      if (prev) prev.style.visibility = track.scrollLeft <= 2 ? 'hidden' : '';
      if (next) next.style.visibility = track.scrollLeft >= max - 2 ? 'hidden' : ''; };
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -cardStep(), behavior: smooth() }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: cardStep(), behavior: smooth() }));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && next) next.click(); if (e.key === 'ArrowLeft' && prev) prev.click(); });
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync, { passive: true }); sync(); setTimeout(sync, 600);
    const dots = $$('.rail__dots > button', rail.closest('section') || rail), cards = [...track.children];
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
  });

  // ---------- phones: the dock with Join now, once the ticket's Enroll now has gone by, until the closing card or the footer
  const dock = $('#cdDock'), tkJoin = $('#cdTkJoin'), ready = $('#ready'), foot = $('#site-footer') || $('footer');
  if (dock && tkJoin) {
    const inView = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
    let raf = 0;
    const set = () => {
      raf = 0;
      const on = tkJoin.getBoundingClientRect().bottom < 0 && !inView(ready) && !inView(foot);
      if (on === dock.classList.contains('is-on')) return;
      dock.classList.toggle('is-on', on); dock.setAttribute('aria-hidden', String(!on));
      const a = $('a', dock); if (a) a.tabIndex = on ? 0 : -1;
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(set); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); set();
  }

  // ---------- Course overview on phones: his dots under the row of cards follow the card in view, and a tapped dot brings its card in
  $$('.cd .why__dots').forEach(group => {
    const dots = $$('button', group), list = document.getElementById(dots[0] && dots[0].getAttribute('aria-controls'));
    if (!list || !dots.length) return;
    const cards = [...list.children];
    const mark = () => {
      const x = list.scrollLeft + (parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0);
      let k = 0; cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - list.offsetLeft - x) < Math.abs(cards[k].offsetLeft - list.offsetLeft - x)) k = i; });
      if (list.scrollWidth > list.clientWidth + 2 && list.scrollLeft + list.clientWidth >= list.scrollWidth - 2) k = cards.length - 1;   // (scrolled to the end; not when the row doesn't scroll)
      dots.forEach((d, i) => { if (i === k) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    };
    let tick = 0;
    list.addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; mark(); }); }, { passive: true });
    dots.forEach((d, i) => d.addEventListener('click', () => list.scrollTo({ left: cards[i].offsetLeft - list.offsetLeft - (parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0), behavior: smooth() })));
    mark();
  });

  // ---------- Related courses: his course cards read "Batch started" once the date has gone by, as his finder does (startInfo)
  const today = new Date(); today.setHours(0, 0, 0, 0);
  $$('.cd .cf-card__start[data-start]').forEach(el => {
    const [y, m, d] = el.dataset.start.split('-').map(Number), lab = $('small', el);
    if (lab && new Date(y, m - 1, d) < today) lab.textContent = 'Batch started';
  });

  // ---------- the sample reader: two pages at a time, the arrows turn a spread, the count follows; Full screen shows the card alone
  $$('.cd [data-rd]').forEach(rd => {
    let pages = []; try { pages = JSON.parse(rd.dataset.pages || '[]'); } catch (e) { return; }
    const L = $('[data-rd-l]', rd), R = $('[data-rd-r]', rd), prev = $('[data-rd-prev]', rd), next = $('[data-rd-next]', rd), lab = $('[data-rd-label]', rd);
    let at = 0;
    const show = () => {
      L.src = pages[at]; L.alt = `Sample page ${at + 1}`;
      if (pages[at + 1]) { R.src = pages[at + 1]; R.alt = `Sample page ${at + 2}`; R.hidden = false; } else { R.hidden = true; R.alt = ''; }
      lab.textContent = pages[at + 1] ? `${at + 1}–${at + 2}` : `${at + 1}`;
      prev.disabled = at === 0; next.disabled = at + 2 >= pages.length;
      [pages[at + 2], pages[at + 3]].forEach(u => { if (u) { const im = new Image(); im.src = u; } });   // (the next spread, ready)
    };
    prev.addEventListener('click', () => { if (at > 0) { at -= 2; show(); } });
    next.addEventListener('click', () => { if (at + 2 < pages.length) { at += 2; show(); } });
    rd.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') prev.click(); if (e.key === 'ArrowRight') next.click(); });
    const full = $('[data-rd-full]', rd);
    if (full) {
      if (!rd.requestFullscreen) full.hidden = true;
      full.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else rd.requestFullscreen().catch(() => {}); });
      document.addEventListener('fullscreenchange', () => { $$('.btn__t', full).forEach(t => { t.textContent = document.fullscreenElement === rd ? 'Exit full screen' : 'Full screen'; }); });
    }
    show();
  });

  // ---------- How the 11 months are structured: the stepper fills as you read (user 2026-11-27). A reading line sits 60% down the
  // window; the solid line grows from the first dot to wherever the reading line is (never past the last dot), each dot it has reached
  // fills (.is-on) and the latest one is ringed (.is-cur). Scrolling back up empties it again. The dots' centres are 12px below each step's top
  $$('.cd .cd-tl').forEach(tl => {
    const items = $$(':scope > li', tl); if (!items.length) return;
    tl.classList.add('is-live');
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = innerHeight * 0.6 - tl.getBoundingClientRect().top;   // (the reading line, in the list's own coordinates)
      const centres = items.map(li => li.offsetTop + 12), first = centres[0], last = centres[centres.length - 1];
      tl.style.setProperty('--tl-fill', `${Math.max(0, Math.min(y, last) - first)}px`);
      let cur = -1;
      centres.forEach((c, i) => { const on = y >= c - 1; items[i].classList.toggle('is-on', on); if (on) cur = i; });
      items.forEach((li, i) => li.classList.toggle('is-cur', i === cur));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    update();
  });

  // ---------- Curriculum: Expand all opens every subject, and then reads Collapse all; it follows the subjects opened or closed one by one
  const curAll = $('#curAll'), curList = $('#curList');
  if (curAll && curList) {
    const subs = $$('details', curList);
    const sync = () => {
      const all = subs.every(d => d.open);
      curAll.setAttribute('aria-expanded', String(all));
      $$('.btn__t', curAll).forEach(t => { t.textContent = all ? 'Collapse all' : 'Expand all'; });
    };
    curAll.addEventListener('click', () => { const open = !subs.every(d => d.open); subs.forEach(d => { d.open = open; }); sync(); });
    subs.forEach(d => d.addEventListener('toggle', sync));
    sync();
  }

  // ---------- the footer: Abhishek's (components/layout/Footer.jsx initFooterCurtain, lib/motion/page-motion.js), user 2026-11-27.
  // Wider than a phone it waits pinned behind the page (html.foot-curtain; --foot-off pins a footer taller than the window by its bottom
  // edge) and is uncovered as the page scrolls off it: --foot-p runs 0 to 1, it settles from 92% to full size and a dark veil lifts
  // (not under reduced motion). Its gold frame fades and settles in once it is in view.
  const siteFoot = $('#site-footer');
  if (siteFoot) {
    const root = document.documentElement;
    const park = () => { root.style.setProperty('--foot-off', Math.min(0, innerHeight - siteFoot.offsetHeight) + 'px'); root.classList.add('foot-curtain'); };
    park(); addEventListener('resize', park); addEventListener('load', park); if (document.fonts && document.fonts.ready) document.fonts.ready.then(park);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const page = siteFoot.previousElementSibling && siteFoot.previousElementSibling.tagName === 'MAIN' ? siteFoot.previousElementSibling : $('main');
      if (page) {
        let tick = 0, last = -1;
        const step = () => { tick = 0;
          const shown = innerHeight - page.getBoundingClientRect().bottom;
          const p = Math.round(Math.max(0, Math.min(1, shown / Math.min(innerHeight, siteFoot.offsetHeight))) * 1000) / 1000;
          if (p === last) return; last = p;
          siteFoot.style.setProperty('--foot-p', p); siteFoot.toggleAttribute('data-zooming', p > 0 && p < 1); };
        addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(step); }, { passive: true }); addEventListener('resize', step); step();
      }
      const frame = $('[data-foot-frame]', siteFoot);
      if (frame && 'IntersectionObserver' in window) {
        frame.classList.add('fb-anim');
        const fio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { frame.classList.add('is-in'); fio.disconnect(); } }), { threshold: .15 });
        fio.observe(siteFoot);
      }
    }
  }

  // the course overview's video (tools/cd_overview.py, user 2026-11-30): Abhishek's classroom slot has no file yet (data-src ""), so the
  // poster shows and the play button waits; once data-src names a file, the button loads it with controls and plays or pauses it
  document.querySelectorAll('[data-ov-video]').forEach((fig) => {
    const v = fig.querySelector('video'), b = fig.querySelector('[data-ov-play]');
    if (!v || !b) return;
    b.addEventListener('click', () => {
      if (!v.dataset.src) return;
      if (!v.getAttribute('src')) { v.src = v.dataset.src; v.controls = true; }
      if (v.paused) v.play(); else v.pause();
    });
    v.addEventListener('play', () => { fig.classList.add('is-playing'); b.classList.add('is-playing'); });
    v.addEventListener('pause', () => { fig.classList.remove('is-playing'); b.classList.remove('is-playing'); });
  });

  // How to join: the five steps play through on their own (user 2026-11-30, "can we auto animate this in the how to join section"; then
  // "lack quality ... the loop back to the step 1 is off"): a step is lit, the line below it fills, and the next step lights as the line
  // reaches it; after 05 holds, every step and line eases back together, a short rest, then 01 lights again. Paused out of view and
  // while the pointer is on the steps; with reduced motion the steps stay as they were (05 lit, no movement).
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.cd-fees__box .cd-steps--five').forEach((ol) => {
      const steps = Array.from(ol.children).filter((el) => el.tagName === 'LI');
      const last = steps.length - 1;
      if (last < 1) return;
      const HOLD = 1400, FILL = 650, HOLD_LAST = 2600, REWIND = 900;
      let i = 0, timer = 0, inView = false, hover = false;
      ol.classList.add('is-auto');
      steps[0].classList.add('is-on');
      const step = () => {
        if (i < last) {
          steps[i].classList.add('is-done');                         // the line below the lit step fills
          timer = setTimeout(() => {
            steps[i].classList.toggle('is-on', false);
            i += 1;
            steps[i].classList.add('is-on');                         // the next step lights as the line arrives
            timer = setTimeout(step, i === last ? HOLD_LAST : HOLD);
          }, FILL);
        } else {
          ol.classList.add('is-rewind');                             // everything eases back together
          steps.forEach((li) => { li.classList.toggle('is-on', false); li.classList.toggle('is-done', false); });
          timer = setTimeout(() => {
            ol.classList.toggle('is-rewind', false);
            i = 0;
            steps[0].classList.add('is-on');
            timer = setTimeout(step, HOLD);
          }, REWIND);
        }
      };
      const run = () => { clearTimeout(timer); if (inView && !hover) timer = setTimeout(step, HOLD); };
      ol.addEventListener('pointerenter', () => { hover = true; clearTimeout(timer); });
      ol.addEventListener('pointerleave', () => { hover = false; run(); });
      new IntersectionObserver((es) => { inView = es[0].isIntersecting; if (inView) run(); else clearTimeout(timer); }, { threshold: 0.35 }).observe(ol);
    });
  }

  // ---------- the section nav (user 2026-11-30, after Coursera's course page): shown once the hero has scrolled under the nav, hidden
  // again above it; the link of the section you are reading is marked (aria-current), and a click goes to its section
  const sn = document.getElementById('cdSn'), hero = document.getElementById('top-hero');
  if (sn && hero) {
    const links = Array.from(sn.querySelectorAll('.cd-sn__a'));
    const secs = links.map((a) => document.getElementById(a.getAttribute('href').slice(1)));
    let on = false, ticking = false;
    const line = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cd-nav-b')) + 60;
    const update = () => {
      ticking = false;
      const show = hero.getBoundingClientRect().bottom < line();
      if (show !== on) {
        on = show;
        if (show) { sn.hidden = false; requestAnimationFrame(() => sn.classList.add('is-on')); }
        else { sn.classList.toggle('is-on', false); setTimeout(() => { if (!on) sn.hidden = true; }, 360); }
      }
      const y = line() + 24;
      let cur = -1;
      secs.forEach((el, k) => { if (el && el.getBoundingClientRect().top <= y) cur = k; });
      if (cur >= 0 && secs[cur].getBoundingClientRect().bottom < y) cur = -1;   // (between the listed sections: none is marked)
      links.forEach((a, k) => { if (k === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      const act = links[cur];
      if (act) { const box = sn.querySelector('.cd-sn__in'); const l = act.offsetLeft, r = l + act.offsetWidth;
        if (l < box.scrollLeft || r > box.scrollLeft + box.clientWidth) box.scrollTo({ left: l - 16, behavior: smooth() }); }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update, { passive: true });
    update();
  }

  // ---------- Topper photos in Proof: Abhishek's Life gallery row (components/sections/LifeGallery.jsx, initLifeGallery), ported: the
  // shown cards are copied on both sides so the row runs round, the cards curve away from the middle one (.is-mid shows its caption),
  // the arrows and arrow keys move one card. His All / Images / Videos tabs and the videos are left out (user 2026-11-30, "the topper
  // photo can use the same image gallery as in the home page")
  (() => {
    const gal = document.getElementById('lifeGal'); if (!gal) return;
    const track = gal.querySelector('.lg__track'); if (!track) return;
    const slides = [...track.querySelectorAll('.lg__slide')]; if (slides.length < 2) return;
    const auto = !reduce.matches;
    let settle = 0, moveT = 0, jumping = false, setW = 0, baseX = 0, px = 0, lastSet = -1, moving = false, held = false, hovered = false, inView = false, raf = 0, prevT = 0;
    slides.forEach((sl, k) => sl.style.setProperty('--td', Math.min(k, 4) * 0.08 + 's'));
    const cards = () => [...track.children].filter((sl) => !sl.hidden);
    const rel = (sl) => sl.offsetLeft - cards()[0].offsetLeft + (parseFloat(getComputedStyle(track).paddingLeft) || 0) + sl.offsetWidth / 2 - track.clientWidth / 2;
    const ANG = 30, NEAR = 150, PERSP = 1300;
    const flat = matchMedia('(max-width: 760px)');
    let cf = 0;
    const curve = () => {
      cf = 0;
      const all = cards(); if (!all.length) return;
      const half = track.clientWidth / 2, x0 = all[0].offsetLeft, pad = parseFloat(getComputedStyle(track).paddingLeft) || 0, sl = track.scrollLeft;
      const pos = all.map((c) => c.offsetLeft - x0 + pad + c.offsetWidth / 2 - sl);
      if (flat.matches) {
        let mid = 0; pos.forEach((q, k) => { if (Math.abs(q - half) < Math.abs(pos[mid] - half)) mid = k; });
        all.forEach((c, k) => { if (c.style.transform) c.style.transform = ''; c.classList.toggle('is-mid', k === mid); });
        return;
      }
      const wid = all.map((c) => c.offsetWidth), G = parseFloat(getComputedStyle(track).columnGap) || 0;
      const Tt = (x) => Math.max(-1.6, Math.min(1.6, (x - half) / half));
      const edges = (w, t) => { const a = -t * ANG * Math.PI / 180, z = t * t * NEAR, e = (x) => x * Math.cos(a) * PERSP / (PERSP - (z - x * Math.sin(a))); return [e(-w / 2), e(w / 2)]; };
      let at = pos.slice(), ts = [];
      for (let pass = 0; pass < 2; pass++) {
        ts = at.map(Tt);
        const ed = ts.map((t, k) => edges(wid[k], t)), u = [0];
        for (let k = 1; k < all.length; k++) u[k] = u[k - 1] + ed[k - 1][1] + G - ed[k][0];
        let k = pos.findIndex((q, i) => i < pos.length - 1 && q <= half && pos[i + 1] > half);
        if (k < 0) k = pos[0] > half ? 0 : pos.length - 2;
        const f = pos.length > 1 ? (half - pos[k]) / (pos[k + 1] - pos[k]) : 0;
        const off = half - (u[k] + f * ((u[k + 1] ?? u[k]) - u[k]));
        at = u.map((v) => v + off);
      }
      let mid = 0; ts.forEach((t, k) => { if (Math.abs(t) < Math.abs(ts[mid])) mid = k; });
      all.forEach((c, k) => {
        const t = ts[k];
        c.style.transform = `translateX(${(at[k] - pos[k]).toFixed(1)}px) perspective(${PERSP}px) translateZ(${(t * t * NEAR).toFixed(1)}px) rotateY(${(-t * ANG).toFixed(2)}deg)`;
        c.classList.toggle('is-mid', k === mid);
      });
    };
    const build = () => {
      track.querySelectorAll('.is-copy').forEach((c) => c.parentNode.removeChild(c));
      const shown = slides.filter((sl) => !sl.hidden); if (!shown.length) { setW = 0; return; }
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const last = shown[shown.length - 1];
      setW = last.offsetLeft + last.offsetWidth + gap - shown[0].offsetLeft;
      if (!setW) return;
      const n = Math.max(1, Math.ceil(track.clientWidth / setW));
      const copy = (sl) => { const c = sl.cloneNode(true); c.classList.add('is-copy'); c.setAttribute('aria-hidden', 'true'); return c; };
      for (let k = 0; k < n; k++) { track.prepend(...shown.map(copy)); track.append(...shown.map(copy)); }
      track.scrollTo({ left: rel(shown[0]), behavior: 'auto' });
      baseX = rel(shown[0]); px = track.scrollLeft; lastSet = px;
      curve();
    };
    track.addEventListener('scroll', () => { if (!cf) cf = requestAnimationFrame(curve); }, { passive: true });
    flat.addEventListener('change', () => curve());
    const normalise = () => {
      if (!setW) return;
      const base = rel(slides.find((sl) => !sl.hidden)), x = track.scrollLeft;
      if (x >= base - 2 && x < base + setW - 2) return;
      jumping = true;
      track.scrollTo({ left: base + ((((x - base) % setW) + setW) % setW), behavior: 'auto' });
    };
    const to = (left) => { moving = true; clearTimeout(moveT); track.style.scrollSnapType = ''; moveT = setTimeout(() => { moving = false; }, 1200);
      track.scrollTo({ left, behavior: auto ? 'smooth' : 'auto' }); };
    const next = () => { normalise(); const x = track.scrollLeft, h = cards()[0].offsetWidth / 2, q = cards().map(rel).find((v) => v > x + h); if (q !== undefined) to(q); };
    const prev = () => { normalise(); const x = track.scrollLeft, h = cards()[0].offsetWidth / 2, b = cards().map(rel).filter((v) => v < x - h); if (b.length) to(b[b.length - 1]); };
    gal.querySelector('.lg__next').addEventListener('click', next);
    gal.querySelector('.lg__prev').addEventListener('click', prev);
    gal.addEventListener('keydown', (e) => {
      if (!e.target.closest('.lg__rail')) return;
      if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
    });
    track.addEventListener('scroll', () => {
      if (jumping) { jumping = false; return; }
      clearTimeout(settle); settle = setTimeout(normalise, 140);
    }, { passive: true });
    let rw = track.clientWidth, rT = 0;
    addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (track.clientWidth !== rw) { rw = track.clientWidth; build(); } else curve(); }, 150); });
    // (built once the row has a width: the Proof tabs keep a hidden panel laid out, so it can be measured)
    const start = () => { if (track.clientWidth) build(); else requestAnimationFrame(start); };
    start();
    // the drift (his DRIFT, on here: user 2026-11-30, "the carousel should auto pan and animate in a loop"): the row moves on by itself at
    // 26 px a second and runs round; it waits while the pointer is on the row (so the arrows can be used), while it is held or gliding to
    // an arrow's card, out of view, in a hidden tab or with reduced motion
    const SPEED = 26;
    const drift = (now) => {
      raf = 0;
      if (!auto || !inView || document.hidden) { prevT = 0; return; }
      const dt = prevT ? Math.min(64, now - prevT) : 0; prevT = now;
      if (!moving && !held && !hovered && setW) {
        if (Math.abs(track.scrollLeft - lastSet) > 1.5) px = track.scrollLeft;   // (moved by hand or an arrow since: carry on from there)
        track.style.scrollSnapType = 'none';   // (snapping would pull every small step back to the nearest card)
        px += SPEED * dt / 1000;
        if (px >= baseX + setW) px -= setW; else if (px < baseX) px += setW;
        const x = Math.round(px);
        if (x !== lastSet) { jumping = true; track.scrollLeft = x; lastSet = x; curve(); }
      }
      raf = requestAnimationFrame(drift);
    };
    const schedule = () => { if (!raf && auto && inView && !document.hidden) { prevT = 0; raf = requestAnimationFrame(drift); } };
    const rail = gal.querySelector('.lg__rail') || track;
    const snapBack = () => { track.style.scrollSnapType = ''; };
    rail.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovered = true; snapBack(); } });
    rail.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hovered = false; });
    track.addEventListener('pointerdown', () => { held = true; snapBack(); });
    addEventListener('pointerup', () => { held = false; });
    addEventListener('pointercancel', () => { held = false; });
    track.addEventListener('touchstart', () => { held = true; snapBack(); }, { passive: true });
    track.addEventListener('touchend', () => { setTimeout(() => { held = false; }, 600); }, { passive: true });
    document.addEventListener('visibilitychange', schedule);
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; if (inView) { gal.classList.add('is-in'); schedule(); } }, { threshold: .3 }).observe(track);
    if (!auto) gal.classList.add('is-in');
  })();
})();
