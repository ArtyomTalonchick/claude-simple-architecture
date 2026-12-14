import currency from 'currency.js';

export const formatMoney = (cents: number) => currency(cents, { fromCents: true }).format();
