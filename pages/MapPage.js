/**
 * Page Object for the Privilee Map page (https://staging-website.privilee.ae/map).
 * Encapsulates map, filters, search, and venue list interactions.
 * All actions use scrollIntoViewIfNeeded + explicit waits so tests run reliably in headless and headed.
 */
export class MapPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Wait for locator to be visible, scroll into view, then click. Reduces headless vs headed failures.
   */
  async _ensureAndClick(locator, timeoutMs = 15000) {
    await locator.waitFor({ state: "visible", timeout: timeoutMs });
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }

  /**
   * Wait for locator to be visible, scroll into view, then fill. Reduces headless vs headed failures.
   */
  async _ensureAndFill(locator, text, timeoutMs = 15000) {
    await locator.waitFor({ state: "visible", timeout: timeoutMs });
    await locator.scrollIntoViewIfNeeded();
    await locator.fill(text);
  }

  async goto(path = "/map", options = {}) {
    await this.page.goto(path, {
      waitUntil: options.waitUntil ?? "load",
      ...options,
    });
    await this.page
      .waitForLoadState("networkidle", { timeout: 20000 })
      .catch(() => {});
    await this.waitForPageReady(options.waitForPageReadyTimeout);
    await new Promise((r) => setTimeout(r, 1500));
  }

  async waitForPageReady(timeoutMs = 45000) {
    const filtersBtn = this.page.getByRole("button", { name: "Filters" });
    await filtersBtn.waitFor({ state: "visible", timeout: timeoutMs });
    await filtersBtn.scrollIntoViewIfNeeded();
  }

  async openFilters() {
    await this._ensureAndClick(
      this.page.getByRole("button", { name: "Filters" }),
    );
  }

  async selectLocation(locationName) {
    await this._ensureAndClick(
      this.page.getByRole("button", { name: locationName }),
    );
  }

  async applyFilters() {
    const applyBtn = this.page.getByRole("button", { name: /Show \d+ venues/ });
    await this._ensureAndClick(applyBtn);
  }

  async clearFilters() {
    await this._ensureAndClick(
      this.page.getByRole("button", { name: "Filters", exact: true }),
    );
    await this._ensureAndClick(
      this.page.getByRole("button", { name: "Clear filters" }),
    );
    const applyBtn = this.page.getByRole("button", { name: /Show \d+ venues/ });
    await this._ensureAndClick(applyBtn);
  }

  async searchVenue(query, selectResultText = null) {
    const searchBox = this.page.getByRole("textbox", {
      name: "Search for venue",
    });
    await this._ensureAndFill(searchBox, query);
    if (selectResultText != null) {
      const result = this.page
        .locator("span")
        .filter({ hasText: selectResultText })
        .first();
      await this._ensureAndClick(result);
    }
  }

  getMainContent() {
    return this.page.getByRole("main");
  }

  async openVenueByLinkName(venueNameOrRegex) {
    const name =
      typeof venueNameOrRegex === "string"
        ? venueNameOrRegex
        : venueNameOrRegex;
    const link = this.page.getByRole("link", { name: name }).first();
    await this._ensureAndClick(link, 20000);
  }

  async closeModal(nth = 1) {
    await this._ensureAndClick(
      this.page.getByRole("button", { name: "Close modal window" }).nth(nth),
    );
  }

  getVenueLinksFilteredByText(textOrRegex) {
    return this.page.getByRole("link").filter({ hasText: textOrRegex });
  }

  getSearchInput() {
    return this.page.getByRole("textbox", { name: "Search for venue" });
  }

  /** Fill the venue search box (with scroll + wait so headless works). Use this instead of getSearchInput().fill() in specs. */
  async fillSearchInput(text) {
    await this._ensureAndFill(this.getSearchInput(), text, 25000);
  }

  getRoot() {
    return this.page.locator("#__next");
  }
}
