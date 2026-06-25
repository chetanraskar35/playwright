import { test, expect } from '../fixtures/apiFixtures';
import { Environment } from '../src/config/Environment';

test.describe('Reference Data API', () => {
  test.beforeEach(() => {
    test.skip(!Environment.hasOAuthCredentials(), 'Set API_CLIENT_ID and API_CLIENT_SECRET in .env');
  });

  test('should fetch job titles', async ({ referenceDataApi }) => {
    const response = await referenceDataApi.getJobTitles();
    expect(response.ok()).toBeTruthy();
  });

  test('should fetch locations', async ({ referenceDataApi }) => {
    const response = await referenceDataApi.getLocations();
    expect(response.ok()).toBeTruthy();
  });

  test('should fetch users', async ({ referenceDataApi }) => {
    const response = await referenceDataApi.getUsers();
    expect(response.ok()).toBeTruthy();
  });
});
