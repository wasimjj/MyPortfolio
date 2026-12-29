// 3D view on the page about real-time systems.
import { add, wake, setPaused, isPaused } from './loop.js';
import { start, OBJECTS } from './spatial.js';

const box = document.querySelector('.viewport'), $ = (s) => box.querySelector(s), checked = (name) => $(`input[name=${name}]:checked`)?.value;
const still = document.querySelector('.still');
let draw = null, shown = '', tries = 0;
const show = () => { const o = OBJECTS[checked('view-obj')]; $('.obj-text').textContent = o.text; $('.obj-link').href = `../${o.link}`; };
const ui = {
  wire: () => checked('view-mode') === 'wire', object: () => checked('view-obj'),
  tris: (n) => { $('[data-tris]').textContent = n.toLocaleString('en'); },
  free: () => { const cam = $('input[name=view-cam]:checked'); if (cam) cam.checked = false; if (isPaused()) wake(); },
  pose: ([yaw, pitch]) => { const y = Math.round(yaw * 57.3), p = Math.round(pitch * 57.3), key = `${y} ${p}`; if (key !== shown) { shown = key; $('[data-yaw]').textContent = `${y}°`; $('[data-pitch]').textContent = `${p}°`; } },
};
function load() {
  const canvas = $('canvas'); let gone = false;
  // The graphics driver can drop a picture, for example after sleep. A fresh canvas then gets up to three more chances.
  const again = () => { if (gone) return; gone = true; draw = null; box.classList.add('failed'); if (++tries <= 3) setTimeout(() => { canvas.replaceWith(canvas.cloneNode()); load(); }, 400 * tries); };
  canvas.addEventListener('webglcontextlost', again);
  try { draw = start(canvas, ui); } catch (error) { console.warn('3D view not available:', error); draw = null; }
  if (!draw) return again();
  const mine = draw; box.classList.remove('failed'); add(canvas, mine, () => draw === mine);
}
box.addEventListener('change', (e) => {
  if (!draw) return;
  if (e.target.name === 'view-obj') { show(); draw.pick(); }
  if (e.target.name === 'view-cam') draw.camera(e.target.value);
  if (isPaused()) for (let i = 0; i < 40; i++) draw(0.05, 1);
});
const words = () => { still.textContent = isPaused() ? 'Start movement' : 'Pause movement'; };
still.addEventListener('click', () => { setPaused(!isPaused()); words(); });
words(); show(); load();
