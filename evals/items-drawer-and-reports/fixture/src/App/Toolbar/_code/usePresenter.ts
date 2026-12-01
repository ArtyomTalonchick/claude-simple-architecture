import type { ChangeEvent } from 'react';
import { useFilterStore } from '../../_data/useFilterStore';
import { loadItems } from '../../../actions/items/loadItems';
import { formatCount } from '../../../base/numbers/formatCount';
import { useItemsStore } from '../../../state/useItemsStore';
import { exportItems } from './_jobs/exportItems';

export const usePresenter = () => {
  const query = useFilterStore((state) => state.query);
  const total = useItemsStore((state) => state.items.length);
  const onQueryChange = (event: ChangeEvent<HTMLInputElement>) =>
    useFilterStore.setState({ query: event.target.value });
  return { query, total: formatCount(total), onQueryChange, onRefresh: loadItems, onExport: exportItems };
};
