// One animation loop for the whole page. It runs only while something animated is on screen and the tab is open.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const tasks = new Map();
let frame = 0, last = 0, paused = still.matches, scale = 1, slow = 0, quick = 0, raises = 0, sum = 0, count = 0;
export const stats = { fps: 0, ms: 0, running: false, onchange: () => {} };

const live = () => [...tasks.values()].filter((t) => t.visible && t.on());
function step(now) {
  const dt = Math.min(0.05, (now - last) / 1000), gap = now - last; last = now;
  const list = live();
  if (!list.length || paused || document.hidden) { frame = 0; stats.running = false; stats.onchange(); return; }
  const from = performance.now();
  for (const t of list) t.draw(dt, scale);
  stats.work = performance.now() - from;
  // A long gap is a page that was loading or in the background, not a slow device.
  if (gap < 250) { sum += gap; count++; }
  if (sum >= 500) {
    stats.ms = sum / count; stats.fps = Math.round(1000 / stats.ms); sum = count = 0; stats.onchange();
    // Two slow half seconds in a row: draw fewer pixels.
    slow = stats.fps < 40 ? slow + 1 : 0;
    if (slow > 1 && scale > 0.4) { scale = Math.max(0.4, scale * 0.75); slow = quick = 0; }
    // Fast again for four seconds: back to sharp, at most twice, so it cannot swing back and forth.
    quick = stats.fps > 55 && scale < 1 ? quick + 1 : 0;
    if (quick > 7 && raises < 2) { scale = 1; quick = 0; raises++; }
  }
  frame = requestAnimationFrame(step);
}
// Starts the loop, or draws a single picture when movement is off.
export function wake() {
  if (paused) { for (const t of live()) t.draw(0.001, scale); return; }
  if (!frame && live().length) { last = performance.now(); sum = count = 0; stats.running = true; stats.onchange(); frame = requestAnimationFrame(step); }
}
const seen = new IntersectionObserver((entries) => { for (const e of entries) { const t = tasks.get(e.target); if (t) t.visible = e.isIntersecting; } wake(); });

export function add(el, draw, on = () => true) { tasks.set(el, { draw, on, visible: false }); seen.observe(el); }
export const isPaused = () => paused;
export function setPaused(value) { paused = value; if (paused) { cancelAnimationFrame(frame); frame = 0; stats.running = false; stats.onchange(); } wake(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
addEventListener('themechange', () => requestAnimationFrame(wake));
let wait; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(wake, 80); });
document.addEventListener('input', () => { if (paused) wake(); });

// Sliders show their value next to the label.
export function bindRanges(root) {
  root.addEventListener('input', (e) => { if (e.target.type === 'range') e.target.closest('.range').querySelector('output').textContent = e.target.value + e.target.dataset.unit; });
  root.querySelectorAll('form').forEach((f) => f.addEventListener('submit', (e) => e.preventDefault()));
}
