import { useState } from 'react';
import { waitForResize } from './waitForResize';

const RESIZE_TIMEOUT = 500;

export const usePresenter = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const expand = async () => {
    await document.documentElement.requestFullscreen();
    await waitForResize(RESIZE_TIMEOUT);
    setIsExpanded(true);
  };
  return { sizeLabel: isExpanded ? 'Full screen' : 'In the page', expand };
};
