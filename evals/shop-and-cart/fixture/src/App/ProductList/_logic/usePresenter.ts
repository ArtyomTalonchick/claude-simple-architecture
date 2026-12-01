import { formatMoney } from '../../../utils/money/formatMoney';
import { addToCart } from '../../../tasks/cart/addToCart';
import type { Product } from '../../../types/product';

const PRODUCTS: Product[] = [
  { id: 'tea', name: 'Tea', cents: 450 },
  { id: 'cocoa', name: 'Cocoa', cents: 520 },
];

export const usePresenter = () => ({
  rows: PRODUCTS.map((product) => ({ product, price: formatMoney(product.cents) })),
  add: addToCart,
});
