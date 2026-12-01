import { createStore } from 'zustand/vanilla';

export type SelectedTagsState = { selectedTagIds: string[] };

export const selectedTagsStore = createStore<SelectedTagsState>()(() => ({ selectedTagIds: [] }));
