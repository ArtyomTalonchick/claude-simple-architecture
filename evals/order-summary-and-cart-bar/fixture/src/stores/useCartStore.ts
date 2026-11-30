import { create } from 'zustand';
import type { CartItem } from '../types/cartItem';

type CartState = { items: CartItem[] };

export const useCartStore = create<CartState>()(() => ({ items: [] }));

export const useCartTotal = () =>
  useCartStore((state) => state.items.reduce((sum, item) => sum + item.cents * item.count, 0));
