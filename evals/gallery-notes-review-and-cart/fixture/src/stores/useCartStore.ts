import { create } from 'zustand';
import type { loadCart } from '../tasks/loadCart';

type CartState = { lines: Awaited<ReturnType<typeof loadCart>> };

export const useCartStore = create<CartState>()(() => ({ lines: [] }));
