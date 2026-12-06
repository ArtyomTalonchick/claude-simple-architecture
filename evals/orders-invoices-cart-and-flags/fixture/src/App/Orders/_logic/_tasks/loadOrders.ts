import { getOrders } from '../../../../lib/api';
import { useOrdersStore } from '../../_stores/useOrdersStore';

type PresentChange = (change: () => void) => Promise<void>;

type LoadOrdersOptions = { present?: PresentChange };

// Puts the change into the store at once: the way of a caller with no `present`.
const presentAtOnce: PresentChange = async (change) => {
  change();
};

export const loadOrders = async ({ present = presentAtOnce }: LoadOrdersOptions = {}) => {
  const orders = await getOrders();
  await present(() => useOrdersStore.setState({ orders }));
};
