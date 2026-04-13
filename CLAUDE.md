<!-- GSD:project-start source:PROJECT.md -->
## Project

**Sudokku Portfolio — 2D Pixel-Art RPG**

An interactive developer portfolio for Radu Chirilov (GitHub: @sudokku) built as a 2D top-down pixel-art RPG in the browser. Visitors control a character who walks around a small overworld town, explores four zones, and interacts with buildings and NPCs to discover career history, GitHub activity, skills, and contact info. Fully static, deployed on GitHub Pages — no backend required.

**Core Value:** A visitor must be able to explore the overworld, reach any zone, and read real portfolio content — if the movement, interaction, and modal rendering work, the portfolio works.

### Constraints

- **Tech stack:** Phaser 3 (3.90+) + TypeScript strict + Vite — locked, no deviations
- **Map format:** Tiled JSON only — object layers drive interaction system (data-driven, not code-driven)
- **Hosting:** GitHub Pages, static files only — no server-side rendering, no API proxy
- **Assets:** CC0 only — Ninja Adventure, Kenney packs, jsfxr-generated SFX
- **Audio loading:** Lazy-loaded per scene — do not block initial render with audio preloads
- **Modals:** DOM overlays only — Phaser text is not used for long-form portfolio content
- **GitHub tokens:** Never embedded in client code — Actions-only pattern
- **Build size:** < 15 MB total deployed bundle
- **TypeScript:** No `any` types — full Phaser type coverage
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## 1. Phaser 3.90 + TypeScript + Vite: Project Structure
### Version Pinning Warning
### Directory Structure (Official Template)
### TypeScript Config (from official scaffold)
## 2. Tiled Tilemap API — Object Layers and Custom Properties
### Loading and Creating a Map
### Collision from Tile Property
### Accessing Object Layers — The Correct Pattern
### Critical: Custom Properties are an Array, Not an Object
### filterObjects vs Manual Iteration
### Spawn Point Pattern
### Tiled Version Compatibility
## 3. Critical Vite Configuration
### Dev Config (`vite/config.dev.mjs`)
### Production Config (`vite/config.prod.mjs`)
### Why `base: './'` Matters
### Manual Chunking: Why It's Required
- `phaser-[hash].js` — rarely changes, cached by browser indefinitely
- `index-[hash].js` — your game code, small, busts cache on each deploy
### `global is not defined` — Status
### Asset Path Strategy
## 4. GitHub Pages Deployment via `peaceiris/actions-gh-pages@v4`
### Workflow File
# .github/workflows/deploy.yml
### Key Requirements
- **`permissions: contents: write`** is mandatory at workflow level. Without it, the action cannot push to the `gh-pages` branch and will fail with a 403.
- **`publish_dir: ./dist`** — must point to Vite's output directory. The action default is `./public`, which would deploy the source assets, not the built game.
- **No `publish_branch`** needed — default is `gh-pages`, which is correct.
- After first deploy, go to **Settings → Pages → Source** and select **Deploy from branch: `gh-pages`, `/` (root)**.
### GitHub Actions Permissions Setting
### Cron + Deploy (GitHub Data Pipeline)
# .github/workflows/data.yml
## 5. TypeScript Definition Gaps in Phaser 3
### Confirmed Gaps Relevant to This Project
### MatterJS Gaps (Not Relevant)
### `skipLibCheck: true` in tsconfig
## 6. Scene Registry — Global Data Sharing Pattern
### The Three Mechanisms
### Scene Keys
### Parallel Scene Pattern (UI overlay)
## Supporting Library Decisions
### Virtual Joystick (Mobile Controls)
### Sound Effects
## Sources
- Phaser official template: https://github.com/phaserjs/template-vite-ts
- Phaser 3.90 release: https://phaser.io/news/2025/05/phaser-v390-released
- Phaser types issue #4859: https://github.com/phaserjs/phaser/issues/4859
- Tiled 1.9 compatibility: https://github.com/photonstorm/phaser/issues/6174
- Cross-scene communication: https://docs.phaser.io/phaser/concepts/scenes/cross-scene-communication
- ObjectLayer API: https://docs.phaser.io/api-documentation/class/tilemaps-objectlayer
- peaceiris/actions-gh-pages: https://github.com/peaceiris/actions-gh-pages
- Rex notes virtualjoystick: https://rexrainbow.github.io/phaser3-rex-notes/docs/site/virtualjoystick/
- Tilemap properties array format: https://phaser.discourse.group/t/getting-layer-properties-from-tiled/5454
- Vite build options: https://vite.dev/config/build-options
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
