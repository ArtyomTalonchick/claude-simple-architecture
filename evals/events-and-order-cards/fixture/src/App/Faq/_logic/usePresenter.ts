import { useDisclosure } from '../../../lib/hooks';

export const usePresenter = () => {
  const { isOpen, toggle } = useDisclosure();
  return { isOpen, label: isOpen ? 'Hide the answer' : 'Show the answer', toggle };
};
