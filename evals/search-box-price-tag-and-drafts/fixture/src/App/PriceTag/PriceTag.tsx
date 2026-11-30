import { usePresenter, type PriceTagProps } from './usePresenter';

export const PriceTag = (props: PriceTagProps) => {
  const { price } = usePresenter(props);
  return <strong>{price}</strong>;
};
