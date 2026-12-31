# spikeforge-dashboard (Deprecated / Archived)

> **Status: Archived (2026-12-30).** This Electron / browser dashboard has been retired and replaced by **SpikeForge Studio**, our native C++23 desktop and Android application built on `VilePlatform::UiKit` with the in-process `nir-c-runtime` C11 engine and WebSocket Protocol v1.1 client.
>
> The open-source neuromorphic core remains actively maintained and publicly licensed under **BSD-3-Clause**:
> - [`Capsize-Games/spikeforge`](https://github.com/Capsize-Games/spikeforge) — Python SNN interpreter, training, and WebSocket server
> - [`Capsize-Games/nir-c-runtime`](https://github.com/Capsize-Games/nir-c-runtime) — Embedded C11 NIR runtime

[![CI](https://github.com/Capsize-Games/spikeforge-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/Capsize-Games/spikeforge-dashboard/actions/workflows/ci.yml)
[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://capsizegames.com/discord)
[![Status: pre-1.0](https://img.shields.io/badge/status-pre--1.0-orange.svg)](https://github.com/Capsize-Games/spikeforge-dashboard/releases)
[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD_3--Clause-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

![SpikeForge dashboard on the Model & Data tab in Production mode, showing checkpoint and training controls alongside Data, Encoding, and Model configuration](images/dashboard.png)

*The Model & Data tab in Production mode, showing checkpoint, training, data,
encoding, and model settings.*

The browser dashboard for the
[spikeforge](https://github.com/Capsize-Games/spikeforge) spiking-neural-network
interpreter: a React + Vite single-page app that talks to the interpreter
server over a versioned WebSocket protocol.

- **Protocol version:** `1.1` (defined in
  [`protocol/protocol_version.txt`](protocol/protocol_version.txt)).
- **Protocol contract:** the JSON Schemas under [`protocol/`](protocol) are
  the authority for this repo's generated TypeScript; see
  [`protocol/README.md`](protocol/README.md) for the compatibility policy.
  `src/protocol/generated.ts` is generated from them, so edit the schemas,
  never the generated file.

## Quickstart

Pick the path that fits: the desktop app bundles its own engine, while
the browser dashboard connects to a server you already run or to the
shared hosted one.

### SpikeForge Desktop

Public installers for 64-bit Linux (AppImage and `.tar.gz`) and Windows
(installer `.exe` and portable `.zip`) are published on the
[latest release page](https://github.com/Capsize-Games/spikeforge-dashboard/releases/latest)
(currently `desktop-v0.2.12`). Each release includes checksums and OS notes.

SpikeForge Desktop starts its own local, CPU-only SpikeForge engine and
keeps datasets, checkpoints, and logs in your operating system's
per-user application-data directory. Publishing a model to the hub is
available in SpikeForge Desktop (or through the `spikeforge-hub` CLI),
not on the hosted dashboard.

### Browser dashboard

**Hosted (nothing to install).** Open
[https://dash.spikeforge.net/](https://dash.spikeforge.net/) in any
modern browser. The page connects to the shared hosted engine, so you
can train and inspect without installing anything. Every visitor shares
one saved-model folder there, so publishing a model to the hub is
disabled on the hosted page; use SpikeForge Desktop or the
`spikeforge-hub` CLI instead.

**Local (from source).** You need
[Node 22](https://nodejs.org/) and a running SpikeForge server (see the
[spikeforge](https://github.com/Capsize-Games/spikeforge) repository
for the server setup). Then:

```bash
npm ci
npm run dev    # dashboard at http://localhost:5173, engine at 127.0.0.1:8877
```

Open `http://localhost:5173` and the dashboard connects to the engine
over `/ws` on the same origin. To point at an engine on another port,
set `SPIKEFORGE_DEV_BACKEND` (see [`vite.config.ts`](vite.config.ts)).

## Development

```bash
npm ci
npm run gen:protocol   # regenerate src/protocol/generated.ts from protocol/
npm run dev            # Vite dev server on :5173, proxies /ws to :8877
```

## Build

```bash
npm run build
```

## Tests

```bash
npm run desktop:test   # Electron shell helpers (node --test)
npm run scripts:test   # tooling and pure src/ helpers (Node, TS, Python)
npm run e2e:install    # the Playwright browser, once per machine
npm run test:e2e       # end-to-end smoke tier against a real SpikeForge server
```

The end-to-end suite drives the built dashboard in a browser and in the desktop
app against a real engine, with no mocked sockets. It provisions its own Python
environment on first run. See [`tests/e2e/README.md`](tests/e2e/README.md) for
the tiers, the backend sources, and how to write a spec.

CI picks the tier from the diff, so a protocol change gets the full run and a
documentation change gets none. Contributors and coding agents should read
[`AGENTS.md`](AGENTS.md) for the repository's conventions and for which files
are generated rather than edited.

## Desktop application

SpikeForge Desktop packages this dashboard with a local, CPU-only SpikeForge
engine. Electron supervises the engine on an ephemeral localhost port;
datasets, checkpoints, hub downloads, and logs live in the operating system's
per-user application-data directory. Prebuilt installers for Linux and Windows
are available on the
[latest release page](https://github.com/Capsize-Games/spikeforge-dashboard/releases/latest),
or you can build locally from source below.

Release builds are produced natively on Linux and Windows by
[`.github/workflows/desktop-release.yml`](.github/workflows/desktop-release.yml).
Each job freezes the Python/Torch backend, launches it on the target runner,
verifies `/health`, and packages and smoke-tests the Electron application.

For a local build, install CPU PyTorch, the SpikeForge distributions, and
PyInstaller in a virtual environment, then run:

```bash
npm run build
python scripts/build_desktop_backend.py
npm run desktop:dist
```

The release artifacts are written to `release/`. The initial desktop edition
is CPU-only by design; Python and Docker installs remain the supported route
for CUDA and optional vendor SDKs.

## Citing

This dashboard is the browser frontend for spikeforge, not an independently
citable artifact; it does not carry its own `CITATION.cff`. If spikeforge is
useful in your research, cite the main repository:
[Capsize-Games/spikeforge](https://github.com/Capsize-Games/spikeforge).

## Community

Questions and discussion live on
[Discord](https://capsizegames.com/discord). Bugs and feature requests go
through
[issues](https://github.com/Capsize-Games/spikeforge-dashboard/issues/new/choose):
choose **Bug report** for something broken in the dashboard or desktop app, or
**Feature request** for an improvement. For setup and pull-request
expectations, see [`CONTRIBUTING.md`](CONTRIBUTING.md). Report vulnerabilities
privately as described in [`SECURITY.md`](SECURITY.md); do not file them as
public issues.

## License

BSD-3-Clause. See [`LICENSE`](LICENSE).
