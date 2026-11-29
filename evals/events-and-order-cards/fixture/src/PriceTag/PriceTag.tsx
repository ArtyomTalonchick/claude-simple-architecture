import { usePresenter } from './_logic/usePresenter';

export const PriceTag = () => {
  const { price } = usePresenter();
  return <strong>{price}</strong>;
};
