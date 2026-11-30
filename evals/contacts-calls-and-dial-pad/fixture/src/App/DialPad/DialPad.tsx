import { usePresenter } from './_logic/usePresenter';

export const DialPad = () => {
  const { keys, display, isClearDisabled, addDigit, clear } = usePresenter();
  return (
    <section>
      <output>{display}</output>
      <div>
        {keys.map((key) => (
          <button key={key} onClick={() => addDigit(key)}>
            {key}
          </button>
        ))}
      </div>
      <button disabled={isClearDisabled} onClick={clear}>
        Clear
      </button>
    </section>
  );
};
