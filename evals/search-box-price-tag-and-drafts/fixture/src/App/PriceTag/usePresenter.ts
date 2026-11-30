import { formatPrice } from '../../utils/money/formatPrice';

export type PriceTagProps = { amount: number };

export const usePresenter = ({ amount }: PriceTagProps) => ({ price: formatPrice(amount) });
