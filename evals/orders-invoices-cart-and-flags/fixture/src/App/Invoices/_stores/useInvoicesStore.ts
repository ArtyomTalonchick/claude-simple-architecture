import { create } from 'zustand';

type InvoicesState = { invoices: { id: string; isPaid: boolean }[] };

export const useInvoicesStore = create<InvoicesState>()(() => ({ invoices: [] }));
