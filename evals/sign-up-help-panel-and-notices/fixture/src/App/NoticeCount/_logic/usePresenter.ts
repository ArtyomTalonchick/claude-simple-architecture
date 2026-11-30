import { useToastsStore } from '../../../ui-kit/toasts/useToastsStore';

export const usePresenter = () => {
  const count = useToastsStore((state) => state.toasts.length);
  return { label: `Notices shown: ${count}` };
};
