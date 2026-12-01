import { usePresenter } from './_logic/usePresenter';

export const CartCount = () => {
  const { count } = usePresenter();
  return <output>{count}</output>;
};
