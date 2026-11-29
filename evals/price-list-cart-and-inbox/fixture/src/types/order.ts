import type { OrdersState } from '../stores/useOrdersStore';

export type Order = OrdersState['orders'][number];
