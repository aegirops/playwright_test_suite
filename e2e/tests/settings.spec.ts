import { test, expect } from "@playwright/test";
import { SettingsPage } from "../pages";

test.describe("Settings Page", () => {
  let settingsPage: SettingsPage;

  test.beforeEach(async ({ page }) => {
    settingsPage = new SettingsPage(page);
    await settingsPage.goto();
    await settingsPage.acceptCookies();
  });

  test("should display settings page correctly", async () => {
    await settingsPage.verifyPageLoaded();
    await settingsPage.verifyUrl("/settings");
    await settingsPage.verifyPageTitle("Nuxt Dashboard Template");
  });

  test("should display settings navigation", async () => {
    await settingsPage.verifySettingsNavigation();
  });

  test("should display profile form", async () => {
    await settingsPage.verifyProfileForm();
    await settingsPage.verifyFormFields();
  });

  test("should display default profile values", async () => {
    await settingsPage.waitForFormToLoad();
    await settingsPage.verifyDefaultValues();
  });

  test("should display form field descriptions", async () => {
    await settingsPage.verifyFormDescriptions();
  });

  test("should link to the Nuxt UI documentation", async () => {
    await expect(settingsPage.documentationLink).toHaveAttribute(
      "href",
      "https://ui4.nuxt.com/docs/getting-started/installation/nuxt",
    );
  });

  test("should fill and retrieve form values", async () => {
    await settingsPage.waitForFormToLoad();

    const testData = {
      name: "Test User",
      email: "test@example.com",
      username: "testuser",
      bio: "This is a test bio",
    };

    await settingsPage.fillCompleteProfile(testData);

    await settingsPage.verifyFieldValue("name", testData.name);
    await settingsPage.verifyFieldValue("email", testData.email);
    await settingsPage.verifyFieldValue("username", testData.username);
    await settingsPage.verifyFieldValue("bio", testData.bio);
  });

  test("should fill individual form fields", async () => {
    await settingsPage.waitForFormToLoad();

    await settingsPage.fillName("John Doe");
    expect(await settingsPage.getName()).toBe("John Doe");

    await settingsPage.fillEmail("john@example.com");
    expect(await settingsPage.getEmail()).toBe("john@example.com");

    await settingsPage.fillUsername("johndoe");
    expect(await settingsPage.getUsername()).toBe("johndoe");

    await settingsPage.fillBio("Software developer");
    expect(await settingsPage.getBio()).toBe("Software developer");
  });

  test("should clear form fields", async () => {
    await settingsPage.waitForFormToLoad();

    await settingsPage.fillName("");
    await settingsPage.fillEmail("");
    await settingsPage.fillUsername("");
    await settingsPage.fillBio("");

    await settingsPage.verifyFieldValue("name", "");
    await settingsPage.verifyFieldValue("email", "");
    await settingsPage.verifyFieldValue("username", "");
    await settingsPage.verifyFieldValue("bio", "");
  });

  test("should handle long bio text", async () => {
    await settingsPage.waitForFormToLoad();

    const longBio =
      "This is a very long bio that contains multiple sentences and should test the textarea field's ability to handle larger amounts of text. It includes various characters and should demonstrate the field's capacity.";

    await settingsPage.fillBio(longBio);
    expect(await settingsPage.getBio()).toBe(longBio);
  });

  test("should show default notification preferences", async ({ page }) => {
    await page.goto("/settings/notifications");
    await settingsPage.verifyNotificationDefaults();
  });

  test("should navigate between settings sections", async () => {
    await settingsPage.navigateToMembers();
    await settingsPage.verifyUrl("/settings/members");

    await settingsPage.navigateToNotifications();
    await settingsPage.verifyUrl("/settings/notifications");

    await settingsPage.navigateToSecurity();
    await settingsPage.verifyUrl("/settings/security");

    await settingsPage.navigateToGeneral();
    await settingsPage.verifyUrl("/settings");
  });

  test("should navigate to other main sections from settings", async () => {
    await settingsPage.navigateToHome();
    await settingsPage.verifyUrl("/");

    await settingsPage.goto();
    await settingsPage.navigateToCustomers();
    await settingsPage.verifyUrl("/customers");

    await settingsPage.goto();
    await settingsPage.navigateToInbox();
    await settingsPage.verifyUrl("/inbox");
  });

  test("should display form controls with accessible names", async () => {
    await settingsPage.waitForFormToLoad();

    await expect(settingsPage.nameField).toBeVisible();
    await expect(settingsPage.emailField).toBeVisible();
    await expect(settingsPage.usernameField).toBeVisible();
    await expect(settingsPage.bioField).toBeVisible();
    await expect(settingsPage.saveChangesButton).toBeVisible();
    await expect(settingsPage.chooseAvatarButton).toBeVisible();
  });
});
