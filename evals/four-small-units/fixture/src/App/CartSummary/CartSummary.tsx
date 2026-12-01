import { usePresenter } from './_logic/usePresenter';

export const CartSummary = () => {
  const { subtotal, tax, addItem } = usePresenter();
  return (
    <section>
      <output>{subtotal}</output>
      <output>{tax}</output>
      <button onClick={addItem}>Add</button>
    </section>
  );
};
