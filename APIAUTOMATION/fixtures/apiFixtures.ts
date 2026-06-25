import { test as base } from '@playwright/test';
import { ApiClient } from '../src/core/ApiClient';
import { AuthApiClient } from '../src/clients/AuthApiClient';
import { EmployeeApiClient } from '../src/clients/EmployeeApiClient';
import { ReferenceDataApiClient } from '../src/clients/ReferenceDataApiClient';

type ApiFixtures = {
  apiClient: ApiClient;
  authApi: AuthApiClient;
  employeeApi: EmployeeApiClient;
  referenceDataApi: ReferenceDataApiClient;
};

export const test = base.extend<ApiFixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  authApi: async ({ apiClient }, use) => {
    await use(new AuthApiClient(apiClient));
  },

  employeeApi: async ({ apiClient, authApi }, use) => {
    await use(new EmployeeApiClient(apiClient, authApi));
  },

  referenceDataApi: async ({ apiClient, authApi }, use) => {
    await use(new ReferenceDataApiClient(apiClient, authApi));
  },
});

export { expect } from '@playwright/test';
