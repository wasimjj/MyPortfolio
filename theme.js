// Theme switcher and pointer light, on every page. The saved theme is applied by a line in the page head, before the first paint.
{
  const root = document.documentElement, dock = document.querySelector('.dock');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const inputs = [...dock.querySelectorAll('input')];

  const mark = () => {
    const i = Math.max(0, inputs.findIndex((x) => x.value === root.dataset.theme));
    inputs[i].checked = true;
    dock.style.setProperty('--at', i);
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
  };
  const apply = (name) => {
    root.dataset.theme = name;
    mark();
    dispatchEvent(new CustomEvent('themechange', { detail: name }));
  };
  let last = 0;
  dock.addEventListener('change', (e) => {
    const name = e.target.value, box = e.target.closest('label').getBoundingClientRect(), run = ++last;
    try { localStorage.theme = name; } catch { /* private mode: the theme then lasts for this page only */ }
    if (!document.startViewTransition || still.matches) return apply(name);
    root.style.setProperty('--cx', `${box.x + box.width / 2}px`);
    root.style.setProperty('--cy', `${box.y + box.height / 2}px`);
    root.classList.add('theming');
    const change = document.startViewTransition(() => apply(name));
    change.ready.catch(() => {});
    change.finished.finally(() => { if (run === last) root.classList.remove('theming'); });
  });
  addEventListener('storage', (e) => { if (e.key === 'theme' && inputs.some((x) => x.value === e.newValue)) apply(e.newValue); });
  addEventListener('pageshow', (e) => { if (!e.persisted) return; let saved; try { saved = localStorage.theme; } catch { return; } if (saved && saved !== root.dataset.theme) apply(saved); });
  mark();
  // Out of the way while reading: only the three swatches stay, and names come back on hover or focus.
  const shrink = () => dock.classList.toggle('compact', scrollY > 120);
  addEventListener('scroll', shrink, { passive: true }); shrink();

  // The light follows the pointer with a delay. The loop ends as soon as it has caught up.
  if (matchMedia('(hover: hover)').matches && !still.matches) {
    let x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y, frame = 0;
    const step = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      root.style.setProperty('--mx', `${x.toFixed(1)}px`); root.style.setProperty('--my', `${y.toFixed(1)}px`);
      root.style.setProperty('--dx', (x / innerWidth * 2 - 1).toFixed(3)); root.style.setProperty('--dy', (y / innerHeight * 2 - 1).toFixed(3));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    addEventListener('pointermove', (e) => {
      if (['blueprint', 'clay'].includes(root.dataset.theme)) return;
      tx = e.clientX; ty = e.clientY; root.style.setProperty('--glow', 1);
      frame ||= requestAnimationFrame(step);
    }, { passive: true });
    document.addEventListener('pointerleave', () => root.style.setProperty('--glow', 0));
  }
}
