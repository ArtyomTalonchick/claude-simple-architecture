import { formatPrice } from '../../lib/money';

export type PriceTagProps = { amount: number };

export const usePresenter = ({ amount }: PriceTagProps) => ({ price: formatPrice(amount) });
