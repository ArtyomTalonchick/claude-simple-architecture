import { deleteTicket } from '../../../../lib/desk';
import { NotFoundError } from '../../../../utils/errors/NotFoundError';

export const closeTicket = async (id: string) => {
  const isFound = await deleteTicket(id);
  if (!isFound) throw new NotFoundError(`ticket ${id}`);
};
