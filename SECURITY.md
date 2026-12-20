# Security Policy

## Supported versions

Ridge Rush is a self-contained game that runs locally. Security fixes are applied to the
latest release only.

| Version | Supported |
| --- | --- |
| 1.0.x | Yes |
| < 1.0 | No |

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Report privately using GitHub's private vulnerability reporting:

1. Go to the repository **Security** tab.
2. Choose **Report a vulnerability**.
3. Include the affected version, a description of the issue, reproduction steps, and the
   potential impact.

If private reporting is unavailable, contact the maintainers through the channel listed in
[SUPPORT.md](SUPPORT.md) and mark the message clearly as a security report.

## What to expect

- Acknowledgement of your report within 5 business days.
- An assessment and, where warranted, a fix and coordinated disclosure timeline.
- Credit in the release notes unless you prefer to stay anonymous.

## Scope

In scope:

- The Electron main process (`electron/main.cjs`) and its window, navigation and menu
  configuration
- Renderer hardening: context isolation, sandbox, disabled Node integration
- The portable executable produced by `npm run pack`
- Any way the game could read, write, or transmit data it should not

Out of scope:

- Vulnerabilities in third-party dependencies that do not affect Ridge Rush's actual usage
  (report those upstream, but do tell us if the bug is reachable here)
- Windows SmartScreen warnings caused by the executable being unsigned
- Issues that require the attacker to already control the user's machine

## Security posture of this project

- The renderer runs with `contextIsolation: true`, `sandbox: true`, and
  `nodeIntegration: false`.
- No preload bridge exposes Node APIs to game code.
- External navigation and `window.open` are blocked; only `http(s)` links are forwarded to
  the default browser.
- The game stores a single value (`ridge-best`) in `localStorage`. It does not phone home,
  collect telemetry, or require network access.
