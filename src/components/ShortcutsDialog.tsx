import { useEffect, useRef } from "react";

import { SHORTCUT_GROUPS } from "../shortcutGroups";
import { useI18n } from "../i18n/I18nProvider";

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Keyboard-shortcuts reference for issue #76: every implemented binding in
 * one reachable place, grouped by view, opened from the toolbar.
 *
 * The data lives in `src/shortcutGroups.ts` so the rows are next to the
 * key-handler files they describe rather than buried in a view. Escape
 * closes like `ConfirmDialog`; each keycap lists the keys exactly as
 * `KeyboardEvent.key` reports them so the reference matches the code.
 */
export function ShortcutsDialog({ open, onClose }: Props) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="confirm-overlay" onClick={onClose}>
      <div
        className="confirm-card shortcuts-card"
        role="dialog"
        aria-modal="true"
        aria-label={t("shortcuts.title")}
        onClick={(e) => e.stopPropagation()}
        data-testid="shortcuts-dialog"
      >
        <div className="confirm-title">{t("shortcuts.title")}</div>
        <p className="confirm-message">{t("shortcuts.intro")}</p>
        {SHORTCUT_GROUPS.map((group) => (
          <section key={group.title} className="shortcuts-group">
            <h3 className="shortcuts-heading">{t(group.title)}</h3>
            <dl className="shortcuts-list">
              {group.rows.map((row) => (
                <div key={row.action} className="shortcuts-row">
                  <dt className="shortcuts-keys">
                    {row.keys.map((key) => (
                      <kbd key={key} className="shortcuts-key">
                        {key}
                      </kbd>
                    ))}
                  </dt>
                  <dd className="shortcuts-action">{t(row.action)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <div className="confirm-actions">
          <button
            ref={closeRef}
            type="button"
            className="apply small"
            onClick={onClose}
            data-testid="shortcuts-close"
          >
            {t("action.close")}
          </button>
        </div>
      </div>
    </div>
  );
}
