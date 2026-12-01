import type { Order } from '../../../types/order';
import { request } from '../core/request';

export const getOrders = async (): Promise<Order[]> => (await request('/api/orders')).body;
