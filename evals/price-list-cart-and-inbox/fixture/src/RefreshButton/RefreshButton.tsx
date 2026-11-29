import { usePresenter } from './_logic/usePresenter';

export const RefreshButton = () => {
  const { isLoading, onClick } = usePresenter();
  return (
    <button disabled={isLoading} onClick={onClick}>
      Refresh the orders
    </button>
  );
};
