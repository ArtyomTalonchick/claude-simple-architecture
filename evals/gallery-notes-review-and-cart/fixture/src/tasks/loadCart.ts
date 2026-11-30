import { useCartStore } from '../stores/useCartStore';

export const loadCart = async () => {
  const response = await fetch('/api/cart');
  const lines: { id: string; title: string }[] = await response.json();
  useCartStore.setState({ lines });
  return lines;
};
