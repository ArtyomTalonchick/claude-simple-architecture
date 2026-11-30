import { useState } from 'react';

export const usePresenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const onToggle = () => setIsOpen((open) => !open);
  return { isOpen, toggleKey: isOpen ? 'hide' : 'show', onToggle };
};
