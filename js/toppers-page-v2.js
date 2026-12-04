/* The Toppers page (toppers.html, branch kevin-toppers). Three kinds of toppers, as in the live site's Toppers menu (user 2026-11-25,
   "there are 3 toppers categories, you can show this in the tab"): CSE toppers, IFoS toppers and toppers' answer sheets, picked with
   the category tabs in the hero; each is then browsed year by year with the year tray (user 2026-11-25, "browse by year").
   Data: js/data/toppers-live.js (CSE, local photos) and js/data/toppers-extra.js (IFoS and the answer sheets, files on the live CDN).
   The choice is kept in the address (#cse/2024, #ifos/2023, #sheets/2025; the older #year=2024 still works) so it can be shared. */
(() => {
  const D = window.TOPPERS_LIVE, X = window.TOPPERS_EXTRA || { ifos: [], sheets: [], cdn: '' }; if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PHOTO = 'assets/img/toppers/';
  const cdn = f => !f ? '' : /^https?:/.test(f) ? f : X.cdn + f;

  // (Toppers' Answer Sheets was a third category; removed 2026-11-25 at the user's request, "remove this". Its data stays in
  // js/data/toppers-extra.js, and the card and layout code for it below is unused for now)
  const CATS = {
    cse: { label: 'CSE Toppers', chip: 'UPSC CSE results', exam: 'UPSC CSE',
      people: D.rows.map(([y, rank, name, prog, , file, cut]) => ({ y, rank, name, prog, photo: PHOTO + file, cut: cut ? PHOTO + cut : '' })) },
    ifos: { label: 'IFoS Toppers', chip: 'UPSC IFoS results', exam: 'UPSC IFoS',
      people: X.ifos.map(([y, rank, name, prog, photo]) => ({ y, rank, name, prog, photo: cdn(photo), cut: '' })) },
  };
  Object.values(CATS).forEach(c => { c.years = [...new Set(c.people.map(p => p.y))].sort((a, b) => b - a); });
  const byYear = (c, y) => c.people.filter(p => p.y === y).sort((a, b) => a.rank - b.rank);

  // programmes as one plain line under the name (user 2026-11-25, "the course name should not be inside a badge"), the courses
  // separated by middle dots; "IGP" / "Interview Guidance Program" read as Interview Guidance; the small cards cut it at two lines
  const tags = prog => !prog ? [] : prog.split(/,(?![^(]*\))|\s&\s/).map(t => t.trim().replace(/^&\s*/, ''))
    .filter(Boolean).map(t => /^IGP$|^Interview Guidance Program(me)?$/i.test(t) ? 'Interview Guidance' : t);
  const tagList = (prog, clamp) => {
    const t = tags(prog); if (!t.length) return '';
    return `<p class="tp-prog${clamp ? ' tp-prog--clamp' : ''}"${clamp ? ` title="${esc(t.join(', '))}"` : ''}>${t.map(esc).join('<span aria-hidden="true"> · </span><span class="vh">, </span>')}</p>`;
  };
  const within = max => [10, 20, 30, 50, 100, 1000].find(n => max <= n);

  // V1's crest shield (user 2026-11-25, "use this shield design", from the Toppers lab): a cut-out portrait (CSE 2025) rises out of
  // cut-outs that stop at the chest (user 2026-12-01, "we need to figure out a way to fix this issue"): 24 of the 2025 diamond-reel
  // cut-outs end between 44% and 86% of the picture, fading out, and the shield's colour showed under them; they are framed like the
  // older photos (.is-boxed), on white (.is-faded), so the fade runs into white. Measured from the pictures' own transparency, 2026-12-01
  const FADED = new Set(['11-yashaswi-raj-vardhan', '19-nisar-dishant-amrutlal', '13-ananya-sharma', '48-aniket-ranjan', '31-aryan-yadav', '27-vikas', '25-bhavika-chopra', '12-akshit-bhardwaj', '15-simrandeep-kaur', '16-monika-srivastava', '41-sudipa-dutta', '18-sruthii-r', '35-vaibhavi-agrawal', '37-sakshi-jain', '40-diksha-rai', '38-deepanshu-jindal', '22-geetika-arora', '44-deeksha-chourasiya', '36-deepali-mahto', '21-shubham-singh', '43-rupal-jaiswal', '46-shambhavi-tiwari', '23-jeenu-sri-jaswanth-chandra', '33-mayank-purohit']);
  const fadedName = (p) => p.cut && FADED.has((p.cut.split('/').pop() || '').replace(/\.(png|webp)$/, '')) ? p.cut.split('/').pop().replace(/\.(png|webp)$/, '') : null;
  // (V2, user 2026-12-01 "from rank 11 lets use a dummy image for rest of all the toppers": AIR 11 and below show the dummy portrait,
  // a cut-out, until their real photos come)
  // (and every topper from 2024 back, CSE and IFoS, user the same day "from 2024 use dummy image for all")
  const DUMMY = 'assets/img/toppers/portrait/placeholder-man.webp', dummy = (p) => p.rank >= 11 || p.y <= 2024;
  const imgCls = (p) => dummy(p) ? '' : !p.cut ? ' class="is-boxed"' : fadedName(p) ? ' class="is-boxed is-faded"' : '';
  // (each of them cropped to the person, head to where the fade ends, so the face fills the panel: portrait/2025-diamond-fit)
  const imgSrc = (p) => dummy(p) ? DUMMY : fadedName(p) ? `assets/img/toppers/portrait/2025-diamond-fit/${fadedName(p)}.png` : (p.cut || p.photo);
  // the shield; a photo with its own background sits framed in the orange field instead (.is-boxed)
  const shield = p => `<div class="tp-shield"><span class="tp-shield__gem" aria-hidden="true"></span>
      <span class="tp-shield__pic"><img${imgCls(p)} src="${esc(imgSrc(p))}" alt="${esc(p.name)}" loading="lazy" decoding="async"></span></div>`;
  const card = (c, p, big) => `<li class="tp-card${big ? ' tp-card--big' : ''}">
      ${shield(p)}
      <p class="tp-card__air"><small>AIR</small> ${p.rank}</p>
      <h3 class="tp-card__name">${esc(p.name)}<span class="vh">, All India Rank ${p.rank}, ${c.exam} ${p.y}</span></h3>
      ${tagList(p.prog, !big)}
    </li>`;
  // ---------- the spotlight + name list (user 2026-11-25, the staging homepage's Toppers record as the reference, "spotlight + list"):
  // inside an open-top orange bracket, the chosen topper large on the left (the shield on a silver laurel, then AIR, name and
  // programmes) and every topper of the year in a scrolling list on the right; the spotlight steps down the list by itself (a thin bar
  // fills on the current row; held while the pointer is over the panel, the page is hidden or the panel is off screen); choosing a
  // row shows that topper. Phones: no spotlight, the rows carry a small round photo instead ----------
  // the reel (user 2026-11-25, "lets use this approach", above the spotlight): every topper of the year as a running row of shields
  // with AIR, name and programme under each, as the homepage's 2025 reel; it can be dragged, holds under the pointer, and choosing a
  // shield shows that topper in the spotlight below
  // the shields take the Batches card colours in turn, as the homepage's Toppers since Abhishek's 9cefb6e (user 2026-11-25, "in the
  // home page we have updated the bg colour for the topper, lets make those changes in our toppers page too")
  const TONES = ['gs', 'pre'];   // orange and mustard in turn, as the homepage since ca9eef1 (user 2026-11-25, "use alternating colour like these")
  // every AIR 1 stands on the gold laurel wreath, as in the AIR 1 row above (user 2026-11-25, "all the AIR 1 should have a wreath")
  // (V2, user 2026-12-01 "it should also mention the course they have taken", then "Placeholder line": the live site lists courses only
  // from 2023 on, so a topper without one shows this placeholder, grey and in italics as V1's AIR 1 row did, until the real course comes)
  const PROG_TBC = 'Course details coming soon';
  const reelItem = (p, i) => `<li class="tp-ri${p.rank === 1 ? ' tp-ri--one' : ''}" data-i="${i}"><div class="tp-ri__b">
      <div class="tp-shield tp-shield--${TONES[i % TONES.length]}">${p.rank === 1 ? '<span class="tp-a1__laurel" aria-hidden="true"></span>' : ''}<span class="tp-shield__gem" aria-hidden="true"></span><span class="tp-shield__pic"><img${imgCls(p)} src="${esc(imgSrc(p))}" alt="" loading="lazy" decoding="async" draggable="false"></span></div>
      <span class="tp-card__air"><small>AIR</small> ${p.rank}</span>
      <span class="tp-ri__name">${esc(p.name)}</span>
      ${tags(p.prog).length ? `<span class="tp-ri__prog">${esc(tags(p.prog).join(' · '))}</span>` : `<span class="tp-ri__prog tp-ri__prog--tbc">${PROG_TBC}</span>`}
    </div></li>`;
  // the drum (user 2026-11-25, "a scroll effect like this", React Bits' 3D Text Reveal as the reference; our own code): the year's top
  // ten as big lines on a 3D cylinder in a pinned stretch of the page; scrolling turns the cylinder so the lines roll up into view one
  // after another, then the page moves on to the grid. A plain list for reduced motion
  // the shields themselves on the drum (user 2026-11-25, "I want this to scroll like that", the grid of toppers on the 3D Text Reveal's
  // turning cylinder): on wide screens every topper of the year stands in rows of shields around a 3D cylinder in a pinned stretch of
  // the page, and scrolling turns it so the rows roll up into view one after another (the row facing you at its natural size). Phones,
  // small tablets and years with a single row keep the plain grid, as does reduced motion
  const DRUM_GAP = 30;   // degrees between rows
  const perRow = () => innerWidth >= 1200 ? 8 : innerWidth >= 900 ? 6 : 0;
  // the drum is switched off (user 2026-11-25, "lets remove the animation"): every year shows the plain grid of shields; the drum code
  // above and below stays, unused
  const useDrum = () => false;
  const drum = (c, y, list) => {
    const k = perRow(), rows = [];
    for (let i = 0; i < list.length; i += k) rows.push(list.slice(i, i + k));
    return `
      <section class="tp-drum" style="--n:${rows.length}" data-k="${k}" aria-label="${esc(c.exam)} ${y}: ${list.length} toppers">
        <div class="tp-drum__pin"><div class="tp-drum__stage"><ol class="tp-drum__cyl">${rows.map((row, i) => `<li class="tp-drum__line" style="--i:${i}"><ul class="tp-drum__row">${row.map((p, j) => reelItem(p, i * k + j)).join('')}</ul></li>`).join('')}</ol></div></div>
      </section>`;
  };
  // the podium (user 2026-12-01, a reference drawing: "2nd rank" left, "1st rank" in the middle and higher, "3rd rank" right, the rest
  // of the year in rows of eight under it): the year's three best ranks, as the same shields; listed 1st, 2nd, 3rd for screen readers,
  // shown 2nd, 1st, 3rd (css order); the grid below starts from the 4th
  // (V2, user 2026-12-01: only the year's actual AIR 1, 2 and 3 stand on the podium, each in its own place; a missing rank leaves its
  // place empty, and a year with none of them has no podium; the wreath goes by rank too)
  const podium = (list) => { const top = list.filter(p => p.rank <= 3);
    return top.length ? `<ol class="tp-pod tp-pod--n${top.length}" aria-label="The year's top ranks">${top.map(p =>
      plain(reelItem(p, p.rank - 1).replace('<li class="tp-ri', `<li class="tp-pod__it tp-pod__it--${p.rank} tp-ri`), p.rank - 1)).join('')}</ol>` : ''; };
  // the podium's wreaths by place (user 2026-12-01, "add the wreath back, add the wreath as svgs"): 1st gold, 2nd silver, 3rd bronze,
  // the light SVGs (no filter effects; the full ones made the page lag); 3rd's shield in the yellow, as 2nd's ("change the bg to yellow")
  const plain = (html, i) => {
    html = html.replace(/<span class="tp-a1__laurel[^"]*" aria-hidden="true"><\/span>/g, '');
    html = html.replace(/(<div class="tp-shield tp-shield--[a-z]+">)/, `$1<span class="tp-a1__laurel tp-laurel--${['gold', 'silver', 'bronze'][i]}" aria-hidden="true"></span>`);
    return i === 2 ? html.replace(/tp-shield--[a-z]+/, 'tp-shield--pre') : html;
  };
  // (the heading sits over the year tabs, in #tpYearHead, user 2026-12-01 "can we bring the tab down"; in the list only if the slot is missing)
  const headSlot = $('#tpYearHead');
  const heading = (html) => { if (headSlot) { headSlot.innerHTML = html; return ''; } return html; };
  const record = (c, y, list) => `
      ${heading(`<p class="tp-rule"><span>${list.length} Toppers, ${c.exam} <em class="tp-rule__yr">${y}</em></span></p>`)}
      ${useDrum(list) ? drum(c, y, list) : podium(list) + (list.length > 3 ? `<div class="tp-reel"><ul class="tp-reel__track">${list.slice(3).map((p, i) => reelItem(p, i + 3)).join('')}</ul></div>` : '')}`;
  const STEP = 4500;
  let recList = [], recAt = 0, recTimer = 0;
  const recShow = (i, scroll = true) => {
    const box = panel.querySelector('.tp-rec'); if (!box || !recList.length) return;
    recAt = (i + recList.length) % recList.length; const p = recList[recAt];
    const img = box.querySelector('[data-shot]');
    img.classList.toggle('is-boxed', !p.cut); img.src = p.cut || p.photo; img.alt = p.name;
    box.querySelector('[data-r]').textContent = p.rank; box.querySelector('[data-n]').textContent = p.name;
    const t = tags(p.prog), cap = box.querySelector('[data-c]'); cap.textContent = t.join(' · '); cap.hidden = !t.length;
    const rows = [...box.querySelectorAll('.tp-row')];
    rows.forEach((r, k) => { if (k === recAt) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current'); });
    const row = rows[recAt], ol = box.querySelector('.tp-list');
    if (scroll && row && ol.scrollHeight > ol.clientHeight) {   // keep the current row in view inside the list (not the page)
      const li = row.parentElement, top = li.offsetTop, h = li.offsetHeight;
      if (top < ol.scrollTop || top + h > ol.scrollTop + ol.clientHeight) ol.scrollTo({ top: top - (ol.clientHeight - h) / 2, behavior: 'smooth' });
    }
    // the bar on the current row fills over one step (restarted)
    rows.forEach(r => r.classList.remove('is-run')); void (row && row.offsetWidth); if (row) row.classList.add('is-run');
  };
  const recRun = () => {
    clearInterval(recTimer);
    recTimer = setInterval(() => {
      const fr = panel.querySelector('.tp-frame'); if (!fr) return;
      if (document.hidden || fr.matches(':hover') || fr.classList.contains('is-off') || matchMedia('(max-width: 900px)').matches) return;
      recShow(recAt + 1);
    }, STEP);
  };
  // ---------- the reel's motion: each topper appears once (no repeating copies: user 2026-11-25, "the heading says 36 but the carousel
  // has more"). It starts with AIR 1 at the left, drifts left to the year's last topper, rests, and drifts back, and so on; it can be
  // dragged (within its two ends), and holds under the pointer, off screen or in a hidden tab; a row that fits stands still, centred ----------
  const REEL_SPEED = 38, REEL_REST = 1600;   // px a second; ms resting at each end
  let reel = null;
  const reelStart = () => {
    const box = panel.querySelector('.tp-reel'); reel = null; if (!box) return;
    // no carousel any more (user 2026-11-25, "lets not use a carousel, let the user scroll, show all the toppers"): every topper of
    // the year stands in a wrapping grid (css .tp-reel.is-wall) and the page scrolls; the moving code below is left unused
    box.classList.add('is-wall'); box.querySelector('.tp-reel__track').style.transform = ''; balance(); return;
    const track = box.querySelector('.tp-reel__track');
    const fits = track.scrollWidth <= box.clientWidth;
    box.classList.toggle('is-still', fits);
    track.style.transform = '';
    if (fits) return;
    reel = { box, track, min: box.clientWidth - track.scrollWidth, x: 0, dir: -1, restUntil: performance.now() + REEL_REST, drag: null, moved: 0, hover: false, off: false };
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (reel && reel.box === box) reel.off = !es[0].isIntersecting; }).observe(box);
    box.onpointerenter = () => { if (reel) reel.hover = true; };
    box.onpointerleave = () => { if (reel) reel.hover = false; };
  };
  addEventListener('resize', () => { if (reel) reel.min = Math.min(0, reel.box.clientWidth - reel.track.scrollWidth); });
  const clampX = x => Math.max(reel.min, Math.min(0, x));
  // the drum turns with the scroll: progress through its pinned stretch (0 at its top meeting the window's top, 1 at its bottom meeting
  // the window's bottom) maps to the cylinder's turn, from just before the first line to just after the last; eased a little
  const drumState = { cur: null, target: null };
  const drumTick = () => {
    const d = panel.querySelector('.tp-drum'); if (!d) return;
    const cyl = d.querySelector('.tp-drum__cyl'), n = +getComputedStyle(d).getPropertyValue('--n') || 1;
    if (!d.dataset.r) {   // the radius that keeps one row's height (plus a gap) between neighbouring rows
      const rowH = Math.max(...[...cyl.children].map(li => li.offsetHeight));
      d.dataset.r = Math.round((rowH + 36) / (DRUM_GAP * Math.PI / 180));
      cyl.style.setProperty('--r', `${d.dataset.r}px`);
    }
    const r = d.getBoundingClientRect(), span = r.height - innerHeight;
    const p = span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0;
    // no empty stretch at either end (user 2026-11-25, "fix the gap"): the first row faces you as the drum pins, the last as it lets go
    const from = 0, to = (n - 1) * DRUM_GAP, target = from + p * (to - from);
    drumState.cur = drumState.cur === null || Math.abs(drumState.cur - target) > 400 ? target : drumState.cur + (target - drumState.cur) * .14;
    cyl.style.transform = `translateZ(-${d.dataset.r}px) rotateX(${drumState.cur.toFixed(2)}deg)`;
    // each row fades as it turns away from the front
    cyl.querySelectorAll('.tp-drum__line').forEach(li => {
      const a = Math.abs(+li.style.getPropertyValue('--i') * DRUM_GAP - drumState.cur);
      li.style.opacity = Math.max(0, 1 - a / (DRUM_GAP * 2.1)).toFixed(3);
    });
  };
  // the layout (drum or grid, shields a row) depends on the window's width: redrawn when that changes enough
  // balanced rows (user 2026-11-25, "try to balance the layouts if the number of the toppers are low"): rather than full rows and a
  // lone straggler (8 as 7 + 1), the year's shields are spread over the fewest rows that hold them, as evenly as they go (8 as 4 + 4,
  // 13 as 7 + 6, 38 as 7 7 6 6 6 6); a zero-height break item (li.tp-br) ends each row. Worked out again when the window is resized
  const balance = () => panel.querySelectorAll('.tp-reel.is-wall .tp-reel__track').forEach(track => {   // (V2: every year's grid)
    track.querySelectorAll('.tp-br').forEach(b => b.remove());
    const items = [...track.querySelectorAll('.tp-ri')], n = items.length; if (!n) return;
    const gx = parseFloat(getComputedStyle(track).columnGap) || 0, w = items[0].getBoundingClientRect().width;
    // eight a row at most (review 2026-11-26, "every row should have 8 toppers only"): full rows of eight, the rest centred on the
    // last row; fewer a row only where eight don't fit the window
    const fit = Math.max(1, Math.floor((track.clientWidth + gx + 1) / (w + gx))), k = Math.min(8, fit);   // (+1: rounding grace)
    for (let at = k; at < n; at += k) {
      const br = document.createElement('li'); br.className = 'tp-br'; br.setAttribute('aria-hidden', 'true'); items[at - 1].after(br);
    }
  });
  let balRaf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(balRaf); balRaf = requestAnimationFrame(balance); });
  let lastK = perRow();
  addEventListener('resize', () => { const k = perRow(); if (k !== lastK) { lastK = k; show(cur, curY); } });
  let last = 0;
  const tick = t => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) drumTick();
    const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    if (reel && !reel.drag && !reel.hover && !reel.off && !document.hidden && t >= reel.restUntil && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reel.x += reel.dir * REEL_SPEED * dt;
      if (reel.x <= reel.min || reel.x >= 0) { reel.dir *= -1; reel.restUntil = t + REEL_REST; }   // rest at the end, then turn back
    }
    if (reel) { reel.x = clampX(reel.x); reel.track.style.transform = `translate3d(${reel.x.toFixed(2)}px,0,0)`; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // an answer sheet card: the topper and their rank, then a link per paper (opens the PDF in a new tab)
  const PDF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>';
  const sheetCard = (c, p) => `<li class="tp-sheet">
      <p class="tp-sheet__air"><small>AIR</small> ${p.rank}</p>
      <h3 class="tp-sheet__name">${esc(p.name)}<span class="vh">, All India Rank ${p.rank}, ${c.exam} ${p.y}</span></h3>
      <ul class="tp-sheet__files">${p.files.map(f => `<li><a href="${esc(f.href)}" target="_blank" rel="noopener">${PDF}<span>${esc(f.label)}</span><span class="vh"> (PDF, opens in a new tab)</span></a></li>`).join('')}</ul>
    </li>`;

  // ---------- the category tabs (in the hero) and the year tray (sticky) ----------
  // (the CSE / IFoS tabs are out of the hero again, user 2026-11-26, "remove this"; the detached stand-in keeps the code working and
  // #ifos/2024 links still open the IFoS toppers)
  const cats = $('#tpCats') || document.createElement('div'), tabs = $('#tpYears') || document.createElement('div'), panel = $('#tpYear'), chip = $('.tp-lbl__t');
  // (the spotlight's choosing, keys and off-screen pause, wired once the panel is known)
  // dragging (pointer) and choosing (a click that didn't drag)
  panel.addEventListener('pointerdown', e => {
    if (!reel || !e.target.closest('.tp-reel')) return;
    reel.drag = { x0: e.clientX, start: reel.x }; reel.moved = 0; reel.box.classList.add('is-drag');
  });
  addEventListener('pointermove', e => { if (!reel || !reel.drag) return; const dx = e.clientX - reel.drag.x0; reel.moved = Math.max(reel.moved, Math.abs(dx)); reel.x = reel.drag.start + dx; });
  addEventListener('pointerup', () => { if (reel && reel.drag) { const r = reel; r.drag = null; r.box.classList.remove('is-drag'); setTimeout(() => { r.moved = 0; }, 0); } });
  panel.addEventListener('click', e => {
    const b = e.target.closest('.tp-ri__b'); if (!b) return;
    if (reel && reel.moved > 6) { e.preventDefault(); return; }   // it was a drag, not a choice
    recShow(+b.closest('.tp-ri').dataset.i); recRun();
  }, true);

  panel.addEventListener('click', e => { const r = e.target.closest('.tp-row'); if (r) { recShow(+r.dataset.i, false); recRun(); } });
  panel.addEventListener('keydown', e => {   // up / down arrows move along the list
    const r = e.target.closest('.tp-row'); if (!r || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault(); const rows = [...panel.querySelectorAll('.tp-row')], i = rows.indexOf(r) + (e.key === 'ArrowDown' ? 1 : -1);
    if (rows[i]) { rows[i].focus(); recShow(i); recRun(); }
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('is-off', !en.isIntersecting)));
    new MutationObserver(() => { const fr = panel.querySelector('.tp-frame'); if (fr && !fr.dataset.io) { fr.dataset.io = '1'; io.observe(fr); } }).observe(panel, { childList: true });
  }

  cats.innerHTML = Object.entries(CATS).map(([k, c]) => `<button type="button" role="tab" class="tp-cat" id="tpCat-${k}" aria-selected="false" aria-controls="tpYear" data-k="${k}">${esc(c.label)}<span class="tp-cat__from"> from Vajiram</span></button>`).join('');
  // one kind of toppers per page (user 2026-12-04, "when i switch to ifos rankes it should take me to a new page of ifos rankers"): CSE on
  // toppers.html, IFoS on ifos-toppers.html (<body data-tp-page="ifos">, made by .tools/toppers-v2/ifos_page.py)
  const PAGE = document.body.dataset.tpPage === 'ifos' ? 'ifos' : 'cse';
  const pageHref = k => (k === 'ifos' ? 'ifos-toppers-v2.html' : 'toppers-v2.html');
  let cur = PAGE, curY = 0;

  // the homepage's year tabs (user 2026-11-25, "this is how the tab should look like"): a peach tray, the years as plain labels, and an
  // orange highlight that slides to the chosen one (.tp-years__ind); each year's count is said to screen readers only
  const drawYears = () => {
    const c = CATS[cur];
    tabs.innerHTML = '<span class="tp-years__ind" aria-hidden="true"></span>' + c.years.map(y => `<button type="button" role="tab" class="tp-yr" id="tpTab${y}" aria-controls="tpYear" aria-selected="false" data-y="${y}">${y}<span class="vh">, ${byYear(c, y).length} ${c.sheets ? 'toppers with answer sheets' : 'toppers'}</span></button>`).join('');
  };
  const slide = () => { const ind = tabs.querySelector('.tp-years__ind'), b = tabs.querySelector('[aria-selected="true"]'); if (!ind || !b) return; ind.style.width = `${b.offsetWidth}px`; ind.style.transform = `translateX(${b.offsetLeft - 4}px)`; };
  addEventListener('resize', slide);
  if (document.fonts) document.fonts.ready.then(slide);
  // phones (review 2026-11-26, "optimize the toppers page for the mobile version"): the year tray scrolls sideways where its years
  // don't fit; it fades out at whichever end has more years beyond it (css .is-more-l / .is-more-r), so the hidden years are hinted at
  const edges = () => {
    const max = tabs.scrollWidth - tabs.clientWidth;
    tabs.classList.toggle('is-more-l', max > 1 && tabs.scrollLeft > 2);
    tabs.classList.toggle('is-more-r', max > 1 && tabs.scrollLeft < max - 2);
  };
  tabs.addEventListener('scroll', edges, { passive: true });
  addEventListener('resize', edges);

  // ---------- V2: every year, one after another (user 2026-12-01, "instead of a tab we will be showing the entire year by scroll", the
  // reference vajiramandravi.com/ias-selections-from-vajiram): CSE 2025 to 2016, then IFoS; each year its ruled heading, its podium and the
  // rest in rows of eight (as each year looked in V1); Topper talks right after the CSE 2025 toppers
  const blockId = (k, y) => `tp-${k}-${y}`;
  // (phones, user 2026-12-01 "lets keep the top 3 as same and the rest like this": AIR 4 and lower as the homepage's toppers list, a row
  // each with the round photo, the AIR pill and the name; css shows the list or the grid by width)
  // (and the course under the name, user 2026-12-01 "Yes, add the course": one line, cut with … if long; the placeholder where it's unknown)
  const listItem = (p) => `<li class="tp-plist__it"><img class="tp-plist__pic" src="${imgSrc(p)}" alt="" width="40" height="40" loading="lazy" decoding="async"><span class="tp-plist__air">AIR ${p.rank}</span><span class="tp-plist__t"><b class="tp-plist__n">${esc(p.name)}</b>${tags(p.prog).length ? `<span class="tp-plist__c">${esc(tags(p.prog).join(' · '))}</span>` : `<span class="tp-plist__c tp-plist__c--tbc">${PROG_TBC}</span>`}</span></li>`;
  // phones (user 2026-12-02, "optimize toppers v2 for mobile"): a long year's list shows its first 7 rows and a "Show all N toppers" button (his
  // outline pill) under it; 2025, 2024, 2023 and IFoS 2024 ran 1,100 to 1,900px of rows each. The grid on tablets and desktops is untouched.
  const PLIST_SHOW = 7;
  const moreLabel = (open, n) => (open ? 'Show fewer' : `Show all ${n} toppers`);
  const moreBtn = (id, n) => `<button type="button" class="btn btn--outline btn--sm tp-plist__more" aria-expanded="false" aria-controls="${id}-list" data-n="${n}"><span class="btn__label"><span class="btn__t">${moreLabel(false, n)}</span><span class="btn__t" aria-hidden="true">${moreLabel(false, n)}</span></span></button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('.tp-plist__more'); if (!b) return;
    const ol = document.getElementById(b.getAttribute('aria-controls')); if (!ol) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    ol.classList.toggle('is-clamped', !open);
    b.setAttribute('aria-expanded', String(open));
    b.querySelectorAll('.btn__t').forEach(t => { t.textContent = moreLabel(open, b.dataset.n); });
    // (folding a long list back up: bring its top back into view if it has scrolled away)
    if (!open && ol.getBoundingClientRect().top < 0) ol.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  const yearBlock = (k, y) => {
    const c = CATS[k], list = byYear(c, y), id = blockId(k, y), rest = list.filter(p => p.rank > 3);   // (the grid: AIR 4 and lower)
    return `<section class="tp-yblock tp-wrap" id="${id}" aria-labelledby="${id}-h">
      <p class="tp-rule" id="${id}-h"><span>${list.length} Toppers, ${esc(c.exam)} <em class="tp-rule__yr">${y}</em></span></p>
      ${podium(list)}${rest.length ? `<div class="tp-reel is-wall"><ul class="tp-reel__track">${rest.map((p, i) => reelItem(p, i + 3)).join('')}</ul></div><ol class="tp-plist${rest.length > PLIST_SHOW ? ' is-clamped' : ''}" id="${id}-list">${rest.map(listItem).join('')}</ol>${rest.length > PLIST_SHOW ? moreBtn(id, list.length) : ''}` : ''}
    </section>`;
  };
  let drawn = false;
  const drawAll = () => {
    const kinds = [PAGE];   // (this page's kind only; was CSE then IFoS on one page)
    panel.innerHTML = kinds.map(k => CATS[k].years.map(y => yearBlock(k, y)).join('')).join('');
    // (the testimonials and Topper talks on one band after the CSE 2025 toppers, review 2026-12-01: testimonials first, as on the homepage)
    const vids = $('#videos'), stories = $('#stories'), first = panel.querySelector('.tp-yblock');
    if (first && (vids || stories)) { const band = document.createElement('div'); band.className = 'tp-talks'; if (stories) band.append(stories); if (vids) band.append(vids); first.after(band); }
    drawn = true; balance();
  };
  // a year's block brought under the nav
  const toBlock = (k, y, smooth) => {
    const el = document.getElementById(blockId(k, y)); if (!el) return;
    const nav = $('#nav'), jb = $('.tp-bar--all');   // (under the nav and the stuck year selector)
    const top = scrollY + el.getBoundingClientRect().top - ((nav && nav.getBoundingClientRect().bottom) || 76) - (jb ? jb.offsetHeight : 0) - 12;
    scrollTo({ top, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
  };
  const show = (k, y) => {
    if (!drawn) drawAll();
    cur = k; const c = CATS[k]; curY = c.years.includes(y) ? y : c.years[0];
  };

  const fromHash = () => {
    const h = location.hash, m = h.match(/^#(cse|ifos)(?:\/(\d{4}))?/), old = h.match(/year=(\d{4})/);
    // (the other kind's address goes to its own page: #ifos/2024 here opens ifos-toppers.html#ifos/2024)
    if (m && m[1] !== PAGE) { location.replace(pageHref(m[1]) + h); return [PAGE, 0]; }
    return m ? [m[1], +(m[2] || 0)] : old && PAGE === 'cse' ? ['cse', +old[1]] : [PAGE, 0];
  };
  // switching year from further down the list brings the page back to the top of the new list (user 2026-11-25, "when I switch the
  // tab at the very bottom of the toppers I should be taken to the top of the list"): the ruled line lands just under the stuck year
  // bar; nothing moves when the list's top is already in view
  const toListTop = () => {
    // (with the heading over the tabs, the page comes back to the heading, the tabs and the list's top together)
    const bar = $('.tp-bar'), under = headSlot ? (parseFloat(getComputedStyle(bar).top) || 0) + 8 : (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight + 16;
    const y = scrollY + (headSlot || panel).getBoundingClientRect().top - under;
    if (scrollY > y + 1) scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  let navMark = () => {};   // (set by the nav's Toppers menu below)
  const pick = (k, y, focus) => { const was = curY; show(k, y, focus); history.replaceState(null, '', `#${cur}/${curY}`); if (curY !== was) toListTop(); navMark(); };
  cats.addEventListener('click', e => { const b = e.target.closest('.tp-cat'); if (b && b.dataset.k !== cur) pick(b.dataset.k, 0); });
  tabs.addEventListener('click', e => { const b = e.target.closest('.tp-yr'); if (b) pick(cur, +b.dataset.y); });
  // arrow keys move along either row of tabs
  const keys = (list, i, e) => { const j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? list.length - 1 : null; return j === null ? null : Math.max(0, Math.min(list.length - 1, j)); };
  tabs.addEventListener('keydown', e => { const ys = CATS[cur].years, i = ys.indexOf(+(e.target.dataset.y || 0)); if (i < 0) return; const j = keys(ys, i, e); if (j === null) return; e.preventDefault(); pick(cur, ys[j], 'year'); });
  cats.addEventListener('keydown', e => { const ks = Object.keys(CATS), i = ks.indexOf(e.target.dataset.k); if (i < 0) return; const j = keys(ks, i, e); if (j === null) return; e.preventDefault(); pick(ks[j], 0, 'cat'); });
  // ---------- the nav's Toppers menu, back on hover (review 2026-11-26, "where is the toppers list when it hovers" / "bring it back";
  // first: "it should behave like the rest of the tabs in the nav, see how All courses
  // works"): the same full-width panel as All courses and Study materials (css/v49.css .mega; opened, closed and the page dimmed by
  // js/site-nav.js). Three numbered columns: CSE toppers (all, then the latest three years with their AIR 1), IFoS toppers (all, then each
  // year), and the AIR 1s (the decade row, then the latest three AIR 1s with their programmes); on the right the counsellor card.
  // Choosing a link switches the list (or goes to the AIR 1 row) and closes the panel. The phone drawer lists CSE and IFoS under Toppers
  const all = sel => [...document.querySelectorAll(sel)];
  const megaWrap = $('#toppersNav'), megaBtn = $('#toppersBtn'), megaTp = $('#megaTp');
  // the dropdown panels as wide as the white bar (user 2026-12-04, "the right end of the nav looks broken"): the base site sizes them from
  // 100vw, which counts this page's scrollbar, so they ran 15px past the bar; css/toppers-page-v2.css sizes them from the bar's width
  const navBar = $('#nav');
  if (navBar) {
    const navW = () => document.documentElement.style.setProperty('--tp-navw', `${navBar.offsetWidth}px`);
    navW(); if ('ResizeObserver' in window) new ResizeObserver(navW).observe(navBar); else addEventListener('resize', navW);
  }
  // (Abhishek's nav, user 2026-12-01: js/abhi-nav.js opens and shuts the panels; this shuts them after a choice)
  const megaClose = () => { if (window.abhiNav) window.abhiNav.close(); };
  // the kind of toppers being viewed is marked, in the panel and in the phone drawer
  navMark = () => all('[data-tp-k]:not([data-tp-all])').forEach(a => {   // (the section being viewed is marked, in the panel and the drawer)
    const on = a.dataset.tpK === cur;
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  const scrollUnderNav = el => {
    const nav = $('#nav'), top = scrollY + el.getBoundingClientRect().top - ((nav && nav.getBoundingClientRect().bottom) || 76) - 8;
    scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const goTo = (k, y) => { show(k, y || 0); history.replaceState(null, '', `#${k}${y ? `/${y}` : ''}`); megaClose(); toBlock(cur, curY, true); navMark(); };   // (V2: scroll to it)
  // the Toppers dropdown (user 2026-12-04, his updated nav "and add a dropdown in the toppers and show both the sections, CSE and IFOS";
  // then "no need to showcase all the toppers by year in nav show them as just 2 sections"): his wide panel, its classes read from his All
  // courses panel so the two stay alike: two numbered sections, CSE and IFoS, one row each (the toppers, the exam and its years, a count
  // chip) that goes to that section of the page (no aside: "remove this"). The phone drawer's Toppers menu (his DrawerMenu) lists the same
  // two.
  const C = CATS.cse, I = CATS.ifos;
  const yrs = c => `${c.years[c.years.length - 1]}⁠–⁠${c.years[0]}`;   // (word joiners keep the year range on one line)
  const TP_SECS = [['cse', 'CSE toppers', 'CSE Toppers from Vajiram & Ravi', `UPSC Civil Services, ${yrs(C)}`, C.people.length],
    ['ifos', 'IFoS toppers', 'IFoS Toppers from Vajiram & Ravi', `Indian Forest Service, ${yrs(I)}`, I.people.length]];
  if (megaTp) {
    const cls = sel => { const el = document.querySelector(`#mega ${sel}`); return el ? el.className : ''; };
    const K = cls('[data-mega-col] > p'), D = cls('[data-mega-col] > p > b'), UL = cls('[data-mega-col] > ul'), A = cls('[data-mega-col] li > a'),
      T = cls('[data-mega-col] li > a > span:nth-child(1)'), DS = cls('[data-mega-col] li > a > span:nth-child(2)'), N = cls('[data-mega-col] li > a > span:nth-child(3)'),
      COLS = cls('> div:first-child');
    const plain = COLS.split(' ').filter(c => !/grid-cols/.test(c)).join(' ');   // (his panel's padding; the columns are the Toppers panel's own: css)
    const sec = (i, [k, kick, title, line, n]) => `<section class="cu:relative cu:pr-3.5" data-mega-col>
        <p class="${K}"><b class="${D}">${String(i + 1).padStart(2, '0')}</b>${esc(kick)}</p>
        <ul class="${UL}"><li><a class="${A}" href="${pageHref(k)}${k === 'cse' ? '#cse' : ''}" data-tp-k="${k}" data-mega-close><span class="${T}">${esc(title)}</span><span class="${DS}">${esc(line)}</span><span class="${N}">${n} ranks</span></a></li></ul></section>`;
    // (his aside with the totals and "View all toppers" was taken out: user 2026-12-04, "remove this")
    megaTp.innerHTML = `<div class="${plain} tp-megatp__in">${TP_SECS.map((x, i) => sec(i, x)).join('')}</div>`;
  }
  const tpDm = $('[data-tp-dm]');
  if (tpDm) {
    const dcls = sel => { const el = document.querySelector(`#dm-courses ${sel}`); return el ? el.className : ''; };
    const SA = dcls('section a');
    tpDm.innerHTML = `<ul class="cu:m-0 cu:p-0 cu:list-none tp-dm__list">${TP_SECS.map(([k, kick, , , n]) =>
      `<li><a class="${SA}" href="${pageHref(k)}${k === 'cse' ? '#cse' : ''}" data-tp-k="${k}">${esc(kick.replace('toppers', 'Toppers'))} <span class="tp-dm__n">· ${n} ranks</span></a></li>`).join('')}</ul>`;
  }
  document.addEventListener('click', e => {
    const go = e.target.closest('[data-tp-go="air1"]');
    if (go) { e.preventDefault(); megaClose(); const s = $('.tp-air1'); if (s) scrollUnderNav(s); return; }
    const a = e.target.closest('[data-tp-k]'); if (!a) return;
    if (a.dataset.tpK !== PAGE) return;   // (the other kind lives on its own page: the link goes there)
    e.preventDefault(); goTo(a.dataset.tpK, +a.dataset.tpY || 0);
  });
  // (All courses: a mouse click goes to the course finder in js/abhi-nav.js, as in his nav)
  const fromAddress = (smooth) => { show(...fromHash()); navMark(); if (/^#(cse|ifos)/.test(location.hash)) toBlock(cur, curY, smooth); };   // (V2)
  addEventListener('hashchange', () => fromAddress(true));
  fromAddress(false);

  // ---------- V2: the sticky year selector (review 2026-12-01, "need sticky year selector"): the page's year tray with every year, CSE
  // 2025 to 2016, then the IFoS years; it sticks under the nav while the years go by (the stuck / gone handling below). A year scrolls
  // the page to it; the orange highlight follows the year being read as the page scrolls; where the tray is too narrow it scrolls
  // sideways and keeps the year being read in view
  const jump = $('#tpYearsAll');
  if (jump) {
    // (the CSE years only: the IFoS years out of the tray, user 2026-12-01 "remove this"; the IFoS blocks stay on the page)
    const kinds = [PAGE];   // (this page's years: CSE here, IFoS on its own page)
    jump.innerHTML = '<span class="tp-years__ind" aria-hidden="true"></span>' + kinds.map((k, n) => (n ? '<span class="tp-years__sep" aria-hidden="true"></span>' : '') +
      CATS[k].years.map(y => `<a class="tp-yr" href="#${k}/${y}" data-k="${k}" data-y="${y}">${k === PAGE ? '' : `<span class="tp-yr__k">${esc(CATS[k].label.split(' ')[0])}</span>`}${y}<span class="vh">, ${esc(CATS[k].exam)}, ${byYear(CATS[k], y).length} toppers</span></a>`).join('')).join('');
    const links = [...jump.querySelectorAll('.tp-yr')], ind = jump.querySelector('.tp-years__ind'), jbar = jump.closest('.tp-bar');
    const blocks = links.map(a => document.getElementById(blockId(a.dataset.k, +a.dataset.y)));
    let on = null, hold = 0;
    const mark = (a, force) => {
      if (!a || (a === on && !force)) return;
      if (on) on.removeAttribute('aria-current');
      on = a; a.setAttribute('aria-current', 'true');
      ind.style.width = `${a.offsetWidth}px`; ind.style.transform = `translateX(${a.offsetLeft - 4}px)`;
      const max = jump.scrollWidth - jump.clientWidth;
      if (max > 1) jump.scrollTo({ left: Math.max(0, Math.min(max, a.offsetLeft - (jump.clientWidth - a.offsetWidth) / 2)), behavior: jump.classList.contains('is-ready') ? 'smooth' : 'auto' });
    };
    // (the year being read: the last one whose block has come up to 40px under the stuck selector)
    const spy = () => {
      if (performance.now() < hold) return;
      const nav = $('#nav'), line = ((nav && nav.getBoundingClientRect().bottom) || 76) + jbar.offsetHeight + 40;
      let i = 0; blocks.forEach((b, k) => { if (b && b.getBoundingClientRect().top <= line) i = k; });
      mark(links[i]);
    };
    let raf = 0;
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, { passive: true });
    addEventListener('scrollend', () => { hold = 0; spy(); });
    addEventListener('resize', () => { mark(on, true); spy(); });
    if (document.fonts) document.fonts.ready.then(() => mark(on, true));
    jump.addEventListener('click', e => {
      const a = e.target.closest('.tp-yr'); if (!a) return;
      e.preventDefault(); mark(a); hold = performance.now() + 1200;   // (the highlight goes straight to the year, not through the ones passed)
      goTo(a.dataset.k, +a.dataset.y);
    });
    // (the tray's ends fade where more years lie beyond them, as V1's tray on phones)
    const jedges = () => { const max = jump.scrollWidth - jump.clientWidth; jump.classList.toggle('is-more-l', max > 1 && jump.scrollLeft > 2); jump.classList.toggle('is-more-r', max > 1 && jump.scrollLeft < max - 2); };
    jump.addEventListener('scroll', jedges, { passive: true }); addEventListener('resize', jedges);
    spy(); jedges(); requestAnimationFrame(() => jump.classList.add('is-ready'));
  }

  // the year bar knows when it is stuck under the nav (its ground then runs up behind the nav, css .is-stuck)
  const bar = $('.tp-bar');
  if (bar) {
    // and it slides away once the footer is showing (review 2026-11-26, "when I reach the footer the year tab should be hidden"): the
    // footer is revealed from under the page, so "showing" = the page's bottom edge has risen 120px or more above the window's bottom
    const main = $('main.tp');
    const stuck = () => {
      const on = bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1;
      bar.classList.toggle('is-stuck', on);
      // (only once the list has started to pass under the bar: a short year's list, just chosen, can leave the footer in view at its
      // top on a phone, and the bar shouldn't vanish the moment a year is tapped; review 2026-11-26, mobile)
      const passing = panel.getBoundingClientRect().top < parseFloat(getComputedStyle(bar).top) + bar.offsetHeight;
      bar.classList.toggle('is-gone', on && passing && innerHeight - main.getBoundingClientRect().bottom > 120);
    };
    addEventListener('scroll', stuck, { passive: true }); addEventListener('resize', stuck); stuck();
  }

  // the hero's totals (for screen readers)
  const tot = $('#tpTotal'); if (tot) tot.textContent = CATS[PAGE].people.length;
  const span = $('#tpSpan'); if (span) span.textContent = `${CATS[PAGE].years[CATS[PAGE].years.length - 1]}–${CATS[PAGE].years[0]}`;
})();
