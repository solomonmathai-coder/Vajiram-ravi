/* The homepage's Success stories postcards on the Toppers page V2 (review 2026-12-01, "need to show testimonials section"): Abhishek's
   Stories.jsx behaviour (initStories: the postcards are dealt in when the section comes into view, the row drifts and pauses off screen,
   a card tilts toward the pointer and is nudged clear of the row's edges) and his card-stack.js (on phones the postcards become a
   swipeable stack with previous / next). Ported from the course detail page's js/abhi-proof.js. Markup: #stories from his homepage. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
})();
