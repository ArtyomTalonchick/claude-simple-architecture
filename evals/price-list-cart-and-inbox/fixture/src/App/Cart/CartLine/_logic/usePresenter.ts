import type { CartProps } from '../../Cart';

export type CartLineProps = {
  line: { id: string; name: string; cents: number };
  currency: CartProps['currency'];
};

export const usePresenter = ({ line, currency }: CartLineProps) => ({
  name: line.name,
  price: `${(line.cents / 100).toFixed(2)} ${currency}`,
});
