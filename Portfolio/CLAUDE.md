# Portfolio – CLAUDE.md

## Project overview
Personal portfolio website for Wasim Bashir, Senior Game Developer (Unreal Engine / Unity3D).
Single-page static HTML/CSS/JS site. No build tool, no framework — open `index.html` directly in a browser.

## File structure
```
index.html   — full single-page site (all sections inline)
styles.css   — all styling (CSS custom properties, no preprocessor)
script.js    — particle canvas, scroll animations, mobile nav toggle
CLAUDE.md    — this file
```

## Conventions
- **No build step.** Plain HTML/CSS/JS only. Do not introduce npm, bundlers, or frameworks.
- **CSS variables** for all colors/fonts — defined in `:root` at the top of `styles.css`. Edit there first.
- **Sections** follow the pattern: `section.section > div.container > div.section__header + content`.
- **Section numbering** in `.section__tag` (e.g. `01 / About`) — update all numbers if a section is added/removed.
- **Timeline order**: most recent first (top of `.timeline`).
- **Project cards**: featured cards (`.project-card--featured`) go first in the grid.

## Owner / content
- **Name:** Wasim Bashir
- **Role:** Senior Game Developer — Unreal Engine 4/5, Unity3D
- **Location:** Suresnes, France
- **Email:** wbashir8@gmail.com
- **LinkedIn:** linkedin.com/in/wasimbashir
- **Phone:** +33 6 21 23 06 86

## Current employers / studios (most recent first)
1. Xctuality (Singapore, remote) — Apr 2023–Present — XR/immersive tech, Unreal Engine
2. iBLOXX Studios DMCC (Dubai) — Jan 2024–Oct 2024 — StrayShot Battle Royale
3. Mauqah Tech LLC / MyWhoosh (Paris) — Apr 2020–Jan 2024 — cycling multiplayer app
4. Nybble Tech (Karachi) — Nov 2017–Nov 2019 — mobile idle games (Unity3D)
5. Black Sprite T.L (Lahore) — Dec 2015–Nov 2017
6. Reve Apps (Lahore) — Jul 2012–Nov 2015

## Key skills to keep updated
- Unreal Engine: GASP, AI Behaviour Trees, EQS, Replication, C++, Blueprints
- Unity3D: C#, Zenject, UniRx
- Multiplayer: GameLift, dedicated servers, P2P
- AI tools: Claude, GitHub Copilot, ChatGPT, Codex
- XR: VR/AR/MR in Unreal Engine, spatial computing

## Image sources (project cards)
- Xctualyfe: `ml.globenewswire.com` (press release, Dimensional Downtown Hub)
- StrayShot: `images.newsfilecorp.com` (press release screenshot)
- MyWhoosh: YouTube thumbnail `img.youtube.com/vi/4v4fT6LSoLI/maxresdefault.jpg`
- Idle Food Truck Tycoon: `img.tapimg.net` (TapTap)
- Wiz Khalifa's Weed Farm: `img.utdstc.com` (Uptodown)

## Projects grid layout
- First card (Xctuality/Xctualyfe) spans full width via `grid-column: 1 / -1`
- Remaining 4 cards are 2-column
- Featured cards use `.project-card--featured` class

## Things to avoid
- Do not add a build system or npm dependencies.
- Do not change the dark color scheme (`#0a0a0f` background, `#00e5ff` accent).
- Do not add emoji to content unless the user asks.
- Keep section tag numbers in sync if sections are reordered or added.
