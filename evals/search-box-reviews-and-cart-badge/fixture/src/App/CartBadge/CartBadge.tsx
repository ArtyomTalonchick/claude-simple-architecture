import { usePresenter } from './_logic/usePresenter';

export const CartBadge = () => {
  const { label, add } = usePresenter();
  return (
    <section>
      <span>{label}</span>
      <button onClick={add}>Add</button>
    </section>
  );
};
