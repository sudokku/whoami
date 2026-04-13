# Sudokku Portfolio — 2D Pixel-Art RPG

## What This Is

An interactive developer portfolio for Radu Chirilov (GitHub: @sudokku) built as a 2D top-down pixel-art RPG in the browser. Visitors control a character who walks around a small overworld town, explores four zones, and interacts with buildings and NPCs to discover career history, GitHub activity, skills, and contact info. Fully static, deployed on GitHub Pages — no backend required.

## Core Value

A visitor must be able to explore the overworld, reach any zone, and read real portfolio content — if the movement, interaction, and modal rendering work, the portfolio works.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Phaser 3 game boots with TypeScript + Vite scaffold, player moves with WASD/arrow keys
- [ ] Player collides with walls and obstacles using arcade physics
- [ ] Camera follows player with smooth lerp
- [ ] Full overworld map loads from Tiled JSON with 4 distinct zones (Career, Skills, GitHub, Contact)
- [ ] Player spawns at correct position from Tiled spawn layer
- [ ] Interaction system: proximity detection triggers "Press E" prompt, E key fires the interaction
- [ ] Modal overlay (DOM-based) opens over Phaser canvas with pixel-art styling, pauses player movement
- [ ] Career buildings (3–4) each open a modal with company, role, period, stack, achievements from portfolio.json
- [ ] Skills area (3 clusters: frontend, backend, devops) each open skill list modal
- [ ] GitHub zone terminal opens modal with repos and contribution summary from github.json
- [ ] Contact area NPC runs typewriter dialogue sequence then opens contact modal
- [ ] All external links (LinkedIn, GitHub, CV) open in new tabs
- [ ] GitHub data auto-generated daily via GitHub Actions cron, written to public/data/github.json
- [ ] CI/CD deploy to GitHub Pages on push to main
- [ ] Title/splash screen with "Press Enter to Start" and animated elements
- [ ] Scene transitions with fade to black
- [ ] Background music (looping chiptune) with mute toggle persisted in localStorage
- [ ] At least 3 sound effects (footstep, interaction blip, modal open/close)
- [ ] Mobile touch controls (virtual joystick + interaction button)
- [ ] Total deployed build < 15 MB
- [ ] All portfolio content (text, links) lives in portfolio.json — no hardcoded text in TypeScript

### Out of Scope

- Interior scenes / room-by-room building exploration — DOM modals over the canvas are faster to build and display text content better; interior maps are over-engineered for an MVP portfolio
- Backend server or database — fully static, GitHub Pages only
- Procedural world generation — hand-authored Tiled map only; world is intentionally small (60×40 tiles)
- Real-time GitHub data — pre-generated via Actions cron is sufficient; live API calls would require a backend
- External CSS frameworks (Bootstrap, Tailwind) — hand-written pixel-art CSS only, matching the game aesthetic
- Multiplayer or persistent state beyond mute preference

## Context

- **Owner:** Radu Chirilov — GitHub @sudokku (https://github.com/sudokku/)
- **Deployment target:** `https://sudokku.github.io/<repo>/` via GitHub Pages
- **Asset packs (CC0, manual download required before Phase 1):**
  - Ninja Adventure by pixel-boy — https://pixel-boy.itch.io/ninja-adventure-asset-pack — place in `public/assets/ninja-adventure/`
  - Kenney Pixel UI Pack — https://kenney.nl/assets/pixel-ui-pack — place in `public/assets/kenney-ui/`
  - Kenney RPG Urban Pack — https://kenney.nl/assets/rpg-urban-pack — place in `public/assets/kenney-urban/`
- **Map tool:** Tiled (https://www.mapeditor.org/) — export maps as JSON to `public/maps/`
- **Custom sprite editing:** Pixelorama (https://orama-interactive.itch.io/pixelorama)
- **GitHub data generation:** Node.js script using GitHub REST + GraphQL API, runs in Actions with GITHUB_TOKEN
- **Pixel art canvas config:** 384×216 px (24×13.5 tiles at 16px), `pixelArt: true`, `roundPixels: true`, scale FIT + CENTER_BOTH
- **Portfolio data schema:** `public/data/portfolio.json` holds all career entries, skills, projects, contact — the game is a viewer, not a data source
- **World layout:** 60×40 tile overworld, 4 zones (Career SW, Skills NW, GitHub NE, Contact SE), player spawns center

## Constraints

- **Tech stack:** Phaser 3 (3.90+) + TypeScript strict + Vite — locked, no deviations
- **Map format:** Tiled JSON only — object layers drive interaction system (data-driven, not code-driven)
- **Hosting:** GitHub Pages, static files only — no server-side rendering, no API proxy
- **Assets:** CC0 only — Ninja Adventure, Kenney packs, jsfxr-generated SFX
- **Audio loading:** Lazy-loaded per scene — do not block initial render with audio preloads
- **Modals:** DOM overlays only — Phaser text is not used for long-form portfolio content
- **GitHub tokens:** Never embedded in client code — Actions-only pattern
- **Build size:** < 15 MB total deployed bundle
- **TypeScript:** No `any` types — full Phaser type coverage

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| DOM modals over Phaser UI for portfolio content | Phaser text rendering is limited for paragraphs, links, and scrollable content; DOM is the right tool for rich text | — Pending |
| Data-driven interactions via Tiled object properties | Adding a new interaction point means editing the map + JSON, not writing TypeScript; keeps code clean | — Pending |
| Pre-generate GitHub data via Actions cron | Avoids CORS issues, keeps site fully static, protects rate limits, no token exposure to client | — Pending |
| 384×216 px canvas (24×13.5 tiles) | Standard 16:9 at pixel-art scale; FIT mode scales cleanly to any screen without distortion | — Pending |
| Single overworld map, no interiors for MVP | Interior scenes add complexity with no portfolio value; modals serve the content display need better | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-14 after initialization*
