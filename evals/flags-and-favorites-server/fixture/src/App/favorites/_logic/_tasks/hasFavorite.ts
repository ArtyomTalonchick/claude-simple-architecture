import { getFavorites } from '../../../../lib/platform';

export const hasFavorite = async (userId: string, showId: string) => (await getFavorites(userId)).includes(showId);
