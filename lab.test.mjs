import test from 'node:test';
import assert from 'node:assert/strict';
import { runPipeline, SAMPLES } from './lab/pipeline.js';
import { sample } from './lab/netcode.js';
import { readFileSync } from 'node:fs';
import { COLUMNS, SCENARIOS, advance } from './lab/orchestra.js';
import { PROBLEMS, STAGES, forward, codeView } from './lab/studio.js';
import { SOLUTIONS, STACK, RANGE } from './src/solutions.mjs';

test('a complete request passes without a person', () => {
  const r = runPipeline(SAMPLES.complete);
  assert.equal(r.fields.Quantity, '40'); assert.equal(r.fields['Deliver to'], 'Lyon'); assert.equal(r.fields.Email, 'claire@nordwind.example');
  assert.equal(r.coverage, 100); assert.equal(r.auto, true);
});
test('hiding personal data removes the address before the model reads it', () => {
  const r = runPipeline(SAMPLES.complete, { mask: true });
  assert.ok(!r.cleaned.includes('@')); assert.deepEqual(r.missing, ['Email']);
});
test('the limit decides who has to look', () => {
  const r = runPipeline(SAMPLES.partial);
  assert.equal(r.fields.Quantity, '12'); assert.equal(r.auto, false);
  assert.equal(runPipeline(SAMPLES.partial, { need: r.coverage }).auto, true);
  assert.equal(runPipeline(SAMPLES.unclear).auto, false); assert.equal(runPipeline('').coverage, 0);
});
test('interpolation moves in small steps, raw updates jump', () => {
  const jump = (smooth) => { let max = 0, p; for (let t = 5; t < 9; t += 1 / 60) { const c = sample(t, { latency: 150, rate: 8, smooth }).client; if (p) max = Math.max(max, Math.hypot(c.x - p.x, c.y - p.y)); p = c; } return max; };
  assert.ok(jump(true) < jump(false) / 4);
});
test('every example request uses known parts, and only a person passes the approval step', () => {
  const known = new Set(COLUMNS.flatMap(([, list]) => list.map(([key]) => key)));
  for (const s of SCENARIOS) {
    for (const [nodes] of s.steps) for (const key of nodes) assert.ok(known.has(key), `${s.id}: ${key}`);
    const wait = s.steps.findIndex((x) => x[2]);
    if (wait >= 0) { assert.equal(advance(s, wait), wait); assert.equal(advance(s, wait, true), wait + 1); }
    let at = -1; for (let i = 0; i < 20; i++) at = advance(s, at, true);
    assert.equal(at, s.steps.length);
  }
});
test('every link from a solution or a technology leads to a page that exists', () => {
  const links = [...SOLUTIONS.flatMap((s) => s.shown.links.map((l) => l[1])), ...STACK.flatMap((g) => g.items.map((i) => i.href).filter(Boolean)), ...RANGE.map((r) => `solutions/${r[2]}.html`)];
  for (const href of links) {
    const [file, id] = href.split('#'), html = readFileSync(new URL(file, import.meta.url), 'utf8');
    if (id) assert.ok(html.includes(`id="${id}"`), href);
  }
});
test('the hero workspace walks through every step and then asks for the next problem', () => {
  for (const s of PROBLEMS) { assert.equal(s.says.length, STAGES.length, s.id); assert.equal(s.sources.length, 3); assert.equal(s.tools.length, 3); assert.ok(codeView(s).includes(s.tools[2])); }
  let state = { stage: 0, time: 0 }; const seen = [0];
  for (let i = 0; i < 2000 && !state.next; i++) { state = forward(state, 0.05); if (state.stage !== seen.at(-1)) seen.push(state.stage); }
  assert.deepEqual(seen, [0, 1, 2, 3, 4, 5, 0]);
});
