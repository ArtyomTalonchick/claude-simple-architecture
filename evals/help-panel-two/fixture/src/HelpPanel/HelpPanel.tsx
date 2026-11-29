import { usePresenter } from './_logic/usePresenter';

export const HelpPanel = () => {
  const { isOpen } = usePresenter();
  return isOpen ? <aside>Press the button again to hide this panel.</aside> : null;
};
