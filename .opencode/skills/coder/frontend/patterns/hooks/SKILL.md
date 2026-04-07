---
name: coder-patterns-hooks
description: Brimo custom React hooks: useFetch, usePromise, useCreateStore, URL parameter hooks, and other utilities.
---

<when_to_use>
  <trigger>Fetching data on component mount or dependency change</trigger>
  <trigger>Handling user actions (click, submit) that call APIs</trigger>
  <trigger>Creating store instances in components</trigger>
  <trigger>Reading URL parameters</trigger>
  <trigger>Using utility hooks (toggle, debounce, previous value, etc.)</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    `useFetch` — automatic data loading on mount or when deps change:
    ```tsx
    const { state, data } = useFetch({
      promise: store.getReviewListAction,
      hookDeps: [someValue],
      condition: isReady,
    });
    ```
    Use with `stateContent(state, { content: () => ... })` for loading/error states.
  </principle>

  <principle priority="P0">
    `usePromise` — for actions triggered by user interaction (click, submit):
    ```tsx
    const { promise: deleteItem, loading } = usePromise({
      func: (id: number) => client.items.delete({ params: { id } }),
      resolve: () => {
        toast.success("Item deleted");
        store.removeItem(id);
      },
    });

    // Usage
    <BButton onClick={() => deleteItem(itemId)} loading={loading}>Delete</BButton>
    ```
  </principle>

  <principle priority="P0">
    `useCreateStore` — creates a store instance once per component lifecycle:
    ```tsx
    const store = useCreateStore(new ReviewListStore());
    ```
    Never create stores with `new Store()` directly in render.
  </principle>

  <principle priority="P1">
    URL parameter hooks:
    ```tsx
    const reviewId = useNumberParam("reviewId"); // number
    const slug = useStringParam("slug", { required: false }); // string | undefined
    ```
    - `useNumberParam` — numeric URL parameter with validation
    - `useStringParam` — string URL parameter with validation
  </principle>

  <principle priority="P2">
    Other utility hooks (located in `src/hooks/`):

    | Hook | Purpose |
    |------|---------|
    | `useToggle` | Boolean toggle state |
    | `useQuery` | Get URL query parameter |
    | `usePermissions` | Access permission store |
    | `usePrevious` | Track previous value |
    | `useUpdateEffect` | Effect that skips first render |
    | `useDebounceFull` | Debounced value with callback |
    | `useMap` | Map state with helpers |
    | `useEventListener` | Add/remove event listeners |
  </principle>

</core_principles>

<checklist>
  <item>Data loading uses `useFetch` with `stateContent` for states</item>
  <item>User-triggered actions use `usePromise`</item>
  <item>Stores created via `useCreateStore`, not raw `new Store()`</item>
  <item>URL parameters read via `useNumberParam` / `useStringParam`</item>
</checklist>

<do_not>
  <item importance="critical">Do not create store instances with `new Store()` in render — use `useCreateStore`</item>
  <item importance="high">Do not use `useFetch` for user-triggered actions — use `usePromise` instead</item>
  <item importance="high">Do not manually handle loading/error states — use `stateContent` with `useFetch`</item>
</do_not>
