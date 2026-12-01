import { useState } from 'react';

export const useBadgeOpen = () => {
  const [isOpen, setIsOpen] = useState(true);
  const close = () => setIsOpen(false);
  return { isOpen, close };
};
