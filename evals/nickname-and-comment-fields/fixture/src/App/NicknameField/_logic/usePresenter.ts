import { useState, type ChangeEvent } from 'react';
import { isValidNickname, NICKNAME_MAX_LENGTH } from './_utils/isValidNickname';

export const usePresenter = () => {
  const [nickname, setNickname] = useState('');
  const onChange = (event: ChangeEvent<HTMLInputElement>) => setNickname(event.target.value);
  return {
    nickname,
    hint: `Up to ${NICKNAME_MAX_LENGTH} characters`,
    isValid: isValidNickname(nickname),
    onChange,
  };
};
