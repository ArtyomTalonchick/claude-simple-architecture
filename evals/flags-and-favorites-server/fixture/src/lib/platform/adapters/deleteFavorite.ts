import { request } from '../core/request';

export const deleteFavorite = async (userId: string, showId: string) => {
  await request(`${process.env.PLATFORM_URL}/users/${userId}/favorites/${showId}`, { method: 'DELETE' });
};
