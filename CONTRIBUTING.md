# Contributing to spikeforge-dashboard

Thanks for helping with the SpikeForge dashboard. This file is the
human short path; [`AGENTS.md`](AGENTS.md) holds the full contributor
and agent contract, including the generated-file rules and style
limits. When the two disagree, `AGENTS.md` wins for process detail.

## Setup

```bash
npm ci
npm run dev    # Vite dev server on :5173, proxies /ws to :8877
```

You need Node 22. The first end-to-end run provisions a Python
environment in `.venv-e2e/` and downloads MNIST into `.e2e-data/`;
both are cached and gitignored.

## Workflow

- `npm run build`: runs `tsc -b && vite build`. Compiling alone does not
  verify runtime behavior; run the end-to-end suite to confirm a change
  works against a live server.
- `npm run desktop:test`: Electron shell helpers (`node --test`).
- `npm run scripts:test`: repository tooling and pure `src/` helpers
  (Node, TypeScript, and Python).
- `npm run e2e:typecheck`: type-checks the e2e suite.
- `npm run test:e2e`: smoke tier (~35s once warm).
- `npm run test:e2e:development`: React StrictMode reconnection in Vite.
- `npm run test:e2e:full`: real training, checkpoints, and inference
  (~6 min).
- `npm run test:e2e:electron`: smoke tier plus desktop shell specs in
  Electron.
- `npm run test:e2e:all`: all Playwright projects.

See [`tests/e2e/README.md`](tests/e2e/README.md) for the tiers, the
backend sources, and how to write a spec.

## Rules that bite newcomers

- **Protocol is generated.** The JSON Schemas under `protocol/` are
  the authority. Edit the schemas, never `src/protocol/generated.ts`;
  regenerate with `npm run gen:protocol`.
- **Backend pins are generated.** `tests/e2e/backend-pins.json` is
  refreshed nightly by automation. Check drift with
  `npm run e2e:pins:check`, and fix the rule (not the file) if it is
  wrong.
- **Releases are cut by workflow**, not by hand. Do not run
  `npm version` or push tags yourself; see [`AGENTS.md`](AGENTS.md) for
  the `cut-release` / `tag-on-version-change` / `desktop-release` chain.
- **Style limits hold.** One exported component per file, no file
  over 250 lines, no `any` / `as any` / `@ts-ignore` /
  `@ts-expect-error` / `eslint-disable`, no non-null assertions
  outside the `#root` mount in `src/main.tsx`. Shrink files that are
  already over the limit when you touch them; do not grow them.
- **Copy changes span locales.** The interface ships in eight
  languages (`src/i18n/translations.ts` for English and seven
  translations under `src/i18n/locales/`). Read
  [`COPY_POLICY.md`](COPY_POLICY.md) before editing any public-facing
  prose.

## Pull requests

- Keep one pull request per coherent change.
- Describe what you actually ran, including anything skipped or
  excluded. Do not claim human review or human-executed testing
  that did not happen.
- Do not add AI vendor branding, "generated with" footers, session
  links, or AI co-author trailers to commits, pull requests, or
  release notes.
- New behavior ships with tests for the paths it touches: the
  happy path, the expected-error path, and the hostile-input path.
  Confirm a new test fails when the behavior it covers is broken.

## Where to ask

- Bugs and features:
  [open an issue](https://github.com/Capsize-Games/spikeforge-dashboard/issues/new/choose).
- Chat: [Discord](https://capsizegames.com/discord).
- Security problems: see [`SECURITY.md`](SECURITY.md); do not
  open a public issue.
