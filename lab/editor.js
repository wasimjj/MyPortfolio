// The control around the AI: a small pipeline with movable nodes. Rules are in pipeline.js.
import { bindRanges } from './loop.js';
import { runPipeline } from './pipeline.js';

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
bindRanges($('.editor'));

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
function clear() {
  turn++; result = null; board.classList.remove('running');
  nodes.forEach((n) => { n.dataset.state = 'idle'; sub(n.dataset.node, SUBS[n.dataset.node]); });
  wires.forEach((w) => { w.dataset.state = 'idle'; });
  for (const key of ['process', 'model', 'check', 'verdict']) out(key).textContent = EMPTY;
  out('output').hidden = true; approve.hidden = true; runButton.disabled = false; runButton.textContent = 'Start';
}
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const list = (r) => { const dl = document.createElement('dl'); dl.className = 'found-list'; for (const [k, v] of Object.entries(r.fields)) { const row = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v || 'missing'; row.className = v ? '' : 'gap'; row.append(a, b); dl.append(row); } return dl; };
function finish(by) {
  nodes[4].dataset.state = 'done'; sub('output', 'Saved'); approve.hidden = true;
  out('verdict').textContent = `Record saved. Approved by ${by}.`;
  out('output').hidden = false; out('output').textContent = JSON.stringify({ ...result.fields, approved_by: by }, null, 2);
  state.textContent = `Finished. ${result.found} of ${result.total} fields, approved by ${by}.`;
}
runButton.addEventListener('click', async () => {
  if (!text.value.trim()) { select('input'); text.focus(); state.textContent = 'The input is empty. Write a message first.'; return; }
  clear(); const mine = turn;
  runButton.disabled = true; runButton.textContent = 'Running'; board.classList.add('running');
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
    done();
    nodes[i].dataset.state = key === 'check' && !result.auto ? 'wait' : 'done';
    wires[i].dataset.state = 'busy'; await pause(260);
    if (mine !== turn) return;
  }
  wires[3].dataset.state = 'done'; board.classList.remove('running'); runButton.disabled = false; runButton.textContent = 'Start again'; select('output');
  if (result.auto) return finish('rule');
  nodes[4].dataset.state = 'wait'; sub('output', 'Waiting for you'); approve.hidden = false;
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
