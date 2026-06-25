import { test, expect } from '../fixtures/apiFixtures';
import { Environment } from '../src/config/Environment';

test.describe('Authentication API', () => {
  test.beforeEach(() => {
    test.skip(!Environment.hasOAuthCredentials(), 'Set API_CLIENT_ID and API_CLIENT_SECRET in .env');
  });

  test('should obtain OAuth bearer access token', async ({ authApi }) => {
    const token = await authApi.getAccessToken();
    expect(token).toBeTruthy();
    expect(token.length).toBeGreaterThan(10);
  });

  test('should return cached token on repeated calls', async ({ authApi }) => {
    const first = await authApi.getAccessToken();
    const second = await authApi.getAccessToken();
    expect(second).toBe(first);
  });

  test('should return valid authorization headers', async ({ authApi }) => {
    const headers = await authApi.getAuthHeaders();
    expect(headers.Authorization).toMatch(/^Bearer .+/);
    expect(headers.Accept).toBe('application/json');
  });
});
