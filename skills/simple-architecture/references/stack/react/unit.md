## A unit: React

**When.** The app's `stack` names `react`.

**Adds.** To [A unit](../../core/unit.md):

- The start file is `main.tsx`. It renders `App` and may wrap it in `StrictMode` and in the providers the app
  mounts around it; a component of the app that only `main.tsx` uses for that, such as `AppShell`, is the child
  unit of the root level the card names.
- A folder named `hooks/` is a folder named by the kind of code: a violation at a unit's root and in every place
  whose card forbids such a folder.

**Good.**

```tsx
// src/main.tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppShell>
      <App />
    </AppShell>
  </StrictMode>,
);

// src/App/OrdersPage/_logic/useOrderSearch.ts — a hook lies in the logic folder
```

**Bad.**

```tsx
// src/main.tsx — AppShell lies beside main.tsx: it is a child unit, src/App/AppShell/
import { AppShell } from './AppShell';

// src/App/OrdersPage/hooks/useOrderSearch.ts — a folder named by the kind of code
```
