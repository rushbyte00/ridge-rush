# Support

Need help with Ridge Rush? Start here.

## Before you ask

1. Check the [README](README.md) — installation, controls, and build steps are documented.
2. Search [existing issues](https://github.com/rushbyte00/ridge-rush/issues) — your question
   may already be answered.
3. Review the [CHANGELOG](CHANGELOG.md) — the behaviour you are seeing may have changed in
   a recent version.

## Where to get help

| I need to… | Go here |
| --- | --- |
| Report a crash or gameplay bug | Open a bug report issue |
| Ask how something works or request a feature | Open a discussion or feature issue |
| Report a security problem | Follow [SECURITY.md](SECURITY.md) — never a public issue |
| Contribute code or docs | Read [CONTRIBUTING.md](CONTRIBUTING.md) |

When opening an issue, include:

- Ridge Rush version (shown in the executable name, e.g. `1.0.0`)
- How you are running it: portable `.exe`, `npm run dev`, or `npm run desktop`
- Operating system and version
- Display resolution and whether the window was fullscreen
- Steps to reproduce, expected result, actual result
- Console output (press `F12` in the desktop app) or a screenshot

## Common problems

**Windows shows "Windows protected your PC".**
The executable is not code-signed. Choose *More info → Run anyway*. Builds from source are
unaffected.

**The game window opens blank or does not appear.**
Update your graphics drivers and ensure WebView/Chromium rendering is not disabled. Launch
the app again; it is single-instance, so an existing hidden window is brought forward
rather than a second one opening.

**The truck sprite is missing.**
The build expects `truck.svg` beside `index.html`. Re-run `npm run build` (or
`npm run pack`) rather than copying individual files out of `dist/`.

**No sound.**
Browsers and Electron require a user gesture before audio can start. Press a control or a
pedal once; the mute toggle is in the HUD.

## Response expectations

This is a small hobby project maintained in spare time. Issues are typically reviewed
within a week. Security reports follow the timeline in [SECURITY.md](SECURITY.md).
