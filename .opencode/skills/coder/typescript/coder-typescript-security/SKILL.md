---
name: coder-typescript-security
description: Security baseline for TypeScript services, APIs, and web apps in this repository.
---
<skill_overview>
<purpose>Reduce exploit risk in TypeScript code through concrete secure-by-default implementation rules tied to local stack evidence.</purpose>
<triggers>
<trigger>Adding endpoints, auth logic, validation, or data access code.</trigger>
<trigger>Handling secrets, tokens, cookies, or external inputs.</trigger>
<trigger>Changing dependencies or deployment/runtime configuration.</trigger>
</triggers>
<sources>
<source url="https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html">OWASP Node.js security checklist</source>
<source url="https://nodejs.org/api/permissions.html">Node.js permissions model</source>
<source url="https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html">OWASP Content Security Policy guidance</source>
<source url="https://hono.dev/docs/middleware/builtin/secure-headers">Hono secure headers middleware</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Validate and sanitize all external input before domain processing.</principle>
<principle priority="P0">Deny by default for authorization-sensitive operations.</principle>
<principle priority="P1">Apply least privilege to runtime and infrastructure access.</principle>
<principle priority="P1">Use secure HTTP defaults (headers, cookie flags, CORS/CSRF controls) for web-facing endpoints.</principle>
<principle priority="P2">Keep dependencies and lockfile security posture continuously reviewed.</principle>
</principles>

<input_and_output_controls>
<rule>Use schema validation at boundary (request body/query/params) before business logic.</rule>
<rule>Return only necessary fields from API and persistence layers.</rule>
<rule>Escape or encode untrusted output in HTML/templating contexts.</rule>
</input_and_output_controls>

<authz_and_session>
<rule>Enforce explicit authorization checks on resource-scoped operations.</rule>
<rule>Use secure, httpOnly, sameSite cookie policy where cookie auth is present.</rule>
<rule>Avoid exposing authorization decision internals in client error messages.</rule>
</authz_and_session>

<dependency_and_runtime_hardening>
<rule>Keep Bun/Node and package dependencies patched; review lockfile updates.</rule>
<rule>Avoid dangerous dynamic execution patterns (eval, unsanitized command execution).</rule>
<rule>Use environment-specific secret handling and never commit plaintext secrets.</rule>
<evidence>package.json</evidence>
<evidence>bun.lock</evidence>
<evidence>.github/workflows/workflow.yml</evidence>
</dependency_and_runtime_hardening>

<anti_patterns>
<item>Trusting client-provided ids/roles without server-side ownership checks.</item>
<item>Logging secrets, JWTs, or full credential objects.</item>
<item>Expanding CORS origins broadly without business requirement.</item>
</anti_patterns>

<update_checklist>
<item>Re-validate boundary schemas when endpoint contracts change.</item>
<item>Review authz coverage for newly added routes and service methods.</item>
<item>Re-check cookie/header defaults after framework upgrades.</item>
<item>Run dependency vulnerability checks during lockfile refresh.</item>
<item>Verify secret usage paths and redact policy in logs.</item>
<item>Record runtime privilege changes in deployment docs or scripts.</item>
</update_checklist>