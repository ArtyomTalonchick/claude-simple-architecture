import { usePresenter } from './_logic/usePresenter';

export const Cart = () => {
  const { items, clear } = usePresenter();
  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button onClick={clear}>Clear the cart</button>
    </section>
  );
};
