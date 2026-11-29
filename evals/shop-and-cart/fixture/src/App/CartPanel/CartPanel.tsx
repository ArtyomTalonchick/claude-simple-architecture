import { Button } from '../../lib/ui-kit/Button/Button';
import { usePresenter } from './_logic/usePresenter';

export const CartPanel = () => {
  const { lines, total, isOpen, toggle } = usePresenter();
  return (
    <section>
      <Button label="Cart" onClick={toggle} />
      {isOpen && (
        <ul>
          {lines.map((line) => (
            <li key={line.id}>{line.text}</li>
          ))}
        </ul>
      )}
      <p>{total}</p>
    </section>
  );
};
