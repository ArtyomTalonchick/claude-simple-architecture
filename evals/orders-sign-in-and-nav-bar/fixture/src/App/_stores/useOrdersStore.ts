import { create } from 'zustand';
import type { Order } from '../../types/order';

type OrdersState = { orders: Order[] };

export const useOrdersStore = create<OrdersState>()(() => ({ orders: [] }));
