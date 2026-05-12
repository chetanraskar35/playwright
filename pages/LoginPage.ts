import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base/BasePage';

/**
 * WHY 'extends BasePage'?
 * This means LoginPage "borrows" all the tools from BasePage (like navigate, click, fill).
 */
export class LoginPage extends BasePage {
  // We define locators as 'readonly' so they can't be changed accidentally
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    // 'super(page)' sends the browser page up to the Parent (BasePage)
    super(page);
    // Initialize locators using the shared 'page' instance
    this.usernameInput = page.locator('input[name="txtUserName"]');
    this.passwordInput = page.locator('input[name="txtPassword"]');
    this.loginBtn = page.locator('input[value="Login"], input[name="Submit"]');
    this.logoutLink = page.locator('a:has-text("Logout")');
  }

  async goToLoginPage() {
    await this.navigate('https://ctcorphyd.com/SureshIT/login.php');
    await this.page.waitForLoadState('networkidle'); // Final check for stability
  }

  async login(user: string, pass: string) {
    await this.fillField(this.usernameInput, user, 'Username');
    await this.fillField(this.passwordInput, pass, 'Password');
    await this.clickElement(this.loginBtn, 'Login Button');
  }

  async logout() {
    await this.clickElement(this.logoutLink, 'Logout Link');
  }
}