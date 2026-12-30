// Markup of the home page and of the parts it shares with the solution pages. Wording and facts are in solutions.mjs and lab.mjs.
import { SOLUTIONS, STACK, AREAS, EVIDENCE, EXPERIENCE, NEXT, GAMES, STUDIO } from './solutions.mjs';
import { COLUMNS, SCENARIOS } from '../lab/orchestra.js';
import { PROBLEMS, STAGES, codeView, appView } from '../lab/studio.js';
import { SAMPLES } from '../lab/pipeline.js';

const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
const attr = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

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
  live: `${box(24, 60, 104, 74, '')}${bars(38, 80, [60, 76, 44])}${box(24, 158, 50, 62, '')}${bars(33, 178, [30, 22])}${link('M128 97C165 97 160 120 190 120')}${link('M74 189C150 189 140 120 190 120')}${box(190, 92, 88, 56, 'Server', 'hot')}${link('M278 120C312 120 306 84 340 84')}${box(340, 38, 90, 92, '')}<path class="ln" d="M358 98l27-46 27 46zM385 52v46"/><text class="cap" x="350" y="190" text-anchor="middle">One shared state</text>`,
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
      <p class="w-note">Simulated example</p></div>`; };

export const orchestra = () => `<p class="demo-label"><b>Interactive prototype with simulated AI.</b> In a real installation, a language model reads the request and the agents call your systems through their APIs.</p><div class="orch">
  <div class="o-top"><fieldset class="seg"><legend>Example request</legend>${SCENARIOS.map((s, i) => radio('scenario', s.id, s.label, i === 0)).join('')}</fieldset></div>
  <div class="map"><svg aria-hidden="true"></svg>${COLUMNS.map(([name, list]) => `<div class="o-col"><h3>${name}</h3><ul>${list.map(([k, label]) => `<li data-o="${k}">${label}</li>`).join('')}</ul></div>`).join('')}</div>
  <div class="o-run"><div><p class="o-request">“${SCENARIOS[0].request}”</p><p class="o-control"><button type="button" class="btn small o-play">Run this request</button><button type="button" class="btn small o-approve" hidden>Approve</button><span class="o-state" role="status">Ready</span></p></div><ol class="o-steps">${li(SCENARIOS[0].steps.map((s) => s[1]))}</ol></div>
