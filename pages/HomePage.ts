import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base/BasePage';

/**
 * CONCEPT: COMPLEX DOM HANDLING (iFrames & Resilient Locators)
 * Why: 
 * Modern web applications often embed pages inside other pages using `<iframe>` (inline frame) elements.
 * A standard Playwright locator (e.g. `page.locator('input')`) CANNOT search inside an iframe directly 
 * due to browser security boundaries and separate document models.
 * 
 * Under the hood:
 * - We declare `page.frameLocator('iframe[name="rightMenu"]')` to create a frame handle context.
 * - All locators scoped within this frame (like `addEmployeeBtn`) are chained from this frame locator.
 * - Playwright will automatically resolve the iframe first, then look for the element inside it.
 */
export class HomePage extends BasePage {
  // Readonly element selectors
  readonly addEmployeeBtn: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveBtn: Locator;
  readonly backBtn: Locator;
  readonly searchDropdown: Locator;
  readonly profilePictureInput: Locator;
  readonly helpLink: Locator;

  constructor(page: Page) {
    super(page);
    
    // CONCEPT: IFRAME RESOLUTION
    // Under the hood: Creates an locator reference scoped entirely inside the designated iframe.
    const frame = page.frameLocator('iframe[name="rightMenu"]');
    
    // Scoped locators inside the iframe
    this.addEmployeeBtn = frame.locator('input[value="Add"]');
    
    // CONCEPT: RESILIENT MULTIPLE SELECTORS
    // Under the hood: We use comma-separated strings to declare alternative locators. 
    // If 'input[name="firstName"]' fails due to UI changes, it falls back to 'input[name="txtEmpFirstName"]'.
    this.firstNameInput = frame.locator('input[name="firstName"], input[name="txtEmpFirstName"]');
    this.lastNameInput = frame.locator('input[name="lastName"], input[name="txtEmpLastName"]');
    
    // CONCEPT: ACCESSIBILITY-BASED SELECTORS & OR LOGIC
    // Why: Querying by accessibility roles (like 'button') and visible names (like /Save/i) is far more stable 
    // and closely simulates how a real human user reads the UI.
    // Under the hood: '.or()' provides a secondary fallback locator in case the semantic role query fails.
    this.saveBtn = frame.getByRole('button', { name: /Save/i }).or(frame.locator('input[value="Save"]'));
    this.backBtn = frame.getByRole('button', { name: /Back/i }).or(frame.locator('input[value="Back"]'));
    
    // Scoped dropdown and input locators
    this.searchDropdown = frame.locator('select[name="searchBy"], select[name="searchOption"], select').first();
    this.profilePictureInput = frame.locator('input[type="file"], input[name="photofile"]');
    
    // This locator is on the main page DOM, NOT inside the iframe, so we query 'page' directly.
    this.helpLink = page.locator('a:has-text("Help"), a[title="Help"]');
  }

  /**
   * Method Name: clickAddEmployee
   * Concept: Sequential Synchronization
   * Under the hood:
   * 1. Clicks the "Add" button inside the frame.
   * 2. Forcefully waits for the first text box ('firstNameInput') to appear on-screen before exiting.
   *    This ensures the next step definition doesn't try to type into an input that hasn't fully rendered.
   */
  async clickAddEmployee() {
    await this.clickElement(this.addEmployeeBtn);
    await this.firstNameInput.waitFor({ state: 'visible' });
  }

  /**
   * Method Name: fillEmployeeDetails
   * Concept: Data entry flow
   */
  async fillEmployeeDetails(fname: string, lname: string) {
    await this.fillField(this.firstNameInput, fname);
    await this.fillField(this.lastNameInput, lname);
  }

  /**
   * Method Name: saveEmployee
   * Concept: Form submission
   */
  async saveEmployee() {
    await this.clickElement(this.saveBtn);
  }

  /**
   * Method Name: goBack
   * Concept: DOM Navigation and Load States
   */
  async goBack() {
    await this.clickElement(this.backBtn);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Method Name: searchEmployeeByOption
   * Concept: Dropdown Interaction
   * Under the hood: First verifies the dropdown is fully loaded, then calls selectDropdownOption wrapper.
   */
  async searchEmployeeByOption(value: string) {
    await this.verifyElementVisible(this.searchDropdown);
    await this.selectDropdownOption(this.searchDropdown, value);
  }

  /**
   * Method Name: uploadEmployeePicture
   * Concept: File Upload Interaction
   */
  async uploadEmployeePicture(filePath: string) {
    await this.verifyElementVisible(this.profilePictureInput);
    await this.uploadFile(this.profilePictureInput, filePath);
  }

  /**
   * Method Name: openHelpInNewWindow
   * Concept: Window Event Handling & Tab Isolation
   * Under the hood: Reuses our custom BasePage 'waitForNewWindow' wrapper. 
   * It starts listening, clicks the 'helpLink', intercepts the new page context, and returns it.
   */
  async openHelpInNewWindow(): Promise<Page> {
    return await this.waitForNewWindow(async () => {
      await this.clickElement(this.helpLink);
    });
  }
}


