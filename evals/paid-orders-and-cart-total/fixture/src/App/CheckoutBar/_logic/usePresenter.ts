import { useState } from 'react';
import { useCartTotal } from '../../../logic/cart/useCartTotal';
import { formatMoney } from '../../../utils/money/formatMoney';
import { payCart } from './_tasks/payCart';

export const usePresenter = () => {
  const total = useCartTotal();
  const [isPaying, setIsPaying] = useState(false);
  const onPay = async () => {
    setIsPaying(true);
    try {
      await payCart();
    } finally {
      setIsPaying(false);
    }
  };
  return { total: `To pay: ${formatMoney(total)}`, isPaying, onPay };
};