</div>`;

export const stack = (up = '') => `<div class="tech-grid">${STACK.map((g) => `<section class="tg"><h3>${g.name}</h3><p>${g.note}</p><ul>${g.items.map((i) => i.href ? `<li><a href="${up}${i.href}" title="Used in: ${i.where}">${i.name}</a></li>` : `<li><span>${i.name}</span></li>`).join('')}</ul></section>`).join('\n  ')}</div>
<p class="tech-key"><span class="k1">Used in work shown on this site. Select one to see where.</span><span class="k2">Offered for client projects.</span></p>`;

const NODES = [
  ['input', 'Input', 'A customer email'],
  ['process', 'Processing', 'Clean the text'],
  ['model', 'AI model', 'Find the details'],
  ['check', 'Check', 'Is it complete?'],
  ['output', 'Output', 'Record'],
];

// The control around the AI, on the page about document processing.
export const editor = () => `<p class="demo-label"><b>Interactive prototype with simulated AI.</b> Fixed word rules stand in for the model, so nothing leaves your browser. In a real installation, a language model reads the document and the same rules decide what a person has to see.</p>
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
  </div>`;

// Our own 3D engine work, on the page about real-time systems. The box always uses the Spatial design.
export const viewport = () => `<div class="viewport" data-theme="spatial"><canvas role="img" aria-label="3D view with three objects: AI, games and web systems. Drag to turn it."></canvas>
      <div class="tools"><fieldset class="seg"><legend>Display</legend>${radio('view-mode', 'lit', 'Rendered', true)}${radio('view-mode', 'wire', 'Wireframe')}</fieldset><fieldset class="seg"><legend>Camera</legend>${radio('view-cam', 'persp', 'Persp.', true)}${radio('view-cam', 'front', 'Front')}${radio('view-cam', 'top', 'Top')}</fieldset></div>
      <div class="inspector"><fieldset class="seg objs"><legend>Selected object</legend>${radio('view-obj', 'ai', 'AI', true)}${radio('view-obj', 'game', 'Game')}${radio('view-obj', 'web', 'Web')}</fieldset>
        <p class="obj-text" aria-live="polite"></p><dl><div><dt>Triangles</dt><dd data-tris>0</dd></div><div><dt>Turn</dt><dd data-yaw>0°</dd></div><div><dt>Tilt</dt><dd data-pitch>0°</dd></div></dl><a class="obj-link" href="solutions/ai-teams.html">See the solution</a></div></div><p class="actions"><button type="button" class="btn small ghost still">Pause movement</button></p>`;

export const games = (up = '') => `<ul class="games">${GAMES.map(([id, name, what, app]) => `<li><video class="loop" src="${up}media/game-${id}.mp4" poster="${up}media/game-${id}.jpg" width="720" height="1280" muted loop playsinline controls preload="none" aria-label="Recording of the game ${attr(name)}"></video><h3>${attr(name)}</h3><p>${what}</p><a href="https://play.google.com/store/apps/details?id=${app}" aria-label="${attr(name)} on Google Play">Google Play</a></li>`).join('')}</ul>`;

export const studioWork = () => `<ul class="titles">${STUDIO.map((s) => `<li><a class="yt" href="https://www.youtube.com/watch?v=${s.video}" data-yt="${s.video}" aria-label="Play video: ${s.film}"><img src="https://i.ytimg.com/vi/${s.video}/maxresdefault.jpg" width="1280" height="720" loading="lazy" alt=""><span aria-hidden="true"></span></a><p class="film">${s.film}</p><h3>${s.name}</h3><p class="cat">${s.when}</p><p>${s.role}</p><a href="${s.site}">${s.link ?? `${s.name} website`}</a></li>`).join('')}</ul>`;

const proof = (e) => `<article class="ev"><div class="ev-pic">${e.video ? `<video class="loop" src="media/${e.video[0]}.mp4" poster="media/${e.video[0]}.jpg" width="760" height="800" muted loop playsinline controls preload="none" aria-label="${e.video[1]}"></video>` : `<img src="${e.img[0]}" width="${e.img[1]}" height="${e.img[2]}" loading="lazy" alt="${e.img[3]}">`}</div>
    <div class="ev-text"><p class="cat">${e.kind}</p><h3>${e.title}</h3><p class="ev-problem">${e.problem} ${e.built}</p><dl><div><dt>Works today</dt><dd>${e.works}</dd></div><div><dt>Good to know</dt><dd>${e.not}</dd></div></dl><ul class="chips">${li(e.stack)}</ul><p>${e.links.map(([name, href]) => `<a href="${href}">${name}</a>`).join('')}</p></div></article>`;

export const homeBody = ({ SITE, QUOTES }) => `<section class="hero" id="top"><div class="w">
  <div class="intro">
    <p class="avail">Available for new projects, Paris area or remote</p>
    <h1>AI-powered software. <span>Built around your business.</span></h1>
    <p class="lead">We don’t just use AI tools. We engineer software, AI agents and automation that connect your systems and solve real business problems.</p>
    <p class="for">For businesses, startups and teams that need more than off-the-shelf software.</p>
    <p class="actions"><a class="btn" href="contact.html">Discuss your project</a><a class="btn ghost" href="#evidence">See working systems</a></p>
  </div>
  <div class="stage">${studio()}</div>
</div></section>

<section class="evidence" id="evidence"><div class="w">
  <header class="shead"><h2>Working systems you can inspect</h2><p>All three are our own work, not client projects. Each one says what works and what does not. <a href="projects.html">All reference work</a></p></header>
  ${EVIDENCE.map(proof).join('\n  ')}
