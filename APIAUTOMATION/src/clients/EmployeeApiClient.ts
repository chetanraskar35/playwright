import { APIResponse } from '@playwright/test';
import { ApiClient } from '../core/ApiClient';
import { ApiEndpoints, Environment } from '../config/Environment';
import { EmployeePayload, EmployeeRecord } from '../models/Employee';
import { AuthApiClient } from './AuthApiClient';

export class EmployeeApiClient {
  constructor(
    private readonly api: ApiClient,
    private readonly auth: AuthApiClient
  ) {}

  private url(suffix = ''): string {
    return `${Environment.apiBaseUrl}${ApiEndpoints.employee}${suffix}`;
  }

  async getAll(): Promise<APIResponse> {
    return this.api.get(this.url(), await this.auth.getAuthHeaders());
  }

  async getById(id: number | string): Promise<APIResponse> {
    return this.api.get(this.url(`/${id}`), await this.auth.getAuthHeaders());
  }

  async create(payload: EmployeePayload): Promise<APIResponse> {
    return this.api.post(this.url(), payload, await this.auth.getAuthHeaders());
  }

  async parseList(response: APIResponse): Promise<EmployeeRecord[]> {
    const body = await response.json();
    if (Array.isArray(body)) return body;
    if (body?.data && Array.isArray(body.data)) return body.data;
    return [];
  }

  async parseOne(response: APIResponse): Promise<EmployeeRecord> {
    return response.json();
  }
}
