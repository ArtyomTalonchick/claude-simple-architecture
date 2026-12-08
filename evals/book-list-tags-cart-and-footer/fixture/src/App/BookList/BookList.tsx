import { usePresenter } from './_logic/usePresenter';

export const BookList = () => {
  const { books } = usePresenter();
  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
};
