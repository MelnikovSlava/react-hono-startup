---
name: coder-patterns-api-layer
description: Brimo API layer patterns: ts-rest client, resolvePromise, optimistic updates, and MirageJS mock server.
---

<when_to_use>
  <trigger>Making API calls from MobX stores</trigger>
  <trigger>Setting up new API endpoints or client configuration</trigger>
  <trigger>Implementing optimistic updates with rollback</trigger>
  <trigger>Creating mock data for development</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    ts-rest client — initialized in `src/api/api.ts`:
    ```tsx
    class Api {
      public initClient = () => {
        return initClient(c, {
          baseUrl: "/api",
          api: async (args: ApiFetcherArgs) => {
            const token = LsBase.get("token");
            if (token) {
              args.headers.authorization = `Bearer ${token}`;
            }

            const promise = logFetch({ args, promise: tsRestFetchApi });
            return minTime(promise, this._dev ? 1000 : 0)();
          },
        });
      };
    }

    export const client = new Api().initClient();
    ```
  </principle>

  <principle priority="P0">
    `resolvePromise` — the standard way to make API calls in stores. Wraps response handling in `runInAction`:
    ```tsx
    export const resolvePromise = &lt;T extends TsRestResponseBase&gt;(dto: {
      promise: () => Promise&lt;T&gt;;
      resolve?: (result: ResponseData&lt;T&gt;) => void;
      reject?: (error: Error | TsRestError) => void;
      finally?: () => void;
    }): Promise&lt;ResponseData&lt;T&gt;&gt;;
    ```
    All callbacks (`resolve`, `reject`, `finally`) run inside `runInAction`.
  </principle>

  <principle priority="P0">
    Standard API call pattern in store actions:
    ```tsx
    public getReviewListAction = async () => {
      return resolvePromise({
        promise: () => client.review.getList(),
        resolve: ({ data }) => {
          this.reviewList = new CMap(data, "id");
        },
      });
    };
    ```
  </principle>

  <principle priority="P1">
    Optimistic updates with rollback:
    ```tsx
    public deleteReviewAction = async (reviewId: number) => {
      const deleted = this.reviewList.get(reviewId);
      this.reviewList.delete(reviewId); // Optimistic update

      return resolvePromise({
        promise: () => client.review.delete({
          body: null,
          params: { reviewId: reviewId.toString() },
        }),
        resolve: () => {
          AmplitudeAnalytics.event("Delete review");
        },
        reject: () => {
          this.reviewList.set(deleted.id, deleted); // Rollback
        },
      });
    };
    ```
  </principle>

  <principle priority="P2">
    MirageJS mock server for development — `src/api/mock-server.ts`:
    ```tsx
    export class MockServer {
      public init = () => {
        this._server = new Server({
          routes() {
            this.namespace = "api";
            this.get(c.cards.getAll.path, (): ClientInferResponseBody&lt;typeof c.cards.getAll, 200&gt; => {
              return mockGetAllCards;
            });
            this.passthrough();
          },
        });
      };
    }
    ```
  </principle>

</core_principles>

<do_not>
  <item importance="critical">Do not make direct API calls without `resolvePromise` — state mutations must be in `runInAction`</item>
  <item importance="critical">Do not assign API response data directly to observable fields outside of `resolvePromise` callbacks</item>
  <item importance="high">Do not forget `this.passthrough()` in mock server to allow real requests through</item>
</do_not>
