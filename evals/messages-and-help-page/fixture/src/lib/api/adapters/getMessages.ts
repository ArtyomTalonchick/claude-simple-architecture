import { request } from '../core/request';

type MessageAnswer = { id: string; title: string; isRead: boolean };

export const getMessages = async (folder: string): Promise<MessageAnswer[]> =>
  (await request(`/api/messages?folder=${folder}`)).body;
