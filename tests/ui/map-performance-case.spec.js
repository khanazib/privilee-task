import { test, expect } from "../test-with-allure.js";
import { GoRestClient, skipIfGoRestBlocked } from "../../api/GoRestClient.js";

test.setTimeout(60000);

test("Performance: map page navigation timing stays within soft budget", async ({
  page,
}) => {
  await page.goto("/map", { waitUntil: "load" });

  const nav = await page.evaluate(() => {
    const n = performance.getEntriesByType("navigation")[0];
    if (!n) return null;

    return {
      dns: n.domainLookupEnd - n.domainLookupStart,
      tcp: n.connectEnd - n.connectStart,
      ttfb: n.responseStart - n.requestStart,
      download: n.responseEnd - n.responseStart,
      domContentLoaded: n.domContentLoadedEventEnd - n.startTime,
      load: n.loadEventEnd - n.startTime,
    };
  });

  expect(nav).not.toBeNull();

  // Soft budgets for staging (keep generous)
  expect(nav.load).toBeLessThan(60000);
  expect(nav.ttfb).toBeLessThan(10000);
});

test("Performance: GoRest users endpoint responds within threshold", async ({
  request,
}) => {
  const client = new GoRestClient(request);
  const start = Date.now();
  const res = await client.getUsers();
  const elapsed = Date.now() - start;
  skipIfGoRestBlocked(res);

  expect(res.ok()).toBeTruthy();
  expect(elapsed).toBeLessThan(5000);
});
