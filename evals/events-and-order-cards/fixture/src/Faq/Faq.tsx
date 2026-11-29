import { Button } from '../lib/ui-kit/Button/Button';
import { usePresenter } from './_logic/usePresenter';

export const Faq = () => {
  const { isOpen, label, toggle } = usePresenter();
  return (
    <section>
      <h2>Is delivery free?</h2>
      <Button label={label} onClick={toggle} />
      {isOpen && <p>Yes, for every order.</p>}
    </section>
  );
};
