// Logic of the four browser prototypes. No AI model and no network: everything runs on the visitor's device.
// shortcut: word matching and rules, replace with a language model when a demo has to understand free wording.

const STOP = new Set('a an and are as at be by can do does for from have how i in is it me my of on or our please the there to us we what when where which who will with you your much many get'.split(' '));
const stem = (w) => w.replace(/(?:ies)$/, 'y').replace(/(?:ing|ed|es|s)$/, (m, i) => (i > 2 ? '' : m));
export const words = (text) => (text.toLowerCase().match(/[\p{L}\d]+/gu) || []).filter((w) => !STOP.has(w)).map(stem);

// Splits a document at blank lines. A line starting with # names the passages below it.
export function passages(text) {
  let title = '';
  return text.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.trim().split('\n');
    if (lines[0].startsWith('#')) title = lines.shift().replace(/^#+\s*/, '');
    const body = lines.join(' ').trim();
    return body ? [{ title, body }] : [];
  }).map((p, i) => ({ ...p, n: i + 1 }));
}

// Finds the passage and sentence that best cover the question. Returns null when too little of the question is covered.
export function search(question, list) {
  const asked = [...new Set(words(question))];
  if (!asked.length || !list.length) return null;
  const bags = list.map((p) => new Set(words(`${p.title} ${p.body}`)));
  const weight = (w) => Math.log(1 + list.length / (1 + bags.filter((b) => b.has(w)).length));
  const total = asked.reduce((s, w) => s + weight(w), 0);
  const score = (bag) => asked.reduce((s, w) => s + (bag.has(w) ? weight(w) : 0), 0) / total;
  const best = bags.map(score).reduce((top, s, i) => (s > top.s ? { s, i } : top), { s: 0, i: -1 });
  if (best.s < 0.5) return null;
  const passage = list[best.i];
  const sentences = passage.body.match(/[^.!?]+(?:[.!?](?=\S)[^.!?]*)*[.!?]*/g).map((s) => s.trim());
  const sentence = sentences.reduce((top, s) => { const v = score(new Set(words(s))); return v > top.v ? { v, s } : top; }, { v: -1, s: '' }).s;
  return { passage, sentence, score: best.s };
}

// One turn of the voice conversation. `state.want` is what the agent is waiting for.
const DAY = /\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i;
export function converse(text, state, list) {
  const heard = text.trim();
  if (/\b(complain|complaint|angry|terrible|unacceptable|refund|human|person|manager)\b/i.test(heard)) {
    return { intent: 'Handover', say: 'I am sorry about that. I am passing this conversation to a person, who will see everything you told me.', state: {}, action: `Sent to a person: “${heard}”` };
  }
  const day = heard.match(DAY)?.[0];
  if (state.want === 'day' || /\b(book|appointment|visit|come|schedule)\b/i.test(heard)) {
    if (!day) return { intent: 'Booking', say: 'Which day would suit you?', state: { want: 'day' }, action: 'Waiting for a day' };
    const on = /today|tomorrow/i.test(day) ? day.toLowerCase() : `on ${day[0].toUpperCase()}${day.slice(1).toLowerCase()}`;
    return { intent: 'Booking', say: `I have requested a visit ${on}. A person will confirm the time.`, state: {}, action: `Booking request saved: ${on.replace('on ', '')}` };
  }
  const hit = search(heard, list);
  if (hit) return { intent: 'Question', say: hit.sentence, state: {}, action: `Answered from “${hit.passage.title}”` };
  return { intent: 'Unknown', say: 'I do not have that information. Shall I ask a person to call you back?', state: {}, action: 'No matching information, so no answer was made up' };
}

// Reads an order request. Anything not found is returned as missing.
export function readRequest(text) {
  const months = 'january|february|march|april|may|june|july|august|september|october|november|december';
  const find = (re) => text.match(re)?.[1]?.trim() || '';
  const item = text.match(/\b(\d{1,5})\s+((?:[a-z-]+\s){0,2}?[a-z-]+s)\b(?!\s+(?:ago|late))/i);
  const fields = {
    Contact: find(/(?:regards|thanks|thank you|best|cheers),?\s*\n+\s*([\p{L}][\p{L}' -]+)/iu),
    Email: find(/([\w.+-]+@[\w-]+\.[\w.]*\w)/),
    Item: item ? item[2].trim() : '',
    Quantity: item ? item[1] : '',
    'Deliver to': find(/(?:deliver(?:ed|y)? to|for|to)\s+(?:our|the)\s+([\p{Lu}][\p{L}-]+)/u) || find(/deliver(?:ed|y)? to\s+([\p{Lu}][\p{L}-]+)/u),
    'Needed by': find(new RegExp(`(?:by|before|until)\\s+(\\d{1,2}(?:st|nd|rd|th)?\\s+(?:${months})|(?:${months})\\s+\\d{1,2})`, 'i')),
  };
  return { fields, missing: Object.keys(fields).filter((k) => !fields[k]) };
}

export function parseCsv(text) {
  const rows = [[]]; let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell.trim()); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell.trim()); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  rows.at(-1).push(cell.trim());
  return rows.filter((r) => r.some(Boolean));
}
// Checks every row, keeps the good ones and says why each other row was left out.
export function checkOrders(text) {
  const [head = [], ...rows] = parseCsv(text.replace(/^\uFEFF/, ''));
  const col = Object.fromEntries(['order', 'source', 'amount'].map((k) => [k, head.findIndex((h) => h.toLowerCase() === k)]));
  const absent = Object.keys(col).filter((k) => col[k] < 0);
  if (absent.length) throw new Error(`Column not found: ${absent.join(', ')}. The first line must contain order, source and amount.`);
  const seen = new Set(), good = [], rejected = [];
  rows.forEach((r, i) => {
    const order = r[col.order] || '', source = r[col.source] || '', raw = r[col.amount] || '';
    const cents = /^[$€£]?\s?-?\d+(\.\d{1,2})?$/.test(raw) ? Math.round(Number(raw.replace(/[$€£\s]/g, '')) * 100) : NaN;
    const reason = !order ? 'No order number' : seen.has(order) ? 'Duplicate order' : !source ? 'No source' : Number.isNaN(cents) ? `Amount is not a number: “${raw}”` : cents < 0 ? 'Negative amount' : '';
    if (reason) rejected.push({ line: i + 2, order, reason });
    else { seen.add(order); good.push({ order, source, cents }); }
  });
  const by = new Map();
  for (const g of good) by.set(g.source, (by.get(g.source) || 0) + g.cents);
  return { good, rejected, totals: [...by].sort((a, b) => b[1] - a[1]), total: good.reduce((s, g) => s + g.cents, 0) };
}
