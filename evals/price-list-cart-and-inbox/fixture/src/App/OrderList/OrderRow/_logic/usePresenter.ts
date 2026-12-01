import type { Order } from '../../../../types/order';

export type OrderRowProps = { order: Order };

export const usePresenter = ({ order }: OrderRowProps) => ({ label: `#${order.id} ${order.title}` });
