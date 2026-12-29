// Hero workspace: five business problems, solved step by step with fixed example data. No AI model runs here.
// The page builder and the browser use the same data and templates. All text below is our own, so it is safe to insert as HTML.
export const STAGES = ['Receive', 'Plan', 'Use tools', 'Check', 'Approve', 'Deliver'];
const line = (name, note, at, cls = '') => `<li class="${cls}" data-from="${at}"><span>${name}</span><b>${note}</b></li>`;

export const PROBLEMS = [
  { id: 'automation', tab: 'Automation', problem: 'Supplier invoices are typed in by hand, and errors are found too late.', file: 'invoice-agent',
    sources: ['Email', 'PDF invoice', 'Order data'], tools: ['read_document', 'find_order', 'create_entry'],
    goal: 'record invoices', rules: ['totals must add up', 'prices match the order'], person: 'a price is different',
    says: ['An invoice arrives by email.', 'The agent plans three steps: read, compare, record.', 'It reads the lines and finds the matching order.', 'A rule finds one price that differs from the order.', 'Purchasing sees both prices and decides.', 'The entry is in accounting, with the decision attached.'],
    app: ['Accounting', `<table><thead><tr><th>Item</th><th>Order</th><th>Invoice</th></tr></thead><tbody><tr data-from="2"><td>Office chair</td><td>120.00</td><td>120.00</td></tr><tr data-from="2" data-flag="3"><td>Desk lamp</td><td>35.00</td><td>39.00</td></tr><tr data-from="2"><td>Shelf</td><td>80.00</td><td>80.00</td></tr></tbody></table><p class="tip" data-from="3">Desk lamp: price differs from the order</p>`, 'Entry recorded'] },
  { id: 'agent', tab: 'AI agent', problem: 'Customers ask where their order is, and the answer sits in three systems.', file: 'service-agent',
    sources: ['Chat', 'Email', 'Phone notes'], tools: ['find_customer', 'track_parcel', 'draft_reply'],
    goal: 'answer customers', rules: ['use live data only', 'name the source'], person: 'a date is promised',
    says: ['A customer asks about a delivery.', 'The agent works out which systems hold the answer.', 'It finds the order and asks the carrier for the status.', 'The reply may only use what the systems returned.', 'A colleague reads the draft and confirms it.', 'The customer has an answer, and the CRM has a note.'],
    app: ['Customer service', '<p class="msg in" data-from="0">Where is my order? I need it by Friday.</p><p class="msg out" data-from="2">It left today. The carrier plans Thursday.</p><p class="tip ok" data-from="3">Sources: order system, carrier status</p>', 'Reply sent'] },
  { id: 'integration', tab: 'Integration', problem: 'Shop, warehouse and accounting each show a different figure.', file: 'sales-pipeline',
    sources: ['Online shop', 'Warehouse', 'Accounting'], tools: ['import_rows', 'match_orders', 'build_report'],
    goal: 'one sales figure', rules: ['count each order once', 'explain rejected rows'], person: 'two sources disagree',
    says: ['New rows arrive from three systems.', 'The pipeline puts them into one format.', 'Orders are matched across the systems.', 'A duplicate is found and kept aside with the reason.', 'A person decides which source is right.', 'The dashboard shows one figure that everybody can use.'],
    app: ['Sales dashboard', '<div class="chart" aria-hidden="true"><i data-from="2" style="--h:42%"></i><i data-from="2" style="--h:58%"></i><i data-from="2" style="--h:50%"></i><i data-from="2" style="--h:74%"></i><i data-from="2" style="--h:66%"></i><i data-from="2" style="--h:90%"></i></div><p class="tip" data-from="3">1 duplicate set aside</p>', 'Report ready'] },
  { id: 'custom', tab: 'Custom solution', problem: 'Every quote starts with a long search through old projects.', file: 'quote-assistant',
    sources: ['Request', 'Past projects', 'Price list'], tools: ['search_projects', 'get_prices', 'write_draft'],
    goal: 'prepare quotes', rules: ['prices from the list', 'show similar projects'], person: 'the draft is complete',
    says: ['A customer describes what they need.', 'The assistant splits the request into parts.', 'It finds similar projects and the current prices.', 'Every price must exist in the price list.', 'Sales reviews the draft and adjusts it.', 'The quote is ready to send, in the company layout.'],
    app: ['Quote draft', `<ul class="rows">${line('Planning', 'similar project', 2)}${line('Installation', 'price list', 2)}${line('Training', 'price list', 2)}${line('Travel', 'open', 2, 'gap')}</ul><p class="tip" data-from="3">Travel needs a decision</p>`, 'Quote ready'] },
  { id: 'platform', tab: 'Platform', problem: 'The business runs on spreadsheets that no longer fit.', file: 'service-platform',
    sources: ['Web app', 'Mobile app', 'Partner API'], tools: ['check_rights', 'plan_visit', 'notify_team'],
    goal: 'manage service jobs', rules: ['own data per client', 'no double booking'], person: 'a visit changes',
    says: ['A customer reports a fault in the portal.', 'The platform creates a job and looks for a free slot.', 'It checks access rights, skills and calendars.', 'A rule prevents a double booking.', 'The planner confirms the suggested visit.', 'Customer and technician see the same appointment.'],
    app: ['Service platform', '<div class="kanban"><div><b>New</b><i data-from="0">Heating fault</i></div><div><b>Planned</b><i class="still">Inspection</i><i data-from="5">Heating fault</i></div></div><p class="tip ok" data-from="3">Suggested: Tuesday morning</p>', 'Visit planned'] },
];

