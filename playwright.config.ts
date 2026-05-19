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
const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: ['steps/*.ts', 'fixtures/baseTest.ts'],
});

/**
 * CONCEPT: PLAYWRIGHT CONFIGURATION OBJECT
 * This object is exported as default to govern Playwright's execution runtime.
 */
export default defineConfig({
  // Specifies the directory containing the tests to execute (in our case, the BDD generated tests)
  testDir,

  // Global Setup runs once BEFORE any test execution begins. We use it to prepare directories and write environment properties.
  globalSetup: require.resolve('./global-setup'),

  // Max time in milliseconds allowed for a single test scenario to run (60,000ms = 60 seconds)
  timeout: 60000,

  // Whether to run tests in files in parallel. BDD-generated scenarios within a file run in worker instances.
  fullyParallel: true,

  // Prevents committing test.only focused tests to version control on continuous integration environments
  forbidOnly: !!process.env.CI,

  // Dictates test retries. We retry twice on CI if a test fails (to handle potential network flakes), else 0 retries locally.
  retries: process.env.CI ? 2 : 0,

  // The number of simultaneous worker threads running our tests. Set to 1 to run sequentially and prevent frame locator race conditions.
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
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }, // Desktop Chrome layout simulation
    },
  ],
});

