import { APIResponse } from '@playwright/test';
import { ApiConfig } from '../ApiConfig';
import { EmployeePayload, EmployeeRecord } from '../models/Employee';
import { ApiUtils } from '../../utils/ApiUtils';
import { OrangeHrmAuthClient } from './OrangeHrmAuthClient';

export class EmployeeApiClient {
  constructor(
    private readonly api: ApiUtils,
    private readonly authClient: OrangeHrmAuthClient
  ) {}

  private employeeUrl(suffix = ''): string {
    return `${ApiConfig.baseUrl}${ApiConfig.employeePath}${suffix}`;
  }

  async getAll(): Promise<APIResponse> {
    const headers = await this.authClient.getAuthHeaders();
    return this.api.get(this.employeeUrl(), headers);
  }

  async getById(employeeId: number | string): Promise<APIResponse> {
    const headers = await this.authClient.getAuthHeaders();
    return this.api.get(this.employeeUrl(`/${employeeId}`), headers);
  }

  async create(payload: EmployeePayload): Promise<APIResponse> {
    const headers = await this.authClient.getAuthHeaders();
    return this.api.post(this.employeeUrl(), payload, headers);
  }

  async parseEmployeeList(response: APIResponse): Promise<EmployeeRecord[]> {
    const body = await response.json();
    if (Array.isArray(body)) {
      return body;
    }
    if (body && Array.isArray(body.data)) {
      return body.data;
    }
    return [];
  }

  async parseEmployee(response: APIResponse): Promise<EmployeeRecord> {
    return response.json();
  }
}
