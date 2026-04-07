---
name: coder-typescript-logging
description: Structured logging and telemetry guidance for TypeScript services in this repository.
---
<skill_overview>
<purpose>Keep logs useful for incident response, debugging, and audit while avoiding sensitive data exposure.</purpose>
<triggers>
<trigger>Adding or changing logs in API, server, worker, or test-support code.</trigger>
<trigger>Designing request tracing or cross-service correlation.</trigger>
<trigger>Investigating production failures that require improved observability.</trigger>
</triggers>
<sources>
<source url="https://nodejs.org/docs/latest-v20.x/api/console.html">Node.js console behavior</source>
<source url="https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html">OWASP logging security guidance</source>
<source url="https://opentelemetry.io/docs/languages/js/getting-started/nodejs/">OpenTelemetry Node.js basics</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Use structured key-value logs for machine filtering and correlation.</principle>
<principle priority="P0">Do not log secrets, tokens, credentials, or full personal data payloads.</principle>
<principle priority="P1">Include request/trace identifiers in every boundary log event.</principle>
<principle priority="P2">Keep log volume proportional to signal; avoid noisy per-item debug logs in hot paths.</principle>
</principles>

<event_design>
<rule>Emit stable event names and consistent fields across services.</rule>
<rule>Log lifecycle points: start, dependency call, success/failure, and completion summary.</rule>
<rule>Separate operational logs from security/audit-relevant logs when possible.</rule>
</event_design>

<field_policy>
<rule>Allowed identifiers: request id, entity id, job id, environment, service name, version.</rule>
<rule>Mask or hash user-sensitive values before logging.</rule>
<rule>Attach error class/code/cause metadata for failures.</rule>
</field_policy>

<runtime_and_ci_alignment>
<rule>Keep local and CI log format compatible with existing pipeline tooling.</rule>
<rule>Avoid introducing logging libraries that conflict with existing winston-based services without migration plan.</rule>
<evidence>apps/api/package.json</evidence>
<evidence>apps/server/package.json</evidence>
<evidence>.github/workflows/workflow.yml</evidence>
</runtime_and_ci_alignment>

<do_not>
<item>Do not log raw request bodies by default.</item>
<item>Do not rely on message string parsing when structured fields are available.</item>
<item>Do not suppress error logs in catch blocks to keep tests green.</item>
</do_not>

<update_checklist>
<item>Verify sensitive-field redaction rules against current payload schemas.</item>
<item>Confirm request/trace id propagation still exists in changed paths.</item>
<item>Ensure error logs include actionable code and context fields.</item>
<item>Review log levels and remove temporary debug logs before merge.</item>
<item>Validate compatibility with deployment and CI log consumers.</item>
</update_checklist>