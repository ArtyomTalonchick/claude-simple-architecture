import { create } from 'zustand';

type SavedRecipe = { id: string; title: string };

type SavedState = {
  items: SavedRecipe[];
  toggle: (recipe: SavedRecipe) => void;
};

export const useSavedStore = create<SavedState>()((set) => ({
  items: [],
  toggle: (recipe) =>
    set((state) => ({
      items: state.items.some((item) => item.id === recipe.id)
        ? state.items.filter((item) => item.id !== recipe.id)
        : [...state.items, recipe],
    })),
}));
