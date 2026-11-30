import { usePresenter } from './_logic/usePresenter';

export const ThemeSwitch = () => {
  const { label, toggle } = usePresenter();
  return <button onClick={toggle}>{label}</button>;
};
