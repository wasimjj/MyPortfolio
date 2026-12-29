// Turns src/content.mjs into the finished pages. Run: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { SITE, PROBLEMS, SERVICES, WORK, MORE, STEPS, WHY, QUOTES } from './src/content.mjs';
import { CASES } from './src/lab.mjs';
import { SOLUTIONS, RANGE } from './src/solutions.mjs';
import { homeBody, netcode, orchestra, card, stack, editor, viewport, games, studioWork } from './src/home.mjs';

const ICONS = {
  agent: '<circle cx="24" cy="24" r="7"/><path d="M24 4v13M24 31v13M4 24h13M31 24h13"/><circle cx="24" cy="4" r="2.5"/><circle cx="44" cy="24" r="2.5"/><circle cx="24" cy="44" r="2.5"/><circle cx="4" cy="24" r="2.5"/>',
  voice: '<path d="M6 19v10M14 12v24M22 5v38M30 14v20M38 9v30M45 20v8"/>',
  software: '<rect x="4" y="8" width="40" height="32" rx="4"/><path d="M4 17h40M18 24l-6 5 6 5M30 24l6 5-6 5"/>',
  data: '<ellipse cx="24" cy="10" rx="17" ry="6"/><path d="M7 10v14c0 3.3 7.600 6 17 6s17-2.700 17-6V10M7 24v14c0 3.300 7.600 6 17 6s17-2.700 17-6V24"/>',
  vision: '<path d="M4 14V4h10M34 4h10v10M44 34v10H34M14 44H4V34"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/>',
  backend: '<rect x="5" y="5" width="38" height="11" rx="3"/><rect x="5" y="19" width="38" height="11" rx="3"/><rect x="5" y="33" width="38" height="11" rx="3"/><path d="M12 10.500h6M12 24.500h6M12 38.500h6"/>',
};
const icon = (n) => `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[n]}</svg>`;
const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8l7 16 6-13 6 13 7-16"/><circle cx="16" cy="11" r="3"/></svg>';

const SWATCH = {
  shader: ['Shader', 'background:#0A0B0E;border:1px solid #323948', '<g stroke="none" fill="#00F0FF"><circle cx="19" cy="14" r="2.4"/><circle cx="12" cy="14" r="1.700"/><circle cx="26" cy="14" r="1.700"/><circle cx="19" cy="7" r="1.700"/><circle cx="19" cy="21" r="1.700"/><g fill="#10B981"><circle cx="12" cy="7" r="1.100"/><circle cx="26" cy="7" r="1.100"/><circle cx="12" cy="21" r="1.100"/><circle cx="26" cy="21" r="1.100"/><circle cx="5" cy="14" r="1"/><circle cx="33" cy="14" r="1"/></g></g>'],
  glass: ['Glass', 'background:linear-gradient(130deg,#0f8c8c,#123a5c 45%,#a5426f);border:1px solid #ffffff55', '<rect x="8" y="6" width="22" height="16" rx="4" fill="#ffffff38" stroke="#fff" stroke-width="1"/><path stroke="#fff" d="M12 11h9M12 16h14"/>'],
  clay: ['Clay', 'background:#DCE6EC;border:1px solid #a9bac5', '<circle cx="15" cy="14" r="7.500" fill="#3455C9" stroke="none"/><circle cx="26" cy="17" r="5" fill="#EE7752" stroke="none"/><path stroke="#ffffffb0" stroke-width="2" stroke-linecap="round" d="M11 11.500a5 5 0 0 1 4-2.500"/>'],
  spatial: ['Spatial', 'background:linear-gradient(135deg,#3a3d5c,#1c1e26);border:1px solid #ffffff40', '<path stroke="#F59E0B" d="M19 5l9 4.500v9L19 23l-9-4.500v-9zM10 9.500l9 4.500 9-4.500M19 14v9"/>'],
  blueprint: ['Blueprint', 'background:#F8F9FA;border:1px solid #0F172A', '<g stroke="#0F172A"><path d="M5 6h8v6H5zM25 16h8v6h-8z"/><path stroke="#FF4D00" d="M13 9c8 0 4 10 12 10"/></g>'],
};
const dock = `<fieldset class="dock"><legend>Design of this website</legend><div><span class="thumb" aria-hidden="true"></span>${Object.entries(SWATCH).map(([k, [name, style, art]]) => `<label><input type="radio" name="theme" value="${k}"${k === 'shader' ? ' checked' : ''}><svg viewBox="0 0 38 28" style="${style}" aria-hidden="true">${art}</svg><span>${name}</span></label>`).join('')}</div></fieldset>`;

