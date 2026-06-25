import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

function resolveApiBaseUrl(): string {
  if (process.env.API_BASE_URL) {
    return trimTrailingSlash(process.env.API_BASE_URL);
  }

  const baseUrl = process.env.BASE_URL || 'https://ctcorphyd.com/SureshIT/login.php';
  return trimTrailingSlash(baseUrl.replace(/\/login\.php$/i, ''));
}

export const ApiConfig = {
  baseUrl: resolveApiBaseUrl(),
  oauthTokenPath: '/index.php/oauth/issueToken',
  employeePath: '/index.php/api/v1/employee',
  clientId: process.env.API_CLIENT_ID || '',
  clientSecret: process.env.API_CLIENT_SECRET || '',
  hasOAuthCredentials(): boolean {
    return Boolean(this.clientId && this.clientSecret);
  },
};
