import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { HomePage } from './HomePage';

/**
 * CONCEPT: THE PAGE MANAGER DESIGN PATTERN
 * Why: 
 * As a framework grows, you might end up with dozens of Page Objects (LoginPage, HomePage, DashboardPage, etc.). 
 * If step definition files manually call `new LoginPage(page)` or `new HomePage(page)` in every step, it leads to:
 * 1. Severe code duplication.
 * 2. Unintended creation of redundant browser contexts or instances.
 * 3. High memory usage from repeatedly instantiating heavy classes.
 * 
 * The PageManager acts as a centralized "Orchestrator" or "Access Point" for all Page Objects.
 * 
 * Under the hood:
 * - It stores private instances of our pages (`loginPage`, `homePage`).
 * - It exposes public methods (`getLoginPage()`, `getHomePage()`) to retrieve them.
 * - It ensures all Page Objects share the EXACT same browser `page` instance, making sure multi-page flows work seamlessly.
 */
export class PageManager {
  private readonly page: Page;
  
  // Under the hood: These are private properties. We set them to 'undefined' initially.
  // They serve as placeholders to cache the Page Objects once instantiated.
  private loginPage: LoginPage | undefined;
  private homePage: HomePage | undefined;

  // The constructor accepts the single shared Playwright browser tab ('page') context
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Concept: Lazy Initialization & Memoization (Caching)
   * Why: 
   * If a test only tests Login, it doesn't need to load the HomePage. 
   * Instantiating every Page Object upfront on every test run is extremely wasteful.
   * 
   * Under the hood:
   * 1. Check if 'this.loginPage' is already instantiated.
   * 2. If it is NOT (undefined), instantiate it using 'new LoginPage(this.page)'.
   *    We pass 'this.page' so the LoginPage binds to our active browser tab.
   * 3. If it IS already instantiated, we bypass creation and instantly return the cached instance.
   */
  getLoginPage() {
    if (!this.loginPage) {
      this.loginPage = new LoginPage(this.page);
    }
    return this.loginPage;
  }

  /**
   * Under the hood: Same lazy initialization check. 
   * Ensures HomePage is created on-demand and cached for the remainder of the scenario run.
   */
  getHomePage() {
    if (!this.homePage) {
      this.homePage = new HomePage(this.page);
    }
    return this.homePage;
  }
}

