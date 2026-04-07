---
name: coder-typescript-conventions
description: Repository-specific TypeScript coding conventions aligned with Biome and tsconfig evidence.
---
<skill_overview>
<purpose>Standardize TypeScript implementation style in this repository with rules that match local Biome and tsconfig behavior.</purpose>
<triggers>
<trigger>Implementing or refactoring TypeScript modules in apps/* or packages/*.</trigger>
<trigger>Resolving style disagreements during code review.</trigger>
<trigger>Adding new package-level tsconfig or formatting rules.</trigger>
</triggers>
<sources>
<source url="https://www.typescriptlang.org/tsconfig/strict.html">TypeScript strict mode reference</source>
<source url="https://www.typescriptlang.org/docs/handbook/2/narrowing.html">TypeScript narrowing guidance</source>
<source url="https://biomejs.dev/linter/">Biome linting and diagnostics model</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Treat lint and type errors as build blockers unless the current package intentionally relaxes strictness.</principle>
<principle priority="P1">Prefer explicit domain types over broad any-like shapes.</principle>
<principle priority="P1">Keep module public APIs small and stable; export only needed symbols.</principle>
<principle priority="P2">Use consistent import ordering and auto-organized imports from Biome assistance.</principle>
</principles>

<typing_conventions>
<rule>Use explicit return types for exported functions and class methods.</rule>
<rule>Use discriminated unions or tagged variants for multi-state domain values.</rule>
<rule>Avoid silent widening from unknown input; narrow before usage.</rule>
<rule>Prefer readonly semantics for shared config/data structures where mutation is not required.</rule>
</typing_conventions>

<module_and_naming>
<rule>Keep app-specific code within app boundaries and shared contracts in packages/contracts or packages/api.</rule>
<rule>Use descriptive domain names over transport-centric names in service interfaces.</rule>
<rule>Avoid default exports for shared libraries unless framework conventions require them.</rule>
</module_and_naming>

<lint_and_format_alignment>
<rule>Run Biome checks before submitting changes.</rule>
<rule>Use safe auto-fixes first; review unsafe fixes manually.</rule>
<rule>Respect root config and app-local overrides (apps/web, apps/server).</rule>
<evidence>biome.json</evidence>
<evidence>apps/web/biome.json</evidence>
</lint_and_format_alignment>

<anti_patterns>
<item>Using any to bypass unresolved type design.</item>
<item>Copying DTO/model types across apps instead of importing shared contracts.</item>
<item>Adding style-only tooling that conflicts with Biome formatting output.</item>
</anti_patterns>

<update_checklist>
<item>Confirm conventions still match current Biome rule set and overrides.</item>
<item>Review strictness changes in tsconfig files for impacted packages.</item>
<item>Validate that recommended import and export rules remain compatible with build tooling.</item>
<item>Re-check shared package boundaries when new apps/packages are introduced.</item>
<item>Document any intentional convention exceptions with repository evidence.</item>
</update_checklist>