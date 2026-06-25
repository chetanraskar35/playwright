import { test, expect } from '../../fixtures/baseTest';
import { ApiConfig } from '../../api/ApiConfig';

test.describe('OrangeHRM API Authentication', () => {
  test.beforeEach(() => {
    test.skip(
      !ApiConfig.hasOAuthCredentials(),
      'Set API_CLIENT_ID and API_CLIENT_SECRET in .env to run API auth tests'
    );
  });

  test('should obtain a bearer access token via OAuth client credentials', async ({ authClient }) => {
    const token = await authClient.getAccessToken();
    expect(token).toBeTruthy();
    expect(token.length).toBeGreaterThan(10);
  });

  test('should reuse cached token on subsequent requests', async ({ authClient }) => {
    const firstToken = await authClient.getAccessToken();
    const secondToken = await authClient.getAccessToken();
    expect(secondToken).toBe(firstToken);
  });
});
