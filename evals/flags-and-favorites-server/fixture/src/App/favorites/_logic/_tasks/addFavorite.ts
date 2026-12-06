import { putFavorite } from '../../../../lib/platform';

export const addFavorite = (userId: string, showId: string) => putFavorite(userId, showId);
