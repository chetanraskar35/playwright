import { test, expect } from '../fixtures/apiFixtures';
import { Environment } from '../src/config/Environment';

test.describe('Employee API', () => {
  test.beforeEach(() => {
    test.skip(!Environment.hasOAuthCredentials(), 'Set API_CLIENT_ID and API_CLIENT_SECRET in .env');
  });

  test('should list all employees', async ({ employeeApi }) => {
    const response = await employeeApi.getAll();
    expect(response.ok()).toBeTruthy();

    const employees = await employeeApi.parseList(response);
    expect(Array.isArray(employees)).toBeTruthy();
  });

  test('should create a new employee', async ({ employeeApi }) => {
    const response = await employeeApi.create({
      firstName: 'API',
      lastName: 'Automation',
      employeeId: `AUTO${Date.now()}`,
    });

    expect(response.ok()).toBeTruthy();

    const created = await employeeApi.parseOne(response);
    expect(created.firstName).toBe('API');
    expect(created.lastName).toBe('Automation');
  });

  test('should get employee by id when employees exist', async ({ employeeApi }) => {
    const listResponse = await employeeApi.getAll();
    const employees = await employeeApi.parseList(listResponse);

    test.skip(employees.length === 0, 'No employees available to fetch by ID');

    const targetId = employees[0].id ?? employees[0].empNumber;
    const response = await employeeApi.getById(targetId!);
    expect(response.ok()).toBeTruthy();
  });
});
