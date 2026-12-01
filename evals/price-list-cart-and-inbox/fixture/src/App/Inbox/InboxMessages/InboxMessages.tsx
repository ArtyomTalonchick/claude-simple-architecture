const MESSAGES = ['Welcome', 'Your order is ready'];

export const InboxMessages = () => (
  <ul>
    {MESSAGES.map((message) => (
      <li key={message}>{message}</li>
    ))}
  </ul>
);
