import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger } from './Logger';

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  expectSuccess?: boolean;
}

/**
 * CONCEPT: API TESTING AND REST CLIENT WRAPPING
 * Why:
 * Modern E2E tests often combine UI automation with API calls to:
 * 1. Seed test data quickly (e.g. POST an employee) rather than manually filling forms.
 * 2. Assert behind-the-scenes database changes.
 * 3. Clean up (DELETE) created entities post-execution.
 *
 * Under the hood:
 * - Playwright provides an `APIRequestContext` which acts as an isolated, fast HTTP client.
 * - This utility wraps standard REST verbs (GET, POST, PUT, DELETE) with unified console logging
 *   and response status assertions.
 */
export class ApiUtils {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(endpoint: string, headers?: Record<string, string>, options?: ApiRequestOptions): Promise<APIResponse> {
    Logger.info(`GET Request to: ${endpoint}`);
    const response = await this.request.get(endpoint, { headers });
    this.validateResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  async post(
    endpoint: string,
    data: unknown,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<APIResponse> {
    Logger.info(`POST Request to: ${endpoint}`);
    const response = await this.request.post(endpoint, { data, headers });
    this.validateResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  async postJson<T>(
    endpoint: string,
    data: unknown,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<T> {
    const response = await this.post(
      endpoint,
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
    endpoint: string,
    data: unknown,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<APIResponse> {
    Logger.info(`PUT Request to: ${endpoint}`);
    const response = await this.request.put(endpoint, { data, headers });
    this.validateResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  async delete(
    endpoint: string,
    headers?: Record<string, string>,
    options?: ApiRequestOptions
  ): Promise<APIResponse> {
    Logger.info(`DELETE Request to: ${endpoint}`);
    const response = await this.request.delete(endpoint, { headers });
    this.validateResponse(response, options?.expectSuccess ?? true);
    return response;
  }

  private validateResponse(response: APIResponse, expectSuccess: boolean): void {
    if (response.ok()) {
      Logger.info(`Response Status: ${response.status()} OK`);
      return;
    }

    Logger.error(`Response Status: ${response.status()} ${response.statusText()}`);
    if (expectSuccess) {
      throw new Error(`API request failed with status ${response.status()} ${response.statusText()}`);
    }
  }
}
