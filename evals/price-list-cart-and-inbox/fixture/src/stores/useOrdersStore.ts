import { create } from 'zustand';

export type OrdersState = { orders: { id: string; title: string }[] };

export const useOrdersStore = create<OrdersState>()(() => ({ orders: [] }));
