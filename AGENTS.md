# Agent Guidelines

## Project Layout
- The executable Playwright project is `ecommerce-playwright/`.
- Run all package commands from `ecommerce-playwright/`; its Playwright config is `playwright.config.ts` and tests live under `tests/`.
- Test plans belong in `specs/`; its purpose is documented in `specs/README.md`.
- Generated reports and run artifacts are disposable: `ecommerce-playwright/playwright-report/` and `ecommerce-playwright/test-results/`.

## Commands
- From `ecommerce-playwright/`, install with `npm ci` and run all tests with `npx playwright test`.
- Run one file with `npx playwright test tests/path/file.spec.ts`.
- Use `npx playwright test --project=chromium tests/path/file.spec.ts` for a focused Chromium run.
- Install browsers with `npx playwright install --with-deps` when the local browser is missing.

## Project Conventions
- Preserve the existing live-Flipkart base URL and Indian locale/timezone settings unless the task explicitly changes test infrastructure.
- Use Playwright role/text locators and `expect` assertions before weakening with CSS locators or positional `.first()/.nth()` calls.
- Keep tests independent and suitable for parallel execution. Do not rely on shared cart or login state unless storage state is intentionally configured.
- OTP and other live authentication are interactive and may require manual input; do not record real phone numbers or OTP values in generated tests.
- Treat `auth.json` as sensitive session state and do not expose, commit, or rewrite it.
- Do not assume `networkidle` is reliable for this live site.

## Before Completing Changes
- Run the narrowest relevant Playwright test first, then expand if needed.
- Report selector or environment assumptions that could not be verified against the live site.
- For test-plan or test-generation tasks, use the project custom agents or follow their Playwright MCP workflow.
