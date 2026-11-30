import { usePresenter } from './_logic/usePresenter';

export const OrderSummary = () => {
  const { text, isLoading, onRefresh } = usePresenter();
  return (
    <section>
      <p>{text}</p>
      <button disabled={isLoading} onClick={onRefresh}>
        Refresh the orders
      </button>
    </section>
  );
};
