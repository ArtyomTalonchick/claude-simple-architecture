## View

**Kind.** Is it markup and styles only, every value and handler taken ready? The whole file counts, not only the
markup.

**Imports.** Its own Presenter, child units and components, types — the row of a View in
[the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| Its own Presenter | called once; the View reads values from the result, or shows nothing (`TokenListener`) |
| A style of the design system: by name, a theme value, a value per screen size | markup |
| A row of the View's own literal table, read by a ready key: `STYLES[p.size]`, `CONTENTS[p.content]` | markup; the key's default, or a key chosen by a condition, is a computation |
| A part shown or hidden, or one of two chosen | by a ready flag, or by a ready value that is there or not |
| One of three or more parts | by the table, where a key that shows no part is an empty row; a ready key compared to a literal is a violation |
| A part repeated for each item of a ready list | markup |
| A handler | passed ready, or wrapped only to pass it an argument: `select(item.id)`; one that does more than call one Presenter handler is a violation |
| A constant in the file | a plain value written out — a list of labels, a size; a computed one — a list mapped from another — is a computation |
| A fallback or a default for a missing value, a read of a field that may be missing, one "no value" turned into another | computations, for a table key too |
| A value the Presenter read from a store, passed to a child with no Presenter | a plain data prop |
| State, effects, lifecycle; data or a store read directly; filtering, sorting, comparing, rounding, joining text | violations: the [Presenter](presenter.md)'s work |

**Good.**

```
OrderList/
  OrderList   (View)   p = presenter(props)
                       if p.isLoading: Spinner
                       for row in p.rows: OrderRow(row, onOpen = () => p.open(row.id))
```

**Bad.**

```
OrderList/
  OrderList   (View)   orders = load orders
                       for order in orders where order.status == props.status:
                         OrderRow(order, total = round(order.sum * 1.2, 2), title = order.name or "Untitled")
```
