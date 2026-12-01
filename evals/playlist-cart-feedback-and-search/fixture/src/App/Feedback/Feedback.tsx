import { usePresenter } from './_logic/usePresenter';

export const Feedback = () => {
  const { text, isSending, changeText, submit } = usePresenter();
  return (
    <section>
      <textarea value={text} onChange={changeText} />
      <button disabled={isSending} onClick={submit}>
        Send
      </button>
    </section>
  );
};
