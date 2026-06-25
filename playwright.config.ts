import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import dotenv from 'dotenv';
import path from 'path';

/**
 * CONCEPT: ENVIRONMENT VARIABLES MANAGEMENT (dotenv)
 * Under the hood: The 'dotenv' library reads the '.env' file in the workspace root
 * and maps the key-value pairs to 'process.env'.
 * Why: This allows us to keep secrets (credentials) and dynamic configurations 
 * (like URLs, timeouts) out of git.
 */
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * CONCEPT: PLAYWRIGHT-BDD CONFIGURATION
 * Why: Playwright does not natively run Gherkin (.feature) files. 
 * Under the hood: 'playwright-bdd' acts as a pre-compiler. It scans feature files,
 * maps them to step definition files, and dynamically generates TypeScript test files 
 * in the '.features-gen' directory which Playwright then executes.
 * 
 * - features: Specifies the glob pattern where feature files are located.
 * - steps: Specifies the files containing Given/When/Then definitions and custom fixtures.
 */
const bddTestDir = defineBddConfig({
  features: 'features/*.feature',
  steps: ['steps/*.ts', 'fixtures/baseTest.ts'],
});

/**
 * CONCEPT: PLAYWRIGHT CONFIGURATION OBJECT
 * This object is exported as default to govern Playwright's execution runtime.
 */
export default defineConfig({
  globalSetup: require.resolve('./global-setup'),

  timeout: 60000,

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: 1,

  /**
   * CONCEPT: COMPREHENSIVE REPORTING SYSTEM
   * Playwright supports multiple reporters simultaneously.
   * 1. 'html': The default rich Playwright HTML report (opens via 'npx playwright show-report').
   * 2. 'allure-playwright': Generates raw test metrics to 'allure-results' for advanced dashboard rendering.
   * 3. cucumberReporter('html'): The cucumber-style visual HTML dashboard report.
   * 4. cucumberReporter('json'): Produces standardized Gherkin execution JSON for external consumption.
   */
  reporter: [
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    cucumberReporter('html', { outputFile: 'cucumber-report.html' }),
    cucumberReporter('json', { outputFile: 'reports/cucumber-report.json' })
  ],

  /**
   * CONCEPT: SHARED BROWSER OPTIONS (Shared test state settings)
   */
  use: {
    // Base URL used by 'await page.goto("")' to navigate to relative paths. Falls back to QA URL if not set.
    baseURL: process.env.BASE_URL || 'https://ctcorphyd.com/SureshIT/login.php',

    // Trace viewer capture strategy. Captures details only on the first retry of a failed test.
    trace: 'on-first-retry',

    // Automatically captures screenshots whenever a test scenario fails. Great for quick debugs.
    screenshot: 'only-on-failure',

    // Records a video of the screen, keeping it only when a test scenario fails.
    video: 'retain-on-failure',
  },

  /**
   * CONCEPT: PROJECTS & BROWSER CAPABILITIES
   * Allows executing the same suite across multiple browser profiles/projects.
   */
  projects: [
    {
      name: 'bdd',
      testDir: bddTestDir,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api',
      testDir: path.resolve(__dirname, 'tests/api'),
      testMatch: /.*\.api\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.API_BASE_URL || 'https://ctcorphyd.com/SureshIT',
        extraHTTPHeaders: {
          Accept: 'application/json',
        },
      },
    },
  ],
});

