import { loadCart } from '../../../../tasks/cart/loadCart';

export const payCart = async () => {
  await fetch('/api/cart/payment', { method: 'POST' });
  await loadCart();
};
