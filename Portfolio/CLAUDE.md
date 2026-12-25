# Portfolio

Agency website of Wasim Bashir. Hosted on GitHub Pages from the repository root.

- `src/content.mjs`: all wording, services, case studies and links. `build.mjs`: page templates.
- `node build.mjs` writes every `.html` file, `sitemap.xml` and `robots.txt`. Never edit those by hand.
- `styles.css`, `site.js` (navigation, hero, videos, contact form), `demos.js` (prototype screens), `demo-logic.js` (their rules, tested with `node --test`).
- No packages. Add every new asset to `ASSET_LICENSES.md`.
- Contact form: opens the visitor's email app until `contactEndpoint` in `src/content.mjs` holds the address of a form service that accepts JSON.

## Content rules

- The site speaks as "we". Say that Wasim Bashir leads the work; never state a team size.
- Every project is labelled "Working in-house system" or "Browser prototype", and never as client work.
- No invented clients, results, reviews or certifications. Name a technology only when a project shows it.
- Game development is background, not the main offer.
