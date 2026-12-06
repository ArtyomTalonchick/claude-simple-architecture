import { usePresenter, type FlagSwitchProps } from './_logic/usePresenter';

export type { FlagSwitchProps } from './_logic/usePresenter';

export const FlagSwitch = (props: FlagSwitchProps) => {
  const { label, checked, onToggle } = usePresenter(props);
  return (
    <label>
      <input type="checkbox" checked={checked} onChange={onToggle} />
      {label}
    </label>
  );
};
