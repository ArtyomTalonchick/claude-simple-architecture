import { usePresenter } from './_logic/usePresenter';

export const PriceTag = () => {
  const { price, raise } = usePresenter();
  return (
    <section>
      <output>{price.toFixed(2)}</output>
      <button onClick={raise}>Raise</button>
    </section>
  );
};
