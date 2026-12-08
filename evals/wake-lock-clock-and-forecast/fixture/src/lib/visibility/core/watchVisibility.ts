export const watchVisibility = (onChange: (visible: boolean) => void) => {
  const notify = () => onChange(document.visibilityState === 'visible');
  notify();
  document.addEventListener('visibilitychange', notify);
  return () => document.removeEventListener('visibilitychange', notify);
};
