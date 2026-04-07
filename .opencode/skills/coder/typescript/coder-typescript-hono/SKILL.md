---
name: coder-typescript-hono
description: Hono framework guidance for TypeScript API implementation in apps/api.
---
<skill_overview>
<purpose>Apply Hono-specific routing, middleware, and type-safe handler patterns for API reliability and maintainability.</purpose>
<triggers>
<trigger>Changing route handlers or middleware in apps/api.</trigger>
<trigger>Adding validation, auth, or response shaping in Hono endpoints.</trigger>
<trigger>Refactoring API route composition and module organization.</trigger>
</triggers>
<sources>
<source url="https://hono.dev/docs/">Hono official documentation</source>
<source url="https://hono.dev/docs/guides/best-practices">Hono best practices for handlers and routing</source>
<source url="https://hono.dev/docs/middleware/builtin/secure-headers">Hono secure headers middleware</source>
<source url="https://hono.dev/docs/guides/validation">Hono validation guide</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Define handlers adjacent to route declarations to preserve path-param type inference.</principle>
<principle priority="P0">Apply validation and security middleware before business logic execution.</principle>
<principle priority="P1">Compose larger APIs with app.route() and clear module boundaries.</principle>
</principles>

<routing_patterns>
<rule>Prefer direct route handlers or typed factory handlers over controller-like abstractions that lose inferred params.</rule>
<rule>Use explicit route grouping for domain boundaries.</rule>
<rule>Return stable JSON contract shapes for client integrations.</rule>
</routing_patterns>

<middleware_and_context>
<rule>Use middleware for cross-cutting concerns: auth, request id, secure headers, and logging.</rule>
<rule>Avoid hidden mutation of context variables across unrelated middleware.</rule>
<rule>Keep middleware ordering explicit and documented in route setup.</rule>
</middleware_and_context>

<repo_alignment>
<evidence>apps/api/package.json</evidence>
<evidence>apps/api/tsconfig.json</evidence>
<rule>Retain root script orchestration for build/typecheck/test operations.</rule>
</repo_alignment>

<do_not>
<item>Do not introduce untyped route wrappers that obscure Hono context typing.</item>
<item>Do not bypass shared validation patterns for convenience on new endpoints.</item>
<item>Do not return raw internal error objects from handlers.</item>
</do_not>

<update_checklist>
<item>Confirm route definitions preserve param inference and handler types.</item>
<item>Re-check middleware order after adding security or auth layers.</item>
<item>Validate request schema coverage for new endpoints.</item>
<item>Ensure response contracts remain backward compatible for consumers.</item>
<item>Run typecheck and API tests for changed route scopes.</item>
</update_checklist>