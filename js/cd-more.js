/* "Show more" under a folded block, as Udemy's course description (user 2026-12-01): the block (.is-clamped, css/cd-sticky.css) shows its
   first part fading out; the link opens it all and reads "Show less", which folds it again and brings its top back into view. A block
   short enough to show whole needs no link. Markup: .tools/course-detail-v1/included_more.py */
(() => {
  document.querySelectorAll('[data-more-for]').forEach((btn) => {
    const box = document.getElementById(btn.dataset.moreFor); if (!box) return;
    const label = btn.querySelector('.cd-more__t');
    const fits = () => { const was = box.classList.contains('is-clamped'); box.classList.add('is-clamped');
      const short = box.scrollHeight <= box.clientHeight + 4; if (!was) box.classList.remove('is-clamped'); return short; };
    if (fits()) { box.classList.remove('is-clamped'); btn.hidden = true; return; }
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      box.classList.toggle('is-clamped', !open);
      btn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Show less' : 'Show more';
      if (!open) { const top = box.getBoundingClientRect().top; if (top < 0) box.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    });
  });
})();
