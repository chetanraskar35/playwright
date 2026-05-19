import { Given, When, Then } from './fixtures';
import { expect } from '@playwright/test';

/**
 * CONCEPT: GHERKIN STEP DEFINITION MAPPING (Given)
 * Why: 
 * Maps the high-level business requirement "Given I login to the application" to code steps.
 * 
 * Under the hood:
 * 1. The step receives `{ pageManager }` as its first parameter (thanks to our custom fixtures).
 * 2. It queries pageManager to retrieve (and lazy-load) the `LoginPage` instance.
 * 3. It triggers 'goToLoginPage()' and performs credentials retrieval (falling back to default string values if .env is missing).
 * 4. It executes the abstracted 'login()' flow.
 */
Given('I login to the application', async ({ pageManager }) => {
  const loginPage = pageManager.getLoginPage();
  await loginPage.goToLoginPage();
  const username = process.env.APP_USERNAME || 'sureshit';
  const password = process.env.APP_PASSWORD || 'sureshit';
  await loginPage.login(username, password);
});

/**
 * CONCEPT: PARAMETER PASSING FROM GHERKIN SCENARIO (When)
 * Why: Allows steps to be highly reusable with different data inputs.
 * Gherkin Syntax: "When I login with username 'admin' and password 'admin123'"
 * 
 * Under the hood:
 * - '{string}' acts as a regex capture group.
 * - The captured values are passed as trailing arguments ('username', 'password') 
 *   to our async callback function.
 */
When('I login with username {string} and password {string}', async ({ pageManager }, username, password) => {
  const loginPage = pageManager.getLoginPage();
  await loginPage.login(username, password);
});

/**
 * CONCEPT: REDIRECTION ASSERTION (Then)
 * Under the hood:
 * - Playwright's built-in 'expect(page).toHaveURL()' is a dynamic assertion. 
 * - It will continuously retry checking the browser URL until it matches the regular expression `/index.php/`, 
 *   accommodating slow redirects without static sleep timers.
 */
Then('I should be redirected to the dashboard', async ({ pageManager, page }) => {
  // Verifies the browser URL redirected to the dashboard page
  await expect(page).toHaveURL(/index.php/);
  
  // Lazy loads the HomePage for any subsequent interactions
  const homePage = pageManager.getHomePage();
});

/**
 * CONCEPT: STEP DEFINITION WITH SINGLE ACTION (Then)
 */
Then('I logout of the application', async ({ pageManager }) => {
  const loginPage = pageManager.getLoginPage();
  await loginPage.logout();
});

