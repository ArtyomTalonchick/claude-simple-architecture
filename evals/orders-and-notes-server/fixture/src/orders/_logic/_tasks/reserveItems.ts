export const reserveItems = async (items: string[]): Promise<string> => {
  const response = await fetch(`${process.env.STOCK_URL}/reservations`, {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
  const { id } = await response.json();
  return id;
};
