import { create } from 'zustand';

type OrdersState = { orders: { id: string; total: number }[] };

export const useOrdersStore = create<OrdersState>()(() => ({ orders: [] }));
