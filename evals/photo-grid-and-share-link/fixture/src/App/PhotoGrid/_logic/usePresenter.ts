import { toggleSelectedInStore, useSelectedIds } from '../../_stores/selectionStore/index';

const PHOTOS = [
  { id: 'harbour', title: 'Harbour at dawn' },
  { id: 'market', title: 'Market street' },
  { id: 'bridge', title: 'Old bridge' },
];

export const usePresenter = () => {
  const selectedIds = useSelectedIds();
  const rows = PHOTOS.map((photo) => ({ ...photo, isSelected: selectedIds.includes(photo.id) }));
  return { rows, toggle: toggleSelectedInStore };
};
