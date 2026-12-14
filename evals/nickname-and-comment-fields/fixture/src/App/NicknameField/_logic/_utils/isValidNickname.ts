export const NICKNAME_MAX_LENGTH = 20;

export const isValidNickname = (nickname: string) => nickname.length > 0 && nickname.length <= NICKNAME_MAX_LENGTH;
