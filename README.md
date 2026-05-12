# FrameworkBasic - Playwright Automation Framework

A robust, current, and reusable Playwright automation framework designed for scalability and maintainability.

## 🚀 Key Features

- **Page Object Model (POM)**: Organized structure for UI elements and actions.
- **Page Manager Pattern**: Singleton-like management of page objects via Playwright fixtures.
- **Environment Management**: Configurable via `.env` files for multi-environment support.
- **Structured Logging**: Custom `Logger` utility for clear test execution logs.
- **Data-Driven Testing**: Built-in support for reading/writing Excel files (`xlsx`).
- **Integrated API Testing**: Dedicated `ApiUtils` for making and validating API requests.
- **Advanced Reporting**: Allure reporting with integrated environment metadata.
- **BasePage Utilities**: Reusable helper methods for common interactions (clicks, waits, screenshots).

## 📂 Project Structure

```text
├── base/               # Parent classes (BasePage)
├── pages/              # Page Object classes
├── tests/              # Test suites
├── fixtures/           # Playwright custom fixtures
├── utils/              # Utility classes (Logger, ExcelUtils, ApiUtils)
├── allure-results/     # Allure report raw data
├── .env                # Environment variables (gitignored)
└── playwright.config.ts # Playwright configuration
```

## 🛠️ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

### Running Tests
- **All Tests**: `npm test`
- **Headed Mode**: `npm run test:headed`
- **Specific Test**: `npx playwright test tests/login.spec.ts`

### Generating Reports
- **Playwright HTML Report**: `npm run report`
- **Allure Report**: `npm run allure:report`

## 📝 Best Practices

1. **Locators**: Use Playwright's modern locators (`getByRole`, `getByLabel`, etc.) where possible.
2. **Steps**: Always provide a name to `clickElement` and `fillField` for better logs.
3. **Wait States**: Use `networkidle` or specific locator waits instead of fixed `sleep`.
4. **Data**: Keep test data in `.env` or Excel files, not hardcoded in scripts.

---
Built with ❤️ by Antigravity
