import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base/BasePage';

/**
 * WHY 'extends BasePage'?
 * This allows HomePage to use all the common methods (click, fill, verify) 
 * that are already written in the BasePage.
 */
export class HomePage extends BasePage {
  readonly addEmployeeBtn: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveBtn: Locator;
  readonly backBtn: Locator;
  readonly searchDropdown: Locator;
  readonly profilePictureInput: Locator;
  readonly helpLink: Locator;

  constructor(page: Page) {
    // Passes the page instance to the BasePage constructor
    super(page);
    // Locators inside frames need a frameLocator
    const frame = page.frameLocator('iframe[name="rightMenu"]');
    // Use user-facing locators for robustness
    this.addEmployeeBtn = frame.locator('input[value="Add"]');
    this.firstNameInput = frame.locator('input[name="firstName"], input[name="txtEmpFirstName"]');
    this.lastNameInput = frame.locator('input[name="lastName"], input[name="txtEmpLastName"]');
    this.saveBtn = frame.getByRole('button', { name: /Save/i }).or(frame.locator('input[value="Save"]'));
    this.backBtn = frame.getByRole('button', { name: /Back/i }).or(frame.locator('input[value="Back"]'));
    this.searchDropdown = frame.locator('select[name="searchBy"], select[name="searchOption"], select').first();
    this.profilePictureInput = frame.locator('input[type="file"], input[name="photofile"]');
    this.helpLink = page.locator('a:has-text("Help"), a[title="Help"]');
  }


  /**
   * Method Name: clickAddEmployee
   * Use: Clicks the 'Add' button to navigate to the new employee form.
   */
  async clickAddEmployee() {
    await this.clickElement(this.addEmployeeBtn);
    // Wait specifically for the first form field to appear
    await this.firstNameInput.waitFor({ state: 'visible' });
  }

  /**
   * Method Name: fillEmployeeDetails
   * Use: Fills in the first and last name inputs for a new employee.
   */
  async fillEmployeeDetails(fname: string, lname: string) {
    await this.fillField(this.firstNameInput, fname);
    await this.fillField(this.lastNameInput, lname);
  }

  /**
   * Method Name: saveEmployee
   * Use: Clicks the save button to submit the new employee.
   */
  async saveEmployee() {
    await this.clickElement(this.saveBtn);
  }

  /**
   * Method Name: goBack
   * Use: Clicks the back button to return to the employee list.
   */
  async goBack() {
    await this.clickElement(this.backBtn);
    // Wait for the main page to load after going back
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Method Name: searchEmployeeByOption
   * Use: Selects an option from the search dropdown to filter employees.
   */
  async searchEmployeeByOption(value: string) {
    // Re-verify visibility before selecting to ensure frame is stable
    await this.verifyElementVisible(this.searchDropdown);
    await this.selectDropdownOption(this.searchDropdown, value);
  }

  /**
   * Method Name: uploadEmployeePicture
   * Use: Uploads an image file to the employee profile picture input.
   */
  async uploadEmployeePicture(filePath: string) {
    await this.verifyElementVisible(this.profilePictureInput);
    await this.uploadFile(this.profilePictureInput, filePath);
  }

  /**
   * Method Name: openHelpInNewWindow
   * Use: Clicks the help link to open the help documentation in a new tab.
   */
  async openHelpInNewWindow(): Promise<Page> {
    return await this.waitForNewWindow(async () => {
      await this.clickElement(this.helpLink);
    });
  }
}

