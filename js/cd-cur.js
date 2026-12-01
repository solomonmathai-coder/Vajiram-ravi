/* Curriculum: one subject open at a time (user 2026-12-01, "for the accordion it should only open one at a time"). The subjects share a
   name (details name="cdCur"), which browsers that know it keep to one open; for the others, opening a subject closes the one that was
   open. */
(() => {
  const list = document.getElementById('curList'); if (!list) return;
  const subs = [...list.querySelectorAll('details.cd-syl')];
  subs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) subs.forEach(o => { if (o !== d && o.open) o.open = false; });
  }));
})();
