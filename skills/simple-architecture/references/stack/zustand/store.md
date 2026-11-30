## Store: Zustand

**When.** The app's `stack` names `zustand`.

**Adds.** To [Store](../../core/store.md): a store is made by `create` and named `use…` (`useOrdersStore`); the
name is right though its code calls no hook. Its file holds `create(…)` with the state and its actions, and the
read hooks and selectors that are the store's own. With `storeAccess` set to `"closed"`, the stores that addition
covers follow [closed store access](closed-store-access/store.md) instead.

**Cases.**

| Case | Answer |
|---|---|
| Subscribing | calling the store hook with a selector, or a read hook of the store file (`useHasOrders`): in a Presenter or stateful logic only. In a View, a task or a plain function it is a violation |
| The API a task and a plain function call | `getState()`, `setState()` and an action read through `getState()`, with no middleware such as thunks; using them does not make a function a task. In a View they are a violation |
| An action in a Presenter or stateful logic | taken from the store hook and called in a handler |
| What an action does | reads and changes the store's state. One that calls the server or a task is a violation: the task does that, and the action only sets the result |
| The handle of "the latest call wins" ([Task](../../core/task.md)) | an `AbortController` in the state, next to the status of the call. Only tasks read it and call `abort()`, through `getState()`; a Presenter, stateful logic or a View that selects it or aborts it is a violation |

**Good.**

```ts
// _stores/useOrdersStore.ts — the store and a read hook that means the same to every user
export const useOrdersStore = create<OrdersState>()((set) => ({
  orders: [],
  setOrders: (orders) => set({ orders }),
}));
export const useHasOrders = () => useOrdersStore((s) => s.orders.length > 0);

// _logic/useOrderCount.ts — stateful logic subscribes
export const useOrderCount = () => useOrdersStore((s) => s.orders.length);

// tasks/search/searchShows.ts — the latest call wins through the controller in the store
export const searchShows = async (query: string) => {
  useSearchStore.getState().request?.abort();
  const request = new AbortController();
  useSearchStore.setState({ request, status: 'loading' });
  try {
    const shows = await getShows(query, request.signal); // a request of lib/api
    useSearchStore.setState({ shows, status: 'done', request: null });
  } catch {
    if (!request.signal.aborted) useSearchStore.setState({ status: 'failed', request: null });
  }
};

// _logic/showResults.ts — a plain function calls an action read through getState()
export const showResults = (query: string) => useSearchStore.getState().setQuery(query);
```

**Bad.**

```tsx
// _stores/useOrdersStore.ts — an action that calls the server, and a read hook for one page
export const useOrdersStore = create<OrdersState>()((set) => ({
  orders: [],
  load: async () => set({ orders: await getOrders() }),
}));
export const useOrdersPageTitle = () => useOrdersStore((s) => `Orders (${s.orders.length})`);

// OrderList/OrderList.tsx — a View subscribes
export const OrderList = () => {
  const orders = useOrdersStore((s) => s.orders);
  return orders.map((o) => <OrderRow key={o.id} row={o} />);
};

// SearchBar/_logic/usePresenter.ts — the Presenter selects the controller and aborts it
export const usePresenter = () => {
  const request = useSearchStore((s) => s.request);
  return { onCancel: () => request?.abort() };
};
```
