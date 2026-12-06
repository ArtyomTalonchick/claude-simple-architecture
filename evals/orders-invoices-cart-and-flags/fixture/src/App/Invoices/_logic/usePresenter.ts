import { useEffect } from 'react';
import { useInvoicesStore } from '../_stores/useInvoicesStore';
import { loadInvoices } from './_tasks/loadInvoices';

export const usePresenter = () => {
  const invoices = useInvoicesStore((state) => state.invoices);
  useEffect(() => {
    loadInvoices();
  }, []);
  const rows = invoices.map((invoice) => ({
    id: invoice.id,
    text: invoice.isPaid ? `Invoice ${invoice.id}: paid` : `Invoice ${invoice.id}: due`,
  }));
  return { rows };
};
