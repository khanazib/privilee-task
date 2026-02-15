import { test, expect } from "../test-with-allure.js";
import { MapPage } from "../../pages/MapPage.js";
import { LeadCaptureModal } from "../../pages/LeadCaptureModal.js";
import { expectToast } from "../../utils/mapHelpers.js";

test("Lead capture: shows validation errors for missing/invalid inputs", async ({
  page,
}) => {
  const mapPage = new MapPage(page);
  const leadCapture = new LeadCaptureModal(page);

  await mapPage.goto();
  await mapPage.openVenueByLinkName(/Taj Exotica Resort & Spa/i);

  await leadCapture.submit();
  await expectToast(page, ["Email is required", "Phone number is required"]);

  await leadCapture.fillName("tester");
  await leadCapture.submit();
  await expectToast(page, ["Email is required", "Phone number is required"]);

  await leadCapture.fillEmail("test123");
  await leadCapture.submit();
  await expectToast(page, [
    "Invalid email address",
    "Phone number is required",
  ]);

  await leadCapture.fillEmail("test123@gmail.com");
  await leadCapture.submit();
  await expectToast(page, ["Phone number is required"]);

  await leadCapture.fillPhone("123");
  await leadCapture.submit();
  await expectToast(page, ["Invalid phone number"]);

  await leadCapture.fillPhone("42235592");
  await leadCapture.submit();

  await expect(leadCapture.getVenueDetailsLocator()).toBeVisible();
});

test("Lead capture: successful submit reveals venue details", async ({
  page,
}) => {
  const mapPage = new MapPage(page);
  const leadCapture = new LeadCaptureModal(page);

  await mapPage.goto();
  await mapPage.openVenueByLinkName(
    "Taj Exotica Resort & Spa Taj Exotica Resort & Spa Taj Exotica Resort & Spa Taj",
  );
  await leadCapture.submitLead("tester", "test12@gmail.com", "43576767");
});
