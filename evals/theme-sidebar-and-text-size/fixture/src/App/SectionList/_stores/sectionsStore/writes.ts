import { sectionsStore } from './sectionsStore';

export const toggleSectionInStore = (id: string) =>
  sectionsStore.setState((state) => ({
    openSectionIds: state.openSectionIds.includes(id)
      ? state.openSectionIds.filter((openId) => openId !== id)
      : [...state.openSectionIds, id],
  }));
