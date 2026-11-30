import { usePresenter } from './_logic/usePresenter';

export const FeedbackForm = () => {
  const { text, isSending, onChange, onSend } = usePresenter();
  return (
    <section>
      <textarea value={text} onChange={onChange} />
      <button disabled={isSending} onClick={onSend}>
        Send
      </button>
    </section>
  );
};
