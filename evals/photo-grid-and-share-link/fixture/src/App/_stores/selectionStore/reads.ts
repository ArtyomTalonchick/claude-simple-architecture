import { useStore } from 'zustand';
import { selectionStore, type SelectionState } from './selectionStore';

// the ids of the selected photos, in the order they were selected
const selectedIds = (state: SelectionState) => state.selectedIds;
export const getSelectedIds = () => selectedIds(selectionStore.getState());
export const useSelectedIds = () => useStore(selectionStore, selectedIds);
