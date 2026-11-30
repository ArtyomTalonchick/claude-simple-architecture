## Presenter: React

**When.** The app's `stack` names `react`.

**Adds.** To [Presenter](../../core/presenter.md): the Presenter is the hook `usePresenter`, in `usePresenter.ts`
of the unit's logic folder; its View calls it as `usePresenter(props)`. It is a hook by convention, named `use…`
whether or not it calls one ([Stateful logic](stateful-logic.md)): one that calls no hook and computes from its
props is no violation.

**Good.**

```ts
// OrderList/_logic/usePresenter.ts
export type OrderListProps = { status: OrderStatus };

export const usePresenter = ({ status }: OrderListProps) => {
  const { orders, isLoading } = useOrders(); // stateful logic: subscribes to the orders store
  const rows = useMemo(
    () => orders.filter((o) => o.status === status).map((o) => ({ ...o, total: formatPrice(o.sum) })),
    [orders, status],
  );
  const { page, pageCount, setPage } = useOrderPage(status);
  const pagination: PaginationProps | null = pageCount > 1 ? { page, pageCount, onPageChange: setPage } : null;
  return { rows, isLoading, pagination, open: openOrder };
};

// PriceTag/_logic/usePresenter.ts — calls no hook, computes from its props
export const usePresenter = ({ sum }: PriceTagProps) => ({ price: formatPrice(sum) });
```

**Bad.**

```ts
// OrderList/_logic/useOrderList.ts — the Presenter under another name: usePresenter, in usePresenter.ts
export const useOrderList = ({ status }: OrderListProps) => {
  const { orders, isLoading } = useOrders();
  return { rows: orders.filter((o) => o.status === status), isLoading };
};

// PriceTag/_logic/getPriceTag.ts — the Presenter named as a plain function
export const getPriceTag = ({ sum }: PriceTagProps) => ({ price: formatPrice(sum) });
```
