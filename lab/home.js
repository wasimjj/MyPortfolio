import { add, wake, stats, setPaused, isPaused, bindRanges } from './loop.js';
import { runPipeline } from './pipeline.js';
import { start as startNet } from './netcode-view.js';

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement, theme = () => root.dataset.theme;
bindRanges(document);

// --- Hero scenes: each loads when its theme is first used ---
const scenes = {}, objects = { yaw: $('[data-yaw]'), pitch: $('[data-pitch]') };
const checked = (name) => $(`input[name=${name}]:checked`)?.value;
const loaders = {
  shader: async (canvas) => (await import('./shader.js')).start(canvas, $('[data-scene=shader] form')),
  spatial: async (canvas) => {
    const { start, OBJECTS } = await import('./spatial.js');
    const show = () => { const o = OBJECTS[checked('view-obj')]; $('.obj-text').textContent = o.text; $('.obj-link').href = o.link; };
    show();
    let shown = '';
    const draw = start(canvas, {
      wire: () => checked('view-mode') === 'wire', object: () => checked('view-obj'),
      tris: (n) => { $('[data-tris]').textContent = n.toLocaleString('en'); },
      free: () => { const cam = $('input[name=view-cam]:checked'); if (cam) cam.checked = false; if (isPaused()) wake(); },
      pose: ([yaw, pitch]) => { const y = Math.round(yaw * 57.3), p = Math.round(pitch * 57.3), key = `${y} ${p}`; if (key !== shown) { shown = key; objects.yaw.textContent = `${y}°`; objects.pitch.textContent = `${p}°`; } },
    });
    if (!draw) return null;
    $('[data-scene=spatial]').addEventListener('change', (e) => {
      if (e.target.name === 'view-obj') { show(); draw.pick(); }
      if (e.target.name === 'view-cam') draw.camera(e.target.value);
      if (isPaused()) for (let i = 0; i < 40; i++) draw(0.05, 1);
    });
    return draw;
  },
};
const engine = $('[data-t=engine]');
async function scene() {
  const name = theme();
  if (name in loaders && !(name in scenes)) {
    scenes[name] = null;
    const box = $(`[data-scene=${name}]`), canvas = $('canvas', box);
    try { scenes[name] = await loaders[name](canvas); } catch (error) { console.warn('Hero scene not available:', error); }
    if (scenes[name]) { add(canvas, scenes[name], () => theme() === name && !box.classList.contains('failed')); canvas.addEventListener('webglcontextlost', () => { box.classList.add('failed'); scenes[name] = null; label(); }); }
    else box.classList.add('failed');
  }
  label();
}
// Without WebGL the drawing takes the place of the scene.
const label = () => { const name = theme(), ok = Boolean(scenes[name]); root.classList.toggle('no-gl', name in loaders && $(`[data-scene=${name}]`).classList.contains('failed')); engine.textContent = ok ? 'WebGL 2' : 'SVG'; };
addEventListener('themechange', scene);
scene();

// --- Status bar: real values, except the model latency of the demo below ---
const put = (key, value) => { const el = $(`[data-t=${key}]`); if (el.textContent !== value) el.textContent = value; };
stats.onchange = () => {
  put('fps', stats.running && stats.fps ? `${stats.fps} fps` : 'idle'); put('ms', stats.running && stats.fps ? `${stats.ms.toFixed(1)} ms` : 'idle');
  put('render', isPaused() ? 'Paused' : stats.running ? 'Active' : 'Idle');
};
const renderButton = $('.render');
const syncRender = () => { renderButton.setAttribute('aria-pressed', isPaused()); renderButton.title = isPaused() ? 'Start the moving graphics' : 'Pause the moving graphics'; root.classList.toggle('paused', isPaused()); stats.onchange(); };
renderButton.setAttribute('aria-label', 'Pause moving graphics');
renderButton.addEventListener('click', () => { setPaused(!isPaused()); syncRender(); });
syncRender();
const online = () => { put('system', navigator.onLine ? 'Online' : 'Offline'); $('[data-t=system]').classList.toggle('ok', navigator.onLine); };
addEventListener('online', online); addEventListener('offline', online); online();

