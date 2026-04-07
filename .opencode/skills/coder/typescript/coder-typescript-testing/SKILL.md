---
name: coder-typescript-testing
description: Testing strategy for TypeScript code across unit, integration, API, and e2e layers.
---
<skill_overview>
<purpose>Keep TypeScript changes verifiable with stable, layered tests that align with repository tooling and CI behavior.</purpose>
<triggers>
<trigger>Adding new features, bug fixes, or refactors in TypeScript modules.</trigger>
<trigger>Choosing where to place tests and how much to mock.</trigger>
<trigger>Debugging flaky CI failures in unit/API/e2e suites.</trigger>
</triggers>
<sources>
<source url="https://vitest.dev/guide/">Vitest testing framework guide</source>
<source url="https://playwright.dev/docs/best-practices">Playwright best practices</source>
<source url="https://raw.githubusercontent.com/nestjs/docs.nestjs.com/master/content/fundamentals/unit-testing.md">Nest testing utilities and module overrides</source>
<source url="https://bun.sh/docs/test">Bun test runner behavior</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Every behavior change must be covered by at least one deterministic test at the correct layer.</principle>
<principle priority="P0">Prefer user-visible or contract-visible assertions over implementation details.</principle>
<principle priority="P1">Keep tests isolated; avoid hidden state coupling across test files.</principle>
<principle priority="P2">Use the smallest test scope that provides confidence (unit first, broader only when needed).</principle>
</principles>

<layering_rules>
<rule>Use unit tests for pure logic and edge-condition branching.</rule>
<rule>Use API/integration tests for boundary behavior, serialization, and dependency integration.</rule>
<rule>Use e2e tests for critical user flows and cross-app contracts.</rule>
</layering_rules>

<tooling_alignment>
<rule>Primary root verification: bun run test.</rule>
<rule>API test package: packages/api-tests (vitest run).</rule>
<rule>E2E test package: packages/e2e-tests (playwright test).</rule>
<rule>Run typecheck and lint with tests for high-risk changes.</rule>
<evidence>package.json</evidence>
<evidence>packages/api-tests/package.json</evidence>
<evidence>packages/e2e-tests/package.json</evidence>
</tooling_alignment>

<flakiness_controls>
<rule>Avoid timing-based assertions; use built-in waiting semantics.</rule>
<rule>Mock third-party dependencies you do not control in tests.</rule>
<rule>Keep deterministic fixtures and reset mutable global state between tests.</rule>
</flakiness_controls>

<anti_patterns>
<item>Asserting private implementation shape when public contract is sufficient.</item>
<item>Overusing end-to-end tests to validate simple pure logic.</item>
<item>Ignoring flaky tests instead of isolating and fixing nondeterminism.</item>
</anti_patterns>

<update_checklist>
<item>Confirm new/changed behaviors have test coverage at appropriate layer.</item>
<item>Verify test commands still match package scripts and CI expectations.</item>
<item>Re-check mocks/stubs after dependency interface changes.</item>
<item>Review failed-test diagnostics for nondeterministic timing assumptions.</item>
<item>Ensure lint/typecheck/test all pass for changed scope.</item>
</update_checklist>