import { usePresenter } from './_logic/usePresenter';

export const QuestionList = () => {
  const { rows, toggle } = usePresenter();
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>
          <button onClick={() => toggle(row.id)}>{row.question}</button>
          {row.isOpen && <p>{row.answer}</p>}
        </li>
      ))}
    </ul>
  );
};
