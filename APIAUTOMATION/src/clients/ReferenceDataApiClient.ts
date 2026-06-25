import { APIResponse } from '@playwright/test';
import { ApiClient } from '../core/ApiClient';
import { ApiEndpoints, Environment } from '../config/Environment';
import { AuthApiClient } from './AuthApiClient';

export class ReferenceDataApiClient {
  constructor(
    private readonly api: ApiClient,
    private readonly auth: AuthApiClient
  ) {}

  private url(path: string): string {
    return `${Environment.apiBaseUrl}${path}`;
  }

  async getJobTitles(): Promise<APIResponse> {
    return this.api.get(this.url(ApiEndpoints.jobTitle), await this.auth.getAuthHeaders());
  }

  async getLocations(): Promise<APIResponse> {
    return this.api.get(this.url(ApiEndpoints.location), await this.auth.getAuthHeaders());
  }

  async getUsers(): Promise<APIResponse> {
    return this.api.get(this.url(ApiEndpoints.user), await this.auth.getAuthHeaders());
  }
}
