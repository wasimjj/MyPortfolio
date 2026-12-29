# Portfolio

Agency website of Wasim Bashir. Hosted on GitHub Pages from the repository root.

- `src/content.mjs`: all wording, services, case studies and links. `build.mjs`: page templates.
- `node build.mjs` writes every `.html` file, `sitemap.xml` and `robots.txt`. Never edit those by hand.
- Home page: `src/solutions.mjs` (the six solutions, the full range, the technology map), `src/lab.mjs` (reference builds with a page, the hero drawing), `src/home.mjs` (markup), `home.css`, `lab/` (`studio.js`: AI workspace in the hero of Shader, Glass and Clay, `spatial.js`: 3D hero, status bar, orchestration walkthrough, node editor, delay demo; rules tested in `lab.test.mjs`). `npm start` shows the site on http://127.0.0.1:4173.
- Five designs: `themes.css` holds all colours, fonts and shapes for `shader`, `glass`, `clay`, `spatial` and `blueprint`. Glass and Clay share the layout and the hero of Shader; `theme.js` switches them. No fixed colours in the other files, and check every change in all five.
- Animations go through `lab/loop.js`, which stops when nothing is visible. Status bar values are measured; simulated ones carry the dashed line.
- `styles.css`, `site.js` (navigation, videos, contact form), `demos.js` (prototype screens), `demo-logic.js` (their rules, tested with `node --test`).
- No packages. Add every new asset to `ASSET_LICENSES.md`.
- Contact form: opens the visitor's email app until `contactEndpoint` in `src/content.mjs` holds the address of a form service that accepts JSON.

## Content rules

- The site speaks as "we", a custom software and AI engineering company. Say that Wasim Bashir leads the work; never state a team size.
- Every project says what it is (own system, demo, browser prototype, studio work), and never client work that was not.
- No invented clients, results, reviews or certifications. Solutions are capabilities, never client references, and each page says what can be shown today. In the technology map a filled item needs a project on this site that uses it. Everything else stays an outline ("offered"), chosen by the CEO on 29 December 2026.
- Games and real-time work are one of six solutions. Studio titles belong to their studios.
