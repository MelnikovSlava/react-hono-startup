---
name: coder-typescript-performance
description: Performance engineering rules for TypeScript services and frontends in this monorepo.
---
<skill_overview>
<purpose>Improve latency, throughput, and build/test efficiency using repository stack capabilities without sacrificing correctness.</purpose>
<triggers>
<trigger>Implementing potentially hot-path code or high-volume endpoints.</trigger>
<trigger>Optimizing build/test/runtime performance regressions.</trigger>
<trigger>Choosing concurrency, caching, or batching strategy for TypeScript services.</trigger>
</triggers>
<sources>
<source url="https://nodejs.org/docs/latest-v20.x/api/perf_hooks.html">Node.js performance hooks</source>
<source url="https://turborepo.com/docs/crafting-your-repository/caching">Turborepo caching behavior</source>
<source url="https://bun.sh/docs/test">Bun test concurrency and execution controls</source>
<source url="https://www.prisma.io/docs/orm/prisma-client/queries/transactions">Prisma transaction and batching considerations</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Measure before and after changes; avoid speculative optimizations.</principle>
<principle priority="P0">Protect correctness under optimization, especially for concurrent writes.</principle>
<principle priority="P1">Reduce repeated work through batching, memoization, and task cache reuse.</principle>
<principle priority="P2">Prefer simple, observable optimizations over complex low-yield rewrites.</principle>
</principles>

<runtime_efficiency>
<rule>Avoid blocking event loop operations in request paths.</rule>
<rule>Bound external IO concurrency to prevent resource saturation.</rule>
<rule>Prefer streamed/partial processing for large payloads where practical.</rule>
</runtime_efficiency>

<data_and_query_efficiency>
<rule>Select only required fields in ORM/database calls.</rule>
<rule>Use transaction patterns appropriate to dependency model (nested writes vs batch).</rule>
<rule>Avoid long-running interactive transactions with network calls inside transaction scope.</rule>
</data_and_query_efficiency>

<build_and_test_efficiency>
<rule>Use root turbo tasks to leverage cache and graph parallelization.</rule>
<rule>Use targeted package tests for local loops; run full root verification before merge.</rule>
<rule>Tune concurrency flags in tests only with deterministic test behavior preserved.</rule>
</build_and_test_efficiency>

<do_not>
<item>Do not optimize by disabling critical validation or error handling paths.</item>
<item>Do not introduce uncontrolled parallelism for DB writes.</item>
<item>Do not rely on micro-benchmarks without representative workload checks.</item>
</do_not>

<update_checklist>
<item>Record baseline and post-change metrics for affected paths.</item>
<item>Verify no regression in correctness tests under optimized behavior.</item>
<item>Confirm turbo cache/task graph still applies after script/config changes.</item>
<item>Review DB query/transaction patterns for added contention risk.</item>
<item>Re-check test flakiness when changing concurrency/timeouts.</item>
</update_checklist>