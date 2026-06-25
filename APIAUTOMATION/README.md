# APIAUTOMATION

Standalone **TypeScript + Playwright API automation framework** for OrangeHRM REST API testing.

## Features

- Pure API testing (no UI dependency)
- TypeScript typed models and API clients
- Playwright `APIRequestContext` HTTP layer
- OAuth 2.0 client credentials with token caching
- Custom fixtures for dependency injection
- Allure + HTML reporting
- Multi-environment support via `.env`

## Project Structure

```text
APIAUTOMATION/
├── src/
│   ├── config/           # Environment and endpoint config
│   ├── core/             # ApiClient (HTTP wrapper)
│   ├── clients/          # Domain API clients
│   ├── models/           # TypeScript interfaces
│   └── utils/            # Logger
├── fixtures/             # Playwright test fixtures
├── tests/                # API test suites
├── .env.example
├── global-setup.ts
├── playwright.config.ts
└── package.json
```

## Architecture

```text
Playwright request fixture
        ↓
     ApiClient           ← GET / POST / PUT / DELETE + logging
        ↓
   AuthApiClient         ← OAuth token + bearer headers
        ↓
 EmployeeApiClient       ← Employee CRUD
 ReferenceDataApiClient  ← Job titles, locations, users
        ↓
      Tests
```

## Quick Start

```bash
cd APIAUTOMATION
npm install
cp .env.example .env
# Edit .env with OAuth credentials
npm test
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `API_BASE_URL` | OrangeHRM host URL |
| `API_CLIENT_ID` | OAuth client ID |
| `API_CLIENT_SECRET` | OAuth client secret |
| `ENVIRONMENT` | QA / UAT / PROD label |
| `LOG_LEVEL` | INFO / WARN / ERROR |

## OAuth Setup

1. Log in to OrangeHRM as admin
2. Go to **Admin → Configuration → Register OAuth Client**
3. Copy Client ID and Secret into `.env`

## Running Tests

```bash
npm test                  # All API tests
npm run test:auth         # Authentication tests only
npm run test:employee     # Employee API tests only
npm run test:report       # Open HTML report
npm run allure:report     # Generate and open Allure report
```

## Fixtures

| Fixture | Description |
|---------|-------------|
| `apiClient` | Core HTTP client |
| `authApi` | OAuth authentication |
| `employeeApi` | Employee endpoints |
| `referenceDataApi` | Job titles, locations, users |

## Example Test

```typescript
import { test, expect } from '../fixtures/apiFixtures';

test('create employee', async ({ employeeApi }) => {
  const response = await employeeApi.create({
    firstName: 'John',
    lastName: 'Doe',
    employeeId: 'E001',
  });
  expect(response.ok()).toBeTruthy();
});
```

## Adding New API Clients

1. Add endpoint to `src/config/Environment.ts` → `ApiEndpoints`
2. Create model in `src/models/`
3. Create client in `src/clients/` extending `ApiClient` + `AuthApiClient`
4. Register fixture in `fixtures/apiFixtures.ts`
5. Write tests in `tests/`

---
**APIAUTOMATION** — TypeScript Playwright API Testing Framework
