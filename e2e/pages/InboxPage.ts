import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InboxPage extends BasePage {
  readonly pageHeading: Locator;
  readonly emailCount: Locator;
  readonly allTab: Locator;
  readonly unreadTab: Locator;
  readonly emailList: Locator;
  readonly emailItems: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole("heading", { name: "Inbox", level: 1 });
    // Total count shown next to the Inbox heading
    this.emailCount = this.pageHeading.locator("xpath=following-sibling::*[1]");

    // Tabs
    this.allTab = page.getByRole("tab", { name: "All" });
    this.unreadTab = page.getByRole("tab", { name: "Unread" });

    // Email list
    this.emailList = page.locator("div.overflow-y-auto.divide-y");
    // Each email row is a clickable div with a left border; no accessible role
    this.emailItems = page.locator("div.cursor-pointer.border-l-2");
  }

  async goto() {
    await super.goto("/inbox");
  }

  async verifyPageLoaded() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.emailCount).toBeVisible();
    await expect(this.allTab).toBeVisible();
    await expect(this.unreadTab).toBeVisible();
  }

  async verifyTabsPresent() {
    await expect(this.allTab).toBeVisible();
    await expect(this.unreadTab).toBeVisible();
  }

  async clickAllTab() {
    await this.allTab.click();
  }

  async clickUnreadTab() {
    await this.unreadTab.click();
  }

  async verifyAllTabSelected() {
    await expect(this.allTab).toHaveAttribute("aria-selected", "true");
  }

  async verifyUnreadTabSelected() {
    await expect(this.unreadTab).toHaveAttribute("aria-selected", "true");
  }

  async getEmailCount(): Promise<string> {
    return (await this.emailCount.textContent()) || "";
  }

  async getEmailItemsCount(): Promise<number> {
    return await this.emailItems.count();
  }

  async verifyEmailsDisplayed() {
    await expect(this.emailItems.first()).toBeVisible();
  }

  async getEmailByIndex(index: number): Promise<Locator> {
    return this.emailItems.nth(index);
  }

  getEmailBySender(senderName: string): Locator {
    return this.emailItems.filter({ hasText: senderName });
  }

  getEmailBySubject(subject: string): Locator {
    return this.emailItems.filter({ hasText: subject });
  }

  async clickEmailByIndex(index: number) {
    await this.emailItems.nth(index).click();
  }

  async clickEmailBySender(senderName: string) {
    const email = this.getEmailBySender(senderName);
    await email.click();
  }

  async clickEmailBySubject(subject: string) {
    const email = this.getEmailBySubject(subject);
    await email.click();
  }

  // Sender and time share the first row: sender is a div, time is a span
  async getEmailSender(emailElement: Locator): Promise<string> {
    const senderRow = emailElement.locator("> div").first();
    return ((await senderRow.locator("> div").first().textContent()) || "").trim();
  }

  async getEmailTime(emailElement: Locator): Promise<string> {
    const senderRow = emailElement.locator("> div").first();
    return ((await senderRow.locator("> span").first().textContent()) || "").trim();
  }

  async getEmailSubject(emailElement: Locator): Promise<string> {
    const subjectElement = emailElement.locator("p").first();
    return (await subjectElement.textContent()) || "";
  }

  async getEmailPreview(emailElement: Locator): Promise<string> {
    const previewElement = emailElement.locator("p").last();
    return (await previewElement.textContent()) || "";
  }

  async verifyEmailContainsText(emailElement: Locator, text: string) {
    await expect(emailElement).toContainText(text);
  }

  async scrollToEmail(index: number) {
    await this.emailItems.nth(index).scrollIntoViewIfNeeded();
  }

  async waitForEmailsToLoad() {
    await expect(this.emailItems.first()).toBeVisible();
  }

  async verifyEmailStructure(emailElement: Locator) {
    await expect(emailElement.locator("p").first()).toBeVisible();
    await expect(emailElement.locator("p").last()).toBeVisible();
  }

  async verifyUnreadCountMatches(expected: number) {
    await this.clickUnreadTab();
    await expect(this.emailItems).toHaveCount(expected);
    await this.clickAllTab();
  }
}
