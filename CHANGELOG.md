# Changelog

All notable changes to Ridge Rush are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-20

### Added

- Original ridge-and-star logo, compact mark, favicon and PWA manifest.
- In-game branding: logo and RIDGE RUSH wordmark in the HUD, logo on the start/pause menu.
- Generated application icons (multi-resolution `build/icon.ico`, 512 px PNG) and a
  window icon for the desktop build.
- Electron desktop shell with context isolation, renderer sandbox, navigation hardening,
  single-instance lock, Game/View menu and F11 fullscreen.
- Portable Windows executable produced by `npm run pack` (no installer).
- Project documentation set: README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, SUPPORT,
  CHANGELOG, LICENSE, editor and Git configuration.
- Screenshot capture script for reproducible README images.

### Changed

- Production build now uses relative asset paths so the bundle runs from `file://`
  inside Electron.
- Packaging excludes `node_modules` and uses maximum compression, keeping the portable
  executable self-contained.
- Window reveals on first paint with a fail-safe fallback if `ready-to-show` never fires.

### Fixed

- Truck sprite failing to load in the packaged desktop app due to a root-absolute path.
- Window remaining hidden after the packaged executable started.

## [0.1.0]

### Added

- Core canvas game: procedural terrain, truck physics, coin and fuel pickups.
- HUD with speedometer, fuel bar, distance and best score.
- Procedural Web Audio sound effects with mute.
- Keyboard and touch controls, pause and restart.
