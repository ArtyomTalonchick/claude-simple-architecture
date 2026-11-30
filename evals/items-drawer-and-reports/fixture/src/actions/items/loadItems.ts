import { fetchJson } from '../../base/http/fetchJson';
import type { Item } from '../../models/item';
import { useItemsStore } from '../../state/useItemsStore';

export const loadItems = async () => {
  const items = await fetchJson<Item[]>('/api/items');
  useItemsStore.setState({ items });
};
