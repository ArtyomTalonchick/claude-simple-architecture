import { usePresenter } from './_logic/usePresenter';

export const Toaster = () => {
  const { toasts } = usePresenter();
  return (
    <ul>
      {toasts.map((toast) => (
        <li key={toast.id}>{toast.text}</li>
      ))}
    </ul>
  );
};
