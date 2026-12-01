import { usePresenter } from './_logic/usePresenter';

export const Sidebar = () => {
  const { isOpen } = usePresenter();
  return <aside>{isOpen && <p>Menu</p>}</aside>;
};
