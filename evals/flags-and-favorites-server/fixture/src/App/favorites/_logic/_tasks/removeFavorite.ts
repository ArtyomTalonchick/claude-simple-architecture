import { deleteFavorite } from '../../../../lib/platform';

export const removeFavorite = (userId: string, showId: string) => deleteFavorite(userId, showId);
