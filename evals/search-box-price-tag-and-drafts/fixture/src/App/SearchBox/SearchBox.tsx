import { usePresenter } from './_logic/usePresenter';

export const SearchBox = () => {
  const { text, onChange, onSubmit, submitted } = usePresenter();
  return (
    <form onSubmit={onSubmit}>
      <input value={text} onChange={onChange} />
      <button type="submit">Search</button>
      {submitted && <p>{submitted}</p>}
    </form>
  );
};
