import { deleteCart } from '../../../../lib/api';
import { useCartStore } from '../../_stores/useCartStore';
import { presentAtOnce } from './loadCart';

type EmptyCartOptions = { present?: (change: () => void) => Promise<void> };

export const emptyCart = async ({ present = presentAtOnce }: EmptyCartOptions = {}) => {
  await deleteCart();
  await present(() => useCartStore.setState({ items: [] }));
};
