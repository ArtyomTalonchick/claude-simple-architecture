import { useDisclosure } from '../../../utils/disclosure/useDisclosure';
import { formatMoney } from '../../../utils/money/formatMoney';
import { useCartStore } from '../../../stores/useCartStore';

export const usePresenter = () => {
  const items = useCartStore((state) => state.items);
  const { isOpen, toggle } = useDisclosure();
  const lines = items.map((item) => ({ id: item.id, text: `${item.name}: ${formatMoney(item.cents)}` }));
  const total = formatMoney(items.reduce((sum, item) => sum + item.cents, 0));
  return { lines, total, isOpen, toggle };
};
