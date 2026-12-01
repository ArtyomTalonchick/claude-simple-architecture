import { usePresenter } from './_code/usePresenter';

export const StockBadge = () => {
  const { label } = usePresenter();
  return <span>{label}</span>;
};
