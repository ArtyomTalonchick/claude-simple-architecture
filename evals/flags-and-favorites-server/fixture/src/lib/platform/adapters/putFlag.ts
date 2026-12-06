import { request } from '../core/request';

export const putFlag = async (userId: string, name: string, value: string) => {
  await request(`${process.env.PLATFORM_URL}/users/${userId}/flags/${name}`, {
    method: 'PUT',
    body: JSON.stringify({ value }),
  });
};
