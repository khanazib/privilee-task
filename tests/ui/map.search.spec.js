import { test, expect } from "../test-with-allure.js";
import { MapPage } from "../../pages/MapPage.js";
import { LeadCaptureModal } from "../../pages/LeadCaptureModal.js";

test("Search: exact venue query returns expected result", async ({
  page,
}) => {
  const mapPage = new MapPage(page);
  const leadCapture = new LeadCaptureModal(page);

  await mapPage.goto();

  await mapPage.searchVenue("Anantara The Palm Dubai Resort", "Anantara The Palm Dubai Resort");

  await expect(mapPage.getRoot()).toContainText("Anantara The Palm Dubai Resort");
});
