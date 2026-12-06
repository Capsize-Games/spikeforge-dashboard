/**
 * The keyboard-shortcuts reference (issue #76): opened from the toolbar,
 * it lists every implemented binding grouped by view, and Escape closes it.
 */

import { expect, test } from "../../fixtures/dashboard";

test.describe("shortcuts", () => {
  test("opens from the toolbar and lists the implemented keys", async ({
    dashboard,
  }) => {
    await dashboard.page
      .getByRole("button", { name: "Keyboard shortcuts" })
      .click();
    const dialog = dashboard.page.getByTestId("shortcuts-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("role", "dialog");
    for (const key of ["ArrowDown", "ArrowUp", "Home", "End"]) {
      await expect(
        dialog.getByText(key, { exact: true }).first(),
      ).toBeVisible();
    }
    for (const key of ["Enter", "Escape"]) {
      await expect(
        dialog.getByText(key, { exact: true }).first(),
      ).toBeVisible();
    }
    await expect(dialog.getByTestId("shortcuts-close")).toHaveCount(1);
  });

  test("Escape closes the reference", async ({ dashboard }) => {
    await dashboard.page
      .getByRole("button", { name: "Keyboard shortcuts" })
      .click();
    await expect(dashboard.page.getByTestId("shortcuts-dialog")).toBeVisible();
    await dashboard.page.keyboard.press("Escape");
    await expect(
      dashboard.page.getByTestId("shortcuts-dialog"),
    ).toHaveCount(0);
  });
});
