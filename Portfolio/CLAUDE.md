# Portfolio

Agency website of Wasim Bashir. Hosted on GitHub Pages from the repository root.

- `src/content.mjs`: all wording, services, case studies and links. `build.mjs`: page templates.
- `node build.mjs` writes every `.html` file, `sitemap.xml` and `robots.txt`. Never edit those by hand.
- Home page: `src/solutions.mjs` (solutions, evidence, areas, technology, studio titles, games, next steps), `src/home.mjs` (markup, also of the demos), `home.css`. The AI workspace in the hero (`lab/studio.js`) is the only demo there. Other demos: orchestration on `solutions/ai-teams.html`, node editor (`lab/editor.js`) on `solutions/document-processing.html`, 3D view (`lab/viewport.js`, `lab/spatial.js`) and delay demo on `work/multiplayer.html`. Rules are tested in `lab.test.mjs`. `npm start` shows the site on http://127.0.0.1:4173.
- Five designs: `themes.css` holds all colours, fonts and shapes for `shader`, `glass`, `clay`, `spatial` and `blueprint`. All five share the hero; `theme.js` switches them. No fixed colours in the other files, and check every change in all five.
- Animations go through `lab/loop.js`, which stops when nothing is visible. Every demo says above or inside it that it is simulated.
- `styles.css`, `site.js` (navigation, videos, contact form), `demos.js` (prototype screens), `demo-logic.js` (their rules, tested with `node --test`).
- No packages. Add every new asset to `ASSET_LICENSES.md`.
- Contact form: opens the visitor's email app until `contactEndpoint` in `src/content.mjs` holds the address of a form service that accepts JSON.

## Content rules

- The site speaks as "we", a custom software and AI engineering company. Say that Wasim Bashir leads the work; never state a team size.
- Every project says what it is (own system, demo, browser prototype, studio work), and never client work that was not.
- The evidence section says what works and what does not: check it before every change.
- No invented clients, results, reviews or certifications. Solutions are capabilities, never client references, and each page says what can be shown today. In the technology map a filled item needs a project on this site that uses it. Everything else stays an outline ("offered"), chosen by the CEO on 29 December 2026.
- Games and real-time work are one of six solutions. Studio titles belong to their studios: embed their official videos, never copy them.
