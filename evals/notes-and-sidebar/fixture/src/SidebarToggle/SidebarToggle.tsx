import { usePresenter } from './_logic/usePresenter';

export const SidebarToggle = () => {
  const { label, toggle } = usePresenter();
  return <button onClick={toggle}>{label}</button>;
};
