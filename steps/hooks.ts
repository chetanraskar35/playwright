import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/baseTest';
import { Logger } from '../utils/Logger';

/**
 * CONCEPT: SCENARIO LIFECYCLE HOOKS (Before / After)
 * Why: 
 * Before and After hooks run setup and cleanup code for *every single scenario* automatically.
 * Instead of duplicating setup or teardown logic inside step definition files, 
 * BDD Hooks handle them centrally.
 * 
 * Under the hood:
 * - 'Before': Runs before the first step of a Gherkin scenario is executed.
 * - 'After': Runs after the last step of a Gherkin scenario is executed, regardless of whether the scenario passed or failed.
 * 
 * We use `createBdd(test)` hooks so that the hooks can access the exact same fixtures 
 * (`page`, `testInfo`, etc.) that are available to our steps.
 */
const { Before, After } = createBdd(test);

/**
 * Hook: Before Scenario
 * Under the hood: 
 * - Extracts testInfo metadata (like the scenario title) and logs it.
 * - Excellent place to clear cookies, inject auth states, or reset variables.
 */
Before(async ({ page, testInfo }) => {
  Logger.info(`Starting Scenario: ${testInfo.title}`);
});

/**
 * Hook: After Scenario
 * Under the hood:
 * - Logs execution status (passed, failed, skipped, timedOut).
 * - Compares 'testInfo.status' with 'expectedStatus' to identify failures.
 * - Excellent place to take conditional screenshots, teardown DB test data, 
 *   or submit statuses to test management suites.
 */
After(async ({ page, testInfo }) => {
  Logger.info(`Finished Scenario: ${testInfo.title} with status: ${testInfo.status}`);
  
  // Under the hood: If the final status does not match the expected status (usually 'passed'), it represents a scenario failure.
  if (testInfo.status !== testInfo.expectedStatus) {
    Logger.error(`Scenario FAILED: ${testInfo.title}`);
  }
});

