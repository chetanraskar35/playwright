import { test as base } from 'playwright-bdd';
import { TestInfo } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { ApiUtils } from '../utils/ApiUtils';
import { OrangeHrmAuthClient } from '../api/clients/OrangeHrmAuthClient';
import { EmployeeApiClient } from '../api/clients/EmployeeApiClient';

type MyFixtures = {
  pageManager: PageManager;
  testInfo: TestInfo;
  apiUtils: ApiUtils;
  authClient: OrangeHrmAuthClient;
  employeeApi: EmployeeApiClient;
};

/**
 * CONCEPT: PLAYWRIGHT CUSTOM FIXTURES & DEPENDENCY INJECTION
 * Why:
 * Fixtures inject shared objects (PageManager, API clients) into every test and BDD step
 * without manual instantiation in each file.
 *
 * API fixtures:
 * - `apiUtils` wraps Playwright's built-in `request` fixture (APIRequestContext).
 * - `authClient` manages OAuth bearer tokens for OrangeHRM REST API v1.
 * - `employeeApi` exposes typed employee endpoints for hybrid UI + API tests.
 */
export const test = base.extend<MyFixtures>({
  pageManager: async ({ page }, use) => {
    const pm = new PageManager(page);
    await use(pm);
  },

  testInfo: async ({}, use, testInfo) => {
    await use(testInfo);
  },

  apiUtils: async ({ request }, use) => {
    const api = new ApiUtils(request);
    await use(api);
  },

  authClient: async ({ apiUtils }, use) => {
    const authClient = new OrangeHrmAuthClient(apiUtils);
    await use(authClient);
  },

  employeeApi: async ({ apiUtils, authClient }, use) => {
    const employeeApi = new EmployeeApiClient(apiUtils, authClient);
    await use(employeeApi);
  },
});

export { expect } from '@playwright/test';
