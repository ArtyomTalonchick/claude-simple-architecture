import { useEffect } from 'react';
import { useFilterStore } from '../../_data/useFilterStore';
import { loadItems } from '../../../actions/items/loadItems';
import { formatCount } from '../../../base/numbers/formatCount';
import { useItemsStore } from '../../../state/useItemsStore';

export const usePresenter = () => {
  const items = useItemsStore((state) => state.items);
  const query = useFilterStore((state) => state.query);
  useEffect(() => {
    loadItems();
  }, []);
  const found = items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
  const rows = found.map((item) => ({ id: item.id, text: `${item.name}: ${formatCount(item.quantity)}` }));
  return { rows, shown: formatCount(found.length) };
};
