import { useItemsStore } from '../../../state/useItemsStore';
import { stockLabel } from '../stockLabel';

export const usePresenter = () => {
  const quantity = useItemsStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  return { label: stockLabel(quantity) };
};
