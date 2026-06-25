import { ApiClient } from '../core/ApiClient';
import { ApiEndpoints, Environment } from '../config/Environment';
import { AuthTokenResponse } from '../models/AuthToken';
import { Logger } from '../utils/Logger';

export class AuthApiClient {
  private cachedToken: string | null = null;
  private tokenExpiresAt = 0;

  constructor(private readonly api: ApiClient) {}

  async getAccessToken(forceRefresh = false): Promise<string> {
    if (!Environment.hasOAuthCredentials()) {
      throw new Error(
        'API_CLIENT_ID and API_CLIENT_SECRET must be set in .env. ' +
          'Register OAuth client: Admin > Configuration > Register OAuth Client.'
      );
    }

    const now = Date.now();
    if (!forceRefresh && this.cachedToken && now < this.tokenExpiresAt) {
      return this.cachedToken;
    }

    const tokenUrl = `${Environment.apiBaseUrl}${ApiEndpoints.oauthToken}`;
    Logger.info('Requesting OAuth access token');

    const response = await this.api.postJson<AuthTokenResponse>(tokenUrl, {
      grant_type: 'client_credentials',
      client_id: Environment.clientId,
      client_secret: Environment.clientSecret,
    });

    this.cachedToken = response.access_token;
    this.tokenExpiresAt = now + (response.expires_in - 60) * 1000;
    return this.cachedToken;
  }

  async getAuthHeaders(): Promise<Record<string, string>> {
    const token = await this.getAccessToken();
    return {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };
  }

  clearTokenCache(): void {
    this.cachedToken = null;
    this.tokenExpiresAt = 0;
  }
}
