import { request } from '../core/request';

export const deleteFlag = async (userId: string, name: string) => {
  await request(`${process.env.PLATFORM_URL}/users/${userId}/flags/${name}`, { method: 'DELETE' });
};
