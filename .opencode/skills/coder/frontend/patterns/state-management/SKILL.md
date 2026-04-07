---
name: coder-patterns-state-management
description: Brimo MobX state management patterns: store classes, context, utilities (CMap, ValueHandler, CollectionManager, SetManager).
---

<when_to_use>
  <trigger>Creating or modifying a MobX store</trigger>
  <trigger>Setting up store context and hooks</trigger>
  <trigger>Using CMap, ValueHandler, or other store utilities</trigger>
  <trigger>Managing observable state in feature modules</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    MobX store class pattern — use `makeAutoObservable(this)` in constructor:
    ```tsx
    export default class ReviewListStore {
      public reviewList: CMap&lt;ReviewBase["id"], ReviewBase&gt;;
      public selectedStatus: ReviewStatusSelected;
      public search: ValueHandler&lt;string&gt;;

      constructor(showOnlyMyReview = false) {
        this.reviewList = new CMap();
        this.selectedStatus = "all";
        this.search = new ValueHandler("");

        makeAutoObservable(this);
      }

      get reviews() {
        return this.reviewList.arrayOfValues().filter(/* ... */);
      }

      setSelectedStatus = (status: ReviewStatusSelected) => {
        this.selectedStatus = status;
      };

      getReviewListAction = async () => {
        return resolvePromise({
          promise: () => client.review.getList(),
          resolve: ({ data }) => {
            this.reviewList = new CMap(data, "id");
          },
        });
      };
    }
    ```
  </principle>

  <principle priority="P0">
    Store context pattern — at the end of the store file:
    ```tsx
    const result = getStoreContext&lt;ReviewListStore&gt;();
    export const ReviewListStoreContext = result.context;
    export const useReviewListStore = result.useHook;

    // Usage in component
    const store = useReviewListStore();
    ```
  </principle>

  <principle priority="P0">
    Store utilities:
    - **CMap** — Observable Map with array methods
    ```tsx
    this.reviewList = new CMap&lt;number, ReviewBase&gt;(data, "id");
    this.reviewList.arrayOfValues();
    this.reviewList.get(id);
    this.reviewList.set(id, value);
    ```
    - **ValueHandler** — Observable value wrapper
    ```tsx
    this.name = new ValueHandler("");
    // Read: store.name.value
    // Write: store.name.set("new value")
    ```
    - **CollectionManager** — Collection with CRUD operations
    - **SetManager** — Observable Set wrapper
  </principle>

  <principle priority="P1">
    ValueHandler in stores and components:
    ```tsx
    // In store
    export class CreateFeedbackTemplateStore {
      public name: ValueHandler&lt;string&gt;;
      public description: ValueHandler&lt;string&gt;;

      constructor() {
        this.name = new ValueHandler("");
        this.description = new ValueHandler("");
        makeAutoObservable(this);
      }

      public get isValid() {
        return this.name.value.trim().length > 0;
      }

      public createTemplateAction = async () => {
        return resolvePromise({
          promise: () => client.feedbackTemplate.create({
            body: {
              name: this.name.value,
              description: this.description.value,
            },
          }),
        });
      };
    }

    // In component
    <BTextField
      value={store.name.value}
      onChange={(e) => store.name.set(e.target.value)}
      label="Название"
    />
    ```
    API: `value` (read), `set(value)` (write)
  </principle>

</core_principles>

<checklist>
  <item>Store uses `makeAutoObservable(this)` in constructor</item>
  <item>Async actions use `resolvePromise` with resolve/reject callbacks</item>
  <item>Store exports context and hook via `getStoreContext`</item>
  <item>Components access store via `useXxxStore()` hook</item>
  <item>Simple values wrapped in `ValueHandler`, collections in `CMap`</item>
</checklist>

<do_not>
  <item importance="critical">Do not create store instances in render — use `useCreateStore`</item>
  <item importance="critical">Do not mutate state outside `runInAction` after async operations — use `resolvePromise` which handles this</item>
  <item importance="high">Do not use raw MobX `observable` — use `makeAutoObservable`</item>
  <item importance="high">Do not access store directly without `observer()` wrapper on the component</item>
</do_not>
