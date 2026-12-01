import { create } from 'zustand';

type CartState = { items: string[] };

export const useCartStore = create<CartState>()(() => ({ items: ['Tea', 'Cocoa'] }));
