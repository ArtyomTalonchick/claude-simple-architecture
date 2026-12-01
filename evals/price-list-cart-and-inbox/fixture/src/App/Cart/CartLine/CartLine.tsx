import { usePresenter, type CartLineProps } from './_logic/usePresenter';

export type { CartLineProps } from './_logic/usePresenter';

export const CartLine = (props: CartLineProps) => {
  const { name, price } = usePresenter(props);
  return (
    <li>
      {name}: {price}
    </li>
  );
};
