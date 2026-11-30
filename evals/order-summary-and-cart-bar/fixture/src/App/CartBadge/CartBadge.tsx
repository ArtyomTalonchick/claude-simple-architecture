import { usePresenter } from './_logic/usePresenter';

export const CartBadge = () => {
  const { label } = usePresenter();
  return <span>{label}</span>;
};
