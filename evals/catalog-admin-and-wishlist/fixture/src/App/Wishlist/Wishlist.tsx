import { usePresenter } from './_logic/usePresenter';

export const Wishlist = () => {
  const { items, onNewList } = usePresenter();
  return (
    <section>
      <button onClick={onNewList}>New list</button>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
};
