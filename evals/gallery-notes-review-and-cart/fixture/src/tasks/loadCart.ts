import { getCartLines } from '../lib/api';
import { useCartStore } from '../stores/useCartStore';

export const loadCart = async () => {
  const lines = await getCartLines();
  useCartStore.setState({ lines });
  return lines;
};