// --- Drawing: a part and its connections light up together ---
const annot = $('.annot');
$$('[data-dn]').forEach((g) => {
  const key = g.dataset.dn, links = $$('[data-link]').filter((l) => l.dataset.link.split(' ').includes(key));
  const near = new Set(links.flatMap((l) => l.dataset.link.split(' ')));
  const set = (on) => { links.forEach((l) => l.classList.toggle('on', on)); $$('[data-dn]').forEach((o) => { o.classList.toggle('near', on && near.has(o.dataset.dn)); o.classList.toggle('on', on && o === g); }); if (on) annot.textContent = g.getAttribute('aria-label'); };
  g.addEventListener('pointerenter', () => set(true)); g.addEventListener('pointerleave', () => { if (document.activeElement !== g) set(false); });
  g.addEventListener('focus', () => set(true)); g.addEventListener('blur', () => set(false)); g.addEventListener('click', () => set(true));
});

// --- Project cards: light and tilt follow the pointer ---
if (matchMedia('(hover: hover)').matches) $$('.card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const b = card.getBoundingClientRect(), x = (e.clientX - b.x) / b.width, y = (e.clientY - b.y) / b.height;
    card.style.setProperty('--px', `${x * 100}%`); card.style.setProperty('--py', `${y * 100}%`);
    card.style.setProperty('--tx', (x - 0.5).toFixed(3)); card.style.setProperty('--ty', (y - 0.5).toFixed(3));
  }, { passive: true });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--tx', 0); card.style.setProperty('--ty', 0); });
});
$$('canvas[data-net]').forEach((c) => add(c, startNet(c)));

// --- Node editor ---
const board = $('#board'), nodes = $$('.pn', board), wires = $$('[data-wire]', board), panel = $('#panel');
const PLACES = { wide: [[12, 30], [32, 70], [51, 28], [70, 70], [88, 32]], tall: [[28, 9], [70, 29], [30, 50], [70, 71], [32, 91]] };
let places;
const isTall = () => board.clientWidth < 620;
let tall = isTall();
function lay() {
  const W = board.clientWidth, H = board.clientHeight;
  nodes.forEach((n, i) => { n.style.left = `${places[i][0]}%`; n.style.top = `${places[i][1]}%`; });
  wires.forEach((g, i) => {
    const a = nodes[i], b = nodes[i + 1], [ax, ay] = [places[i][0] / 100 * W, places[i][1] / 100 * H], [bx, by] = [places[i + 1][0] / 100 * W, places[i + 1][1] / 100 * H];
    const x1 = tall ? ax : ax + a.offsetWidth / 2, y1 = tall ? ay + a.offsetHeight / 2 : ay, x2 = tall ? bx : bx - b.offsetWidth / 2, y2 = tall ? by - b.offsetHeight / 2 : by;
    const reach = Math.max(36, Math.abs(tall ? y2 - y1 : x2 - x1) * 0.55);
    const d = tall ? `M${x1} ${y1}C${x1} ${y1 + reach} ${x2} ${y2 - reach} ${x2} ${y2}` : `M${x1} ${y1}C${x1 + reach} ${y1} ${x2 - reach} ${y2} ${x2} ${y2}`;
    $$('path', g).forEach((p) => p.setAttribute('d', d));
  });
}
const home = () => { tall = isTall(); places = PLACES[tall ? 'tall' : 'wide'].map((p) => [...p]); };
const place = (i, x, y) => {
  const mx = nodes[i].offsetWidth / 2 / board.clientWidth * 100 + 1, my = nodes[i].offsetHeight / 2 / board.clientHeight * 100 + 1;
  places[i] = [Math.min(100 - mx, Math.max(mx, x)), Math.min(100 - my, Math.max(my, y))]; lay();
};
home(); lay();
new ResizeObserver(() => { if (tall !== isTall()) home(); lay(); }).observe(board);
addEventListener('themechange', lay); document.fonts?.ready.then(lay);

