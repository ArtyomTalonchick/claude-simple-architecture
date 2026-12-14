import { cartTotal } from './_utils/cartTotal';

const LINES = [
  { price: 12, quantity: 2 },
  { price: 5, quantity: 1 },
];

export const usePresenter = () => ({ total: cartTotal(LINES, 0.1).toFixed(2) });
