import { passages, search, converse, readRequest, checkOrders } from './demo-logic.js';
import { COMPANY, HANDBOOK, EMAILS, ORDERS } from './src/samples.js';

const $ = (s, root = document) => root.querySelector(s);
// Visitors' text is only ever added as text, never as HTML.
const el = (tag, props = {}, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children); return n; };

const voice = $('#demo-voice');
if (voice) {
  const list = passages(COMPANY), chat = $('.chat', voice), input = $('#say'), mic = $('.mic', voice);
  let state = {};
  const say = (text) => {
    if (!text.trim()) return;
    const turn = converse(text, state, list); state = turn.state;
    chat.append(el('li', { className: 'me', textContent: text }), el('li', { className: 'bot', textContent: turn.say }));
    chat.scrollTop = chat.scrollHeight;
    $('.t-intent', voice).textContent = turn.intent; $('.t-action', voice).textContent = turn.action;
    if ($('.aloud', voice).checked && 'speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(turn.say), { lang: 'en-US' })); }
  };
  $('.say', voice).addEventListener('submit', (e) => { e.preventDefault(); say(input.value); input.value = ''; });
  $('.tries', voice).addEventListener('click', (e) => { if (e.target.closest('button')) say(e.target.textContent); });
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Speech) {
    mic.hidden = false;
    mic.addEventListener('click', () => {
      const ear = Object.assign(new Speech(), { lang: 'en-US' });
      mic.disabled = true; mic.textContent = 'Listening…'; $('.aloud', voice).checked = true;
      ear.onresult = (e) => say(e.results[0][0].transcript);
      ear.onerror = (e) => { $('.t-action', voice).textContent = e.error === 'not-allowed' ? 'The microphone is blocked. You can type instead.' : 'Nothing was understood. Please try again or type.'; };
      ear.onend = () => { mic.disabled = false; mic.textContent = 'Speak'; };
      ear.start();
    });
  }
}

const flow = $('#demo-workflow');
if (flow) {
  const mail = $('#mail'), fields = $('.fields', flow), status = $('.state', flow);
  mail.value = EMAILS.incomplete;
  const update = () => {
    const open = [...fields.elements].filter((i) => i.name && !i.value.trim());
    [...fields.elements].forEach((i) => i.name && i.setAttribute('aria-invalid', !i.value.trim()));
    $('.approve', fields).disabled = open.length > 0;
    status.textContent = open.length ? `Paused. Missing: ${open.map((i) => i.name.toLowerCase()).join(', ')}.` : 'Complete. Waiting for a person to approve.';
  };
  $('form', flow).addEventListener('submit', (e) => {
    e.preventDefault();
    const { fields: found } = readRequest(mail.value);
    fields.replaceChildren(...Object.entries(found).map(([k, v]) => el('label', {}, k, el('input', { name: k, value: v, maxLength: 120 }))), el('button', { className: 'btn approve', textContent: 'Approve and save' }));
    fields.hidden = false; $('.hint', flow).hidden = true; update();
  });
  $('.tries', flow).addEventListener('click', (e) => { const k = e.target.dataset.mail; if (k) { mail.value = EMAILS[k]; $('form', flow).requestSubmit(); } });
  fields.addEventListener('input', update);
  fields.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(fields));
    $('.saved ul', flow).prepend(el('li', { textContent: `${d.Quantity} ${d.Item} to ${d['Deliver to']} by ${d['Needed by']}, for ${d.Contact}` }));
    $('.saved', flow).hidden = false; fields.hidden = true; status.textContent = 'Approved and saved by a person.';
  });
}

const know = $('#demo-knowledge');
if (know) {
  const doc = $('#doc'), ask = $('#ask'), out = $('.found', know);
  doc.value = HANDBOOK;
  const answer = () => {
    const hit = search(ask.value, passages(doc.value));
    if (!hit) { out.replaceChildren(el('p', { className: 'none', textContent: 'The document does not answer this. Please ask a person.' })); return; }
    const { passage: p, sentence } = hit, at = p.body.indexOf(sentence);
    out.replaceChildren(el('p', { className: 'big', textContent: sentence }), el('p', { className: 'src', textContent: `Source: ${p.title ? p.title + ', ' : ''}passage ${p.n}` }), el('blockquote', {}, p.body.slice(0, at), el('mark', { textContent: sentence }), p.body.slice(at + sentence.length)));
  };
  $('form', know).addEventListener('submit', (e) => { e.preventDefault(); answer(); });
  $('.tries', know).addEventListener('click', (e) => { if (e.target.closest('button')) { ask.value = e.target.textContent; answer(); } });
}

const data = $('#demo-data');
if (data) {
  const csv = $('#csv'), out = $('.report', data), file = $('[type=file]', data);
  const money = (cents) => (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2 });
  csv.value = ORDERS;
  const report = () => {
    let r;
    try { r = checkOrders(csv.value); } catch (e) { out.replaceChildren(el('p', { className: 'none', textContent: e.message })); return; }
    const max = r.totals[0]?.[1] || 1;
    const bars = el('div', { className: 'bars' }, ...r.totals.flatMap(([name, v]) => {
      const share = `${name}: ${money(v)}, ${Math.round((v / (r.total || 1)) * 100)}% of the total`;
      const bar = el('i'); bar.style.width = `${(v / max) * 100}%`;
      return [el('div', { className: 'bar', title: share }, el('span', { textContent: name }), el('span', { className: 'track' }, bar), el('b', { textContent: money(v) }))];
    }));
    const rows = r.rejected.slice(0, 50).map((x) => el('tr', {}, el('td', { textContent: x.line }), el('td', { textContent: x.order || 'none' }), el('td', { textContent: x.reason })));
    out.replaceChildren(
      el('p', { className: 'big', textContent: money(r.total) }), el('p', { className: 'src', textContent: `Agreed total from ${r.good.length} accepted rows` }),
      el('h3', { textContent: 'Total by source' }), bars,
      el('h3', { textContent: `${r.rejected.length} rejected rows` }),
      ...(rows.length ? [el('table', {}, el('thead', {}, el('tr', {}, ...['Line', 'Order', 'Reason'].map((t) => el('th', { textContent: t })))), el('tbody', {}, ...rows))] : []),
      ...(r.rejected.length > 50 ? [el('p', { className: 'src', textContent: `Showing the first 50 of ${r.rejected.length}.` })] : []));
  };
  $('form', data).addEventListener('submit', (e) => { e.preventDefault(); report(); });
  file.addEventListener('change', async () => {
    const f = file.files[0]; if (!f) return;
    // shortcut: 2 MB limit because the file is shown in a text box, process it in parts for larger files.
    if (f.size > 2e6) out.replaceChildren(el('p', { className: 'none', textContent: 'This file is larger than 2 MB. Please try a smaller one.' }));
    else { csv.value = await f.text(); report(); }
    file.value = '';
  });
}
