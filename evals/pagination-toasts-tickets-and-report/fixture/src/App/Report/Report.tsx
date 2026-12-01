import { usePresenter } from './_logic/usePresenter';

export const Report = () => {
  const { isSending, hasError, send } = usePresenter();
  return (
    <section>
      <button disabled={isSending} onClick={send}>
        Send report
      </button>
      {hasError && <p>The report was not sent</p>}
    </section>
  );
};
