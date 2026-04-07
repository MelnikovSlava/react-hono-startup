---
name: coder-typescript-nextjs
description: Next.js-specific TypeScript implementation guidance for apps/help and apps/lending.
---
<skill_overview>
<purpose>Apply consistent Next.js App Router and rendering practices for TypeScript features in Next-based apps.</purpose>
<triggers>
<trigger>Changing routes, pages, layouts, or server/client component boundaries in Next apps.</trigger>
<trigger>Adding data fetching or navigation behavior in apps/help or apps/lending.</trigger>
<trigger>Fixing hydration, routing, or build-time rendering issues.</trigger>
</triggers>
<sources>
<source url="https://nextjs.org/docs/app/building-your-application/routing">Next.js App Router routing conventions</source>
<source url="https://nextjs.org/docs/app/api-reference/file-conventions/page">Next.js page file conventions</source>
<source url="https://nextjs.org/docs/app/api-reference/file-conventions/layout">Next.js layout file conventions</source>
<source url="https://nextjs.org/docs/app/api-reference/components/link">Next.js Link navigation guidance</source>
</sources>
</skill_overview>

<principles>
<principle priority="P0">Follow file-system routing conventions exactly for page/layout semantics.</principle>
<principle priority="P1">Prefer server components by default; move to client components only when browser interactivity requires it.</principle>
<principle priority="P1">Use framework-native navigation and data APIs before custom routing abstractions.</principle>
</principles>

<routing_and_layouts>
<rule>Create route segments via directories and page/layout files, not custom router registries.</rule>
<rule>Keep root layout valid and include required html/body boundaries.</rule>
<rule>Use dynamic segments only for truly parameterized resources.</rule>
</routing_and_layouts>

<data_and_rendering>
<rule>Use server-side data fetching for route-level data dependencies where possible.</rule>
<rule>Use searchParams and params intentionally; avoid unnecessary dynamic rendering.</rule>
<rule>Keep client-side hooks limited to UI interactions and browser-only concerns.</rule>
</data_and_rendering>

<repo_alignment>
<evidence>apps/help/package.json</evidence>
<evidence>apps/lending/package.json</evidence>
<evidence>apps/help/tsconfig.json</evidence>
<evidence>apps/lending/tsconfig.json</evidence>
<rule>Preserve monorepo scripts and build behavior; run through root turbo commands.</rule>
</repo_alignment>

<do_not>
<item>Do not bypass Next file conventions with custom route loaders.</item>
<item>Do not force client components for data-only rendering use cases.</item>
<item>Do not duplicate shared contracts that already exist in packages/*.</item>
</do_not>

<update_checklist>
<item>Verify route and layout files follow current Next conventions.</item>
<item>Confirm server/client component boundaries remain intentional.</item>
<item>Re-check dynamic route param typing and validation.</item>
<item>Validate navigation uses next/link or supported router APIs.</item>
<item>Run root typecheck and build after route-level changes.</item>
</update_checklist>