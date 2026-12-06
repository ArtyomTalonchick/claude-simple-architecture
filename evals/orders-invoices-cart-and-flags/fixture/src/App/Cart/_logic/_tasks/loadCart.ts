import { getCart } from '../../../../lib/api';
import { useCartStore } from '../../_stores/useCartStore';

type PresentChange = (change: () => void) => Promise<void>;

type LoadCartOptions = { present?: PresentChange };

// Puts the change into the store at once: the way of a caller with no `present`.
export const presentAtOnce: PresentChange = async (change) => {
  change();
};

export const loadCart = async ({ present = presentAtOnce }: LoadCartOptions = {}) => {
  const items = await getCart();
  await present(() => useCartStore.setState({ items }));
};
