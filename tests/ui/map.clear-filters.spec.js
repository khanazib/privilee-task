import { test, expect } from "../test-with-allure.js";
import { MapPage } from "../../pages/MapPage.js";

test("Filters: clearing filters restores unfiltered results", async ({
  page,
}) => {
  const mapPage = new MapPage(page);

  await mapPage.goto();
  await mapPage.waitForPageReady();
  await mapPage.openFilters();
  await mapPage.selectLocation("Dubai");
  await mapPage.applyFilters();

  await expect(mapPage.getMainContent()).toContainText(
    "71 pool & beach venues",
    { timeout: 20000 },
  );

  await mapPage.clearFilters();

  await expect(mapPage.getMainContent()).toContainText(
    "118 pool & beach venues",
    { timeout: 20000 },
  );
});
