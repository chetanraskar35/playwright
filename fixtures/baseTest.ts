import { test as base } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import * as path from 'path';

type MyFixtures = {
  pageManager: PageManager;
};

/**
 * WHY THIS FILE?
 * We extend Playwright's default test to include our custom "pageManager".
 * 
 * HOW IT HELPS:
 * In your test files, you don't need to import LoginPage or HomePage.
 * You just use { pageManager } and get access to everything immediately!
 */
export const test = base.extend<MyFixtures>({
  pageManager: async ({ page }, use) => {
    // 1. Create the PageManager
    const pm = new PageManager(page);
    // 2. Give it to the test
    await use(pm);
    // 3. Cleanup happens here after the test finishes
  },
});

/**
 * GLOBAL FAILURE HANDLER
 * This hook runs after every test. If a test fails, we can add custom logic
 * like additional logging or specific screenshot handling.
 * 
 * Note: Playwright already handles 'screenshot: only-on-failure' in playwright.config.ts,
 * but this hook gives us more control if we need to do something extra.
 */
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    console.log(`❌ Test Failed: ${testInfo.title}`);
    const screenshotPath = path.join(testInfo.outputDir, `failure-${testInfo.title.replace(/\s+/g, '_')}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`📸 Screenshot captured at: ${screenshotPath}`);
  }
});

export { expect } from '@playwright/test';
