/**
 * The shortcuts reference (issue #76) lists every implemented key binding
 * and nothing else. Each group names the file that implements its keys, so
 * this test reads those files and asserts each listed key still appears in
 * a key comparison there -- a removed handler breaks the test instead of
 * leaving a stale row in the dialog.
 *
 * Only `shortcutGroups.ts` is imported: `translations.ts` uses
 * extensionless locale imports that node's `--experimental-strip-types`
 * cannot resolve, so the copy checks read the locale sources as text.
 *
 * Run with `npm run scripts:test`.
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { SHORTCUT_GROUPS } from "./shortcutGroups.ts";

/** Locale sources that must carry every shortcuts key (see AGENTS.md). */
const LOCALES = ["de", "es", "fr", "it", "ja", "ko", "pt"];

function localeSource(locale: string): string {
  return readFileSync(`src/i18n/locales/${locale}.ts`, "utf8");
}

test("every listed key still has a handler in its group file", () => {
  assert.ok(SHORTCUT_GROUPS.length > 0, "expected shortcut groups");
  for (const group of SHORTCUT_GROUPS) {
    assert.ok(group.rows.length > 0, `empty group: ${group.title}`);
    const source = readFileSync(group.source, "utf8");
    for (const row of group.rows) {
      for (const key of row.keys) {
        const dot = `event.key === "${key}"`;
        const short = `e.key === "${key}"`;
        assert.ok(
          source.includes(dot) || source.includes(short),
          `${key} is listed for ${group.source} but has no handler`,
        );
      }
    }
  }
});

test("every listed key is English copy, carried into each locale", () => {
  const english = readFileSync("src/i18n/translations.ts", "utf8");
  const keys = SHORTCUT_GROUPS.flatMap((group) => [
    group.title,
    ...group.rows.map((row) => row.action),
  ]);
  assert.ok(keys.length >= 5, `only ${keys.length} shortcut keys`);
  for (const key of keys) {
    assert.ok(
      english.includes(`"${key}"`),
      `missing EN copy for ${key}`,
    );
    for (const locale of LOCALES) {
      assert.ok(
        localeSource(locale).includes(`"${key}"`),
        `missing ${locale} copy for ${key}`,
      );
    }
  }
});
