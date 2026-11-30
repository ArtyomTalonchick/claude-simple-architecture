import { create } from 'zustand';

type Draft = { id: string; title: string };

type DraftsState = { drafts: Draft[]; remove: (id: string) => void };

export const useDraftsStore = create<DraftsState>()((set) => ({
  drafts: [
    { id: 'letter', title: 'A letter to the team' },
    { id: 'plan', title: 'The plan for spring' },
  ],
  remove: (id) => set((state) => ({ drafts: state.drafts.filter((draft) => draft.id !== id) })),
}));
