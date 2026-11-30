import { create } from 'zustand';
import type { Item } from '../models/item';

type ItemsState = { items: Item[] };

export const useItemsStore = create<ItemsState>()(() => ({ items: [] }));
