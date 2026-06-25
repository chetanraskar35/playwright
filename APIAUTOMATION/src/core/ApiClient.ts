import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger } from '../utils/Logger';

export interface ApiRequestOptions {
  expectSuccess?: boolean;
}

/**
 * Core HTTP client wrapping Playwright APIRequestContext.
 * All domain-specific API clients build on top of this class.
 */
export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(url: string, headers?: Record<string, string>, options?: ApiRequestOptions): Promise<APIResponse> {
    Logger.info(`GET ${url}`);
    const response = await this.request.get(url, { headers });
    this.assertResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  async post(
    url: string,
    data: unknown,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<APIResponse> {
    Logger.info(`POST ${url}`);
    const response = await this.request.post(url, { data, headers });
    this.assertResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  async postJson<T>(
    url: string,
    data: unknown,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<T> {
    const response = await this.post(
      url,
      data,
      {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...headers,
      },
      options
    );
    return response.json();
  }

  async put(
    url: string,
    data: unknown,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<APIResponse> {
    Logger.info(`PUT ${url}`);
    const response = await this.request.put(url, { data, headers });
    this.assertResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  async delete(url: string, headers?: Record<string, string>, options?: ApiRequestOptions): Promise<APIResponse> {
    Logger.info(`DELETE ${url}`);
    const response = await this.request.delete(url, { headers });
    this.assertResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  private assertResponse(response: APIResponse, expectSuccess: boolean): void {
    if (response.ok()) {
      Logger.info(`Response ${response.status()} OK`);
      return;
    }

    Logger.error(`Response ${response.status()} ${response.statusText()}`);
    if (expectSuccess) {
      throw new Error(`API request failed: ${response.status()} ${response.statusText()}`);
    }
  }
}