function layout({ path, title, desc, body, scripts = '', styles = [], index = true, data }) {
  const r = '../'.repeat(path.split('/').length - 1), url = SITE.url + (path === 'index.html' ? '' : path);
  const home = r + 'index.html';
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="shader">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${index ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0A0B0E">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23101321'/><path d='M5 9l6 14 5-11 5 11 6-14' fill='none' stroke='%239d86ff' stroke-width='3' stroke-linejoin='round' stroke-linecap='round'/></svg>">
<link rel="stylesheet" href="${r}styles.css">
<link rel="stylesheet" href="${r}themes.css">${styles.map((s) => `\n<link rel="stylesheet" href="${r}${s}">`).join('')}
<script>(d=>{d.classList.add('js');try{const t=localStorage.theme;if(/^(${Object.keys(SWATCH).join('|')})$/.test(t))d.dataset.theme=t}catch{}})(document.documentElement)</script>
<script src="${r}theme.js" defer></script>
<script src="${r}site.js" defer></script>${scripts.replaceAll('{r}', r)}${data ? `\n<script type="application/ld+json">${JSON.stringify(data)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><div class="w">
  <a class="logo" href="${home}">${logo}<span>${SITE.name}</span></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="links">Menu</button>
  <nav id="links" aria-label="Main"><a href="${r}solutions.html">Solutions</a><a href="${r}projects.html">Reference work</a><a href="${r}services.html">Services</a><a href="${r}technology.html">Technology</a><a href="${r}about.html">About</a><a class="btn small" href="${r}contact.html">Discuss a project</a></nav>
</div></header>
<main id="main">
${body.replaceAll('{r}', r)}
</main>
<footer class="foot"><div class="w">
  <div class="fbrand"><a class="logo" href="${home}">${logo}<span>${SITE.name}</span></a><p>AI engineering, automation, data and custom software for businesses. Based in France, working remotely.</p></div>
  <nav aria-label="Solutions"><h2>Solutions</h2>${SOLUTIONS.map((s) => `<a href="${r}solutions/${s.id}.html">${s.title}</a>`).join('')}</nav>
  <nav aria-label="Services"><h2>Services</h2>${SERVICES.map((s) => `<a href="${r}services/${s.id}.html">${s.title}</a>`).join('')}</nav>
  <nav aria-label="Company"><h2>Company</h2><a href="${r}projects.html">Reference work</a><a href="${r}technology.html">Technology</a><a href="${r}videos.html">Videos</a><a href="${r}about.html">About</a><a href="${r}contact.html">Contact</a><a href="${SITE.linkedin}">LinkedIn</a><a href="${SITE.github}">GitHub</a><a href="${SITE.youtube}">YouTube</a><a href="${r}privacy.html">Privacy Policy</a></nav>
  <p class="copy">© 2026 ${SITE.name}</p>
</div></footer>
${dock}
</body>
</html>
`;
  writeFileSync(new URL(path, import.meta.url), html);
  return index ? url : null;
}

const close = `<section class="final"><div class="w reveal"><h2>Have a Business Challenge? Let’s Engineer the Solution.</h2><p>Tell us what is slowing your business down. We’ll explore how AI, automation and intelligent software can help.</p><p class="actions"><a class="btn" href="{r}contact.html">Start a Conversation</a><a class="btn ghost" href="{r}solutions.html">Explore Our Solutions</a></p></div></section>`;

const status = (w) => `<span class="status ${w.status[0]}">${w.status[1]}</span>`;
const avatar = (n) => `<span class="avatar" aria-hidden="true">${n.split(' ').map((x) => x[0]).join('')}</span>`;
const quotes = `<div class="quotes">${QUOTES.map(([t, n, role]) => `<figure><blockquote>“${t}”</blockquote><figcaption>${avatar(n)}<span><b>${n}</b>${role}<br>Colleague, LinkedIn recommendation, January 2022</span></figcaption></figure>`).join('')}</div>`;
const film = (file, img, w, h, label) => `<button class="play" type="button" data-video="{r}media/${file}" aria-label="${label}"><img src="{r}media/${img}" width="${w}" height="${h}" loading="lazy" alt=""><span>Play with sound</span></button>`;

const urls = [];
// Old links to sections of the former home page lead to the pages that hold them now.
const MOVED = { services: 'services.html#services', solutions: 'solutions.html', technology: 'technology.html', skills: 'technology.html', orchestration: 'solutions/ai-teams.html#how', lab: 'solutions/document-processing.html#try', process: 'services.html#process', why: 'services.html#why', testimonials: 'about.html', videos: 'videos.html', showreel: 'videos.html#showreel', adverts: 'videos.html#adverts', 'course-ad': 'videos.html#course-ad' };
urls.push(layout({
  path: 'index.html', title: 'Wasim Bashir | AI and software engineering for businesses', desc: 'AI-powered software built around your business: AI agents, automation, custom platforms and data, connected to the systems you already use.',
  styles: ['home.css'],
  scripts: `\n<script>{const to=${JSON.stringify(MOVED)}[location.hash.slice(1)];if(to)location.replace(to)}</script>\n<script type="module" src="lab/home.js"></script>`,
  data: { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: SITE.name, url: SITE.url, email: SITE.email, image: SITE.url + 'img/share.jpg', description: 'Custom software and AI engineering for businesses.', address: { '@type': 'PostalAddress', addressCountry: 'FR' }, founder: { '@type': 'Person', name: SITE.name }, sameAs: [SITE.linkedin, SITE.github, SITE.youtube, SITE.upwork] },
  body: homeBody({ SITE, QUOTES }),
}));

const head = (title, lead) => `<section class="phead"><div class="w"><p class="crumbs"><a href="{r}index.html">Home</a> / <span aria-current="page">${title}</span></p><h1>${title}</h1><p class="lead">${lead}</p></div></section>`;
urls.push(layout({ path: 'services.html', title: `Services | ${SITE.name}`, desc: 'AI agents, automation, data pipelines and custom software for businesses: what we build and how we work.',
  data: { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: SITE.name, url: SITE.url + 'services.html', email: SITE.email, image: SITE.url + 'img/share.jpg', description: 'AI engineering, automation, data engineering and custom software for businesses.', address: { '@type': 'PostalAddress', addressCountry: 'FR' }, founder: { '@type': 'Person', name: SITE.name } },
  body: `${head('Services', 'AI engineering, automation and custom software for businesses. Start with the problem, or go straight to a service.')}
<section class="problems" id="solutions"><div class="w">
  <h2 class="reveal">What is costing you time?</h2>
  <div class="plist">${PROBLEMS.map((p) => `<article class="reveal"><h3>${p.challenge}</h3><div><h4>Our approach</h4><p>${p.approach}</p></div><div class="gain"><h4>What you gain</h4><p>${p.benefit}</p><a href="${p.work ? `work/${p.work}.html` : 'services/saas-backend.html'}">${!p.work ? 'See how we build it' : p.work === 'support' ? 'Watch it work' : 'Try the prototype'}</a></div></article>`).join('\n  ')}</div>
</div></section>
<section class="services" id="services"><div class="w">
  <div class="split reveal"><h2>What we can build for you</h2><p>From AI agents and automation to intelligent software and data infrastructure, we turn complex business challenges into practical, scalable solutions.</p></div>
  <div class="sgrid reveal">${SERVICES.map((s) => `<a href="services/${s.id}.html">${icon(s.icon)}<h3>${s.title}</h3><p>${s.short}</p><ul>${li(s.uses.map((u) => u[0]))}</ul><span class="more">See what you get</span></a>`).join('')}</div>
  <p class="center"><a class="btn ghost" href="contact.html">Discuss Your Project</a></p>
</div></section>
<section class="how" id="process"><div class="w">
  <h2 class="reveal">How we work</h2>
  <ol class="line reveal">${STEPS.map(([a, b], i) => `<li><span class="num">0${i + 1}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>
<section class="why" id="why"><div class="w">
  <h2 class="reveal">Practical engineering, not AI hype</h2>
  <div class="whygrid reveal"><dl>${WHY.slice(0, 3).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
  <div class="stack" aria-hidden="true"><span>Your team decides</span><span>Checks and limits</span><span>AI model</span><span>Your data and tools</span></div>
  <dl>${WHY.slice(3).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
</div></section>
${close}` }));

urls.push(layout({ path: 'solutions.html', title: `Solutions | ${SITE.name}`, desc: 'Systems we can build: AI teams, assistants, document processing, business platforms, data and real-time software.', styles: ['home.css'], scripts: '\n<script type="module" src="lab/netcode-view.js"></script>',
  body: `${head('Solutions', 'What we can design and build, how it works and where it helps. These are illustrative solutions, not client references. Each page also names what we can show today.')}
<section class="projects"><div class="w"><div class="cards">${SOLUTIONS.map((s) => card(s)).join('\n  ')}</div></div></section>
<section class="tint" id="range"><div class="w"><h2>The full range</h2><ul class="range-list">${RANGE.map(([name, text, id]) => `<li><a href="solutions/${id}.html">${name}</a><span>${text}</span></li>`).join('')}</ul></div></section>
${close}` }));

mkdirSync(new URL('solutions/', import.meta.url), { recursive: true });
SOLUTIONS.forEach((s, i) => {
  const next = SOLUTIONS[(i + 1) % SOLUTIONS.length], team = s.id === 'ai-teams', docs = s.id === 'document-processing';
  urls.push(layout({ path: `solutions/${s.id}.html`, title: `${s.title} | ${SITE.name}`, desc: s.short, styles: ['home.css'], scripts: team ? '\n<script type="module" src="{r}lab/orchestra.js"></script>' : docs ? '\n<script type="module" src="{r}lab/editor.js"></script>' : '',
    data: { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.short, provider: { '@type': 'ProfessionalService', name: SITE.name, url: SITE.url } },
    body: `<section class="phead"><div class="w"><p class="crumbs"><a href="{r}index.html">Home</a> / <a href="{r}solutions.html">Solutions</a> / <span aria-current="page">${s.title}</span></p><h1>${s.title}</h1><p class="lead">${s.lead}</p><p class="actions"><a class="btn" href="{r}contact.html?about=${encodeURIComponent(s.title)}">Discuss this solution</a><a class="btn ghost" href="#shown">What we can show today</a></p></div></section>
<section><div class="w two"><div><h2>The business problem</h2><p>${s.problem}</p></div><div><h2>What we can build</h2><p>${s.build}</p></div></div></section>
<section class="tint" id="how"><div class="w"><h2>${team ? 'Follow a request through the system' : 'How it works'}</h2>${team ? orchestra() : `<ol class="arch">${s.flow.map(([a, b], n) => `<li${n === s.branch[0] ? ' class="fork"' : ''}><b>${a}</b><span>${b}</span>${n === s.branch[0] ? `<em><b>${s.branch[1]}</b>${s.branch[2]}</em>` : ''}</li>`).join('')}</ol>`}</div></section>
${docs ? `<section id="try"><div class="w"><h2>Decide when a person has to look</h2>${editor()}</div></section>` : ''}<section><div class="w"><h2>System architecture</h2><p>Typical parts. The final design depends on your systems, data and rules.</p><ol class="layers">${s.layers.map(([name, parts]) => `<li><h3>${name}</h3><ul>${li(parts)}</ul></li>`).join('')}</ol></div></section>
<section class="tint"><div class="w"><h2>Engineering decisions that matter</h2><dl class="uses">${s.decisions.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section><div class="w two"><div><h2>What it can do</h2><ul class="ticks">${li(s.can)}</ul></div><div><h2>What it can bring</h2><ul class="ticks">${li(s.value)}</ul><h3 class="opt">Possible technology</h3><ul class="chips">${li(s.stack)}</ul></div></div></section>
<section class="tint"><div class="w"><h2>Adapted to different businesses</h2><dl class="uses">${s.fits.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section id="shown"><div class="w two mid"><div><h2>What we can show today</h2><p>${s.shown.text}</p><ul class="shown">${s.shown.links.map(([name, href]) => `<li><a href="{r}${href}">${name}</a></li>`).join('')}</ul></div>${s.shown.img ? `<figure class="shot"><img src="{r}img/${s.shown.img[0]}" width="${s.shown.img[1]}" height="${s.shown.img[2]}" loading="lazy" alt="${s.shown.img[3]}"><figcaption>One task in our own workspace, from request to approval.</figcaption></figure>` : `<div class="honest"><h3>Private work</h3><p>Some of our work is private and does not appear here. We can discuss the approach in a call without sharing anybody’s confidential details.</p></div>`}</div>
<div class="w"><p class="actions"><a class="btn" href="{r}contact.html?about=${encodeURIComponent(s.title)}">Talk about your version</a><a class="btn ghost" href="${next.id}.html">Next: ${next.title}</a></p></div></section>` }));
});

urls.push(layout({ path: 'technology.html', title: `Technology | ${SITE.name}`, desc: 'Languages, AI, backend, data, infrastructure and frontend technology we use, and where you can see it.', styles: ['home.css'],
  body: `${head('Technology', 'An AI model is one part. The interface, rules, data, access and hosting around it decide whether it is useful in a business.')}
<section><div class="w">${stack()}</div></section>
${close}` }));

urls.push(layout({ path: 'projects.html', title: `Reference work | ${SITE.name}`, desc: 'Systems, demos and prototypes that we can show openly. Each one says what it is and what it cannot do.',
  body: `${head('Reference work', 'Small, open examples of parts we build into larger systems. Each one says what it is: a system in use, a demo or a browser prototype. Private work is not shown.')}
<section class="work"><div class="w"><div class="more2">${CASES.map((c) => `<article class="reveal">${c.img ? `<img src="img/${c.img[0]}" width="${c.img[1]}" height="${c.img[2]}" loading="lazy" alt="${c.img[3]}">` : ''}<div><h4><a href="work/${c.id}.html">${c.title}</a></h4><p class="industry">${c.type}</p><p>${c.lead}</p></div></article>`).join('')}</div>
  ${WORK.map((w) => `<article class="case reveal"><div class="info">${status(w)}<h3><a href="work/${w.id}.html">${w.title}</a></h3><p class="industry">${w.industry}</p><p>${w.problem}</p><p class="sol">${w.solution}</p><p class="actions"><a class="btn small" href="work/${w.id}.html">${w.id === 'support' ? 'View the case study' : 'Try the prototype'}</a></p></div><div class="view">${w.visual}</div></article>`).join('\n  ')}
  <h3 class="sub reveal">More of our engineering</h3>
  <div class="more2">${MORE.map((m) => `<article class="reveal" id="${m.title.toLowerCase()}"><img src="img/${m.img}" width="${m.w}" height="${m.h}" loading="lazy" alt="${m.alt}"><div><h4>${m.title}</h4><p class="industry">${m.status}</p><p>${m.text}</p><p class="industry">${m.tech}</p>${m.link ? `<a href="${m.link[0]}">${m.link[1]}</a>` : ''}</div></article>`).join('')}</div>
</div></section>
${close}` }));

urls.push(layout({ path: 'videos.html', title: `Videos | ${SITE.name}`, desc: 'Short product films, a showreel and sample adverts made with our own tools.',
  body: `${head('Videos', 'Short product films and sample adverts, from script to sound.')}
<section class="show" id="videos"><div class="w">
  <div class="split reveal"><h2>Your product, explained in 30 seconds</h2><p>We also make short product films. We recorded our own systems and prototypes, then added a script, animation, music and an AI-generated voice.</p></div>
  <div class="films reveal"><figure>${film('support.mp4', 'support.jpg', 1100, 619, 'Play the 26-second customer support film')}<figcaption>Customer support, 26 seconds</figcaption></figure><figure>${film('automation.mp4', 'automation.jpg', 1100, 619, 'Play the 25-second business automation film')}<figcaption>Business automation, 25 seconds</figcaption></figure><figure>${film('data.mp4', 'data.jpg', 1100, 619, 'Play the 25-second data and analytics film')}<figcaption>Data and analytics, 25 seconds</figcaption></figure><figure>${film('custom.mp4', 'custom.jpg', 1100, 619, 'Play the 25-second custom applications film')}<figcaption>Custom applications, 25 seconds</figcaption></figure><figure>${film('knowledge.mp4', 'knowledge.jpg', 1100, 618, 'Play the 26-second company knowledge film')}<figcaption>Company knowledge, 26 seconds</figcaption></figure><figure class="tall">${film('support-short.mp4', 'support-short.jpg', 540, 960, 'Play the 13-second vertical customer support film')}<figcaption>Social version, 13 seconds</figcaption></figure></div>
  <div class="films ads reveal" id="showreel"><div><h2>What we build, in 24 seconds</h2><p>Customer support, automation, data checks, apps and document answers in one showreel. Next to it is a 14-second film about daily busywork. We made the 3D scenes in code, without a camera or stock footage.</p><p class="note">The software screens in the showreel are our own software and working prototypes with sample data, and its voice is AI-generated. The phone screens in the busywork film are illustrations.</p></div><figure>${film('showreel.mp4', 'showreel.jpg', 600, 1066, 'Play the 24-second showreel')}<figcaption>Showreel, 24 seconds</figcaption></figure><figure>${film('busywork.mp4', 'busywork.jpg', 600, 1066, 'Play the 14-second busywork film')}<figcaption>Let the busywork run itself, 14 seconds</figcaption></figure></div>
  <div class="films ads reveal" id="adverts"><div><h2>Adverts that make people hungry</h2><p>We also create short vertical adverts for social media, for one product or a whole menu. We plan the shots, create the pictures and movement with AI, then edit them with sound, titles and your brand.</p><p class="note">Sample work. Ember House is an invented brand, and the food pictures are AI-generated.</p></div><figure>${film('burger-ad.mp4', 'burger-ad.jpg', 600, 1066, 'Play the 19-second sample burger advert')}<figcaption>One product, 19 seconds</figcaption></figure><figure>${film('restaurant-ad.mp4', 'restaurant-ad.jpg', 600, 1066, 'Play the 18-second sample restaurant advert')}<figcaption>Full menu, 18 seconds</figcaption></figure></div>
  <div class="films ads reveal" id="course-ad"><div><h2>Course adverts that tell a story</h2><p>A student is stuck, joins a live class and walks into the exam prepared, in 22 seconds. It has a voice, music and captions, so it also works with the sound off. We fit each version to its own format.</p><p class="note">Sample work. Corvane IT Academy is an invented brand. The people, pictures and voice are AI-generated.</p></div><figure>${film('course-ad.mp4', 'course-ad.jpg', 600, 1066, 'Play the 22-second sample course advert')}<figcaption>Vertical, 22 seconds</figcaption></figure><figure>${film('course-ad-square.mp4', 'course-ad-square.jpg', 600, 600, 'Play the square version of the sample course advert')}<figcaption>Square, 22 seconds</figcaption></figure></div>
</div></section>
${close}` }));

mkdirSync(new URL('services/', import.meta.url), { recursive: true });
mkdirSync(new URL('work/', import.meta.url), { recursive: true });
const crumbs = (label, page, title) => `<p class="crumbs"><a href="{r}index.html">Home</a> / <a href="{r}${page}.html">${label}</a> / <span aria-current="page">${title}</span></p>`;

for (const s of SERVICES) {
  const w = WORK.find((x) => x.id === s.work);
  urls.push(layout({ path: `services/${s.id}.html`, title: `${s.title} | ${SITE.name}`, desc: `${s.lead} ${s.short}`,
    data: { '@context': 'https://schema.org', '@type': 'Service', name: s.title.replace('&', 'and'), description: s.short, provider: { '@type': 'ProfessionalService', name: SITE.name, url: SITE.url } },
    body: `<section class="phead"><div class="w">${crumbs('Services', 'services', s.title)}${icon(s.icon)}<h1>${s.title}</h1><p class="lead">${s.lead}</p><p class="actions"><a class="btn" href="{r}contact.html?about=${encodeURIComponent(s.title)}">Discuss Your Project</a>${w ? `<a class="btn ghost" href="{r}work/${w.id}.html">See a demonstration</a>` : ''}</p></div></section>
<section><div class="w"><h2>Where it helps</h2><dl class="uses">${s.uses.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="tint"><div class="w two"><div><h2>What you receive</h2><ul class="ticks">${li(s.delivered)}</ul></div><div class="honest"><h2>Good to know</h2><p>${s.honest}</p></div></div></section>
${w ? `<section><div class="w two mid"><div>${status(w)}<h2>${w.title}</h2><p>${w.solution}</p><p class="actions"><a class="btn small" href="{r}work/${w.id}.html">Open the case study</a></p></div><div class="view">${w.visual}</div></div></section>` : s.id === 'saas-backend' ? `<section><div class="w two mid"><div><h2>LingoLingo</h2><p>${MORE[0].text}</p><p><a href="${MORE[0].link[0]}">${MORE[0].link[1]}</a></p></div><img src="{r}img/${MORE[0].img}" width="1200" height="750" loading="lazy" alt="${MORE[0].alt}"></div></section>` : ''}
${close}` }));
}

for (const c of CASES) urls.push(layout({ path: `work/${c.id}.html`, title: `${c.title} | ${SITE.name}`, desc: c.lead,
  styles: c.demo ? ['home.css'] : [], scripts: c.demo ? '\n<script type="module" src="{r}lab/netcode-view.js"></script>\n<script type="module" src="{r}lab/viewport.js"></script>' : '',
  body: `<section class="phead"><div class="w">${crumbs('Reference work', 'projects', c.title)}${status(c)}<h1>${c.title}</h1><p class="lead">${c.lead}</p><dl class="meta"><div><dt>Project type</dt><dd>${c.type}</dd></div></dl></div></section>
<section><div class="w two"><div><h2>The problem</h2><p>${c.problem}</p></div><div><h2>Our approach</h2><p>${c.approach}</p></div></div></section>
${c.demo ? `<section id="studios"><div class="w"><h2>Products Wasim worked on</h2><p>Built by studio teams. The titles and videos belong to their companies and play from YouTube.</p>${studioWork()}</div></section><section id="games"><div class="w"><h2>Our own released games</h2><p>Real recordings, made with Unity.</p>${games('../')}</div></section>` : ''}<section class="tint" id="demo"><div class="w">${c.demo ? `<h2>Hide the delay</h2>${netcode(true)}</div></section><section id="view"><div class="w"><h2>Our own 3D view, without an engine</h2><p>Written directly for the graphics card of your browser. Drag to turn it.</p>${viewport()}` : `<figure class="shot"><img src="{r}img/${c.img[0]}" width="${c.img[1]}" height="${c.img[2]}" alt="${c.img[3]}"><figcaption>${c.caption}</figcaption></figure>`}</div></section>
<section><div class="w two"><div><h2>${c.demo ? 'Where I did this' : 'What it does'}</h2><ul class="ticks">${li(c.features)}</ul></div><div><h2>Technology</h2><dl class="techs">${c.tech.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div></section>
<section class="tint"><div class="w"><h2>Good to know</h2><p>${c.limits}</p><p class="actions"><a class="btn" href="{r}contact.html?about=${encodeURIComponent(c.title)}">Talk about something similar</a><a class="btn ghost" href="{r}projects.html">All reference work</a></p></div></section>` }));

WORK.forEach((w, i) => {
  const next = WORK[(i + 1) % WORK.length];
  urls.push(layout({ path: `work/${w.id}.html`, title: `${w.title} | ${SITE.name}`, desc: w.solution, scripts: w.id === 'support' ? '' : '\n<script type="module" src="{r}demos.js"></script>',
    body: `<section class="phead"><div class="w">${crumbs('Reference work', 'projects', w.title)}${status(w)}<h1>${w.title}</h1><p class="lead">${w.lead}</p><dl class="meta"><div><dt>Industry</dt><dd>${w.industry}</dd></div><div><dt>Project type</dt><dd>${w.status[1]}, not client work</dd></div></dl></div></section>
<section><div class="w two"><div><h2>The business problem</h2><p>${w.problem}</p></div><div><h2>Our approach</h2><p>${w.solution}</p></div></div></section>
<section class="tint" id="demo"><div class="w"><h2>${w.demoTitle}</h2>${w.demo}</div></section>
<section><div class="w"><h2>How the system is built</h2>
<ol class="arch">${w.flow.map(([a, b], n) => `<li${n === w.branch[0] ? ' class="fork"' : ''}><b>${a}</b><span>${b}</span>${n === w.branch[0] ? `<em><b>${w.branch[1]}</b>${w.branch[2]}</em>` : ''}</li>`).join('')}</ol></div></section>
<section class="tint"><div class="w two"><div><h2>What it does</h2><ul class="ticks">${li(w.features)}</ul></div><div><h2>Technology</h2><dl class="techs">${w.tech.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div></section>
<section><div class="w two"><div><h2>Verified outcome</h2><p>${w.outcome}</p></div><div><h2>What comes next</h2><p>${w.next}</p></div></div>
<div class="w"><p class="actions"><a class="btn" href="{r}contact.html?about=${encodeURIComponent(w.title)}">Build Something Similar</a><a class="btn ghost" href="${next.id}.html">Next: ${next.title}</a></p></div></section>` }));
});

urls.push(layout({ path: 'about.html', title: `About | ${SITE.name}`, desc: 'AI engineering led by Wasim Bashir, with 12+ years of experience in software that many people use at once.',
  body: `<section class="phead"><div class="w">${crumbs('About', 'why', 'About us').replace(/ \/ <a[^>]*>About<\/a>/, '')}<h1>We engineer intelligent systems that solve real business problems.</h1><p class="lead">The work is led by ${SITE.name}, a software engineer with 12+ years of experience. You talk directly to the person who builds your system.</p></div></section>
<section><div class="w two"><div><h2>Where the experience comes from</h2><p>Most of those years went into online multiplayer software. Many people are connected at once, and they notice every failure. That work taught us to ask one question first: what happens when this part stops working?</p></div><div><h2>Why it matters for AI</h2><p>An AI demo is easy. A dependable service needs limits, tests and a plan for wrong answers. We build those from the start, and people stay in charge of payments, contracts and complaints.</p></div></div></section>
<section class="tint"><div class="w"><h2>What colleagues say</h2>${quotes}</div></section>
<section><div class="w two"><div><h2>How we talk about our work</h2><p>Every project on this site has a label: working system or prototype. We do not show client names, results or reviews that we cannot prove.</p></div><div><h2>Where we are</h2><p>Based in France, working remotely in English and French.</p><p><a href="${SITE.linkedin}">LinkedIn</a> · <a href="${SITE.github}">GitHub</a> · <a href="${SITE.upwork}">Upwork</a></p></div></div></section>
${close}` }));

const live = Boolean(SITE.contactEndpoint);
urls.push(layout({ path: 'contact.html', title: `Discuss your project | ${SITE.name}`, desc: 'Tell us what is slowing your business down. A few lines are enough to start.',
  body: `<section class="phead contact"><div class="w two"><div><h1>Tell us what is slowing you down.</h1><p class="lead">A few lines are enough. We reply with questions, a first idea and an honest opinion on whether software is the answer.</p><ul class="direct"><li>Email<a href="mailto:${SITE.email}">${SITE.email}</a></li><li>Upwork<a href="${SITE.upwork}">View the profile</a></li><li>LinkedIn<a href="${SITE.linkedin}">Send a message</a></li></ul></div>
<form id="contact" action="mailto:${SITE.email}?subject=Project%20enquiry" method="post" enctype="text/plain" data-endpoint="${SITE.contactEndpoint}" data-email="${SITE.email}" novalidate>
  <div class="field"><label for="f-name">Name</label><input id="f-name" name="Name" autocomplete="name" maxlength="100" required></div>
  <div class="field"><label for="f-email">Business email</label><input id="f-email" name="Email" type="email" autocomplete="email" maxlength="200" required></div>
  <div class="field"><label for="f-company">Company (optional)</label><input id="f-company" name="Company" autocomplete="organization" maxlength="150"></div>
  <div class="field"><label for="f-budget">Estimated budget (optional)</label><select id="f-budget" name="Budget"><option value="">Not sure yet</option><option>Under $500</option><option>$500 to $2,000</option><option>$2,000 to $10,000</option><option>Over $10,000</option></select></div>
  <div class="field wide"><label for="f-topic">What do you need help with?</label><select id="f-topic" name="Topic" required><option value="">Please choose</option><optgroup label="Solutions">${SOLUTIONS.map((s) => `<option>${s.title}</option>`).join('')}</optgroup><optgroup label="Services">${SERVICES.map((s) => `<option>${s.title}</option>`).join('')}</optgroup><option>Something else</option></select></div>
  <div class="field wide"><label for="f-details">Project description</label><textarea id="f-details" name="Description" rows="6" maxlength="4000" required></textarea></div>
  <div class="trap" aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
  <button class="btn wide">${live ? 'Send your message' : 'Write the email'}</button>
  <p class="note wide" role="status">${live ? 'We use your details only to answer you.' : 'This opens your email app with the message filled in. Nothing is sent until you press Send there.'}</p>
</form></div></section>` }));

urls.push(layout({ path: 'privacy.html', title: `Privacy Policy | ${SITE.name}`, desc: 'What this website does and does not do with your data.',
  body: `<section class="phead"><div class="w prose"><h1>Privacy Policy</h1><p>Last updated: 30 December 2026. Responsible: ${SITE.name}, France, <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<h2>Visiting the website</h2><p>We set no cookies and use no analytics or advertising trackers. If you choose another design for this website, your browser remembers that choice on your device. It is not sent to us. Fonts and our own videos come from this website. The three studio videos on the home page and the multiplayer page are on YouTube: their preview pictures load from YouTube when you reach them, which shows YouTube (Google) your IP address. The YouTube player loads only when you press play, and Google may then set cookies or store data under the <a href="https://policies.google.com/privacy">Google privacy policy</a>. The website is hosted by GitHub Pages. GitHub may record technical data such as your IP address, as described in the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.</p>
<h2>Contacting us</h2><p>${live ? 'The contact form sends your details to our form service, which passes them to us.' : 'The contact form does not send data to this website. It prepares a message in your own email app, and you decide whether to send it.'} We use your message to answer you and to discuss a possible project. You can ask us to delete it at any time.</p>
<h2>The demonstrations</h2><p>Text and files you enter in the prototypes are processed on your device and disappear when you close the page. One exception: if you press Speak in the voice prototype, your browser may send the sound to its maker for speech recognition. You can type instead.</p>
<h2>Your rights</h2><p>You can ask what data we hold about you, and have it corrected or deleted. You can also complain to your data protection authority. In France this is the <a href="https://www.cnil.fr/">CNIL</a>.</p></div></section>` }));

// GitHub Pages shows this file at any depth, so its links must start at the site root.
layout({ path: '404.html', title: `Page not found | ${SITE.name}`, desc: 'This page does not exist.', index: false, body: `<section class="phead"><div class="w"><h1>This page does not exist.</h1><p class="lead">The address may be old or mistyped.</p><p class="actions"><a class="btn" href="index.html">Go to the homepage</a><a class="btn ghost" href="contact.html">Contact us</a></p></div></section>`, scripts: '' });
{
  const { readFileSync } = await import('node:fs'), f = new URL('404.html', import.meta.url);
  writeFileSync(f, readFileSync(f, 'utf8').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<base href="${new URL(SITE.url).pathname}">`).replace('class="skip" href="#main"', 'class="skip" href="404.html#main"'));
}
writeFileSync(new URL('sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', import.meta.url), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}sitemap.xml\n`);
console.log(urls.length + 1, 'pages written');
