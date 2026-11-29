export type BookRow = { title: string; genre: string };

export const toCsvRow = (book: BookRow) => `${book.title},${book.genre}`;
