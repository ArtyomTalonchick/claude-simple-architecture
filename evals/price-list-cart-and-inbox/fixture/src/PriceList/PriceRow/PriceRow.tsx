import { usePresenter, type PriceRowProps } from './_logic/usePresenter';

export type { PriceRowProps } from './_logic/usePresenter';

export const PriceRow = (props: PriceRowProps) => {
  const { name, price } = usePresenter(props);
  return (
    <li>
      {name}: {price}
    </li>
  );
};
