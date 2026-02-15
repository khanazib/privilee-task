/**
 * Page Object for the Lead Capture modal on the Privilee Map page.
 * Used when a venue is opened and the user must fill name, email, phone to see details.
 */
export class LeadCaptureModal {
  constructor(page) {
    this.page = page;
  }

  get submitButton() {
    return this.page.getByTestId("submit-button");
  }

  get firstNameInput() {
    return this.page.getByTestId("first-name-input");
  }

  get emailInput() {
    return this.page.getByTestId("email-input");
  }

  get phoneInput() {
    return this.page.getByTestId("phone-input");
  }

  async fillName(value) {
    await this.firstNameInput.fill(value);
  }

  async fillEmail(value) {
    await this.emailInput.fill(value);
  }

  async fillPhone(value) {
    await this.phoneInput.fill(value);
  }

  async submit() {
    await this.submitButton.click();
  }

  /** Fill all fields and submit. */
  async submitLead(name, email, phone) {
    await this.fillName(name);
    await this.fillEmail(email);
    await this.fillPhone(phone);
    await this.submit();
  }

  /** Locator for the venue details block shown after successful submit. */
  getVenueDetailsLocator() {
    return this.page.getByText(
      "Taj Exotica Resort & SpaThe Palm, DubaiOpening hours:09:00 - 18:00The infamous",
    );
  }
}
