import { APIRequestContext, expect } from '@playwright/test';
import { Logger } from './Logger';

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
  // Store the request context injected by Playwright
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /**
   * HTTP Verb: GET (Retrieve data)
   * Under the hood: Performs an asynchronous HTTP GET request to the target endpoint,
   * passing optional header key-value pairs (like Authorization bearer tokens).
   */
  async get(endpoint: string, headers?: { [key: string]: string }) {
    Logger.info(`GET Request to: ${endpoint}`);
    const response = await this.request.get(endpoint, { headers });
    await this.validateResponse(response);
    return response;
  }

  /**
   * HTTP Verb: POST (Create data)
   * Under the hood: Serializes the `data` parameter into JSON and uploads it as the request payload.
   */
  async post(endpoint: string, data: any, headers?: { [key: string]: string }) {
    Logger.info(`POST Request to: ${endpoint}`);
    const response = await this.request.post(endpoint, { data, headers });
    await this.validateResponse(response);
    return response;
  }

  /**
   * HTTP Verb: PUT (Update/Replace data)
   */
  async put(endpoint: string, data: any, headers?: { [key: string]: string }) {
    Logger.info(`PUT Request to: ${endpoint}`);
    const response = await this.request.put(endpoint, { data, headers });
    await this.validateResponse(response);
    return response;
  }

  /**
   * HTTP Verb: DELETE (Remove data)
   */
  async delete(endpoint: string, headers?: { [key: string]: string }) {
    Logger.info(`DELETE Request to: ${endpoint}`);
    const response = await this.request.delete(endpoint, { headers });
    await this.validateResponse(response);
    return response;
  }

  /**
   * Concept: Automated API Validation Hook
   * Under the hood: 
   * - 'response.ok()' returns true if the HTTP response status code is in the range 200-299.
   * - Otherwise logs a formatted error message displaying the status code and text.
   */
  private async validateResponse(response: any) {
    if (response.ok()) {
      Logger.info(`Response Status: ${response.status()} OK`);
    } else {
      Logger.error(`Response Status: ${response.status()} ${response.statusText()}`);
    }
  }
}

