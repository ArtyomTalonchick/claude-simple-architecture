import { applyDiscount } from './applyDiscount';

type CartLine = { price: number; quantity: number };

export const cartTotal = (lines: CartLine[], discount: number) =>
  applyDiscount(
    lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
    discount,
  );
