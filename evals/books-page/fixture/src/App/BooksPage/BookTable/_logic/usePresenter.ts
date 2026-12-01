import type { ChangeEvent } from 'react';
import { PAGE_SIZE } from '../../constants';
import { useFiltersStore } from '../../_stores/useFiltersStore';
import { useSelectionStore } from '../_stores/useSelectionStore';
import { useBookSearch } from './useBookSearch/useBookSearch';

export const usePresenter = () => {
  const genre = useFiltersStore((state) => state.genre);
  const { text, books, setText } = useBookSearch(genre);
  const changeText = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value);
  const select = (title: string) => useSelectionStore.setState({ selectedTitle: title });
  return { text, rows: books.slice(0, PAGE_SIZE), changeText, select };
};
