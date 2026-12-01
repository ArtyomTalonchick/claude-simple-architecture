import { useState } from 'react';
import type { Genre } from '../../../types';
import { matchesText } from './matchesText';

const BOOKS = [
  { title: 'Dune', genre: 'fiction' },
  { title: 'Cosmos', genre: 'science' },
  { title: 'Emma', genre: 'fiction' },
];

export const useBookSearch = (genre: Genre) => {
  const [text, setText] = useState('');
  const books = BOOKS.filter((book) => (genre === 'all' || book.genre === genre) && matchesText(book.title, text));
  return { text, books, setText };
};