</div></section>

<section class="areas" id="work"><div class="w">
  <header class="shead"><h2>What we can build for you</h2><p>Start with the problem. We choose the technology that fits it. <a href="technology.html">Our full technology range</a></p></header>
  <div class="area-grid">${AREAS.map((a) => `<article class="area"><svg class="art" viewBox="0 0 450 240" aria-hidden="true">${ART[a.art]}</svg><div><h3>${a.name}</h3><p>${a.text}</p><ul>${a.links.map((id) => { const s = SOLUTIONS.find((x) => x.id === id); return `<li><a href="solutions/${id}.html">${s.title}</a></li>`; }).join('')}</ul></div></article>`).join('\n  ')}</div>
</div></section>

<section class="lead-by" id="experience"><div class="w">
  <header class="who"><h2>You work directly with the engineer who builds it</h2><div><p>${SITE.name} leads every project: a senior software engineer with 12+ years of experience, much of it in software that many people use at the same moment. That work taught us to plan for failure first, and it is how we build AI systems today.</p><p class="actions"><a class="btn small ghost" href="${SITE.linkedin}">LinkedIn profile</a><a class="btn small ghost" href="${SITE.github}">GitHub</a></p></div></header>
  <h3 class="jobs-title">Experience in companies</h3>
  <ol class="jobs">${EXPERIENCE.map((e) => `<li><p class="j-when">${e.when}</p><div><h4>${e.where}</h4><p class="j-place">${e.place}</p></div><div><p>${e.did}</p>${e.link ? `<a href="${e.link[1]}">${e.link[0]}</a>` : ''}</div><ul class="chips" aria-label="Technologies">${li(e.tech)}</ul></li>`).join('')}</ol>
  <div class="recs"><h3>Professional recommendations</h3><div>${[QUOTES[1], QUOTES[0]].map(([t, n, role]) => `<figure><blockquote>“${t}”</blockquote><figcaption>${n}, ${role}. Former colleague, <a href="${SITE.linkedin}">LinkedIn</a>, January 2022</figcaption></figure>`).join('')}</div></div>
</div></section>

<section class="technology" id="stack"><div class="w">
  <header class="shead"><h2>The whole stack, not only the prompt</h2><p>An AI model is one part. The interface, rules, data, access and hosting around it decide whether it is useful in a business.</p></header>
  ${stack()}
</div></section>

<section class="titles-box" id="studios"><div class="w">
  <header class="shead"><h2>Products Wasim worked on</h2><p>Built by studio teams. The titles and videos belong to their companies and play from YouTube.</p></header>
  ${studioWork()}
</div></section>

<section class="played" id="games"><div class="w">
  <header class="shead"><h2>Games we built and released</h2><p>Real recordings of our own mobile games, made with Unity. <a href="work/multiplayer.html">More about our real-time work</a></p></header>
  ${games()}
</div></section>

<section class="closing" id="talk"><div class="w">
  <div class="cta"><div class="backdrop" aria-hidden="true"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><path d="M0 200H800M400 0V400M0 0L800 400M800 0L0 400"/><circle cx="400" cy="200" r="60"/><circle cx="400" cy="200" r="120"/><circle cx="400" cy="200" r="190"/><circle cx="400" cy="200" r="300"/></svg></div>
    <h2>Let’s solve a real business problem.</h2>
    <p>Tell us what you want to improve, automate or build. This is what happens next.</p>
    <ol class="next">${NEXT.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
    <p class="actions"><a class="btn" href="contact.html">Discuss your project</a><a class="btn ghost" href="mailto:${SITE.email}">${SITE.email}</a></p>
    <dl class="block"><div><dt>Based in</dt><dd>Paris area, France</dd></div><div><dt>Languages</dt><dd>English, French</dd></div><div><dt>Also on</dt><dd><a href="${SITE.upwork}">Upwork</a></dd></div></dl></div>
</div></section>`;
