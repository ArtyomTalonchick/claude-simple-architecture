import { usePresenter } from './_logic/usePresenter';

export const InviteForm = () => {
  const { email, note, isSending, changeEmail, changeNote, send } = usePresenter();
  return (
    <section>
      <input value={email} onChange={changeEmail} />
      <textarea value={note} onChange={changeNote} />
      <button disabled={isSending} onClick={send}>
        Invite
      </button>
    </section>
  );
};
