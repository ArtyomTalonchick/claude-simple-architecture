import { getFavorites } from '../../../../lib/platform';

export const listFavorites = (userId: string) => getFavorites(userId);
