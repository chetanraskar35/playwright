import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { HomePage } from './HomePage';

/**
 * WHY THIS CLASS?
 * The PageManager is like a "Receptionist" or "Manager" for all your Page Objects.
 * 
 * CONCEPT: "One Page Access"
 * Instead of creating new page objects manually in every test, you ask the PageManager.
 * It ensures that all Page Objects (Login, Home, etc.) are using the EXACT SAME 'page' instance.
 */
export class PageManager {
  private readonly page: Page;
  private loginPage: LoginPage | undefined;
  private homePage: HomePage | undefined;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Lazy Initialization:
   * We only create the LoginPage when the test actually needs it.
   * If it's already created, we just return the existing one.
   */

  getLoginPage() {
    // Check: If the loginPage hasn't been created yet...
    if (!this.loginPage) {
      // Create it: Initialize it only once and pass the shared 'page' instance
      this.loginPage = new LoginPage(this.page);
    }
    // Return: Give back the existing loginPage to the test
    return this.loginPage;
  }

  getHomePage() {
    // Check: If the homePage doesn't exist...
    if (!this.homePage) {
      // Create it: This is the only place where 'new HomePage' is called
      this.homePage = new HomePage(this.page);
    }
    // Return: Always returns the same instance for consistency
    return this.homePage;
  }
}
