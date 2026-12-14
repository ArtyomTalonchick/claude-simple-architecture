import { priceLabel } from './_utils/priceLabel';

export type PriceRowProps = { item: { name: string; cents: number } };

export const usePresenter = ({ item }: PriceRowProps) => ({ name: item.name, price: priceLabel(item) });
