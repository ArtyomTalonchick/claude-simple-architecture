import { usePresenter } from './_logic/usePresenter';

export const Sidebar = () => {
  const { isOpen, toggle } = usePresenter();
  return (
    <aside>
      <button onClick={toggle}>Menu</button>
      {isOpen && <nav>Links</nav>}
    </aside>
  );
};
