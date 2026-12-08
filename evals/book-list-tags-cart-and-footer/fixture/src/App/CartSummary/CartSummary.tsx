import { usePresenter } from './_logic/usePresenter';

export const CartSummary = () => {
  const { total } = usePresenter();
  return <p>Total: {total}</p>;
};
