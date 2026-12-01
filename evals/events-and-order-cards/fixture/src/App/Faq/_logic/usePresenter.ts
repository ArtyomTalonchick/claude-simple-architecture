import { useDisclosure } from '../../../utils/hooks/useDisclosure';

export const usePresenter = () => {
  const { isOpen, toggle } = useDisclosure();
  return { isOpen, label: isOpen ? 'Hide the answer' : 'Show the answer', toggle };
};
