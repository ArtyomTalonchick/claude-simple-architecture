import { postList } from '../../../../lib/api';
import { useWishlistStore } from '../../_stores/useWishlistStore';

export const addList = async () => {
  const list = await postList('New list');
  useWishlistStore.setState({ openListId: list.id, items: [] });
};
