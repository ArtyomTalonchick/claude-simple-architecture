// Gives the current hash of the address at once, then each time it changes.
export const watchHash = (onChange: (hash: string) => void) => {
  const notify = () => onChange(window.location.hash);
  window.addEventListener('hashchange', notify);
  notify();
  return () => window.removeEventListener('hashchange', notify);
};
