export interface AuthTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
  scope: string | null;
}
