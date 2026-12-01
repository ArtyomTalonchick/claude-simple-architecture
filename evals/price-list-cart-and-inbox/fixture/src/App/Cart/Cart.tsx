import { usePresenter, type CartProps } from './_logic/usePresenter';
import { CartLine } from './CartLine/CartLine';

export type { CartProps } from './_logic/usePresenter';

export const Cart = (props: CartProps) => {
  const { lines, currency, isOpen, toggle } = usePresenter(props);
  return (
    <section>
      <button onClick={toggle}>Cart</button>
      {isOpen && (
        <ul>
          {lines.map((line) => (
            <CartLine key={line.id} line={line} currency={currency} />
          ))}
        </ul>
      )}
    </section>
  );
};
