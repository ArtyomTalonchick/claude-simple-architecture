import { useState } from 'react';
import { formatMoney } from '../../../utils/money/formatMoney';
import { addToCart } from '../../../tasks/cart/addToCart';
import type { Product } from '../../../types/product';

const DEAL: Product = { id: 'coffee', name: 'Coffee', cents: 390 };

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await addToCart(DEAL);
    } finally {
      setIsLoading(false);
    }
  };
  return { label: `Buy ${DEAL.name} for ${formatMoney(DEAL.cents)}`, isLoading, onClick };
};
