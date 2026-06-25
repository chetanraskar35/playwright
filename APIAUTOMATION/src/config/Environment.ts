import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

export const Environment = {
  name: process.env.ENVIRONMENT || 'QA',
  logLevel: process.env.LOG_LEVEL || 'INFO',
  apiBaseUrl: trimTrailingSlash(process.env.API_BASE_URL || 'https://ctcorphyd.com/SureshIT'),
  clientId: process.env.API_CLIENT_ID || '',
  clientSecret: process.env.API_CLIENT_SECRET || '',
  hasOAuthCredentials(): boolean {
    return Boolean(this.clientId && this.clientSecret);
  },
};

export const ApiEndpoints = {
  oauthToken: '/index.php/oauth/issueToken',
  employee: '/index.php/api/v1/employee',
  user: '/index.php/api/v1/user',
  jobTitle: '/index.php/api/v1/jobTitle',
  location: '/index.php/api/v1/location',
};
