import { test, expect } from '../../fixtures/baseTest';
import { ApiConfig } from '../../api/ApiConfig';

test.describe('OrangeHRM Employee API', () => {
  test.beforeEach(() => {
    test.skip(
      !ApiConfig.hasOAuthCredentials(),
      'Set API_CLIENT_ID and API_CLIENT_SECRET in .env to run employee API tests'
    );
  });

  test('should list employees with a valid bearer token', async ({ employeeApi }) => {
    const response = await employeeApi.getAll();
    expect(response.ok()).toBeTruthy();

    const employees = await employeeApi.parseEmployeeList(response);
    expect(Array.isArray(employees)).toBeTruthy();
  });

  test('should create an employee via API', async ({ employeeApi }) => {
    const uniqueId = `E${Date.now()}`;
    const response = await employeeApi.create({
      firstName: 'API',
      lastName: 'Automation',
      employeeId: uniqueId,
    });

    expect(response.ok()).toBeTruthy();

    const created = await employeeApi.parseEmployee(response);
    expect(created.firstName).toBe('API');
    expect(created.lastName).toBe('Automation');
  });
});
