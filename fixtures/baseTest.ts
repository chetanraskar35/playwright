import { test as base } from 'playwright-bdd';
import { TestInfo } from '@playwright/test';
import { PageManager } from '../pages/PageManager';

// CONCEPT: TYPED FIXTURE DECLARATION
// We declare a TypeScript type defining the custom keys that our extended test runner will offer.
type MyFixtures = {
  pageManager: PageManager;
  testInfo: TestInfo;
};

/**
 * CONCEPT: PLAYWRIGHT CUSTOM FIXTURES & DEPENDENCY INJECTION
 * Why: 
 * In standard automation (like Selenium), you manually instantiate Page Objects in every script. 
 * This creates a lot of boilerplate code and risks browser context discrepancies.
 * Playwright uses "Fixtures". Think of a fixture as an environment setup/teardown wrapper.
 * By extending our base test runner, we inject our PageManager class automatically.
 * 
 * Under the hood:
 * 1. 'base.extend<MyFixtures>' creates a custom test runner containing our new tools.
 * 2. When a test/step requests '{ pageManager }', Playwright intercepts the request.
 * 3. It spins up the pageManager fixture, executes its preparation code (instantiates PageManager),
 *    and "yields" it to the test using 'await use(pm)'.
 * 4. The test runs using this yielded instance.
 * 5. After the test scenario finishes, control returns to the fixture to perform cleanup (teardown).
 */
export const test = base.extend<MyFixtures>({
  // Injects PageManager into the test scenario. 
  // It automatically takes Playwright's built-in 'page' object and feeds it into the PageManager constructor.
  pageManager: async ({ page }, use) => {
    // 1. Setup: Instantiate PageManager with the page browser tab context
    const pm = new PageManager(page);
    
    // 2. Yield: Give the instantiated manager to the test scenario
    await use(pm);
    
    // 3. Teardown: Any code written here will execute AFTER the test scenario finishes (e.g., closing connections).
  },
  
  // Exposes Playwright's built-in TestInfo object to Cucumber step files (used for getting scenario titles or skip states)
  testInfo: async ({}, use, testInfo) => {
    await use(testInfo);
  },
});

export { expect } from '@playwright/test';

