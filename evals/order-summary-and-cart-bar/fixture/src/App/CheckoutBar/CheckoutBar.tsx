import { usePresenter } from './_logic/usePresenter';

export const CheckoutBar = () => {
  const { total, isPaying, onPay } = usePresenter();
  return (
    <footer>
      <p>{total}</p>
      <button disabled={isPaying} onClick={onPay}>
        Pay
      </button>
    </footer>
  );
};
