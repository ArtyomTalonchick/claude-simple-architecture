import { useToastsStore } from '../../../toasts/useToastsStore';

export const usePresenter = () => {
  const toasts = useToastsStore((state) => state.toasts);
  return { toasts };
};
