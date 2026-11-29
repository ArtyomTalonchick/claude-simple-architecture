import { NotFoundError } from '../../../lib/errors/NotFoundError';

export const closeTicket = async (id: string) => {
  const response = await fetch(`${process.env.DESK_URL}/tickets/${id}`, { method: 'DELETE' });
  if (response.status === 404) throw new NotFoundError(`ticket ${id}`);
};
