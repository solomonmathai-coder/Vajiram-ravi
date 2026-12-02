/* The GS postal books page, after Abhishek's course finder (user 2026-12-01, "Whole layout"): what his CourseFinder component does, for
   the books.
   - Search: words typed match a book's title or subject; groups with nothing left are hidden, the subject list shows what is left in each.
   - Clear: shown while a search is set; puts everything back. (An Edition dropdown was removed: user 2026-12-01, "we dont need this".)
   - Subject list: the group being read is marked (aria-current: his brand bar slides to it); a click scrolls to its group.
   - --stick on <main>: 0 to 1 as the search bar reaches the nav, for his bar's shadow and the cream behind the nav. */
(() => {
  const main = document.querySelector('main.gsb'), bar = document.querySelector('.cf-bar'), sentinel = document.querySelector('.cf-bar-sentinel');
  if (!main || !bar) return;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const groups = [...document.querySelectorAll('#cfGroups .cf-group')];
  const topics = [...document.querySelectorAll('#gsbSide .cf-topic')];
  const q = $('gsbQ'), qx = $('gsbQx'), none = $('gsbNone'), clear = $('gsbClear');

  // ---------- search and edition
  const apply = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let total = 0;
    groups.forEach(gr => {
      let n = 0;
      gr.querySelectorAll('.gsb-card').forEach(c => {
        const on = words.every(w => c.dataset.q.includes(w));
        c.hidden = !on; if (on) n++;
      });
      gr.hidden = !n; total += n;
      const t = topics.find(a => a.dataset.g === gr.id.slice(4));
      if (t) { t.querySelector('b').textContent = n; t.parentElement.hidden = !n; }
    });
    none.hidden = total > 0;
    qx.hidden = !q.value;
    clear.hidden = !q.value;
    ask();
  };
  q.addEventListener('input', apply);
  $('gsbSearch').addEventListener('submit', e => e.preventDefault());
  qx.addEventListener('click', () => { q.value = ''; apply(); q.focus(); });
  const reset = () => { q.value = ''; apply(); };
  clear.addEventListener('click', () => { reset(); q.focus(); });
  $('gsbClear2').addEventListener('click', () => { reset(); q.focus(); });

  // ---------- the subject list: Abhishek's SideIndex (components/ui/side-index.jsx), ported as it is (user 2026-12-02, "see how the tab works
  // lets use the same component if possible"). The subject being read is the last one whose top has passed 40% of the screen (the last
  // one at the page's end); a tap marks it at once and scrolls to it, and the address gets its anchor. Below 1024px, where the list is his
  // row of chips, the row slides to keep the marked chip in view (centred); on desktops a list taller than its box scrolls to it.
  // Also here: --stick on <main> for his bar (0 to 1 as the bar reaches the nav).
  const list = $('gsbSide');
  const smooth = () => (still() ? 'auto' : 'smooth');
  let active = null, raf = 0;
  const follow = () => {
    const cur = list && list.querySelector('[aria-current="true"]');
    if (!list || !cur) return;
    if (matchMedia('(max-width: 1023px)').matches) {
      const edge = 24, l = cur.offsetLeft, r = l + cur.offsetWidth;
      if (list.scrollWidth > list.clientWidth + 1 && (l - edge < list.scrollLeft || r + edge > list.scrollLeft + list.clientWidth))
        list.scrollTo({ left: Math.max(0, l - (list.clientWidth - cur.offsetWidth) / 2), behavior: smooth() });
      return;
    }
    if (list.scrollHeight <= list.clientHeight + 1) return;
    list.scrollTo({ top: Math.max(0, cur.offsetTop - (list.clientHeight - cur.offsetHeight) / 2), behavior: smooth() });
  };
  const setActive = id => {
    if (id === active) return;
    active = id;
    topics.forEach(a => { if (a.dataset.g === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    follow();
  };
  const update = () => {
    raf = 0;
    const barTop = parseFloat(getComputedStyle(bar).top) || 0;
    const sTop = sentinel ? sentinel.getBoundingClientRect().top : barTop + 40;
    main.style.setProperty('--stick', Math.min(1, Math.max(0, (barTop + 40 - sTop) / 40)).toFixed(3));
    const shown = groups.filter(s => !s.hidden);
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const past = shown.filter(s => s.getBoundingClientRect().top <= innerHeight * 0.4);
    const cur = end && past.length ? shown[shown.length - 1] : past[past.length - 1] || shown[0];
    if (cur) setActive(cur.id.slice(4));
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  const pick = id => {
    setActive(id);
    try { history.replaceState(null, '', `#sub-${id}`); } catch (e) { /* (file:// and the like) */ }
    const sec = $(`sub-${id}`); if (sec) sec.scrollIntoView({ behavior: smooth(), block: 'start' });
  };
  topics.forEach(a => a.addEventListener('click', e => { e.preventDefault(); pick(a.dataset.g); }));
  // (opened at a subject's anchor: start there, as his page does with #cat=)
  const start = location.hash.match(/^#sub-([\w-]+)$/);
  if (start && $(`sub-${start[1]}`)) setTimeout(() => { $(`sub-${start[1]}`).scrollIntoView({ behavior: 'auto', block: 'start' }); update(); }, 0);
  update();
})();

/* The cart (user 2026-12-01: "what if the user want to buy multiple books, we need to add a cart option", in the side column in place of
   the Talk to us card; then "i think the user will not buying the same book twice ?": one copy per book). Add to cart on a card puts the
   book in, and the button then reads Added (Remove on hover; pressed again it takes the book out). The cart lists the books, each with a
   remove button, and the subtotal (the saving on M.R.P. was taken out, 2026-12-02). Buy on Amazon opens Amazon's add-to-cart page with every book
   (amazon.in/gp/aws/cart/add.html), where the buyer confirms and pays: the books are sold on Amazon. Only books with an Amazon price can be
   added. The cart is kept in this browser (localStorage) between visits. */
(() => {
  const box = document.getElementById('gsbCart');
  if (!box) return;
  const $ = id => document.getElementById(id);
  const KEY = 'gsbCart';
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = new Map([...document.querySelectorAll('.gsb-card[data-price]')].map(c => [c.dataset.asin, c]));
  const list = $('gsbCartList'), empty = $('gsbCartEmpty'), sum = $('gsbCartSum'), count = $('gsbCartN');
  const total = $('gsbCartTotal'), go = $('gsbCartGo'), live = $('gsbCartLive');
  // phones and tablets (user 2026-12-02, "optimize for mobile"): below 1000px the cart sits in his bottom sheet, opened from a bar at the
  // foot of the screen that shows once a book is in
  const narrow = matchMedia('(max-width: 1000px)'), side = document.querySelector('.cf-side');
  const bar = $('gsbBar'), barBtn = $('gsbBarBtn'), barN = $('gsbBarN'), barT = $('gsbBarT'), barS = $('gsbBarS'), sheet = $('gsbSheet'), sheetBd = $('gsbSheetBd');
  document.body.append(live);   // (out of the cart, which is hidden on phones while the sheet is shut: announcements must still be heard)
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const rupees = n => '₹' + n.toLocaleString('en-IN');
  const svg = (d, box = 16) => `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"></path></svg>`;
  const PLUS = svg('M8 3.5v9M3.5 8h9'), TICK = svg('M3.5 8.5l3 3 6-7'), CROSS = svg('M4.5 4.5l7 7M11.5 4.5l-7 7');
  const XMARK = svg('M6.758 17.243 12.001 12m5.243-5.243L12 12m0 0L6.758 6.757M12.001 12l5.243 5.243', 24);   // (Iconoir xmark)

  let items = [];   // asins, in the order the books were added
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    items = (Array.isArray(saved) ? saved : Object.keys(saved)).filter((a, i, all) => cards.has(a) && all.indexOf(a) === i);
  } catch (e) { items = []; }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* (private window: the cart lasts this visit) */ } };

  const book = a => { const c = cards.get(a); return { title: c.dataset.title, cover: c.dataset.cover, price: +c.dataset.price }; };
  const face = (btn, on, title) => {   // the card's toggle: its words and disc icons for each state (his roll shows the second on hover)
    const [t1, t2] = btn.querySelectorAll('.btn__t'), [i1, i2] = btn.querySelectorAll('.btn__disc svg');
    t1.textContent = on ? 'Added' : 'Add to cart'; t2.textContent = on ? 'Remove' : 'Add to cart';
    i1.outerHTML = on ? TICK : PLUS; i2.outerHTML = on ? CROSS : PLUS;
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? `${title} is in your cart. Remove it` : `Add ${title} to your cart`);
  };
  const render = fresh => {
    const sub = items.reduce((s, a) => s + book(a).price, 0), n = items.length;
    cards.forEach((c, a) => {
      const on = items.includes(a), btn = c.querySelector('.gsb-add__btn');
      if ((btn.getAttribute('aria-pressed') === 'true') !== on) face(btn, on, c.dataset.title);
      c.classList.toggle('is-in', on);
    });
    list.innerHTML = items.map(a => {
      const b = book(a);
      return `<li class="gsb-ci${a === fresh && !still() ? ' is-new' : ''}" data-asin="${a}"><img class="gsb-ci__cv" src="${esc(b.cover)}" alt="" width="30" height="40" decoding="async">`
        + `<span><b class="gsb-ci__t">${esc(b.title)}</b><span class="gsb-ci__p">${rupees(b.price)}</span></span>`
        + `<button type="button" class="gsb-ci__x" aria-label="Remove ${esc(b.title)} from your cart">${XMARK}</button></li>`;
    }).join('');
    list.hidden = !n; empty.hidden = !!n; sum.hidden = !n;
    count.textContent = n; count.classList.toggle('is-zero', !n);
    count.setAttribute('aria-label', `${n} book${n === 1 ? '' : 's'}`);
    total.textContent = rupees(sub);
    if (n) {
      go.href = 'https://www.amazon.in/gp/aws/cart/add.html?' + items.map((a, i) => `ASIN.${i + 1}=${a}&Quantity.${i + 1}=1`).join('&');
      go.setAttribute('aria-disabled', 'false'); go.removeAttribute('tabindex');
    } else {
      go.setAttribute('href', '#'); go.setAttribute('aria-disabled', 'true'); go.tabIndex = -1;
    }
    if (bar) {
      bar.hidden = !n || !narrow.matches;
      barN.textContent = n; barT.textContent = `${n} book${n === 1 ? '' : 's'} in your cart`; barS.textContent = rupees(sub);
      document.body.classList.toggle('gsb-bar-on', !bar.hidden);
    }
    return { n, sub };
  };
  const pop = () => { if (still()) return; [count, barN].filter(Boolean).forEach(el => { el.classList.remove('is-pop'); void el.offsetWidth; el.classList.add('is-pop'); }); };
  const toggle = (a, on) => {
    if (on === items.includes(a)) return;
    items = on ? [...items, a] : items.filter(x => x !== a);
    keep();
    const { n, sub } = render(on ? a : null);
    if (on) pop();
    live.textContent = `${book(a).title} ${on ? 'added to' : 'removed from'} your cart. ${n} book${n === 1 ? '' : 's'}, ${rupees(sub)}.`;
  };

  document.addEventListener('click', e => {
    const add = e.target.closest('.gsb-add__btn');
    if (add) {
      const c = add.closest('.gsb-card'); if (!c || !c.dataset.price) return;
      toggle(c.dataset.asin, add.getAttribute('aria-pressed') !== 'true');
      return;
    }
    const x = e.target.closest('.gsb-ci__x');
    if (!x) return;
    const li = x.closest('.gsb-ci'), next = li.nextElementSibling || li.previousElementSibling, nextA = next && next.dataset.asin;
    toggle(li.dataset.asin, false);
    const to = nextA && list.querySelector(`[data-asin="${nextA}"] .gsb-ci__x`);   // (focus stays in the cart: the next row's remove, or the heading)
    (to || $('gsbCartH')).focus();
  });
  go.addEventListener('click', e => { if (go.getAttribute('aria-disabled') === 'true') e.preventDefault(); });
  $('gsbCartH').tabIndex = -1;

  // ---------- the sheet: opens from the bar; the overlay, the × and Esc close it; Tab stays inside; focus goes back to the bar
  let back = null;
  const openSheet = () => {
    if (!sheet || !sheet.hidden) return;
    back = document.activeElement; sheet.hidden = false; barBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    sheet.querySelector('.gsb-sheet__x').focus();
  };
  const closeSheet = () => {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true; barBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    const to = back && document.contains(back) && back.offsetParent ? back : (!bar.hidden ? barBtn : null);
    if (to) to.focus();
  };
  if (sheet) {
    barBtn.setAttribute('aria-expanded', 'false');
    barBtn.addEventListener('click', openSheet);
    sheet.addEventListener('click', e => { if (e.target.closest('[data-sheet-close]')) closeSheet(); });
    document.addEventListener('keydown', e => {
      if (sheet.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (e.key !== 'Tab') return;
      const f = [...sheet.querySelectorAll('button:not([disabled]), a[href]:not([aria-disabled="true"]), [tabindex="-1"]#gsbCartH')].filter(el => el.offsetParent);
      const tab = f.filter(el => el.tabIndex >= 0); if (!tab.length) return;
      const i = tab.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); tab[tab.length - 1].focus(); }
      else if (!e.shiftKey && i === tab.length - 1) { e.preventDefault(); tab[0].focus(); }
    });
  }
  // the cart's home follows the width: the side column on desktops, the sheet below 1000px
  const place = () => {
    if (narrow.matches && sheetBd) { if (box.parentElement !== sheetBd) sheetBd.append(box); }
    else if (side && box.parentElement !== side) { closeSheet(); side.append(box); }
    render(null);
  };
  if (narrow.addEventListener) narrow.addEventListener('change', place);
  place();
})();

