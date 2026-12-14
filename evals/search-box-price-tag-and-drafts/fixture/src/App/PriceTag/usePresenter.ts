import { formatPrice } from './_logic/_utils/formatPrice';

export type PriceTagProps = { amount: number };

export const usePresenter = ({ amount }: PriceTagProps) => ({ price: formatPrice(amount) });
