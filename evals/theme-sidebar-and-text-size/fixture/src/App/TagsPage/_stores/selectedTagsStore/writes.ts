import { selectedTagsStore } from './selectedTagsStore';

export const toggleSelectedTagInStore = (id: string) =>
  selectedTagsStore.setState((state) => ({
    selectedTagIds: state.selectedTagIds.includes(id)
      ? state.selectedTagIds.filter((selectedId) => selectedId !== id)
      : [...state.selectedTagIds, id],
  }));

export const clearSelectedTagsInStore = () => selectedTagsStore.setState({ selectedTagIds: [] });
