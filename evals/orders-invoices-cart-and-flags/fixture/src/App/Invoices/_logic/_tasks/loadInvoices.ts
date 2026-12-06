import { getInvoices } from '../../../../lib/api';
import { useInvoicesStore } from '../../_stores/useInvoicesStore';

type LoadInvoicesOptions = { present?: (change: () => void) => Promise<void> };

export const loadInvoices = async ({
  present = async (change) => {
    change();
  },
}: LoadInvoicesOptions = {}) => {
  const invoices = await getInvoices();
  await present(() => useInvoicesStore.setState({ invoices }));
};
