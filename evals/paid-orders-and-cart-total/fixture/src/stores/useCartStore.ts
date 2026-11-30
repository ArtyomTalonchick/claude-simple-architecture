import { create } from 'zustand';
import type { CartItem } from '../types/cartItem';

type CartState = { items: CartItem[] };

export const useCartStore = create<CartState>()(() => ({ items: [] }));
