# Portfolio

Agency website of Wasim Bashir. Hosted on GitHub Pages from the repository root.

- `src/content.mjs`: all wording, services, case studies and links. `build.mjs`: page templates.
- `node build.mjs` writes every `.html` file, `sitemap.xml` and `robots.txt`. Never edit those by hand.
- Home page: `src/lab.mjs` (its wording, featured projects, skills), `src/home.mjs` (markup), `home.css`, `lab/` (hero scenes, status bar, node editor, delay demo; rules tested in `lab.test.mjs`). `npm start` shows the site on http://127.0.0.1:4173.
- Three designs: `themes.css` holds all colours, fonts and shapes for `shader`, `spatial` and `blueprint`; `theme.js` switches them. No fixed colours in the other files, and check every change in all three.
- Animations go through `lab/loop.js`, which stops when nothing is visible. Status bar values are measured; simulated ones carry the dashed line.
- `styles.css`, `site.js` (navigation, videos, contact form), `demos.js` (prototype screens), `demo-logic.js` (their rules, tested with `node --test`).
- No packages. Add every new asset to `ASSET_LICENSES.md`.
- Contact form: opens the visitor's email app until `contactEndpoint` in `src/content.mjs` holds the address of a form service that accepts JSON.

## Content rules

- The home page and the pages of `CASES` speak as "I", for employers and clients. The services pages speak as "we". Say that Wasim Bashir leads the work; never state a team size.
- Every project says what it is (own system, demo, browser prototype, studio work), and never client work that was not.
- No invented clients, results, reviews or certifications. Name a technology only when a project shows it.
- Game development is one of three areas on the home page (decided by the CEO on 29 December 2026). Studio titles belong to their studios.
