// Markup of the home page. Wording and facts are in lab.mjs.
import { CASES, FEATURED, SKILLS, PROOF, DRAWING } from './lab.mjs';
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
  return `<svg class="drawing" viewBox="0 0 720 440" role="group" aria-label="How a task moves through my AI team">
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

const preview = (id) => {
  if (id === 'multiplayer') return netcode(false);
  const [file, w, h, alt] = CASES.find((c) => c.id === id).img;
  return `<img src="img/${file}" width="${w}" height="${h}" loading="lazy" alt="${alt}">`;
};

const NODES = [
  ['input', 'Input', 'A customer email'],
  ['process', 'Processing', 'Clean the text'],
  ['model', 'AI model', 'Find the details'],
  ['check', 'Check', 'Is it complete?'],
  ['output', 'Output', 'Record'],
];

export const homeBody = ({ SITE, QUOTES }) => `<section class="hero" id="top"><div class="w">
  <div class="intro">
    <p class="avail">Available now, Paris area or remote</p>
    <h1>Engineering Intelligence. <span>Building Interactive Worlds.</span></h1>
    <div class="say"><p class="lead">I build AI-powered business solutions, intelligent automation systems, interactive applications, and real-time experiences.</p>
    <p class="roles"><span>AI Engineering</span><span>Software Engineering</span><span>Game Development</span></p>
    <p class="actions"><a class="btn" href="#work">View Projects</a><a class="btn ghost" href="contact.html">Let’s Work Together</a></p></div>
  </div>
  <div class="stage">
    <div class="scene" data-scene="shader"><canvas role="img" aria-label="A living shape drawn by a shader. It follows the pointer."></canvas>
      <form class="params" aria-label="Shader settings">${range('sh-warp', 'Distortion', 0, 100, 1, 46, '%')}${range('sh-bands', 'Contours', 0, 24, 1, 11)}${range('sh-speed', 'Speed', 0, 200, 5, 80, '%')}</form></div>
    <div class="scene" data-scene="spatial"><canvas role="img" aria-label="3D view with three objects: AI, game and web engineering. Drag to turn it."></canvas>
      <div class="tools"><fieldset class="seg"><legend>Display</legend>${radio('view-mode', 'lit', 'Rendered', true)}${radio('view-mode', 'wire', 'Wireframe')}</fieldset><fieldset class="seg"><legend>Camera</legend>${radio('view-cam', 'persp', 'Persp.', true)}${radio('view-cam', 'front', 'Front')}${radio('view-cam', 'top', 'Top')}</fieldset></div>
      <div class="inspector"><fieldset class="seg objs"><legend>Selected object</legend>${radio('view-obj', 'ai', 'AI', true)}${radio('view-obj', 'game', 'Game')}${radio('view-obj', 'web', 'Web')}</fieldset>
        <p class="obj-text" aria-live="polite"></p><dl><div><dt>Triangles</dt><dd data-tris>0</dd></div><div><dt>Turn</dt><dd data-yaw>0°</dd></div><div><dt>Tilt</dt><dd data-pitch>0°</dd></div></dl><a class="obj-link" href="work/ai-team.html">Open the project</a></div></div>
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
  <header class="shead"><h2>Selected projects</h2><p>Three areas, one project from each. <a href="projects.html">All projects</a></p></header>
  <div class="cards">${FEATURED.map((f) => { const c = CASES.find((x) => x.id === f.id); return `<article class="card"><div class="pv">${preview(f.id)}</div><div class="cb"><p class="cat">${f.cat}</p><h3><a href="work/${f.id}.html">${c.title}</a></h3><p class="what">${f.desc}</p><ul class="points">${li(f.points)}</ul><ul class="chips">${li(f.stack)}</ul><p class="kind">${c.type}</p><span class="go" aria-hidden="true">View project</span></div></article>`; }).join('\n  ')}</div>
</div></section>

<section class="lab" id="lab"><div class="w">
  <header class="shead"><h2>Try an AI pipeline</h2><p>Drag the nodes, change their settings and press Start. Fixed word rules stand in for the AI model, so nothing leaves your browser.</p></header>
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

<section class="skills" id="skills"><div class="w">
  <header class="shead"><h2>Skills, and where I used them</h2><p>Choose a skill to see its tools and the projects behind it.</p></header>
  <div class="graph"><svg aria-hidden="true"></svg>
    <ul class="sk">${SKILLS.map(([name, tools, proof], i) => `<li><button type="button" data-proof="${proof.join(' ')}" data-tools="${attr(tools)}" aria-pressed="${i === 0}">${name}</button></li>`).join('')}</ul>
    <div class="tools-out" role="status"><p></p></div>
    <ul class="pr">${Object.entries(PROOF).map(([k, [name, href]]) => `<li data-key="${k}"><a href="${href}">${name}</a></li>`).join('')}</ul></div>
</div></section>

<section class="closing" id="talk"><div class="w">
  <figure class="quote"><blockquote>“${QUOTES[1][0]}”</blockquote><figcaption>${QUOTES[1][1]}, ${QUOTES[1][2]}. Colleague, LinkedIn recommendation, January 2022</figcaption></figure>
  <div class="cta"><div class="backdrop" aria-hidden="true"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><path d="M0 200H800M400 0V400M0 0L800 400M800 0L0 400"/><circle cx="400" cy="200" r="60"/><circle cx="400" cy="200" r="120"/><circle cx="400" cy="200" r="190"/><circle cx="400" cy="200" r="300"/></svg></div>
    <h2>Have a system in mind? Let’s build it.</h2>
    <p>For a job, a freelance mission or a first idea. A few lines are enough.</p>
    <p class="actions"><a class="btn" href="contact.html">Describe your project</a><a class="btn ghost" href="mailto:${SITE.email}">${SITE.email}</a></p>
    <dl class="block"><div><dt>Based in</dt><dd>Paris area, France</dd></div><div><dt>Languages</dt><dd>English, French</dd></div><div><dt>Profiles</dt><dd><a href="${SITE.linkedin}">LinkedIn</a> <a href="${SITE.github}">GitHub</a> <a href="${SITE.upwork}">Upwork</a></dd></div></dl></div>
</div></section>`;
