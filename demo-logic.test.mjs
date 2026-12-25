// Run: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { passages, search, converse, readRequest, parseCsv, checkOrders } from './demo-logic.js';
import { COMPANY, HANDBOOK, EMAILS, ORDERS } from './src/samples.js';

const book = passages(HANDBOOK), shop = passages(COMPANY);
test('finds the right passage and sentence', () => {
  for (const [q, title, part] of [['How many days of holiday do I get?', 'Holidays', '25 days'], ['Can I work from home?', 'Remote work', 'three days a week'], ['Who approves travel above $500?', 'Travel', 'your manager'], ['What do I do with a damaged laptop?', 'Equipment', 'same day']]) {
    const hit = search(q, book); assert.equal(hit?.passage.title, title, q); assert.ok(hit.sentence.includes(part), hit.sentence);
  }
});
test('does not answer what the document does not cover', () => {
  for (const q of ['What is the salary of the CEO?', 'Is there free parking downtown?', '', '???']) assert.equal(search(q, book), null, q);
});
test('voice: answers, books, hands over and admits not knowing', () => {
  assert.match(converse('How much is a boiler service?', {}, shop).say, /\$95/);
  assert.match(converse('When are you open?', {}, shop).say, /8:00 to 18:00/);
  const ask = converse('Can someone visit?', {}, shop); assert.equal(ask.state.want, 'day');
  assert.match(converse('friday please', ask.state, shop).say, /on Friday/);
  assert.match(converse('Can I book a visit tomorrow', {}, shop).say, /visit tomorrow/);
  assert.equal(converse('This is unacceptable, I want a manager', ask.state, shop).intent, 'Handover');
  assert.equal(converse('Do you sell bicycles?', {}, shop).intent, 'Unknown');
});
test('reads a request and marks what is missing', () => {
  assert.deepEqual(readRequest(EMAILS.complete), { fields: { Contact: 'Marta Silva', Email: 'marta@example.com', Item: 'office chairs', Quantity: '40', 'Deliver to': 'Lyon', 'Needed by': '14 May' }, missing: [] });
  const r = readRequest(EMAILS.incomplete); assert.deepEqual(r.missing, ['Needed by']); assert.equal(r.fields.Item, 'standing desks'); assert.equal(r.fields['Deliver to'], 'Bristol');
  assert.equal(readRequest('').missing.length, 6);
});
test('checks orders and never counts a bad row', () => {
  const r = checkOrders(ORDERS);
  assert.equal(r.total, 95550 - 8000 + 8000); assert.equal(r.good.length, 6);
  assert.deepEqual(r.rejected.map((x) => x.line), [5, 6, 9, 11]);
  assert.deepEqual(r.totals, [['Shop', 35050], ['Email', 31000], ['Phone', 29500]]);
  assert.throws(() => checkOrders('a,b\n1,2'), /Column not found: order, source, amount/);
  assert.deepEqual(parseCsv('a,"b, ""c"""\r\n\r\n1,2'), [['a', 'b, "c"'], ['1', '2']]);
});
