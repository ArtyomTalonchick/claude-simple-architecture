import { request } from '../core/request';

export const getPhotos = async (): Promise<string[]> => (await request('/api/photos')).body;
