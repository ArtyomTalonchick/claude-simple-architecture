import { usePresenter } from './_logic/usePresenter';

export const OrderForm = () => {
  const { quantity, total, changeQuantity } = usePresenter();
  return (
    <form>
      <input type="number" value={quantity} onChange={changeQuantity} />
      <output>{total}</output>
    </form>
  );
};
