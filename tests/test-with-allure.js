/**
 * Re-export Playwright test + expect with a global afterEach that attaches
 * screenshot and video to the test result on failure so they appear in Allure.
 */
import { test as base, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

base.afterEach(async ({}, testInfo) => {
  if (
    testInfo.status !== "passed" &&
    testInfo.status !== "skipped" &&
    testInfo.outputDir
  ) {
    try {
      const files = fs.readdirSync(testInfo.outputDir);
      for (const f of files) {
        const full = path.join(testInfo.outputDir, f);
        if (f.endsWith(".png")) {
          await testInfo.attach("Screenshot", {
            path: full,
            contentType: "image/png",
          });
        }
        if (f.endsWith(".webm")) {
          await testInfo.attach("Video", {
            path: full,
            contentType: "video/webm",
          });
        }
      }
    } catch (_) {}
  }
});

export const test = base;
export { expect };
