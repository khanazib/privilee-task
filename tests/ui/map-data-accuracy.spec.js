import { test, expect } from "../test-with-allure.js";
import { MapPage } from "../../pages/MapPage.js";

test.setTimeout(60000);

test("Data Accuracy: search returns relevant results", async ({ page }) => {
  const mapPage = new MapPage(page);

  await mapPage.goto();
  await mapPage.waitForPageReady();

  const keyword = "Taj";
  await mapPage.fillSearchInput(keyword);

  const results = mapPage.getVenueLinksFilteredByText(/Taj/i);
  await expect(results.first()).toBeVisible({ timeout: 25000 });

  const count = Math.min(await results.count(), 3);
  for (let i = 0; i < count; i++) {
    const text = (await results.nth(i).innerText()).toLowerCase();
    expect(text).toContain(keyword.toLowerCase());
  }
});
