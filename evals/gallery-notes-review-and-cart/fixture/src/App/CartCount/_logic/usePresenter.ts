import { useEffect } from 'react';
import { useCartStore } from '../../../stores/useCartStore';
import { loadCart } from '../../../tasks/loadCart';

export const usePresenter = () => {
  const count = useCartStore((state) => state.lines.length);
  useEffect(() => {
    loadCart();
  }, []);
  return { count };
};
