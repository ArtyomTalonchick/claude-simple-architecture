import { request } from '../core/request';

export const getFavorites = async (userId: string): Promise<string[]> =>
  (await request(`${process.env.PLATFORM_URL}/users/${userId}/favorites`)).body;