const FLASH = ['', 'goal', 'tools', 'rules', 'person', ''];
export const codeView = (s) => `<p class="c-file">${s.file}.yaml</p><ol>${[['goal', `<b>goal:</b> ${s.goal}`], ['tools', '<b>tools:</b>'], ...s.tools.map((t) => ['tools', `- ${t}`, 1]), ['rules', '<b>rules:</b>'], ...s.rules.map((t) => ['rules', `- ${t}`, 1]), ['person', '<b>ask a person when:</b>'], ['person', `- ${s.person}`, 1]].map(([part, text, deep]) => `<li data-part="${part}"${deep ? ' class="deep"' : ''}>${text}</li>`).join('')}</ol>`;
export const appView = (s) => `<p class="a-bar"><span><i></i><i></i><i></i></span>${s.app[0]}</p><div class="a-body">${s.app[1]}</div><p class="a-done" data-from="5">${s.app[2]}</p>`;

export const LAST = STAGES.length - 1;
export const hold = (stage) => stage === LAST ? 3.4 : 1.9; // seconds
// Where the walkthrough is after some time. When a problem is finished, `next` asks for the following one.
export function forward(state, dt) {
  const time = state.time + dt;
  if (time < hold(state.stage)) return { ...state, time, next: false };
  return state.stage === LAST ? { stage: 0, time: 0, next: true } : { stage: state.stage + 1, time: 0, next: false };
}

// Wires that carry something in each step, as [from, to].
const WIRES = [[['s', 'core']], [], [['core', 't'], ['core', 'app']], [['app', 'core']], [['core', 'person']], [['person', 'core'], ['core', 'app']]];

