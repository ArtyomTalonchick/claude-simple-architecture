import type { Order } from '../../types/order';

export const isPaidOrder = (order: Order) => order.paidCents >= order.totalCents;
