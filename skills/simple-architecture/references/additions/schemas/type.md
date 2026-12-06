## Type: schemas

**When.** The change holds a schema: a data shape written as a value that checks data.

**Adds.** To [Type](../../core/type.md): a schema is placed and imported as a type with the same users
([the model](../../model.md)) — never as a plain function, a constant or a judgement.

**Cases.**

| Case | Answer |
|---|---|
| A schema | a file of its own, named as the schema, with the type inferred from it declared there: the two are one thing, and the type is part of the schema's API |
| A schema built inline for one call: derived, a combinator over one, a primitive | part of that call until it gets a name, a second user or a type, even by hand |
| A schema that is only a part of another and has no other user | stays in that schema's file |
| Two schemas with users of their own in one file | a violation, whatever subject they share |
| Where the file lies | beside its one user; else where a type with the same users would lie: the unit's root, the app's types folder |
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
    openOrderForm
```

**Bad.**

```
OrdersPage/
  constants             orderSchema — no constant: it takes a file of its own
  _logic/
    orderSchemas        orderSchema and customerSchema, each imported by its own users — two things
    pageSchema          the presenter and orderFilters use it — it belongs at OrdersPage's root
```
