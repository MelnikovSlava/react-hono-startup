---
name: coder-typescript-async-concurrency
description: Async, parallelism, and concurrency safety rules for TypeScript runtime code.
---
<skill_overview>
<purpose>Prevent race conditions, hidden backpressure issues, and event-loop starvation in TypeScript services.</purpose>
<triggers>
<trigger>Implementing async flows with parallel work or retries.</trigger>
<trigger>Handling queues, background jobs, or request fan-out.</trigger>
<trigger>Debugging data races, duplicate writes, or timeout cascades.</trigger>
</triggers>
<sources>
<source url="https://nodejs.org/docs/latest-v20.x/api/worker_threads.html">Node.js worker threads</source>
<source url="https://nodejs.org/docs/latest-v20.x/api/process.html">Node.js process and event loop behavior</source>
<source url="https://bun.sh/docs/test">Bun concurrency controls in tests</source>
<source url="https://www.prisma.io/docs/orm/prisma-client/queries/transactions">Prisma transaction behavior under concurrent operations</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Make concurrency explicit; bound parallelism for all non-trivial fan-out.</principle>
<principle priority="P0">Protect write paths with idempotency, transaction safety, or conflict handling.</principle>
<principle priority="P1">Separate CPU-bound work from IO-bound orchestration.</principle>
<principle priority="P2">Prefer cancellation-aware patterns and timeout budgets over unbounded waits.</principle>
</principles>

<flow_design>
<rule>Use Promise.all only for truly independent operations with bounded count.</rule>
<rule>Use allSettled or staged execution when partial failures must be inspected.</rule>
<rule>Propagate cancellation/timeouts through dependency calls consistently.</rule>
</flow_design>

<state_safety>
<rule>Avoid mutable shared state across concurrent requests unless synchronized.</rule>
<rule>Design side-effecting operations to be idempotent where retries are possible.</rule>
<rule>Handle transaction conflicts with explicit retry limits and telemetry.</rule>
</state_safety>

<resource_controls>
<rule>Set concurrency limits for DB/network intensive loops.</rule>
<rule>Avoid synchronous heavy CPU operations in request handlers.</rule>
<rule>Use worker threads or background processing for sustained CPU-heavy tasks.</rule>
</resource_controls>

<anti_patterns>
<item>Unbounded Promise.all over user-sized collections.</item>
<item>Retry loops without jitter, max attempts, or operation idempotency checks.</item>
<item>Long-lived transactions with network calls inside transaction body.</item>
</anti_patterns>

<update_checklist>
<item>Validate concurrency limits for new fan-out paths.</item>
<item>Confirm timeout and cancellation behavior in integration tests.</item>
<item>Re-check idempotency assumptions for retried operations.</item>
<item>Review transaction conflict handling and retry telemetry.</item>
<item>Ensure no event-loop blocking code was introduced on hot paths.</item>
</update_checklist>