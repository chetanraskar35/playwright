import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/baseTest';

/**
 * CONCEPT: THE GHERKIN-PLAYWRIGHT GLUE (createBdd)
 * Why: 
 * Cucumber step definitions (Given, When, Then) do not naturally know about Playwright's custom fixtures (like `pageManager`).
 * We must establish a bridge so that every single Step Definition function can access our custom `pageManager` fixture.
 * 
 * Under the hood:
 * 1. 'createBdd(test)' accepts our customized Playwright test runner (`test` exported from `fixtures/baseTest`).
 * 2. It returns step-registration functions (Given, When, Then) that are fully type-aware of our custom fixtures.
 * 3. When writing a step definition, passing `{ pageManager }` in the first parameter automatically works 
 *    because `createBdd` injected it!
 */
export const { Given, When, Then } = createBdd(test);

