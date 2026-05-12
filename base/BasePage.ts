import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';

/**
 * WHY THIS CLASS?
 * The BasePage is the "Parent" class for all Page Objects.
 * It contains common methods (like click, fill, screenshot) that every page needs.
 * This prevents code duplication and makes maintenance much easier.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page; // Sharing the same browser page across all Page Objects
  }

  /**
   * Method Name: navigate
   * Use: Navigates to a specific URL and waits for load state.
   */
  async navigate(url: string = '/') {
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'load' });
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Method Name: clickElement
   * Use: Clicks on a specified locator.
   */
  async clickElement(locator: Locator, name?: string) {
    Logger.info(`Clicking on: ${name || 'element'}`);
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.click();
  }

  /**
   * Method Name: fillField
   * Use: Fills a text input field with the provided string.
   */
  async fillField(locator: Locator, text: string, name?: string) {
    Logger.info(`Filling ${name || 'field'} with: ${text}`);
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.fill(text);
  }

  /**
   * Method Name: getElementText
   * Use: Waits for an element to be visible and retrieves its text content.
   */
  async getElementText(locator: Locator, name?: string): Promise<string> {
    Logger.info(`Getting text from: ${name || 'element'}`);
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) || '';
  }

  /**
   * Method Name: verifyElementVisible
   * Use: Asserts that a specified locator is visible within a given timeout.
   */
  async verifyElementVisible(locator: Locator, timeout = 5000, name?: string) {
    Logger.info(`Verifying visibility of: ${name || 'element'}`);
    await expect(locator).toBeVisible({ timeout });
  }

  /**
   * Method Name: waitForElement
   * Use: Waits for an element to reach a specific state.
   */
  async waitForElement(locator: Locator, state: 'visible' | 'hidden' | 'attached' | 'detached' = 'visible', timeout = 10000) {
    Logger.info(`Waiting for element to be ${state}`);
    await locator.waitFor({ state, timeout });
  }

  /**
   * Method Name: isElementVisible
   * Use: Checks if an element is visible without throwing an error.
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
   * Use: Selects an option from a dropdown by value, label, or index.
   */
  async selectDropdownOption(locator: Locator, value: string | { value?: string, label?: string, index?: number }, name?: string) {
    Logger.info(`Selecting option from ${name || 'dropdown'}: ${JSON.stringify(value)}`);
    await locator.selectOption(value);
  }

  /**
   * Method Name: uploadFile
   * Use: Sets input files for a file upload input element.
   */
  async uploadFile(locator: Locator, filePath: string | string[], name?: string) {
    Logger.info(`Uploading file to ${name || 'element'}: ${filePath}`);
    await locator.setInputFiles(filePath);
  }

  /**
   * Method Name: waitForNewWindow
   * Use: Triggers an action that opens a new tab/window, waits for it, and returns the new Page object.
   */
  async waitForNewWindow(triggerAction: () => Promise<void>): Promise<Page> {
    Logger.info('Waiting for new window/tab to open...');
    const pagePromise = this.page.context().waitForEvent('page');
    await triggerAction();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    Logger.info('New window/tab opened successfully.');
    return newPage;
  }

  /**
   * Method Name: takeFullPageScreenshot
   * Use: Captures a screenshot of the entire scrollable page.
   */
  async takeFullPageScreenshot(path: string) {
    Logger.info(`Taking full page screenshot: ${path}`);
    await this.page.screenshot({ path, fullPage: true });
  }

  /**
   * Method Name: takeElementScreenshot
   * Use: Captures a screenshot of a specific UI element.
   */
  async takeElementScreenshot(locator: Locator, path: string, name?: string) {
    Logger.info(`Taking screenshot of ${name || 'element'}: ${path}`);
    await locator.screenshot({ path });
  }

  /**
   * Method Name: takeAreaScreenshot
   * Use: Captures a screenshot of a specific rectangular area of the page.
   */
  async takeAreaScreenshot(path: string, clip: { x: number, y: number, width: number, height: number }) {
    Logger.info(`Taking area screenshot at ${JSON.stringify(clip)}: ${path}`);
    await this.page.screenshot({ path, clip });
  }
}
