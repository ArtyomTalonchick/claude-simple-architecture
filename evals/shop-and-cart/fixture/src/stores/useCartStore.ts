import { create } from 'zustand';
import type { Product } from '../types/product';

type CartState = { items: Product[] };

export const useCartStore = create<CartState>()(() => ({ items: [] }));
