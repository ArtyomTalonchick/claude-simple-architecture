const LOW_STOCK = 10;

export const stockLabel = (quantity: number) => {
  if (quantity === 0) return 'Out of stock';
  return quantity < LOW_STOCK ? 'Low stock' : 'In stock';
};
