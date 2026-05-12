import { test, expect } from '../fixtures/baseTest';
import { allure } from 'allure-playwright';

test.describe('Employee Management', () => {
  test('Add Employee Test using Modular POM', async ({ page, pageManager }) => {
    const loginPage = pageManager.getLoginPage();
    const homePage = pageManager.getHomePage();

    await allure.epic('Employee Management');
    await allure.feature('Add Employee');
    await allure.story('Successful Employee Addition');
    await allure.owner('QA Team');
    await allure.severity('critical');
    await allure.description('This test verifies that a new employee can be added and searched successfully.');

    // Handle any dialogs  /popups
    page.on('dialog', async (dialog) => {
      console.log(`Dialog message: ${dialog.message()}`);
      await dialog.accept();
    });

    await test.step('Navigate and Login', async () => {
      await loginPage.goToLoginPage();
      await loginPage.login('sureshit', 'sureshit');
      await homePage.verifyElementVisible(homePage.addEmployeeBtn, 15000);
    });

    await test.step('Add Employee', async () => {
      await homePage.clickAddEmployee();
      await homePage.fillEmployeeDetails('chetan', 'Raskar');
      // Example usage of File Upload:
      // await homePage.uploadEmployeePicture('data/dummy_profile.png');
      await homePage.saveEmployee();
      await homePage.verifyElementVisible(homePage.backBtn);
    });

    await test.step('Search Employee', async () => {
      await homePage.goBack();
      await homePage.verifyElementVisible(homePage.addEmployeeBtn);
      // Example usage of Dropdown handling:
      await homePage.searchEmployeeByOption('1');
    });

    await test.step('Help Window Handle Example', async () => {
      // Example usage of Window Handling:
      //const newHelpTab = await homePage.openHelpInNewWindow();
       //await expect(newHelpTab).toHaveTitle(/Help/);
      //await newHelpTab.close();
    });
  });
});
