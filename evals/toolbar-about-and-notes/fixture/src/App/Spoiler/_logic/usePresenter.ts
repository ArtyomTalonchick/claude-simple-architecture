import { useState } from 'react';

export const useToggle = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen((value) => !value);
  return { isOpen, toggle };
};

export const usePresenter = () => {
  const { isOpen, toggle } = useToggle();
  return { isOpen, label: isOpen ? 'Hide' : 'Show', toggle };
};
