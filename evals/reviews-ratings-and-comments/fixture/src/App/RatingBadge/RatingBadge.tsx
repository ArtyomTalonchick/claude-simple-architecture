import { usePresenter } from './_logic/usePresenter';

type Props = { productId: string };

export const RatingBadge = ({ productId }: Props) => {
  const { label } = usePresenter(productId);
  return <span>{label}</span>;
};
