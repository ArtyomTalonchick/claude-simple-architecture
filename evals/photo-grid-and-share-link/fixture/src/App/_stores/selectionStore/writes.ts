import { selectionStore } from './selectionStore';

export const toggleSelectedInStore = (id: string) =>
  selectionStore.setState((state) => ({
    selectedIds: state.selectedIds.includes(id)
      ? state.selectedIds.filter((selectedId) => selectedId !== id)
      : [...state.selectedIds, id],
  }));
