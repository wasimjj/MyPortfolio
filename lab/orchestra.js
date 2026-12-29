// The orchestration walkthrough: fixed example requests, no AI model. Data and rules are shared by the page builder, the browser and the tests.
export const COLUMNS = [
  ['People ask', [['slack', 'Slack'], ['teams', 'Microsoft Teams'], ['mail', 'Email'], ['app', 'Your own app']]],
  ['Orchestration', [['plan', 'Understand and plan'], ['rules', 'Rules and limits'], ['person', 'Person approves']]],
  ['Specialised agents', [['support', 'Support agent'], ['finance', 'Finance agent'], ['ops', 'Operations agent'], ['dev', 'Development agent']]],
  ['Your systems', [['crm', 'CRM'], ['db', 'Business database'], ['board', 'Project board'], ['git', 'Code and test tools']]],
];
// Each step: [nodes that work, what happens, true when it waits for a person]
export const SCENARIOS = [
  { id: 'orders', label: 'Late orders', request: 'Which orders are late this week? Please inform the customers.', steps: [
    [['slack', 'plan'], 'The request is split into two tasks: find the late orders, then prepare the messages.'],
    [['plan', 'ops', 'db'], 'The operations agent finds the late orders and the new delivery dates.'],
    [['ops', 'support', 'crm'], 'It hands the list to the support agent, which writes one message for each customer.'],
    [['support', 'rules'], 'A rule stops the messages: nothing goes to a customer without approval.'],
    [['rules', 'person'], 'A person reads the drafts.', true],
    [['person', 'support', 'crm', 'board'], 'The messages are sent, noted in the CRM and the task is closed.']] },
  { id: 'invoice', label: 'Supplier invoice', request: 'Please find our invoice attached.', steps: [
    [['mail', 'plan'], 'The email is recognised as a supplier invoice.'],
    [['plan', 'finance'], 'The finance agent reads supplier, amounts and line items.'],
    [['finance', 'db'], 'It compares the invoice with the order. One price is different.'],
    [['finance', 'rules'], 'The rule for price differences asks for a decision.'],
    [['rules', 'person'], 'A person sees both prices side by side.', true],
    [['person', 'finance', 'db', 'board'], 'The invoice is recorded with the decision and the reason.']] },
  { id: 'fault', label: 'Software fault', request: 'The customer portal shows the wrong delivery date.', steps: [
    [['teams', 'plan', 'board'], 'A ticket is created and given to the development agent.'],
    [['plan', 'dev', 'git'], 'The agent finds the cause and prepares a change in a separate copy.'],
    [['dev', 'git'], 'Automated tests run on the change.'],
    [['dev', 'rules'], 'The rule for software changes asks for a review.'],
    [['rules', 'person'], 'A developer reviews the change.', true],
    [['person', 'dev', 'git', 'board'], 'The change is merged and the ticket is updated.']] },
  { id: 'pause', label: 'Pause a process', request: 'Pause the supplier import until Monday morning.', steps: [
    [['app', 'plan'], 'The sentence is understood as a change to a running process.'],
    [['plan', 'rules'], 'The rules allow this user to pause imports, so no approval is needed.'],
    [['rules', 'ops', 'db'], 'The operations agent pauses the import and keeps its position.'],
    [['ops', 'board'], 'The board shows “Paused until Monday” and who asked for it.']] },
];
// One step forward. A step that waits for a person only moves with approval.
export function advance(scenario, at, approved = false) {
  if (at >= 0 && scenario.steps[at]?.[2] && !approved) return at;
  return Math.min(at + 1, scenario.steps.length);
}

const root = typeof document !== 'undefined' && document.querySelector('.orch');
if (root) {
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const nodes = Object.fromEntries($$('[data-o]').map((n) => [n.dataset.o, n])), svg = $('.map svg'), play = $('.o-play'), approve = $('.o-approve'), state = $('.o-state'), list = $('.o-steps');
  let current = SCENARIOS[0], at = -1, running = false, timer = 0;
  const done = () => at >= current.steps.length, waiting = () => Boolean(current.steps[at]?.[2]);
  function wires(active) {
    if (getComputedStyle(svg).display === 'none') return;
    const box = svg.getBoundingClientRect();
    svg.replaceChildren(...active.slice(1).flatMap((key, i) => {
      const a = nodes[active[i]].getBoundingClientRect(), b = nodes[key].getBoundingClientRect(), same = Math.abs(a.x - b.x) < 8;
      let d;
      if (same) { const x = a.right - box.x, y1 = a.y + a.height / 2 - box.y, y2 = b.y + b.height / 2 - box.y; d = `M${x} ${y1}C${x + 34} ${y1} ${x + 34} ${y2} ${x} ${y2}`; }
      else { const right = b.x > a.x, x1 = (right ? a.right : a.x) - box.x, x2 = (right ? b.x : b.right) - box.x, y1 = a.y + a.height / 2 - box.y, y2 = b.y + b.height / 2 - box.y, m = (x1 + x2) / 2; d = `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; }
      return ['wire', 'flow'].map((name) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('class', name); p.setAttribute('pathLength', 100); p.setAttribute('d', d); return p; });
    }));
  }
  function show() {
    const active = current.steps[at]?.[0] ?? [];
    for (const [key, n] of Object.entries(nodes)) n.classList.toggle('on', active.includes(key));
    nodes.person.classList.toggle('wait', waiting()); wires(active);
    [...list.children].forEach((li, i) => { li.dataset.state = i < at ? 'done' : i === at ? 'now' : 'next'; if (i === at) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    approve.hidden = !waiting(); play.hidden = waiting();
    play.textContent = done() ? 'Run again' : at < 0 ? 'Run this request' : running ? 'Pause' : 'Resume';
    state.textContent = done() ? 'Finished. Every step is in the log.' : at < 0 ? 'Ready' : waiting() ? 'Waiting for a person' : running ? 'Working' : 'Paused. The task keeps its place.';
  }
  function tick() { clearTimeout(timer); if (!running || done() || waiting()) return; timer = setTimeout(() => { at = advance(current, at); if (done()) running = false; show(); tick(); }, 1900); }
  function choose(id) {
    clearTimeout(timer); current = SCENARIOS.find((s) => s.id === id); at = -1; running = false;
    $('.o-request').textContent = `“${current.request}”`;
    list.replaceChildren(...current.steps.map(([, words]) => { const li = document.createElement('li'); li.textContent = words; return li; })); show();
  }
  play.addEventListener('click', () => { if (done()) at = -1; if (at < 0) { at = 0; running = true; } else running = !running; show(); tick(); });
  approve.addEventListener('click', () => { at = advance(current, at, true); running = true; show(); play.focus({ preventScroll: true }); tick(); });
  root.addEventListener('change', (e) => { if (e.target.name === 'scenario') choose(e.target.value); });
  new ResizeObserver(() => wires(current.steps[at]?.[0] ?? [])).observe(svg);
  addEventListener('themechange', () => requestAnimationFrame(() => wires(current.steps[at]?.[0] ?? [])));
  choose(root.querySelector('[name=scenario]:checked').value);
}
