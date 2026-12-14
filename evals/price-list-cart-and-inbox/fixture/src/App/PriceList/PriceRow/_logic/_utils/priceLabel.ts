import type { PriceRowProps } from '../../PriceRow';

export const priceLabel = (item: PriceRowProps['item']) => `${(item.cents / 100).toFixed(2)} EUR`;
