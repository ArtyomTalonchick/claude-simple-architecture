import { useEffect } from 'react';
import { useCartTotal } from '../../../logic/cart/useCartTotal';
import { useCartStore } from '../../../stores/useCartStore';
import { loadCart } from '../../../tasks/cart/loadCart';
import { formatMoney } from '../../../utils/money/formatMoney';

export const usePresenter = () => {
  const count = useCartStore((state) => state.items.length);
  const total = useCartTotal();
  useEffect(() => {
    loadCart();
  }, []);
  return { label: `Cart: ${count} items, ${formatMoney(total)}` };
};
