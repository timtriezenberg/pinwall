/* Small helpers for the Pink Moose look. They only touch what is on screen: nothing here reads or writes the boards. */
(() => {
  'use strict';
  const root = document.documentElement, $ = s => document.querySelector(s), items = $('#items');

  /* board tiles keep their saved colour; on screen it becomes the nearest colour of this palette */
  const seen = new Map();
  function family(hex) {
    if (seen.has(hex)) return seen.get(hex);
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    let h = 0; if (d) h = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
    let f;
    if (d < .09) f = l > .72 ? 'cream' : l > .24 ? 'pink' : 'navy'; /* untouched grey tiles are Pink Moose pink */
    else if (l < .16) f = 'navy';
    else if (h < 14 || h >= 350) f = l > .74 ? 'pink' : 'red';
    else if (h < 34) f = 'rust';
    else if (h < 58) f = 'gold';
    else if (h < 150) f = 'olive';
    else if (h < 200) f = l > .66 ? 'sky' : 'teal';
    else if (h < 262) f = l > .62 ? 'sky' : 'teal';
    else if (h < 292) f = 'plum';
    else f = s < .2 ? 'cream' : 'pink';
    seen.set(hex, f); return f;
  }
  function dress(el) {
    for (const bx of el.querySelectorAll('.bx:not([data-pm])')) { const m = /#[0-9a-f]{6}/i.exec(bx.getAttribute('style') || ''); bx.dataset.pm = m ? family(m[0].toLowerCase()) : 'pink'; }
    for (const b of el.querySelectorAll('.td-r>b')) if (b.textContent.endsWith(':')) b.textContent = b.textContent.slice(0, -1);
  }
  new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) dress(n); }).observe(items, { childList: true, subtree: true });
  dress(items);

  /* the star lands when something is ticked off */
  document.addEventListener('click', e => {
    const c = e.target.closest && e.target.closest('.chk'); if (!c) return;
    const row = c.closest('li,.wk'), card = c.closest('.card'); if (!row || row.classList.contains('done')) return;
    const id = card && card.dataset.id, i = c.dataset.i;
    setTimeout(() => {
      const now = id ? document.querySelector(`.card[data-id="${CSS.escape(id)}"] .chk[data-i="${i}"]`)?.closest('li.done') : row.isConnected && row.classList.contains('done') ? row : null;
      if (now) { now.classList.add('pmpop'); setTimeout(() => now.classList.remove('pmpop'), 700); }
    }, 30);
  }, true);

  /* the phone's status bar matches the bar under it */
  if (root.classList.contains('iphone')) {
    const paint = () => { const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; document.querySelectorAll('meta[name=theme-color]').forEach(m => { m.content = dark ? '#181415' : '#fffdf8'; }); };
    new MutationObserver(() => setTimeout(paint)).observe(root, { attributes: true, attributeFilter: ['data-theme'] }); paint();
    const t = $('#mtitle'), up = $('#mup'); const home = () => t.classList.toggle('pmhome', up.hidden);
    new MutationObserver(home).observe(up, { attributes: true, attributeFilter: ['hidden'] }); home();
  }

  /* lines meet the cards at their final size once the lettering has loaded */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => dispatchEvent(new Event('resize')));
})();
