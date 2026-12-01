import { usePresenter } from './_logic/usePresenter';

export const HelpButton = () => {
  const { label, toggle } = usePresenter();
  return <button onClick={toggle}>{label}</button>;
};
