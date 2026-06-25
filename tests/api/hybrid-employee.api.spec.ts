import { test, expect } from '../../fixtures/baseTest';
import { ApiConfig } from '../../api/ApiConfig';

test.describe('Hybrid UI + API Employee Flow', () => {
  test.beforeEach(() => {
    test.skip(
      !ApiConfig.hasOAuthCredentials(),
      'Set API_CLIENT_ID and API_CLIENT_SECRET in .env to run hybrid API tests'
    );
  });

  test('should seed employee via API and verify in UI search', async ({ pageManager, employeeApi, page }) => {
    const firstName = 'Hybrid';
    const lastName = `Test${Date.now()}`;

    const apiResponse = await employeeApi.create({
      firstName,
      lastName,
      employeeId: `H${Date.now()}`,
    });
    expect(apiResponse.ok()).toBeTruthy();

    const loginPage = pageManager.getLoginPage();
    const homePage = pageManager.getHomePage();

    await loginPage.goToLoginPage();
    await loginPage.login(
      process.env.USERNAME || process.env.APP_USERNAME || 'sureshit',
      process.env.PASSWORD || process.env.APP_PASSWORD || 'sureshit'
    );
    await homePage.verifyElementVisible(homePage.addEmployeeBtn, 15000);
    await homePage.searchEmployeeByOption('1');
    await expect(page.frameLocator('iframe[name="rightMenu"]').locator('body')).toContainText(firstName);
  });
});
