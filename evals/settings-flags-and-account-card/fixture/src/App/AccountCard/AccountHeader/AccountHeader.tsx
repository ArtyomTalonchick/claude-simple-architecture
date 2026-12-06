export type AccountHeaderProps = { onRefresh: () => void };

export const AccountHeader = ({ onRefresh }: AccountHeaderProps) => (
  <header>
    <h2>Account</h2>
    <button onClick={onRefresh}>Refresh</button>
  </header>
);
