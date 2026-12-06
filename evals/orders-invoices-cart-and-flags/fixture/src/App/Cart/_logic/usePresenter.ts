import { useEffect } from 'react';
import { useCartStore } from '../_stores/useCartStore';
import { emptyCart } from './_tasks/emptyCart';
import { loadCart } from './_tasks/loadCart';

export const usePresenter = () => {
  const items = useCartStore((state) => state.items);
  useEffect(() => {
    loadCart();
  }, []);
  const onEmpty = () => emptyCart();
  return { items, isEmpty: items.length === 0, onEmpty };
};
