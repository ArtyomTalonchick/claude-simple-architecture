import { usePresenter } from './_logic/usePresenter';

export const MessageList = () => {
  const { folders, messages, hasUnread, open } = usePresenter();
  return (
    <section>
      {folders.map((folder) => (
        <button key={folder} onClick={() => open(folder)}>
          {folder}
        </button>
      ))}
      {hasUnread && <p>Some messages are not read yet.</p>}
      <ul>
        {messages.map((message) => (
          <li key={message.id}>{message.title}</li>
        ))}
      </ul>
    </section>
  );
};
