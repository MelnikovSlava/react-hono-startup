---
name: coder-patterns-routing
description: Brimo routing patterns: route definitions, React Router v6 structure, and route guards.
---

<when_to_use>
  <trigger>Adding new routes or pages</trigger>
  <trigger>Navigating between pages programmatically</trigger>
  <trigger>Setting up route guards or access control</trigger>
  <trigger>Working with dynamic URL parameters</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    Route definitions — static paths as strings, dynamic routes as functions:
    ```tsx
    export const routes = {
      root: "/",
      authLogin: "/auth/start",

      // Dynamic routes as functions
      participant: (partId: any = ":id") => `/participants/${partId}`,
      reviewOnce: (reviewId: any = ":reviewId") => `/review/${reviewId}`,
      card: (cardId: any = ":cardId") => `/cards/${cardId}`,
    };
    ```
    Call with no args for route definition, with value for navigation:
    - Route definition: `routes.participant()` → `/participants/:id`
    - Navigation: `routes.participant(42)` → `/participants/42`
  </principle>

  <principle priority="P0">
    Router structure — `createBrowserRouter` with nested layouts and guards:
    ```tsx
    export const router = createBrowserRouter([
      {
        element: <Root />,
        errorElement: <ErrorAppHandler />,
        children: [
          { path: routes.inviteWelcome, element: <InvitePage /> },
          { element: <AuthRedirect />, children: [...] },
          { element: <AuthRequired />, children: [...] },
          { element: <ProfileFetch />, children: [...] },
        ],
      },
    ]);
    ```
  </principle>

  <principle priority="P1">
    Route guards (layout wrappers):
    - `AuthRequired` — redirects to login if not authenticated
    - `AuthRedirect` — redirects to app if already authenticated
    - `ProfileFetch` — fetches user profile before rendering children
    - `NoCardMock` — shows mock if no card selected
  </principle>

</core_principles>

<checklist>
  <item>New pages are added to the router with the correct guard wrapper</item>
  <item>Dynamic routes use function pattern with default `:param` value</item>
  <item>Navigation uses `routes.xxx()` functions, not hardcoded strings</item>
</checklist>

<do_not>
  <item importance="critical">Do not hardcode URL paths — always use `routes` object</item>
  <item importance="high">Do not add pages outside of appropriate route guard wrappers</item>
</do_not>
