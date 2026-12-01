import { useStore } from 'zustand';
import { expandedStore, type ExpandedState } from './expandedStore';

// the ids of the questions whose answers are shown
const expandedIds = (state: ExpandedState) => state.expandedIds;
export const getExpandedIds = () => expandedIds(expandedStore.getState());
export const useExpandedIds = () => useStore(expandedStore, expandedIds);

// how many answers are shown
const expandedCount = (state: ExpandedState) => state.expandedIds.length;
export const getExpandedCount = () => expandedCount(expandedStore.getState());
export const useExpandedCount = () => useStore(expandedStore, expandedCount);
