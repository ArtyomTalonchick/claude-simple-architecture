import { usePresenter } from './_logic/usePresenter';

export const ReloadButton = () => {
  const { isLoading, onClick } = usePresenter();
  return (
    <button disabled={isLoading} onClick={onClick}>
      Reload the cart
    </button>
  );
};
