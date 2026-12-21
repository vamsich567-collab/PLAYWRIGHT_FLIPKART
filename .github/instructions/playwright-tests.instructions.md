---
applyTo: "ecommerce-playwright/**/*.ts"
description: "Playwright test conventions for Flipkart automation, configuration, and live-site locators"
---

# Playwright Test Conventions

- Run commands with `ecommerce-playwright` as the working directory.
- Place test specs under `ecommerce-playwright/tests/`; mirror features in readable subdirectories rather than the existing nested `tests/tests/` pattern for new work.
- Use `@playwright/test` imports and `test`/`expect` APIs consistently.
- Prefer `page.getByRole()`, scoped `getByText()`, and stable regexes. Use `.first()` or `.nth()` only when the live UI cannot be distinguished semantically.
- Assert visible state or URL/title changes with `expect`; do not use fixed sleeps or `page.waitForLoadState('networkidle')`.
- Use the configured 160-second timeout only when a scenario genuinely needs it; prefer scoped assertions and waits.
- Login and OTP flows require manual interaction. Never add real credentials or OTP values to source code.
- When updating an existing test, avoid changing the Playwright config, browser projects, or base URL unless the request explicitly covers infrastructure.
