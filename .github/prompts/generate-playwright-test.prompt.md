---
description: "Generate a focused Playwright test for a Flipkart scenario using the project generator workflow"
name: "Generate Playwright Test"
argument-hint: "<test-plan or scenario> [seed file]"
agent: "playwright-test-generator"
---

Generate one executable Playwright test for this workspace.

## Requested scenario

Use the following as the primary test-plan or scenario input:

`${input:testScenario}`

If a seed file is included in the input, read and use it. Otherwise, use an appropriate existing seed or create the test without shared setup when no seed is needed.

## Project requirements

- Run and write within the `ecommerce-playwright/` project context.
- Place the generated spec under `ecommerce-playwright/tests/` in a feature-focused subdirectory.
- Add a brief `// spec:` reference and a `// seed:` reference when applicable.
- Use the live Flipkart base URL and existing Indian locale/timezone configuration.
- Prefer accessible `page.getByRole()` and scoped text locators.
- Use `expect` assertions for visible UI state or URL/title changes.
- Do not use `networkidle`, fixed sleeps, real credentials, or real OTP values.
- Keep the test independent and avoid assumptions about login or cart state.
- Execute the scenario in-browser before writing the final test, and repair any test logic when the live UI differs from the written plan.

Reference [Playwright test conventions](../../.github/instructions/playwright-tests.instructions.md) and [project guidance](../../AGENTS.md).

## Output

Generate exactly one test file with:
- A top-level `test.describe()` matching the feature or test-suite name
- A test title matching the scenario name
- Step comments aligned with the scenario
- Stable assertions and independent setup
