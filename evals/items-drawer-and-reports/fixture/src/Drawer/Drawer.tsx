import { Button } from '../base/kit/Button/Button';
import { usePresenter } from './_code/usePresenter';

export const Drawer = () => {
  const { isOpen, toggle } = usePresenter();
  return (
    <aside>
      <Button label="Help" onClick={toggle} />
      {isOpen && <p>Type a name to filter the list. Refresh loads the list again.</p>}
    </aside>
  );
};
