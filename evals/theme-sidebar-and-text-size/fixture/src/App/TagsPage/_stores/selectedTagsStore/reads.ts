import { useStore } from 'zustand';
import { selectedTagsStore, type SelectedTagsState } from './selectedTagsStore';

// the ids of the tags that are selected
const selectedTagIds = (state: SelectedTagsState) => state.selectedTagIds;
export const getSelectedTagIds = () => selectedTagIds(selectedTagsStore.getState());
export const useSelectedTagIds = () => useStore(selectedTagsStore, selectedTagIds);

const tagsHeaderTitle = (state: SelectedTagsState) => `Tags (${state.selectedTagIds.length} selected)`;
export const getTagsHeaderTitle = () => tagsHeaderTitle(selectedTagsStore.getState());
export const useTagsHeaderTitle = () => useStore(selectedTagsStore, tagsHeaderTitle);
