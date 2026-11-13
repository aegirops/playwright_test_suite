import { test, expect } from "@playwright/test";
import { InboxPage } from "../pages";

test.describe("Inbox Page", () => {
  let inboxPage: InboxPage;

  test.beforeEach(async ({ page }) => {
    inboxPage = new InboxPage(page);
    await inboxPage.goto();
    await inboxPage.acceptCookies();
  });

  test("should display inbox page correctly", async () => {
    await inboxPage.verifyPageLoaded();
    await inboxPage.verifyUrl("/inbox");
    await inboxPage.verifyPageTitle("Nuxt Dashboard Template");
  });

  test("should display the total email count", async () => {
    await expect(inboxPage.emailCount).toHaveText("20");
  });

  test("should display tabs correctly", async () => {
    await inboxPage.verifyTabsPresent();
    await inboxPage.verifyAllTabSelected();
  });

  test("should switch between All and Unread tabs", async () => {
    await inboxPage.verifyAllTabSelected();

    await inboxPage.clickUnreadTab();
    await inboxPage.verifyUnreadTabSelected();

    await inboxPage.clickAllTab();
    await inboxPage.verifyAllTabSelected();
  });

  test("should list unread emails matching the sidebar badge", async () => {
    await inboxPage.verifyUnreadCountMatches(4);
  });

  test("should display list of emails", async () => {
    await inboxPage.verifyEmailsDisplayed();
    await expect(inboxPage.emailItems).toHaveCount(20);
  });

  test("should display email structure correctly", async () => {
    await inboxPage.waitForEmailsToLoad();

    const firstEmail = await inboxPage.getEmailByIndex(0);
    await inboxPage.verifyEmailStructure(firstEmail);

    await expect(firstEmail).toContainText("Alex Smith");
    expect(await inboxPage.getEmailSender(firstEmail)).toContain("Alex Smith");
    expect(await inboxPage.getEmailSubject(firstEmail)).toBeTruthy();
    expect(await inboxPage.getEmailPreview(firstEmail)).toBeTruthy();
  });

  test("should find emails by specific senders", async () => {
    await expect(inboxPage.getEmailBySender("Alex Smith")).toHaveCount(1);
    await expect(inboxPage.getEmailBySender("Jordan Brown")).toHaveCount(1);
    await expect(inboxPage.getEmailBySender("Taylor Green")).toHaveCount(1);
  });

  test("should find emails by subject", async () => {
    await expect(
      inboxPage.getEmailBySubject("Meeting Schedule"),
    ).toHaveCount(1);
    await expect(inboxPage.getEmailBySubject("Lunch Plans")).toHaveCount(1);
  });

  test("should verify email time formats", async () => {
    await inboxPage.waitForEmailsToLoad();

    const emailCount = Math.min(5, await inboxPage.getEmailItemsCount());

    for (let i = 0; i < emailCount; i++) {
      const email = await inboxPage.getEmailByIndex(i);
      const time = await inboxPage.getEmailTime(email);

      expect(time).toMatch(/^(\d{2}:\d{2}|\d{2}[A-Z][a-z]{2})$/);
    }
  });

  test("should navigate back to home from inbox", async () => {
    await inboxPage.navigateToHome();
    await inboxPage.verifyUrl("/");
  });

  test("should navigate to customers from inbox", async () => {
    await inboxPage.navigateToCustomers();
    await inboxPage.verifyUrl("/customers");
  });
});
