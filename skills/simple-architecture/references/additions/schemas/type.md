## Type: schemas

**When.** The change holds a schema: a data shape written as a value that checks data.

**Adds.** To [Type](../../core/type.md): a schema is placed and imported as a type with the same users
([the model](../../model.md)) — never as a plain function, a constant or a judgement.

**Cases.**

| Case | Answer |
|---|---|
| A schema two or more files use | a file of its own, named as the schema; the type inferred from it is part of its API, needed only once a file names it, and then declared there |
| A schema one file uses, not exported — named, built inline for one call, a part of another schema | may lie in that file, as any part ([the model](../../model.md), law 5) |
| Two schemas in one file, each imported by other files | a violation, whatever subject they share |
| Where a schema's own file lies | beside its one user, in lib too: in the logic folder for a file there, at the unit's root for the entry — a route's body schema beside the file that builds the route, not in the logic folder; else where a type with the same users would lie: the unit's root, the app's types folder |
| A schema in a types file, a constants file or a folder of schemas | a violation |
| A file that uses only the inferred type | a user of the schema |
| A constant the schema uses in its own code and its callers need — a length limit | part of its API: declared in the schema's file and imported from there |
| A schema called in a View | a computation: a violation |
| A written exception that names schemas | covers every schema file |

**Good.**

```
OrdersPage/
  filtersSchema         declares FiltersInput, inferred from it, and MAX_FILTERS, the limit it checks by
                        the presenter and _logic/orderFilters import all three from it
  _logic/
    presenter
    orderFilters
    orderFormSchema     only openOrderForm uses it; holds addressSchema, a part nothing else uses
    openOrderForm       draftSchema, named and not exported: only it uses it
```

**Bad.**

```
OrdersPage/
  constants             orderSchema — no constant: it lies in its user's file or its own
  _logic/
    orderSchemas        orderSchema and customerSchema, each imported by its own users — two things
    pageSchema          the presenter and orderFilters use it — it belongs at OrdersPage's root
```
