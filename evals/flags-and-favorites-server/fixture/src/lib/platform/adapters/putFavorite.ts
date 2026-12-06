import { request } from '../core/request';

export const putFavorite = async (userId: string, showId: string) => {
  await request(`${process.env.PLATFORM_URL}/users/${userId}/favorites/${showId}`, { method: 'PUT' });
};
