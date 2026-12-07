# Security Policy

## Why this matters here

SpikeForge Desktop (the Electron shell in `desktop/`) supervises a
local engine process and handles hub downloads plus per-user
application data. Treat the shell, the engine-supervision path,
and the hub-publish/download flow as security-sensitive: a flaw
there can reach past the browser sandbox onto the user's machine.

## Reporting a vulnerability

**Do not open a public issue.** Report privately to
<contact@capsizegames.com> with:

- What you found and where (`file:line` or commit when you have
  it).
- Steps to reproduce, including the smallest input or project
  that triggers it.
- What you think an attacker gains (read, write, execute, and
  on what).
- Whether you have disclosed it anywhere else already.

We will review every report. Once a fix ships, we will credit
you in the release notes unless you ask us not to.

## Scope

In scope: the Electron shell and its engine supervision
(`desktop/`), the packaged desktop builds, the hub publish and
download client (`src/` hub flows), the WebSocket protocol
handling, and the build/release workflows that package and ship
artifacts.

Out of scope: the SpikeForge engine itself (report against
`Capsize-Games/spikeforge`), third-party model weights, and
denial-of-service against a developer's own local dev server.

## Ground rules

- Do not probe other people's machines or accounts, and do not
  exfiltrate data beyond what proves the flaw.
- Do not disclose the issue publicly until a fix is available
  and we have agreed on a disclosure date.
- Automated scanner output alone is not a report; show the
  reachable impact in this repository.