const select = (key) => { nodes.forEach((n) => n.setAttribute('aria-pressed', n.dataset.node === key)); $$('[data-for]', panel).forEach((p) => { p.hidden = p.dataset.for !== key; }); };
nodes.forEach((n, i) => {
  n.addEventListener('click', () => select(n.dataset.node));
  n.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    const b = board.getBoundingClientRect(), dx = e.clientX - places[i][0] / 100 * b.width, dy = e.clientY - places[i][1] / 100 * b.height;
    n.setPointerCapture(e.pointerId); n.classList.add('held');
    const move = (m) => place(i, (m.clientX - dx) / b.width * 100, (m.clientY - dy) / b.height * 100);
    const end = () => { n.classList.remove('held'); n.removeEventListener('pointermove', move); n.removeEventListener('pointerup', end); n.removeEventListener('pointercancel', end); };
    n.addEventListener('pointermove', move); n.addEventListener('pointerup', end); n.addEventListener('pointercancel', end);
  });
  n.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
    if (by) { e.preventDefault(); place(i, places[i][0] + by[0], places[i][1] + by[1]); }
  });
});

const text = $('#p-text'), samples = JSON.parse(text.dataset.samples), runButton = $('#run'), state = $('#run-state'), approve = $('#approve');
const out = (key) => $(`[data-out=${key}]`, panel);
const sub = (key, words) => { $(`[data-node=${key}] .pn-sub`).textContent = words; };
const SUBS = Object.fromEntries(nodes.map((n) => [n.dataset.node, $('.pn-sub', n).textContent]));
const EMPTY = 'Press Start to see it.';
let turn = 0, result = null;
const pipe = (words, busy = false) => { put('pipeline', words); $('[data-t=pipeline]').classList.toggle('ok', !busy); };
function clear() {
  turn++; result = null; board.classList.remove('running');
  nodes.forEach((n) => { n.dataset.state = 'idle'; sub(n.dataset.node, SUBS[n.dataset.node]); });
  wires.forEach((w) => { w.dataset.state = 'idle'; });
  for (const key of ['process', 'model', 'check', 'verdict']) out(key).textContent = EMPTY;
  out('output').hidden = true; approve.hidden = true; runButton.disabled = false; runButton.textContent = 'Start'; put('latency', '0 ms'); pipe('Ready');
}
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const list = (r) => { const dl = document.createElement('dl'); dl.className = 'found-list'; for (const [k, v] of Object.entries(r.fields)) { const row = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v || 'missing'; row.className = v ? '' : 'gap'; row.append(a, b); dl.append(row); } return dl; };
function finish(by) {
  nodes[4].dataset.state = 'done'; sub('output', 'Saved'); approve.hidden = true;
  out('verdict').textContent = `Record saved. Approved by ${by}.`;
  out('output').hidden = false; out('output').textContent = JSON.stringify({ ...result.fields, approved_by: by }, null, 2);
  state.textContent = `Finished. ${result.found} of ${result.total} fields, approved by ${by}.`; pipe('Ready');
}
runButton.addEventListener('click', async () => {
  if (!text.value.trim()) { select('input'); text.focus(); state.textContent = 'The input is empty. Write a message first.'; return; }
  clear(); const mine = turn;
  runButton.disabled = true; runButton.textContent = 'Running'; board.classList.add('running'); pipe('Running', true);
  // Settings are read when their step starts, so a change during the run still counts.
  const settings = () => ({ mask: $('#p-mask').checked, need: $('#p-need').valueAsNumber });
  const source = text.value, steps = [
    ['input', 350, 'Reading the message', () => sub('input', `${source.trim().length} characters`)],
    ['process', 450, 'Cleaning the text', () => { result = runPipeline(source, settings()); out('process').textContent = result.cleaned; sub('process', $('#p-mask').checked ? 'Contacts hidden' : 'Text cleaned'); }],
    ['model', null, 'Looking for the details', () => { out('model').replaceChildren(list(result)); sub('model', `${result.found} of ${result.total} found`); }],
    ['check', 450, 'Comparing with the limit', () => { result = { ...result, auto: result.coverage >= settings().need }; out('check').textContent = `${result.coverage}% of the fields are filled. ${result.auto ? 'That is enough to save.' : `Missing: ${result.missing.join(', ')}. A person has to look.`}`; sub('check', result.auto ? `${result.coverage}%, passed` : `${result.coverage}%, needs you`); }],
  ];
  for (const [i, [key, ms, words, done]] of steps.entries()) {
    nodes[i].dataset.state = 'busy'; state.textContent = `${words}…`; if (i) wires[i - 1].dataset.state = 'done';
    const delay = ms ?? $('#p-delay').valueAsNumber;
    await pause(delay);
    if (mine !== turn) return;
    done(); if (key === 'model') put('latency', `${delay} ms`);
    nodes[i].dataset.state = key === 'check' && !result.auto ? 'wait' : 'done';
    wires[i].dataset.state = 'busy'; await pause(260);
    if (mine !== turn) return;
  }
  wires[3].dataset.state = 'done'; board.classList.remove('running'); runButton.disabled = false; runButton.textContent = 'Start again'; select('output');
  if (result.auto) return finish('rule');
  nodes[4].dataset.state = 'wait'; sub('output', 'Waiting for you'); approve.hidden = false; pipe('Waiting', true);
  out('verdict').textContent = `Not saved yet. Missing: ${result.missing.join(', ')}.`; state.textContent = 'Stopped for a person. Press Approve in the panel to save it anyway.';
});
approve.addEventListener('click', () => { finish('you'); nodes[4].focus({ preventScroll: true }); });
$('#reset').addEventListener('click', () => {
  clear(); home(); lay(); select('input'); $('#p-mask').checked = false;
  for (const [id, v] of [['#p-need', 80], ['#p-delay', 700]]) { $(id).value = v; $(id).dispatchEvent(new Event('input', { bubbles: true })); }
  sample('complete'); state.textContent = 'Ready. Select a node to change it.';
});
const sample = (key) => { text.value = samples[key]; $$('[data-sample]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sample === key)); };
$('.picks').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) sample(b.dataset.sample); });
text.addEventListener('input', () => $$('[data-sample]').forEach((b) => b.setAttribute('aria-pressed', text.value === samples[b.dataset.sample])));
clear();

