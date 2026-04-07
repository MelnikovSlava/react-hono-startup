---
name: coder-typescript-nestjs
description: NestJS implementation and verification rules for the TypeScript server application.
---
<skill_overview>
<purpose>Guide safe NestJS changes with consistent module boundaries, DI usage, and testability expectations.</purpose>
<triggers>
<trigger>Changing controllers, providers, modules, guards, pipes, or interceptors in apps/server.</trigger>
<trigger>Implementing API contract changes in Nest-based services.</trigger>
<trigger>Adding cross-cutting concerns such as auth, validation, or exception handling.</trigger>
</triggers>
<sources>
<source url="https://docs.nestjs.com/">NestJS official documentation</source>
<source url="https://raw.githubusercontent.com/nestjs/docs.nestjs.com/master/content/fundamentals/unit-testing.md">Nest testing module and override patterns</source>
<source url="https://docs.nestjs.com/security/authentication">Nest authentication guidance</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Keep dependency injection explicit and module-scoped; avoid hidden singleton coupling.</principle>
<principle priority="P0">Validate and authorize at boundary layers before invoking domain mutations.</principle>
<principle priority="P1">Use framework extension points (guards/pipes/interceptors/filters) instead of ad-hoc middleware logic for cross-cutting concerns.</principle>
</principles>

<module_architecture>
<rule>Group features by module and keep provider exports minimal.</rule>
<rule>Keep DTO/validation concerns separate from domain service logic.</rule>
<rule>Prefer constructor injection and typed interfaces for external dependencies.</rule>
</module_architecture>

<http_boundary_controls>
<rule>Use pipes/validation for request normalization and early rejection.</rule>
<rule>Map exceptions to stable HTTP responses via filters or explicit mapping.</rule>
<rule>Avoid leaking internal stack details in controller responses.</rule>
</http_boundary_controls>

<testing_and_overrides>
<rule>Use @nestjs/testing Test.createTestingModule for unit/integration verification.</rule>
<rule>Override providers in tests for deterministic external dependency behavior.</rule>
<rule>Keep e2e tests focused on contract behavior and status/payload mapping.</rule>
</testing_and_overrides>

<repo_alignment>
<evidence>apps/server/package.json</evidence>
<evidence>apps/server/tsconfig.json</evidence>
<evidence>apps/server/tsconfig.build.json</evidence>
</repo_alignment>

<anti_patterns>
<item>Business-critical authorization checks only inside controller branches.</item>
<item>Direct data-source calls from controllers bypassing service layer.</item>
<item>Global exception handlers that hide actionable telemetry.</item>
</anti_patterns>

<update_checklist>
<item>Confirm module boundaries and provider exports remain minimal.</item>
<item>Re-validate DTO and validation logic after contract changes.</item>
<item>Verify guard/filter/interceptor behavior with focused tests.</item>
<item>Check controller error mapping and response stability.</item>
<item>Run relevant root typecheck/test/build commands after Nest changes.</item>
</update_checklist>