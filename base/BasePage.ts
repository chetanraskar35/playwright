import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';

/**
 * CONCEPT: THE BASE PAGE WRAPPER PATTERN (POM Core)
 * Why: 
 * Direct Playwright commands (e.g. page.click()) work, but don't include custom logging,
 * automatic retry capabilities, unified timeouts, or reporting integration out-of-the-box.
 * By wrapping standard Playwright methods inside a parent "BasePage", we:
 * 1. Maintain a single source of truth for UI actions.
 * 2. Integrate automatic console logging using our custom 'Logger'.
 * 3. Incorporate explicit waits (`locator.waitFor`) before taking actions, ensuring test stability.
 * 4. Keep our child Page Objects exceptionally clean and uncluttered.
 */
export class BasePage {
  // Every page object requires a reference to the active browser page to communicate with the browser
  readonly page: Page;

  /**
   * Under the hood: The constructor takes an active Playwright 'Page' object.
   * This is injected by the test runner (or fixtures) and shared across page objects
   * so they all interact with the same browser tab.
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Method Name: navigate
   * Concept: Page Navigation & Load States
   * Under the hood: 
   * 1. Calls page.goto() which resolves when the initial HTML response has been loaded.
   * 2. Waits for 'load' (all resources like images and scripts are downloaded).
   * 3. Waits for 'domcontentloaded' (HTML parsing is fully finished).
   */
  async navigate(url: string = '') {
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'load' });
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Method Name: clickElement
   * Concept: Implicit / Explicit Locator Synchronization
   * Why: Test flakiness happens when a script clicks an element before it is fully loaded or active.
   * Under the hood: 
   * 1. locator.waitFor({ state: 'visible' }) ensures the element is rendered and occupies space in the DOM.
   * 2. locator.click() automatically performs "Actionability Checks" (scrolls it into view, ensures it's visible, enabled, and not covered).
   */
  async clickElement(locator: Locator, name?: string) {
    Logger.info(`Clicking on: ${name || 'element'}`);
    // Wait up to 10 seconds for the element to appear in the DOM and be visible
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    // Execute click
    await locator.click();
  }

  /**
   * Method Name: fillField
   * Concept: Input field interaction
   * Under the hood:
   * 1. Waits for input element visibility.
   * 2. locator.fill() automatically focuses the input, clears it entirely, and types the new text.
   */
  async fillField(locator: Locator, text: string, name?: string) {
    Logger.info(`Filling ${name || 'field'} with: ${text}`);
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.fill(text);
  }

  /**
   * Method Name: getElementText
   * Concept: Text Extraction
   * Under the hood:
   * 1. Waits for the target element to become visible.
   * 2. Retrieves its visible text content using 'textContent()'. If empty, returns empty string.
   */
  async getElementText(locator: Locator, name?: string): Promise<string> {
    Logger.info(`Getting text from: ${name || 'element'}`);
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) || '';
  }

  /**
   * Method Name: verifyElementVisible
   * Concept: Hard Assertions
   * Why: Hard assertions will throw an error immediately, halting the test scenario if the criteria isn't met.
   * Under the hood: 
   * 1. Uses Playwright's web-first assertion: 'expect(locator).toBeVisible()'.
   * 2. This assertion has automatic retry logic built-in. It will repeatedly check visibility
   *    until the timeout is reached before finally raising an exception.
   */
  async verifyElementVisible(locator: Locator, timeout = 5000, name?: string) {
    Logger.info(`Verifying visibility of: ${name || 'element'}`);
    await expect(locator).toBeVisible({ timeout });
  }

  /**
   * Method Name: waitForElement
   * Concept: Custom State Synchronization
   * Why: Sometimes we need to wait for an overlay to disappear ('hidden'), or a slow element to mount in DOM ('attached').
   * Options:
   * - 'visible': Element is present in DOM and visible.
   * - 'hidden': Element is either not in DOM, or is in DOM but styled as display:none / opacity:0.
   * - 'attached': Element is present in DOM, even if invisible.
   * - 'detached': Element has been completely removed from DOM.
   */
  async waitForElement(locator: Locator, state: 'visible' | 'hidden' | 'attached' | 'detached' = 'visible', timeout = 10000) {
    Logger.info(`Waiting for element to be ${state}`);
    await locator.waitFor({ state, timeout });
  }

  /**
   * Method Name: isElementVisible
   * Concept: Soft Checks (Non-blocking query)
   * Why: In conditional logic, you want to check if an element is there WITHOUT crashing the test if it isn't.
   * Under the hood: Wraps the wait query in a try-catch block. Returns true if element is visible within timeout,
   * otherwise catches the timeout exception and safely returns false.
   */
  async isElementVisible(locator: Locator, timeout = 5000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Method Name: selectDropdownOption
   * Concept: Select Box Interactivity
   * Under the hood: Targets a standard HTML `<select>` tag and selects the matching `<option>` 
   * by its literal value (e.g. "1"), visible label text (e.g. "Employee Id"), or index (e.g. 0).
   */
  async selectDropdownOption(locator: Locator, value: string | { value?: string, label?: string, index?: number }, name?: string) {
    Logger.info(`Selecting option from ${name || 'dropdown'}: ${JSON.stringify(value)}`);
    await locator.selectOption(value);
  }

  /**
   * Method Name: uploadFile
   * Concept: Upload inputs interaction
   * Under the hood:
   * Targets a file input (`<input type="file">`) and sets its file payload programmatically.
   * Playwright intercepts the browser dialog and attaches the local physical files to the input element directly.
   */
  async uploadFile(locator: Locator, filePath: string | string[], name?: string) {
    Logger.info(`Uploading file to ${name || 'element'}: ${filePath}`);
    await locator.setInputFiles(filePath);
  }

  /**
   * Method Name: waitForNewWindow
   * Concept: Browser Context & Window / Tab Events
   * Why: When clicking links like "Help" or "Terms", the site often opens them in a new browser tab (`target="_blank"`).
   * Playwright isolates tabs but keeps them in the same "Browser Context".
   * 
   * Under the hood: 
   * 1. We register an asynchronous event listener ('page') on the browser context. This listener waits for a new window event.
   * 2. We execute the triggerAction (like clicking a help link).
   * 3. Once the event is caught, we wait for the newly opened tab to finish loading.
   * 4. Returns the reference to the new Page object so the test can control the new tab.
   */
  async waitForNewWindow(triggerAction: () => Promise<void>): Promise<Page> {
    Logger.info('Waiting for new window/tab to open...');
    // Create the Promise listener on the context
    const pagePromise = this.page.context().waitForEvent('page');
    // Execute the user's action (e.g. click link)
    await triggerAction();
    // Resolve the promise to get the new page reference
    const newPage = await pagePromise;
    // Wait for the new page DOM to load completely
    await newPage.waitForLoadState();
    Logger.info('New window/tab opened successfully.');
    return newPage;
  }

  /**
   * Method Name: takeFullPageScreenshot
   * Concept: Full Scroll Screenshot Capture
   * Under the hood: Temporarily resizes the viewport to fit the entire scrollable height of the webpage,
   * captures the render, and restores the original viewport dimensions.
   */
  async takeFullPageScreenshot(path: string) {
    Logger.info(`Taking full page screenshot: ${path}`);
    await this.page.screenshot({ path, fullPage: true });
  }

  /**
   * Method Name: takeElementScreenshot
   * Concept: Target Element Cropping
   * Under the hood: Computes the precise bounding box coordinates (X, Y, width, height) 
   * of the specific locator, scrolls it into view, and captures only that designated region.
   */
  async takeElementScreenshot(locator: Locator, path: string, name?: string) {
    Logger.info(`Taking screenshot of ${name || 'element'}: ${path}`);
    await locator.screenshot({ path });
  }

  /**
   * Method Name: takeAreaScreenshot
   * Concept: Coordinate clipping screenshot
   * Under the hood: Captures the viewport but crops the output image to the exact X/Y coordinate bounding box clipping path.
   */
  async takeAreaScreenshot(path: string, clip: { x: number, y: number, width: number, height: number }) {
    Logger.info(`Taking area screenshot at ${JSON.stringify(clip)}: ${path}`);
    await this.page.screenshot({ path, clip });
  }
}

