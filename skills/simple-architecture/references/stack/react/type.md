## Type: React

**When.** The app's `stack` names `react`.

**Adds.** To [Type](../../core/type.md), in TypeScript:

- A file derives a type without naming it with `typeof`, `Parameters<typeof fn>`, `ReturnType<typeof fn>` or an
  indexed access on them. A file that also imports the type by name is its user.
- A View passes its props type on by re-exporting it from `usePresenter.ts`, with the types that are part of it:
  `export type { ButtonProps, ButtonVariant } from './_logic/usePresenter'`. A part a logic file declares is
  re-exported from that file.
- A View with no Presenter that spreads all its props onto one child aliases the child's type:
  `export type SaveButtonProps = ButtonProps`. A component with no props takes no parameter.

**Good.**

```tsx
// Button/_logic/usePresenter.ts
export type ButtonVariant = 'solid' | 'ghost';
export type ButtonProps = { variant: ButtonVariant; onClick: () => void };

// Button/Button.tsx
export type { ButtonProps, ButtonVariant } from './_logic/usePresenter';

// SaveButton/SaveButton.tsx — no Presenter: all its props go to one child
export type SaveButtonProps = ButtonProps;
export const SaveButton = (props: SaveButtonProps) => <Button icon="save" {...props} />;

// OrdersPage/_logic/openOrder.ts — the only file that names its options type
type OpenOrderOptions = { replace: boolean };
export const openOrder = (id: string, options: OpenOrderOptions) => { /* … */ };

// OrdersPage/_logic/usePresenter.ts — derives the type, not naming it
type OpenOptions = Parameters<typeof openOrder>[1];
```

**Bad.**

```tsx
// Button/types.ts — the props type in a types file: it is declared in usePresenter.ts
export type ButtonProps = { variant: ButtonVariant; onClick: () => void };

// SaveButton/SaveButton.tsx — repeats the type of the child it passes all its props to
export type SaveButtonProps = { variant: ButtonVariant; onClick: () => void };

// OrdersPage/types.ts — moved here because usePresenter derives it: openOrder alone names it
export type OpenOrderOptions = { replace: boolean };
```
