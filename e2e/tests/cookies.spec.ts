import { test, expect } from "@playwright/test";
import { BasePage } from "../pages";

test.describe("Cookie Consent", () => {
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    await basePage.goto("/");
  });

  test("should hide the cookie banner and store consent after Accept", async ({
    page,
  }) => {
    await expect(basePage.cookieAcceptButton).toBeVisible();

    await basePage.acceptCookies();
    await expect(basePage.cookieAcceptButton).toBeHidden();

    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === "cookie-consent")?.value).toBe(
      "accepted",
    );

    await page.reload();
    await expect(basePage.cookieAcceptButton).toBeHidden();
  });

  test("should close the cookie banner on Opt out without storing consent", async ({
    page,
  }) => {
    await expect(basePage.cookieOptOutButton).toBeVisible();

    await basePage.optOutCookies();
    await expect(basePage.cookieAcceptButton).toBeHidden();

    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === "cookie-consent")).toBeUndefined();
  });

  test("should show the cookie banner again after Opt out and a reload", async ({
    page,
  }) => {
    await basePage.optOutCookies();
    await expect(basePage.cookieAcceptButton).toBeHidden();

    await page.reload();
    await expect(basePage.cookieAcceptButton).toBeVisible();
  });
});
