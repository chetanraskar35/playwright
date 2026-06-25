import { APIResponse } from '@playwright/test';
import { Given, When, Then } from './fixtures';
import { expect } from '@playwright/test';
import { ApiConfig } from '../api/ApiConfig';

let lastApiResponse: APIResponse;
let lastCreatedFirstName = '';

Given('I have a valid API access token', async ({ authClient }) => {
  if (!ApiConfig.hasOAuthCredentials()) {
    throw new Error('Set API_CLIENT_ID and API_CLIENT_SECRET in .env before running API BDD scenarios.');
  }
  await authClient.getAccessToken();
});

When('I request all employees via the API', async ({ employeeApi }) => {
  lastApiResponse = await employeeApi.getAll();
});

When(
  'I create an employee {string} {string} via the API',
  async ({ employeeApi }, firstName: string, lastName: string) => {
    lastCreatedFirstName = firstName;
    lastApiResponse = await employeeApi.create({
      firstName,
      lastName,
      employeeId: `BDD${Date.now()}`,
    });
  }
);

Then('the API response status should be {int}', async ({}, status: number) => {
  expect(lastApiResponse.status()).toBe(status);
});

Then('the created employee first name should be {string}', async ({ employeeApi }, firstName: string) => {
  const created = await employeeApi.parseEmployee(lastApiResponse);
  expect(created.firstName).toBe(firstName);
  expect(lastCreatedFirstName).toBe(firstName);
});
