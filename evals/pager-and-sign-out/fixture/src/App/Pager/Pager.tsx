import { usePresenter } from './_logic/usePresenter';

export const Pager = () => {
  const { rows, isLastPage, next } = usePresenter();
  return (
    <section>
      <ul>
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
      <button disabled={isLastPage} onClick={next}>
        Next
      </button>
    </section>
  );
};
