# FrameworkBasic - Playwright Automation Framework

A TypeScript Playwright automation framework for UI, API, and hybrid testing with Cucumber BDD support.

## Key Features

- **Page Object Model (POM)**: Organized structure for UI elements and actions.
- **Page Manager Pattern**: Centralized page object access via Playwright fixtures.
- **API Testing Layer**: Typed REST clients, OAuth auth, and Playwright `APIRequestContext` integration.
- **Hybrid Testing**: Seed data via API, validate through the UI (or vice versa).
- **Cucumber BDD**: Gherkin scenarios for UI and API flows.
- **Environment Management**: Multi-environment config via `.env`.
- **Structured Logging**: Custom `Logger` utility for test execution logs.
- **Data-Driven Testing**: Excel read/write support (`xlsx`).
- **Advanced Reporting**: Allure, Playwright HTML, and Cucumber reports.

## Project Structure

```text
├── api/                    # API testing layer (TypeScript)
│   ├── ApiConfig.ts        # Base URL, OAuth paths, env helpers
│   ├── clients/            # REST API client classes
│   │   ├── OrangeHrmAuthClient.ts
│   │   └── EmployeeApiClient.ts
│   └── models/             # Request/response TypeScript interfaces
├── base/                   # Parent classes (BasePage)
├── pages/                  # Page Object classes
├── tests/
│   └── api/                # API spec tests (*.api.spec.ts)
├── features/               # Cucumber Gherkin feature files
├── steps/                  # BDD step definitions (UI + API)
├── fixtures/               # Playwright custom fixtures
├── utils/                  # Logger, ExcelUtils, ApiUtils
├── .env                    # Environment variables (gitignored)
└── playwright.config.ts    # Playwright + BDD + API projects
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
npm install
cp .env.example .env
```

Update `.env` with your credentials and OAuth client details.

### OAuth setup (required for API tests)

1. Log in to OrangeHRM as admin.
2. Go to **Admin → Configuration → Register OAuth Client**.
3. Copy the **Client ID** and **Client Secret** into `.env`:

```env
API_CLIENT_ID=your_oauth_client_id
API_CLIENT_SECRET=your_oauth_client_secret
```

## Running Tests

| Command | Description |
|---------|-------------|
| `npm run test:bdd` | Cucumber BDD UI + API scenarios |
| `npm run test:api` | TypeScript API spec tests only |
| `npm test` | All Playwright projects (bdd + api) |
| `npm run test:headed` | Run with visible browser |

Run a single API file:

```bash
npx playwright test tests/api/employee.api.spec.ts --project=api
```

## API Testing Framework (TypeScript + Playwright)

### Architecture

```text
Playwright request fixture
        ↓
     ApiUtils          ← HTTP verbs, logging, status validation
        ↓
 OrangeHrmAuthClient   ← OAuth client_credentials + token cache
        ↓
  EmployeeApiClient    ← Typed employee endpoints
        ↓
   Tests / BDD steps
```

### Fixtures

Every test and BDD step can inject these fixtures from `fixtures/baseTest.ts`:

| Fixture | Type | Purpose |
|---------|------|---------|
| `apiUtils` | `ApiUtils` | Low-level HTTP wrapper around Playwright `request` |
| `authClient` | `OrangeHrmAuthClient` | OAuth bearer token management |
| `employeeApi` | `EmployeeApiClient` | Employee CRUD API calls |
| `pageManager` | `PageManager` | UI page objects for hybrid tests |

### Example: pure API test

```typescript
import { test, expect } from '../../fixtures/baseTest';

test('should list employees', async ({ employeeApi }) => {
  const response = await employeeApi.getAll();
  expect(response.ok()).toBeTruthy();
});
```

### Example: hybrid UI + API test

```typescript
test('seed via API, verify in UI', async ({ pageManager, employeeApi }) => {
  await employeeApi.create({ firstName: 'API', lastName: 'User' });
  const loginPage = pageManager.getLoginPage();
  await loginPage.goToLoginPage();
  await loginPage.login('sureshit', 'sureshit');
  // ... assert employee visible in UI
});
```

### Example: BDD API scenario

```gherkin
@api
Feature: Employee API
  Scenario: List employees via REST API
    Given I have a valid API access token
    When I request all employees via the API
    Then the API response status should be 200
```

### Environment variables

| Variable | Description |
|----------|-------------|
| `BASE_URL` | UI login URL |
| `API_BASE_URL` | REST API host (defaults from `BASE_URL`) |
| `API_CLIENT_ID` | OAuth client ID |
| `API_CLIENT_SECRET` | OAuth client secret |
| `USERNAME` / `PASSWORD` | UI login credentials |

### API endpoints (OrangeHRM 4.x)

| Method | Path | Client method |
|--------|------|---------------|
| POST | `/index.php/oauth/issueToken` | `authClient.getAccessToken()` |
| GET | `/index.php/api/v1/employee` | `employeeApi.getAll()` |
| GET | `/index.php/api/v1/employee/{id}` | `employeeApi.getById(id)` |
| POST | `/index.php/api/v1/employee` | `employeeApi.create(payload)` |

## Reports

- **Playwright HTML**: `npm run report`
- **Allure**: `npm run allure:report`
- **Cucumber HTML**: `npm run cucumber:report`

## Best Practices

1. Use API calls to seed and clean up test data; use UI tests to validate user-facing behavior.
2. Keep secrets in `.env`, never in test files.
3. Use typed models in `api/models/` for request and response payloads.
4. Add new API domains as client classes under `api/clients/`.
5. Tag BDD API scenarios with `@api` for selective execution.

---
Built with ❤️ by Antigravity
