import { test, expect } from "@playwright/test";
import { HomePage, InboxPage, CustomersPage, SettingsPage } from "../pages";

test.describe("Global Behaviours", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
    await homePage.acceptCookies();
  });

  test("should open the search palette and close it with Escape", async ({
    page,
  }) => {
    await homePage.openSearch();
    await expect(page.getByPlaceholder("Type a command or search…")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByPlaceholder("Type a command or search…")).toBeHidden();
    await homePage.verifyUrl("/");
  });

  test("should open the user menu with account options", async ({ page }) => {
    await homePage.openUserMenu();

    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expect(menu.getByText("Profile")).toBeVisible();
    await expect(menu.getByText("Billing")).toBeVisible();
    await expect(menu.getByText("Log out")).toBeVisible();
  });

  test("should collapse the sidebar and expand it again", async ({ page }) => {
    await homePage.collapseSidebar();
    await expect(
      page.getByRole("button", { name: "Expand sidebar" }),
    ).toBeVisible();
    await expect(homePage.inboxLink).toBeHidden();

    await page.getByRole("button", { name: "Expand sidebar" }).click();
    await expect(homePage.inboxLink).toBeVisible();
  });

  test("should show the not found page for an unknown route", async ({
    page,
  }) => {
    const response = await page.goto("/does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found");
  });

  test("should open Feedback and Help & Support on GitHub in new tabs", async ({
    page,
  }) => {
    const feedbackPopup = page.waitForEvent("popup");
    await homePage.feedbackLink.click();
    expect((await feedbackPopup).url()).toContain("github.com");

    const helpPopup = page.waitForEvent("popup");
    await homePage.helpSupportLink.click();
    expect((await helpPopup).url()).toContain("github.com");
  });

  test("should keep the cookie banner hidden after Accept", async ({ page }) => {
    await homePage.navigateToInbox();
    const inboxPage = new InboxPage(page);
    await inboxPage.verifyPageLoaded();
    await expect(homePage.cookieAcceptButton).toBeHidden();
  });

  test("should navigate through the main pages from the sidebar", async ({
    page,
  }) => {
    await homePage.navigateToInbox();
    const inboxPage = new InboxPage(page);
    await inboxPage.verifyPageLoaded();

    await inboxPage.navigateToCustomers();
    const customersPage = new CustomersPage(page);
    await customersPage.verifyPageLoaded();

    await customersPage.navigateToSettings();
    const settingsPage = new SettingsPage(page);
    await settingsPage.verifyPageLoaded();

    await settingsPage.navigateToHome();
    await homePage.verifyPageLoaded();
  });
});
