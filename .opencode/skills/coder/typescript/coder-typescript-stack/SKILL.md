---
name: coder-typescript-stack
description: TypeScript stack inventory and repo-verified execution baseline for this project.
---

<skill_overview>
<purpose>Provide a deterministic TypeScript stack baseline for implementation decisions in this repository, using only local evidence and official technology guidance.</purpose>
<triggers>
<trigger>Need to decide runtime, framework, build, test, lint, or deployment behavior for TypeScript changes.</trigger>
<trigger>Need canonical commands for lint, typecheck, test, or build verification.</trigger>
<trigger>Need repository-scoped evidence before adding or changing coding standards.</trigger>
</triggers>
<sources>

<source url="https://www.typescriptlang.org/tsconfig/strict.html">TypeScript strict mode reference</source>
<source url="https://bun.sh/docs/runtime/typescript">Bun TypeScript runtime guidance</source>
<source url="https://turborepo.com/docs/crafting-your-repository/running-tasks">Turborepo task execution model</source>
<source url="https://biomejs.dev/linter/">Biome linter behavior and safe/unsafe fixes</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Run repository canonical commands from workspace root first; avoid ad-hoc per-package substitutions unless required by scope.</principle>
<principle priority="P0">Use repository evidence files as the source of truth before applying stack assumptions.</principle>
<principle priority="P1">Preserve monorepo task graph behavior by preferring root turbo scripts over direct package scripts.</principle>
<principle priority="P2">When a config conflict exists, follow nearest config file in directory scope and document deviation risk.</principle>
</principles>

<tech_inventory>
<language>TypeScript</language>
<runtime>Bun (packageManager bun@1.3.10) with Node.js runtime usage in selected services</runtime>
<frameworks>Next.js (apps/help, apps/lending), NestJS (apps/server), Hono (apps/api), Express (apps/mcp, apps/server dependencies), React</frameworks>
<build>Turbo orchestrated builds, Nest build, Next build, rsbuild build, bun build, tsc package builds</build>
<test>Vitest (packages/api-tests), Playwright (packages/e2e-tests), turbo test orchestration</test>
<lint_format>Biome (root and apps/web overrides), TypeScript compiler checks</lint_format>
<infra>GitHub Actions CI, Dockerfiles for web and API deployment paths</infra>
</tech_inventory>

<repo_evidence>
<path>package.json</path>
<path>bun.lock</path>
<path>turbo.json</path>
<path>biome.json</path>
<path>apps/web/biome.json</path>
<path>apps/api/package.json</path>
<path>apps/help/package.json</path>
<path>apps/lending/package.json</path>
<path>apps/mcp/package.json</path>
<path>apps/server/package.json</path>
<path>apps/web/package.json</path>
<path>packages/api-tests/package.json</path>
<path>packages/e2e-tests/package.json</path>
<path>packages/database/package.json</path>
<path>.github/workflows/workflow.yml</path>
<path>deploy/Dockerfile.api</path>
<path>apps/web/Dockerfile</path>
</repo_evidence>

<code_style_and_conventions>
<formatter>Biome formatter enabled; tab indentation and double quotes configured at root.</formatter>
<formatter_evidence>biome.json</formatter_evidence>
<linter>Biome linter with recommended rules; targeted overrides for apps/web and apps/server.</linter>
<linter_evidence>biome.json</linter_evidence>
<linter_evidence>apps/web/biome.json</linter_evidence>
<naming>No explicit repository-wide naming rule file found; rely on Biome defaults and local package patterns.</naming>
<strictness>Mixed strictness: strict true in some apps (apps/api), strict false or disabled strict null/any checks in others (apps/web, apps/server, package config variants).</strictness>
<strictness_evidence>apps/api/tsconfig.json</strictness_evidence>
<strictness_evidence>apps/web/tsconfig.json</strictness_evidence>
<strictness_evidence>apps/server/tsconfig.json</strictness_evidence>
<strictness_evidence>packages/typescript-config/base.json</strictness_evidence>
<strictness_evidence>packages/typescript-config/tsconfig.package.json</strictness_evidence>
</code_style_and_conventions>

<verification_commands>
<command>bun run lint</command>
<command>bun run typecheck</command>
<command>bun run test</command>
<command>bun run build</command>
<command>bun run test:api</command>
<command>bun run test:e2e</command>
</verification_commands>

<module_boundaries>
<rule>Applications are under apps/_ and shared libraries/utilities are under packages/_.</rule>
<rule>Prefer shared logic in packages/_ over cross-app direct imports.</rule>
<rule>Keep framework-specific runtime concerns in app-local modules.</rule>
<evidence>package.json</evidence>
<evidence>apps/_</evidence>
<evidence>packages/\*</evidence>
</module_boundaries>

<do_not>
<item>Do not introduce tooling that duplicates Biome or turbo responsibilities without a repository-level decision.</item>
<item>Do not bypass root scripts in CI-sensitive changes unless required by incident mitigation.</item>
<item>Do not assume uniform TypeScript strictness across all packages.</item>
</do_not>

<update_checklist>
<item>Confirm language and runtime inventory against current package manifests.</item>
<item>Re-check root and app-local lint/format config paths.</item>
<item>Re-validate canonical lint/typecheck/test/build commands from package scripts.</item>
<item>Review CI workflow changes affecting Bun, turbo, or build/test steps.</item>
<item>Review Dockerfiles for runtime version drift and command mismatch.</item>
<item>Update framework inventory when new app-level dependencies are added.</item>
<item>Record strictness changes when tsconfig flags move toward/away from strict mode.</item>
</update_checklist>
