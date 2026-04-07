---
name: coder-typescript-prisma
description: Prisma ORM usage rules for TypeScript data access and transaction safety.
---
<skill_overview>
<purpose>Keep Prisma usage correct, performant, and safe under concurrent workloads in this repository.</purpose>
<triggers>
<trigger>Changing schema-adjacent logic, repositories, or transaction boundaries.</trigger>
<trigger>Adding new data mutations, batch operations, or relationship writes.</trigger>
<trigger>Investigating deadlocks, write conflicts, or slow query behavior.</trigger>
</triggers>
<sources>
<source url="https://www.prisma.io/docs/orm/prisma-client/queries/transactions">Prisma transactions and batch operations</source>
<source url="https://www.prisma.io/docs/orm/prisma-client/queries/query-optimization-performance">Prisma query optimization guidance</source>
<source url="https://www.prisma.io/docs/orm/prisma-client/type-safety">Prisma type safety guidance</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Choose transaction style based on write dependency: nested writes for dependent operations, batch or $transaction for independent operations.</principle>
<principle priority="P0">Design mutation paths for idempotency and retry safety.</principle>
<principle priority="P1">Select only required fields and avoid over-fetching relations.</principle>
<principle priority="P2">Keep transaction scope short and deterministic.</principle>
</principles>

<query_and_model_usage>
<rule>Use typed Prisma client calls and avoid raw SQL unless required by unsupported features.</rule>
<rule>Use explicit where/select/include to keep payload and lock scope minimal.</rule>
<rule>Keep read-modify-write flows guarded against concurrent write conflicts.</rule>
</query_and_model_usage>

<transaction_rules>
<rule>Use nested writes for dependent relation creation/update sequences.</rule>
<rule>Use sequential $transaction arrays for independent grouped operations.</rule>
<rule>For conflict-prone writes, use strong isolation/retry strategy where supported.</rule>
</transaction_rules>

<repo_alignment>
<evidence>packages/database/package.json</evidence>
<evidence>package.json</evidence>
<rule>Respect root db:generate, db:migrate, and db:deploy workflows.</rule>
</repo_alignment>

<anti_patterns>
<item>Long interactive transactions with external network calls inside the transaction function.</item>
<item>Broad include trees in high-frequency endpoints without clear need.</item>
<item>Ignoring write-conflict and deadlock retry behavior in critical mutation paths.</item>
</anti_patterns>

<update_checklist>
<item>Verify transaction strategy matches dependency model for changed writes.</item>
<item>Review field selection to avoid over-fetching regressions.</item>
<item>Confirm retry/idempotency behavior for conflict-prone operations.</item>
<item>Re-run db generate/migration flows when schema-affecting changes occur.</item>
<item>Run affected tests and root verification commands after Prisma changes.</item>
</update_checklist>