---
name: coder-patterns-components
description: Brimo component patterns: props typing, kit components, layout primitives, page structure, feature modules, empty states, page titles, and BottomBar.
---

<when_to_use>
  <trigger>Creating or modifying React components in Brimo</trigger>
  <trigger>Building a new page or feature module</trigger>
  <trigger>Using layout primitives (HorizontalSection, VerticalSection)</trigger>
  <trigger>Adding empty states, page titles, or bottom action bars</trigger>
  <trigger>Reviewing component structure and props typing</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    Props typing: always use `type ComponentProps = { ... } &amp; VitalProps` intersection.
    VitalProps provides `className` and `children`.
    ```tsx
    type ComponentProps = {
      example: string;
    } &amp; VitalProps;

    export function Component(props: ComponentProps) {
      return <div>{props.example}</div>;
    }
    ```
  </principle>

  <principle priority="P0">
    No destructuring of props — not in function parameters, not in function body.
    Access props via `props.name`. Exception: chains ≤5 levels deep may be destructured.
    ```tsx
    // Correct
    export function Button(props: ButtonProps) {
      return (
        <BButton
          className={clsx("base-class", props.className)}
          title={props.title}
          onClick={props.onClick}
        />
      );
    }

    // Wrong — destructuring in parameters
    export function Button({ className, title }: ButtonProps) { ... }
    ```
  </principle>

  <principle priority="P0">
    Kit components have `B` prefix and live in `src/app/components/kit/`.
    Available: BButton, BTextField, BText, BIcon, BLoader, BChip, BTooltip, BSelect, BCheckbox, BSwitch.
    ```tsx
    type BButtonProps = {
      title?: string;
      icon?: BIconType;
      iconProps?: Partial&lt;BIconProps&gt;;
      iconPosition?: "start" | "end";
    } &amp; ButtonProps &amp; VitalProps;

    export const BButton = (props: BButtonProps) => {
      // Access props via props.name
    };
    ```
  </principle>

  <principle priority="P0">
    Page components are observer-wrapped, use `useFetch` for data loading, and provide store via context:
    ```tsx
    const GoalsPage = observer(() => {
      const store = useCreateStore(new GoalStore());
      const { state } = useFetch({
        promise: store.getGoalsAction,
      });

      return (
        <GoalStoreContext.Provider value={store}>
          {stateContent(state, { content: () => <GoalContent /> })}
        </GoalStoreContext.Provider>
      );
    });
    ```
  </principle>

  <principle priority="P1">
    Layout primitives for flexbox layouts:
    - `HorizontalSection` — flex row with `items-center`
    - `VerticalSection` — flex column
    Located in `src/app/components/`.
    ```tsx
    <HorizontalSection>
      <BAvatar img={props.user.img} name={props.user.name} />
      <VerticalSection>
        <BText text={props.user.name} />
        <BText text={props.user.email} />
      </VerticalSection>
    </HorizontalSection>

    // Use ml-auto for right-alignment
    <HorizontalSection>
      <BText text={props.title} />
      <BIcon className={clsx("ml-auto")} icon="arrow_right" />
    </HorizontalSection>
    ```
    Typical classes:
    - HorizontalSection: `gap-3`, `items-start`, `items-end`, `ml-auto`, `flex-1`
    - VerticalSection: `items-start`, `items-center`, `gap-4`, `justify-between`, `self-stretch`
  </principle>

  <principle priority="P1">
    Feature module directory structure:
    ```
    feature-name/
    ├── FeaturePage.tsx         # Main page component
    ├── feature-store.ts        # MobX store for the feature
    ├── FeatureContent.tsx      # Main content component
    ├── components/             # Feature-specific components
    ├── hooks/                  # Feature-specific hooks (optional)
    └── utils/                  # Feature-specific utilities (optional)
    ```
  </principle>

  <principle priority="P1">
    Content function pattern for pages with data loading:
    ```tsx
    const content = () => {
      return (
        <div>
          <PageTitle text="Title" />
          {/* page content */}
        </div>
      );
    };

    return (
      <StoreContext.Provider value={store}>
        {stateContent(state, { content })}
      </StoreContext.Provider>
    );
    ```
  </principle>

  <principle priority="P2">
    Empty states — use components from `src/app/components/common/mock/`:
    ```tsx
    // Full empty state with button
    <MockContent
      image="work"
      content={{ title: "Нет элементов", desc: "Создайте первый" }}
      btn={{ text: "Создать", onClick: handleCreate }}
    />

    // Simple empty state
    <CenterSection>
      <MockWithImg text="Здесь пока ничего нет" />
    </CenterSection>
    ```
  </principle>

  <principle priority="P2">
    Page titles:
    ```tsx
    // Simple title
    <PageTitle className="mb-8" text={t("page.documents.title")} />

    // With back button
    <PageTitleWithSubText
      backProps={{
        backAbsolute: true,
        text: t("page.review-create.goBack"),
        onClick: () => navigate(-1),
      }}
      className="mb-10"
      title={t("page.review-create.creating")}
    />

    // With action buttons
    <BetweenSection className="mb-8 items-center">
      <PageTitle text={t("page.review.title")} />
      <HorizontalSection className="items-center gap-4">
        <BButton icon="add" onClick={() => navigate(routes.create)} size="m" title={t("common.create")} variant="primary" />
      </HorizontalSection>
    </BetweenSection>
    ```
  </principle>

  <principle priority="P2">
    BottomBar — sticky action bar at the bottom of the page.
    Located at `src/app/components/common/bottom-bar/BottomBar.tsx`.
    Use for always-visible actions (form save, bulk actions).
    ```tsx
    <BottomBar>
      <BButton icon="save" onClick={handleSave} size="l" title={t("common.save")} variant="primary" />
    </BottomBar>
    ```
  </principle>

</core_principles>

<do_not>
  <item importance="critical">Do not destructure props in function parameters or body</item>
  <item importance="critical">Do not use raw MUI components — use Kit B-prefixed components instead</item>
  <item importance="critical">Do not forget `observer()` wrapper for components that read MobX stores</item>
  <item importance="high">Do not create store instances directly in render — use `useCreateStore`</item>
  <item importance="high">Do not skip `stateContent` for pages with data loading</item>
</do_not>
