import { useState } from 'react';

export const useDisclosure = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen((value) => !value);
  return { isOpen, toggle };
};
