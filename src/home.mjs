// Markup of the home page and of the parts it shares with the solution pages. Wording and facts are in solutions.mjs and lab.mjs.
import { DRAWING } from './lab.mjs';
import { SOLUTIONS, STACK } from './solutions.mjs';
import { COLUMNS, SCENARIOS } from '../lab/orchestra.js';
import { PROBLEMS, STAGES, codeView, appView } from '../lab/studio.js';
import { SAMPLES } from '../lab/pipeline.js';

const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
const attr = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

// --- Drawing: boxes are 180 x 70, links leave and enter in the middle of a side ---
const W = 180, H = 70;
export function drawing() {
  const { nodes, links } = DRAWING;
  const path = ([a, b]) => {
    const [ax, ay] = nodes[a], [bx, by] = nodes[b];
    if (ay === by) { const right = bx > ax; const x1 = right ? ax + W : ax, x2 = right ? bx : bx + W, m = (x1 + x2) / 2; return `M${x1} ${ay + H / 2}C${m} ${ay + H / 2} ${m} ${by + H / 2} ${x2} ${by + H / 2}`; }
    const x1 = ax + W / 2, y1 = ay + H, x2 = bx + W / 2, m = (y1 + by) / 2; return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${by}`;
  };
  return `<svg class="drawing" viewBox="0 0 720 440" role="group" aria-label="How a request moves through an AI-supported system">
    ${links.map((l) => `<g data-link="${l.join(' ')}"><path class="wire" d="${path(l)}"/><path class="flow" pathLength="100" d="${path(l)}"/></g>`).join('')}
    ${Object.entries(nodes).map(([k, [x, y, name, sub, text]], i) => `<g class="dn" data-dn="${k}" tabindex="0" role="button" aria-label="${name}: ${text}" transform="translate(${x} ${y})"><rect width="${W}" height="${H}"/><path class="tick" d="M0 14V0H14M${W - 14} ${H}H${W}V${H - 14}"/><text class="no" x="${W - 12}" y="20" text-anchor="end">0${i + 1}</text><text class="nm" x="14" y="32">${name}</text><text class="sb" x="14" y="53">${sub}</text></g>`).join('\n    ')}
    <path class="dim" d="M20 422H700M20 415v14M700 415v14"/><text class="sb" x="360" y="437" text-anchor="middle">request to saved work</text>
  </svg>
  <p class="annot" aria-live="polite">Point at a part to see what it does.</p>`;
}

const radio = (name, value, label, checked) => `<label><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span>${label}</span></label>`;
const range = (id, label, min, max, step, value, unit = '') => `<label class="range" for="${id}"><span>${label}</span><output for="${id}">${value}${unit}</output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"></label>`;

export const netcode = (full) => `<div class="net${full ? ' full' : ''}"><canvas data-net width="600" height="338" role="img" aria-label="A ring shows where a player really is. A filled dot shows what another player sees."></canvas>${full ? `<form class="params">
  ${range('net-latency', 'Delay', 0, 400, 10, 150, ' ms')}${range('net-rate', 'Updates per second', 2, 30, 1, 8)}
  <label class="switch"><input type="checkbox" id="net-smooth" checked><span>Smooth the movement</span></label></form>` : ''}<p class="key"><span class="ring">on the server</span><span class="dot">what you see</span></p></div>`;

// Small system pictures for the solution cards. They are drawings, not screenshots, and carry no figures.
const box = (x, y, w, h, text, cls = '') => `<g class="b ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/>${text ? `<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${text}</text>` : ''}</g>`;
const link = (d) => `<path class="wire" d="${d}"/><path class="flow" pathLength="100" d="${d}"/>`;
const bars = (x, y, widths) => widths.map((w, i) => `<path class="ln" d="M${x} ${y + i * 15}h${w}"/>`).join('');
const ART = {
  team: `${link('M112 65C150 65 140 120 172 120')}${link('M112 120H172')}${link('M112 175C150 175 140 120 172 120')}${link('M278 120C315 120 300 65 338 65')}${link('M278 120H338')}${link('M278 120C315 120 300 175 338 175')}${box(20, 47, 92, 36, 'Chat')}${box(20, 102, 92, 36, 'Email')}${box(20, 157, 92, 36, 'Your app')}${box(172, 92, 106, 56, 'Orchestrator', 'hot')}${box(338, 47, 92, 36, 'Support')}${box(338, 102, 92, 36, 'Finance')}${box(338, 157, 92, 36, 'Operations')}<text class="cap" x="225" y="222" text-anchor="middle">A person approves what matters</text><path class="dash" d="M225 148v56"/>`,
  knowledge: `${box(26, 36, 150, 168, '')}${bars(44, 62, [80, 112, 98])}<path class="mark" d="M44 116h112M44 131h76"/>${bars(44, 158, [112, 90])}${link('M176 124C215 124 205 84 244 84')}${box(244, 48, 180, 78, '')}${bars(262, 74, [140, 112, 84])}${box(244, 146, 142, 34, 'Source: page 3', 'hot')}`,
  documents: `${box(26, 30, 136, 180, '')}<text x="44" y="58">Invoice</text>${bars(44, 82, [96, 72, 96, 60])}<path class="mark" d="M44 160h96"/>${link('M162 120H224')}${box(224, 92, 70, 56, 'Check', 'hot')}${link('M294 120C322 120 312 76 340 76')}${link('M294 120C322 120 312 168 340 168')}${box(340, 56, 90, 40, 'Saved', 'good')}${box(340, 148, 90, 40, 'Review')}`,
  platform: `${box(26, 34, 258, 168, '')}<path class="ln" d="M26 60h258M92 60v142"/><g class="pts"><circle cx="42" cy="47" r="3.500"/><circle cx="54" cy="47" r="3.500"/><circle cx="66" cy="47" r="3.500"/></g>${bars(40, 82, [36, 28, 36])}${bars(108, 84, [150, 150, 150, 150])}<path class="mark" d="M108 162h70"/>${box(316, 34, 72, 128, '')}${bars(328, 62, [48, 34, 48])}<path class="mark" d="M328 122h48"/>${link('M352 162v34H284')}<text class="cap" x="352" y="222" text-anchor="middle">One API</text>`,
  data: `${box(20, 40, 84, 34, 'Shop')}${box(20, 103, 84, 34, 'Files')}${box(20, 166, 84, 34, 'ERP')}${link('M104 57C142 57 132 120 170 120')}${link('M104 120H170')}${link('M104 183C142 183 132 120 170 120')}${box(170, 94, 70, 52, 'Check', 'hot')}${link('M240 120H284')}${box(284, 40, 146, 160, '')}<path class="axis" d="M302 180h112"/><path class="col" d="M314 178v-34M338 178v-58M362 178v-46M386 178v-84"/>`,
};
const art = (s) => s.art === 'net' ? netcode(false) : `<svg class="art" viewBox="0 0 450 240" role="img" aria-label="Diagram: ${attr(s.title)}">${ART[s.art]}</svg>`;
export const card = (s, up = '') => `<article class="card"><div class="pv">${art(s)}</div><div class="cb"><p class="cat">${s.area}</p><h3><a href="${up}solutions/${s.id}.html">${s.title}</a></h3><p class="what">${s.short}</p><ul class="points">${li(s.points)}</ul><ul class="chips">${li(s.stack)}</ul><span class="go" aria-hidden="true">See the architecture</span></div></article>`;

// Hero workspace: the first problem is part of the page, lab/studio.js plays it and changes to the others.
const studio = () => { const s = PROBLEMS[0]; return `<div class="ws" data-stage="0">
      <div class="w-top"><fieldset class="seg"><legend>Business problem</legend>${PROBLEMS.map((p, i) => radio('problem', p.id, p.tab, i === 0)).join('')}</fieldset></div>
      <p class="w-problem"><span>Problem</span><b>${s.problem}</b></p>
      <div class="w-main"><div class="w-code" aria-label="What we engineer: the definition of this agent" role="group">${codeView(s)}</div>
        <div class="w-map"><svg aria-hidden="true"></svg><ul class="w-src">${li(s.sources)}</ul>
          <div class="w-mid"><p class="w-person">Person approves</p><div class="w-core"><b>AI agent</b><small>${STAGES[0]}</small></div><ul class="w-tools" aria-label="Tools of the agent">${li(s.tools)}</ul></div>
          <div class="w-app" role="group" aria-label="Result in a business application">${appView(s)}</div></div></div>
      <div class="w-foot"><p class="w-says">${s.says[0]}</p><button type="button" class="w-play">Pause</button><ol class="w-rail" aria-hidden="true">${li(STAGES)}</ol></div>
      <p class="w-note">Example data</p></div>`; };

export const orchestra = () => `<div class="orch">
  <div class="o-top"><fieldset class="seg"><legend>Example request</legend>${SCENARIOS.map((s, i) => radio('scenario', s.id, s.label, i === 0)).join('')}</fieldset></div>
  <div class="map"><svg aria-hidden="true"></svg>${COLUMNS.map(([name, list]) => `<div class="o-col"><h3>${name}</h3><ul>${list.map(([k, label]) => `<li data-o="${k}">${label}</li>`).join('')}</ul></div>`).join('')}</div>
  <div class="o-run"><div><p class="o-request">“${SCENARIOS[0].request}”</p><p class="o-control"><button type="button" class="btn small o-play">Run this request</button><button type="button" class="btn small o-approve" hidden>Approve</button><span class="o-state" role="status">Ready</span></p></div><ol class="o-steps">${li(SCENARIOS[0].steps.map((s) => s[1]))}</ol></div>
</div>
<p class="fine">Illustration with fixed example requests. No AI model runs on this page.</p>`;

export const stack = (up = '') => `<div class="tech-grid">${STACK.map((g) => `<section class="tg"><h3>${g.name}</h3><p>${g.note}</p><ul>${g.items.map((i) => i.href ? `<li><a href="${up}${i.href}" title="Used in: ${i.where}">${i.name}</a></li>` : `<li><span>${i.name}</span></li>`).join('')}</ul></section>`).join('\n  ')}</div>
<p class="tech-key"><span class="k1">Used in work shown on this site. Select one to see where.</span><span class="k2">Offered for client projects.</span></p>`;

const NODES = [
  ['input', 'Input', 'A customer email'],
  ['process', 'Processing', 'Clean the text'],
  ['model', 'AI model', 'Find the details'],
  ['check', 'Check', 'Is it complete?'],
  ['output', 'Output', 'Record'],
];

export const homeBody = ({ SITE, QUOTES }) => `<section class="hero" id="top"><div class="w">
  <div class="intro">
    <p class="avail">Available for new projects, Paris area or remote</p>
    <h1>Custom software, <span>with AI built in.</span></h1>
    <div class="say"><p class="lead">We don’t just use AI tools. We engineer intelligent solutions that solve real business problems, connected to the systems you already use.</p>
    <p class="roles"><span>AI and automation</span><span>Backend and data</span><span>Web, mobile, real-time</span></p>
    <p class="actions"><a class="btn" href="contact.html">Discuss your project</a><a class="btn ghost" href="#work">See what we build</a></p></div>
  </div>
  <div class="stage">
    <div class="scene" data-scene="studio">${studio()}</div>
    <div class="scene" data-scene="spatial"><canvas role="img" aria-label="3D view with three objects: AI, game and web engineering. Drag to turn it."></canvas>
      <div class="tools"><fieldset class="seg"><legend>Display</legend>${radio('view-mode', 'lit', 'Rendered', true)}${radio('view-mode', 'wire', 'Wireframe')}</fieldset><fieldset class="seg"><legend>Camera</legend>${radio('view-cam', 'persp', 'Persp.', true)}${radio('view-cam', 'front', 'Front')}${radio('view-cam', 'top', 'Top')}</fieldset></div>
      <div class="inspector"><fieldset class="seg objs"><legend>Selected object</legend>${radio('view-obj', 'ai', 'AI', true)}${radio('view-obj', 'game', 'Game')}${radio('view-obj', 'web', 'Web')}</fieldset>
        <p class="obj-text" aria-live="polite"></p><dl><div><dt>Triangles</dt><dd data-tris>0</dd></div><div><dt>Turn</dt><dd data-yaw>0°</dd></div><div><dt>Tilt</dt><dd data-pitch>0°</dd></div></dl><a class="obj-link" href="solutions/ai-teams.html">See the solution</a></div></div>
    <div class="scene" data-scene="blueprint">${drawing()}</div>
  </div>
</div>
<div class="telemetry"><div class="w"><dl aria-label="Page status">
  <div><dt>System</dt><dd data-t="system" class="ok">Online</dd></div>
  <div><dt>Engine</dt><dd data-t="engine">HTML</dd></div>
  <div><dt>Frames</dt><dd data-t="fps">idle</dd></div>
  <div><dt>Frame time</dt><dd data-t="ms">idle</dd></div>
  <div class="sim"><dt>AI latency</dt><dd data-t="latency">0 ms</dd></div>
  <div><dt>AI pipeline</dt><dd data-t="pipeline" class="ok">Ready</dd></div></dl>
  <button type="button" class="render" aria-pressed="false"><span>Render</span> <b data-t="render">Active</b></button>
  <p class="legend">Live values. <span>Dashed: simulated</span></p></div></div>
</section>

<section class="projects" id="work"><div class="w">
  <header class="shead"><h2>What we can build for you</h2><p>Six kinds of systems, each adapted to the client. They show our approach and are not client references. <a href="solutions.html">All solutions</a></p></header>
  <div class="cards">${SOLUTIONS.map((s) => card(s)).join('\n  ')}</div>
</div></section>

<section class="orchestration" id="orchestration"><div class="w">
  <header class="shead"><h2>AI teams that work inside your business</h2><p>People write what they need. Agents do the work in your systems. Rules and people keep control. <a href="solutions/ai-teams.html">How it is built</a></p></header>
  ${orchestra()}
</div></section>

<section class="lab" id="lab"><div class="w">
  <header class="shead"><h2>Test the control around the AI</h2><p>Set when software may decide and when a person must. Drag the nodes, change the settings and press Start. Fixed word rules stand in for the AI model, so nothing leaves your browser.</p></header>
  <div class="editor">
    <div class="bar-top"><button type="button" class="btn small" id="run">Start</button><button type="button" class="btn small ghost" id="reset">Reset</button><p id="run-state" role="status">Ready. Select a node to change it.</p></div>
    <div class="board" id="board"><svg aria-hidden="true">${NODES.slice(1).map((_, i) => `<g data-wire="${i}"><path class="wire"/><path class="flow" pathLength="100"/></g>`).join('')}</svg>
      ${NODES.map(([k, name, sub], i) => `<button type="button" class="pn" data-node="${k}" data-i="${i}" data-state="idle" aria-pressed="${i === 0}"><span class="pn-top"><i></i>${name}</span><span class="pn-sub">${sub}</span></button>`).join('\n      ')}</div>
    <aside class="panel" id="panel" aria-label="Settings of the selected node">
      <div data-for="input"><h3>Input</h3><div class="picks" role="group" aria-label="Sample emails"><button type="button" data-sample="complete" aria-pressed="true">Complete</button><button type="button" data-sample="partial" aria-pressed="false">Half empty</button><button type="button" data-sample="unclear" aria-pressed="false">No order</button></div><label for="p-text">Or write your own</label><textarea id="p-text" rows="8" maxlength="1200" data-samples="${attr(JSON.stringify(SAMPLES))}">${SAMPLES.complete}</textarea></div>
      <div data-for="process" hidden><h3>Processing</h3><label class="switch"><input type="checkbox" id="p-mask"><span>Hide email addresses and phone numbers</span></label><p class="help">The model then never sees them, but the record will miss the contact.</p><h4>Text after this step</h4><pre data-out="process">Press Start to see it.</pre></div>
      <div data-for="model" hidden><h3>AI model</h3>${range('p-delay', 'Answer time (simulated)', 200, 2000, 100, 700, ' ms')}<h4>What it found</h4><div data-out="model"><p class="help">Press Start to see it.</p></div></div>
      <div data-for="check" hidden><h3>Check</h3>${range('p-need', 'Save without a person from', 0, 100, 5, 80, '%')}<p class="help">Below this share of filled fields, a person has to approve.</p><h4>Result</h4><p data-out="check">Press Start to see it.</p></div>
      <div data-for="output" hidden><h3>Output</h3><p data-out="verdict">Press Start to see it.</p><button type="button" class="btn small" id="approve" hidden>Approve</button><pre data-out="output" hidden></pre></div>
    </aside>
  </div>
</div></section>

<section class="technology" id="technology"><div class="w">
  <header class="shead"><h2>The whole stack, not only the prompt</h2><p>An AI model is one part. The interface, rules, data, access and hosting around it decide whether it is useful in a business.</p></header>
  ${stack()}
</div></section>

<section class="closing" id="talk"><div class="w">
  <figure class="quote"><blockquote>“${QUOTES[1][0]}”</blockquote><figcaption>${QUOTES[1][1]}, ${QUOTES[1][2]}. Colleague, LinkedIn recommendation, January 2022</figcaption></figure>
  <div class="cta"><div class="backdrop" aria-hidden="true"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><path d="M0 200H800M400 0V400M0 0L800 400M800 0L0 400"/><circle cx="400" cy="200" r="60"/><circle cx="400" cy="200" r="120"/><circle cx="400" cy="200" r="190"/><circle cx="400" cy="200" r="300"/></svg></div>
    <h2>Tell us what should work better.</h2>
    <p>Describe the process, the systems involved and what goes wrong today. We reply with questions, a first technical idea and an honest view of whether software is the answer.</p>
    <p class="actions"><a class="btn" href="contact.html">Describe your project</a><a class="btn ghost" href="services.html#process">How we work</a></p>
    <dl class="block"><div><dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>Led by</dt><dd>${SITE.name}, software engineer, 12+ years</dd></div><div><dt>Based in</dt><dd>Paris area, France</dd></div><div><dt>Languages</dt><dd>English, French</dd></div><div><dt>Profiles</dt><dd><a href="${SITE.linkedin}">LinkedIn</a> <a href="${SITE.github}">GitHub</a> <a href="${SITE.upwork}">Upwork</a></dd></div></dl></div>
</div></section>`;
