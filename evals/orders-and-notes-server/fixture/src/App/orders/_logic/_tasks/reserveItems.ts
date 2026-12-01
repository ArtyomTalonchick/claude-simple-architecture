import { postReservation } from '../../../../lib/platform';

export const reserveItems = async (items: string[]) => {
  const { id } = await postReservation(items);
  return id;
};
