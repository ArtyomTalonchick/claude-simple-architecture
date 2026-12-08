import { useState } from 'react';

export const useExpanded = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggle = () => setIsExpanded((value) => !value);
  return { isExpanded, toggle };
};
