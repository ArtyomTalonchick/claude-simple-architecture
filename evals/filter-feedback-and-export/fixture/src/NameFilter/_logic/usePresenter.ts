import type { ChangeEvent } from 'react';
import { useNameFilter } from './useNameFilter/useNameFilter';

export const usePresenter = () => {
  const { text, names, setText } = useNameFilter();
  const changeText = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value);
  return { text, names, changeText };
};
