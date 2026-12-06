import { usePresenter } from './_logic/usePresenter';

export const Cart = () => {
  const { items, isEmpty, onEmpty } = usePresenter();
  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button disabled={isEmpty} onClick={onEmpty}>
        Empty the cart
      </button>
    </section>
  );
};
