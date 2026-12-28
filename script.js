(() => {
  const make = (tag, props) => Object.assign(document.createElement(tag), props);

  // alert() -> toast
  const toasts = make('div', { id:'toasts' });
  toasts.setAttribute('role', 'status');
  document.body.append(toasts);
  window.alert = msg => {
    const t = make('div', { className:'toast', textContent:msg });
    toasts.append(t);
    setTimeout(() => t.remove(), 3000);
  };

  // Shimmer until each card image loads (or fails)
  const done = e => e.target.closest?.('.pc-img-wrap')?.classList.add('ok');
  document.addEventListener('load', done, true);
  document.addEventListener('error', done, true);
  document.querySelectorAll('.pc-img-wrap img').forEach(i => i.complete && done({ target:i }));

  // Pulse badge only when the count goes up
  document.querySelectorAll('.badge').forEach(b => {
    let last = +b.textContent;
    new MutationObserver(() => {
      const n = +b.textContent;
      if (n > last) { b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); }
      last = n;
    }).observe(b, { childList:true });
  });

  // Hero tag was missing its price-tag styling
  document.querySelector('.hero-tag')?.classList.add('price-tag');

  // Mobile filter bottom sheet
  const panel = document.querySelector('.filters-panel');
  const backdrop = make('div', { id:'sheetBackdrop' });
  const open = make('button', { type:'button', className:'btn-outline filter-toggle', textContent:'Filters' });
  const close = make('button', { type:'button', className:'btn-solid filter-done', textContent:'Results dekhein' });
  const sheet = show => [panel, backdrop].forEach(el => el.classList.toggle('open', show));
  document.querySelector('.results-toolbar').prepend(open);
  panel.append(close);
  document.body.append(backdrop);
  open.onclick = () => sheet(true);
  close.onclick = backdrop.onclick = () => sheet(false);
  document.addEventListener('keydown', e => e.key === 'Escape' && sheet(false));

  // Tap/click to zoom, move to pan
  const g = document.querySelector('.gallery-main'), img = g.querySelector('img');
  const pan = e => {
    const r = g.getBoundingClientRect();
    img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  };
  g.addEventListener('click', e => { pan(e); g.classList.toggle('zoom'); });
  g.addEventListener('pointermove', pan);
  new MutationObserver(() => g.classList.remove('zoom')).observe(img, { attributeFilter:['src'] });
})();
