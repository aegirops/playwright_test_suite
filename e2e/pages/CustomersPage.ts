import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CustomersPage extends BasePage {
  readonly pageHeading: Locator;
  readonly newCustomerButton: Locator;
  readonly newCustomerDialog: Locator;
  readonly newCustomerNameInput: Locator;
  readonly newCustomerEmailInput: Locator;
  readonly newCustomerCancelButton: Locator;
  readonly newCustomerCreateButton: Locator;
  readonly searchInput: Locator;
  readonly deleteButton: Locator;
  readonly statusFilter: Locator;
  readonly displayButton: Locator;
  readonly customersTable: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly selectAllCheckbox: Locator;
  readonly rowCheckboxes: Locator;
  readonly selectedRowsText: Locator;
  readonly pagination: Locator;
  readonly firstPageButton: Locator;
  readonly previousPageButton: Locator;
  readonly nextPageButton: Locator;
  readonly lastPageButton: Locator;
  readonly pageButtons: Locator;
  readonly currentPageButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole("heading", {
      name: "Customers",
      level: 1,
    });
    this.newCustomerButton = page.getByRole("button", { name: "New customer" });

    // New customer modal
    this.newCustomerDialog = page
      .getByRole("dialog")
      .filter({ has: page.getByRole("heading", { name: "New customer" }) });
    this.newCustomerNameInput = this.newCustomerDialog.getByLabel("Name");
    this.newCustomerEmailInput = this.newCustomerDialog.getByLabel("Email");
    this.newCustomerCancelButton = this.newCustomerDialog.getByRole("button", {
      name: "Cancel",
    });
    this.newCustomerCreateButton = this.newCustomerDialog.getByRole("button", {
      name: "Create",
    });

    // Filters and actions
    this.searchInput = page.getByPlaceholder("Filter emails...");
    this.deleteButton = page.getByRole("button", { name: /Delete \d+/ });
    // `hasText: "All"` would only match the default/unfiltered state, since
    // the combobox's text reflects whichever option is currently selected.
    // It's the only combobox on the page, so no further scoping is needed.
    this.statusFilter = page.getByRole("combobox");
    this.displayButton = page.getByRole("button", { name: "Display" });

    // Table
    this.customersTable = page.getByRole("table");
    this.tableHeaders = this.customersTable.locator("thead th");
    this.tableRows = this.customersTable.locator("tbody tr");
    // Checkboxes are custom `role=checkbox` buttons, not native `<input>`s.
    this.selectAllCheckbox = this.customersTable
      .locator("thead")
      .getByRole("checkbox");
    this.rowCheckboxes = this.customersTable
      .locator("tbody")
      .getByRole("checkbox");

    // Selection info. `.last()` picks the innermost matching div: every
    // ancestor also matches since its aggregated text contains this phrase.
    this.selectedRowsText = page
      .locator("div")
      .filter({ hasText: /\d+ of \d+ row\(s\) selected/ })
      .last();

    // Pagination (scoped past the sidebar's two unrelated "Main" navigations)
    this.pagination = page
      .getByRole("navigation")
      .filter({ has: page.getByRole("button", { name: "Next page" }) });
    this.firstPageButton = page.getByRole("button", { name: "First page" });
    this.previousPageButton = page.getByRole("button", {
      name: "Previous page",
    });
    this.nextPageButton = page.getByRole("button", { name: "Next page" });
    this.lastPageButton = page.getByRole("button", { name: "Last page" });
    this.pageButtons = page.getByRole("button", { name: /Page \d+/ });
    // The active page is marked with aria-current="page", not aria-pressed.
    this.currentPageButton = this.pagination.locator('[aria-current="page"]');
  }

  async goto() {
    await super.goto("/customers");
  }

  async waitForTableToLoad() {
    await expect(this.tableRows.first()).toBeVisible();
  }

  async verifyPageLoaded() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.newCustomerButton).toBeVisible();
    await expect(this.customersTable).toBeVisible();
  }

  async clickNewCustomer() {
    await this.newCustomerButton.click();
  }

  async cancelNewCustomer() {
    await this.newCustomerCancelButton.click();
  }

  async createNewCustomer() {
    await this.newCustomerCreateButton.click();
  }

  async searchCustomers(searchTerm: string) {
    await this.searchInput.fill(searchTerm);
    await this.searchInput.press("Enter");
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  async clickDeleteButton() {
    await this.deleteButton.click();
  }

  async selectStatusFilter(status: string) {
    // Option labels are capitalized ("Subscribed"); match exactly so
    // "subscribed" doesn't also resolve "Unsubscribed" as a substring.
    const optionName =
      status === "All" ? status : status.charAt(0).toUpperCase() + status.slice(1);
    // Retry the open: right after load the trigger can be clicked before
    // hydration finishes wiring up its handler, swallowing the click.
    await expect(async () => {
      await this.statusFilter.click();
      await expect(
        this.page.getByRole("option", { name: optionName, exact: true }),
      ).toBeVisible({ timeout: 1000 });
    }).toPass();
    await this.page
      .getByRole("option", { name: optionName, exact: true })
      .click();
  }

  async clickDisplayButton() {
    await this.displayButton.click();
  }

  async verifyTableStructure() {
    await expect(this.customersTable).toBeVisible();
    await expect(this.tableHeaders).toHaveCount(7); // Checkbox, ID, Name, Email, Location, Status, Actions

    // Verify table headers
    const expectedHeaders = [
      "",
      "ID",
      "Name",
      "Email",
      "Location",
      "Status",
      "",
    ];
    for (let i = 0; i < expectedHeaders.length; i++) {
      if (expectedHeaders[i] !== "") {
        await expect(this.tableHeaders.nth(i)).toContainText(
          expectedHeaders[i],
        );
      }
    }
  }

  async getTableRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async getCustomerByIndex(index: number): Promise<Locator> {
    return this.tableRows.nth(index);
  }

  async getCustomerById(customerId: string): Promise<Locator> {
    // Exact match on the ID cell: a substring match on the row would also
    // catch e.g. id "1" matching row "10".
    return this.tableRows.filter({
      has: this.page.locator(`td:nth-child(2):text-is("${customerId}")`),
    });
  }

  async getCustomerByName(customerName: string): Promise<Locator> {
    return this.customersTable.locator(`tr:has-text("${customerName}")`);
  }

  async getCustomerByEmail(email: string): Promise<Locator> {
    return this.customersTable.locator(`tr:has-text("${email}")`);
  }

  async sortByEmail() {
    await this.customersTable
      .locator("thead")
      .getByRole("button", { name: "Email" })
      .click();
  }

  async getEmailColumnValues(): Promise<string[]> {
    return this.customersTable
      .locator("tbody tr td:nth-child(4)")
      .allTextContents();
  }

  async selectAllCustomers() {
    await this.selectAllCheckbox.check();
  }

  async deselectAllCustomers() {
    await this.selectAllCheckbox.uncheck();
  }

  async selectCustomerByIndex(index: number) {
    await this.rowCheckboxes.nth(index).check();
  }

  async deselectCustomerByIndex(index: number) {
    await this.rowCheckboxes.nth(index).uncheck();
  }

  async selectCustomerById(customerId: string) {
    const row = await this.getCustomerById(customerId);
    await row.locator('input[type="checkbox"]').check();
  }

  async getSelectedRowsText(): Promise<string> {
    return (await this.selectedRowsText.textContent()) || "";
  }

  async getSelectedCount(): Promise<number> {
    const match = (await this.getSelectedRowsText()).match(/(\d+) of \d+ row/);
    return match ? parseInt(match[1], 10) : 0;
  }

  async verifyCustomerSelected(index: number) {
    await expect(this.rowCheckboxes.nth(index)).toBeChecked();
  }

  async verifyCustomerNotSelected(index: number) {
    await expect(this.rowCheckboxes.nth(index)).not.toBeChecked();
  }

  async getCustomerData(customerRow: Locator) {
    const cells = customerRow.locator("td");

    return {
      id: (await cells.nth(1).textContent()) || "",
      name: (await cells.nth(2).textContent()) || "",
      email: (await cells.nth(3).textContent()) || "",
      location: (await cells.nth(4).textContent()) || "",
      status: (await cells.nth(5).textContent()) || "",
    };
  }

  async clickCustomerActions(customerRow: Locator) {
    const actionsButton = customerRow.locator("td").last().locator("button");
    await actionsButton.click();
  }

  async verifyCustomerStatus(customerRow: Locator, expectedStatus: string) {
    const statusCell = customerRow.locator("td").nth(5);
    await expect(statusCell).toContainText(expectedStatus);
  }

  async filterByStatus(
    status: "subscribed" | "unsubscribed" | "bounced" | "All",
  ) {
    await this.selectStatusFilter(status);

    if (status === "All") return;

    // The table filters reactively after the option is selected, so reading
    // rows immediately can race ahead of the re-render. Wait for the first
    // row to reflect the new status before callers inspect the table.
    await expect(this.tableRows.first().locator("td").nth(5)).toContainText(
      status,
    );
  }

  // Pagination methods
  async goToFirstPage() {
    if (await this.firstPageButton.isEnabled()) {
      await this.firstPageButton.click();
    }
  }

  async goToPreviousPage() {
    if (await this.previousPageButton.isEnabled()) {
      await this.previousPageButton.click();
    }
  }

  async goToNextPage() {
    if (await this.nextPageButton.isEnabled()) {
      await this.nextPageButton.click();
    }
  }

  async goToLastPage() {
    if (await this.lastPageButton.isEnabled()) {
      await this.lastPageButton.click();
    }
  }

  async getCurrentPage(): Promise<number> {
    const current = await this.currentPageButton.textContent();
    return parseInt(current || "1", 10);
  }

  async verifyPaginationControls() {
    await expect(this.firstPageButton).toBeVisible();
    await expect(this.previousPageButton).toBeVisible();
    await expect(this.nextPageButton).toBeVisible();
    await expect(this.lastPageButton).toBeVisible();
  }

  async navigateToCustomers() {
    await this.customersLink.click();
  }

  async navigateToHome() {
    await this.homeLink.click();
  }

  async navigateToInbox() {
    await this.inboxLink.click();
  }

  async navigateToSettings() {
    await this.settingsGeneralLink.click();
  }
}
