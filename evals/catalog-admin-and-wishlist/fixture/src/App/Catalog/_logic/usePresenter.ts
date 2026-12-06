import { useEffect } from 'react';
import { useFlags } from '../../../lib/flags';
import { useCatalogStore } from '../_stores/useCatalogStore';
import { loadFirstPage } from './_tasks/loadFirstPage';

export const usePresenter = () => {
  const { compactCards } = useFlags();
  const shows = useCatalogStore((state) => state.shows);
  useEffect(() => {
    loadFirstPage(compactCards);
  }, [compactCards]);
  return { shows, listClassName: compactCards ? 'cards cards-compact' : 'cards' };
};
