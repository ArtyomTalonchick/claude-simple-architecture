import { expandedStore } from './expandedStore';

export const toggleExpandedInStore = (id: string) =>
  expandedStore.setState((state) => ({
    expandedIds: state.expandedIds.includes(id)
      ? state.expandedIds.filter((expandedId) => expandedId !== id)
      : [...state.expandedIds, id],
  }));
