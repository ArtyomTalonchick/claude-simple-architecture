import { usePresenter, type FlagTextProps } from './_logic/usePresenter';

export type { FlagTextProps } from './_logic/usePresenter';

export const FlagText = (props: FlagTextProps) => {
  const { label, draft, onDraftChange, onSubmit } = usePresenter(props);
  return (
    <label>
      {label}
      <input value={draft} onChange={(event) => onDraftChange(event.target.value)} onBlur={onSubmit} />
    </label>
  );
};