// --- Skills: lines lead from the chosen skill to the projects behind it ---
const graph = $('.graph'), svg = $('svg', graph), skills = $$('[data-proof]', graph), proofs = $$('[data-key]', graph);
let chosen = skills[0];
function connect() {
  const g = graph.getBoundingClientRect(), a = chosen.getBoundingClientRect(), keys = chosen.dataset.proof.split(' ');
  proofs.forEach((p) => p.classList.toggle('on', keys.includes(p.dataset.key)));
  if (getComputedStyle(svg).display === 'none') return;
  const x1 = a.right - g.x, y1 = a.y + a.height / 2 - g.y;
  svg.replaceChildren(...keys.flatMap((k) => {
    const b = proofs.find((p) => p.dataset.key === k).getBoundingClientRect(), x2 = b.x - g.x, y2 = b.y + b.height / 2 - g.y, m = (x1 + x2) / 2;
    return ['wire', 'draw'].map((name) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('class', name); p.setAttribute('pathLength', 100); p.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`); return p; });
  }));
}
const choose = (b) => { chosen = b; skills.forEach((s) => s.setAttribute('aria-pressed', s === b)); $('.tools-out p').textContent = b.dataset.tools; connect(); };
skills.forEach((b) => { b.addEventListener('click', () => choose(b)); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && b !== chosen) choose(b); }); });
choose(chosen);
new ResizeObserver(connect).observe(graph);
addEventListener('themechange', () => requestAnimationFrame(connect)); document.fonts?.ready.then(connect);
