/* Abhishek's Toppers, topper videos and Success stories behaviour, for the course detail page (2026-11-27). His code from his repo, as
   plain script: components/sections/ToppersReel.jsx (initDiamondReel), ToppersRecord.jsx (initToppersRecord), Stories.jsx (initStories),
   components/ui/card-stack.js (initCardStack), Tabs.jsx (initTabs), ProgressBar/progress-bar-core.js, Button.tsx (setButtonLabel), and
   VideoStories.jsx's Player as a plain <dialog>. Only the imports are inlined; the year totals come from the record's data-totals (his
   RECORD) and each video's details from its button (his VIDEOS). The video rail's arrows and dots are js/course-detail.js's rail code. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- ProgressBar/progress-bar-core.js
  const createProgressBar = ({ className, duration, track = false } = {}) => {
    const el = document.createElement('i');
    el.className = ['pbar', track && 'pbar--track', className].filter(Boolean).join(' ');
    el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<b></b>';
    if (duration) el.style.setProperty('--pb-t', duration);
    return el;
  };
  const runProgressBar = (el, duration) => { if (duration) el.style.setProperty('--pb-t', duration); el.classList.remove('is-run', 'is-paused'); void el.offsetWidth; el.classList.add('is-run'); };
  const pauseProgressBar = el => el.classList.add('is-paused');
  const resumeProgressBar = el => el.classList.remove('is-paused');
  const resetProgressBar = el => el.classList.remove('is-run', 'is-paused');

  // ---------- Button.tsx setButtonLabel
  const setButtonLabel = (el, text) => { if (!el) return; el.querySelectorAll('.btn__t').forEach(t => { t.textContent = text; }); if (el.dataset.label != null) el.dataset.label = text; };

  // ---------- Tabs.jsx initTabs
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function initTabs(bar, { onSelect, controlled = false } = {}) {
    const list = bar && bar.querySelector('[role="tablist"]');
    if (!list) return null;
    const ind = list.querySelector('.tabs__ind');
    const all = () => [...list.querySelectorAll('[role="tab"]')];
    const shown = () => all().filter(t => !t.hidden);
    const current = () => all().find(t => t.getAttribute('aria-selected') === 'true');
    const place = instant => {
      const t = current();
      if (!t || !ind || t.hidden) return;
      if (instant) ind.classList.add('is-instant');
      ind.style.transform = `translateX(${t.offsetLeft}px)`;
      ind.style.width = t.offsetWidth + 'px';
      bar.classList.add('has-ind');
      if (instant) { void ind.offsetWidth; ind.classList.remove('is-instant'); }
    };
    const centre = smooth => {
      const t = current();
      if (!t || list.scrollWidth <= list.clientWidth) return;
      const x = list.scrollLeft + t.getBoundingClientRect().left - list.getBoundingClientRect().left;
      list.scrollTo({ left: x - (list.clientWidth - t.offsetWidth) / 2, behavior: smooth && !still() ? 'smooth' : 'auto' });
    };
    const mark = t => { all().forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; }); place(false); centre(true); };
    const choose = t => { if (!t || t === current()) return; if (!controlled) mark(t); if (onSelect) onSelect(t.dataset.tab, t); };
    list.addEventListener('click', e => { const t = e.target.closest('[role="tab"]'); if (t && list.contains(t)) choose(t); });
    list.addEventListener('keydown', e => {
      const tabs = shown(), i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      next.focus(); choose(next);
    });
    place(true);
    if ('ResizeObserver' in window) new ResizeObserver(() => place(false)).observe(list);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(true));
    return { place, centre };
  }

  // ---------- ToppersReel.jsx initDiamondReel
  const TONES = ['gs', 'pre'];
  const shuffle = track => {
    const items = [...track.children];
    for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
    items.forEach((li, i) => {
      const fig = li.querySelector('.dr__fig');
      TONES.forEach(t => fig.classList.toggle(`dr__fig--${t}`, t === TONES[i % TONES.length]));
      track.appendChild(li);
    });
  };
  function initDiamondReel() {
    const dr = document.querySelector('#toppers .dr'); if (!dr) return;
    const track = dr.querySelector('.dr__track'), view = dr.querySelector('.dr__view');
    shuffle(track);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SPEED = 34;
    const coarse = matchMedia('(hover: none) and (pointer: coarse)').matches;
    let scrollRaf = 0, scrollPos = 0, scrollLast = 0, touching = false, userScroll = false, userT = 0;
    let looping = false, loopW = 0, anim = null, vel = 0, hover = false, drag = null, fling = 0, moved = false, wheelT = 0;
    const stopScroll = () => { cancelAnimationFrame(scrollRaf); scrollRaf = 0; clearTimeout(userT); touching = false; userScroll = false; view.classList.remove('is-scroll'); view.scrollLeft = 0; };
    const wrapScroll = () => {
      const sl = view.scrollLeft;
      if (sl >= loopW * 1.5) { scrollPos = sl - loopW; view.scrollLeft = scrollPos; }
      else if (sl <= loopW * .5) { scrollPos = sl + loopW; view.scrollLeft = scrollPos; }
      else scrollPos = sl;
    };
    const scrollTick = now => {
      scrollRaf = 0;
      const dt = Math.min(.05, (now - (scrollLast || now)) / 1000); scrollLast = now;
      if (looping && !dr.classList.contains('is-off') && !touching && !userScroll) {
        scrollPos += SPEED * dt; view.scrollLeft = scrollPos;
        if (scrollPos >= loopW * 1.5) { scrollPos -= loopW; view.scrollLeft = scrollPos; }
      }
      scrollRaf = requestAnimationFrame(scrollTick);
    };
    const releaseUser = () => { clearTimeout(userT); userT = setTimeout(() => { if (!touching) { userScroll = false; scrollPos = view.scrollLeft; } }, 900); };
    if (coarse) {
      view.addEventListener('touchstart', () => { touching = true; userScroll = true; clearTimeout(userT); }, { passive: true });
      view.addEventListener('touchend', () => { touching = false; releaseUser(); }, { passive: true });
      view.addEventListener('touchcancel', () => { touching = false; releaseUser(); }, { passive: true });
      view.addEventListener('scroll', () => { if (!userScroll || !looping) return; wrapScroll(); releaseUser(); }, { passive: true });
    }
    const dur = () => loopW / SPEED * 1000;
    const getOff = () => anim ? -((anim.currentTime || 0) % dur()) / dur() * loopW : 0;
    const setOff = o => { if (!anim) return; let m = o % loopW; if (m > 0) m -= loopW; anim.currentTime = -m / loopW * dur() + dur() * 100; };
    const live = () => looping && !dr.classList.contains('is-off');
    const sync2 = () => { if (!anim) return; if (live() && !hover && !drag && !fling && !wheelT) anim.play(); else anim.pause(); };
    const flingStep = now => {
      fling = 0;
      if (!anim || drag) return;
      const dt = flingStep.last ? Math.min(.05, (now - flingStep.last) / 1000) : 0; flingStep.last = now;
      if (Math.abs(vel) > 8 && live()) { setOff(getOff() + vel * dt); vel *= Math.exp(-dt * 3.2); fling = requestAnimationFrame(flingStep); }
      else { vel = 0; sync2(); }
    };
    let boost = 0, dir = 1, rate = 1, boostRaf = 0, sy = scrollY, st = performance.now();
    const BOOST_MAX = 6, BOOST_PER_PX_S = 1 / 250;
    const applyRate = () => {
      if (!anim) return;
      if (rate < 0 && (anim.currentTime || 0) < dur()) anim.currentTime = (anim.currentTime || 0) + dur() * 100;
      anim.playbackRate = rate;
    };
    const layout = () => {
      track.querySelectorAll('[data-copy]').forEach(c => c.remove());
      track.classList.remove('is-loop', 'is-still', 'is-drag');
      if (anim) { anim.cancel(); anim = null; }
      cancelAnimationFrame(fling); fling = 0;
      looping = false; vel = 0; track.style.transform = '';
      stopScroll();
      if (still) return;
      const fits = track.scrollWidth <= view.clientWidth;
      if (fits) { track.classList.add('is-still'); return; }
      [...track.children].forEach(li => { const c = li.cloneNode(true); c.dataset.copy = ''; c.setAttribute('aria-hidden', 'true'); c.inert = true; track.appendChild(c); });
      loopW = track.scrollWidth / 2; looping = true;
      if (coarse) {
        view.classList.add('is-scroll');
        scrollPos = loopW; view.scrollLeft = scrollPos; scrollLast = 0;
        scrollRaf = requestAnimationFrame(scrollTick);
        return;
      }
      track.classList.add('is-drag');
      anim = track.animate([{ transform: 'translate3d(0, 0, 0)' }, { transform: `translate3d(${-loopW}px, 0, 0)` }], { duration: dur(), iterations: Infinity });
      applyRate();
      sync2();
    };
    const boostStep = now => {
      boostRaf = 0;
      const dt = Math.min(.05, (now - (boostStep.last || now)) / 1000); boostStep.last = now;
      boost *= Math.exp(-dt * 2.4);
      if (boost < .02) boost = 0;
      const target = dir * (1 + boost);
      rate += (target - rate) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - rate) < .01) rate = target;
      applyRate();
      if (boost || rate !== dir) boostRaf = requestAnimationFrame(boostStep); else boostStep.last = 0;
    };
    if (!still) addEventListener('scroll', () => {
      const now = performance.now(), d = scrollY - sy, dt = Math.max(1, now - st); sy = scrollY; st = now;
      if (!d || !looping || dr.classList.contains('is-off')) return;
      dir = d > 0 ? 1 : -1;
      boost = Math.max(boost, Math.min(BOOST_MAX, Math.abs(d) / dt * 1000 * BOOST_PER_PX_S));
      if (!boostRaf) boostRaf = requestAnimationFrame(boostStep);
    }, { passive: true });
    let hoverT = 0;   // (his: the drift holds only once the mouse has rested on the row for 3 seconds, until it leaves)
    view.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(hoverT); hoverT = setTimeout(() => { hover = true; sync2(); }, 3000); } });
    view.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(hoverT); hover = false; sync2(); } });
    view.addEventListener('pointerdown', e => {
      if (coarse || !looping || (e.pointerType === 'mouse' && e.button !== 0)) return;
      cancelAnimationFrame(fling); fling = 0; vel = 0; moved = false;
      drag = { id: e.pointerId, x: e.clientX, off: getOff(), lx: e.clientX, lt: performance.now(), vx: 0 };
    });
    view.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 4) return;
      if (!moved) { moved = true; view.setPointerCapture(e.pointerId); view.classList.add('is-grabbing'); drag.off = getOff(); drag.x = e.clientX; sync2(); }
      const now = performance.now(), v = (e.clientX - drag.lx) / Math.max(.001, (now - drag.lt) / 1000);
      drag.vx = drag.vx * .3 + v * .7; drag.lx = e.clientX; drag.lt = now;
      setOff(drag.off + (e.clientX - drag.x));
    });
    const release = e => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const flick = moved && performance.now() - drag.lt < 90 ? Math.max(-1800, Math.min(1800, drag.vx)) : 0;
      drag = null; view.classList.remove('is-grabbing');
      if (flick) { vel = flick; flingStep.last = 0; fling = requestAnimationFrame(flingStep); } else sync2();
    };
    view.addEventListener('pointerup', release);
    view.addEventListener('pointercancel', release);
    view.addEventListener('lostpointercapture', release);
    view.addEventListener('wheel', e => {
      if (coarse || !looping) return;
      const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? view.clientWidth : 1;
      const dx = e.deltaX * k, dy = e.deltaY * k;
      if (!dx || Math.abs(dx) <= Math.abs(dy)) return;
      e.preventDefault();
      cancelAnimationFrame(fling); fling = 0; vel = 0;
      clearTimeout(wheelT); wheelT = setTimeout(() => { wheelT = 0; sync2(); }, 180);
      sync2();
      setOff(getOff() - dx);
    }, { passive: false });
    view.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    view.addEventListener('dragstart', e => e.preventDefault());
    layout();
    let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 150); });
    const sync = () => { dr.classList.toggle('is-off', document.hidden); sync2(); };
    document.addEventListener('visibilitychange', sync);
    sync();
  }

  // ---------- ToppersRecord.jsx initToppersRecord
  const isCutout = src => src.includes('/portrait/2025/') || src.includes('/portrait/placeholder');
  const isPlaceholder = src => src.includes('placeholder-man');
  function initToppersRecord() {
    const rec = $('#toppers .tp-record');
    if (!rec) return;
    let TOTALS = {}; try { TOTALS = JSON.parse(rec.dataset.totals || '{}'); } catch (_) { /* (the heading keeps its first year) */ }
    const SHOW = 10;   // (10 names in view, not 7: user 2026-12-01, "can show up to 10 toppers name")
    const list = $('.tp-list', rec), pane = $('.tp-pane', rec);
    const name = $('[data-name]', pane), cap = $('[data-cap]', pane), rank = $('[data-rank]', pane), meta = $('[data-meta]', pane);
    let front = $('[data-shot]', pane), back = $('[data-shot-back]', pane);
    const fig = $('.dr__fig', pane);
    const tone = (el, t) => { if (!el || !t) return; TONES.forEach(x => el.classList.toggle(`dr__fig--${x}`, x === t)); };
    let cur = null, token = 0;
    const bar = createProgressBar({ className: 'tp-prog', track: true });
    const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
    const preload = src => { const img = new Image(); img.src = src; return img.decode ? img.decode().catch(() => {}) : new Promise(r => { img.onload = img.onerror = r; }); };
    const show = (row, instant) => {
      if (!row || row === cur) return;
      if (cur) cur.removeAttribute('aria-current');
      cur = row; row.setAttribute('aria-current', 'true'); row.appendChild(bar);
      const mine = ++token, src = row.dataset.src;
      const text = () => { name.textContent = row.dataset.n; cap.textContent = row.dataset.c; rank.textContent = row.dataset.r; tone(fig, row.dataset.tone); };
      if (instant) { text(); return; }
      meta.classList.add('is-swap');
      const photo = front.getAttribute('src') === src ? Promise.resolve() : preload(src);
      Promise.all([photo, wait(220)]).then(() => {
        if (mine !== token) return;
        text();
        if (front.getAttribute('src') !== src) {
          back.src = src; back.alt = row.dataset.n; back.classList.toggle('is-boxed', !isCutout(src)); back.classList.toggle('is-pad', isPlaceholder(src));
          back.classList.remove('is-back'); front.classList.add('is-back');
          front.removeAttribute('alt'); [front, back] = [back, front];
        }
        meta.classList.remove('is-swap');
      });
    };
    const sheet = $('[data-sheet]', rec), phone = matchMedia('(max-width: 900px)');
    let sheetRow = null, sheetT = 0;
    if (sheet) {
      document.body.appendChild(sheet);
      const panel = $('.tp-sheet__panel', sheet), sShot = $('[data-s-shot]', sheet), sRank = $('[data-s-rank]', sheet), sName = $('[data-s-name]', sheet), sCap = $('[data-s-cap]', sheet);
      const closeSheet = () => {
        if (sheet.hidden) return;
        sheet.classList.remove('is-open'); document.documentElement.classList.remove('tp-sheet-open');
        clearTimeout(sheetT); sheetT = setTimeout(() => { sheet.hidden = true; panel.style.transform = ''; }, reduce ? 0 : 380);
        if (sheetRow) sheetRow.focus({ preventScroll: true });
      };
      const openSheet = row => {
        sheetRow = row; clearTimeout(sheetT);
        const src = row.dataset.src;
        sShot.src = src; sShot.alt = row.dataset.n;
        sShot.classList.toggle('is-boxed', !isCutout(src)); sShot.classList.toggle('is-pad', isPlaceholder(src));
        sRank.textContent = row.dataset.r; sName.textContent = row.dataset.n; sCap.textContent = row.dataset.c;
        tone($('.dr__fig', sheet), row.dataset.tone);
        sheet.hidden = false; void sheet.offsetWidth;
        sheet.classList.add('is-open'); document.documentElement.classList.add('tp-sheet-open');
        $('.tp-sheet__x', sheet).focus({ preventScroll: true });
      };
      sheet.addEventListener('click', e => { if (e.target.closest('[data-sheet-close]')) closeSheet(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
      let drag = null;
      panel.addEventListener('pointerdown', e => { if (!e.target.closest('[data-sheet-grab], .tp-sheet__body')) return; if (panel.scrollTop > 0) return; drag = { id: e.pointerId, y: e.clientY, dy: 0 }; });
      panel.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        drag.dy = Math.max(0, e.clientY - drag.y);
        if (drag.dy > 6) { panel.style.transition = 'none'; panel.style.transform = `translateY(${drag.dy}px)`; }
      });
      const endDrag = () => { if (!drag) return; const far = drag.dy > 90; drag = null; panel.style.transition = ''; if (far) closeSheet(); else panel.style.transform = ''; };
      panel.addEventListener('pointerup', endDrag); panel.addEventListener('pointercancel', endDrag);
      list.addEventListener('click', e => { const row = e.target.closest('.tp-row'); if (row && phone.matches) openSheet(row); });
      list.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && phone.matches) { const row = e.target.closest('.tp-row'); if (row) openSheet(row); } });
      phone.addEventListener('change', () => { if (!phone.matches) closeSheet(); });
    }
    list.addEventListener('click', e => show(e.target.closest('.tp-row')));
    list.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const row = e.target.closest('.tp-row'); if (!row) return; e.preventDefault(); show(row); });
    show($('ul:not([hidden]) .tp-row', list), true);

    let held = false, visible = false, autoT = 0, startedAt = 0, left = 6000;
    const STEP = 6000;
    const step = () => {
      autoT = 0;
      if (!held && visible && !document.hidden && pane.offsetParent) {
        const rows = $$('ul:not([hidden]) .tp-row', list);
        const next = rows[(rows.indexOf(cur) + 1) % rows.length];
        if (next) {
          show(next);
          const lt = list.getBoundingClientRect(), rt = next.getBoundingClientRect();
          if (rt.top < lt.top || rt.bottom > lt.bottom) list.scrollTo({ top: list.scrollTop + rt.top - lt.top - 8, behavior: reduce ? 'auto' : 'smooth' });
        }
      }
      arm();
    };
    bar.style.setProperty('--pb-t', STEP + 'ms');
    const arm = () => {
      clearTimeout(autoT); autoT = 0;
      if (reduce) return;
      resetProgressBar(bar); void bar.offsetWidth;
      if (!visible || held) return;
      runProgressBar(bar);
      left = STEP; startedAt = performance.now();
      autoT = setTimeout(step, STEP);
    };
    const pauseView = () => {
      if (!autoT) return;
      left = Math.max(0, left - (performance.now() - startedAt));
      clearTimeout(autoT); autoT = 0;
      pauseProgressBar(bar);
    };
    const resumeView = () => {
      if (reduce || held || autoT) return;
      if (!bar.classList.contains('is-run')) { arm(); return; }
      resumeProgressBar(bar);
      startedAt = performance.now();
      autoT = setTimeout(step, left);
    };
    let focused = false;
    const sync = () => { if (focused === held) return; held = focused; if (held) pauseView(); else resumeView(); };
    rec.addEventListener('focusin', e => { focused = e.target.matches(':focus-visible'); sync(); });
    rec.addEventListener('focusout', e => { if (!rec.contains(e.relatedTarget)) { focused = false; sync(); } });
    list.addEventListener('click', arm);
    list.addEventListener('keydown', arm);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { const was = visible; visible = es[0].isIntersecting; if (visible && !was) resumeView(); else if (!visible) pauseView(); }, { threshold: .35 }).observe(rec); else { visible = true; arm(); }

    const yearHead = $('[data-year-head]', rec);
    const more = $('[data-more]', rec), LIMIT = SHOW;
    const syncMore = () => {
      const n = ($('ul:not([hidden])', list) || { children: [] }).children.length, clamped = list.classList.contains('is-clamped');
      more.hidden = n <= LIMIT;
      setButtonLabel(more, clamped ? `Show all ${n} names` : 'Show fewer');
      more.setAttribute('aria-expanded', String(!clamped));
    };
    list.classList.add('is-clamped');
    if (more) {
      syncMore();
      more.addEventListener('click', () => {
        const open = list.classList.toggle('is-clamped') === false;
        syncMore();
        if (!open) $('.dr__h', rec).scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      });
    }
    initTabs($('.tp-yrs', rec), { onSelect: id => {
      if (yearHead && TOTALS[id] != null) yearHead.textContent = `${TOTALS[id]} Ranks, UPSC CSE ${id}`;
      const swap = () => {
        $$('ul[data-y]', list).forEach(u => { u.hidden = u.dataset.y !== id; });
        list.scrollTop = 0;
        list.classList.add('is-clamped');
        if (more) syncMore();
        cur = null;
        show($('ul:not([hidden]) .tp-row', list));
      };
      if (document.startViewTransition && !reduce && !matchMedia('(hover: none) and (pointer: coarse)').matches) document.startViewTransition(swap); else swap();
    } });
  }

  // ---------- card-stack.js initCardStack (the postcards as a swipeable stack on phones)
  function initCardStack(tc, track, cardSel = '.pst') {
    const cards = [...track.querySelectorAll(cardSel + ':not([aria-hidden])')];
    const n = cards.length;
    if (n < 2) return;
    const mq = matchMedia('(max-width: 760px)');
    const cur = tc.querySelector('[data-tstack="cur"]');
    let at = 0, busy = false;
    const paint = () => {
      if (!mq.matches) {
        cards.forEach(c => { ['--p', '--sg'].forEach(v => c.style.removeProperty(v)); c.classList.remove('is-front', 'is-gone'); c.removeAttribute('inert'); });
        return;
      }
      cards.forEach((c, i) => {
        const p = (i - at + n) % n;
        c.style.setProperty('--p', p);
        c.style.setProperty('--sg', i % 2 ? -1 : 1);
        c.classList.toggle('is-front', p === 0);
        c.classList.toggle('is-gone', p > 2);
        c.toggleAttribute('inert', p > 0);
      });
      if (cur) cur.textContent = at + 1;
    };
    const go = (dir, from) => {
      if (!mq.matches || busy) return;
      busy = true;
      const out = cards[at];
      at = (at + dir + n) % n;
      const fly = dir > 0 ? out : cards[at];
      if (dir > 0) {
        out.classList.remove('is-front'); out.setAttribute('inert', '');
        cards[at].classList.add('is-front'); cards[at].removeAttribute('inert');
      }
      fly.style.setProperty('--dir', dir > 0 ? (from || 1) : -1);
      fly.classList.add(dir > 0 ? 'is-out' : 'is-in');
      setTimeout(() => { fly.classList.remove('is-out', 'is-in'); fly.style.removeProperty('--sdx'); fly.style.removeProperty('--srd'); }, 1500);
      setTimeout(() => { busy = false; }, 160);
      if (dir > 0) setTimeout(paint, 480); else paint();
    };
    const nx = tc.querySelector('[data-tstack="next"]'), pv = tc.querySelector('[data-tstack="prev"]');
    if (nx) nx.addEventListener('click', () => go(1));
    if (pv) pv.addEventListener('click', () => go(-1));
    let sx = 0, sy = 0, st = 0, dx = 0, id = null, front = null, locked = false;
    tc.addEventListener('pointerdown', e => {
      if (!mq.matches || e.button) return;
      const c = e.target.closest(cardSel + '.is-front'); if (!c) return;
      front = c; id = e.pointerId; sx = e.clientX; sy = e.clientY; st = e.timeStamp; dx = 0; locked = false;
    });
    tc.addEventListener('pointermove', e => {
      if (!front || e.pointerId !== id) return;
      const mx = e.clientX - sx, my = e.clientY - sy;
      if (!locked) {
        if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) { front = null; return; }
        if (Math.abs(mx) < 6) return;
        locked = true; front.classList.add('is-drag'); try { front.setPointerCapture(id); } catch (_) { /* (no capture: the drag still works inside) */ }
      }
      dx = mx;
      front.style.setProperty('--sdx', dx + 'px');
      front.style.setProperty('--srd', (dx * .05).toFixed(2) + 'deg');
    });
    const end = e => {
      if (!front || e.pointerId !== id) return;
      const c = front; front = null;
      c.classList.remove('is-drag');
      if (!locked) return;
      if (Math.abs(dx) > 70 || (Math.abs(dx) > 24 && Math.abs(dx) / Math.max(e.timeStamp - st, 1) > .5)) go(1, dx < 0 ? -1 : 1);
      else { c.style.removeProperty('--sdx'); c.style.removeProperty('--srd'); }
    };
    tc.addEventListener('pointerup', end);
    tc.addEventListener('pointercancel', end);
    tc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); });
    tc.addEventListener('click', e => { if (locked && Math.abs(dx) > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    if (mq.addEventListener) mq.addEventListener('change', paint);
    paint();
  }

  // ---------- Stories.jsx initStories
  function initStories() {
    const st = $('#stories'), tc = $('#tcar');
    if (!st || !tc) return;
    const track = tc.firstElementChild;
    const io = 'IntersectionObserver' in window;
    if (io && !reduce) {
      const seen = new IntersectionObserver(es => { if (es[0].isIntersecting) { st.setAttribute('data-in', ''); seen.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
      seen.observe(st);
    } else st.setAttribute('data-in', '');
    if (track) initCardStack(tc, track);
    if (io && track) new IntersectionObserver(es => { track.style.animationPlayState = es[0].isIntersecting ? '' : 'paused'; }).observe(tc);
    if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let raf = 0, card = null, x = 0, y = 0;
      const paint = () => { raf = 0; if (card) { card.style.setProperty('--tx', x.toFixed(3)); card.style.setProperty('--ty', y.toFixed(3)); } };
      tc.addEventListener('pointermove', e => {
        const c = e.target.closest('.pst'); if (!c) return;
        const r = c.getBoundingClientRect();
        card = c; x = (e.clientX - r.left) / r.width - .5; y = (e.clientY - r.top) / r.height - .5;
        if (!raf) raf = requestAnimationFrame(paint);
      }, { passive: true });
      tc.addEventListener('pointerout', e => {
        const c = e.target.closest('.pst');
        if (c && !c.contains(e.relatedTarget)) { if (c === card) card = null; c.style.setProperty('--tx', 0); c.style.setProperty('--ty', 0); }
      });
    }
    const SCALE = 1.16;
    const nudge = (c, px) => {
      const t = tc.getBoundingClientRect(), r = c.getBoundingClientRect();
      const cur = parseFloat(c.dataset.sx || 0);
      const half = c.offsetWidth * SCALE / 2, cx = r.left + r.width / 2 - cur;
      const pad = Math.max(16, t.width * .07 + 8);
      const lo = t.left + pad + half, hi = t.right - pad - half;
      let sx = hi < lo ? 0 : Math.round(Math.min(Math.max(cx, lo), hi) - cx);
      if (px != null) sx = Math.round(Math.min(Math.max(sx, px + 40 - half - cx), px - 40 + half - cx));
      c.dataset.sx = sx; c.style.setProperty('--tw-translate-x', sx + 'px');
    };
    const settle = c => { c.dataset.sx = 0; c.style.removeProperty('--tw-translate-x'); };
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const dead = new Set();
      const visibleShare = c => { const r = c.getBoundingClientRect(); return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) / r.width; };
      tc.addEventListener('pointerover', e => {
        const c = e.target.closest('.pst');
        if (!c || c.contains(e.relatedTarget)) return;
        if (visibleShare(c) <= .25) { c.style.pointerEvents = 'none'; dead.add(c); return; }
        nudge(c, e.clientX);
      });
      tc.addEventListener('pointerleave', () => { dead.forEach(c => { c.style.pointerEvents = ''; }); dead.clear(); });
      tc.addEventListener('pointerout', e => {
        const c = e.target.closest('.pst');
        if (!c || c.contains(e.relatedTarget)) return;
        const r = c.getBoundingClientRect();
        if (e.clientX > r.left + 4 && e.clientX < r.right - 4 && e.clientY > r.top + 4 && e.clientY < r.bottom - 4) return;
        settle(c);
      });
    }
    tc.addEventListener('focusin', e => { const c = e.target.closest('.pst'); if (c) nudge(c); });
    tc.addEventListener('focusout', e => { const c = e.target.closest('.pst'); if (c && !c.contains(e.relatedTarget)) settle(c); });
  }

  // ---------- VideoStories.jsx Player, as a plain <dialog>: a chosen video opens in it (youtube-nocookie, autoplay); closing it empties
  // it, which stops the video; a click on the dim ground around the video closes it, as in his
  function initVideos() {
    const dlg = $('#vidDlg'), tpl = $('#vidTpl'), rail = $('#vidRail');
    if (!dlg || !tpl || !rail || typeof dlg.showModal !== 'function') return;
    rail.addEventListener('click', e => {
      const b = e.target.closest('button[data-v-id]'); if (!b) return;
      const v = b.dataset;
      dlg.querySelectorAll(':scope > :not(template)').forEach(n => n.remove());
      dlg.appendChild(tpl.content.cloneNode(true));
      $('[data-v-air]', dlg).textContent = `AIR ${v.vRank}`;
      $('[data-v-who]', dlg).textContent = v.vName;
      $('[data-v-what]', dlg).textContent = `· ${v.vKind}`;
      const f = $('iframe', dlg), title = `${v.vName}, AIR ${v.vRank}: ${v.vTitle}`;
      f.title = title; dlg.setAttribute('aria-label', title);
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.vId)}?autoplay=1&rel=0`;
      dlg.showModal();
    });
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-v-close]')) dlg.close(); });
    dlg.addEventListener('close', () => { dlg.querySelectorAll(':scope > :not(template)').forEach(n => n.remove()); dlg.setAttribute('aria-label', 'Video'); });
  }

  const run = f => { try { f(); } catch (err) { console.error(err); } };
  [initDiamondReel, initToppersRecord, initStories, initVideos].forEach(run);
})();
