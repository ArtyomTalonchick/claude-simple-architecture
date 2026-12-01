const MAX_LENGTH = 500;

export const trimText = (text: string) => text.trim().slice(0, MAX_LENGTH);
