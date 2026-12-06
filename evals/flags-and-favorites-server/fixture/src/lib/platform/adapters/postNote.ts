import { request } from '../core/request';

export const postNote = async (userId: string, text: string) => {
  await request(`${process.env.PLATFORM_URL}/users/${userId}/notes`, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
};
