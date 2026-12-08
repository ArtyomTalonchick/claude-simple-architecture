import { usePresenter } from './_logic/usePresenter';

export const Quiz = () => {
  const { question, answer, isSending, changeAnswer, send } = usePresenter();
  return (
    <section>
      <p>{question}</p>
      <input value={answer} onChange={changeAnswer} />
      <button disabled={isSending} onClick={send}>
        Send
      </button>
    </section>
  );
};
