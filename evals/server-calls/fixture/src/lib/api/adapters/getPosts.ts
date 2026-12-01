import { request } from '../core/request';

export const getPosts = async (topic: string): Promise<string[]> => (await request(`/api/posts?topic=${topic}`)).body;
