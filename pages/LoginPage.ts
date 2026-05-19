import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base/BasePage';

/**
 * CONCEPT: THE PAGE OBJECT MODEL (POM) & CLASS INHERITANCE
 * Why: 
 * If a locator (e.g. `input[name="txtUserName"]`) changes, you shouldn't have to fix it 
 * in dozens of step definition files. 
 * POM isolates page elements and their corresponding business flows in one specific class.
 * 
 * - Class Subclassing ('extends BasePage'): 
 *   LoginPage inherits all the generic wrapped actions (navigate, fillField, clickElement) from BasePage.
 */
export class LoginPage extends BasePage {
  
  // CONCEPT: READONLY LOCATORS
  // We define locators as 'readonly' properties. 
  // This guarantees their selector definitions are immutable and cannot be altered during test runs.
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly logoutLink: Locator;

  /**
   * Under the hood:
   * 1. The constructor receives the active Playwright 'page' instance from the PageManager.
   * 2. 'super(page)' executes the constructor of the parent class (BasePage). This registers 'this.page = page'.
   * 3. We then initialize the locators using 'page.locator()'. These are lazy references; 
   *    Playwright doesn't scan the page for them until they are actually acted upon (clicked/filled).
   */
  constructor(page: Page) {
    super(page);
    
    // Locators for login inputs and buttons
    this.usernameInput = page.locator('input[name="txtUserName"]');
    this.passwordInput = page.locator('input[name="txtPassword"]');
    this.loginBtn = page.locator('input[value="Login"], input[name="Submit"]');
    this.logoutLink = page.locator('a:has-text("Logout")');
  }

  /**
   * Method Name: goToLoginPage
   * Concept: Navigation Wrapper
   * Under the hood: Uses the inherited 'navigate' method. 
   * Waits for 'networkidle' (meaning no active network requests for at least 500ms) to ensure page scripts are stable.
   */
  async goToLoginPage() {
    await this.navigate('');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Method Name: login
   * Concept: Business Action Abstraction
   * Why: Steps don't need to know the individual steps of typing and clicking. They just call 'login()'.
   * Under the hood: Reuses our custom BasePage wrapper methods which include automatic logging and visibility waiting.
   */
  async login(user: string, pass: string) {
    await this.fillField(this.usernameInput, user, 'Username');
    await this.fillField(this.passwordInput, pass, 'Password');
    await this.clickElement(this.loginBtn, 'Login Button');
  }

  /**
   * Method Name: logout
   * Concept: Navigation / State reset
   */
  async logout() {
    await this.clickElement(this.logoutLink, 'Logout Link');
  }
}

