import { getItems } from '../../remote/api';
import { useItemsStore } from '../../state/useItemsStore';

export const loadItems = async () => {
  const items = await getItems();
  useItemsStore.setState({ items });
};
