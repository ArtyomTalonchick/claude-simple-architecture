import { useStore } from 'zustand';
import { sectionsStore, type SectionsState } from './sectionsStore';

// the ids of the sections that are open
export const openSectionIds = (state: SectionsState) => state.openSectionIds;
export const getOpenSectionIds = () => openSectionIds(sectionsStore.getState());
export const useOpenSectionIds = () => useStore(sectionsStore, openSectionIds);
