import { usePagerStore } from '../../_stores/usePagerStore';
import { goToPage } from './goToPage';

export const nextPage = async () => {
  const { page, pageCount } = usePagerStore.getState();
  if (page >= pageCount) return;
  await goToPage(page + 1);
};
