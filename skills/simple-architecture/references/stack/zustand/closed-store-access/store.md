## Store: closed store access in Zustand

**When.** The app's `stack` names `zustand` and its `storeAccess` is `"closed"`.

**Adds.** To [closed store access](../../../additions/closed-store-access/store.md): how the four files of a
closed store are written. For the stores that addition covers this takes the place of
[Store: Zustand](../store.md); a store it leaves out follows that file in both modes.

**Cases.**

| Case | Answer |
|---|---|
| The store object | `createStore<State>()(() => ({ … }))` of `zustand/vanilla`, named without `use` (`ordersStore`). One made with `create`, or named `use…`, is a violation |
| A getter | a constant that is not exported, `(state) => value`, or a function that returns one for a read with an argument |
| A read function | `getter(store.getState())` |
| A read subscription | a read hook, named `use…`: `useStore(store, getter)` |
| A write | calls `store.setState(…)` and may read `store.getState()` |
| The store object's own API, outside its folder | `getState()`, `setState()`, `subscribe()`, and a `useStore` on it |
| The handle of "the latest call wins" ([Task](../../../core/task.md)) | an `AbortController` among the store's data, next to the status of the call, with its read and its write as any other data |

**Good.**

```ts
// stores/ordersStore/ordersStore.ts — the store object; Order comes from the app's types folder
export type OrdersState = { orders: Order[] };
export const ordersStore = createStore<OrdersState>()(() => ({ orders: [] }));

// stores/ordersStore/reads.ts — one block per read: the getter, the read function, the read hook
const orders = (s: OrdersState) => s.orders;
export const getOrders = () => orders(ordersStore.getState());
export const useOrders = () => useStore(ordersStore, orders);

const orderById = (id: string) => (s: OrdersState) => s.orders.find((o) => o.id === id);
export const getOrderById = (id: string) => orderById(id)(ordersStore.getState());
export const useOrderById = (id: string) => useStore(ordersStore, orderById(id));

// stores/ordersStore/writes.ts
export const removeOrderInStore = (id: string) =>
  ordersStore.setState((s) => ({ orders: s.orders.filter((o) => o.id !== id) }));

// stores/ordersStore/index.ts
export * from './reads';
export * from './writes';

// tasks/cancelOrder.ts — a task calls a read function and a write
export const cancelOrder = async (id: string) => {
  if (!getOrderById(id)) return;
  await postCancelOrder(id); // a request of lib/api
  removeOrderInStore(id);
};

// OrderList/_logic/usePresenter.ts — the Presenter calls a read hook
export const usePresenter = () => ({ orders: useOrders(), onCancel: cancelOrder });
```

**Bad.**

```ts
// stores/ordersStore/ordersStore.ts — made with create, named use…, with an action
export const useOrdersStore = create<OrdersState>()((set) => ({
  orders: [],
  setOrders: (orders) => set({ orders }),
}));

// stores/ordersStore/reads.ts — an exported getter, and a read hook that repeats the reading
export const orders = (s: OrdersState) => s.orders;
export const useOrders = () => useStore(ordersStore, (s) => s.orders);

// tasks/cancelOrder.ts — the store object's API outside its folder
export const cancelOrder = async (id: string) => {
  await postCancelOrder(id);
  ordersStore.setState((s) => ({ orders: s.orders.filter((o) => o.id !== id) }));
};

// OrderList/_logic/usePresenter.ts — subscribes to the store object by itself
export const usePresenter = () => ({ orders: useStore(ordersStore, (s) => s.orders) });
```
