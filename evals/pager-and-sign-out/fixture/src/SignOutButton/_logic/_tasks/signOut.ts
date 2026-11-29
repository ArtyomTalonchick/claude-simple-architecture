export const signOut = async () => {
  await fetch('/api/session', { method: 'DELETE' });
};
