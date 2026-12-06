import { request } from '../core/request';

type RawInvoice = { id: string; paid_at: string | null };

export const getInvoices = async () => {
  const answer = await request('/api/invoices');
  if (answer.status !== 200) throw new Error(`The invoices were not loaded: ${answer.status}`);
  return (answer.body as RawInvoice[]).map((invoice) => ({ id: invoice.id, isPaid: invoice.paid_at !== null }));
};
