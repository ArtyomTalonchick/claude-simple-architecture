import { postCartPayment } from '../../../../lib/api';
import { loadCart } from '../../../../tasks/cart/loadCart';

export const payCart = async () => {
  await postCartPayment();
  await loadCart();
};
