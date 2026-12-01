import { usePresenter } from './_logic/usePresenter';

export const Feedback = () => {
  const { text, isSent, changeText, send } = usePresenter();
  return (
    <section>
      <textarea value={text} onChange={changeText} />
      <button onClick={send}>Send</button>
      {isSent && <p>Sent</p>}
    </section>
  );
};
