<p align="center">
  <img src="public/logo.svg" width="128" height="128" alt="Ridge Rush logo" />
</p>

<h1 align="center">Ridge Rush</h1>

<p align="center">
  A fast, arcade offroad hill-climb game built with React, TypeScript, Canvas 2D and Electron.
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-ff9a3c?style=flat-square" />
  <img alt="Platform" src="https://img.shields.io/badge/platform-Windows%20x64-0078d7?style=flat-square" />
  <img alt="Tech" src="https://img.shields.io/badge/React-19-61dafb?style=flat-square" />
  <img alt="Tech" src="https://img.shields.io/badge/Electron-38-47848f?style=flat-square" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-92eb46?style=flat-square" />
</p>

<p align="center">
  <img src="docs/screenshots/gameplay.png" width="820" alt="Ridge Rush gameplay" />
</p>

---

## Introduction

**Ridge Rush** is a physics-driven hill-climb racer. You drive a small red truck over
procedurally generated ridges, balancing it in the air with your throttle and brake.
Collect stars, grab fuel canisters, and see how far you can climb before the tank runs dry
or the truck flips.

The game runs in any modern browser and ships as a single portable Windows executable.

## Features

- **Hand-tuned arcade physics** — wheelspin, gravity, air rotation and slope grip, fixed
  at a 6× substep per frame for stable behaviour at any display rate.
- **Procedural mountain** — layered terrain with grass, rock and dust, generated from
  analytic hills so the course is endless and deterministic.
- **Fuel and distance economy** — throttle drains fuel, coasting conserves it, pickups
  refill. Running dry ends the run.
- **Coin pickups and personal bests** — best distance persisted to `localStorage`.
- **Responsive HUD** — speedometer dial, fuel bar, distance, best score, coin counter.
- **Native-feeling controls** — hold/press pedals on touch, WASD/arrows on keyboard,
  `P`/`Esc` pause, `R` restart.
- **Procedural audio** — coin, fuel, crash and UI sounds via the Web Audio API, with mute.
- **Desktop build** — Electron shell with hardened defaults (context isolation, sandbox,
  no Node in renderer), single-instance lock, F11 fullscreen.
- **Brand identity** — custom SVG logo, app icon, favicon, PWA manifest and window icon.

## Screenshots

| Start menu | Gameplay | Pause |
| --- | --- | --- |
| ![Menu](docs/screenshots/menu.png) | ![Gameplay](docs/screenshots/gameplay.png) | ![Pause](docs/screenshots/pause.png) |

## Installation

### Option A — Portable Windows executable (no installer)

1. Download `Ridge.Rush.1.0.0.exe` from the [Releases](https://github.com/rushbyte00/ridge-rush/releases) page.
2. Run it. The app unpacks to a temporary folder and starts — nothing is installed and
   nothing is written to the registry.

The executable is unsigned, so Windows SmartScreen may show a "More info → Run anyway"
prompt on first launch.

### Option B — Run from source

Requirements: **Node.js 20+** and npm.

```bash
git clone https://github.com/rushbyte00/ridge-rush.git
cd ridge-rush
npm install

npm run dev        # browser dev server on http://localhost:5173
npm run desktop    # build and launch the Electron app
```

## Building

```bash
npm run build      # production web bundle in dist/
npm run icons      # regenerate PNG/ICO icons from public/logo.svg
npm run pack       # build and produce release/Ridge Rush <version>.exe
```

`npm run pack` produces a **portable** executable only. No installer is generated.

## Project structure

```
electron/          Electron main process (window, menu, security)
public/            Static assets: logo, truck sprite, terrain backdrop, icons
scripts/           Icon generation and screenshot tooling
src/
  game.ts          Simulation, terrain, rendering loop
  App.tsx          HUD, input handling, overlays
  components/      Logo component
  index.css        Layout, HUD and menu styling
build/             Packaged app icons (ICO/PNG)
docs/              Screenshots used by this README
```

## Controls

| Action | Keyboard | Touch / Mouse |
| --- | --- | --- |
| Accelerate | `→` / `D` / `W` / `↑` | Right pedal |
| Brake / reverse | `←` / `A` / `S` / `↓` | Left pedal |
| Pause | `Esc` / `P` | Pause button |
| Restart | `R` | Restart button |

In the air, use both pedals to rotate the truck and land flat.

## Tech stack

React 19 · TypeScript 5.9 · Vite 7 · Tailwind CSS 4 · Canvas 2D · Electron 38 ·
electron-builder 26 · lucide-react

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and pull-request guidelines.
This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please report vulnerabilities privately — see [SECURITY.md](SECURITY.md).

## Support

Questions and help requests: [SUPPORT.md](SUPPORT.md).

## License

Released under the [MIT License](LICENSE). Copyright © 2026 ASTRA.

Ridge Rush is an original game. It is not affiliated with, endorsed by, or derived from
any commercial hill-climb title.
