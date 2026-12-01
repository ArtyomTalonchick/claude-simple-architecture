const ORDERS = [
  { number: 'A-1', cents: 1250 },
  { number: 'A-2', cents: 990 },
];

export const usePresenter = () => ({
  cards: ORDERS.map((order) => ({ number: order.number, total: (order.cents / 100).toFixed(2) })),
});
