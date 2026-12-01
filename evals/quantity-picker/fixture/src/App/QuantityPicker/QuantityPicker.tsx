import { usePresenter } from './_logic/usePresenter';

export const QuantityPicker = () => {
  const { quantity, isMax, add } = usePresenter();
  return (
    <section>
      <output>{quantity}</output>
      <button disabled={isMax} onClick={add}>
        Add
      </button>
    </section>
  );
};
