# Contributing to Ridge Rush

Thanks for taking the time to contribute. This document explains how to get a local
development environment running, the conventions the project follows, and what a good
pull request looks like.

## Code of Conduct

By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
Report unacceptable behaviour through the process described there.

## Getting started

Requirements:

- Node.js 20 or newer
- npm 10 or newer
- Windows for packaging the desktop executable (the web build works on any OS)

```bash
git clone https://github.com/rushbyte00/ridge-rush.git
cd ridge-rush
npm install
npm run dev
```

Open `http://localhost:5173`. The dev server hot-reloads, so changes to `src/` appear
immediately.

To exercise the desktop shell:

```bash
npm run desktop
```

## Project layout

| Path | Purpose |
| --- | --- |
| `src/game.ts` | Simulation, terrain generation, canvas render loop |
| `src/App.tsx` | HUD, input wiring, overlays |
| `src/components/` | Shared React components (logo) |
| `src/index.css` | Layout, HUD, menu and responsive styling |
| `electron/main.cjs` | Electron main process |
| `public/` | Static assets served at the app root |
| `scripts/` | Icon generation and screenshot tooling |

## Coding conventions

- TypeScript everywhere in `src/`, `.cjs` for the Electron main process.
- Prefer small, pure functions. Simulation code in `src/game.ts` stays free of React.
- Keep the render loop allocation-light — it runs every frame.
- Reuse the existing CSS custom properties and panel styling instead of adding new
  visual systems.
- No comments that restate the code. Comments explain non-obvious physics or platform
  workarounds only.
- Follow `.editorconfig` (2-space indent, LF endings, UTF-8, trimmed trailing space).

## Validation before opening a pull request

```bash
npm run build      # must succeed
npm run desktop    # smoke-test the Electron shell if you touched electron/
```

If you changed art or icons, regenerate derived assets:

```bash
npm run icons
```

## Commit messages

Use short imperative subjects with an optional scope:

```
feat(hud): add speed streaks above 90 km/h
fix(desktop): reveal window when ready-to-show never fires
docs: document portable build
chore(deps): bump electron to 38.8.6
```

## Pull requests

1. Fork the repository and create a topic branch from `main`.
2. Keep each pull request focused on one change.
3. Describe the change, the motivation, and how you verified it (include screenshots for
   visual changes).
4. Make sure the build passes and no build artifacts (`dist/`, `release/`) are committed.
5. Link any related issue.

Maintainers review pull requests for correctness, consistency with existing conventions,
and gameplay feel. Expect feedback rather than a silent merge.

## Reporting bugs

Open an issue with:

- What you expected and what happened
- Steps to reproduce
- Your OS, browser (or app version), and display resolution
- A console log or screenshot if available

## Suggesting features

Open an issue describing the player problem first, then the proposed mechanic. Small,
self-contained gameplay ideas with a clear purpose are the easiest to accept.
