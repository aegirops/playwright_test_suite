import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SettingsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly settingsNavigation: Locator;
  readonly generalNavLink: Locator;
  readonly membersNavLink: Locator;
  readonly notificationsNavLink: Locator;
  readonly securityNavLink: Locator;
  readonly documentationLink: Locator;

  readonly profileTitle: Locator;
  readonly profileDescription: Locator;
  readonly saveChangesButton: Locator;

  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly usernameField: Locator;
  readonly bioField: Locator;
  readonly chooseAvatarButton: Locator;

  readonly notificationSwitches: {
    email: Locator;
    desktop: Locator;
    weeklyDigest: Locator;
    productUpdates: Locator;
    importantUpdates: Locator;
  };

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole("heading", {
      name: "Settings",
      level: 1,
    });

    // Secondary navigation in the content area. The sidebar's Settings submenu
    // repeats the same link names, so scope by the Documentation link.
    this.settingsNavigation = page
      .getByRole("navigation")
      .filter({ has: page.getByRole("link", { name: "Documentation" }) });
    this.generalNavLink = this.settingsNavigation.getByRole("link", {
      name: "General",
      exact: true,
    });
    this.membersNavLink = this.settingsNavigation.getByRole("link", {
      name: "Members",
      exact: true,
    });
    this.notificationsNavLink = this.settingsNavigation.getByRole("link", {
      name: "Notifications",
      exact: true,
    });
    this.securityNavLink = this.settingsNavigation.getByRole("link", {
      name: "Security",
      exact: true,
    });
    this.documentationLink = this.settingsNavigation.getByRole("link", {
      name: "Documentation",
    });

    this.profileTitle = page.getByText("Profile", { exact: true });
    this.profileDescription = page.getByText(
      "These informations will be displayed publicly.",
    );
    this.saveChangesButton = page.getByRole("button", { name: "Save changes" });

    // exact: "Name*" is a substring of "Username*", so a fuzzy match hits both fields
    this.nameField = page.getByRole("textbox", { name: "Name*", exact: true });
    this.emailField = page.getByRole("textbox", { name: "Email*", exact: true });
    this.usernameField = page.getByRole("textbox", {
      name: "Username*",
      exact: true,
    });
    this.bioField = page.getByRole("textbox", { name: "Bio", exact: true });
    this.chooseAvatarButton = page.getByRole("button", { name: "Choose" });

    this.notificationSwitches = {
      email: page.getByRole("switch", { name: "Email", exact: true }),
      desktop: page.getByRole("switch", { name: "Desktop", exact: true }),
      weeklyDigest: page.getByRole("switch", { name: "Weekly digest" }),
      productUpdates: page.getByRole("switch", { name: "Product updates" }),
      importantUpdates: page.getByRole("switch", { name: "Important updates" }),
    };
  }

  async goto() {
    await super.goto("/settings");
  }

  async verifyPageLoaded() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.settingsNavigation).toBeVisible();
    await expect(this.profileTitle).toBeVisible();
  }

  async waitForFormToLoad() {
    await expect(this.nameField).toBeVisible();
  }

  async verifySettingsNavigation() {
    await expect(this.generalNavLink).toBeVisible();
    await expect(this.membersNavLink).toBeVisible();
    await expect(this.notificationsNavLink).toBeVisible();
    await expect(this.securityNavLink).toBeVisible();
    await expect(this.documentationLink).toBeVisible();
  }

  async navigateToGeneral() {
    await this.generalNavLink.click();
  }

  async navigateToMembers() {
    await this.membersNavLink.click();
  }

  async navigateToNotifications() {
    await this.notificationsNavLink.click();
  }

  async navigateToSecurity() {
    await this.securityNavLink.click();
  }

  async verifyProfileForm() {
    await expect(this.profileTitle).toBeVisible();
    await expect(this.profileDescription).toBeVisible();
    await expect(this.saveChangesButton).toBeVisible();
  }

  async verifyFormFields() {
    await expect(this.nameField).toBeVisible();
    await expect(this.emailField).toBeVisible();
    await expect(this.usernameField).toBeVisible();
    await expect(this.bioField).toBeVisible();
    await expect(this.chooseAvatarButton).toBeVisible();
  }

  async verifyFormDescriptions() {
    await expect(
      this.page.getByText("Will appear on receipts, invoices, and other communication."),
    ).toBeVisible();
    await expect(
      this.page.getByText("Used to sign in, for email receipts and product updates."),
    ).toBeVisible();
    await expect(
      this.page.getByText("Your unique username for logging in and your profile URL."),
    ).toBeVisible();
    await expect(
      this.page.getByText("Brief description for your profile. URLs are hyperlinked."),
    ).toBeVisible();
  }

  async fillName(name: string) {
    await this.nameField.fill(name);
  }

  async fillEmail(email: string) {
    await this.emailField.fill(email);
  }

  async fillUsername(username: string) {
    await this.usernameField.fill(username);
  }

  async fillBio(bio: string) {
    await this.bioField.fill(bio);
  }

  async fillCompleteProfile(profileData: {
    name?: string;
    email?: string;
    username?: string;
    bio?: string;
  }) {
    if (profileData.name !== undefined) await this.fillName(profileData.name);
    if (profileData.email !== undefined) await this.fillEmail(profileData.email);
    if (profileData.username !== undefined)
      await this.fillUsername(profileData.username);
    if (profileData.bio !== undefined) await this.fillBio(profileData.bio);
  }

  async getName(): Promise<string> {
    return await this.nameField.inputValue();
  }

  async getEmail(): Promise<string> {
    return await this.emailField.inputValue();
  }

  async getUsername(): Promise<string> {
    return await this.usernameField.inputValue();
  }

  async getBio(): Promise<string> {
    return await this.bioField.inputValue();
  }

  async clickChooseAvatar() {
    await this.chooseAvatarButton.click();
  }

  async saveChanges() {
    await this.saveChangesButton.click();
  }

  async verifyFieldValue(
    field: "name" | "email" | "username" | "bio",
    expectedValue: string,
  ) {
    const fieldLocators = {
      name: this.nameField,
      email: this.emailField,
      username: this.usernameField,
      bio: this.bioField,
    };

    await expect(fieldLocators[field]).toHaveValue(expectedValue);
  }

  async verifyDefaultValues() {
    await expect(this.nameField).toHaveValue("Benjamin Canac");
    await expect(this.emailField).toHaveValue("ben@nuxtlabs.com");
    await expect(this.usernameField).toHaveValue("benjamincanac");
    await expect(this.bioField).toHaveValue("");
  }

  async verifyNotificationDefaults() {
    await expect(this.notificationSwitches.email).toBeChecked();
    await expect(this.notificationSwitches.desktop).not.toBeChecked();
    await expect(this.notificationSwitches.weeklyDigest).not.toBeChecked();
    await expect(this.notificationSwitches.productUpdates).toBeChecked();
    await expect(this.notificationSwitches.importantUpdates).toBeChecked();
  }
}