export function start(root, isPaused) {
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg', svg = $('.w-map > svg'), play = $('.w-play'), tabs = $$('[name=problem]');
  let current = PROBLEMS[0], state = { stage: 0, time: 0 }, own = false, held = false, clock = 0, live = [];
  const el = (key, i = 0) => ({ s: $$('.w-src li')[i], t: $('.w-tools'), core: $('.w-core'), app: $('.w-app'), person: $('.w-person') })[key];
  const path = (a, b) => {
    const box = svg.getBoundingClientRect(), p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
    const px = p.x + p.width / 2 - box.x, py = p.y + p.height / 2 - box.y, qx = q.x + q.width / 2 - box.x, qy = q.y + q.height / 2 - box.y;
    if (Math.abs(px - qx) < 60 || Math.abs(py - qy) > Math.abs(px - qx) * 1.6) { const down = qy > py, y1 = py + (down ? 1 : -1) * p.height / 2, y2 = qy - (down ? 1 : -1) * q.height / 2; return `M${px} ${y1}C${px} ${(y1 + y2) / 2} ${qx} ${(y1 + y2) / 2} ${qx} ${y2}`; }
    const right = qx > px, x1 = px + (right ? 1 : -1) * p.width / 2, x2 = qx - (right ? 1 : -1) * q.width / 2, m = (x1 + x2) / 2; return `M${x1} ${py}C${m} ${py} ${m} ${qy} ${x2} ${qy}`;
  };
  const make = (tag, cls) => { const n = document.createElementNS(NS, tag); n.setAttribute('class', cls); return n; };
  function wires() {
    const all = [[0, 's', 'core'], [1, 's', 'core'], [2, 's', 'core'], [0, 'core', 't'], [0, 'core', 'app'], [0, 'person', 'core']], on = WIRES[state.stage];
    live = [];
    svg.replaceChildren(...all.flatMap(([i, a, b]) => {
      const hit = on.find(([x, y]) => (x === a && y === b) || (x === b && y === a)), wire = make('path', hit ? 'wire on' : 'wire'); wire.setAttribute('d', path(el(a, i), el(b)));
      if (!hit) return [wire];
      const dot = make('circle', 'pulse'); dot.setAttribute('r', 4); live.push({ wire, dot, back: hit[0] !== a, length: wire.getTotalLength(), shift: i * 0.3 }); return [wire, dot];
    }));
    move();
  }
  const move = () => { for (const { wire, dot, back, length, shift } of live) { const k = (clock * 0.75 + shift) % 1, p = wire.getPointAtLength((back ? 1 - k : k) * length); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); } };
  function show() {
    const { stage } = state; root.dataset.stage = stage;
    $$('[data-from]').forEach((n) => n.classList.toggle('in', stage >= n.dataset.from)); $$('[data-flag]').forEach((n) => n.classList.toggle('flag', stage >= n.dataset.flag));
    $$('.w-code [data-part]').forEach((n) => n.classList.toggle('on', n.dataset.part === FLASH[stage]));
    $$('.w-rail li').forEach((n, i) => { n.dataset.state = i < stage ? 'done' : i === stage ? 'now' : 'next'; });
    $('.w-says').textContent = current.says[stage]; $('.w-core small').textContent = STAGES[stage]; $('.w-person').classList.toggle('on', stage === 4); $('.w-tools').classList.toggle('on', stage === 2); $('.w-src').classList.toggle('on', stage === 0);
    wires();
  }
  function choose(s) {
    current = s; state = { stage: isPaused() || held ? LAST : 0, time: 0 }; tabs.forEach((t) => { t.checked = t.value === s.id; });
    $('.w-problem b').textContent = s.problem; $('.w-code').innerHTML = codeView(s); $('.w-app').innerHTML = appView(s);
    $$('.w-src li').forEach((n, i) => { n.textContent = s.sources[i]; }); $$('.w-tools li').forEach((n, i) => { n.textContent = s.tools[i]; }); show();
  }
  root.addEventListener('change', (e) => { if (e.target.name === 'problem') { own = true; choose(PROBLEMS.find((s) => s.id === e.target.value)); } });
  play.addEventListener('click', () => { held = !held; play.textContent = held ? 'Play' : 'Pause'; });
  new ResizeObserver(wires).observe(svg); addEventListener('themechange', () => requestAnimationFrame(wires)); document.fonts?.ready.then(wires);
  choose(current);
  return (dt) => {
    if (held || isPaused()) return;
    clock += dt; const before = state.stage; state = forward(state, dt);
    // After the visitor has chosen a problem, the walkthrough stays with it.
    if (state.next && !own) choose(PROBLEMS[(PROBLEMS.indexOf(current) + 1) % PROBLEMS.length]); else if (state.stage !== before) show(); else move();
  };
}