/* Phones: each subject's books are Abhishek's swipe row (.cf-rail, css/course-finder-abhi.css under 561px) with the site's dots under it
   (user 2026-12-02, "adapt this design to the postal books mobile version too"). The dot of the card at the row's start is marked
   (aria-current, which draws it as the long pill); a tap on a dot brings its card in. Books hidden by the search lose their dots, and a row
   with one book or none shows no dots. */
(() => {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rails = [...document.querySelectorAll('.gsb-cat .cf-rail')].map(rail => {
    const grid = rail.querySelector('.cf-grid'), box = rail.querySelector('.cf-rail__dots');
    const cards = [...grid.querySelectorAll('.gsb-card')], dots = [...rail.querySelectorAll('.cf-rail__dots button')];
    let raf = 0;
    const shown = () => cards.map((c, i) => [c, dots[i]]).filter(([c]) => !c.hidden);
    const mark = () => {
      raf = 0;
      const vis = shown(); if (!vis.length) return;
      const pad = parseFloat(getComputedStyle(grid).scrollPaddingInlineStart) || 0, x0 = grid.getBoundingClientRect().left + pad;
      let cur = vis[0];
      vis.forEach(pair => { if (pair[0].getBoundingClientRect().left - x0 < pair[0].offsetWidth / 2) cur = pair; });
      if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2) cur = vis[vis.length - 1];
      dots.forEach(d => { if (d === cur[1]) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    };
    const sync = () => {
      cards.forEach((c, i) => { if (dots[i]) dots[i].hidden = c.hidden; });
      box.hidden = shown().length < 2;
      mark();
    };
    grid.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(mark); }, { passive: true });
    dots.forEach((d, i) => d.addEventListener('click', () => {
      const c = cards[i]; if (!c || c.hidden) return;
      const pad = parseFloat(getComputedStyle(grid).scrollPaddingInlineStart) || 0;
      grid.scrollTo({ left: grid.scrollLeft + c.getBoundingClientRect().left - grid.getBoundingClientRect().left - pad, behavior: still() ? 'auto' : 'smooth' });
    }));
    return sync;
  });
  const q = document.getElementById('gsbQ');
  const all = () => rails.forEach(sync => sync());
  if (q) q.addEventListener('input', all);
  document.addEventListener('click', e => { if (e.target.closest('#gsbClear, #gsbClear2, #gsbQx')) requestAnimationFrame(all); });
  addEventListener('resize', all);
  all();
})();
