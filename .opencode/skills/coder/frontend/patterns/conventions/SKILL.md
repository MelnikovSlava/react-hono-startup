---
name: coder-patterns-conventions
description: Brimo project conventions: tech stack, project structure, naming rules, TypeScript patterns, and AI checklist.
---

<when_to_use>
  <trigger>Starting work on a new feature or module</trigger>
  <trigger>Naming files, components, stores, or variables</trigger>
  <trigger>Reviewing code for convention compliance</trigger>
  <trigger>Understanding the project structure or tech stack</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    Technology stack:
    | Category | Technology |
    |----------|------------|
    | Framework | React 18 |
    | Build Tool | Rsbuild |
    | State Management | MobX + mobx-react-lite |
    | Routing | React Router v6 |
    | UI Library | MUI (Material-UI) v6 |
    | Styling | Tailwind CSS + Custom CSS |
    | Forms | React Hook Form + Zod |
    | API Client | ts-rest |
    | Mocking | MirageJS |
    | i18n | i18next |
    | Linting | Biome |
  </principle>

  <principle priority="P0">
    Project structure:
    ```
    src/
    ├── api/                    # API layer (ts-rest client, mocks, resolvers)
    ├── app/                    # Application code
    │   ├── components/         # Shared components
    │   │   ├── kit/            # Design system (BButton, BText, etc.)
    │   │   ├── common/         # Common UI components
    │   │   ├── header/         # Header components
    │   │   └── modal/          # Modal components
    │   ├── containers/         # Layout containers and guards
    │   ├── [feature]/          # Feature modules
    │   └── router.tsx          # Application router
    ├── assets/                 # Static assets
    ├── config/                 # Configuration (constants, MUI theme, i18n)
    ├── hooks/                  # Custom React hooks
    ├── store/                  # Global stores
    ├── styles/                 # Global CSS
    ├── types/                  # TypeScript type definitions
    └── utils/                  # Utility functions
    ```
  </principle>

  <principle priority="P0">
    File naming conventions:
    | Type | Convention | Example |
    |------|------------|---------|
    | Components | PascalCase | `GoalsPage.tsx`, `BButton.tsx` |
    | Stores | kebab-case | `goal-store.ts`, `review-list-store.ts` |
    | Hooks | camelCase with `use` prefix | `useFetch.ts`, `useToggle.ts` |
    | Utils | kebab-case | `component-utils.tsx`, `error-utils.ts` |
    | Types | kebab-case or `.types.ts` | `types.ts`, `card.types.ts` |
  </principle>

  <principle priority="P0">
    Component naming:
    - Kit components: `B` prefix (BButton, BText, BIcon)
    - Page components: `*Page` suffix (GoalsPage, ReviewListPage)
    - Store containers: `*StoreContainer` suffix
  </principle>

  <principle priority="P0">
    Store naming:
    - Class: PascalCase (ReviewListStore)
    - Instance: PascalCase + `Instance` (BootstrapStoreInstance)
    - Context: PascalCase + `Context` (GoalStoreContext)
    - Hook: `use` + StoreName (useGoalStore)
  </principle>

  <principle priority="P1">
    Variable naming:
    - Boolean: `is*`, `has*`, `can*` prefix
    - Handlers: `on*` or `handle*` prefix
    - Actions: `*Action` suffix for async operations
  </principle>

  <principle priority="P0">
    Common TypeScript types (importable):
    ```tsx
    export type ClassName = { className?: string; };
    export type Children = { children?: ReactNode; };
    export type VitalProps = ClassName &amp; Children;
    ```
    API types: `import type { ReviewBase, IBootstrapResponse, Role } from "@brimo/api";`
  </principle>

</core_principles>

<checklist>
  <item>Kit components (BButton, BText) used instead of raw MUI</item>
  <item>`clsx` for className, Tailwind for styles</item>
  <item>`observer()` on all components reading MobX state</item>
  <item>`useCreateStore` for store creation in components</item>
  <item>`resolvePromise` for all API calls in stores</item>
  <item>`useFetch` for data loading, `usePromise` for user actions</item>
  <item>No props destructuring: `function Component(props: Props)`</item>
  <item>File naming follows conventions (PascalCase components, kebab-case stores)</item>
</checklist>

<do_not>
  <item importance="critical">Do not use inline styles: `&lt;div style={{ display: 'flex' }}&gt;`</item>
  <item importance="critical">Do not use template strings for classes: `className={\`base ${isActive ? 'active' : ''}\`}`</item>
  <item importance="critical">Do not make direct API calls without resolvePromise</item>
  <item importance="critical">Do not create stores in render: `const store = new Store()`</item>
  <item importance="critical">Do not use components without observer when reading MobX state</item>
  <item importance="high">Do not destructure props in function parameters</item>
</do_not>
