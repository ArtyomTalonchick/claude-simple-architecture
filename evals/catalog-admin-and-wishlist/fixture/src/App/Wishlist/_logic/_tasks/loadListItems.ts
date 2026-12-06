import { getListItems } from '../../../../lib/api';
import { useWishlistStore } from '../../_stores/useWishlistStore';

export const loadListItems = async (listId: string | null) => {
  if (listId === null) return;
  const items = await getListItems(listId);
  useWishlistStore.setState({ items });
};
