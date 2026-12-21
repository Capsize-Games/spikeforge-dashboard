## What this changes

<!-- One coherent change per pull request. Link the issue it closes. -->

## What I ran

<!-- Commands and results. Name anything skipped or excluded.
Do not claim human review or testing that did not happen. -->

- [ ] `npm run build`
- [ ] `npm run desktop:test`
- [ ] `npm run scripts:test`
- [ ] End-to-end tier per `tests/e2e/README.md` (or "not needed because …")

## Checklist

- [ ] Protocol schemas changed instead of `src/protocol/generated.ts`
      (regenerated with `npm run gen:protocol`), or no protocol change.
- [ ] No hand-edits to `tests/e2e/backend-pins.json`, or the sync rule
      itself changed with its test.
- [ ] No file grown past the `AGENTS.md` size limits; no new `any`,
      `@ts-ignore`, or non-null assertions.
- [ ] Interface copy updated in every locale under `src/i18n/locales/`
      when English wording changed, or no copy change.
- [ ] No AI vendor branding, "generated with" footers, session links,
      or AI co-author trailers added.
