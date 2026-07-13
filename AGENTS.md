# AGENTS.md

## Cursor Cloud specific instructions

This repo (`FrameworkBasic`) is a **Playwright + playwright-bdd test-automation framework**, not a deployable app. There are **no long-running services, servers, databases, or ports** to start. It runs tests against an **external, remote** web app ("SURESH IT" / OrangeHRM-style) and exits. Standard setup/run commands live in `README.md` and `package.json` scripts.

### Environment (already handled by the startup update script)
- `npm ci` installs Node deps; `npx playwright install --with-deps chromium` installs the browser. Only Chromium is configured in `playwright.config.ts`.

### Running tests
- `npm run test:bdd` — the primary/core flow: generates BDD specs (`bddgen`) then runs the Gherkin `features/*.feature` (login + add employee). This is the best end-to-end smoke check.
- `npm test` (`playwright test`) runs the **BDD-generated** specs only (`testDir` points at the generated `.features-gen/` dir), so it requires a prior `bddgen`/`test:bdd` run; the plain `.spec.ts` files in `tests/` are **not** picked up by the default config.
- No lint or typecheck is configured (no ESLint/tsconfig/prettier), and there are no git hooks.

### Non-obvious caveats
- Tests hit the **live external site** `https://ctcorphyd.com/SureshIT/`; they fail if it is unreachable. `BASE_URL` can override it.
- Credentials default to `sureshit`/`sureshit` (hardcoded fallback in `steps/login-steps.ts` and `tests/addEmployee.spec.ts`). A `.env` is **optional** — `playwright.config.ts` falls back to defaults; copy `.env.example` to `.env` only if you need custom values. Note the login step reads `APP_USERNAME`/`APP_PASSWORD` (not the `USERNAME`/`PASSWORD` names in `.env.example`).
- The SUT uses HTML **framesets**, so raw `page.goto`-style navigation to inner pages needs frame handling — use the page objects in `pages/` rather than clicking frame links directly.
- `tests/ExcelAndScreenshot.spec.ts` reads Excel files from a gitignored `scratch/test-data/` dir that does not exist by default; it is not run by the default config.
- `npm run cucumber:report` uses the Windows-only `start` command and will not work on Linux; use `npm run report` (Playwright HTML) or Allure instead.
