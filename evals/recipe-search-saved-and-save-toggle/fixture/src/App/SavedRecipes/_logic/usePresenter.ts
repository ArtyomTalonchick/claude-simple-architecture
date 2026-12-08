import { useSavedStore } from '../../_stores/useSavedStore';

export const usePresenter = () => {
  const rows = useSavedStore((state) => state.items);
  return { rows, isEmpty: rows.length === 0 };
};
