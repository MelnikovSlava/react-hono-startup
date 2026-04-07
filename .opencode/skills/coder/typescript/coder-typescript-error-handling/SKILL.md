---
name: coder-typescript-error-handling
description: Error handling rules for TypeScript services and APIs in this repository.
---
<skill_overview>
<purpose>Ensure predictable, observable, and safe error handling across TypeScript runtime boundaries in this monorepo.</purpose>
<triggers>
<trigger>Implementing API handlers, service logic, or integrations that can fail.</trigger>
<trigger>Designing retry, fallback, or exception mapping behavior.</trigger>
<trigger>Fixing production incidents caused by unhandled or ambiguous errors.</trigger>
</triggers>
<sources>
<source url="https://nodejs.org/docs/latest-v20.x/api/errors.html">Node.js errors model and error codes</source>
<source url="https://www.typescriptlang.org/docs/handbook/2/narrowing.html">TypeScript narrowing for safe error inspection</source>
<source url="https://raw.githubusercontent.com/nestjs/docs.nestjs.com/master/content/fundamentals/unit-testing.md">Nest testing patterns for exception behavior verification</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Never swallow errors; either handle with a defined fallback or rethrow with preserved cause/context.</principle>
<principle priority="P0">Map internal exceptions to stable external error contracts at API boundaries.</principle>
<principle priority="P1">Keep retry logic explicit and limited to idempotent operations.</principle>
<principle priority="P2">Prefer typed error categories over string matching on message text.</principle>
</principles>

<boundary_rules>
<rule>Convert unknown thrown values to typed application errors before branching behavior.</rule>
<rule>Attach contextual metadata (operation, ids, dependency) without leaking secrets.</rule>
<rule>Use error.cause chains when wrapping lower-level failures.</rule>
</boundary_rules>

<http_and_service_mapping>
<rule>Normalize infrastructure errors (db/network/timeout) into domain-level classes or codes.</rule>
<rule>Ensure user-facing messages are safe and implementation-agnostic.</rule>
<rule>Preserve diagnostic detail in logs, not in client payloads.</rule>
</http_and_service_mapping>

<verification>
<rule>Add tests that assert both success and failure paths for critical operations.</rule>
<rule>Verify status/code mapping for representative failure classes.</rule>
<rule>Verify retry and timeout behavior does not duplicate side effects.</rule>
</verification>

<anti_patterns>
<item>Empty catch blocks or catch-only logging without propagation.</item>
<item>Throwing plain strings or heterogeneous object literals as errors.</item>
<item>Performing broad retries on non-idempotent writes.</item>
</anti_patterns>

<update_checklist>
<item>Review error classes and mapping consistency when API contracts change.</item>
<item>Re-check incident postmortems for new error categories to codify.</item>
<item>Confirm tests cover key failure modes and timeout branches.</item>
<item>Verify wrapped errors preserve root cause.</item>
<item>Ensure no sensitive data appears in exposed error payloads.</item>
</update_checklist>