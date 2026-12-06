import { usePresenter } from './_logic/usePresenter';

export const NewsPage = () => {
  const { rows, errorText } = usePresenter();
  return (
    <section>
      {errorText && <p>{errorText}</p>}
      <ul>
        {rows.map((row) => (
          <li key={row.id}>{row.text}</li>
        ))}
      </ul>
    </section>
  );
};
