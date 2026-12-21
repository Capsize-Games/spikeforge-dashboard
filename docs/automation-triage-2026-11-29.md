# Automation triage — 2026-11-29 (audit #74)

Verdicts for the three failing automation lanes in
[#74](https://github.com/Capsize-Games/spikeforge-dashboard/issues/74).
Checked from CI run/job logs; no code changed for this triage.

## 1. Scheduled `Sync backend pins` — permission root cause, already tracked

- Failing runs: schedule `46147779540` (2026-11-28) and
  `46011213086` (2026-11-27).
- The `sync` job fails at push time:
  `refusing to allow a GitHub App to create or update workflow
  .github/workflows/desktop-release.yml without 'workflows'
  permission`, and the run notes `AUTOMATION_TOKEN` is unset
  (`HAS_TOKEN: false`).
- This is the permission cause already tracked in #61 (and #69).
  No new issue needed; link this note to #61.
- Side observation (non-fatal, same job): the scheduled runner
  also logs `Cannot find package '@capsizellc/commons'` for
  `scripts/sync_backend_pins.mjs`. Harmless while the push is
  rejected, but worth a look once the permission lands — the
  scheduled job may not install the same dependencies CI does.

## 2. Dependabot PR build failures — bump-caused, needs a new issue

- PR #68 (`development` group), #67 (`production`), #65
  (`desktop-shell`) all fail the `Build` job in CI.
- `main` is green for `build` at the same point in history
  (run `45636685932` on the #73 merge: `build` success).
  The failure appears only on the bumped branches, so it is
  **caused by the bumps, not pre-existing on `main`**.
- PR #68's `Build` step fails in `tsc -b` with errors that do
  not occur on `main`: `TS2591` for every `node:*` import in the
  `src/*.test.ts` files, `TS2882` for the CSS side-effect
  imports, and `TS18046` (`unknown` catch variable) in
  `hubPublishApi.test.ts`.
- Suspicious majors inside the bumps: PR #68 takes
  `typescript 5.9.3 → 7.0.2`, `vite 6.4.5 → 8.3.8`, and
  `@vitejs/plugin-react 4.7.0 → 6.3.0`; PR #67 takes
  `@xyflow/react 12.12.0 → 13.0.3`. Any one of these can change
  type-checking behavior for the existing sources.
- Recommended follow-up (unfiled): open one issue, e.g.
  "Dependabot majors break `tsc -b`: TS 7 / Vite 8 / xyflow 13",
  linking PRs #65 #67 #68 and run `45991725242`, and decide
  whether to pin the majors back in `dependabot.yml` (`ignore`
  rules) or adapt the sources and config to the new toolchains.
  Do not let the red PRs sit: they train contributors to ignore
  CI.

## 3. E2E `Provision the SpikeForge backend` — pre-existing on `main`

- Fails identically on `main` (run `45636685932`, job
  `139283986726`) and on all three Dependabot PRs, so it is
  **pre-existing, not bump-caused**.
- Root cause is upstream, not this repo: `pip install
  spikeforge[nir]==0.6.0 …` fails with
  `No matching distribution found for capsize-commons>=0.1.1`
  (every published `capsize-commons` version the index offers
  is yanked: `0.1.0, 0.1.1, 0.1.2`).
- Recommended follow-up: unblock from the engine side (publish
  a usable `capsize-commons`, or move the pin to a version that
  exists). Until then the e2e lane cannot go green on any
  branch, and `release-verify.yml` (which launches published
  builds against the backend) is suspect for the same reason.
