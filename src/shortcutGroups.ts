import type { TranslationKey } from "./i18n/translations";

/** One row in the shortcuts reference: the keys and what they do. */
export interface ShortcutRow {
  /** Key names exactly as `KeyboardEvent.key` reports them. */
  keys: string[];
  /** Description of the action, resolved through i18n. */
  action: TranslationKey;
}

/** One view's worth of rows, with the handler file that proves them. */
export interface ShortcutGroup {
  title: TranslationKey;
  /**
   * Source file implementing every row's keys. The unit test reads this
   * file and asserts each key still appears there, so a removed handler
   * breaks the test instead of silently leaving a stale row behind.
   */
  source: string;
  rows: ShortcutRow[];
}

/**
 * Every keyboard binding the dashboard implements, grouped by view.
 *
 * These are widget-local handlers, not global hotkeys: each row only fires
 * when its control has focus. When adding a handler, add its row here too;
 * when removing one, remove the row -- the unit test enforces both sides.
 */
export const SHORTCUT_GROUPS: readonly ShortcutGroup[] = [
  {
    title: "shortcuts.sections",
    source: "src/components/NavRail.tsx",
    rows: [
      { keys: ["ArrowDown", "ArrowRight"], action: "shortcuts.next" },
      { keys: ["ArrowUp", "ArrowLeft"], action: "shortcuts.prev" },
      { keys: ["Home"], action: "shortcuts.first" },
      { keys: ["End"], action: "shortcuts.last" },
    ],
  },
  {
    title: "shortcuts.numeric",
    source: "src/components/NumberField.tsx",
    rows: [
      { keys: ["Enter"], action: "shortcuts.commit" },
      { keys: ["ArrowUp"], action: "shortcuts.stepUp" },
      { keys: ["ArrowDown"], action: "shortcuts.stepDown" },
    ],
  },
  {
    title: "shortcuts.dialogs",
    source: "src/components/ConfirmDialog.tsx",
    // Escape is the dialog's only key handler; confirming with Enter is
    // the browser's native focused-button behavior, not a binding here,
    // so it is deliberately not listed as an implemented shortcut.
    rows: [{ keys: ["Escape"], action: "shortcuts.cancel" }],
  },
  {
    title: "shortcuts.signin",
    source: "src/components/PatForm.tsx",
    rows: [{ keys: ["Enter"], action: "shortcuts.useToken" }],
  },
  {
    title: "shortcuts.stages",
    source: "src/components/StageNeuronEditor.tsx",
    rows: [{ keys: ["Enter"], action: "shortcuts.addStage" }],
  },
];
