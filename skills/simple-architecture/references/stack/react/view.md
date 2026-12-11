## View: React

**When.** The app's `stack` names `react`.

**Adds.** To [View](../../core/view.md): a View is a component file — a `.tsx` that returns JSX, named as its
folder (`OrderList/OrderList.tsx`).

**Cases.**

| Case | Answer |
|---|---|
| A hook called in a View | its own `usePresenter(props)`, a styling hook and a translation hook only. Any other — `useState`, `useEffect`, `useMemo`, `useCallback`, a store or a query hook, a custom hook — is a violation |
| A styling hook | one of the project's UI or styling library that only returns style values: a style recipe or slot recipe, a theme token, a style value picked by screen size. A hook whose result the View uses for anything but a style prop — a condition, text, a handler's argument — is not one |
| A translation hook | `t` and `<Trans>` read a text by a key ([translation texts](../../additions/translation-texts/view.md)); `i18n.language` and `changeLanguage` read and change the language |
| Markup, in JSX | `{flag && <A />}`, `{flag ? <A /> : <B />}` and `disabled={!flag}`; `{pagination && <Pagination {...pagination} />}` on ready props or `null`; `{rows.map((row) => <Row key={row.id} … />)}` on a ready array; `<Content />` for `Content = CONTENTS[content]`, `{Content && <Content />}` for a `null` row; a router redirect by a ready address, `{listTo && <Navigate to={listTo} replace />}`; `onClick={onSave}`, `onClick={() => onSelect(item.id)}`; style props, `className`, `style` |
| A computation, in JSX or in a constant of the file | `.filter`, `.sort`, `.reduce`, `.find` on data, and `.map` or `.flatMap` that builds a constant; `.toFixed`, `toLocaleString`, a template string built from data; a comparison (`a > b`, `status === 'paid'`, `content === 'empty'`); an arrow with more than one call or with a condition; `??`, `\|\|` or `?:` that picks a value (`src={image ?? undefined}`, `title={name \|\| 'Untitled'}`, `label={isOpen ? 'Hide' : 'Show'}`); an optional read `a?.b` |

**Good.**

```tsx
// OrderList/OrderList.tsx
export const OrderList = (props: OrderListProps) => {
  const { rows, isLoading, pagination, open } = usePresenter(props);
  if (isLoading) return <Spinner />;
  return (
    <>
      {rows.map((row) => <OrderRow key={row.id} row={row} onOpen={() => open(row.id)} />)}
      {pagination && <Pagination {...pagination} />}
    </>
  );
};

// CartPage/CartPage.tsx — one of three parts or none, by a table and a ready key
const CONTENTS = {
  guest: CartGuest,
  empty: EmptyCart,
  list: CartList,
  loading: null,
} satisfies Record<CartContent, FC | null>;

export const CartPage = () => {
  const { content } = usePresenter();
  const Content = CONTENTS[content];
  return <CartLayout>{Content && <Content />}</CartLayout>;
};
```

**Bad.**

```tsx
// OrderList/OrderList.tsx — a custom hook, a filter and a rounding in a View
export const OrderList = ({ status }: OrderListProps) => {
  const { orders } = useOrders();
  return orders
    .filter((o) => o.status === status)
    .map((o) => <OrderRow key={o.id} row={o} total={o.sum.toFixed(2)} />);
};

// CartPage/CartPage.tsx — a ready key compared to a literal, a fallback, an optional read
export const CartPage = () => {
  const { content, user } = usePresenter();
  return content === 'empty' ? <EmptyCart name={user?.name ?? 'Guest'} /> : <CartList />;
};
```
