import type { Item } from '../../../models/item';
import { request } from '../core/request';

export const getItems = async (): Promise<Item[]> => (await request('/api/items')).body;
