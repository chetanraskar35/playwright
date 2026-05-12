import { APIRequestContext, expect } from '@playwright/test';
import { Logger } from './Logger';

/**
 * Utility for making API requests.
 * Simplifies common API operations and provides logging.
 */
export class ApiUtils {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(endpoint: string, headers?: { [key: string]: string }) {
    Logger.info(`GET Request to: ${endpoint}`);
    const response = await this.request.get(endpoint, { headers });
    await this.validateResponse(response);
    return response;
  }

  async post(endpoint: string, data: any, headers?: { [key: string]: string }) {
    Logger.info(`POST Request to: ${endpoint}`);
    const response = await this.request.post(endpoint, { data, headers });
    await this.validateResponse(response);
    return response;
  }

  async put(endpoint: string, data: any, headers?: { [key: string]: string }) {
    Logger.info(`PUT Request to: ${endpoint}`);
    const response = await this.request.put(endpoint, { data, headers });
    await this.validateResponse(response);
    return response;
  }

  async delete(endpoint: string, headers?: { [key: string]: string }) {
    Logger.info(`DELETE Request to: ${endpoint}`);
    const response = await this.request.delete(endpoint, { headers });
    await this.validateResponse(response);
    return response;
  }

  private async validateResponse(response: any) {
    if (response.ok()) {
      Logger.info(`Response Status: ${response.status()} OK`);
    } else {
      Logger.error(`Response Status: ${response.status()} ${response.statusText()}`);
    }
  }
}
