import { test, expect } from "../test-with-allure.js";
import { MapPage } from "../../pages/MapPage.js";

test("Filters: applying location filter shows matching venues", async ({
  page,
}) => {
  const mapPage = new MapPage(page);

  await mapPage.goto();
  await mapPage.waitForPageReady();
  await mapPage.openFilters();
  await mapPage.selectLocation("Dubai");
  await mapPage.applyFilters();

  // Use partial match so headless (different text layout) still finds the venue
  await expect(
    page.getByRole("link", { name: /Zabeel House The Greens/i }).first(),
  ).toBeVisible({ timeout: 20000 });
});
