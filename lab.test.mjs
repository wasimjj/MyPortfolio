import test from 'node:test';
import assert from 'node:assert/strict';
import { runPipeline, SAMPLES } from './lab/pipeline.js';
import { sample } from './lab/netcode.js';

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
