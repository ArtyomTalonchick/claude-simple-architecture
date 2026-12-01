import { useToastsStore } from './useToastsStore';

export const showToast = (text: string) =>
  useToastsStore.setState((state) => ({ toasts: [...state.toasts, { id: state.toasts.length + 1, text }] }));
