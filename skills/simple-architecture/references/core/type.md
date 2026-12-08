## Type

**Kind.** Does it only describe data, and run nothing? Its users are the files that name it.

**Imports.** Types — the row of a type in [the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| A type or a constant one file uses | in that file; in a types or constants file, a violation |
| One that two or more files of a unit use | the unit's types file or constants file; exported from one of its users, a violation |
| A file that derives a type from another file's value or type without naming it | not a user of that type |
| A type in a types file | its users are the files outside it; a type another type of the same file is built from stays with it |
| The type of a function's parameters or result: `OpenOrderOptions`, `OrderFiltersResult` | part of its API: declared in the function's file and imported from there, however many files of however many units do. A type it only uses — `OrderFilter` — goes to the types file. Its full type that another type is built from — a callback's — lies with that type: the function is only its user. A union of several functions' result types is the API of none: placed by its users |
| A constant a function uses in its own code and its callers need | part of its API, the same way; one it does not use itself goes to the constants file |
| A type derived from a constant's keys or elements | part of the constant's API when other files import it: it lies with the constant; one only its own file uses stays there |
| The type of a store's data | declared in the store file and imported from there |
| A props type, a type that is part of it and the type of a key the Presenter returns | declared in the Presenter; its users import the props type from the View, which passes it on. A part a logic file needs is declared there, and the Presenter imports it. The type of a handler that child units share: their parent's types file |
| A View with no Presenter | declares its own props type, or aliases its one child's when it passes all its props on; a unit with no props has none |

**Good.**

```
OrdersPage/
  types                 OrderFilter — named by the presenter and by _logic/orderFilters
                        FilterGroup — built into OrderFilter: it stays
  _logic/
    presenter           derives the type of openOrder's parameters, not naming it
    orderFilters        declares OrderFiltersResult, and MAX_FILTERS, the limit it checks by
    openOrder           declares OpenOrderOptions, the type of its parameters
```

**Bad.**

```
OrdersPage/
  types                 OpenOrderOptions — it belongs in openOrder
  _logic/
    orderFilters        exports OrderFilter, which the presenter imports — it belongs in OrdersPage/types
                        exports PAGE_SIZE, which it does not use — it belongs in OrdersPage/constants
```
