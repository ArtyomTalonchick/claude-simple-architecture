export const chargeCard = async (total: number) => {
  await fetch(`${process.env.PAYMENTS_URL}/charges`, { method: 'POST', body: JSON.stringify({ total }) });
};
