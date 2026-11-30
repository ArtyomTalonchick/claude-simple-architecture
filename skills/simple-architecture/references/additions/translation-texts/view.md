## View: translation texts

**When.** The change holds a file that reads a text from translation resources by a key.

**Adds.** To [View](../../core/view.md): a text read from the resources by a key is markup, as a style by name
is, so a View may read it by itself.

**Cases.**

| Case | Answer |
|---|---|
| The key | a literal; one built from data (`"status." + p.status`) or chosen by a condition is a violation |
| The parameters of a text | ready values of the Presenter; a computation in them is a violation |
| A plural form or a format declared in the resource | takes a ready raw value — a count, a sum: how it is shown is the resource's concern, as a theme's |
| A text that depends on data: one of several by a status | built by the [Presenter](../../core/presenter.md), which may read the resources; the View gets it ready |
| Reading or changing the language in a View | a violation: the Presenter's work |

**Good.**

```
OrderRow/
  OrderRow    (View)   p = presenter(props)
                       text("order.title"); text("order.items", count = p.itemCount)
                       Badge(p.statusText)
  _logic/
    presenter          statusText = text(STATUS_KEYS[order.status])
```

**Bad.**

```
OrderRow/
  OrderRow    (View)   text("order.status." + p.status) — a key built from data
                       text("order.items", count = p.items.length + 1) — a computation in the parameters
                       if language() == "en": … — the language read in a View
```
