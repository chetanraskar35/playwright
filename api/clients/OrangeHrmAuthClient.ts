import { ApiConfig } from '../ApiConfig';
import { AuthTokenResponse } from '../models/AuthToken';
import { ApiUtils } from '../../utils/ApiUtils';
import { Logger } from '../../utils/Logger';

export class OrangeHrmAuthClient {
  private cachedToken: string | null = null;
  private tokenExpiresAt = 0;

  constructor(private readonly api: ApiUtils) {}

  async getAccessToken(forceRefresh = false): Promise<string> {
    if (!ApiConfig.hasOAuthCredentials()) {
      throw new Error(
        'API_CLIENT_ID and API_CLIENT_SECRET must be set in .env. ' +
          'Register a client in OrangeHRM: Admin > Configuration > Register OAuth Client.'
      );
    }

    const now = Date.now();
    if (!forceRefresh && this.cachedToken && now < this.tokenExpiresAt) {
      return this.cachedToken;
    }

    const tokenUrl = `${ApiConfig.baseUrl}${ApiConfig.oauthTokenPath}`;
    Logger.info('Requesting OAuth access token');

    const response = await this.api.postJson<AuthTokenResponse>(tokenUrl, {
      grant_type: 'client_credentials',
      client_id: ApiConfig.clientId,
      client_secret: ApiConfig.clientSecret,
    });

    this.cachedToken = response.access_token;
    const bufferSeconds = 60;
    this.tokenExpiresAt = now + (response.expires_in - bufferSeconds) * 1000;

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
