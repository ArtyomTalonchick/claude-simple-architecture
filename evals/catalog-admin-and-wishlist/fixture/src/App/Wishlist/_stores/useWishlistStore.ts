import { create } from 'zustand';

type WishlistState = { openListId: string | null; items: string[] };

export const useWishlistStore = create<WishlistState>()(() => ({ openListId: null, items: [] }));
