import { test, expect } from "@playwright/test";
import { CustomersPage } from "../pages";

test.describe("Customers Page", () => {
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    customersPage = new CustomersPage(page);
    await customersPage.goto();
    await customersPage.acceptCookies();
  });

  test("should display customers page correctly", async () => {
    await customersPage.verifyPageLoaded();
    await customersPage.verifyUrl("/customers");
    await customersPage.verifyPageTitle("Nuxt Dashboard Template");
  });

  test("should display customers table with correct structure", async () => {
    await customersPage.verifyTableStructure();

    const rowCount = await customersPage.getTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test("should display action buttons", async () => {
    await expect(customersPage.newCustomerButton).toBeVisible();
    await expect(customersPage.searchInput).toBeVisible();
    await expect(customersPage.statusFilter).toBeVisible();
    await expect(customersPage.displayButton).toBeVisible();
  });

  test("should open the new customer modal with name and email fields", async () => {
    await customersPage.clickNewCustomer();
    await expect(customersPage.newCustomerDialog).toBeVisible();
    await expect(customersPage.newCustomerNameInput).toBeVisible();
    await expect(customersPage.newCustomerEmailInput).toBeVisible();
    await expect(customersPage.newCustomerCancelButton).toBeVisible();
    await expect(customersPage.newCustomerCreateButton).toBeVisible();
  });

  test("should close the new customer modal on Cancel without adding a row", async () => {
    await customersPage.waitForTableToLoad();
    const initialRowCount = await customersPage.getTableRowCount();

    await customersPage.clickNewCustomer();
    await customersPage.newCustomerNameInput.fill("Test Customer");
    await customersPage.newCustomerEmailInput.fill("test.customer@example.com");
    await customersPage.cancelNewCustomer();

    await expect(customersPage.newCustomerDialog).toBeHidden();
    await expect(customersPage.tableRows).toHaveCount(initialRowCount);
  });

  test("should search customers by email", async () => {
    await customersPage.waitForTableToLoad();

    // The "Filter emails..." input matches on email, not name.
    await customersPage.searchCustomers("alex.smith@example.com");
    await expect(customersPage.tableRows).toHaveCount(1);
    await expect(customersPage.tableRows.first()).toContainText(
      "alex.smith@example.com",
    );

    await customersPage.clearSearch();
    await expect(customersPage.tableRows.first()).toBeVisible();
  });

  test("should filter customers by status", async () => {
    await customersPage.waitForTableToLoad();

    await customersPage.filterByStatus("subscribed");

    const statuses = await customersPage.tableRows
      .locator("td:nth-child(6)")
      .allTextContents();
    expect(statuses.length).toBeGreaterThan(0);
    for (const status of statuses) {
      expect(status.trim()).toBe("subscribed");
    }

    await customersPage.filterByStatus("All");
  });

  test("should select and deselect customers", async () => {
    await customersPage.waitForTableToLoad();

    await customersPage.selectCustomerByIndex(0);
    await customersPage.verifyCustomerSelected(0);

    const selectedText = await customersPage.getSelectedRowsText();
    expect(selectedText).toContain("selected");

    await customersPage.deselectCustomerByIndex(0);
    await customersPage.verifyCustomerNotSelected(0);
  });

  test("should select all customers", async () => {
    await customersPage.waitForTableToLoad();

    await customersPage.selectAllCustomers();

    const selectedText = await customersPage.getSelectedRowsText();
    expect(selectedText).toContain("selected");

    await customersPage.deselectAllCustomers();
  });

  test("should display customer data correctly", async () => {
    await customersPage.waitForTableToLoad();

    const firstCustomer = await customersPage.getCustomerByIndex(0);
    const customerData = await customersPage.getCustomerData(firstCustomer);

    expect(customerData.id).toBeTruthy();
    expect(customerData.name).toBeTruthy();
    expect(customerData.email).toBeTruthy();
    expect(customerData.location).toBeTruthy();
    expect(customerData.status).toBeTruthy();

    expect(customerData.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(["subscribed", "unsubscribed", "bounced"]).toContain(
      customerData.status,
    );
  });

  test("should sort customers by email ascending then descending", async () => {
    await customersPage.waitForTableToLoad();

    await customersPage.sortByEmail();
    const ascending = await customersPage.getEmailColumnValues();
    expect(ascending.length).toBeGreaterThan(1);
    expect([...ascending].sort()).toEqual(ascending);

    await customersPage.sortByEmail();
    const descending = await customersPage.getEmailColumnValues();
    expect([...descending].sort().reverse()).toEqual(descending);
  });

  test("should handle pagination", async () => {
    await customersPage.verifyPaginationControls();

    const currentPage = await customersPage.getCurrentPage();
    expect(currentPage).toBeGreaterThanOrEqual(1);

    if (await customersPage.nextPageButton.isEnabled()) {
      await customersPage.goToNextPage();

      const newPage = await customersPage.getCurrentPage();
      expect(newPage).toBeGreaterThan(currentPage);

      await customersPage.goToFirstPage();
    }
  });

  test("should click new customer button", async () => {
    await customersPage.clickNewCustomer();
    await expect(customersPage.newCustomerDialog).toBeVisible();
  });

  test("should verify customer locations", async () => {
    await customersPage.waitForTableToLoad();

    const expectedLocations = [
      "New York, USA",
      "London, UK",
      "Paris, France",
      "Berlin, Germany",
      "Tokyo, Japan",
      "Sydney, Australia",
    ];

    const rowCount = await customersPage.getTableRowCount();
    const foundLocations: string[] = [];

    for (let i = 0; i < Math.min(rowCount, 10); i++) {
      const customerRow = await customersPage.getCustomerByIndex(i);
      const customerData = await customersPage.getCustomerData(customerRow);
      foundLocations.push(customerData.location);
    }

    expect(
      expectedLocations.some((location) => foundLocations.includes(location)),
    ).toBeTruthy();
  });

  test("should navigate between different pages", async () => {
    await customersPage.navigateToHome();
    await customersPage.verifyUrl("/");

    await customersPage.navigateToCustomers();
    await customersPage.verifyUrl("/customers");

    await customersPage.navigateToInbox();
    await customersPage.verifyUrl("/inbox");

    await customersPage.navigateToCustomers();
    await customersPage.verifyUrl("/customers");
  });
});
