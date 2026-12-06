import { useEffect } from 'react';
import { useWishlistStore } from '../_stores/useWishlistStore';
import { addList } from './_tasks/addList';
import { loadListItems } from './_tasks/loadListItems';

export const usePresenter = () => {
  const openListId = useWishlistStore((state) => state.openListId);
  const items = useWishlistStore((state) => state.items);
  useEffect(() => {
    loadListItems(openListId);
  }, [openListId]);
  const onNewList = () => addList();
  return { items, onNewList };
};
