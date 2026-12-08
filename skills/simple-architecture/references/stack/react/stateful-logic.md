## Stateful logic: React

**When.** The app's `stack` names `react`.

**Adds.** To [Stateful logic](../../core/stateful-logic.md): stateful logic is a hook — a function named `use…`
that calls at least one React hook (`useState`, `useEffect`, a context, a store or a query hook, a custom hook),
or that a hook library creates. The `use` prefix is the stack's convention the card speaks of: React holds every
such function to its rules of hooks.

**Cases.**

| Case | Answer |
|---|---|
| A function named `use…` that calls no hook, and that no hook library creates | a violation: renamed, and a task or a [plain function](../../core/plain-function.md) by meaning, whether or not it reaches a store |
| A function not named `use…` that calls a hook | a violation |
| `usePresenter`, and a store a store library makes and names `use…` | a Presenter and a store, whatever they call |
| The DOM outside React — `document.activeElement`, `focus()`, `setSelectionRange`, `document.startViewTransition` — and what of React DOM is no hook: `flushSync` | no hooks: a function that uses them and calls no hook is not named `use…`. A listener kept between calls with no hook is a subscription of a [lib](../../core/lib.md) core; the hook over it is its adapter |
| `debounce`, `throttle` | call no hook; `useDebouncedValue(text)` is a hook |
| A state update during render that resets state when an input changes: `if (query !== shownQuery)`, then `setShownQuery(query)` and `setPage(1)` | allowed. One that follows a value to call a task is a violation ([Task](task.md)). Advice, not checked: a value kept together with the input it was chosen for — `{ query, page }` — needs no reset |

**Good.**

```ts
// _logic/useCurrentUser.ts — calls a hook
export const useCurrentUser = () => useContext(UserContext);

// _logic/formatPrice.ts — calls none
export const formatPrice = (sum: number) => sum.toFixed(2);

// _logic/focusSearch.ts — a plain function of the UI side: flushSync is no hook
export const focusSearch = (open: () => void) => {
  flushSync(open);
  document.getElementById('search')?.focus();
};

// _logic/useListPage.ts — resets the page during render when the query changes
export const useListPage = (query: string) => {
  const [page, setPage] = useState(1);
  const [shownQuery, setShownQuery] = useState(query);
  if (query !== shownQuery) {
    setShownQuery(query);
    setPage(1);
  }
  return { page, setPage };
};
```

**Bad.**

```ts
// _logic/getCurrentUser.ts — calls a hook: useCurrentUser
export const getCurrentUser = () => useContext(UserContext);

// _logic/useFormatPrice.ts — calls no hook: a plain function, formatPrice
export const useFormatPrice = (sum: number) => sum.toFixed(2);

// _logic/useFocusSearch.ts — calls no hook: a plain function, focusSearch
export const useFocusSearch = (open: () => void) => {
  flushSync(open);
  document.getElementById('search')?.focus();
};

// _logic/useOrders.ts — follows the status during render to call a task: the handler that changed it calls it
export const useOrders = (status: Status) => {
  const [loadedStatus, setLoadedStatus] = useState<Status | null>(null);
  if (status !== loadedStatus) {
    setLoadedStatus(status);
    loadOrders(status);
  }
};
```
