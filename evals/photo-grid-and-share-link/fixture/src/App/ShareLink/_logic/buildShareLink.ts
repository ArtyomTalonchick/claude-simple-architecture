export const buildShareLink = (photoIds: string[]) => `/album?photos=${photoIds.join(',')}`;
