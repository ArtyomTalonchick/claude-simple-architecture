## The ui-kit

**Place.** Generic UI that knows nothing of the app — by import, by key or by meaning: components, the theme and
what they show by themselves, such as toasts, in the ui-kit folder (default `ui-kit/`) beside the root level. A
value from outside reaches a component as a prop. An app with no UI has no ui-kit.

**Imports.** Utils — the row of the ui-kit in [the model](../model.md): no lib, no type of the app, no level.

**Cases.**

| Case | Answer |
|---|---|
| A component named after or shaped by a domain entity — an order card, a user row; shaped means its props or layout follow one entity's fields, even under a generic name | a violation, whatever its props: it knows the app |
| A component that holds the app's own text: a label, title or message that names the app's domain or screens ("My orders") | a violation |
| Generic text that names no domain and no screen — "Close" on a dialog, "Next page" on a pagination, an accessible label "Loading" on a spinner | no finding, fixed or replaceable: what the text names decides, not whether it is a prop |
| A placeholder or a part of a component that knows the app — an order card's skeleton, an order row's actions | a violation with it; a generic skeleton block of a given size is fine |
| Where a component that knows the app goes | to the app, by its users ([the model](../model.md), law 3): with one user, its child unit; with more, the components folder of the lowest level that covers them. When the call is a judgement, say so |
| A style or a text a component looks up by name | defined in the ui-kit (`theme/`); one defined only outside it is a violation. The app may mount or extend what the ui-kit defines |
| A value from the world outside: the window size, a stored setting | comes as a prop; an import of lib is a violation |
| State a library component shows — a queue of messages | a store of the ui-kit, in the folder of its subject with the function that fills it (`toasts/`), never in a stores folder. The Presenter of a ui-kit component and that function reach it, and the levels call the function; a View that imports the store is a violation |
| A folder beside the components | named by its subject: `theme/` (tokens and the styles of the components), `icons/`, `toasts/` |
| A component | a unit, its View and Presenter checked by their cards; its props type is imported from it, and the ui-kit has no types file |
| The folder's name | set by `uiKit`, never by `folders.components` |

**Good.**

```
src/
  ui-kit/
    Button/             its View passes on ButtonProps
    Pagination/         fixed labels "Previous page" and "Next page" — generic text
    SearchField/        looks up the style "searchField", defined in ui-kit/theme/
    Toaster/            its presenter returns toastQueue to the View
    toasts/
      toastQueue        a store of the ui-kit: the messages
      showToast         a plain function: puts a message in toastQueue; presenters call it
    theme/
      searchField       the style of SearchField
  App/
    App                 mounts the theme from ui-kit/theme/
    _components/
      OrderCard/        a card of an order — app code, at the lowest level of its users
```

**Bad.**

```
src/
  ui-kit/
    UserAvatar/         its presenter reads the current user from the app's store
    OrderCard/          plain props, no app imports — but a card of an order
    OrderCardSkeleton/  the placeholder of OrderCard
    CheckoutButton/     holds the app's label "Go to checkout"
    SearchField/        looks up the style "searchField", defined in App/theme/ — a dependency by key
    WindowBanner/       its presenter imports lib/window — the width comes as a prop
    Toaster/            its View imports toastQueue — a View reaching a store
    stores/
      toastQueue        a folder named by the kind of code — it belongs in ui-kit/toasts/
```
