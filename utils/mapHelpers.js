/**
 * Shared helpers for Map/UI tests (e.g. toast assertions).
 */
import { expect } from "@playwright/test";

/**
 * Asserts that the form error toast is visible, contains all expected text parts,
 * then dismisses it and waits for it to be hidden.
 * @param {import('@playwright/test').Page} page
 * @param {string[]} expectedParts - Substrings that must appear in the toast.
 */
export async function expectToast(page, expectedParts) {
  const toast = page.locator('#form-error[role="alert"][data-in="true"]');
  await toast.waitFor({ state: "visible", timeout: 15000 });

  for (const part of expectedParts) {
    await expect(toast).toContainText(part, { timeout: 15000 });
  }

  const closeBtn = toast.locator('button[aria-label="close"]');
  if (await closeBtn.isVisible().catch(() => false)) {
    await closeBtn.click();
  } else {
    await page.keyboard.press("Escape").catch(() => {});
  }

  await toast.waitFor({ state: "hidden", timeout: 15000 });
}
