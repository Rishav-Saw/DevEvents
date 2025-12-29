## Redux Toolkit & RTK Query – Modern Best Practices

Redux Toolkit (RTK) is now the recommended way to use Redux; RTK Query is the preferred way to handle async data fetching and caching.[6][7]

### Goals & Design Principles

- **Minimal boilerplate**: use `createSlice`, `configureStore`, and `createAsyncThunk` instead of hand‑written reducers/actions.[6]
- **Colocation**: slice logic and async logic stay close to where they are consumed.  
- **RTK Query for server state**; classic slices for client/UI state.[6]

### Do’s

- **Use `configureStore` and `createSlice` exclusively**

  ```ts
  // store.ts
  import { configureStore } from "@reduxjs/toolkit";
  import uiReducer from "./uiSlice";
  import { api } from "./api";

  export const store = configureStore({
    reducer: {
      ui: uiReducer,
      [api.reducerPath]: api.reducer,
    },
    middleware: (getDefault) => getDefault().concat(api.middleware),
  });

  export type RootState = ReturnType<typeof store.getState>;
  export type AppDispatch = typeof store.dispatch;
  ```

  ```ts
  // uiSlice.ts
  import { createSlice, PayloadAction } from "@reduxjs/toolkit";

  interface UiState {
    sidebarOpen: boolean;
  }

  const initialState: UiState = { sidebarOpen: false };

  const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
      toggleSidebar(state) {
        state.sidebarOpen = !state.sidebarOpen;
      },
      setSidebarOpen(state, action: PayloadAction<boolean>) {
        state.sidebarOpen = action.payload;
      },
    },
  });

  export const { toggleSidebar, setSidebarOpen } = uiSlice.actions;
  export default uiSlice.reducer;
  ```

- **Use RTK Query for API calls**

  ```ts
  // api.ts
  import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

  export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
    tagTypes: ["Form", "User"],
    endpoints: (builder) => ({
      getForm: builder.query<FormConfig, string>({
        query: (id) => `forms/${id}`,
        providesTags: (result, error, id) => [{ type: "Form", id }],
      }),
      updateForm: builder.mutation<void, { id: string; body: any }>({
        query: ({ id, body }) => ({
          url: `forms/${id}`,
          method: "PUT",
          body,
        }),
        invalidatesTags: (result, error, { id }) => [{ type: "Form", id }],
      }),
    }),
  });

  export const { useGetFormQuery, useUpdateFormMutation } = api;
  ```

- **Wrap Next.js with the store provider**

  - Use a single provider at the top level, e.g., in `app/layout.tsx` or a `Providers` component.

  ```tsx
  // app/providers.tsx
  "use client";

  import { Provider } from "react-redux";
  import { store } from "@/store";

  export function Providers({ children }: { children: React.ReactNode }) {
    return <Provider store={store}>{children}</Provider>;
  }
  ```

- **Keep form local, keep server data in RTK Query**

  - Use RTK Query for fetching form definitions; use local state, React Hook Form, or Zod for the actual form values.  
  - Use tags for cache invalidation and automatic refetching.[6]

### Don’ts

- **Don’t use legacy `createStore`, hand‑written reducers, or thunks**

  - They are verbose and less safe than RTK, and the official docs now assume RTK.[6]

- **Don’t put everything in Redux**

  - Avoid storing transient UI state (e.g., input text, modal open) in Redux unless multiple distant components share it.[6]

- **Don’t mix RTK Query with manual `useEffect` fetching for the same data**

  - Pick one source of truth (RTK Query slice) for server state or you risk inconsistent caches.

- **Don’t ignore TypeScript integration**

  - Always infer types from `store` and `api` instead of duplicating them; this avoids drift.[7]

***